from __future__ import annotations

import logging
import uuid
from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware

from .config import settings
from .database import (
    create_order,
    get_order,
    init_db,
    save_webhook_event,
    update_checkout,
    update_payment_status,
)
from .schemas import OrderCreate
from .services.catalog import load_catalog, price_retail_items
from .services.emailer import send_order_notification
from .services.kushki import create_webcheckout
from .services.webhooks import parse_kushki_event, read_and_verify_webhook

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("mariane.backend")

app = FastAPI(
    title="MARIANE — Backend de pedidos y pagos",
    version="1.0.0",
    description="API para pedidos minoristas, cotizaciones mayoristas y checkout alojado de Kushki.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(settings.cors_origins),
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.on_event("startup")
def startup() -> None:
    init_db()
    logger.info("Backend MARIANE iniciado. Entorno=%s; pagos=%s", settings.app_env, settings.payments_enabled)


@app.get("/", tags=["Sistema"])
def root() -> dict[str, str]:
    return {"app": settings.app_name, "message": "Backend MARIANE activo", "docs": "/docs"}


@app.get("/health", tags=["Sistema"])
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/catalog", tags=["Catálogo"])
def catalog() -> dict[str, Any]:
    """Devuelve el catálogo público sin exponer secretos."""
    data = load_catalog()
    visible: list[dict[str, Any]] = []
    for product_id, product in data["products"].items():
        if product.get("active", False):
            visible.append(
                {
                    "product_id": product_id,
                    "name_es": product.get("name_es", product_id),
                    "name_en": product.get("name_en", product_id),
                    "stem_price_usd": product.get("stem_price_usd"),
                    "bunch_price_usd": product.get("bunch_price_usd"),
                    "stems_per_bunch": product.get("stems_per_bunch"),
                }
            )
    return {"currency": "USD", "products": visible}


@app.post("/api/orders", tags=["Pedidos"], status_code=201)
def create_order_endpoint(payload: OrderCreate) -> dict[str, Any]:
    if len(payload.items) > settings.max_items_per_order:
        raise HTTPException(status_code=422, detail="El pedido supera el máximo de variedades permitido.")
    if any(item.quantity > settings.max_quantity_per_item for item in payload.items):
        raise HTTPException(status_code=422, detail="Una cantidad supera el máximo permitido.")

    items_input = payload.items
    if payload.order_type == "retail":
        priced = price_retail_items(items_input)
        items = priced["items"]
        status = "awaiting_payment"
        totals = priced
    else:
        catalog_data = load_catalog()
        items = []
        for incoming in items_input:
            product = catalog_data["products"].get(incoming.product_id)
            if not product or not product.get("active", False):
                raise HTTPException(status_code=422, detail=f"Producto no disponible o ID desconocido: {incoming.product_id}")
            items.append(
                {
                    "product_id": incoming.product_id,
                    "name": product.get("name_es", incoming.product_id),
                    "quantity": incoming.quantity,
                    "unit_type": incoming.unit_type,
                    "unit_label": "tallo" if incoming.unit_type == "stem" else "ramo",
                    "stems_per_bunch": product.get("stems_per_bunch") if incoming.unit_type == "bunch" else 1,
                    "stems_count": (
                        incoming.quantity * product.get("stems_per_bunch")
                        if incoming.unit_type == "bunch" and isinstance(product.get("stems_per_bunch"), int)
                        else incoming.quantity if incoming.unit_type == "stem" else None
                    ),
                    "unit_price_usd": None,
                    "line_total_usd": None,
                }
            )
        status = "quote_requested"
        totals = {
            "subtotal_iva": None,
            "subtotal_iva0": None,
            "iva": None,
            "total": None,
            "currency": "USD",
        }

    order_id = str(uuid.uuid4())
    record = {
        "id": order_id,
        "order_type": payload.order_type,
        "status": status,
        "customer": payload.customer.model_dump(mode="json"),
        "items": items,
        "notes": payload.notes,
        "created_at": datetime.now(timezone.utc).isoformat(),
        **totals,
    }
    create_order(record)

    email_sent = send_order_notification(record)
    logger.info("Orden %s creada: type=%s status=%s", order_id, payload.order_type, status)

    return {
        "order_id": order_id,
        "order_type": payload.order_type,
        "status": status,
        "currency": "USD",
        "subtotal_iva": totals["subtotal_iva"],
        "subtotal_iva0": totals["subtotal_iva0"],
        "iva": totals["iva"],
        "total": totals["total"],
        "email_notification_sent": email_sent,
        "next_step": "create_checkout" if payload.order_type == "retail" else "prepare_quote",
    }


@app.post("/api/orders/{order_id}/checkout", tags=["Pagos"])
async def checkout_endpoint(order_id: str) -> dict[str, str]:
    order = get_order(order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="No se encontró el pedido.")
    if order["order_type"] != "retail":
        raise HTTPException(status_code=409, detail="Los pedidos mayoristas se gestionan mediante cotización.")
    if order["status"] == "paid":
        raise HTTPException(status_code=409, detail="Este pedido ya figura como pagado.")
    if order["status"] not in {"awaiting_payment", "payment_pending"}:
        raise HTTPException(status_code=409, detail="El pedido no está disponible para pago.")

    checkout = await create_webcheckout(order)
    update_checkout(order_id, checkout["webcheckout_id"], checkout["payment_url"])
    return {
        "order_id": order_id,
        "webcheckout_id": checkout["webcheckout_id"],
        "payment_url": checkout["payment_url"],
        "message": "Checkout creado. Redirige al cliente a payment_url.",
    }


@app.get("/api/orders/{order_id}/status", tags=["Pedidos"])
def order_status(order_id: str) -> dict[str, Any]:
    order = get_order(order_id)
    if order is None:
        raise HTTPException(status_code=404, detail="No se encontró el pedido.")
    # No se exponen datos personales del cliente en este endpoint.
    return {
        "order_id": order["id"],
        "order_type": order["order_type"],
        "status": order["status"],
        "total": order["total"],
        "currency": order["currency"],
        "transaction_reference": order["transaction_reference"],
    }


@app.post("/api/webhooks/kushki", tags=["Pagos"])
async def kushki_webhook(request: Request) -> dict[str, str]:
    payload, fingerprint = await read_and_verify_webhook(request)
    is_new_event = save_webhook_event(fingerprint, payload)
    if not is_new_event:
        return {"received": "true", "duplicate": "true"}

    event = parse_kushki_event(payload)
    order_id = event["order_id"]
    if not order_id:
        logger.warning("Webhook Kushki válido sin orderId reconocido; queda registrado para revisión.")
        return {"received": "true", "updated": "false"}

    order = get_order(order_id)
    if order is None:
        logger.warning("Webhook Kushki válido para pedido inexistente: %s", order_id)
        return {"received": "true", "updated": "false"}

    status = event["transaction_status"]
    transaction_type = event["transaction_type"] or ""

    # Solo se marca pagado ante aprobación explícita. Reembolsos/reversiones/anulaciones
    # nunca pueden convertir un pedido a estado pagado.
    if status == "APPROVAL" and transaction_type not in {"REFUND", "REVERSE", "REVERSAL", "VOID", "CANCEL"}:
        update_payment_status(order_id, "paid", event["transaction_reference"])
        updated_order = get_order(order_id)
        if updated_order:
            send_order_notification(updated_order, subject_prefix="Pago confirmado MARIANE")
        logger.info("Pago aprobado para pedido %s", order_id)
        return {"received": "true", "updated": "true", "status": "paid"}

    if status in {"DECLINED", "DENIED", "REJECTED"}:
        update_payment_status(order_id, "payment_rejected", event["transaction_reference"])
        return {"received": "true", "updated": "true", "status": "payment_rejected"}

    logger.info("Webhook registrado sin cambio de estado para pedido %s", order_id)
    return {"received": "true", "updated": "false"}
