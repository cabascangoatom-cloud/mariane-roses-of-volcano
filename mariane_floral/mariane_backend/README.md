# MARIANE — Backend de pedidos y pagos

Backend inicial en FastAPI para conectar la web MARIANE con:

- Pedidos minoristas con precios configurados en el servidor.
- Cotizaciones mayoristas sin cobro directo.
- Checkout alojado por Kushki Ecuador (tarjeta y transferencia; sujeto a los métodos habilitados en la afiliación).
- Registro de pedidos y estados en SQLite.
- Webhook de Kushki con verificación HMAC antes de actualizar un pedido a `paid`.
- Avisos por correo SMTP opcionales para MARIANE.

> **Importante:** este ZIP es una base de integración, no una cuenta de comercio ya afiliada ni un sistema listo para cobrar en producción. Los pagos vienen desactivados por defecto. No se han inventado precios, IVA, credenciales ni condiciones de venta.

## 1. Requisitos

- Python 3.11 o superior.
- Una cuenta/comercio Kushki aprobado para Ecuador y sus credenciales UAT.
- El sitio MARIANE debe estar publicado con HTTPS para producción y para recibir notificaciones externas.

## 2. Instalación en Windows / PowerShell

Abre PowerShell en la carpeta `mariane_backend`:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Si PowerShell bloquea la activación, ejecuta esta sesión con:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

## 3. Configuración del catálogo

Abre `config/catalog.json` y comprueba que cada clave coincida exactamente con el `id` real de su variedad en `script.js`.

Para cada producto minorista debes configurar:

- `stem_price_usd`: precio real por tallo, en dólares.
- `bunch_price_usd`: precio real por ramo, en dólares.
- `stems_per_bunch`: número real de tallos que contiene cada ramo.
- `iva_applicable`: `true` o `false`, según la clasificación tributaria confirmada para el producto.
- `active`: `true` para permitir solicitudes.

Los pedidos mayoristas siempre se reciben como cotización y no generan cobro automático. El cliente puede indicar si su cantidad corresponde a tallos o ramos.

Ejemplo de estructura (valores ilustrativos, no precios recomendados):

```json
"brighton": {
  "name_es": "Brighton",
  "name_en": "Brighton",
  "stem_price_usd": 0.50,
  "bunch_price_usd": 12.00,
  "stems_per_bunch": 25,
  "iva_applicable": false,
  "active": true
}
```

Los importes del fragmento son solo ilustrativos: reemplázalos con los precios reales y el número real de tallos por ramo. No copies los valores de ejemplo sin verificar la clasificación tributaria. Las 19 entradas del archivo comienzan sin precio ni clasificación de IVA; por seguridad, el checkout no se habilitará hasta completarlas.

Si algún ID de producto en tu `script.js` es diferente, cambia la clave del catálogo para que coincida exactamente. Los IDs de ejemplo se basan en las variedades conocidas de MARIANE y deben verificarse contra el JavaScript definitivo.

## 4. Configuración tributaria

En `.env` completa `IVA_RATE` y `IVA_INCLUDED_IN_PRICE` solo después de confirmar con el contador o asesor tributario:

- `IVA_RATE`: tasa expresada como decimal (por ejemplo, `0.00` significa cero; no representa una recomendación ni la tasa actual).
- `IVA_INCLUDED_IN_PRICE=true`: el precio guardado en el catálogo ya incluye IVA.
- `IVA_INCLUDED_IN_PRICE=false`: el IVA se agrega al precio del catálogo.

Cada producto debe tener `iva_applicable` definido. Si hay productos gravados y la tasa/tratamiento no está configurado, el backend rechazará el pedido minorista para evitar un cálculo fiscal inventado.

## 5. Configuración Kushki (primero UAT)

En `.env` completa:

```env
KUSHKI_ENV=uat
KUSHKI_PRIVATE_MERCHANT_ID=TU_PRIVATE_MERCHANT_ID_UAT
KUSHKI_PUBLIC_MERCHANT_ID=TU_PUBLIC_MERCHANT_ID_UAT
KUSHKI_WEBHOOK_SIGNATURE=TU_WEBHOOK_SIGNATURE_UAT
KUSHKI_REDIRECT_URL=https://tu-dominio.com/pago-resultado.html
KUSHKI_PAYMENT_METHODS=credit-card,transfer
PAYMENTS_ENABLED=false
```

No compartas las claves privadas ni el `KUSHKI_WEBHOOK_SIGNATURE`. No las pongas en `index.html`, `script.js` ni en archivos que se suban al repositorio público.

Cuando el comercio esté afiliado, las credenciales estén configuradas, el catálogo y los impuestos hayan sido revisados, y las pruebas UAT hayan sido aprobadas, cambia `PAYMENTS_ENABLED=true`. Para producción, usa `KUSHKI_ENV=production` y las credenciales de producción.

Kushki Webcheckout genera una URL alojada por Kushki. El cliente se redirige a esa URL para elegir los métodos que el comercio tenga habilitados. La lista permitida depende de la afiliación y configuración de Kushki.

## 6. Ejecutar el backend

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Abre:

- API: http://127.0.0.1:8000
- Documentación interactiva: http://127.0.0.1:8000/docs
- Estado: http://127.0.0.1:8000/health

La base SQLite se crea en `data/mariane.db` al iniciar.

## 7. Rutas disponibles

| Método | Ruta | Función |
|---|---|---|
| GET | `/health` | Verifica que el backend responde |
| GET | `/api/catalog` | Devuelve catálogo visible y precios configurados |
| POST | `/api/orders` | Crea un pedido minorista o una solicitud mayorista |
| POST | `/api/orders/{id}/checkout` | Crea Webcheckout Kushki para un pedido minorista |
| GET | `/api/orders/{id}/status` | Consulta estado sin exponer datos personales |
| POST | `/api/webhooks/kushki` | Recibe y verifica notificaciones Kushki |

### Ejemplo de solicitud minorista

```json
{
  "order_type": "retail",
  "customer": {
    "name": "Cliente de prueba",
    "email": "cliente@example.com",
    "company": "",
    "phone": "",
    "country": "Ecuador",
    "buyer_type": "Cliente final"
  },
  "items": [
    {"product_id": "brighton", "quantity": 12, "unit_type": "stem"},
    {"product_id": "freedom", "quantity": 2, "unit_type": "bunch"}
  ],
  "notes": "Pedido de prueba"
}
```

La respuesta contiene `order_id`. Después llama `POST /api/orders/{order_id}/checkout`; la respuesta contiene `payment_url`. La web debe redirigir la misma pestaña del navegador a esa URL.

### Ejemplo de solicitud mayorista

Usa `"order_type": "wholesale"`. El backend guarda una solicitud `quote_requested` sin crear un pago. MARIANE debe confirmar disponibilidad, precio, volumen y condiciones antes de enviar el enlace de cobro.

## 8. Conectar el frontend

En el JavaScript del sitio, el flujo minorista debe:

1. Mandar al backend `order_type`, los datos de cliente y los productos como `product_id`, `quantity` y `unit_type` (`stem` o `bunch`).
2. Leer el `order_id` de la respuesta.
3. Si es minorista, llamar a `POST /api/orders/{order_id}/checkout`.
4. Redirigir a `payment_url`.
5. Si es mayorista, mostrar que la solicitud de cotización fue recibida y esperar la propuesta de MARIANE.

No envíes precios desde el navegador como fuente confiable: el backend obtiene `stem_price_usd`, `bunch_price_usd` y `stems_per_bunch` desde `config/catalog.json`. No marques el pedido como pagado por la URL de retorno; el estado `paid` se actualiza únicamente tras un webhook autenticado con firma válida.

En `.env`, `CORS_ORIGINS` debe incluir el origen exacto desde donde se sirve MARIANE. En producción añade el dominio HTTPS, sin comodines.

## 9. Webhook Kushki

En Kushki Console crea/configura el webhook para la URL pública HTTPS:

```text
https://TU-DOMINIO-API/api/webhooks/kushki
```

Copia el identificador/firma de webhook a `KUSHKI_WEBHOOK_SIGNATURE` en el servidor. El backend verifica `X-Kushki-Key`, `X-Kushki-Id` y `X-Kushki-Signature` antes de procesar el evento. Se usa HMAC-SHA256 sobre el cuerpo crudo, un punto y el valor `X-Kushki-Id`, de acuerdo con la guía de notificaciones de Kushki Ecuador. Ajusta/valida la firma en UAT con un evento de prueba desde la consola antes de activar producción.

El checkout incluye `additionalInformation.orderId` para asociar el aviso al pedido. Si el proveedor entrega una estructura de webhook distinta a la esperada, el evento queda registrado y no marca el pedido como pagado hasta adaptar el parser al payload real.

## 10. Avisos por correo

El backend incluye avisos SMTP opcionales a `ADMIN_NOTIFICATION_EMAIL`. Completa `SMTP_HOST`, `SMTP_PORT`, `SMTP_USERNAME`, `SMTP_PASSWORD` y `SMTP_FROM_EMAIL` en `.env`. Microsoft puede requerir que SMTP AUTH esté permitido o que la cuenta use un método de autenticación admitido. Si no configuras SMTP, los pedidos igual se guardan en SQLite y la API informa `email_notification_sent: false`.

## 11. Seguridad antes de producción

- Usa HTTPS para la web y la API.
- Mantén `.env` fuera de Git y nunca publiques claves privadas.
- Usa credenciales Kushki de producción solo después de aprobar pruebas UAT.
- Configura precios e impuestos correctos antes de cobrar.
- Añade medidas anti-spam/rate limiting al publicar la API.
- Configura respaldos de la base de datos y una política de privacidad para datos de clientes.
- Revisa con Kushki qué métodos de pago fueron habilitados para el comercio MARIANE.


## 12. Venta por tallo y por ramo

Consulta `CARRITO_TALLOS_RAMOS.md` y `FRONTEND_INTEGRATION_EXAMPLE.js`. El carrito debe diferenciar `productId::stem` y `productId::bunch` para permitir que una misma variedad esté seleccionada en ambas presentaciones. El número de tallos por ramo y ambos precios deben confirmarse por variedad antes de habilitar el checkout.
