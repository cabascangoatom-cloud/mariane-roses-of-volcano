from __future__ import annotations

import json
from decimal import Decimal, ROUND_HALF_UP
from typing import Any

from fastapi import HTTPException

from ..config import settings

CENT = Decimal("0.01")


def money(value: Decimal) -> Decimal:
    return value.quantize(CENT, rounding=ROUND_HALF_UP)


def load_catalog() -> dict[str, Any]:
    try:
        with settings.catalog_path.open("r", encoding="utf-8") as file:
            data = json.load(file)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=500, detail="No se encontró config/catalog.json.") from exc
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=500, detail="config/catalog.json contiene JSON inválido.") from exc
    if not isinstance(data.get("products"), dict):
        raise HTTPException(status_code=500, detail="El catálogo debe contener un objeto 'products'.")
    return data


def price_retail_items(items_input: list[Any], language: str = "es") -> dict[str, Any]:
    """Calcula el precio minorista desde el catálogo del servidor.

    unit_type="stem" usa stem_price_usd.
    unit_type="bunch" usa bunch_price_usd y requiere stems_per_bunch.
    Nunca confía en precios enviados por el navegador.
    """
    catalog = load_catalog()
    products = catalog["products"]
    priced_items: list[dict[str, Any]] = []

    subtotal_iva_gross = Decimal("0")
    subtotal_iva0 = Decimal("0")
    subtotal_iva_base = Decimal("0")
    iva_total = Decimal("0")

    for incoming in items_input:
        product_id = incoming.product_id
        quantity = incoming.quantity
        unit_type = getattr(incoming, "unit_type", "stem") or "stem"
        product = products.get(product_id)

        if not product or not product.get("active", False):
            raise HTTPException(status_code=422, detail=f"Producto no disponible o ID desconocido: {product_id}")

        price_key = "stem_price_usd" if unit_type == "stem" else "bunch_price_usd"
        unit_price_raw = product.get(price_key)
        taxable = product.get("iva_applicable")
        stems_per_bunch = product.get("stems_per_bunch")

        if unit_type == "bunch" and (not isinstance(stems_per_bunch, int) or stems_per_bunch < 1):
            raise HTTPException(
                status_code=409,
                detail=f"Falta configurar stems_per_bunch para '{product.get('name_es', product_id)}' en config/catalog.json.",
            )
        if unit_price_raw is None:
            unit_label = "tallo" if unit_type == "stem" else "ramo"
            raise HTTPException(
                status_code=409,
                detail=f"Falta configurar el precio minorista por {unit_label} de '{product.get('name_es', product_id)}' en config/catalog.json.",
            )
        if taxable is None:
            raise HTTPException(
                status_code=409,
                detail=f"Falta confirmar si '{product.get('name_es', product_id)}' aplica IVA en config/catalog.json.",
            )

        try:
            unit_price = Decimal(str(unit_price_raw))
        except Exception as exc:
            raise HTTPException(status_code=500, detail=f"Precio inválido configurado para {product_id} ({unit_type}).") from exc
        if unit_price <= 0:
            raise HTTPException(status_code=409, detail=f"El precio de {product_id} ({unit_type}) debe ser mayor que cero.")

        line_amount = money(unit_price * quantity)
        name = product.get("name_en" if language == "en" else "name_es") or product_id
        unit_label = ("stem" if language == "en" else "tallo") if unit_type == "stem" else ("bunch" if language == "en" else "ramo")
        stems_count = quantity if unit_type == "stem" else quantity * stems_per_bunch

        if taxable:
            iva_rate = settings.iva_rate
            if iva_rate is None or settings.iva_included_in_price is None:
                raise HTTPException(
                    status_code=503,
                    detail="Configura IVA_RATE e IVA_INCLUDED_IN_PRICE con la persona responsable de impuestos antes de habilitar cobros.",
                )
            rate = Decimal(str(iva_rate))
            if settings.iva_included_in_price:
                base = money(line_amount / (Decimal("1") + rate))
                tax = money(line_amount - base)
                gross = line_amount
            else:
                base = line_amount
                tax = money(base * rate)
                gross = money(base + tax)
            subtotal_iva_base += base
            iva_total += tax
            subtotal_iva_gross += gross
            kushki_unit_price = float(unit_price if settings.iva_included_in_price else money(unit_price * (Decimal("1") + rate)))
        else:
            subtotal_iva0 += line_amount
            kushki_unit_price = float(unit_price)

        priced_items.append(
            {
                "product_id": product_id,
                "name": name,
                "quantity": quantity,
                "unit_type": unit_type,
                "unit_label": unit_label,
                "stems_per_bunch": stems_per_bunch if unit_type == "bunch" else 1,
                "stems_count": stems_count,
                "unit_price_usd": float(unit_price),
                "line_total_usd": float(line_amount),
                "iva_applicable": taxable,
                "kushki_unit_price": kushki_unit_price,
            }
        )

    subtotal_iva_base = money(subtotal_iva_base)
    subtotal_iva0 = money(subtotal_iva0)
    iva_total = money(iva_total)
    total = money(subtotal_iva_base + subtotal_iva0 + iva_total)

    return {
        "items": priced_items,
        "subtotal_iva": float(subtotal_iva_base),
        "subtotal_iva0": float(subtotal_iva0),
        "iva": float(iva_total),
        "total": float(total),
        "currency": "USD",
    }
