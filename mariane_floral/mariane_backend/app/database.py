from __future__ import annotations

import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .config import settings


def _connect() -> sqlite3.Connection:
    settings.database_path.parent.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(settings.database_path, timeout=15)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


def init_db() -> None:
    with _connect() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS orders (
                id TEXT PRIMARY KEY,
                order_type TEXT NOT NULL,
                status TEXT NOT NULL,
                customer_json TEXT NOT NULL,
                items_json TEXT NOT NULL,
                subtotal_iva REAL,
                subtotal_iva0 REAL,
                iva REAL,
                total REAL,
                currency TEXT NOT NULL DEFAULT 'USD',
                created_at TEXT NOT NULL,
                webcheckout_id TEXT,
                payment_url TEXT,
                transaction_reference TEXT
            )
            """
        )
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS webhook_events (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                fingerprint TEXT NOT NULL UNIQUE,
                received_at TEXT NOT NULL,
                payload_json TEXT NOT NULL
            )
            """
        )
        connection.commit()


def create_order(record: dict[str, Any]) -> None:
    with _connect() as connection:
        connection.execute(
            """
            INSERT INTO orders (
                id, order_type, status, customer_json, items_json,
                subtotal_iva, subtotal_iva0, iva, total, currency, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                record["id"],
                record["order_type"],
                record["status"],
                json.dumps(record["customer"], ensure_ascii=False),
                json.dumps(record["items"], ensure_ascii=False),
                record.get("subtotal_iva"),
                record.get("subtotal_iva0"),
                record.get("iva"),
                record.get("total"),
                record.get("currency", "USD"),
                record["created_at"],
            ),
        )
        connection.commit()


def get_order(order_id: str) -> dict[str, Any] | None:
    with _connect() as connection:
        row = connection.execute(
            "SELECT * FROM orders WHERE id = ?", (order_id,)
        ).fetchone()
    if row is None:
        return None
    result = dict(row)
    result["customer"] = json.loads(result.pop("customer_json"))
    result["items"] = json.loads(result.pop("items_json"))
    return result


def update_checkout(order_id: str, checkout_id: str, payment_url: str) -> None:
    with _connect() as connection:
        connection.execute(
            """UPDATE orders
               SET status = 'payment_pending', webcheckout_id = ?, payment_url = ?
               WHERE id = ?""",
            (checkout_id, payment_url, order_id),
        )
        connection.commit()


def update_payment_status(order_id: str, status: str, transaction_reference: str | None) -> None:
    with _connect() as connection:
        connection.execute(
            """UPDATE orders
               SET status = ?, transaction_reference = COALESCE(?, transaction_reference)
               WHERE id = ?""",
            (status, transaction_reference, order_id),
        )
        connection.commit()


def save_webhook_event(fingerprint: str, payload: dict[str, Any]) -> bool:
    with _connect() as connection:
        cursor = connection.execute(
            """INSERT OR IGNORE INTO webhook_events (fingerprint, received_at, payload_json)
               VALUES (?, ?, ?)""",
            (
                fingerprint,
                datetime.now(timezone.utc).isoformat(),
                json.dumps(payload, ensure_ascii=False),
            ),
        )
        connection.commit()
        return cursor.rowcount == 1
