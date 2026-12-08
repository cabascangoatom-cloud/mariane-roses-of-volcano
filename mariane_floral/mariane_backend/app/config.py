from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[1]
load_dotenv(ROOT_DIR / ".env")


def _bool_env(name: str) -> Optional[bool]:
    value = os.getenv(name)
    if value is None or value.strip() == "":
        return None
    return value.strip().lower() in {"1", "true", "yes", "y", "si", "sí"}


def _int_env(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, str(default)))
    except ValueError:
        return default


@dataclass(frozen=True)
class Settings:
    app_name: str = os.getenv("APP_NAME", "MARIANE Backend")
    app_env: str = os.getenv("APP_ENV", "development").lower()
    database_path: Path = Path(os.getenv("DATABASE_PATH", "./data/mariane.db"))
    catalog_path: Path = Path(os.getenv("CATALOG_PATH", "./config/catalog.json"))
    cors_origins: tuple[str, ...] = tuple(
        origin.strip()
        for origin in os.getenv(
            "CORS_ORIGINS",
            "http://127.0.0.1:5500,http://localhost:5500",
        ).split(",")
        if origin.strip()
    )

    payments_enabled: bool = _bool_env("PAYMENTS_ENABLED") is True
    kushki_env: str = os.getenv("KUSHKI_ENV", "uat").lower()
    kushki_private_merchant_id: str = os.getenv("KUSHKI_PRIVATE_MERCHANT_ID", "").strip()
    kushki_public_merchant_id: str = os.getenv("KUSHKI_PUBLIC_MERCHANT_ID", "").strip()
    kushki_webhook_signature: str = os.getenv("KUSHKI_WEBHOOK_SIGNATURE", "").strip()
    kushki_redirect_url: str = os.getenv(
        "KUSHKI_REDIRECT_URL", "http://127.0.0.1:5500/pago-resultado.html"
    ).strip()
    kushki_payment_methods: tuple[str, ...] = tuple(
        method.strip()
        for method in os.getenv("KUSHKI_PAYMENT_METHODS", "credit-card,transfer").split(",")
        if method.strip()
    )

    iva_rate_raw: str = os.getenv("IVA_RATE", "").strip()
    iva_included_in_price: Optional[bool] = _bool_env("IVA_INCLUDED_IN_PRICE")

    smtp_host: str = os.getenv("SMTP_HOST", "").strip()
    smtp_port: int = _int_env("SMTP_PORT", 587)
    smtp_username: str = os.getenv("SMTP_USERNAME", "").strip()
    smtp_password: str = os.getenv("SMTP_PASSWORD", "")
    smtp_from_email: str = os.getenv("SMTP_FROM_EMAIL", "").strip()
    admin_notification_email: str = os.getenv(
        "ADMIN_NOTIFICATION_EMAIL", "marianacabascango@hotmail.com"
    ).strip()
    smtp_use_starttls: bool = _bool_env("SMTP_USE_STARTTLS") is not False

    max_items_per_order: int = _int_env("MAX_ITEMS_PER_ORDER", 30)
    max_quantity_per_item: int = _int_env("MAX_QUANTITY_PER_ITEM", 10000)

    @property
    def kushki_base_url(self) -> str:
        if self.kushki_env == "production":
            return "https://api.kushkipagos.com"
        return "https://api-uat.kushkipagos.com"

    @property
    def iva_rate(self) -> Optional[float]:
        if not self.iva_rate_raw:
            return None
        try:
            value = float(self.iva_rate_raw)
        except ValueError:
            return None
        if value < 0 or value > 1:
            return None
        return value

    @property
    def email_enabled(self) -> bool:
        return all(
            [
                self.smtp_host,
                self.smtp_username,
                self.smtp_password,
                self.smtp_from_email,
                self.admin_notification_email,
            ]
        )


settings = Settings()

# Make relative paths independent of the directory from which Uvicorn is launched.
if not settings.database_path.is_absolute():
    object.__setattr__(settings, "database_path", ROOT_DIR / settings.database_path)
if not settings.catalog_path.is_absolute():
    object.__setattr__(settings, "catalog_path", ROOT_DIR / settings.catalog_path)
