// =====================================================
// CONFIGURACIÓN DE LA TIENDA
// =====================================================
const PHONE_NUMBER = "18494268576";
const SERVER_NAME = "Dream Y0002 NA";
const VENDOR_NAME = "Sr:X";
const PRICE_PER_1M_LINKS = 1.50;
const STORAGE_KEY = "oh_market_cart_v1";
const LANG_STORAGE_KEY = "oh_market_lang";

// =====================================================
// DICCIONARIO DE INTERNACIONALIZACIÓN (i18n)
// =====================================================
const TRANSLATIONS = {
  es: {
    // Nav & Hero
    nav_home: "Inicio",
    nav_calculator: "Energy Links",
    nav_deviants: "Catálogo Deviants",
    nav_steps: "Cómo Comprar",
    nav_payments: "Método de Pago",
    nav_faq: "Preguntas Frecuentes",
    nav_contact: "Contacto",
    nav_cart: "Mi Pedido",
    nav_tagline: "Deviants y Energy Links sin esperas",
    server_online: "Online",

    hero_badge: "Tienda Oficial Once Human",
    hero_title_1: "DEVIANTS &",
    hero_title_2: "ENERGY LINKS",
    hero_desc: "Domina el servidor <strong>Dream Y0002 NA</strong> con el mejor equipamiento, Deviants de combate de máximo nivel y Energy Links al mejor precio del mercado.",
    hero_server_label: "Servidor:",
    hero_live_status: "Vendedor Online • Entrega Inmediata",
    hero_popular_label: "Populares:",
    hero_trust_tag1: "Pago Seguro con Zelle",
    hero_trust_tag2: "Entrega In-Game en 5-15 min",
    hero_trust_tag3: "Atención Directa Sr:X",
    btn_catalog: "Ver Catálogo Deviants",
    btn_calculator: "Calculadora de Links",
    btn_hero_wa: "Escribir por WhatsApp",
    hero_stat_links_val: "+500M+",
    hero_stat_links_lbl: "Links Entregados",
    hero_stat_deviants_val: "50+",
    hero_stat_deviants_lbl: "Deviants en Stock",
    hero_stat_time_val: "<10 min",
    hero_stat_time_lbl: "Entrega Promedio",
    hero_stat_trust_val: "100%",
    hero_stat_trust_lbl: "Transacciones Seguras",

    // Calculadora
    calc_title: "Calculadora de Energy Links",
    calc_subtitle: "Cotiza al instante la cantidad de links que necesitas y pide directo por WhatsApp.",
    calc_amount_label: "Cantidad de Energy Links:",
    calc_placeholder: "Ej: 1000000",
    calc_slider_label: "Ajustar cantidad con barra deslizante:",
    calc_slider_min: "1M",
    calc_slider_max: "100M",
    calc_est_price: "Precio estimado:",
    calc_note: "Tasa: $1.50 USD por cada 1,000,000 Energy Links.",
    calc_delivery_time: "⏱️ Tiempo de entrega estimado: 5 a 15 minutos en Dream Y0002 NA",
    btn_order_links: "Ordenar Energy Links por WhatsApp",
    btn_copy_quote: "Copiar Cotización",
    calc_quote_copied: "¡Cotización copiada al portapapeles!",
    calc_invalid_alert: "Por favor ingresa una cantidad válida de Energy Links.",
    wa_links_msg: (vendor, amount, server, price) =>
      `Hola ${vendor}, quiero comprar ${amount} Energy Links en el servidor ${server}. Precio estimado: ${price}. ¿Tienes disponibilidad para entrega inmediata?`,

    // Catálogo
    catalog_title: "Catálogo de Deviants Disponibles",
    catalog_subtitle: "Deviants de alto nivel listos para transferir de inmediato en Dream Y0002 NA",
    search_placeholder: "Buscar Deviant por nombre o descripción (ej: Lobo, Wish, Sol...)",
    sort_label: "Ordenar:",
    sort_default: "Destacados",
    sort_price_asc: "Precio: Menor a Mayor",
    sort_price_desc: "Precio: Mayor a Menor",
    sort_name_asc: "Nombre: A - Z",
    sort_name_desc: "Nombre: Z - A",
    filter_all: "Todos",
    filter_starfall: "Starfall",
    filter_lunar: "Lunar",
    filter_caos: "Caos",
    filter_aberrante: "Aberrante",
    filter_infrasonicos: "Infrasónicos",
    filter_otros: "Otros Deviants",
    available_badge: "Disponible",
    btn_add: "Agregar",
    btn_added: "✓ ¡Agregado!",
    aria_add: "Agregar {name} al pedido",
    results_count: (count) => `${count} Deviants disponibles`,
    toolbar_updated: "Actualizado para Dream Y0002 NA",
    no_results_title: "No se encontraron Deviants",
    no_results_desc: (query) => `No hay coincidencias para "<strong>${query}</strong>" en esta categoría.`,
    btn_show_all: "Mostrar todos",

    // Carrito
    cart_title: "Tu Pedido de Deviants",
    cart_subtitle: "Selecciona los Deviants que deseas y envía la lista completa por WhatsApp con un solo clic.",
    cart_selected_count: (count) => `${count} ${count === 1 ? 'seleccionado' : 'seleccionados'}`,
    cart_clear_title: "Vaciar lista",
    cart_clear_btn: "Vaciar",
    cart_empty_text: "No has agregado Deviants a tu pedido todavía. ¡Haz clic en <strong>Agregar</strong> en las tarjetas de abajo!",
    cart_total_label: "Total estimado:",
    btn_copy_cart: "Copiar Pedido",
    btn_send_cart: "Enviar Pedido por WhatsApp",
    cart_copied: "¡Pedido copiado al portapapeles!",
    cart_confirm_clear: "¿Deseas vaciar todos los Deviants seleccionados?",
    cart_added_toast: (name) => `¡${name} añadido al pedido!`,
    floating_cart_view: "Ver Pedido",
    floating_cart_items: (count) => `${count} ${count === 1 ? 'item' : 'items'}`,
    wa_cart_header: (vendor, server) => `¡Hola ${vendor}! Quiero realizar el siguiente pedido de Deviants en el servidor *${server}*:

`,
    wa_cart_footer: (totalItems, totalUSD) => `
📦 Total de Deviants: ${totalItems}
💰 Monto Total: *${totalUSD}*

¿Los tienes listos para transferir in-game?`,

    // Pasos
    steps_title: "¿Cómo Funciona la Compra?",
    steps_subtitle: "Proceso transparente, rápido y 100% seguro dentro del juego en Dream Y0002 NA.",
    step1_title: "1. Arma tu Pedido",
    step1_desc: "Selecciona tus Deviants en el catálogo o cotiza tus Energy Links con la calculadora.",
    step2_title: "2. Confirma y Paga",
    step2_desc: "Acordamos disponibilidad y punto de encuentro por WhatsApp. Pagas por Zelle de forma rápida y segura.",
    step3_title: "3. Entrega In-Game",
    step3_desc: "Nos coordinamos en el servidor <strong>Dream Y0002 NA</strong> y recibes tus ítems en 5 a 15 minutos.",

    // Método de Pago (Únicamente Zelle)
    payments_title: "Método de Pago Aceptado",
    payments_subtitle: "Transacción rápida, directa y 100% segura",
    pay_zelle: "Zelle",
    pay_zelle_desc: "Transferencias bancarias directas e instantáneas en USD sin comisiones extra. Coordinamos los datos de pago al instante por WhatsApp.",

    // Garantías
    feat1_title: "Seguridad 100%",
    feat1_desc: "Transacciones directas dentro del juego en el servidor Dream Y0002 NA sin riesgos.",
    feat2_title: "Entrega Ultra Rápida",
    feat2_desc: "Coordinación inmediata por WhatsApp. Entrega completada habitualmente en menos de 10 minutos.",
    feat3_title: "Atención Directa",
    feat3_desc: "Trato directo con Sr:X sin intermediarios, bots ni comisiones abusivas.",
    feat4_title: "Deviants Legítimos",
    feat4_desc: "Todos los Deviants provienen de juego legítimo con estadísticas y habilidades listas para usar.",

    // Testimonios
    testimonials_title: "Opiniones de Clientes Satisfechos",
    testimonials_subtitle: "Jugadores del servidor Dream Y0002 NA recomiendan nuestro servicio",
    test1_name: "Carlos R.",
    test1_server: "Meta-Human • Dream Y0002 NA",
    test1_comment: "¡Entrega súper rápida! Compré Energy Links y en menos de 10 minutos ya los tenía en mi inventario. Excelente atención del Sr:X.",
    test2_name: "Valkyrie_99",
    test2_server: "Líder de Hive • Dream Y0002 NA",
    test2_comment: "Excelente atención y catálogo completo. Me llevé la Medusa Polar y el Lobo en cuestión de minutos. Pago rápido por Zelle y 100% recomendado.",
    test3_name: "GhostRider_NA",
    test3_server: "PvP Veteran • Dream Y0002 NA",
    test3_comment: "El mejor trader del servidor. Trato serio, amable y sin vueltas. Ya es mi tienda de confianza para cada ciclo del juego.",

    // FAQ
    faq_title: "Preguntas Frecuentes (FAQ)",
    faq_subtitle: "Resolvemos tus dudas antes de realizar tu compra",
    faq_q1: "¿Cómo se realiza la entrega dentro del juego?",
    faq_a1: "Nos coordinamos directamente por WhatsApp. Te indicamos un punto de encuentro seguro en el servidor <strong>Dream Y0002 NA</strong> (como una zona neutral o territorio) y realizamos el intercambio del Deviant o los Energy Links de forma inmediata y 100% segura.",
    faq_q2: "¿Cuánto tiempo tarda la entrega?",
    faq_a2: "En la gran mayoría de los casos, la entrega se completa entre 5 y 15 minutos una vez confirmado el pago y coordinada la hora dentro del juego.",
    faq_q3: "¿Qué métodos de pago aceptan?",
    faq_a3: "Aceptamos <strong>Zelle</strong> para transferencias bancarias directas e instantáneas en USD sin comisiones. Escríbenos por WhatsApp y te facilitamos los datos exactos.",
    faq_q4: "¿Los Deviants están garantizados y qué nivel tienen?",
    faq_a4: "Todos los Deviants provienen de juego legítimo, están en perfecto estado y listos para transferir de inmediato en Dream Y0002 NA.",
    faq_q5: "¿Puedo comprar Energy Links y Deviants en un mismo pedido?",
    faq_a5: "¡Sí! Puedes usar la calculadora para tus links y agregar los Deviants que gustes a tu pedido para enviar un mensaje unificado por WhatsApp.",

    // Footer
    footer_title: "¿Tienes alguna duda o buscas un Deviant especial?",
    footer_desc: "Escríbeme por WhatsApp y coordinamos tu entrega en <strong>Dream Y0002 NA</strong> al instante.",
    footer_btn: "Hablar con Soporte por WhatsApp",
    footer_copy: "© 2026 Once Human Market • Dream Y0002 NA Trading Store.",
    wa_footer_text: "Hola Sr:X, quiero informacion sobre tus servicios en Once Human",

    // Utilidades
    modal_close_aria: "Cerrar imagen",
    btn_scroll_top: "Volver arriba"
  },

  en: {
    // Nav & Hero
    nav_home: "Home",
    nav_calculator: "Energy Links",
    nav_deviants: "Deviants Catalog",
    nav_steps: "How It Works",
    nav_payments: "Payment Method",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_cart: "My Order",
    nav_tagline: "Deviants & Energy Links with zero wait",
    server_online: "Online",

    hero_badge: "Official Once Human Store",
    hero_title_1: "DEVIANTS &",
    hero_title_2: "ENERGY LINKS",
    hero_desc: "Dominate the <strong>Dream Y0002 NA</strong> server with top-tier gear, max-level combat Deviants, and Energy Links at the best market price.",
    hero_server_label: "Server:",
    hero_live_status: "Trader Online • Instant Delivery",
    hero_popular_label: "Trending:",
    hero_trust_tag1: "Secure Payment via Zelle",
    hero_trust_tag2: "5-15 min In-Game Delivery",
    hero_trust_tag3: "Direct Deal with Sr:X",
    btn_catalog: "Browse Deviants Catalog",
    btn_calculator: "Links Calculator",
    btn_hero_wa: "Chat on WhatsApp",
    hero_stat_links_val: "+500M+",
    hero_stat_links_lbl: "Links Delivered",
    hero_stat_deviants_val: "50+",
    hero_stat_deviants_lbl: "Deviants in Stock",
    hero_stat_time_val: "<10 min",
    hero_stat_time_lbl: "Avg. Delivery",
    hero_stat_trust_val: "100%",
    hero_stat_trust_lbl: "Safe Trades",

    // Calculadora
    calc_title: "Energy Links Calculator",
    calc_subtitle: "Instantly quote the links you need and order directly via WhatsApp.",
    calc_amount_label: "Energy Links Amount:",
    calc_placeholder: "e.g. 1000000",
    calc_slider_label: "Adjust amount with slider control:",
    calc_slider_min: "1M",
    calc_slider_max: "100M",
    calc_est_price: "Estimated price:",
    calc_note: "Rate: $1.50 USD per 1,000,000 Energy Links.",
    calc_delivery_time: "⏱️ Estimated delivery time: 5 to 15 minutes on Dream Y0002 NA",
    btn_order_links: "Order Energy Links via WhatsApp",
    btn_copy_quote: "Copy Quote",
    calc_quote_copied: "Quote copied to clipboard!",
    calc_invalid_alert: "Please enter a valid amount of Energy Links.",
    wa_links_msg: (vendor, amount, server, price) =>
      `Hello ${vendor}, I would like to buy ${amount} Energy Links on the ${server} server. Estimated price: ${price}. Do you have immediate availability?`,

    // Catálogo
    catalog_title: "Available Deviants Catalog",
    catalog_subtitle: "High-level Deviants ready for immediate in-game transfer on Dream Y0002 NA",
    search_placeholder: "Search Deviant by name or description (e.g. Wolf, Wish, Sun...)",
    sort_label: "Sort by:",
    sort_default: "Featured",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    sort_name_asc: "Name: A - Z",
    sort_name_desc: "Name: Z - A",
    filter_all: "All",
    filter_starfall: "Starfall",
    filter_lunar: "Lunar",
    filter_caos: "Chaos",
    filter_aberrante: "Aberrant",
    filter_infrasonicos: "Infrasonic",
    filter_otros: "Other Deviants",
    available_badge: "Available",
    btn_add: "Add",
    btn_added: "✓ Added!",
    aria_add: "Add {name} to order",
    results_count: (count) => `${count} Deviants available`,
    toolbar_updated: "Updated for Dream Y0002 NA",
    no_results_title: "No Deviants Found",
    no_results_desc: (query) => `No matches found for "<strong>${query}</strong>" in this category.`,
    btn_show_all: "Show all",

    // Carrito
    cart_title: "Your Deviants Order",
    cart_subtitle: "Select the Deviants you want and send the full list via WhatsApp with a single click.",
    cart_selected_count: (count) => `${count} ${count === 1 ? 'selected' : 'selected'}`,
    cart_clear_title: "Clear list",
    cart_clear_btn: "Clear",
    cart_empty_text: "You haven't added Deviants to your order yet. Click <strong>Add</strong> on the cards below!",
    cart_total_label: "Estimated total:",
    btn_copy_cart: "Copy Order",
    btn_send_cart: "Send Order via WhatsApp",
    cart_copied: "Order copied to clipboard!",
    cart_confirm_clear: "Do you want to clear all selected Deviants?",
    cart_added_toast: (name) => `Added ${name} to order!`,
    floating_cart_view: "View Order",
    floating_cart_items: (count) => `${count} ${count === 1 ? 'item' : 'items'}`,
    wa_cart_header: (vendor, server) => `Hello ${vendor}! I would like to place the following Deviants order on the *${server}* server:

`,
    wa_cart_footer: (totalItems, totalUSD) => `
📦 Total Deviants: ${totalItems}
💰 Total Amount: *${totalUSD}*

Are they ready for in-game transfer?`,

    // Pasos
    steps_title: "How Does Ordering Work?",
    steps_subtitle: "Transparent, fast, and 100% secure in-game process on Dream Y0002 NA.",
    step1_title: "1. Build Your Order",
    step1_desc: "Select your Deviants from the catalog or calculate Energy Links with the calculator.",
    step2_title: "2. Confirm & Pay",
    step2_desc: "We confirm stock and in-game meetup spot via WhatsApp. Fast and safe payment via Zelle.",
    step3_title: "3. In-Game Delivery",
    step3_desc: "We coordinate on the <strong>Dream Y0002 NA</strong> server and you receive your items in 5 to 15 minutes.",

    // Método de Pago
    payments_title: "Accepted Payment Method",
    payments_subtitle: "Fast, direct, and 100% secure transaction",
    pay_zelle: "Zelle",
    pay_zelle_desc: "Instant and direct bank transfers in USD with zero extra fees. We coordinate payment details instantly via WhatsApp.",

    // Garantías
    feat1_title: "100% Secure",
    feat1_desc: "Direct, risk-free in-game transactions on the Dream Y0002 NA server.",
    feat2_title: "Ultra Fast Delivery",
    feat2_desc: "Immediate WhatsApp coordination. Orders usually fulfilled in under 10 minutes.",
    feat3_title: "Direct Support",
    feat3_desc: "Direct deal with Sr:X with zero intermediaries, bots, or hidden fees.",
    feat4_title: "Legit Deviants",
    feat4_desc: "All Deviants come from legitimate gameplay with stats ready for combat or territory.",

    // Testimonios
    testimonials_title: "Satisfied Customer Reviews",
    testimonials_subtitle: "Active players on Dream Y0002 NA vouch for our service",
    test1_name: "Carlos R.",
    test1_server: "Meta-Human • Dream Y0002 NA",
    test1_comment: "Super fast delivery! Bought Energy Links and had them in my inventory in less than 10 minutes. Excellent support from Sr:X.",
    test2_name: "Valkyrie_99",
    test2_server: "Hive Leader • Dream Y0002 NA",
    test2_comment: "Excellent service and complete catalog. Got Polar Jelly and Lonewolf in a matter of minutes. Fast Zelle payment and 100% recommended.",
    test3_name: "GhostRider_NA",
    test3_server: "PvP Veteran • Dream Y0002 NA",
    test3_comment: "The best trader on the server. Serious, friendly, and hassle-free. Already my go-to shop for every season reset.",

    // FAQ
    faq_title: "Frequently Asked Questions (FAQ)",
    faq_subtitle: "Quick answers to help you order with confidence",
    faq_q1: "How is the in-game delivery carried out?",
    faq_a1: "We coordinate directly via WhatsApp. We give you a safe meeting spot on the <strong>Dream Y0002 NA</strong> server (such as a neutral zone or territory) and transfer the Deviant or Energy Links immediately and 100% safely.",
    faq_q2: "How long does delivery take?",
    faq_a2: "In the vast majority of cases, delivery is completed within 5 to 15 minutes once payment is confirmed and in-game meetup is set.",
    faq_q3: "What payment methods do you accept?",
    faq_a3: "We accept <strong>Zelle</strong> for direct and instant bank transfers in USD with zero fees. Message us on WhatsApp and we will provide exact payment details.",
    faq_q4: "Are the Deviants guaranteed and what level are they?",
    faq_a4: "All Deviants come from legitimate gameplay, are in perfect condition and ready for immediate transfer on Dream Y0002 NA.",
    faq_q5: "Can I purchase Energy Links and Deviants in a single order?",
    faq_a5: "Yes! You can use the calculator for your links and add the Deviants you like to your order to send a consolidated message via WhatsApp.",

    // Footer
    footer_title: "Have any questions or looking for a special Deviant?",
    footer_desc: "Message me on WhatsApp and we will coordinate your delivery on <strong>Dream Y0002 NA</strong> instantly.",
    footer_btn: "Chat with Support on WhatsApp",
    footer_copy: "© 2026 Once Human Market • Dream Y0002 NA Trading Store.",
    wa_footer_text: "Hello Sr:X, I would like information about your Once Human services",

    // Utilidades
    modal_close_aria: "Close image",
    btn_scroll_top: "Back to top"
  }
};

let currentLang = "es";

function t(key) {
  if (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key] !== undefined) {
    return TRANSLATIONS[currentLang][key];
  }
  if (TRANSLATIONS.es && TRANSLATIONS.es[key] !== undefined) {
    return TRANSLATIONS.es[key];
  }
  return key;
}

// =====================================================
// CATÁLOGO COMPLETO DE DEVIANTS (BILINGÜE)
// =====================================================
const DEVIANTS_DATA = [
  // --- STARFALL ---
  {
    id: "medusa-polar",
    name: "Medusa Polar",
    name_en: "Polar Jelly - Starfall Inversion",
    category: "Starfall",
    price: 20,
    img: "Medusa Polar.jpeg",
    desc: "Deviant Starfall exclusivo de alto rendimiento.",
    desc_en: "Can participate in combat to deal Ice DMG to a large area.",
    highlight: "Top Starfall",
    highlight_en: "Top Starfall"
  },
  {
    id: "vudu",
    name: "Vudú",
    name_en: "Voodoo Doll - Starfall Inversion",
    category: "Starfall",
    price: 20,
    img: "Vudú.jpeg",
    desc: "Deviant Starfall versátil para combate y control.",
    desc_en: "Can participate in combat, sharing damage received by its master or possessing enemies.",
    highlight: "Popular",
    highlight_en: "Popular"
  },
  {
    id: "sol",
    name: "Sol",
    name_en: "Invincible Sun - Starfall Inversion",
    category: "Starfall",
    price: 20,
    img: "Sol.jpeg",
    desc: "Deviant Starfall radiante de gran potencia.",
    desc_en: "Can participate in combat to periodically release blazing energy rays, inflicting continuous Burn DMG.",
    highlight: "Top Tier",
    highlight_en: "Top Tier"
  },
  {
    id: "zapamandra",
    name: "Zapamandra",
    name_en: "Zapamander - Gravity Abyss",
    category: "Starfall",
    price: 20,
    img: "Zapamandra.jpeg",
    desc: "Deviant Starfall elemental eléctrico letal.",
    desc_en: "Can participate in combat to summon thunderclouds to strike enemies and enhance electrical damage.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "minicomilon-starfall",
    name: "Minicomilón",
    name_en: "Mini Feaster - Starfall Inversion",
    category: "Starfall",
    price: 20,
    img: "Minicomilón.jpeg",
    desc: "Deviant Starfall de recolección y asistencia.",
    desc_en: "Can participate in combat, marking enemies or summoning tentacles to attack them.",
    highlight: "Destacado",
    highlight_en: "Featured"
  },

  // --- LUNAR ---
  {
    id: "lobo",
    name: "Lobo",
    name_en: "Lonewolf's Whisper - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "Lobo.jpeg",
    desc: "Deviant Lunar de agilidad y ataque veloz.",
    desc_en: "Can participate in combat. Will transform into a black wolf and attack enemies.",
    highlight: "Top Combate",
    highlight_en: "Top Combat"
  },
  {
    id: "camara",
    name: "Cámara",
    name_en: "ZapCam - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "Cámara.jpeg",
    desc: "Deviant Lunar de soporte estratégico y visión.",
    desc_en: "Can participate in combat to constantly photograph nearby enemies, increasing Weapon DMG received.",
    highlight: "Utilidad",
    highlight_en: "Utility"
  },
  {
    id: "pyro-dino",
    name: "Pyro Dino",
    name_en: "Pyro Dino - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "Pirodino.jpeg",
    desc: "Deviant Lunar con daño ígneo en área continuo.",
    desc_en: "Can participate in combat to breathe fire and inflict continuous Burn DMG.",
    highlight: "Daño Fuego",
    highlight_en: "Fire Damage"
  },
  {
    id: "hada-nieves",
    name: "Hada de las Nieves",
    name_en: "Snowsprite - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "Hada de las nieves.jpeg",
    desc: "Deviant Lunar con congelación y ralentización táctica.",
    desc_en: "Can participate in combat to summon fragile frost crystals that explode upon shattering for Frost DMG.",
    highlight: "Control Frío",
    highlight_en: "Cold Control"
  },
  {
    id: "zenopurificador",
    name: "Zenopurificador",
    name_en: "Zeno-Purifier - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "Zenopurificador.jpeg",
    desc: "Deviant Lunar de purificación y soporte de territorio.",
    desc_en: "Can participate in combat. Grants its owner quick-draw attacks with a shadowy blade.",
    highlight: "Territorio",
    highlight_en: "Territory"
  },
  {
    id: "mariposa-lunar",
    name: "Mariposa Lunar",
    name_en: "Butterfly's Emissary - Starry Night",
    category: "Lunar",
    price: 10,
    img: "Mariposa Lunar.jpeg",
    desc: "Deviant Lunar ágil y ligera para apoyo inicial.",
    desc_en: "Can participate in combat to mark enemy Weakspots, increasing the damage they receive.",
    highlight: "Económico",
    highlight_en: "Budget Pick"
  },
  {
    id: "caracol-lunar",
    name: "Caracol Lunar",
    name_en: "Atomic Snail - Lunar Oracle",
    category: "Lunar",
    price: 20,
    img: "caracolxx.jpeg",
    desc: "Deviant Lunar de territorio que produce elixires para mejorar la agilidad y movilidad.",
    desc_en: "Lunar variant. Operates in the territory to produce special whim elixirs that grant immense agility and dash leap.",
    highlight: "Nuevo",
    highlight_en: "New"
  },

  // --- CAOS ---
  {
    id: "hada-caos",
    name: "Hada del Caos",
    name_en: "Chaos Snowsprite",
    category: "Caos",
    price: 10,
    img: "hada del caos.jpg",
    desc: "Deviant Caos con habilidades impredecibles de combate.",
    desc_en: "Chaos variant with high Dex value, summoning devastating exploding frost crystals.",
    highlight: "Caos Especial",
    highlight_en: "Special Chaos"
  },
  {
    id: "mini-maravilla",
    name: "Mini Maravilla del Caos",
    name_en: "Chaos Mini Wonder",
    category: "Caos",
    price: 10,
    img: "minimaravilla.webp",
    desc: "Deviant Caos compacto de gran poder ofensivo.",
    desc_en: "Chaos variant with high Dex value, absorbing enemy gunfire and retaliating with high power.",
    highlight: "Alta Potencia",
    highlight_en: "High Power"
  },
  {
    id: "mr-wish-caos",
    name: "Mr. Wish del Caos",
    name_en: "Chaos Mr. Wish",
    category: "Caos",
    price: 10,
    img: "mr_wish.jpg",
    desc: "Deviant Caos que desata proyectiles continuos.",
    desc_en: "Chaos variant with high Dex value, using firearms to unleash rapid-fire attacks and apply The Bull's Eye.",
    highlight: "Tirador",
    highlight_en: "Sharpshooter"
  },
  {
    id: "chaosaurus",
    name: "Chaosaurus",
    name_en: "Chaosaurus",
    category: "Caos",
    price: 10,
    img: "Chaosaurus.jpeg",
    desc: "Deviant Caos prehistórico de ataque feroz.",
    desc_en: "Prehistoric Chaos Deviation that participates in combat to breathe devastating fire.",
    highlight: "Fuerza Bruta",
    highlight_en: "Brute Force"
  },

  // --- ABERRANTE ---
  {
    id: "rebecca-aberrante",
    name: "Rebecca Aberrante",
    name_en: "Rebecca - Aberrant Progeny",
    category: "Aberrante",
    price: 15,
    img: "Rebecca aberrante.jpeg",
    desc: "Deviant Aberrante de élite con gran sinergia de combate.",
    desc_en: "Can summon the avatar of \"her\" to comfort and soothe other Deviations.",
    highlight: "Elite",
    highlight_en: "Elite"
  },
  {
    id: "dr-osito-aberrante",
    name: "Dr. Osito Aberrante",
    name_en: "Dr. Teddy - Aberrant Progeny",
    category: "Aberrante",
    price: 15,
    img: "Dr Osito Aberrante.jpeg",
    desc: "Deviant Aberrante con soporte de tanque y curación.",
    desc_en: "Can participate in combat to heal or rescue fallen Meta-Humans with increased resilience.",
    highlight: "Tanque/Soporte",
    highlight_en: "Tank / Support"
  },

  // --- OTROS DEVIANTS ---
  {
    id: "invocador-almas",
    name: "Invocador de Almas",
    name_en: "Soul Summoner",
    category: "Otros",
    price: 10,
    img: "Invocador de almas.jpeg",
    desc: "Deviant místico invocador de refuerzos espirituales.",
    desc_en: "Can participate in combat to weaken enemies with cursed arrows, increasing Weapon DMG.",
    highlight: "Invocación",
    highlight_en: "Summoner"
  },
  {
    id: "begimo",
    name: "Bégimo",
    name_en: "Behemoth",
    category: "Otros",
    price: 10,
    img: "begimo.jpeg",
    desc: "Deviant colosal de alta resistencia física.",
    desc_en: "A loyal companion for George. High-durability guardian construct.",
    highlight: "Defensivo",
    highlight_en: "Defensive"
  },
  {
    id: "caballero-plateado",
    name: "Caballero Plateado",
    name_en: "Nutcracker - Silver Knight",
    category: "Otros",
    price: 10,
    img: "Caballero Plateado.jpeg",
    desc: "Deviant acorazado ideal para choque frontal.",
    desc_en: "Operates in the territory to defend it from invaders with stalwart armored combat.",
    highlight: "Armadura",
    highlight_en: "Armor"
  },
  {
    id: "mr-wish-rex",
    name: "Mr. Wish Rex",
    name_en: "Mr. Wish - Chefosaurus Rex Warrior",
    category: "Otros",
    price: 10,
    img: "Mr Wish Rex.jpeg",
    desc: "Deviant clásico con bonificación de disparo y precisión.",
    desc_en: "Can participate in combat to use guns to attack and apply The Bull's Eye on enemies.",
    highlight: "Rango",
    highlight_en: "Ranged"
  },
  {
    id: "george-el-valiente",
    name: "George el Valiente",
    name_en: "Brave George",
    category: "Otros",
    price: 10,
    img: "George el Valiente.jpeg",
    desc: "Deviant valeroso que potencia el daño del jugador.",
    desc_en: "A loyal companion for Metas, boosting player status effects and combat prowess.",
    highlight: "Buff Daño",
    highlight_en: "Damage Buff"
  },
  {
    id: "ballenato",
    name: "Ballenato",
    name_en: "Whalepup",
    category: "Otros",
    price: 10,
    img: "Ballenato.jpeg",
    desc: "Deviant acuático de apoyo y utilidad en base.",
    desc_en: "Can participate in combat, transforming the battlefield into an underwater world that drowns enemies.",
    highlight: "Utilidad",
    highlight_en: "Utility"
  },
  {
    id: "lobo-radiante",
    name: "Lobo Radiante",
    name_en: "Lonewolf's Whisper - Radiant Variant",
    category: "Otros",
    price: 10,
    img: "Lobo Radiante.jpeg",
    desc: "Deviant veloz con efectos lumínicos de asistencia.",
    desc_en: "Can participate in combat. Will transform into a black wolf and attack enemies.",
    highlight: "Velocidad",
    highlight_en: "Speed"
  },
  {
    id: "vudu-esponjoso",
    name: "Vudú Esponjoso",
    name_en: "Voodoo Doll - Fluffy Curse",
    category: "Otros",
    price: 10,
    img: "Vudú Esponjoso.jpeg",
    desc: "Deviant de mitigación de daño y resistencia aumentada.",
    desc_en: "Can participate in combat, sharing damage received by its master or possessing enemies.",
    highlight: "Resistencia",
    highlight_en: "Durability"
  },
  {
    id: "mariposa-azul",
    name: "Mariposa Azul",
    name_en: "Butterfly's Emissary - Glistening Blue",
    category: "Otros",
    price: 10,
    img: "Mariposa Azul.jpeg",
    desc: "Deviant clásico de distracción y apoyo básico.",
    desc_en: "Can participate in combat to mark enemy Weakspots, increasing the damage they receive.",
    highlight: "Básico",
    highlight_en: "Basic"
  },
  {
    id: "minicomilon-devorador",
    name: "Minicomilón - Devorador de Estrellas",
    name_en: "Mini Feaster - Star Devourer",
    category: "Otros",
    price: 10,
    img: "minicomilon_devorador_estrellas.jpeg",
    desc: "Deviant especial de recolección acelerada de recursos.",
    desc_en: "Can participate in combat, marking enemies or summoning tentacles to attack them.",
    highlight: "Farmeo",
    highlight_en: "Farming"
  },
  {
    id: "gel-supurante",
    name: "Gel Supurante: Estrella Marina",
    name_en: "Festering Gel - Marine Star",
    category: "Otros",
    price: 10,
    img: "Gel sulpurante estrella marina.jpeg",
    desc: "Deviant gelatinoso de cobertura y regeneración de cordura.",
    desc_en: "Can participate in combat to transform into shelter and block enemy attacks while recovering Sanity.",
    highlight: "Cordura",
    highlight_en: "Sanity"
  },
  {
    id: "cocinosaurio-rex",
    name: "Cocinosaurio Rex",
    name_en: "Chefosaurus Rex",
    category: "Otros",
    price: 10,
    img: "Cocinosaurio Rex.jpeg",
    desc: "Deviant experto en cocina y buffs gastronómicos.",
    desc_en: "Operates in the territory to assist in cooking and producing enhanced food dishes.",
    highlight: "Cocina",
    highlight_en: "Chef"
  },
  {
    id: "conejo",
    name: "Conejo",
    name_en: "Lethal Rabbit",
    category: "Otros",
    price: 10,
    img: "conejo.jpeg",
    desc: "Deviant ágil de apoyo y utilidad.",
    desc_en: "Operates in the territory. Can hunt animals to harvest meat and animal hides.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "abeja",
    name: "Abeja",
    name_en: "Buzzy Bee - Radiant Flourish",
    category: "Otros",
    price: 10,
    img: "abeja.jpeg",
    desc: "Deviant de apoyo con gran movilidad.",
    desc_en: "Operates in the territory to increase the probability of crop mutation.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "sapo-dorado",
    name: "Sapo Dorado",
    name_en: "Flame Essence - Golden Toad",
    category: "Otros",
    price: 10,
    img: "sapito.jpeg",
    desc: "Deviant de territorio que acelera la fundición de metales y producción en hornos.",
    desc_en: "Operates in the territory to significantly increase furnace smelting speed and ingot crafting efficiency.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "toque-artesano",
    name: "Toque del Artesano",
    name_en: "Artisan's Touch",
    category: "Otros",
    price: 10,
    img: "manita.jpeg",
    desc: "Deviant de artesanía que desbloquea la mano multiusos para reparar equipamiento desgastado.",
    desc_en: "Crafting Deviant that produces the All-Purpose Hand to repair equipped gear with low durability.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "croseta-extragrande",
    name: "Croseta Extragrande",
    name_en: "Growshroom - Extra Large",
    category: "Otros",
    price: 10,
    img: "croseta.jpeg",
    desc: "Deviant de territorio de gran tamaño que siembra y acelera el crecimiento de cultivos con mayor ánimo.",
    desc_en: "Oversized farming Deviant that automatically plants seeds and accelerates crop growth with enhanced max mood.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "digby-oro-puro",
    name: "Digby Oro Puro",
    name_en: "The Digby Boy - Pure Gold",
    category: "Otros",
    price: 10,
    img: "digby.jpeg",
    desc: "Deviant minero legendario bañado en oro con mayor probabilidad de extraer minerales raros.",
    desc_en: "Gilded territory miner Deviant with increased yield and higher chance to mine rare and precious ores.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "castor",
    name: "Castor",
    name_en: "Logging Beaver",
    category: "Otros",
    price: 10,
    img: "castor.jpeg",
    desc: "Deviant de territorio que recolecta madera y tala árboles de forma automática para tu base.",
    desc_en: "Operates in the territory to automatically fell trees and harvest wood for your base.",
    highlight: "Madera",
    highlight_en: "Lumberjack"
  },
  {
    id: "estatua-silenciosa",
    name: "Estatua Silenciosa",
    name_en: "Silent Statue",
    category: "Otros",
    price: 10,
    img: "estatua.jpeg",
    desc: "Deviant de combate multielemental que genera resonancia elemental y potencia el daño de estado.",
    desc_en: "Multi-element combat Deviant that builds elemental resonance and amplifies Status DMG.",
    highlight: "Nuevo",
    highlight_en: "New"
  },

  // --- INFRASÓNICOS ---
  {
    id: "sol-infrasonico",
    name: "Sol Infrasónico",
    name_en: "Invincible Sun - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "Sol infrasonico.jpeg",
    desc: "Deviant de ondas sónicas devastadoras en área.",
    desc_en: "Can participate in combat to periodically release blazing energy rays inflicting Burn DMG.",
    highlight: "Daño Sónico",
    highlight_en: "Burn / Sonic"
  },
  {
    id: "munecooo",
    name: "Muñeco de papel infrasónico",
    name_en: "Paper Doll - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "munecooo.jpeg",
    desc: "Deviant de apoyo con habilidades de resonancia infrasónica.",
    desc_en: "Operates in the territory. Discovers lost materials while cleaning and maintaining base.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "bolita",
    name: "Bola de nieve infrasónica",
    name_en: "Snow Globe - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "bolita.jpeg",
    desc: "Deviant infrasónico que utiliza el frío para controlar el combate.",
    desc_en: "Infrasonic Deviant that uses frost to control the battlefield.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "conejito",
    name: "Conejo recolector infrasónico",
    name_en: "Gathering Rabbit - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "conejito.jpeg",
    desc: "Deviant infrasónico que recolecta recursos para el territorio.",
    desc_en: "Infrasonic Deviant that gathers resources for the territory.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "cachorrito",
    name: "Cachorro amigable infrasónico",
    name_en: "Friendly Puppy - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "cachorrito.jpeg",
    desc: "Deviant infrasónico amistoso de compañía y apoyo.",
    desc_en: "Friendly Infrasonic Deviant focused on companionship and support.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "cascanueces-infrasonico",
    name: "Cascanueces Infrasónico",
    name_en: "Nutcracker - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "cascanuecesinfra.jpeg",
    desc: "Deviant infrasónico de territorio que defiende tu base contra invasores.",
    desc_en: "Operates in the territory. Infrasonic variant that defends your base with sonic attacks.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "encendedor-atomico-infrasonico",
    name: "Encendedor Atómico Infrasónico",
    name_en: "Atomic Lighter - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "encendedor.jpeg",
    desc: "Deviant infrasónico de combate con detonación nuclear táctica.",
    desc_en: "Can participate in combat to trigger a powerful nuclear explosion and sonic waves.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "alterador-espacio-infrasonico",
    name: "Alterador de Espacio Infrasónico",
    name_en: "Space Turner - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "cubitoinfra.jpeg",
    desc: "Deviant infrasónico especializado en distorsionar y alterar el espacio.",
    desc_en: "Infrasonic Deviant specialized in altering the space around it.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "cuenco-infrasonico",
    name: "Cuenco Infrasónico",
    name_en: "Hug-in-a-Bowl - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "cuenquito.jpeg",
    desc: "Deviant infrasónico de soporte culinario y nutrición en territorio.",
    desc_en: "Infrasonic variant. Produces special ingredients to cook unique dishes and recover Sanity in territory.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "gel-infrasonico",
    name: "Gel Infrasónico",
    name_en: "Festering Gel - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "gel infrasonico.jpeg",
    desc: "Deviant infrasónico de combate que provee cobertura sólida y regeneración de cordura con resonancia sónica.",
    desc_en: "Infrasonic variant. Can participate in combat to provide shelter, mitigate damage, and restore Sanity.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "bola-infrasonica",
    name: "Bola Infrasónica",
    name_en: "Disco Ball - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "bolitaxx.jpeg",
    desc: "Deviant infrasónico de artesanía y euforia que proyecta luces y produce fragmentos de inspiración.",
    desc_en: "Infrasonic variant. Projects dazzling disco lights and dancers, producing inspiration fragments and whim buffs.",
    highlight: "Nuevo",
    highlight_en: "New"
  },
  {
    id: "caja-deseos-infrasonica",
    name: "Caja de Deseos Infrasónica",
    name_en: "Wish Box - Infrasonic Illusion",
    category: "Infrasonicos",
    price: 15,
    img: "caja infrasonica.jpeg",
    desc: "Deviant infrasónico de territorio que procesa objetos y minerales para otorgar recompensas aleatorias valiosas.",
    desc_en: "Infrasonic territory Deviant that processes ores and materials into valuable random resources and gear.",
    highlight: "Nuevo",
    highlight_en: "New"
  }
];

function getDeviantName(deviant, lang = currentLang) {
  if (lang === 'en' && deviant.name_en) return deviant.name_en;
  return deviant.name;
}

function getDeviantDesc(deviant, lang = currentLang) {
  if (lang === 'en' && deviant.desc_en) return deviant.desc_en;
  return deviant.desc;
}

function getDeviantHighlight(deviant, lang = currentLang) {
  if (lang === 'en' && deviant.highlight_en) return deviant.highlight_en;
  return deviant.highlight;
}

function getDeviantCategory(category, lang = currentLang) {
  const cat = (category || "").toLowerCase();
  if (lang === 'en') {
    if (cat === 'caos') return 'Chaos';
    if (cat === 'aberrante') return 'Aberrant';
    if (cat === 'infrasonicos') return 'Infrasonic';
    if (cat === 'otros') return 'Other';
    return category;
  }
  if (cat === 'infrasonicos') return 'Infrasónicos';
  return category;
}

// =====================================================
// ESTADO GLOBAL
// =====================================================
let currentFilter = "all";
let currentSearchQuery = "";
let currentSort = "default";
let deviantsCart = [];

// =====================================================
// UTILIDADES DE FORMATO
// =====================================================
function formatUSD(value) {
  return `$${Number(value).toFixed(2)} USD`;
}

function formatNumber(num) {
  return Number(num).toLocaleString(currentLang === 'en' ? 'en-US' : 'es-ES');
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"']/g, function(m) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m];
  });
}

// =====================================================
// SISTEMA DE IDIOMA Y TRADUCCIÓN DEL DOM
// =====================================================
function updateDOMTranslations() {
  document.documentElement.lang = currentLang;

  // Actualizar textos normales con data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const text = t(key);
    if (text) {
      el.innerHTML = text;
    }
  });

  // Actualizar placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    const text = t(key);
    if (text) {
      el.placeholder = text;
    }
  });

  // Actualizar titles
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.dataset.i18nTitle;
    const text = t(key);
    if (text) {
      el.title = text;
    }
  });

  // Actualizar aria-labels
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.dataset.i18nAria;
    const text = t(key);
    if (text) {
      el.setAttribute('aria-label', text);
    }
  });

  // Actualizar botón de WhatsApp de soporte en footer
  const btnWhatsappFooter = document.getElementById('btnWhatsappFooter');
  if (btnWhatsappFooter) {
    const waFooterMsg = encodeURIComponent(t('wa_footer_text'));
    btnWhatsappFooter.href = `https://wa.me/${PHONE_NUMBER}?text=${waFooterMsg}`;
  }

  // Actualizar botones del selector de idioma
  document.querySelectorAll('.btn-lang').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  updateCategoryCounts();
}

function setLanguage(lang) {
  if (lang !== 'es' && lang !== 'en') return;
  currentLang = lang;

  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch (e) {
    console.warn("No se pudo guardar el idioma en localStorage:", e);
  }

  updateDOMTranslations();
  renderCatalog();
  renderCart();
  calculatePrice();
}

function initLanguage() {
  let savedLang = null;
  try {
    savedLang = localStorage.getItem(LANG_STORAGE_KEY);
  } catch (e) {
    console.warn("No se pudo leer el idioma de localStorage:", e);
  }

  if (savedLang === 'en' || savedLang === 'es') {
    currentLang = savedLang;
  } else {
    currentLang = 'es';
  }

  updateDOMTranslations();

  // Escuchar eventos en los botones del selector de idioma
  document.querySelectorAll('.btn-lang').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetLang = btn.dataset.lang;
      if (targetLang && targetLang !== currentLang) {
        setLanguage(targetLang);
      }
    });
  });
}

// =====================================================
// PERSISTENCIA LOCALSTORAGE DEL CARRITO
// =====================================================
function saveCartToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deviantsCart));
  } catch (e) {
    console.warn("No se pudo guardar el carrito en localStorage:", e);
  }
}

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        deviantsCart = parsed;
        // Sincronizar precios con catálogo actual
        deviantsCart.forEach(item => {
          const fresh = DEVIANTS_DATA.find(d => d.id === item.id);
          if (fresh) {
            item.price = fresh.price;
            item.category = fresh.category;
            item.name = fresh.name;
            item.img = fresh.img;
          }
        });
        saveCartToStorage();
      }
    }
  } catch (e) {
    console.warn("No se pudo cargar el carrito:", e);
    deviantsCart = [];
  }
}

// =====================================================
// CALCULADORA DE ENERGY LINKS (CON SLIDER Y COPIADO)
// =====================================================
const linkAmountInput = document.getElementById('linkAmount');
const linkAmountSlider = document.getElementById('linkAmountSlider');
const totalPriceEl = document.getElementById('totalPrice');
const calcFormattedAmountEl = document.getElementById('calcFormattedAmount');
const btnOrderLinks = document.getElementById('btnOrderLinks');
const btnCopyQuote = document.getElementById('btnCopyQuote');
const quickBtns = document.querySelectorAll('.btn-quick-amount');

function calculatePrice() {
  if (!linkAmountInput || !totalPriceEl) return;

  const rawVal = parseFloat(linkAmountInput.value) || 0;
  const total = (rawVal / 1000000) * PRICE_PER_1M_LINKS;

  totalPriceEl.textContent = formatUSD(total);

  if (calcFormattedAmountEl) {
    calcFormattedAmountEl.textContent = formatNumber(rawVal);
  }

  if (linkAmountSlider && Math.abs(parseFloat(linkAmountSlider.value) - rawVal) > 0.001) {
    linkAmountSlider.value = Math.min(Math.max(rawVal, 1000000), 100000000);
  }
}

if (linkAmountInput) {
  linkAmountInput.addEventListener('input', () => {
    calculatePrice();
  });
}

if (linkAmountSlider) {
  linkAmountSlider.addEventListener('input', (e) => {
    if (linkAmountInput) {
      linkAmountInput.value = e.target.value;
      calculatePrice();
    }
  });
}

if (quickBtns.length > 0) {
  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const addVal = parseInt(btn.dataset.amount, 10) || 0;
      if (btn.dataset.mode === "set") {
        linkAmountInput.value = addVal;
      } else {
        const currentVal = parseInt(linkAmountInput.value, 10) || 0;
        linkAmountInput.value = currentVal + addVal;
      }
      calculatePrice();
      pulseElement(linkAmountInput);
    });
  });
}

if (btnOrderLinks) {
  btnOrderLinks.addEventListener('click', () => {
    const rawVal = parseFloat(linkAmountInput?.value) || 0;
    const price = totalPriceEl ? totalPriceEl.textContent : "$0.00 USD";

    if (rawVal <= 0) {
      alert(t('calc_invalid_alert'));
      linkAmountInput?.focus();
      return;
    }

    const formattedAmount = formatNumber(rawVal);
    const message = TRANSLATIONS[currentLang].wa_links_msg(VENDOR_NAME, SERVER_NAME, formattedAmount, price);

    const waUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  });
}

if (btnCopyQuote) {
  btnCopyQuote.addEventListener('click', () => {
    const rawVal = parseFloat(linkAmountInput?.value) || 0;
    const price = totalPriceEl ? totalPriceEl.textContent : "$0.00 USD";

    if (rawVal <= 0) return;

    const formattedAmount = formatNumber(rawVal);
    const textToCopy = `⚡ Once Human Market (${SERVER_NAME})
📦 Ítem: ${formattedAmount} Energy Links
💰 Tasa: $${PRICE_PER_1M_LINKS.toFixed(2)} / 1M
💵 Total: ${price}
👤 Vendedor: ${VENDOR_NAME}`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      showCartToast(t('calc_quote_copied'));
      pulseElement(btnCopyQuote);
    }).catch(() => {
      showCartToast(t('calc_quote_copied'));
    });
  });
}

// =====================================================
// CONTEO POR CATEGORÍAS EN FILTROS
// =====================================================
function updateCategoryCounts() {
  const counts = {
    all: DEVIANTS_DATA.length,
    starfall: 0,
    lunar: 0,
    caos: 0,
    aberrante: 0,
    infrasonicos: 0,
    otros: 0
  };

  DEVIANTS_DATA.forEach(d => {
    const cat = d.category.toLowerCase();
    if (counts[cat] !== undefined) {
      counts[cat]++;
    } else {
      counts.otros++;
    }
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    const cat = btn.dataset.category;
    const badge = btn.querySelector('.tab-count');
    if (badge && counts[cat] !== undefined) {
      badge.textContent = `(${counts[cat]})`;
    }
  });
}

// =====================================================
// RENDERIZADO DEL CATÁLOGO DE DEVIANTS (CON FILTROS Y ORDENACIÓN)
// =====================================================
const cardsGrid = document.getElementById('cardsGrid');
const searchInput = document.getElementById('searchDeviants');
const btnClearSearch = document.getElementById('btnClearSearch');
const sortSelect = document.getElementById('sortDeviants');
const filterBtns = document.querySelectorAll('.filter-btn');
const resultsCountEl = document.getElementById('resultsCount');

function getFilteredDeviants() {
  let list = DEVIANTS_DATA.filter(item => {
    // Filtro de categoría
    const matchesCategory = currentFilter === "all" || item.category.toLowerCase() === currentFilter.toLowerCase();

    // Filtro de búsqueda por texto
    const query = currentSearchQuery.trim().toLowerCase();
    const nameEs = item.name.toLowerCase();
    const nameEn = (item.name_en || "").toLowerCase();
    const descEs = item.desc.toLowerCase();
    const descEn = (item.desc_en || "").toLowerCase();
    const hlEs = (item.highlight || "").toLowerCase();
    const hlEn = (item.highlight_en || "").toLowerCase();
    const catEs = item.category.toLowerCase();
    const catEn = getDeviantCategory(item.category, 'en').toLowerCase();

    const matchesSearch = !query || 
      nameEs.includes(query) || 
      nameEn.includes(query) ||
      descEs.includes(query) ||
      descEn.includes(query) ||
      hlEs.includes(query) ||
      hlEn.includes(query) ||
      catEs.includes(query) ||
      catEn.includes(query);

    return matchesCategory && matchesSearch;
  });

  // Ordenación
  if (currentSort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === "name-asc") {
    list.sort((a, b) => getDeviantName(a).localeCompare(getDeviantName(b)));
  } else if (currentSort === "name-desc") {
    list.sort((a, b) => getDeviantName(b).localeCompare(getDeviantName(a)));
  }

  return list;
}

function renderCatalog() {
  if (!cardsGrid) return;

  const filtered = getFilteredDeviants();

  if (resultsCountEl) {
    resultsCountEl.textContent = TRANSLATIONS[currentLang].results_count(filtered.length);
  }

  if (filtered.length === 0) {
    cardsGrid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h3>${t('no_results_title')}</h3>
        <p>${TRANSLATIONS[currentLang].no_results_desc(escapeHtml(currentSearchQuery))}</p>
        <button type="button" class="btn-clear-search" onclick="resetFilters()">${t('btn_show_all')}</button>
      </div>
    `;
    return;
  }

  cardsGrid.innerHTML = filtered.map(deviant => {
    const displayName = escapeHtml(getDeviantName(deviant));
    const displayCategory = escapeHtml(getDeviantCategory(deviant.category));
    const displayDesc = escapeHtml(getDeviantDesc(deviant));
    const displayHighlight = escapeHtml(getDeviantHighlight(deviant));
    const ariaAdd = t('aria_add').replace('{name}', displayName);
    const catClass = deviant.category.toLowerCase();

    return `
      <div class="card" data-id="${deviant.id}" data-category="${deviant.category}">
        <div class="card-tag tag-${catClass}">${displayCategory}</div>
        <div class="card-img-wrapper">
          ${deviant.img ? `
            <img 
              loading="lazy" 
              class="deviant-img" 
              src="${deviant.img}" 
              alt="${displayName}" 
              data-title="${displayName}"
              onerror="this.onerror=null; this.src='Medusa Polar.jpeg';"
            >
            <div class="img-zoom-hint" title="Ampliar imagen"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
          ` : ''}
          ${displayHighlight ? `<span class="card-badge-feat">${displayHighlight}</span>` : ''}
        </div>
        <h3>${displayName}</h3>
        <p class="stats"><i class="fa-solid fa-bolt"></i> ${displayCategory} • ${t('available_badge')}</p>
        <p class="desc">${displayDesc}</p>
        <div class="card-footer">
          <span class="price">${formatUSD(deviant.price)}</span>
          <button 
            type="button" 
            class="btn-card-add" 
            onclick="handleAddButtonClick('${deviant.id}', this)"
            aria-label="${ariaAdd}"
          >
            <i class="fa-solid fa-cart-plus"></i> <span class="btn-add-text">${t('btn_add')}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');

  attachImageModalEvents();
}

function handleAddButtonClick(id, btn) {
  addDeviantById(id);
  if (btn) {
    const textSpan = btn.querySelector('.btn-add-text');
    const icon = btn.querySelector('i');
    btn.classList.add('btn-added-state');
    if (textSpan) textSpan.textContent = t('btn_added');
    if (icon) icon.className = "fa-solid fa-check";

    setTimeout(() => {
      btn.classList.remove('btn-added-state');
      if (textSpan) textSpan.textContent = t('btn_add');
      if (icon) icon.className = "fa-solid fa-cart-plus";
    }, 1200);
  }
}

function resetFilters() {
  currentFilter = "all";
  currentSearchQuery = "";
  currentSort = "default";
  if (searchInput) searchInput.value = "";
  if (sortSelect) sortSelect.value = "default";
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === "all");
  });
  renderCatalog();
}

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    currentSearchQuery = e.target.value;
    if (btnClearSearch) {
      btnClearSearch.style.display = currentSearchQuery.length > 0 ? 'flex' : 'none';
    }
    renderCatalog();
  });
}

if (btnClearSearch) {
  btnClearSearch.addEventListener('click', () => {
    if (searchInput) searchInput.value = "";
    currentSearchQuery = "";
    btnClearSearch.style.display = 'none';
    renderCatalog();
    searchInput?.focus();
  });
}

if (sortSelect) {
  sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderCatalog();
  });
}

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.category || "all";
      renderCatalog();
    });
  });
}

// =====================================================
// CARRITO DE COMPRAS Y PEDIDOS
// =====================================================
function addDeviantById(id) {
  const itemData = DEVIANTS_DATA.find(d => d.id === id);
  if (!itemData) return;

  const existing = deviantsCart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
    existing.price = itemData.price;
  } else {
    deviantsCart.push({
      id: itemData.id,
      name: itemData.name,
      category: itemData.category,
      price: itemData.price,
      quantity: 1,
      img: itemData.img
    });
  }

  saveCartToStorage();
  renderCart();
  showCartToast(TRANSLATIONS[currentLang].cart_added_toast(getDeviantName(itemData)));
  pulseCartBadge();
}

function addToCart(button, deviantName) {
  const item = DEVIANTS_DATA.find(d => d.name === deviantName) || 
               DEVIANTS_DATA.find(d => (d.name_en || "").toLowerCase() === (deviantName || "").toLowerCase()) ||
               DEVIANTS_DATA.find(d => d.name.toLowerCase() === (deviantName || "").toLowerCase());
  if (item) {
    addDeviantById(item.id);
  }
}

function increaseCartItem(index) {
  if (!deviantsCart[index]) return;
  deviantsCart[index].quantity += 1;
  saveCartToStorage();
  renderCart();
  pulseCartBadge();
}

function decreaseCartItem(index) {
  if (!deviantsCart[index]) return;
  if (deviantsCart[index].quantity > 1) {
    deviantsCart[index].quantity -= 1;
  } else {
    deviantsCart.splice(index, 1);
  }
  saveCartToStorage();
  renderCart();
  pulseCartBadge();
}

function removeCartItem(index) {
  if (!deviantsCart[index]) return;
  deviantsCart.splice(index, 1);
  saveCartToStorage();
  renderCart();
  pulseCartBadge();
}

function clearCart() {
  if (deviantsCart.length === 0) return;
  if (confirm(t('cart_confirm_clear'))) {
    deviantsCart = [];
    saveCartToStorage();
    renderCart();
    pulseCartBadge();
  }
}

function renderCart() {
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartBadge = document.getElementById('cartBadge');
  const navCartCount = document.getElementById('navCartCount');
  const cartTotalEl = document.getElementById('cartTotal');
  const sendCartBtn = document.getElementById('btnSendCart');
  const btnCopyCart = document.getElementById('btnCopyCart');
  const floatingCartBar = document.getElementById('floatingCartBar');
  const floatingCount = document.getElementById('floatingCartCount');
  const floatingTotal = document.getElementById('floatingCartTotal');

  const totalItems = deviantsCart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = deviantsCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Sincronizar contador en el navbar
  if (navCartCount) {
    navCartCount.textContent = totalItems;
  }

  // Sincronizar barra flotante móvil
  if (floatingCartBar && floatingCount && floatingTotal) {
    if (totalItems > 0) {
      floatingCartBar.classList.add('visible');
      floatingCount.textContent = TRANSLATIONS[currentLang].floating_cart_items(totalItems);
      floatingTotal.textContent = formatUSD(totalPrice);
    } else {
      floatingCartBar.classList.remove('visible');
    }
  }

  if (!cartItemsEl || !cartEmptyEl || !cartBadge || !cartTotalEl || !sendCartBtn) {
    return;
  }

  cartItemsEl.innerHTML = '';

  if (deviantsCart.length === 0) {
    cartEmptyEl.style.display = 'block';
    sendCartBtn.disabled = true;
    if (btnCopyCart) btnCopyCart.disabled = true;
    cartBadge.textContent = TRANSLATIONS[currentLang].cart_selected_count(0);
    cartTotalEl.textContent = formatUSD(0);
    return;
  }

  cartEmptyEl.style.display = 'none';
  sendCartBtn.disabled = false;
  if (btnCopyCart) btnCopyCart.disabled = false;
  cartBadge.textContent = TRANSLATIONS[currentLang].cart_selected_count(totalItems);

  deviantsCart.forEach((item, index) => {
    const itemData = DEVIANTS_DATA.find(d => d.id === item.id);
    const displayName = itemData ? getDeviantName(itemData) : item.name;
    const displayCategory = itemData ? getDeviantCategory(itemData.category) : item.category;
    const itemImg = itemData?.img || item.img || 'Medusa Polar.jpeg';

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-info">
        <img src="${itemImg}" alt="${escapeHtml(displayName)}" class="cart-item-thumb">
        <div class="cart-item-title">
          <strong>${escapeHtml(displayName)}</strong>
          <div class="cart-item-meta">
            <span class="cart-item-tag tag-${(itemData?.category || item.category || '').toLowerCase()}">${escapeHtml(displayCategory)}</span>
            <span class="cart-item-price-calc">${item.quantity} × ${formatUSD(item.price)} = <strong>${formatUSD(item.price * item.quantity)}</strong></span>
          </div>
        </div>
      </div>
      <div class="cart-item-actions">
        <button type="button" class="btn-qty" onclick="decreaseCartItem(${index})" title="${currentLang === 'en' ? 'Subtract 1' : 'Restar uno'}" aria-label="${currentLang === 'en' ? 'Subtract 1' : 'Restar 1'}">−</button>
        <span class="cart-item-qty">${item.quantity}</span>
        <button type="button" class="btn-qty" onclick="increaseCartItem(${index})" title="${currentLang === 'en' ? 'Add 1' : 'Añadir uno'}" aria-label="${currentLang === 'en' ? 'Add 1' : 'Sumar 1'}">+</button>
        <button type="button" class="btn-remove" onclick="removeCartItem(${index})" title="${currentLang === 'en' ? 'Remove from order' : 'Eliminar del pedido'}" aria-label="${currentLang === 'en' ? 'Remove ' + displayName : 'Eliminar ' + displayName}">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    `;
    cartItemsEl.appendChild(itemEl);
  });

  cartTotalEl.textContent = formatUSD(totalPrice);
}

function getCartWhatsAppMessage() {
  const totalItems = deviantsCart.reduce((sum, item) => sum + item.quantity, 0);
  const total = deviantsCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const cartLines = deviantsCart.map(item => {
    const itemData = DEVIANTS_DATA.find(d => d.id === item.id);
    const name = itemData ? getDeviantName(itemData) : item.name;
    const category = itemData ? getDeviantCategory(itemData.category) : item.category;
    return `▪ ${item.quantity}x ${name} (${category}) — ${formatUSD(item.price * item.quantity)}`;
  });

  const header = TRANSLATIONS[currentLang].wa_cart_header(VENDOR_NAME, SERVER_NAME);
  const footer = TRANSLATIONS[currentLang].wa_cart_footer(totalItems, formatUSD(total));
  return `${header}${cartLines.join('\n')}\n${footer}`;
}

function sendCartWhatsApp() {
  if (deviantsCart.length === 0) return;
  const message = getCartWhatsAppMessage();
  const waUrl = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, '_blank');
}

function copyCartToClipboard() {
  if (deviantsCart.length === 0) return;
  const message = getCartWhatsAppMessage();
  navigator.clipboard.writeText(message).then(() => {
    showCartToast(t('cart_copied'));
  }).catch(() => {
    showCartToast(t('cart_copied'));
  });
}

// =====================================================
// TOAST Y NOTIFICACIONES
// =====================================================
let toastTimeout;
function showCartToast(message) {
  const toast = document.getElementById('cartToast');
  if (!toast) return;

  toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${message}`;
  toast.classList.add('visible');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('visible');
  }, 2400);
}

function pulseCartBadge() {
  const badge = document.getElementById('cartBadge');
  const navBadge = document.getElementById('navCartCount');
  [badge, navBadge].forEach(b => {
    if (b) {
      b.classList.remove('pop');
      void b.offsetWidth;
      b.classList.add('pop');
    }
  });
}

function pulseElement(el) {
  if (!el) return;
  el.style.transform = 'scale(1.03)';
  setTimeout(() => {
    el.style.transform = '';
  }, 180);
}

// =====================================================
// MODAL DE IMÁGENES
// =====================================================
const imageModal = document.getElementById('imageModal');
const imageModalImg = document.getElementById('imageModalImg');
const imageModalCaption = document.getElementById('imageModalCaption');
const imageModalClose = document.getElementById('imageModalClose');
const imageModalBackdrop = document.getElementById('imageModalBackdrop');

function openImageModal(src, title) {
  if (!imageModal || !imageModalImg || !imageModalCaption) return;

  imageModalImg.src = src;
  imageModalImg.alt = title || '';
  imageModalCaption.textContent = title || '';
  imageModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeImageModal() {
  if (!imageModal) return;
  imageModal.setAttribute('aria-hidden', 'true');
  if (imageModalImg) imageModalImg.src = '';
  if (imageModalCaption) imageModalCaption.textContent = '';
  document.body.style.overflow = '';
}

function attachImageModalEvents() {
  document.querySelectorAll('.card-img-wrapper').forEach(wrapper => {
    const img = wrapper.querySelector('.deviant-img');
    if (!img) return;

    wrapper.onclick = () => {
      openImageModal(img.src, img.dataset.title || img.alt);
    };

    if (img.complete) {
      img.style.opacity = '1';
    } else {
      img.addEventListener('load', () => {
        img.style.opacity = '1';
      });
    }
  });
}

if (imageModalClose) imageModalClose.addEventListener('click', closeImageModal);
if (imageModalBackdrop) imageModalBackdrop.addEventListener('click', closeImageModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeImageModal();
});

// =====================================================
// FAQ ACCORDION INTERACTIVO
// =====================================================
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const wasActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!wasActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

// =====================================================
// MENÚ MÓVIL Y BOTÓN DE VOLVER ARRIBA
// =====================================================
function initNavigationUtilities() {
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const btnScrollTop = document.getElementById('btnScrollTop');
  const btnNavCart = document.getElementById('btnNavCart');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  if (btnNavCart) {
    btnNavCart.addEventListener('click', () => {
      const cartEl = document.getElementById('deviantCart');
      if (cartEl) {
        cartEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        pulseElement(cartEl);
      }
    });
  }

  if (btnScrollTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        btnScrollTop.classList.add('visible');
      } else {
        btnScrollTop.classList.remove('visible');
      }
    });

    btnScrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// =====================================================
// ANIMACIÓN DE PARTÍCULAS EN CANVAS (Optimizado)
// =====================================================
const canvas = document.getElementById('particlesCanvas');

if (canvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const ctx = canvas.getContext('2d');
  let particlesArray = [];
  let animationFrameId;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  window.addEventListener('resize', () => {
    clearTimeout(window._resizeTimer);
    window._resizeTimer = setTimeout(resizeCanvas, 200);
  });

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * canvas.width;
      this.y = initial ? Math.random() * canvas.height : canvas.height + 10;
      this.size = Math.random() * 2 + 0.6;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.speedY = -(Math.random() * 0.45 + 0.2);
      this.color = Math.random() > 0.45 ? '#00f0ff' : '#ff0055';
      this.opacity = Math.random() * 0.55 + 0.25;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset(false);
      }
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initParticles() {
    particlesArray = [];
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 16000), 75);
    for (let i = 0; i < count; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => {
      p.update();
      p.draw();
    });
    ctx.globalAlpha = 1;
    animationFrameId = requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  animateParticles();
}

// =====================================================
// INICIALIZACIÓN GLOBAL
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  initLanguage();
  loadCartFromStorage();
  renderCatalog();
  renderCart();
  calculatePrice();
  initFaqAccordion();
  initNavigationUtilities();

  const sendCartBtn = document.getElementById('btnSendCart');
  if (sendCartBtn) {
    sendCartBtn.addEventListener('click', sendCartWhatsApp);
  }

  const copyCartBtn = document.getElementById('btnCopyCart');
  if (copyCartBtn) {
    copyCartBtn.addEventListener('click', copyCartToClipboard);
  }

  const clearCartBtn = document.getElementById('btnClearCart');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', clearCart);
  }
});
