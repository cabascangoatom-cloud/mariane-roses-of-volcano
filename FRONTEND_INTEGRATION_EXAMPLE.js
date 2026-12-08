/*
  Integración de referencia para el carrito MARIANE.

  MODELO DEL CARRITO:
  state.cart = new Map();
  key: `${productId}::${unitType}` donde unitType es "stem" o "bunch".
  value: cantidad de tallos o ramos, según unitType.

  El precio SIEMPRE se calcula en el backend. Nunca envíes precios desde el navegador.
*/

const API_BASE_URL = "http://127.0.0.1:8000";

function marianeCartKey(productId, unitType) {
    return `${productId}::${unitType}`;
}

function readMarianeCart(state) {
    return Array.from(state.cart.entries()).map(([key, quantity]) => {
        const separator = key.lastIndexOf("::");
        if (separator < 1) {
            // Compatibilidad temporal con carritos antiguos: se interpretan como tallos.
            return {
                product_id: key,
                unit_type: "stem",
                quantity: Number(quantity)
            };
        }

        return {
            product_id: key.slice(0, separator),
            unit_type: key.slice(separator + 2),
            quantity: Number(quantity)
        };
    });
}

async function submitMarianeCartToBackend({ state, $, language = "es" }) {
    if (!state.cart || state.cart.size === 0) {
        throw new Error(language === "en" ? "Your cart is empty." : "El carrito está vacío.");
    }

    const rawOrderType = $("#cartOrderType")?.value || "Compra minorista";
    const orderType = rawOrderType.toLowerCase().includes("mayorista")
        ? "wholesale"
        : "retail";

    const customer = {
        name: $("#quoteForm [name='name']")?.value?.trim() || "",
        email: $("#quoteForm [name='email']")?.value?.trim() || "",
        company: $("#quoteForm [name='company']")?.value?.trim() || "",
        phone: $("#quoteForm [name='phone']")?.value?.trim() || "",
        country: $("#quoteForm [name='country']")?.value?.trim() || "",
        buyer_type: $("#quoteForm [name='buyerType']")?.value?.trim() || ""
    };

    if (!customer.name || !customer.email || !customer.country) {
        throw new Error(language === "en"
            ? "Complete your name, email and country in the contact form first."
            : "Completa tu nombre, correo y país en el formulario de contacto antes de continuar.");
    }

    const items = readMarianeCart(state);
    if (items.some(item => !["stem", "bunch"].includes(item.unit_type) || !Number.isInteger(item.quantity) || item.quantity < 1)) {
        throw new Error("El carrito contiene una cantidad o modalidad de venta no válida.");
    }

    const orderResponse = await fetch(`${API_BASE_URL}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            order_type: orderType,
            customer,
            items,
            notes: $("#quoteForm [name='message']")?.value?.trim() || ""
        })
    });

    const created = await orderResponse.json().catch(() => ({}));
    if (!orderResponse.ok) {
        throw new Error(created.detail || "No se pudo registrar el pedido.");
    }

    if (orderType === "wholesale") {
        return {
            order_id: created.order_id,
            status: created.status,
            message: "Solicitud mayorista recibida. MARIANE debe revisar disponibilidad y preparar la cotización."
        };
    }

    const checkoutResponse = await fetch(
        `${API_BASE_URL}/api/orders/${encodeURIComponent(created.order_id)}/checkout`,
        { method: "POST" }
    );

    const checkout = await checkoutResponse.json().catch(() => ({}));
    if (!checkoutResponse.ok) {
        throw new Error(checkout.detail || "No se pudo iniciar el pago.");
    }

    if (!checkout.payment_url || !checkout.payment_url.startsWith("https://")) {
        throw new Error("El proveedor no devolvió un enlace de pago seguro.");
    }

    window.location.assign(checkout.payment_url);
    return checkout;
}

/*
  Ejemplo de añadir unidad al carrito:

  function addToCart(productId, unitType = "stem") {
      const key = marianeCartKey(productId, unitType);
      const current = state.cart.get(key) || 0;
      state.cart.set(key, current + 1);
      renderCart();
  }
*/
