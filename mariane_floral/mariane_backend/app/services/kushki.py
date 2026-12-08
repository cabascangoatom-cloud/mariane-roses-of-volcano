from __future__ import annotations

from typing import Any

import httpx
from fastapi import HTTPException

from ..config import settings

ALLOWED_METHODS = {"credit-card", "transfer", "cash"}


async def create_webcheckout(order: dict[str, Any]) -> dict[str, str]:
    if not settings.payments_enabled:
        raise HTTPException(
            status_code=503,
            detail="Los pagos están desactivados. Completa la afiliación Kushki, el catálogo y la configuración tributaria antes de activarlos.",
        )

    if not settings.kushki_private_merchant_id:
        raise HTTPException(status_code=503, detail="Falta KUSHKI_PRIVATE_MERCHANT_ID en el archivo .env.")

    if not settings.kushki_redirect_url.startswith("https://") and settings.app_env == "production":
        raise HTTPException(status_code=503, detail="KUSHKI_REDIRECT_URL debe utilizar HTTPS en producción.")

    if not settings.kushki_payment_methods:
        raise HTTPException(status_code=503, detail="Configura KUSHKI_PAYMENT_METHODS en .env.")
    invalid_methods = set(settings.kushki_payment_methods) - ALLOWED_METHODS
    if invalid_methods:
        raise HTTPException(status_code=500, detail=f"Métodos Kushki no reconocidos: {', '.join(sorted(invalid_methods))}")

    products = [
        {
            "name": item["name"],
            "description": (
                f"Pedido MARIANE — {item['name']} — "
                f"{item['quantity']} {item.get('unit_label', 'unidad')}(s)"
                + (f" ({item['stems_count']} tallos)" if item.get("unit_type") == "bunch" and item.get("stems_count") else "")
            ),
            "quantity": item["quantity"],
            "unitPrice": item["kushki_unit_price"],
        }
        for item in order["items"]
    ]

    payload: dict[str, Any] = {
        "kind": "webcheckout",
        "contactDetail": {
            "email": order["customer"]["email"],
            "name": order["customer"]["name"],
        },
        "redirectURL": settings.kushki_redirect_url,
        "products": products,
        "paymentConfig": {
            "amount": {
                "subtotalIva": order["subtotal_iva"],
                "subtotalIva0": order["subtotal_iva0"],
                "iva": order["iva"],
                "currency": "USD",
            },
            "paymentMethod": list(settings.kushki_payment_methods),
        },
        "additionalInformation": {
            "orderId": order["id"],
            "brand": "MARIANE",
        },
    }

    url = f"{settings.kushki_base_url}/smartlink/v1/webcheckout"
    headers = {
        "Private-Merchant-Id": settings.kushki_private_merchant_id,
        "Content-Type": "application/json",
    }

    try:
        async with httpx.AsyncClient(timeout=25) as client:
            response = await client.post(url, headers=headers, json=payload)
    except httpx.RequestError as exc:
        raise HTTPException(status_code=502, detail="No fue posible conectarse con Kushki. Intenta nuevamente.") from exc

    if response.status_code not in (200, 201):
        # No devolver credenciales ni detalles sensibles al navegador.
        raise HTTPException(
            status_code=502,
            detail=f"Kushki no pudo crear el checkout (HTTP {response.status_code}). Revisa la afiliación, credenciales y configuración en Kushki Console.",
        )

    try:
        data = response.json()
    except ValueError as exc:
        raise HTTPException(status_code=502, detail="Kushki devolvió una respuesta que no es JSON válido.") from exc

    checkout_id = data.get("webcheckoutId")
    checkout_url = data.get("webcheckoutUrl")
    if not checkout_id or not checkout_url or not str(checkout_url).startswith("https://"):
        raise HTTPException(status_code=502, detail="La respuesta de Kushki no contiene un webcheckout válido.")

    return {"webcheckout_id": str(checkout_id), "payment_url": str(checkout_url)}
