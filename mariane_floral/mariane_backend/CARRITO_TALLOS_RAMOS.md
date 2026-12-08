# Actualización del carrito: tallos y ramos

La configuración comercial de MARIANE queda así:

- Minorista: venta por tallo o por ramo, con precios configurados en servidor.
- Mayorista: siempre se registra como solicitud de cotización, sin cobro automático.

## Configurar cada variedad

Edita `config/catalog.json` y, para cada rosa, completa:

- `stem_price_usd`: precio minorista por tallo.
- `bunch_price_usd`: precio minorista por ramo.
- `stems_per_bunch`: cantidad real de tallos por ramo.
- `iva_applicable`: clasificación tributaria confirmada.
- `active`: `true` o `false`.

Los precios no se inventan ni se envían desde el navegador. Mientras estén como `null`, el backend rechazará el checkout minorista de esa presentación. El tamaño del ramo también debe confirmarse antes de permitir esa opción.

## Formato de producto para el API

Cada artículo se envía con `product_id`, `quantity` y `unit_type`:

```json
{ "product_id": "brighton", "quantity": 12, "unit_type": "stem" }
```

```json
{ "product_id": "brighton", "quantity": 2, "unit_type": "bunch" }
```

`quantity` significa número de tallos cuando `unit_type` es `stem`, o número de ramos cuando es `bunch`. El backend obtiene el precio y los tallos por ramo de su propio catálogo.

## Modelo esperado del carrito del navegador

Para que una misma variedad pueda aparecer por tallo y por ramo, la clave del Map usa `productId::unitType`. Ejemplos:

- `brighton::stem` → 12 tallos.
- `brighton::bunch` → 2 ramos.

Consulta `FRONTEND_INTEGRATION_EXAMPLE.js` para funciones auxiliares y la llamada de API. El archivo es una guía de integración: el renderizado actual del carrito también debe adaptarse al modelo compuesto para permitir dos líneas de la misma variedad.

## Rutas principales

- `GET /api/catalog`: devuelve precios por tallo y por ramo, además de tallos por ramo.
- `POST /api/orders`: crea pedidos minoristas o solicitudes mayoristas.
- `POST /api/orders/{id}/checkout`: inicia el checkout de un pedido minorista.
- `POST /api/webhooks/kushki`: valida la notificación antes de marcar el pedido como pagado.

Los pagos permanecen desactivados hasta configurar precios, impuestos, credenciales y pruebas del comercio.
