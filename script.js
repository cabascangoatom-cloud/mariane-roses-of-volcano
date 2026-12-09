(() => {
    "use strict";

    /* =========================================
       CATÁLOGO MARIANE
       18 VARIEDADES
       COLECCIÓN I: 9 ROSAS
       COLECCIÓN II: 9 ROSAS
    ========================================= */

    const products = [
        {
            id: "brighton",
            name: { es: "Brighton", en: "Brighton" },
            color: { es: "AMARILLA", en: "YELLOW" },
            category: "yellow",
            description: {
                es: "Rosa amarilla de forma clásica y elegante, con pétalos dispuestos en una espiral simétrica.",
                en: "Classic and elegant yellow rose, with petals arranged in a symmetrical spiral."
            },
            stemLength: "40–80 cm",
            budSize: "6.2 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/brighton.jpg",
            available: true
        },
        {
            id: "high-magic",
            name: { es: "High Magic", en: "High Magic" },
            color: { es: "BICOLOR", en: "BICOLOR" },
            category: "other",
            description: {
                es: "Rosa bicolor con base amarilla y bordes rojizos. Destaca por su contraste cálido y llamativo.",
                en: "Bicolor rose with a yellow base and red edges, known for its warm and striking contrast."
            },
            stemLength: "40–60 cm",
            budSize: "5 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/high-magic.jpg",
            available: true
        },
        {
            id: "magic-time",
            name: { es: "Magic Time", en: "Magic Time" },
            color: { es: "ROJA Y BLANCA", en: "RED AND WHITE" },
            category: "other",
            description: {
                es: "Rosa bicolor con tonos rojos y blancos, caracterizada por su combinación de colores y apariencia distintiva.",
                en: "Bicolor rose with red and white tones, distinguished by its striking color combination."
            },
            stemLength: "40–70 cm",
            budSize: "5–7 cm",
            vaseLifeText: "12–14 días",
            image: "./imagenes-rosas/magic-time.jpg",
            available: true
        },
        {
            id: "paloma",
            name: { es: "Paloma", en: "Paloma" },
            color: { es: "ROJA Y BLANCA", en: "RED AND WHITE" },
            category: "other",
            description: {
                es: "Rosa bicolor de tonos rojos y blancos, ideal para composiciones florales con contraste.",
                en: "Bicolor rose in red and white tones, ideal for floral arrangements with contrast."
            },
            stemLength: "50–70 cm",
            budSize: "5–7 cm",
            vaseLifeText: "12–14 días",
            image: "./imagenes-rosas/paloma.jpg",
            available: true
        },
        {
            id: "pink-floy",
            name: { es: "Pink Floyd", en: "Pink Floyd" },
            color: { es: "ROSADO INTENSO", en: "HOT PINK" },
            category: "pink",
            description: {
                es: "Rosa de color rosado intenso, reconocida por su tonalidad vibrante y su presencia visual.",
                en: "Intense pink rose, recognized for its vibrant color and visual impact."
            },
            stemLength: "40–70 cm",
            budSize: "6.5 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/pink-floy.jpg",
            available: true
        },
        {
            id: "mondial",
            name: { es: "Mondial", en: "Mondial" },
            color: { es: "BLANCA", en: "WHITE" },
            category: "white",
            description: {
                es: "Rosa blanca de apariencia elegante y clásica, apreciada para arreglos florales y ocasiones especiales.",
                en: "Elegant, classic white rose, appreciated for floral arrangements and special occasions."
            },
            stemLength: "70–90 cm",
            budSize: "5–7 cm",
            vaseLifeText: "12–15 días",
            image: "./imagenes-rosas/mondial.jpg",
            available: true
        },
        {
            id: "be-sweet",
            name: { es: "Be Sweet", en: "Be Sweet" },
            color: { es: "ROSADA", en: "PINK" },
            category: "pink",
            description: {
                es: "Rosa de tonalidad rosada media, con una apariencia delicada y elegante.",
                en: "Medium pink rose with a delicate and elegant appearance."
            },
            stemLength: "50–90 cm",
            budSize: "6–6.5 cm",
            vaseLifeText: "18 días",
            image: "./imagenes-rosas/be-sweet.jpg",
            available: true
        },
        {
            id: "salma",
            name: { es: "Salma", en: "Salma" },
            color: { es: "ROSADA SUAVE", en: "SOFT PINK" },
            category: "pink",
            description: {
                es: "Rosa rosada suave con pétalos exteriores de tonalidad verde té, que aportan un aspecto natural y particular.",
                en: "Soft pink rose with green-tea colored outer petals, giving it a distinctive natural appearance."
            },
            stemLength: "40–60 cm",
            budSize: "6 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/salma.jpg",
            available: true
        },
        {
            id: "mandala",
            name: { es: "Mandala", en: "Mandala" },
            color: { es: "ROSADA BICOLOR", en: "BICOLOR PINK" },
            category: "pink",
            description: {
                es: "Rosa bicolor rosada, con tonos intensos en el centro que se suavizan hacia los bordes exteriores.",
                en: "Bicolor pink rose, with vibrant central tones that soften toward the outer edges."
            },
            stemLength: "40–70 cm",
            budSize: "6 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/mandala.jpg",
            available: true
        },
        {
            id: "candeligh",
            name: { es: "Candeligh", en: "Candeligh" },
            color: { es: "BLANCA", en: "WHITE" },
            category: "white",
            description: {
                es: "Información técnica pendiente de confirmar con el proveedor.",
                en: "Technical information pending confirmation with the supplier."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/candeligh.jpg",
            available: true
        },
        {
            id: "nina",
            name: { es: "Nina", en: "Nina" },
            color: { es: "NARANJA", en: "ORANGE" },
            category: "orange",
            description: {
                es: "Rosa de tonalidad naranja intensa con matices rojizos y cálidos.",
                en: "Rose with an intense orange tone and warm reddish undertones."
            },
            stemLength: "40–80 cm",
            budSize: "6 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/nina.jpg",
            available: true
        },
        {
            id: "explorer",
            name: { es: "Explorer", en: "Explorer" },
            color: { es: "ROJA", en: "RED" },
            category: "red",
            description: {
                es: "Rosa roja de tonalidad profunda y aterciopelada, reconocida por su apariencia elegante.",
                en: "Deep red rose with a velvety tone, recognized for its elegant appearance."
            },
            stemLength: "40–90 cm",
            budSize: "7 cm",
            vaseLifeText: "15 días",
            image: "./imagenes-rosas/explorer.jpg",
            available: true
        },
        {
            id: "freedom",
            name: { es: "Freedom", en: "Freedom" },
            color: { es: "ROJA", en: "RED" },
            category: "red",
            description: {
                es: "Rosa roja de aspecto clásico, con una presentación elegante y un color intenso.",
                en: "Classic red rose with an elegant appearance and rich color."
            },
            stemLength: "50–80 cm",
            budSize: "5–7 cm",
            vaseLifeText: "14–16 días",
            image: "./imagenes-rosas/freedom.jpg",
            available: true
        },
        {
            id: "frutteto",
            name: { es: "Frutteto", en: "Frutteto" },
            color: { es: "ROSADA BICOLOR", en: "BICOLOR PINK" },
            category: "pink",
            description: {
                es: "Rosa bicolor de tono rosado claro y pétalos exteriores verde claro.",
                en: "Bicolor rose with a light pink tone and pale green outer petals."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/frutteto.png",
            available: true
        },
        {
            id: "hot-explorer",
            name: { es: "Hot Explorer", en: "Hot Explorer" },
            color: { es: "ROSADO INTENSO", en: "HOT PINK" },
            category: "pink",
            description: {
                es: "Rosa de color rosado intenso, con un botón amplio y una presencia llamativa.",
                en: "Intense hot pink rose with a large bloom and a striking presence."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/hot-explorer.png",
            available: true
        },
        {
            id: "deep-purple",
            name: { es: "Deep Purple", en: "Deep Purple" },
            color: { es: "PÚRPURA", en: "PURPLE" },
            category: "other",
            description: {
                es: "Rosa de tonalidad púrpura, elegante y distintiva.",
                en: "Rose with an elegant and distinctive purple tone."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/deep-purple.png",
            available: true
        },
        {
            id: "sweet-unique",
            name: { es: "Sweet Unique", en: "Sweet Unique" },
            color: { es: "ROSADA", en: "PINK" },
            category: "pink",
            description: {
                es: "Rosa rosada de apariencia delicada y elegante.",
                en: "Pink rose with a delicate and elegant appearance."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/sweet-unique.png",
            available: true
        },
        {
            id: "vendela",
            name: { es: "Vendela", en: "Vendela" },
            color: { es: "BLANCA", en: "WHITE" },
            category: "white",
            description: {
                es: "Rosa blanca de apariencia clásica y elegante.",
                en: "Classic and elegant white rose."
            },
            stemLength: "Por confirmar",
            budSize: "Por confirmar",
            vaseLifeText: "Por confirmar",
            image: "./imagenes-rosas/vendela.png",
            available: true
        }
    ];

    /* =========================================
       DOS COLECCIONES
    ========================================= */

    const collectionDefinitions = [
        {
            number: "01",
            title: { es: "COLECCIÓN I", en: "COLLECTION I" },
            subtitle: {
                es: "Primera selección floral",
                en: "First floral selection"
            },
            products: products.slice(0, 9)
        },
        {
            number: "02",
            title: { es: "COLECCIÓN II", en: "COLLECTION II" },
            subtitle: {
                es: "Segunda selección floral",
                en: "Second floral selection"
            },
            products: products.slice(9, 18)
        }
    ];

    let currentCollectionPage = 0;

    /* =========================================
       CLASIFICACIÓN DE COLORES
    ========================================= */

    const colorKeys = {
        "ROJA": "red",
        "ROJO OSCURO": "dark-red",
        "ROSADA": "pink",
        "ROSADO INTENSO": "pink",
        "ROSADA SUAVE": "pink",
        "ROSADA BICOLOR": "pink",
        "ROJA Y BLANCA": "other",
        "BICOLOR": "other",
        "BLANCA": "white",
        "CREMA": "cream",
        "AMARILLA": "yellow",
        "NARANJA": "orange",
        "DURAZNO": "peach",
        "PÚRPURA": "other",
        "POR DEFINIR": "pending"
    };

    products.forEach(product => {
        product.colorKey = colorKeys[product.color.es] || "pending";
        product.opening = product.opening || "pending";
        product.vaseLife = product.vaseLife || "pending";
    });

    /* =========================================
       ESTADO GENERAL
    ========================================= */

    const state = {
        language: "es",
        filters: {
            color: "all",
            opening: "all",
            vaseLife: "all",
            category: "all"
        },
        cart: new Map(),
        pricingCatalog: new Map(),
        pricingLoaded: false,
        pendingRetailOrder: null
    };

    /* =========================================
       UTILIDADES
    ========================================= */

    const $ = (selector, root = document) =>
        root.querySelector(selector);

    const $$ = (selector, root = document) =>
        Array.from(root.querySelectorAll(selector));

    const text = (es, en) =>
        state.language === "es" ? es : en;

    /* =========================================
       CONEXIÓN CON EL BACKEND MARIANE
    ========================================= */

    // Desarrollo local. En producción, usar la URL HTTPS real del backend.
    const API_BASE_URL = "http://127.0.0.1:8001";

    function formatMoney(value) {
        return new Intl.NumberFormat(
            state.language === "es" ? "es-EC" : "en-US",
            {
                style: "currency",
                currency: "USD"
            }
        ).format(Number(value));
    }

    function getProductPrice(productId, unitType) {
        const pricing = state.pricingCatalog.get(productId);
        if (!pricing) return null;

        const rawPrice = unitType === "bunch"
            ? pricing.bunch_price_usd
            : pricing.stem_price_usd;

        if (rawPrice === null || rawPrice === undefined || rawPrice === "") {
            return null;
        }

        const price = Number(rawPrice);
        return Number.isFinite(price) && price > 0 ? price : null;
    }

    function getStemsPerBunch(productId) {
        const pricing = state.pricingCatalog.get(productId);
        const quantity = Number(pricing?.stems_per_bunch);
        return Number.isInteger(quantity) && quantity > 0 ? quantity : null;
    }

    function getApiErrorMessage(payload, fallback) {
        const detail = payload?.detail;

        if (typeof detail === "string" && detail.trim()) {
            return detail;
        }

        if (Array.isArray(detail)) {
            return detail
                .map(item => item?.msg || item?.message || "")
                .filter(Boolean)
                .join("; ") || fallback;
        }

        return fallback;
    }

    async function loadCatalogPricing() {
        try {
            const response = await fetch(`${API_BASE_URL}/api/catalog`);
            const data = await response.json().catch(() => ({}));
                        if (!response.ok) {
                throw new Error(getApiErrorMessage(
                    data,
                    text("No se pudo cargar el catálogo comercial.", "The price catalogue could not be loaded.")
                ));
            }

            state.pricingCatalog = new Map(
                (Array.isArray(data.products) ? data.products : []).map(product => [
                    product.product_id,
                    product
                ])
            );
            state.pricingLoaded = true;
        } catch (error) {
            state.pricingLoaded = false;
            console.error("Error al cargar precios MARIANE:", error);
        }

        renderProducts();
        updateCart();
    }

    /* =========================================
       NOTIFICACIONES
    ========================================= */

    function showToast(message) {
        const toast = $("#toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("is-visible");

        window.clearTimeout(showToast.timer);

        showToast.timer = window.setTimeout(() => {
            toast.classList.remove("is-visible");
        }, 2600);
    }

    /* =========================================
       RESULTADO DE SOLICITUD / PEDIDO
    ========================================= */

    function showCartResult(message, isError = false) {
        const result = $("#formResult");
        if (!result) {
            showToast(message);
            return;
        }

        result.hidden = false;
        result.replaceChildren();

        const paragraph = document.createElement("p");
        paragraph.textContent = message;
        result.appendChild(paragraph);

        result.classList.toggle("is-error", Boolean(isError));
        result.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    }

    /* =========================================
       LOGOTIPOS
    ========================================= */

    function setupLogos() {
        $$(".original-logo").forEach(img => {
            const showFallback = () => {
                img.hidden = true;

                const fallback =
                    img.parentElement.querySelector(".logo-fallback");

                if (fallback) fallback.hidden = false;
            };

            img.addEventListener("error", showFallback, { once: true });

            if (img.complete && img.naturalWidth === 0) {
                showFallback();
            }
        });
    }

    /* =========================================
       FILTROS PERSONALIZADOS
    ========================================= */

    const customFilterSelectors = [
        "#filterColor",
        "#filterOpening",
        "#filterVaseLife",
        "#filterCategory"
    ];

    const filterColorSwatches = {
        all: "linear-gradient(135deg, #B72F43, #E7B5C0, #E9C75B, #F5F1E9)",
        red: "#AD263B",
        "dark-red": "#641D2B",
        pink: "#D98CA7",
        fuchsia: "#B52D75",
        white: "#EEEAE1",
        cream: "#D8C7A0",
        yellow: "#E6C34E",
        orange: "#E78343",
        peach: "#EBAE91",
        pending: "#C8C0B5"
    };

    function updateCustomMenu(custom) {
        const field = custom.closest(".filter-field");
        const select = field?.querySelector(".filter-native-select");

        if (!select) return;

        const selectedOption = select.options[select.selectedIndex];
        const valueDisplay = $(".custom-select-value", custom);
        const menuOptions = $$(".custom-option", custom);

        if (valueDisplay && selectedOption) {
            valueDisplay.textContent =
                selectedOption.dataset[state.language] ||
                selectedOption.textContent.trim();
        }

        menuOptions.forEach(button => {
            const nativeOption = Array.from(select.options).find(option =>
                option.value === button.dataset.value
            );

            const label = $(".custom-option-label", button);

            if (label && nativeOption) {
                label.textContent =
                    nativeOption.dataset[state.language] ||
                    nativeOption.textContent.trim();
            }

            const selected = button.dataset.value === select.value;

            button.classList.toggle("is-selected", selected);
            button.setAttribute("aria-selected", String(selected));
        });
    }

    function syncCustomFilterDropdowns() {
        $$(".custom-select").forEach(updateCustomMenu);
    }

    function closeCustomMenus() {
        $$(".custom-select.is-open").forEach(menu => {
            menu.classList.remove("is-open");

            $(".custom-select-trigger", menu)
                ?.setAttribute("aria-expanded", "false");

            const list = $(".custom-select-menu", menu);
            if (list) list.hidden = true;
        });
    }

    function setupCustomFilterDropdowns() {
        customFilterSelectors.forEach(selector => {
            const select = $(selector);

            if (!select || select.dataset.customized === "true") return;

            let field = select.closest(".filter-field");
            if (!field) return;

            if (field.tagName === "LABEL") {
                const container = document.createElement("div");
                container.className = field.className;
                field.replaceWith(container);

                while (field.firstChild) {
                    container.appendChild(field.firstChild);
                }

                field = container;
            }

            select.classList.add("filter-native-select");
            select.setAttribute("aria-hidden", "true");
            select.tabIndex = -1;

            const custom = document.createElement("div");
            custom.className = "custom-select";
            custom.dataset.selectId = select.id;

            const trigger = document.createElement("button");
            trigger.type = "button";
            trigger.className = "custom-select-trigger";
            trigger.setAttribute("aria-haspopup", "listbox");
            trigger.setAttribute("aria-expanded", "false");
            trigger.setAttribute("aria-controls", `${select.id}-menu`);

            const value = document.createElement("span");
            value.className = "custom-select-value";

            const arrow = document.createElement("span");
            arrow.className = "custom-select-arrow";
            arrow.setAttribute("aria-hidden", "true");
            arrow.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9"
                        stroke="currentColor"
                        stroke-width="1.7"
                        stroke-linecap="round"
                        stroke-linejoin="round"/>
                </svg>
            `;

            trigger.append(value, arrow);

            const menu = document.createElement("div");
            menu.className = "custom-select-menu";
            menu.id = `${select.id}-menu`;
            menu.setAttribute("role", "listbox");
            menu.hidden = true;

            const isColorFilter = select.id === "filterColor";

            Array.from(select.options).forEach(option => {
                const item = document.createElement("button");

                item.type = "button";
                item.className = "custom-option";
                item.dataset.value = option.value;
                item.setAttribute("role", "option");

                if (isColorFilter) {
                    const swatch = document.createElement("span");
                    swatch.className = "custom-option-swatch";
                    swatch.style.background =
                        filterColorSwatches[option.value] || "#C8C0B5";
                    item.appendChild(swatch);
                }

                const label = document.createElement("span");
                label.className = "custom-option-label";
                label.textContent =
                    option.dataset[state.language] ||
                    option.textContent.trim();

                const check = document.createElement("span");
                check.className = "custom-option-check";
                check.setAttribute("aria-hidden", "true");
                check.textContent = "✓";

                item.append(label, check);
                menu.appendChild(item);
            });

            custom.append(trigger, menu);
            select.before(custom);
            select.dataset.customized = "true";

            select.addEventListener("change", () => updateCustomMenu(custom));

            updateCustomMenu(custom);
        });

        if (document.documentElement.dataset.filterMenusReady === "true") {
            return;
        }

        document.documentElement.dataset.filterMenusReady = "true";

        document.addEventListener("click", event => {
            const trigger = event.target.closest(".custom-select-trigger");

            if (trigger) {
                const custom = trigger.closest(".custom-select");
                const menu = $(".custom-select-menu", custom);
                const willOpen = !custom.classList.contains("is-open");

                closeCustomMenus();

                if (willOpen) {
                    custom.classList.add("is-open");
                    menu.hidden = false;
                    trigger.setAttribute("aria-expanded", "true");
                }

                return;
            }

            const option = event.target.closest(".custom-option");

            if (option) {
                const custom = option.closest(".custom-select");
                const field = custom.closest(".filter-field");
                const select = field?.querySelector(".filter-native-select");

                if (!select) return;

                select.value = option.dataset.value;
                select.dispatchEvent(new Event("change", { bubbles: true }));

                closeCustomMenus();
                return;
            }

            if (!event.target.closest(".custom-select")) {
                closeCustomMenus();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeCustomMenus();
        });
    }

    /* =========================================
       FILTROS DEL CATÁLOGO
    ========================================= */

    function getFilteredProducts() {
        return products.filter(product => {
            const matchesColor =
                state.filters.color === "all" ||
                product.colorKey === state.filters.color;

            const matchesOpening =
                state.filters.opening === "all" ||
                product.opening === state.filters.opening;

            const matchesVaseLife =
                state.filters.vaseLife === "all" ||
                product.vaseLife === state.filters.vaseLife;

            const matchesCategory =
                state.filters.category === "all" ||
                product.category === state.filters.category;

            return (
                matchesColor &&
                matchesOpening &&
                matchesVaseLife &&
                matchesCategory
            );
        });
    }


    /* =========================================
       CONTADOR DE PRODUCTOS
    ========================================= */

    function updateProductCount(visibleCount = products.length) {
        const count = $("#productCount");
        if (!count) return;

        const total = products.length;

        count.textContent = state.language === "es"
            ? (visibleCount === total
                ? `${total} variedades`
                : `${visibleCount} de ${total} variedades`)
            : (visibleCount === total
                ? `${total} varieties`
                : `${visibleCount} of ${total} varieties`);
    }


    /* =========================================
       TARJETAS DE ROSAS
    ========================================= */

    function createProductCard(product) {
        const isAvailable = product.available === true && Boolean(product.image);
        const stemPrice = getProductPrice(product.id, "stem");
        const bunchPrice = getProductPrice(product.id, "bunch");
        const stemsPerBunch = getStemsPerBunch(product.id);

        const imageContent = isAvailable
            ? `
                <img
                    class="product-image"
                    src="${product.image}"
                    alt="${product.name[state.language]}"
                    loading="lazy"
                >
            `
            : `
                <div class="product-image-placeholder">
                    <span aria-hidden="true">✿</span>
                    <strong>${text("Próximamente", "Coming soon")}</strong>
                    <small>${text("Fotografía pendiente", "Photo coming soon")}</small>
                </div>
            `;

        return `
            <article class="product-card reveal is-visible">
                <div
                    class="product-image-wrap"
                    data-product-detail="${product.id}"
                    role="button"
                    tabindex="0"
                    aria-label="${text(
                        `Ver presentación de ${product.name.es}`,
                        `View ${product.name.en} presentation`
                    )}"
                >
                    ${imageContent}
                    <span class="product-image-hint">
                        ${text("VER PRESENTACIÓN ↗", "VIEW PRESENTATION ↗")}
                    </span>
                </div>

                <div class="product-info">
                    <span class="product-color">${product.color[state.language]}</span>
                    <h3>${product.name[state.language]}</h3>
                    <p>${product.description[state.language]}</p>

                    <div class="product-price-options">
                        <div class="product-price-option">
                            <span>${text("PRECIO POR TALLO", "PRICE PER STEM")}</span>
                            <strong>${stemPrice !== null ? formatMoney(stemPrice) : text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        <div class="product-price-option">
                            <span>
                                                            ${text("PRECIO POR RAMO", "PRICE PER BUNCH")}
                                ${stemsPerBunch ? ` · ${stemsPerBunch} ${text("TALLOS", "STEMS")}` : ""}
                            </span>
                            <strong>${bunchPrice !== null ? formatMoney(bunchPrice) : text("Por confirmar", "To be confirmed")}</strong>
                        </div>
                    </div>

                    <div class="product-add-options">
                        <button
                            class="add-to-cart"
                            type="button"
                            data-add="${product.id}"
                            data-unit-type="stem"
                            ${isAvailable ? "" : "disabled"}
                        >${text("+ Tallo", "+ Stem")}</button>

                        <button
                            class="add-to-cart"
                            type="button"
                            data-add="${product.id}"
                            data-unit-type="bunch"
                            ${isAvailable ? "" : "disabled"}
                        >${text("+ Ramo", "+ Bunch")}</button>
                    </div>
                </div>
            </article>
        `;
    }


    /* =========================================
       FICHA DE INFORMACIÓN DE LA ROSA
       IMAGEN + DESCRIPCIÓN + DATOS TÉCNICOS
    ========================================= */

    function openProductDetail(productId) {
        const product = products.find(item => item.id === productId);
        if (!product) return;

        const previous = $("#productDetailModal");
        if (previous) {
            if (previous.open) previous.close();
            previous.remove();
        }

      const presentationImage =
    product.presentationImage || product.image;

        const stemPrice = getProductPrice(product.id, "stem");
        const bunchPrice = getProductPrice(product.id, "bunch");
        const stemsPerBunch = getStemsPerBunch(product.id);

        const dialog = document.createElement("dialog");
        dialog.id = "productDetailModal";
        dialog.className = "product-detail-modal product-detail-modal--single";
        dialog.setAttribute("aria-label", text(
            `Información de ${product.name.es}`,
            `${product.name.en} information`
        ));

        dialog.innerHTML = `
            <div class="product-detail-single-content">
                <button
                    type="button"
                    class="product-detail-single-close"
                    aria-label="${text("Cerrar", "Close")}"
                >×</button>

                <div class="product-detail-single-image-wrap">
                    <img
                        class="product-detail-single-image"
                        src="${presentationImage}"
                        alt="${text(
                            `Presentación comercial de ${product.name.es}`,
                            `${product.name.en} commercial presentation`
                        )}"
                    >
                </div>

                <div class="product-detail-single-caption">
                    <span>MARIANE · ROSES OF VOLCANO</span>
                    <h2>${product.name[state.language]}</h2>
                    <p class="product-detail-color">${product.color[state.language]}</p>
                    <p class="product-detail-description">${product.description[state.language]}</p>

                    <div class="product-detail-specifications">
                        <div class="product-detail-specification">
                            <span>${text("Longitud del tallo", "Stem length")}</span>
                            <strong>${product.stemLength || text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        <div class="product-detail-specification">
                            <span>${text("Tamaño del botón", "Bud size")}</span>
                            <strong>${product.budSize || text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        <div class="product-detail-specification">
                            <span>${text("Vida en florero", "Vase life")}</span>
                            <strong>${product.vaseLifeText || text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        <div class="product-detail-specification">
                            <span>${text("Precio por tallo", "Price per stem")}</span>
                            <strong>${stemPrice !== null ? formatMoney(stemPrice) : text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        <div class="product-detail-specification">
                            <span>${text("Precio por ramo", "Price per bunch")}</span>
                            <strong>${bunchPrice !== null ? formatMoney(bunchPrice) : text("Por confirmar", "To be confirmed")}</strong>
                        </div>

                        ${stemsPerBunch ? `
                            <div class="product-detail-specification">
                                <span>${text("Tallos por ramo", "Stems per bunch")}</span>
                                <strong>${stemsPerBunch}</strong>
                            </div>
                        ` : ""}
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(dialog);

        const presentation = $(".product-detail-single-image", dialog);
        presentation.addEventListener("error", () => {
            if (product.image && presentation.src !== new URL(product.image, document.baseURI).href) {
                presentation.src = product.image;
            } else {
                presentation.alt = text("Fotografía pendiente", "Photo coming soon");
            }
        }, { once: true });

        $(".product-detail-single-close", dialog)
            .addEventListener("click", () => dialog.close());

        dialog.addEventListener("click", event => {
            if (event.target === dialog) dialog.close();
        });

        dialog.addEventListener("close", () => dialog.remove(), { once: true });
        dialog.showModal();
    }


    /* =========================================
       PAGINACIÓN DE COLECCIONES
    ========================================= */

    function renderPagination() {
        const lastCollectionPage = collectionDefinitions.length - 1;
        const previousDisabled = currentCollectionPage === 0;
        const nextDisabled = currentCollectionPage >= lastCollectionPage;

        return `
            <nav
                class="catalog-pagination"
                aria-label="${text(
                    "Navegación de colecciones",
                    "Collection navigation"
                )}"
            >

                <button
                    type="button"
                    class="catalog-page-arrow"
                    data-catalog-page="-1"
                    aria-label="${text("Colección anterior", "Previous collection")}"
                    ${previousDisabled ? "disabled" : ""}
                >
                    <span aria-hidden="true">←</span>
                </button>

                <span class="catalog-page-number" aria-live="polite">
                    ${String(currentCollectionPage + 1).padStart(2, "0")}/${String(collectionDefinitions.length).padStart(2, "0")}
                </span>

                <button
                    type="button"
                    class="catalog-page-arrow"
                    data-catalog-page="1"
                    aria-label="${text("Colección siguiente", "Next collection")}"
                    ${nextDisabled ? "disabled" : ""}
                >
                    <span aria-hidden="true">→</span>
                </button>

            </nav>
        `;
    }


    /* =========================================
       RENDERIZAR COLECCIÓN
    ========================================= */

    function renderProductCollections(visibleProducts) {
        const grid = $("#productGrid");
        if (!grid) return;

        const visibleIds = new Set(
            visibleProducts.map(product => product.id)
        );

        const activeCollection =
            collectionDefinitions[currentCollectionPage];

        const collectionProducts =
            activeCollection.products.filter(product =>
                visibleIds.has(product.id)
            );

        const cards = collectionProducts
            .map(createProductCard)
            .join("");

        const emptyCollection = collectionProducts.length === 0
            ? `
                <div class="catalog-no-results">
                    <span aria-hidden="true">✿</span>
                    <h3>${text(
                        "No hay variedades en esta colección",
                        "No varieties in this collection"
                    )}</h3>
                    <p>${text(
                        "Pruebe con otros filtros.",
                        "Try different filters."
                    )}</p>
                </div>
            `
            : "";

        grid.innerHTML = `
            <section class="flower-collection-group">

                <header class="flower-group-heading">

                    <span>MARIANE · ROSES OF VOLCANO</span>

                    <h3>${activeCollection.title[state.language]}</h3>

                    <p>${activeCollection.subtitle[state.language]}</p>

                    <span class="flower-group-count">
                        ${collectionProducts.length}
                        ${text("VARIEDADES", "VARIETIES")}
                    </span>

                </header>

                ${
                    collectionProducts.length > 0
                        ? `<div class="flower-group-grid">${cards}</div>`
                        : emptyCollection
                }

                ${renderPagination()}

            </section>
        `;
    }


    /* =========================================
       RENDERIZAR CATÁLOGO
    ========================================= */

    function renderProducts() {
        const grid = $("#productGrid");
        if (!grid) return;

        const visible = getFilteredProducts();

        if (visible.length === 0) {
            currentCollectionPage = 0;

            grid.innerHTML = `
                <div class="catalog-no-results">
                    <span aria-hidden="true">✿</span>

                    <h3>${text(
                        "No encontramos variedades",
                        "No varieties found"
                    )}</h3>

                    <p>${text(
                        "Pruebe con otros filtros para explorar nuestra colección.",
                        "Try different filters to explore our collection."
                    )}</p>

                    <button
                        type="button"
                        class="clear-filters"
                        data-clear-filters
                    >
                        ${text("Limpiar filtros", "Clear filters")}
                    </button>
                </div>
            `;

            updateProductCount(0);
            return;
        }

        if (currentCollectionPage >= collectionDefinitions.length) {
            currentCollectionPage = collectionDefinitions.length - 1;
        }

        const activeCollection =
            collectionDefinitions[currentCollectionPage];

        const hasProductsInCurrentCollection =
            activeCollection.products.some(product =>
                visible.some(item => item.id === product.id)
            );

        if (!hasProductsInCurrentCollection) {
            currentCollectionPage = 0;
        }

        renderProductCollections(visible);
        updateProductCount(visible.length);
    }


    /* =========================================
       LEER LOS FILTROS
    ========================================= */

    function setFilters() {
        state.filters.color = $("#filterColor")?.value || "all";
        state.filters.opening = $("#filterOpening")?.value || "all";
        state.filters.vaseLife = $("#filterVaseLife")?.value || "all";
        state.filters.category = $("#filterCategory")?.value || "all";

        currentCollectionPage = 0;

        syncCustomFilterDropdowns();
        renderProducts();
    }


    /* =========================================
       COMPATIBILIDAD CON FILTROS ANTIGUOS
    ========================================= */

    function setFilter(filter) {
        state.filters.category = filter;

        const categorySelect = $("#filterCategory");

        if (categorySelect) {
            categorySelect.value = filter;
        }

        $$(".filter-chip").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === filter
            );
        });

        currentCollectionPage = 0;
        syncCustomFilterDropdowns();
        renderProducts();
    }


    /* =========================================
       LIMPIAR FILTROS
    ========================================= */

    function clearFilters() {
        state.filters = {
            color: "all",
            opening: "all",
            vaseLife: "all",
            category: "all"
        };

        customFilterSelectors.forEach(selector => {
            const select = $(selector);
            if (select) select.value = "all";
        });

        $$(".filter-chip").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );
        });

        currentCollectionPage = 0;

        closeCustomMenus();
        syncCustomFilterDropdowns();
        renderProducts();
    }


    /* =========================================
       CARRITO MARIANE — TALLOS Y RAMOS
    ========================================= */

    function createCartKey(productId, unitType) {
        return `${productId}::${unitType}`;
    }

    function parseCartKey(key) {
        const separator = key.lastIndexOf("::");
        if (separator < 0) {
            return { productId: key, unitType: "stem" };
        }
        return {
            productId: key.slice(0, separator),
            unitType: key.slice(separator + 2)
        };
    }

    function getCurrentOrderType() {
        const selected = $("#cartOrderType")?.value || "Compra minorista";
        return selected.toLowerCase().includes("mayorista") ? "wholesale" : "retail";
    }
        function addToCart(productId, unitType = "stem") {
        const product = products.find(item => item.id === productId);
        if (!product || !product.available || !product.image) {
            showToast(text(
                "Esta variedad estará disponible próximamente.",
                "This variety will be available soon."
            ));
            return;
        }

        if (!["stem", "bunch"].includes(unitType)) return;

        const key = createCartKey(productId, unitType);
        state.cart.set(key, (state.cart.get(key) || 0) + 1);
        updateCart();

        showToast(text(
            `${product.name.es} agregado al pedido como ${unitType === "stem" ? "tallo" : "ramo"}.`,
            `${product.name.en} added to your order as a ${unitType}.`
        ));
    }

    function changeQuantity(cartKey, amount) {
        const next = (state.cart.get(cartKey) || 0) + amount;
        if (next <= 0) state.cart.delete(cartKey);
        else state.cart.set(cartKey, next);
        updateCart();
    }

    function getCartItemsForAPI() {
        return Array.from(state.cart.entries()).map(([key, quantity]) => {
            const { productId, unitType } = parseCartKey(key);
            return {
                product_id: productId,
                quantity: Number(quantity),
                unit_type: unitType
            };
        });
    }

    function updateCart() {
        const entries = Array.from(state.cart.entries());
        const count = entries.reduce((sum, [, quantity]) => sum + quantity, 0);

        const countElement = $("#cartCount");
        if (countElement) countElement.textContent = String(count);

        const itemsElement = $("#cartItems");
        const emptyElement = $("#cartEmpty");
        const footerElement = $("#cartFooter");
        if (!itemsElement || !emptyElement || !footerElement) return;

        emptyElement.hidden = entries.length > 0;
        footerElement.hidden = entries.length === 0;

        const orderType = getCurrentOrderType();
        const isWholesale = orderType === "wholesale";
        let estimatedSubtotal = 0;
        let allPricesAvailable = true;

        const lines = entries.map(([key, quantity]) => {
            const { productId, unitType } = parseCartKey(key);
            const product = products.find(item => item.id === productId);
            if (!product) return "";

            const unitPrice = getProductPrice(productId, unitType);
            const stemsPerBunch = getStemsPerBunch(productId);
            const unitLabel = unitType === "stem"
                ? text("Por tallo", "Per stem")
                : text("Por ramo", "Per bunch");
            const packageDetail = unitType === "bunch"
                ? (stemsPerBunch
                    ? `${stemsPerBunch} ${text("tallos por ramo", "stems per bunch")}`
                    : text("Contenido por confirmar", "Contents to be confirmed"))
                : text("Unidad individual", "Individual stem");

            let pricingHtml;
            if (isWholesale) {
                pricingHtml = `<div class="cart-line-pricing"><strong>${text("Precio según cotización", "Price by quotation")}</strong></div>`;
            } else if (unitPrice !== null) {
                const lineTotal = unitPrice * quantity;
                estimatedSubtotal += lineTotal;
                pricingHtml = `
                    <div class="cart-line-pricing">
                        <span>${formatMoney(unitPrice)} × ${quantity}</span>
                        <strong>${formatMoney(lineTotal)}</strong>
                    </div>
                `;
            } else {
                allPricesAvailable = false;
                pricingHtml = `
                    <div class="cart-line-pricing">
                        <strong>${text("Precio por configurar", "Price not configured")}</strong>
                    </div>
                `;
            }

            const encodedKey = encodeURIComponent(key);
            return `
                <div class="cart-line">
                    <img src="${product.image}" alt="${product.name[state.language]}">
                    <div class="cart-line-info">
                        <h3>${product.name[state.language]}</h3>
                        <p>${product.color[state.language]}</p>
                        <span class="cart-line-unit">${unitLabel} · ${packageDetail}</span>
                        <div class="quantity-controls">
                            <button type="button" data-quantity="-1" data-cart-key="${encodedKey}" aria-label="${text("Disminuir cantidad", "Decrease quantity")}">−</button>
                            <span>${quantity}</span>
                            <button type="button" data-quantity="1" data-cart-key="${encodedKey}" aria-label="${text("Aumentar cantidad", "Increase quantity")}">+</button>
                        </div>
                        ${pricingHtml}
                    </div>
                    <button type="button" class="remove-item" data-remove-key="${encodedKey}">
                        ${text("Quitar", "Remove")}
                    </button>
                </div>
            `;
        }).join("");

        let summaryHtml = "";
        if (!isWholesale && entries.length > 0 && allPricesAvailable) {
            summaryHtml = `
                <div class="cart-summary">
                    <span>${text("Subtotal de productos (antes de impuestos y entrega)", "Product subtotal (before tax and delivery)")}</span>
                    <strong>${formatMoney(estimatedSubtotal)}</strong>
                </div>
            `;
        }

        itemsElement.innerHTML = lines + summaryHtml;

        const cartNote = $(".cart-note", footerElement);
        if (cartNote) {
            cartNote.textContent = isWholesale
                ? text(
                    "Los pedidos mayoristas se gestionan mediante cotización personalizada. No se realiza ningún cobro desde el catálogo.",
                    "Wholesale orders are handled through a custom quotation. No payment is taken from the catalogue."
                )
                : text(
                    "El total definitivo, impuestos aplicables y entrega se confirmarán en el proceso de pago.",
                    "The final amount, applicable taxes and delivery will be confirmed during checkout."
                );
        }

        const submitButton = $("#prepareCart");
        if (submitButton) {
            submitButton.textContent = isWholesale
                ? text("Enviar solicitud de cotización", "Request a quotation")
                : text("Continuar al pago", "Continue to payment");
        }
    }

    /* =========================================
       ABRIR Y CERRAR CARRITO
    ========================================= */

    function openCart() {
        $("#cartDrawer")?.classList.add("is-open");
        $("#cartBackdrop")?.classList.add("is-open");
        $("#cartDrawer")?.setAttribute("aria-hidden", "false");

        document.body.classList.add("cart-open");
    }

    function closeCart() {
        $("#cartDrawer")?.classList.remove("is-open");
        $("#cartBackdrop")?.classList.remove("is-open");
        $("#cartDrawer")?.setAttribute("aria-hidden", "true");

        document.body.classList.remove("cart-open");
    }


    /* =========================================
       PREPARAR SOLICITUD DEL CARRITO
    ========================================= */

    async function prepareCartRequest() {
        if (state.cart.size === 0) {
            showToast(text(
                "Agregue al menos una rosa a su pedido.",
                "Add at least one rose to your order."
            ));
            return;
        }

        const button = $("#prepareCart");
        if (button?.disabled) return;

        const originalButtonText = button?.textContent || "";

        try {
            if (button) {
                button.disabled = true;
                button.textContent = text("PROCESANDO...", "PROCESSING...");
            }

            const form = $("#quoteForm");
            if (!form) {
                throw new Error(text(
                    "No se encontró el formulario de datos del cliente.",
                    "The customer details form was not found."
                ));
            }

            // El pedido necesita nombre, correo y país. reportValidity también
            // comprueba los campos marcados como obligatorios en el HTML.
            if (!form.reportValidity()) {
                closeCart();
                $("#contacto")?.scrollIntoView({ behavior: "smooth", block: "start" });
                return;
            }

            const orderType = getCurrentOrderType();
            const formData = new FormData(form);

            const customer = {
                name: String(formData.get("name") || "").trim(),
                email: String(formData.get("email") || "").trim(),
                company: String(formData.get("company") || "").trim(),
                phone: String(formData.get("phone") || "").trim(),
                country: String(formData.get("country") || "").trim(),
                buyer_type: String(formData.get("buyerType") || "").trim()
            };

            if (!customer.name || !customer.email) {
                throw new Error(text(
                    "Complete su nombre y correo electrónico.",
                    "Please enter your name and email address."
                ));
            }

            const items = getCartItemsForAPI();
            if (!items.length) {
                throw new Error(text(
                    "El carrito no contiene productos válidos.",
                    "The cart does not contain valid products."
                ));
            }

            const notes = [
                formData.get("volume") ? `${text("Volumen estimado", "Estimated volume")}: ${formData.get("volume")}` : "",
                formData.get("interest") ? `${text("Variedades de interés", "Preferred varieties")}: ${formData.get("interest")}` : "",
                formData.get("message") ? `${text("Mensaje", "Message")}: ${formData.get("message")}` : ""
            ].filter(Boolean).join("\n\n");

            const requestBody = {
                order_type: orderType,
                customer,
                items,
                notes
            };

            // Si el servidor ya creó un pedido minorista pero el checkout falló,
            // reutilizamos el mismo pedido para no duplicarlo al reintentar.
            const signature = JSON.stringify(requestBody);
            let orderId = null;
            let created = null;

            if (
                orderType === "retail" &&
                state.pendingRetailOrder &&
                state.pendingRetailOrder.signature === signature
            ) {
                orderId = state.pendingRetailOrder.orderId;
            } else {
                state.pendingRetailOrder = null;

                const orderResponse = await fetch(`${API_BASE_URL}/api/orders`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(requestBody)
                });

                created = await orderResponse.json().catch(() => ({}));

                if (!orderResponse.ok) {
                    throw new Error(getApiErrorMessage(
                        created,
                        text("No se pudo registrar el pedido.", "The order could not be registered.")
                    ));
                }

                orderId = created.order_id;
                if (!orderId) {
                    throw new Error(text(
                        "El servidor no devolvió el número del pedido.",
                        "The server did not return an order number."
                    ));
                }

                if (orderType === "retail") {
                    state.pendingRetailOrder = { orderId, signature };
                }
            }

            // Los pedidos mayoristas se guardan como cotización: no se cobra en línea.
            if (orderType === "wholesale") {
                state.cart.clear();
                updateCart();
                closeCart();

                const emailStatus = created?.email_notification_sent
                    ? text(
                        "MARIANE también recibió la notificación por correo.",
                        "MARIANE also received an email notification."
                    )
                    : text(
                        "La solicitud quedó registrada. El aviso por correo del servidor aún debe configurarse.",
                        "The inquiry was registered. Server email notifications still need configuration."
                    );

                showCartResult(
                    `${text("Solicitud mayorista registrada correctamente.", "Wholesale inquiry registered successfully.")}\n\n` +
                    `${text("Número de solicitud", "Inquiry number")}: ${orderId}\n\n${emailStatus}`
                );
                showToast(text("Solicitud de cotización registrada.", "Quotation request registered."));
                return;
            }

            // Los minoristas pasan al checkout alojado por Kushki.
            const checkoutResponse = await fetch(
                `${API_BASE_URL}/api/orders/${encodeURIComponent(orderId)}/checkout`,
                { method: "POST" }
            );

            const checkout = await checkoutResponse.json().catch(() => ({}));
            if (!checkoutResponse.ok) {
                throw new Error(
                    `${getApiErrorMessage(checkout, text("No se pudo iniciar el pago.", "Payment could not be started."))} ` +
                    `${text("Su pedido quedó registrado con el número", "Your order was registered with number")}: ${orderId}.`
                );
            }

            if (!checkout.payment_url || !/^https:\/\//i.test(checkout.payment_url)) {
                throw new Error(text(
                    `El pedido ${orderId} quedó registrado, pero el servidor no devolvió un enlace de pago HTTPS.`,
                    `Order ${orderId} was registered, but the server did not return an HTTPS payment link.`
                ));
            }

            // Vaciar el carrito solo cuando se haya recibido un enlace de pago válido.
            state.cart.clear();
            state.pendingRetailOrder = null;
            updateCart();
            closeCart();

            showToast(text("Abriendo el pago seguro...", "Opening secure checkout..."));
            window.location.assign(checkout.payment_url);

        } catch (error) {
            console.error("Error al procesar pedido MARIANE:", error);

            const message = error instanceof TypeError && error.message === "Failed to fetch"
                ? text(
                    "No se pudo conectar con el backend. Compruebe que FastAPI esté iniciado en http://127.0.0.1:8001 y que CORS permita el origen de Live Server.",
                    "Could not connect to the backend. Check that FastAPI is running at http://127.0.0.1:8001 and that CORS allows the Live Server origin."
                )
                : error.message || text(
                    "No se pudo procesar el pedido. Inténtelo nuevamente.",
                    "The order could not be processed. Please try again."
                );

            showCartResult(message, true);

        } finally {
            if (button) {
                button.disabled = false;
                button.textContent = originalButtonText || text("Continuar", "Continue");
            }
        }
    }


    /* =========================================
       CAMBIAR IDIOMA
    ========================================= */

    function setLanguage(language) {
        state.language = language;
        document.documentElement.lang = language;

        $$("[data-es][data-en]").forEach(element => {
            const value = element.dataset[language];
            if (value === undefined) return;

            if (
                element.tagName === "H1" ||
                element.tagName === "H2"
            ) {
                element.innerHTML = value.replaceAll("|", "<br>");
            } else if (
                element.classList.contains("collection-view-all")
            ) {
                element.innerHTML = `${value}<span>↗</span>`;
            } else {
                element.innerHTML = value;
            }
        });

        const switchButton = $("#languageSwitch");

        if (switchButton) {
            switchButton.textContent =
                language === "es" ? "EN" : "ES";
        }

        syncCustomFilterDropdowns();
        renderProducts();
        updateCart();
    }


    /* =========================================
       ANIMACIONES AL DESPLAZARSE
    ========================================= */

    let revealObserver = null;
        function setupScrollReveal() {
        const elements = $$(".reveal:not(.is-visible)");

        if (!("IntersectionObserver" in window)) {
            elements.forEach(element =>
                element.classList.add("is-visible")
            );
            return;
        }

        if (!revealObserver) {
            revealObserver = new IntersectionObserver(
                (entries, currentObserver) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            currentObserver.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.12 }
            );
        }

        elements.forEach(element => revealObserver.observe(element));
    }


    /* =========================================
       PANTALLA DE BIENVENIDA
    ========================================= */

    function setupWelcome() {
        const welcome = $("#mfWelcomeScreen");
        const enterButton = $("[data-mf-enter]");
        const bloom = $("#mfTransitionFlower");

        if (!welcome || !enterButton) {
            document.body.classList.remove("welcome-active");
            return;
        }

        enterButton.addEventListener("click", () => {
            if (enterButton.disabled) return;

            enterButton.disabled = true;

            document.body.classList.add("welcome-transitioning");
            document.body.classList.remove("welcome-active");

            bloom?.classList.add("is-active");
            welcome.classList.add("is-leaving");

            window.setTimeout(() => {
                welcome.remove();
                bloom?.remove();
                document.body.classList.remove("welcome-transitioning");
                setupScrollReveal();
            }, 1000);
        });
    }


    /* =========================================
       MEGA MENÚ MARIANE
    ========================================= */

    function setupMegaMenu() {
        const items = $$(".nav-item-mega");
        if (!items.length) return;

        const hoverEnabled = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        function closeMegaMenus(except = null) {
            items.forEach(item => {
                if (item === except) return;

                item.classList.remove("is-open");

                $(".mega-toggle", item)
                    ?.setAttribute("aria-expanded", "false");
            });
        }

        items.forEach(item => {
            const toggle = $(".mega-toggle", item);
            const menu = $(".mega-menu", item);

            if (!toggle || !menu) return;

            item.addEventListener("mouseenter", () => {
                if (!hoverEnabled.matches) return;

                closeMegaMenus(item);
                item.classList.add("is-open");
                toggle.setAttribute("aria-expanded", "true");
            });

            item.addEventListener("mouseleave", () => {
                if (!hoverEnabled.matches) return;

                item.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
            });

            toggle.addEventListener("click", event => {
                event.preventDefault();
                event.stopPropagation();

                const willOpen = !item.classList.contains("is-open");

                closeMegaMenus(item);
                item.classList.toggle("is-open", willOpen);

                toggle.setAttribute("aria-expanded", String(willOpen));
            });

            menu.addEventListener("click", event => {
                if (event.target.closest("a")) closeMegaMenus();
            });
        });

        document.addEventListener("click", event => {
            if (!event.target.closest(".main-navigation")) {
                closeMegaMenus();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeMegaMenus();
        });
    }


    /* =========================================
       SMART STICKY HEADER
    ========================================= */

    function setupSmartHeader() {
        const header = $(".site-header");
        if (!header) return;

        let lastScroll = window.scrollY;

        const threshold = 120;
        const sensitivity = 6;

        function handleScroll() {
            const currentScroll = window.scrollY;

            if (currentScroll <= 30) {
                header.classList.remove(
                    "header-hidden",
                    "header-scrolled"
                );

                header.classList.add("header-at-top");
                lastScroll = currentScroll;
                return;
            }

            header.classList.remove("header-at-top");

            const difference = currentScroll - lastScroll;

            if (difference > sensitivity && currentScroll > threshold) {
                header.classList.add("header-hidden");
                header.classList.remove("header-scrolled");
            }

            if (difference < -sensitivity) {
                header.classList.remove("header-hidden");
                header.classList.add("header-scrolled");
            }

            lastScroll = currentScroll;
        }

        window.addEventListener("scroll", handleScroll, {
            passive: true
        });

        header.classList.add("header-at-top");
    }


    /* =========================================
       FILTROS FLOTANTES EN EL CATÁLOGO
    ========================================= */

    function setupCatalogFiltersVisibility() {
        const catalog = $("#coleccion");
        const filters = $("#catalogFilters");

        if (!catalog || !filters) return;

        function checkVisibility() {
            const position = catalog.getBoundingClientRect();

            const isInsideCatalog =
                position.top < window.innerHeight - 80 &&
                position.bottom > 140;

            filters.classList.toggle(
                "catalog-filters-visible",
                isInsideCatalog
            );
        }

        checkVisibility();

        window.addEventListener("scroll", checkVisibility, {
            passive: true
        });

        window.addEventListener("resize", checkVisibility);
    }


    /* =========================================
       EVENTOS DE LA PÁGINA
    ========================================= */

    function bindEvents() {

        $("#productGrid")?.addEventListener("click", event => {
            const detail = event.target.closest("[data-product-detail]");
            if (detail) openProductDetail(detail.dataset.productDetail);
        });

        $("#productGrid")?.addEventListener("keydown", event => {
            const detail = event.target.closest("[data-product-detail]");
            if (!detail || !["Enter", " "].includes(event.key)) return;

            event.preventDefault();
            openProductDetail(detail.dataset.productDetail);
        });

        customFilterSelectors.forEach(selector => {
            $(selector)?.addEventListener("change", setFilters);
        });

        $("#clearFilters")?.addEventListener("click", clearFilters);

        $("#productGrid")?.addEventListener("click", event => {
            if (event.target.closest("[data-clear-filters]")) {
                clearFilters();
            }
        });

        // Navegación de las dos colecciones.
        $("#productGrid")?.addEventListener("click", event => {
            const button = event.target.closest("[data-catalog-page]");
            if (!button || button.disabled) return;

            const nextPage =
                currentCollectionPage + Number(button.dataset.catalogPage);

            if (nextPage < 0 || nextPage >= collectionDefinitions.length) return;

            currentCollectionPage = nextPage;
            renderProducts();
        });

        // Filtros antiguos.
        $("#filters")?.addEventListener("click", event => {
            const button = event.target.closest("[data-filter]");
            if (button) setFilter(button.dataset.filter);
        });

        // Agregar tallos o ramos.
        $("#productGrid")?.addEventListener("click", event => {
            const button = event.target.closest("[data-add]");
            if (!button || button.disabled) return;

            addToCart(
                button.dataset.add,
                button.dataset.unitType || "stem"
            );
        });

        // Modificar cantidades y eliminar productos.
        $("#cartItems")?.addEventListener("click", event => {
            const quantityButton = event.target.closest("[data-quantity]");
            const removeButton = event.target.closest("[data-remove-key]");

            if (quantityButton) {
                const cartKey = decodeURIComponent(
                    quantityButton.dataset.cartKey
                );

                changeQuantity(
                    cartKey,
                    Number(quantityButton.dataset.quantity)
                );
            }

            if (removeButton) {
                const cartKey = decodeURIComponent(
                    removeButton.dataset.removeKey
                );

                state.cart.delete(cartKey);
                updateCart();
            }
        });

        // Carrito.
        $("#openCart")?.addEventListener("click", openCart);
        $("#closeCart")?.addEventListener("click", closeCart);
        $("#cartBackdrop")?.addEventListener("click", closeCart);
        $("#prepareCart")?.addEventListener("click", prepareCartRequest);

        $("#cartOrderType")?.addEventListener("change", updateCart);

        // Formulario de contacto.
        const quoteForm = $("#quoteForm");

        if (quoteForm) {
            quoteForm.addEventListener("submit", event => {
                event.preventDefault();

                if (!quoteForm.reportValidity()) return;

                const data = new FormData(quoteForm);
                const isEnglish = state.language === "en";

                const value = name =>
                    String(data.get(name) || "").trim() ||
                    (isEnglish ? "Not provided" : "No especificado");

                const message = isEnglish
                    ? `NEW BUSINESS INQUIRY — MARIANE\n\nCUSTOMER INFORMATION\nName: ${value("name")}\nEmail: ${value("email")}\nCompany: ${value("company")}\nLocation: ${value("country")}\n\nBUSINESS DETAILS\nInquiry type: ${value("buyerType")}\nEstimated volume: ${value("volume")}\nPreferred roses or varieties: ${value("interest")}\n\nMESSAGE\n${value("message")}\n\nMARIANE · ROSES OF VOLCANO — FLORAL`
                    : `NUEVA SOLICITUD COMERCIAL — MARIANE\n\nDATOS DEL CLIENTE\nNombre: ${value("name")}\nCorreo electrónico: ${value("email")}\nEmpresa: ${value("company")}\nUbicación: ${value("country")}\n\nINFORMACIÓN COMERCIAL\nTipo de solicitud: ${value("buyerType")}\nVolumen estimado: ${value("volume")}\nRosas o variedades de interés: ${value("interest")}\n\nMENSAJE\n${value("message")}\n\nMARIANE · ROSES OF VOLCANO — FLORAL`;

                const whatsappUrl =
                    `https://wa.me/593995678867?text=${encodeURIComponent(message)}`;

                const emailSubject = isEnglish
                    ? "New business inquiry — MARIANE"
                    : "Nueva solicitud comercial — MARIANE";

                const emailUrl =
                    `mailto:marianacabascango@hotmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(message)}`;

                const result = $("#formResult");
                if (!result) return;

                result.hidden = false;
                result.replaceChildren();

                const intro = document.createElement("p");

                intro.textContent = isEnglish
                    ? "Your inquiry is ready. Choose how to contact MARIANE:"
                    : "Su solicitud está preparada. Elija cómo desea contactar con MARIANE:";

                const links = document.createElement("div");
                links.className = "inquiry-channel-links";

                const whatsappLink = document.createElement("a");
                whatsappLink.href = whatsappUrl;
                whatsappLink.target = "_blank";
                whatsappLink.rel = "noopener noreferrer";

                whatsappLink.textContent = isEnglish
                    ? "SEND BY WHATSAPP ↗"
                    : "ENVIAR POR WHATSAPP ↗";

                const emailLink = document.createElement("a");
                emailLink.href = emailUrl;

                emailLink.textContent = isEnglish
                    ? "PREPARE EMAIL ↗"
                    : "PREPARAR CORREO ↗";

                links.append(whatsappLink, emailLink);
                result.append(intro, links);

                result.scrollIntoView({
                    behavior: "smooth",
                    block: "nearest"
                });
            });
        }

        // Idioma.
        $("#languageSwitch")?.addEventListener("click", () => {
            setLanguage(state.language === "es" ? "en" : "es");
        });

        // Ir al catálogo.
        $("#retailStart")?.addEventListener("click", () => {
            $("#coleccion")?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });

        // Continuar comprando.
        $("#continueShopping")?.addEventListener("click", closeCart);

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeCart();
                closeCustomMenus();
            }
        });
    }


    /* =========================================
       INICIALIZACIÓN
    ========================================= */

    function initialize() {
        setupSmartHeader();
        setupCatalogFiltersVisibility();

        const year = $("#year");

        if (year) {
            year.textContent = String(new Date().getFullYear());
        }

        setupLogos();
        setupMegaMenu();

        const petalLayer = $("#petalLayer");

        if (petalLayer) {
            petalLayer.replaceChildren();
        }

        currentCollectionPage = 0;

        renderProducts();
        updateCart();

        setupCustomFilterDropdowns();
        bindEvents();
        loadCatalogPricing();
        setupWelcome();
        setupScrollReveal();
    }


    /* =========================================
       EJECUCIÓN
    ========================================= */

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initialize,
            { once: true }
        );
    } else {
        initialize();
    }

})();