from __future__ import annotations

import logging
import smtplib
from email.message import EmailMessage
from typing import Any

from ..config import settings

logger = logging.getLogger(__name__)


def send_order_notification(order: dict[str, Any], subject_prefix: str = "Nueva solicitud MARIANE") -> bool:
    """Envía un aviso opcional al correo administrativo por SMTP."""
    if not settings.email_enabled:
        logger.info("SMTP no está configurado; se omite el aviso por correo.")
        return False

    customer = order["customer"]
    item_lines = [
        f"- {item['name']} x {item['quantity']}"
        + (f" | ${item.get('line_total_usd', 0):.2f}" if item.get("line_total_usd") is not None else "")
        for item in order["items"]
    ]
    total_line = (
        f"Total: ${order['total']:.2f} {order.get('currency', 'USD')}"
        if order.get("total") is not None
        else "Total: pendiente de cotización"
    )

    body = "\n".join(
        [
            "MARIANE — ROSES OF VOLCANO — FLORAL",
            "",
            f"Referencia: {order['id']}",
            f"Modalidad: {order['order_type']}",
            f"Estado: {order['status']}",
            "",
            "DATOS DEL CLIENTE",
            f"Nombre: {customer.get('name', '')}",
            f"Correo: {customer.get('email', '')}",
            f"Empresa: {customer.get('company') or 'No indicado'}",
            f"Teléfono: {customer.get('phone') or 'No indicado'}",
            f"País: {customer.get('country') or 'No indicado'}",
            f"Perfil: {customer.get('buyer_type') or 'No indicado'}",
            "",
            "PRODUCTOS",
            *item_lines,
            total_line,
            "",
            f"Notas: {order.get('notes') or 'Sin notas'}",
        ]
    )

    message = EmailMessage()
    message["Subject"] = f"{subject_prefix} | {order['id']}"
    message["From"] = settings.smtp_from_email
    message["To"] = settings.admin_notification_email
    message["Reply-To"] = customer.get("email", settings.admin_notification_email)
    message.set_content(body)

    try:
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as server:
            server.ehlo()
            if settings.smtp_use_starttls:
                server.starttls()
                server.ehlo()
            server.login(settings.smtp_username, settings.smtp_password)
            server.send_message(message)
        return True
    except Exception:
        logger.exception("No se pudo enviar el correo administrativo para la orden %s", order["id"])
        return False
