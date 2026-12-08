from __future__ import annotations

import hashlib
import hmac
import json
import time
from typing import Any

from fastapi import HTTPException, Request

from ..config import settings


def _nested_value(data: Any, keys: tuple[str, ...]) -> Any:
    if isinstance(data, dict):
        for key in keys:
            if key in data and data[key] not in (None, ""):
                return data[key]
        for value in data.values():
            found = _nested_value(value, keys)
            if found not in (None, ""):
                return found
    elif isinstance(data, list):
        for value in data:
            found = _nested_value(value, keys)
            if found not in (None, ""):
                return found
    return None


def verify_kushki_signature(raw_body: bytes, headers: Any) -> None:
    """Verifica el HMAC descrito por Kushki Ecuador: body + '.' + X-Kushki-Id."""
    if not settings.kushki_webhook_signature:
        raise HTTPException(status_code=503, detail="Webhook no configurado: falta KUSHKI_WEBHOOK_SIGNATURE.")

    merchant_key = headers.get("X-Kushki-Key", "")
    timestamp = headers.get("X-Kushki-Id", "")
    provided_signature = headers.get("X-Kushki-Signature", "")

    if settings.kushki_public_merchant_id and merchant_key != settings.kushki_public_merchant_id:
        raise HTTPException(status_code=401, detail="Merchant ID de webhook no válido.")
    if not timestamp or not provided_signature:
        raise HTTPException(status_code=401, detail="Faltan cabeceras de autenticación del webhook Kushki.")

    try:
        timestamp_number = int(timestamp)
        # En Ecuador la documentación lo describe como timestamp Unix; admitir milisegundos si llegan así.
        timestamp_seconds = timestamp_number / 1000 if timestamp_number > 10_000_000_000 else timestamp_number
    except ValueError as exc:
        raise HTTPException(status_code=401, detail="Timestamp de webhook no válido.") from exc

    if abs(time.time() - timestamp_seconds) > 300:
        raise HTTPException(status_code=401, detail="Webhook expirado; se rechaza por protección contra repetición.")

    signed_content = raw_body + b"." + timestamp.encode("utf-8")
    expected = hmac.new(
        settings.kushki_webhook_signature.encode("utf-8"),
        signed_content,
        hashlib.sha256,
    ).hexdigest()

    if not hmac.compare_digest(expected.lower(), provided_signature.strip().lower()):
        raise HTTPException(status_code=401, detail="Firma del webhook Kushki no válida.")


def parse_kushki_event(payload: dict[str, Any]) -> dict[str, str | None]:
    order_id = _nested_value(payload, ("orderId", "order_id"))
    transaction_status = _nested_value(payload, ("transactionStatus", "status", "paymentStatus"))
    transaction_type = _nested_value(payload, ("transactionType", "type", "eventType"))
    transaction_reference = _nested_value(payload, ("transactionReference", "ticketNumber", "webcheckoutId"))

    return {
        "order_id": str(order_id) if order_id else None,
        "transaction_status": str(transaction_status).upper() if transaction_status else None,
        "transaction_type": str(transaction_type).upper() if transaction_type else None,
        "transaction_reference": str(transaction_reference) if transaction_reference else None,
    }


async def read_and_verify_webhook(request: Request) -> tuple[dict[str, Any], str]:
    raw_body = await request.body()
    verify_kushki_signature(raw_body, request.headers)

    try:
        payload = json.loads(raw_body.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        raise HTTPException(status_code=400, detail="El cuerpo del webhook no contiene JSON válido.") from exc

    if not isinstance(payload, dict):
        raise HTTPException(status_code=400, detail="El payload del webhook debe ser un objeto JSON.")

    fingerprint = hashlib.sha256(raw_body).hexdigest()
    return payload, fingerprint
