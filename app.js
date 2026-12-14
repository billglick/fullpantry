"use strict";
/* Covered Cart — Phase 1 prototype: browse + check + cart for IL / IN / WI.
   No accounts, no tracking, nothing leaves the phone. */

/* ------------------------------------------------------------- language */
const STR = {
  en: {
    tagline: "Know what WIC can buy, before you check out.",
    yourState: "Your state",
    change: "Change",
    detected: "You look like you're in {state}. If that's wrong, tap Change.",
    pickStateFirst: "First, pick your state.",
    checkItem: "Check an Item",
    checkItemSub: "Scan a barcode or type the number",
    browseFoods: "Browse Foods",
    browseFoodsSub: "See what you can buy",
    myCart: "My Cart",
    items: "items",
    item: "item",
    pickState: "Pick your state",
    stateNoteIL: "Illinois: exact barcode list — October 14, 2026",
    stateNoteIN: "Indiana: food-list rules (no barcode list)",
    stateNoteWI: "Wisconsin: food-list rules (no barcode list)",
    findingState: "Finding your state…",
    useLocation: "Use my location",
    stateLabel: "State",
    useThisState: "Use this state",
    tierShort1: "exact barcode list",
    tierShort2: "food-list rules",
    searchStates: "Search states",
    noStateMatch: "No state matches your search.",
    searchFoods: "Search Foods",
    searchFoodsSub: "Type a food or brand name",
    searchPlaceholder: "Example: yogurt, Cheerios, Pedialyte",
    searchGo: "Search",
    barcodeMatches: "From the {state} barcode list",
    foodListMatches: "From the food list",
    notInList: "\"{q}\" is not in the {state} barcode list.",
    similarNames: "Similar names in the list — these are different products, check carefully:",
    relatedCovered: "Similar covered foods to try:",
    yourStore: "Your store",
    stateLabel: "State",
    storeLabel: "Store",
    anyStore: "Any store",
    pickStore: "Where are you shopping?",
    storeNote: "Pick your store and we will mark that store's own brands with a ⭐, so you can spot the ones your store carries.",
    storeBrandNote: "⭐ = a {store} brand",
    storeBrandTag: "{store} brand",
    storeWicNote: "Most locations of these chains accept WIC, but not all — check that your store does.",
    storeGeoWorking: "Finding stores near you…",
    storeGeoNone: "We couldn't spot a store near you. Pick from the list below.",
    storeGeoImprecise: "Your location isn't precise enough to spot the store. Pick from the list below.",
    storeGeoSuggest: "Looks like you are at:",
    away: "away",
    moreResults: "…and {n} more. Try a longer or more exact name.",
    noSearchResults: "We couldn't find \"{q}\" in {state}'s lists. Try another spelling, or browse the food list.",
    dataTier1: "{state} data: the exact state barcode list ({date}). It can say yes or no for a barcode.",
    dataTier2: "{state} data: the state food list ({date}). It gives rules to check, not barcodes.",
    checkTitle: "Check an Item",
    scanBtn: "Scan the barcode",
    stopScan: "Stop camera",
    scanUnsupported: "Camera scanning is not ready on this phone. You can type the number below.",
    cameraProblem: "We could not use the camera. You can type the number below.",
    orType: "…or type the number",
    codeLabel: "Barcode number (or the PLU number on produce)",
    codePlaceholder: "Type the numbers",
    checkBtn: "Check it",
    codeError: "Type the numbers from the barcode first.",
    looking: "Looking it up…",
    loadError: "We could not load the food list. Check your connection and try again.",
    yesTitle: "You can buy this",
    yesBasis: "It is in the {state} barcode list — {date}.",
    registerFinal: "The store register is the final word.",
    noTitle: "Not in the {state} barcode list we have",
    noSub: "We could not find this number in the {state} barcode list ({date}). It may be new, or it may not be a WIC food.",
    ilListsNote: "Illinois has two lists. This page uses the food list (February 2026). Barcode checks use the barcode list (October 14, 2026).",
    twoListsNote: "{state} has two lists. This page uses the food list ({foodDate}). Barcode checks use the barcode list ({aplDate}).",
    noBrowse: "See foods you can buy",
    pluNote: "That looks like a PLU number (the small sticker on fresh produce).",
    tier2Title: "No barcode list for {state} yet",
    tier2Sub: "{state} does not share a barcode list. We can still help. Tell us what kind of food it is:",
    selfCheckBadge: "Probably — check the rules",
    youCanBuyIf: "You can buy this if:",
    notAllowed: "WIC does not pay for:",
    sizesTitle: "Sizes that count",
    brandsTitle: "Brands that count",
    sourceLine: "Source:",
    addToCart: "Add to cart",
    added: "Added ✓",
    browseTitle: "Browse Foods",
    back: "← Back",
    cartTitle: "My Cart",
    cartEmpty: "Your cart is empty. Check an item or browse foods to add things.",
    cartNote: "This cart does not check your WIC balance. It only keeps the foods you checked. Benefit balances come in a later version.",
    remove: "Remove",
    clearCart: "Clear the whole cart",
    clearConfirm: "Take everything out of your cart?",
    inYourCart: "in your cart",
    verdictYes: "You can buy this",
    verdictCheck: "Probably — check the rules",
    verdictNo: "WIC doesn't pay for this one",
    disclaimer: "Covered Cart is a free helper. It is NOT part of WIC or any state program. The store register is the final word.",
    dataIL: "Illinois list: October 14, 2026",
    dataIN: "Indiana food list: Food Card v1.4 (2024)",
    dataWI: "Wisconsin food list: Shopping Guide (April 2026)",
    home: "Home",
    sizeRule: "Size rule:",
    helpersTitle: "Buying Helpers",
    helpersSub: "Little tools that do the math at the store.",
    helpersLinkSub: "Little tools that do the math",
    produceHelper: "Fruit & Veggie Money Helper",
    produceHelperSub: "See how much produce your dollars can buy",
    cerealHelper: "Cereal Ounces Helper",
    cerealHelperSub: "Add up your cereal boxes in ounces",
    grainsHelper: "Bread & Grains Ounces Helper",
    grainsHelperSub: "Add up bread and grain packages in ounces",
    helperForItem: "Buying Helper for this food",
    produceMoneyQ: "How much fruit & veggie money do you have?",
    producePriceQ: "What is the price?",
    perPound: "Price is per pound",
    perEach: "Price is for each one",
    moneyPh: "Type the dollars",
    pricePh: "Type the price",
    typeBoth: "Type your money and the price to see the answer.",
    youCanBuyLb: "You can buy about {n} lb",
    youCanBuyEach: "You can buy about {n} of them",
    costLineLb: "1 lb costs {a} · 2 lb cost {b} · 3 lb cost {c}",
    costLineEach: "1 costs {a} · 2 cost {b} · 3 cost {c}",
    cerealRuleLine: "{state}'s food list says you can get up to {n} oz of cereal in all.",
    grainsIntro: "Your WIC list shows how many ounces of bread and grains you can get. Type that number here, then add the packages you pick.",
    grainsTargetQ: "Ounces on your WIC list",
    targetPh: "Type the ounces",
    boxSizeQ: "Box size in ounces",
    packageSizeQ: "Package size in ounces",
    ozPh: "Ounces",
    addBox: "＋ Add another box",
    addPkg: "＋ Add another package",
    totalSoFar: "So far: {n} oz",
    ozLeft: "You have {n} oz left.",
    ozOver: "That is {n} oz over. WIC pays for up to {total} oz.",
    ozExact: "That is exactly {total} oz. Perfect.",
    typeTarget: "Type the ounces from your WIC list to see what is left.",
    screenLink: "New to WIC? See if you may qualify",
    screenTitle: "See if you may qualify for WIC",
    screenIntro: "Answer a few questions. This is a quick check, not the official answer.",
    sq1: "Who is in your home?",
    sq1a: "Someone is pregnant",
    sq1b: "A baby under age 1",
    sq1c: "A child under age 5",
    sq1d: "Someone who had a baby in the last year, or is breastfeeding",
    sq1e: "None of these",
    nextBtn: "Next",
    pickOne: "Tap one to answer.",
    sq2: "Does anyone in your home get food stamps (SNAP), Medicaid, or cash aid (TANF)?",
    yesWord: "Yes",
    noWord: "No",
    sq3: "How many people are in your home?",
    sq3note: "Count everyone who lives and eats with you. If someone is pregnant, count each baby they are expecting, too.",
    moreThan8: "More than 8",
    sq4: "About how much money does your home get in one month, before taxes?",
    bandUpTo: "Up to {amt} a month",
    bandMid: "{lo} to {hi} a month",
    bandOver: "More than {amt} a month",
    verdictProbably: "You will probably qualify",
    verdictMaybe: "You might qualify — it's close",
    verdictProbablyNot: "You probably won't qualify",
    screenFinal: "The WIC clinic makes the final decision.",
    screenWhyAdjunct: "Families on SNAP, Medicaid, or TANF meet the money rule for WIC.",
    screenWhyCat: "WIC is for pregnant people, new parents, babies, and children under 5. No one in your home fits those groups right now.",
    screenWhyRisk: "The clinic also checks health and nutrition needs at your visit.",
    findClinic: "Find a WIC clinic",
    startOver: "Start over",
    saveTitle: "Save Covered Cart to your home screen",
    saveBenefit: "Open it like an app — it works in the store, even with no signal.",
    saveBtn: "Save the app",
    saveHowBtn: "Show me how",
    saveClose: "Close",
    saveLink: "Save to home screen",
    shareBtn: "Share Covered Cart",
    shareSub: "Send it to someone who uses WIC",
    shareText: "Covered Cart helps you check if a food is covered by WIC in your state before you check out. It's free and needs no account.",
    shareCopied: "Link copied — paste it in a text or message to share it.",
    stageTest: "TEST BUILD",
    stageDev: "DEV BUILD",
    stageTagTest: "TEST BUILD",
    stageTagDev: "DEV BUILD",
    saveStepsTitle: "How to save Covered Cart",
    saveAlready: "Covered Cart is already saved on this phone.",
    iosStep1: "Tap the Share button",
    iosStep1Sub: "It is at the bottom of the Safari screen.",
    iosStep2: "Tap “Add to Home Screen”",
    iosStep2Sub: "You may need to scroll down in the list to see it.",
    iosStep3: "Tap “Add”",
    iosStep3Sub: "Covered Cart will sit on your home screen, like an app.",
    andStep1: "Tap the menu button (⋮)",
    andStep1Sub: "It is at the top right of Chrome.",
    andStep2: "Tap “Install app”",
    andStep2Sub: "It may also say “Add to Home screen”.",
    andStep3: "Tap “Install”",
    saveDesktopNote: "In Chrome or Edge, click the install icon in the address bar to save Covered Cart as an app."
  },
  es: {
    tagline: "Sepa qué puede comprar con WIC, antes de pagar.",
    yourState: "Su estado",
    change: "Cambiar",
    detected: "Parece que está en {state}. Si no es así, toque Cambiar.",
    pickStateFirst: "Primero, elija su estado.",
    checkItem: "Revisar un producto",
    checkItemSub: "Escanee el código de barras o escriba el número",
    browseFoods: "Ver alimentos",
    browseFoodsSub: "Vea qué puede comprar",
    myCart: "Mi carrito",
    items: "productos",
    item: "producto",
    pickState: "Elija su estado",
    stateNoteIL: "Illinois: lista exacta de códigos de barras — 14 de octubre de 2026",
    stateNoteIN: "Indiana: reglas de la lista de alimentos (sin lista de códigos)",
    stateNoteWI: "Wisconsin: reglas de la lista de alimentos (sin lista de códigos)",
    findingState: "Buscando su estado…",
    useLocation: "Usar mi ubicación",
    stateLabel: "Estado",
    useThisState: "Usar este estado",
    tierShort1: "lista exacta de códigos de barras",
    tierShort2: "reglas de la lista de alimentos",
    searchStates: "Buscar estados",
    noStateMatch: "Ningún estado coincide con su búsqueda.",
    searchFoods: "Buscar alimentos",
    searchFoodsSub: "Escriba un alimento o una marca",
    searchPlaceholder: "Ejemplo: yogur, Cheerios, Pedialyte",
    searchGo: "Buscar",
    barcodeMatches: "De la lista de códigos de barras de {state}",
    foodListMatches: "De la lista de alimentos",
    notInList: "\"{q}\" no está en la lista de códigos de barras de {state}.",
    similarNames: "Nombres parecidos en la lista — son productos diferentes, revise bien:",
    relatedCovered: "Alimentos parecidos que sí están cubiertos:",
    yourStore: "Su tienda",
    stateLabel: "Estado",
    storeLabel: "Tienda",
    anyStore: "Cualquier tienda",
    pickStore: "¿Dónde hace sus compras?",
    storeNote: "Elija su tienda y marcaremos las marcas propias de esa tienda con una ⭐, para que encuentre rápido las que su tienda vende.",
    storeBrandNote: "⭐ = marca de {store}",
    storeBrandTag: "marca de {store}",
    storeWicNote: "La mayoría de las tiendas de estas cadenas aceptan WIC, pero no todas — confirme que la suya sí.",
    storeGeoWorking: "Buscando tiendas cerca de usted…",
    storeGeoNone: "No pudimos encontrar una tienda cerca de usted. Elija de la lista de abajo.",
    storeGeoImprecise: "Su ubicación no es lo bastante precisa para encontrar la tienda. Elija de la lista de abajo.",
    storeGeoSuggest: "Parece que está en:",
    away: "de distancia",
    moreResults: "…y {n} más. Pruebe un nombre más largo o exacto.",
    noSearchResults: "No encontramos \"{q}\" en las listas de {state}. Pruebe otra ortografía o explore la lista de alimentos.",
    dataTier1: "Datos de {state}: la lista exacta de códigos de barras del estado ({date}). Puede decir sí o no para un código de barras.",
    dataTier2: "Datos de {state}: la lista de alimentos del estado ({date}). Da reglas para revisar, no códigos de barras.",
    checkTitle: "Revisar un producto",
    scanBtn: "Escanear el código de barras",
    stopScan: "Apagar la cámara",
    scanUnsupported: "La cámara no puede escanear en este teléfono. Puede escribir el número abajo.",
    cameraProblem: "No pudimos usar la cámara. Puede escribir el número abajo.",
    orType: "…o escriba el número",
    codeLabel: "Número del código de barras (o el número PLU de las frutas y verduras)",
    codePlaceholder: "Escriba los números",
    checkBtn: "Revisar",
    codeError: "Primero escriba los números del código de barras.",
    looking: "Buscando…",
    loadError: "No pudimos cargar la lista de alimentos. Revise su conexión e inténtelo de nuevo.",
    yesTitle: "Puedes comprar esto",
    yesBasis: "Está en la lista de códigos de barras de {state} — {date}.",
    registerFinal: "La caja registradora de la tienda tiene la última palabra.",
    noTitle: "No está en la lista de códigos de barras de {state} que tenemos",
    noSub: "No encontramos este número en la lista de códigos de barras de {state} ({date}). Puede ser nuevo, o puede que no sea un alimento de WIC.",
    ilListsNote: "Illinois tiene dos listas. Esta página usa la lista de alimentos (febrero de 2026). La revisión de códigos usa la lista de códigos de barras (14 de octubre de 2026).",
    twoListsNote: "{state} tiene dos listas. Esta página usa la lista de alimentos ({foodDate}). La revisión de códigos usa la lista de códigos de barras ({aplDate}).",
    noBrowse: "Ver los alimentos que sí puede comprar",
    pluNote: "Parece un número PLU (la etiqueta pequeña en las frutas y verduras frescas).",
    tier2Title: "Todavía no hay lista de códigos para {state}",
    tier2Sub: "{state} no comparte una lista de códigos de barras. Aun así podemos ayudar. Díganos qué tipo de alimento es:",
    selfCheckBadge: "Probablemente — revise las reglas",
    youCanBuyIf: "Puede comprarlo si:",
    notAllowed: "WIC no paga por:",
    sizesTitle: "Tamaños que cuentan",
    brandsTitle: "Marcas que cuentan",
    sourceLine: "Fuente:",
    addToCart: "Agregar al carrito",
    added: "Agregado ✓",
    browseTitle: "Ver alimentos",
    back: "← Atrás",
    cartTitle: "Mi carrito",
    cartEmpty: "Su carrito está vacío. Revise un producto o vea los alimentos para agregar cosas.",
    cartNote: "Este carrito no revisa su saldo de WIC. Solo guarda los alimentos que revisó. Los saldos llegarán en una versión futura.",
    remove: "Quitar",
    clearCart: "Vaciar todo el carrito",
    clearConfirm: "¿Sacar todo de su carrito?",
    inYourCart: "en su carrito",
    verdictYes: "Puedes comprar esto",
    verdictCheck: "Probablemente — revise las reglas",
    verdictNo: "WIC no paga por este",
    disclaimer: "Covered Cart es una ayuda gratuita. NO es parte de WIC ni de ningún programa estatal. La caja registradora de la tienda tiene la última palabra.",
    dataIL: "Lista de Illinois: 14 de octubre de 2026",
    dataIN: "Lista de Indiana: Food Card v1.4 (2024)",
    dataWI: "Lista de Wisconsin: Shopping Guide (abril de 2026)",
    home: "Inicio",
    sizeRule: "Regla de tamaño:",
    helpersTitle: "Ayudas para comprar",
    helpersSub: "Herramientas pequeñas que hacen las cuentas en la tienda.",
    helpersLinkSub: "Herramientas pequeñas que hacen las cuentas",
    produceHelper: "Ayuda para el dinero de frutas y verduras",
    produceHelperSub: "Vea cuántas frutas y verduras puede comprar con su dinero",
    cerealHelper: "Ayuda para las onzas de cereal",
    cerealHelperSub: "Sume las onzas de sus cajas de cereal",
    grainsHelper: "Ayuda para las onzas de pan y granos",
    grainsHelperSub: "Sume las onzas de los paquetes de pan y granos",
    helperForItem: "Ayuda para comprar este alimento",
    produceMoneyQ: "¿Cuánto dinero tiene para frutas y verduras?",
    producePriceQ: "¿Cuál es el precio?",
    perPound: "El precio es por libra",
    perEach: "El precio es por cada uno",
    moneyPh: "Escriba los dólares",
    pricePh: "Escriba el precio",
    typeBoth: "Escriba su dinero y el precio para ver la respuesta.",
    youCanBuyLb: "Puede comprar aproximadamente {n} lb",
    youCanBuyEach: "Puede comprar aproximadamente {n}",
    costLineLb: "1 lb cuesta {a} · 2 lb cuestan {b} · 3 lb cuestan {c}",
    costLineEach: "1 cuesta {a} · 2 cuestan {b} · 3 cuestan {c}",
    cerealRuleLine: "La lista de alimentos de {state} dice que puede llevar hasta {n} oz de cereal en total.",
    grainsIntro: "Su lista de WIC muestra cuántas onzas de pan y granos puede llevar. Escriba ese número aquí y luego agregue los paquetes que elija.",
    grainsTargetQ: "Onzas en su lista de WIC",
    targetPh: "Escriba las onzas",
    boxSizeQ: "Tamaño de la caja en onzas",
    packageSizeQ: "Tamaño del paquete en onzas",
    ozPh: "Onzas",
    addBox: "＋ Agregar otra caja",
    addPkg: "＋ Agregar otro paquete",
    totalSoFar: "Hasta ahora: {n} oz",
    ozLeft: "Le quedan {n} oz.",
    ozOver: "Eso pasa por {n} oz. WIC paga hasta {total} oz.",
    ozExact: "Eso es exactamente {total} oz. Perfecto.",
    typeTarget: "Escriba las onzas de su lista de WIC para ver cuánto le queda.",
    screenLink: "¿Nuevo en WIC? Vea si puede calificar",
    screenTitle: "Vea si puede calificar para WIC",
    screenIntro: "Responda unas preguntas. Esta es una revisión rápida, no la respuesta oficial.",
    sq1: "¿Quiénes viven en su casa?",
    sq1a: "Alguien está embarazada",
    sq1b: "Un bebé menor de 1 año",
    sq1c: "Un niño menor de 5 años",
    sq1d: "Alguien que tuvo un bebé en el último año, o que está amamantando",
    sq1e: "Ninguno de estos",
    nextBtn: "Siguiente",
    pickOne: "Toque una opción para responder.",
    sq2: "¿Alguien en su casa recibe cupones de alimentos (SNAP), Medicaid o ayuda en efectivo (TANF)?",
    yesWord: "Sí",
    noWord: "No",
    sq3: "¿Cuántas personas viven en su casa?",
    sq3note: "Cuente a todas las personas que viven y comen con usted. Si alguien está embarazada, cuente también a cada bebé que espera.",
    moreThan8: "Más de 8",
    sq4: "¿Más o menos cuánto dinero recibe su casa en un mes, antes de impuestos?",
    bandUpTo: "Hasta {amt} al mes",
    bandMid: "De {lo} a {hi} al mes",
    bandOver: "Más de {amt} al mes",
    verdictProbably: "Probablemente sí califica",
    verdictMaybe: "Puede que califique — está cerca",
    verdictProbablyNot: "Probablemente no califica",
    screenFinal: "La clínica de WIC toma la decisión final.",
    screenWhyAdjunct: "Las familias con SNAP, Medicaid o TANF cumplen la regla de dinero de WIC.",
    screenWhyCat: "WIC es para personas embarazadas, padres nuevos, bebés y niños menores de 5 años. Nadie en su casa está en esos grupos ahora.",
    screenWhyRisk: "La clínica también revisa la salud y la nutrición en su visita.",
    findClinic: "Buscar una clínica de WIC",
    startOver: "Empezar de nuevo",
    saveTitle: "Guarde Covered Cart en su pantalla de inicio",
    saveBenefit: "Ábralo como una aplicación — funciona en la tienda, incluso sin señal.",
    saveBtn: "Guardar la aplicación",
    saveHowBtn: "Muéstrame cómo",
    saveClose: "Cerrar",
    saveLink: "Guardar en la pantalla de inicio",
    shareBtn: "Compartir Covered Cart",
    shareSub: "Envíeselo a alguien que usa WIC",
    shareText: "Covered Cart le ayuda a ver si un alimento está cubierto por WIC en su estado antes de pagar. Es gratis y no necesita una cuenta.",
    shareCopied: "Enlace copiado — péguelo en un texto o mensaje para compartirlo.",
    stageTest: "VERSIÓN DE PRUEBA",
    stageDev: "VERSIÓN EN DESARROLLO",
    stageTagTest: "VERSIÓN DE PRUEBA",
    stageTagDev: "VERSIÓN EN DESARROLLO",
    saveStepsTitle: "Cómo guardar Covered Cart",
    saveAlready: "Covered Cart ya está guardado en este teléfono.",
    iosStep1: "Toque el botón Compartir",
    iosStep1Sub: "Está en la parte de abajo de la pantalla de Safari.",
    iosStep2: "Toque «Agregar a la pantalla de inicio»",
    iosStep2Sub: "Puede que tenga que bajar en la lista para verlo.",
    iosStep3: "Toque «Agregar»",
    iosStep3Sub: "Covered Cart quedará en su pantalla de inicio, como una aplicación.",
    andStep1: "Toque el botón de menú (⋮)",
    andStep1Sub: "Está arriba a la derecha en Chrome.",
    andStep2: "Toque «Instalar aplicación»",
    andStep2Sub: "También puede decir «Agregar a la pantalla principal».",
    andStep3: "Toque «Instalar»",
    saveDesktopNote: "En Chrome o Edge, haga clic en el icono de instalar en la barra de direcciones para guardar Covered Cart como una aplicación."
  }
};

/* The state index is loaded from data/states.json at boot (built from the
   data packs by build_data.py). This built-in copy is only a fallback for a
   failed first fetch. */
let STATES = {
  IL: { name: "Illinois", tier: 1, browseFile: "data/browse-il.json", sourceNote: "Illinois WIC APL - October 2026 (IDHS informational file)", sourceDate: "October 14, 2026", aplDate: "October 14, 2026" },
  IN: { name: "Indiana", tier: 2, browseFile: "data/browse-in.json", sourceNote: "Indiana WIC Food Card v1.4 — effective October 30, 2024 (Indiana Department of Health)", sourceDate: "October 30, 2024" },
  WI: { name: "Wisconsin", tier: 2, browseFile: "data/browse-wi.json", sourceNote: "Wisconsin WIC Shopping Guide P-44578 — effective April 2026", sourceDate: "April 2026" }
};
async function loadStates() {
  try {
    const res = await fetch("data/states.json");
    if (!res.ok) return;
    const list = await res.json();
    const map = {};
    list.forEach((s) => { map[s.code] = { name: s.name, tier: s.tier, browseFile: s.browseFile, sourceNote: s.sourceNote, sourceDate: s.sourceDate, aplDate: s.aplDate }; });
    if (Object.keys(map).length) STATES = map;
  } catch (e) { /* fallback STATES stay */ }
}
/* Rough state boxes for on-device detection. Coordinates are used only in
   this moment, on this phone — never stored, never sent anywhere. */
const STATE_BOXES = [
  { code: "WI", minLat: 42.35, maxLat: 47.3, minLng: -93.0, maxLng: -86.7 },
  { code: "IN", minLat: 37.7, maxLat: 41.9, minLng: -87.6, maxLng: -84.7 },
  { code: "IL", minLat: 36.9, maxLat: 42.65, minLng: -91.7, maxLng: -87.0 },
  { code: "MI", minLat: 41.6, maxLat: 48.3, minLng: -90.5, maxLng: -82.3 },
  { code: "IA", minLat: 40.3, maxLat: 43.5, minLng: -96.6, maxLng: -90.0 },
  { code: "KY", minLat: 36.5, maxLat: 39.2, minLng: -89.6, maxLng: -81.9 },
  { code: "MO", minLat: 35.9, maxLat: 40.7, minLng: -95.8, maxLng: -89.0 }
];

/* ------------------------------------------------------------- app state */
/* Stage identity: the same code is served at / (production), /test/ and
   /dev/ on one origin. The stage is read from the URL path itself, so a
   promoted build can never carry another stage's label, settings, or
   cache — there is no stage setting in the code or data to get wrong.
   STAGE is "" on production. */
const STAGE = (() => {
  const seg = location.pathname.split("/").filter(Boolean)[0] || "";
  return seg === "dev" || seg === "test" ? seg : "";
})();
const LS_PREFIX = "cc_" + (STAGE ? STAGE + "_" : "");

/* Cart contents live in localStorage (data, not a setting). */
const store = {
  get(k, d) { try { const v = localStorage.getItem(LS_PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(LS_PREFIX + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
};

/* All user settings (language, state, and future preferences) live in ONE
   cookie named "coveredcart" holding a small JSON object. localStorage
   mirrors it as a fallback for browsers that block cookies. Non-production
   stages use their own cookie name and storage prefix (above), so a
   stage's saved state never leaks into another stage on the shared
   origin. */
const PREFS_COOKIE = STAGE ? "coveredcart-" + STAGE : "coveredcart";
function loadPrefs() {
  try {
    const m = document.cookie.match(new RegExp("(?:^|; )" + PREFS_COOKIE + "=([^;]*)"));
    if (m) return JSON.parse(decodeURIComponent(m[1])) || {};
  } catch (e) { /* fall through to migration */ }
  const p = {};
  try {
    for (const k of ["lang", "state", "detected", "store", "saveDismissed", "installed"]) {
      const v = localStorage.getItem(LS_PREFIX + k);
      if (v !== null) p[k] = JSON.parse(v);
    }
  } catch (e) { /* private mode */ }
  return p;
}
const prefs = loadPrefs();
function savePrefs() {
  try {
    document.cookie = PREFS_COOKIE + "=" + encodeURIComponent(JSON.stringify(prefs)) +
      "; max-age=15552000; path=/; SameSite=Lax";
  } catch (e) { /* cookies blocked — the localStorage mirror below still saves */ }
  try {
    for (const k of Object.keys(prefs)) localStorage.setItem(LS_PREFIX + k, JSON.stringify(prefs[k]));
  } catch (e) { /* private mode */ }
}
/* First-visit language: the device's own language. A saved choice in the
   cookie always wins over this. */
function deviceLang() {
  if (typeof navigator === "undefined") return "en";
  const l = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  return String(l).toLowerCase().startsWith("es") ? "es" : "en";
}
let lang = prefs.lang || deviceLang();
let stateCode = prefs.state || null;
let detectedOnce = !!prefs.detected;
let cart = store.get("cart", []);
if (!prefs.lang) prefs.lang = lang;   // persist the device-detected language
savePrefs();
/* Cart shelved by Bill's decision 2026-12-12 — set true to bring it back.
   Known bug to fix on revival: "Clear the whole cart" did not work for Bill. */
const CART_ENABLED = false;
const dataCache = {};   // browse packs by state code
const aplPacks = {};    // per-state APL packs (loaded on first check)

function t(key, vars) {
  let s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
  if (vars) for (const k in vars) s = s.replace("{" + k + "}", vars[k]);
  return s;
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function saveCart() { store.set("cart", cart); }

const view = document.getElementById("view");

/* Semantic versioning (Bill, 2026-12-12): for now only the patch number
   moves — v0.1.13, v0.1.14, … The old sequential "v13"/"v14" labels map
   onto the patch position. */
const APP_VERSION = "v0.1.39";
/* Stage banner: on dev/test a fixed banner across the very top names the
   stage, and the footer version line carries the stage tag. Production
   (STAGE "") renders neither. Text follows the app's language. */
function renderStageBanner() {
  let b = document.getElementById("stage-banner");
  if (!STAGE) { if (b) b.remove(); return; }
  if (!b) {
    b = document.createElement("div");
    b.id = "stage-banner";
    b.setAttribute("role", "note");
    /* Into the sticky header wrapper, so the banner stays visible at the
       top of the screen while the page scrolls (Bill, 2026-12-13). */
    const host = document.querySelector(".sticky-head");
    if (host) host.prepend(b); else document.body.prepend(b);
  }
  b.dataset.stage = STAGE;
  b.textContent = t(STAGE === "test" ? "stageTest" : "stageDev");
}
function setChrome() {
  document.documentElement.lang = lang;
  renderStageBanner();
  document.getElementById("foot-ver").textContent = "Covered Cart " + APP_VERSION +
    (STAGE ? " · " + t(STAGE === "test" ? "stageTagTest" : "stageTagDev") : "");
  document.getElementById("lang-en").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  document.getElementById("lang-es").setAttribute("aria-pressed", lang === "es" ? "true" : "false");
  document.getElementById("foot-disclaimer").textContent = t("disclaimer");
  document.getElementById("foot-save").textContent = "📲 " + t("saveLink");
  document.getElementById("foot-data").textContent =
    stateCode && STATES[stateCode]
      ? t(STATES[stateCode].tier === 1 ? "dataTier1" : "dataTier2",
          { state: STATES[stateCode].name, date: STATES[stateCode].sourceDate })
      : "";
}
document.getElementById("lang-en").addEventListener("click", () => { lang = "en"; prefs.lang = lang; savePrefs(); setChrome(); route(); });
document.getElementById("lang-es").addEventListener("click", () => { lang = "es"; prefs.lang = lang; savePrefs(); setChrome(); route(); });
document.getElementById("foot-save").addEventListener("click", () => {
  if ((location.hash || "") === "#/save") route();
  else location.hash = "#/save";
});

/* ------------------------------------------------------------- data */
async function loadBrowse(code) {
  if (dataCache[code]) return dataCache[code];
  const res = await fetch(STATES[code].browseFile);
  if (!res.ok) throw new Error("browse " + code);
  dataCache[code] = await res.json();
  return dataCache[code];
}
async function loadApl() {
  const code = stateCode;
  if (aplPacks[code]) return aplPacks[code];
  const res = await fetch(`data/${code.toLowerCase()}-apl.json`);
  if (!res.ok) throw new Error("apl");
  aplPacks[code] = await res.json();
  return aplPacks[code];
}
/* Strip spaces/padding so UPC-A, EAN-13 and the APL's padded codes match. */
function normalizeCode(raw) {
  const digits = String(raw || "").replace(/\D/g, "").replace(/^0+/, "");
  return digits || "0";
}
function lookupIL(pack, raw) {
  const hit = pack.codes[normalizeCode(raw)];
  if (!hit) return null;
  const pair = pack.cats[hit[1]].split("||");
  const pairEs = pack.catsEs ? pack.catsEs[hit[1]].split("||") : pair;
  /* catRules (built by build_data.py) is parallel to cats: the state's own
     package-size rule for this category, or null where no rule is mapped. */
  const rule = pack.catRules ? pack.catRules[hit[1]] : null;
  return { description: hit[0], category: pair[0], subcategory: pair[1],
           categoryEs: pairEs[0], subcategoryEs: pairEs[1],
           sizeRule: rule ? (lang === "es" ? rule[1] : rule[0]) : null };
}

/* ------------------------------------------------------------- icons */
function gname(g) { return lang === "es" && g.nameEs ? g.nameEs : g.name; }
function iname(it) { return lang === "es" && it.nameEs ? it.nameEs : it.name; }
function twoListsHtml(pack) {
  const st = STATES[stateCode];
  if (!st || st.tier !== 1 || !st.aplDate) return "";
  return `<p class="small muted">${esc(t("twoListsNote", { state: st.name, foodDate: pack.sourceDate, aplDate: st.aplDate }))}</p>`;
}
function esField(it, esKey, key) { return lang === "es" && it[esKey] ? it[esKey] : it[key]; }
function esList(it, esKey, key) {
  const en = it[key] || [];
  if (lang !== "es" || !it[esKey]) return en;
  return en.map((a, i) => it[esKey][i] || a);
}
function groupIcon(name) {
  const n = String(name).toLowerCase();
  if (n.includes("infant") || n.includes("baby")) return "👶";
  if (n.includes("juice")) return "🧃";
  if (n.includes("nut")) return "🥜";
  if (n.includes("milk") || n.includes("yogurt") || n.includes("cheese") || n.includes("dairy")) return "🥛";
  if (n.includes("grain") || n.includes("bread") || n.includes("cereal") || n.includes("tortilla")) return "🍞";
  if (n.includes("fruit")) return "🍎";
  if (n.includes("vegetable") || n.includes("veggie")) return "🥦";
  if (n.includes("bean") || n.includes("legume") || n.includes("peas")) return "🫘";
  if (n.includes("egg") || n.includes("fish") || n.includes("protein") || n.includes("meat")) return "🥚";
  return "🛒";
}

/* ------------------------------------------------------------- routing */
/* Full footer on the home view only; every other view gets the minimal
   footer (version line only) — Bill, 2026-12-14. */
function setFooter(full) {
  const f = document.getElementById("foot");
  if (f) f.classList.toggle("minimal", !full);
}
function route() {
  stopScan();
  setFooter(false);
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  if (parts[0] !== "screen") scr = null; // leaving the screener starts it fresh next time
  if (!stateCode && parts[0] !== "state") return renderState(true);
  if (parts.length === 0) return renderHome();
  if (parts[0] === "state") return renderState(false);
  /* States without barcode details (Tier 2) get no Check option at all
     (Bill, 2026-12-12) — the route bounces home. */
  if (parts[0] === "search") return renderSearch();
  if (parts[0] === "store") return renderStore();
  if (parts[0] === "helpers") return renderHelpers();
  if (parts[0] === "helper" && parts[1]) return renderHelper(parts[1]);
  if (parts[0] === "screen") return renderScreen();
  if (parts[0] === "save") return renderSave();
  if (parts[0] === "check" && STATES[stateCode].tier !== 1) return renderHome();
  if (parts[0] === "check" && parts[1] === "type") return renderCheckTypes();
  if (parts[0] === "check") return renderCheck();
  if (parts[0] === "browse" && parts[1] != null) return renderGroupItems(+parts[1]);
  if (parts[0] === "browse") return renderBrowse();
  if (parts[0] === "item") return renderItem(+parts[1], +parts[2], parts[3] || "browse");
  if (parts[0] === "cart") return CART_ENABLED ? renderCart() : renderHome();
  return renderHome();
}
window.addEventListener("hashchange", route);

function focusTitle() {
  const h = view.querySelector("h1, h2");
  if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  window.scrollTo(0, 0);
}

/* ------------------------------------------------------------- home */
function renderHome() {
  setFooter(true);
  const st = STATES[stateCode];
  const n = cart.length;
  view.innerHTML = `
    <h1>${esc(t("tagline"))}</h1>
    ${detectedOnce ? `<div class="banner" role="status"><span class="grow">📍 ${esc(t("detected", { state: st.name }))}</span></div>` : ""}
    <div class="card where-card">
      <a class="where-half" href="#/state" aria-label="${esc(t("yourState"))}: ${esc(st.name)}. ${esc(t("change"))}">
        <span class="small muted">${esc(t("stateLabel"))}</span>
        <strong>${esc(st.name)}</strong>
      </a>
      <a class="where-half" href="#/store" aria-label="${esc(t("yourStore"))}: ${esc(currentStore() ? currentStore().name : t("anyStore"))}. ${esc(t("change"))}">
        <span class="small muted">${esc(t("storeLabel"))}</span>
        <strong>${esc(currentStore() ? currentStore().name : t("anyStore"))}</strong>
      </a>
    </div>
    <a class="btn btn-primary" href="#/search"><span class="icon" aria-hidden="true">🔍</span><span>${esc(t("searchFoods"))}<span class="sub">${esc(t("searchFoodsSub"))}</span></span></a>
    ${st.tier === 1 ? `<a class="btn" href="#/check"><span class="icon" aria-hidden="true">📷</span><span>${esc(t("checkItem"))}<span class="sub">${esc(t("checkItemSub"))}</span></span></a>` : ""}
    <a class="btn" href="#/browse"><span class="icon" aria-hidden="true">🛒</span><span>${esc(t("browseFoods"))}<span class="sub">${esc(t("browseFoodsSub"))}</span></span></a>
    ${CART_ENABLED ? `<a class="btn" href="#/cart"><span class="icon" aria-hidden="true">🧺</span><span>${esc(t("myCart"))} (${n} ${esc(n === 1 ? t("item") : t("items"))})</span></a>` : ""}
    <a class="slim-row" href="#/helpers"><span class="icon" aria-hidden="true">${CALC_GLYPH}</span><span>${esc(t("helpersTitle"))}<span class="sub">${esc(t("helpersLinkSub"))}</span></span><span class="chev" aria-hidden="true">›</span></a>
    <p class="screen-link-wrap"><a class="link-btn" href="#/screen">${esc(t("screenLink"))}</a></p>
    <button type="button" class="btn" id="share-btn"><span class="icon" aria-hidden="true">📤</span><span>${esc(t("shareBtn"))}<span class="sub">${esc(t("shareSub"))}</span></span></button>
    <div id="share-note" class="small" role="status" aria-live="polite"></div>
    <div id="save-slot">${saveCardHtml()}</div>`;
  detectedOnce = false; prefs.detected = false; savePrefs();
  document.getElementById("share-btn").addEventListener("click", shareApp);
  wireSaveCard();
  focusTitle();
}

/* ------------------------------------------------------------- store select */
function renderStore() {
  const rows = [`<button type="button" class="state-row" data-store="">
      <span class="state-name">${esc(t("anyStore"))}</span>
      ${!storeId ? `<span class="state-check" aria-hidden="true">✓</span>` : ""}
    </button>`]
    .concat(STORES.map((s) => `<button type="button" class="state-row" data-store="${s.id}"${s.id === storeId ? " aria-current=\"true\"" : ""}>
      <span class="state-name">${esc(s.name)}</span>
      ${s.id === storeId ? `<span class="state-check" aria-hidden="true">✓</span>` : ""}
    </button>`)).join("");
  view.innerHTML = `
    <h1>${esc(t("pickStore"))}</h1>
    <p class="muted">${esc(t("storeNote"))}</p>
    <p class="small muted">${esc(t("storeWicNote"))}</p>
    <button type="button" id="store-geo-btn" class="btn">📍 ${esc(t("useLocation"))}</button>
    <div id="store-geo-note" class="small muted" aria-live="polite"></div>
    <div id="store-suggest"></div>
    <div class="state-list">${rows}</div>
    <a class="btn" href="#/">← ${esc(t("back"))}</a>`;
  view.querySelectorAll("[data-store]").forEach((b) =>
    b.addEventListener("click", () => {
      storeId = b.getAttribute("data-store") || "";
      prefs.store = storeId;
      savePrefs();
      location.hash = "#/";
    }));
  document.getElementById("store-geo-btn").addEventListener("click", suggestStoreFromLocation);
  focusTitle();
}

/* Store names as map data spells them -> our store list. */
const STORE_NAME_PATTERNS = [
  ["walmart", "walmart"], ["kroger", "kroger"], ["mariano", "kroger"],
  ["pick 'n save", "kroger"], ["pick n save", "kroger"], ["dillons", "kroger"],
  ["baker's", "kroger"], ["bakers", "kroger"],
  ["schnucks", "schnucks"], ["meijer", "meijer"], ["hy-vee", "hyvee"], ["hyvee", "hyvee"],
  ["target", "target"], ["aldi", "aldi"], ["dollar general", "dollargeneral"], ["iga", "independent"],
  ["cub foods", "cub"], ["cub", "cub"], ["coborn", "coborns"], ["cash wise", "coborns"],
  ["giant eagle", "gianteagle"], ["food lion", "foodlion"], ["food city", "foodcity"],
  ["harps", "harps"], ["giant food", "giantfood"], ["giant", "giantfood"],
];
function chainForStoreName(name) {
  const n = String(name || "").toLowerCase();
  for (const [pat, id] of STORE_NAME_PATTERNS) if (n.includes(pat)) return id;
  return null;
}
function distMeters(lat1, lon1, lat2, lon2) {
  const dy = (lat2 - lat1) * 111320;
  const dx = (lon2 - lon1) * 111320 * Math.cos((lat1 * Math.PI) / 180);
  return Math.hypot(dx, dy);
}
function distLabel(m) {
  const ft = m * 3.28084;
  if (ft < 950) return Math.round(ft / 10) * 10 + " ft";
  return (ft / 5280).toFixed(1) + " mi";
}

/* Location suggestion (Bill, 2026-12-12): suggest the store from the
   phone's position via OpenStreetMap data; the shopper always confirms —
   the store is never set silently. Coordinates are used in the moment and
   never stored or sent anywhere else. */
async function suggestStoreFromLocation() {
  const note = document.getElementById("store-geo-note");
  const box = document.getElementById("store-suggest");
  if (!navigator.geolocation) { note.textContent = t("storeGeoNone"); return; }
  note.textContent = t("storeGeoWorking");
  box.innerHTML = "";
  let pos;
  try {
    pos = await new Promise((res, rej) =>
      navigator.geolocation.getCurrentPosition(res, rej, { timeout: 10000, maximumAge: 60000 }));
  } catch (e) { note.textContent = t("storeGeoNone"); return; }
  const { latitude, longitude, accuracy } = pos.coords;
  if (accuracy && accuracy > 150) { note.textContent = t("storeGeoImprecise"); return; }
  const q = `[out:json][timeout:10];(node["shop"~"supermarket|convenience|grocery"](around:600,${latitude},${longitude});way["shop"~"supermarket|convenience|grocery"](around:600,${latitude},${longitude}););out center tags 30;`;
  let found = [];
  for (const url of ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 9000);
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "data=" + encodeURIComponent(q),
        signal: ctl.signal,
      });
      clearTimeout(timer);
      if (!r.ok) continue;
      const d = await r.json();
      found = (d.elements || []).map((el) => {
        const lat = el.lat || (el.center && el.center.lat);
        const lon = el.lon || (el.center && el.center.lon);
        if (lat == null || !el.tags || !el.tags.name) return null;
        const id = chainForStoreName(el.tags.name);
        if (!id) return null;
        return { id, name: el.tags.name, dist: distMeters(latitude, longitude, lat, lon) };
      }).filter(Boolean);
      break;
    } catch (e) { /* try the mirror, then give up gracefully */ }
  }
  const byChain = new Map();
  for (const f of found) if (!byChain.has(f.id) || f.dist < byChain.get(f.id).dist) byChain.set(f.id, f);
  const matches = [...byChain.values()].sort((a, b) => a.dist - b.dist).slice(0, 3);
  if (!matches.length) { note.textContent = t("storeGeoNone"); return; }
  note.textContent = "";
  box.innerHTML = `<h2>${esc(t("storeGeoSuggest"))}</h2>` + matches.map((m) => {
    const s = STORES.find((x) => x.id === m.id);
    return `<button type="button" class="btn btn-primary" data-suggest="${m.id}">
      <span class="icon" aria-hidden="true">📍</span><span>${esc(s ? s.name : m.name)}<span class="sub">${esc(m.name)} · ${esc(distLabel(m.dist))} ${esc(t("away"))}</span></span></button>`;
  }).join("");
  box.querySelectorAll("[data-suggest]").forEach((b) =>
    b.addEventListener("click", () => {
      storeId = b.getAttribute("data-suggest");
      prefs.store = storeId;
      savePrefs();
      location.hash = "#/";
    }));
}

/* ------------------------------------------------------------- state select */
function renderState(firstRun) {
  const codes = Object.keys(STATES).sort((a, b) => STATES[a].name.localeCompare(STATES[b].name));
  const rows = codes.map((code) => {
    const st = STATES[code];
    const cur = code === stateCode;
    return `<button type="button" class="state-row" data-code="${code}"${cur ? " aria-current=\"true\"" : ""}>
      <span class="state-name">${esc(st.name)}</span>
      <span class="badge ${st.tier === 1 ? "badge-t1" : "badge-t2"}">${esc(t(st.tier === 1 ? "tierShort1" : "tierShort2"))}</span>
      ${cur ? `<span class="state-check" aria-hidden="true">✓</span>` : ""}
    </button>`;
  }).join("");
  view.innerHTML = `
    <h1>${esc(firstRun ? t("pickStateFirst") : t("pickState"))}</h1>
    <div id="geo-note" class="small muted" aria-live="polite"></div>
    <button type="button" id="geo-btn" class="btn">📍 ${esc(t("useLocation"))}</button>
    <label class="fld"><span>${esc(t("searchStates"))}</span>
      <input type="search" id="state-search" autocomplete="off" placeholder="${esc(t("searchStates"))}"></label>
    <div class="state-list">${rows}</div>
    <p id="state-none" class="small muted" hidden>${esc(t("noStateMatch"))}</p>
    ${stateCode ? `<a class="btn btn-small" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>` : ""}`;
  const search = document.getElementById("state-search");
  const none = document.getElementById("state-none");
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    let visible = 0;
    view.querySelectorAll(".state-row").forEach((r) => {
      const show = r.querySelector(".state-name").textContent.toLowerCase().includes(q);
      r.hidden = !show;
      if (show) visible++;
    });
    none.hidden = visible > 0;
  });
  view.querySelectorAll(".state-row").forEach((r) =>
    r.addEventListener("click", () => pickState(r.getAttribute("data-code"), false)));
  document.getElementById("geo-btn").addEventListener("click", () => detectState(true));
  focusTitle();
  if (firstRun) detectState(false);
}

function pickState(code, wasDetected) {
  stateCode = code;
  prefs.state = code;
  detectedOnce = !!wasDetected;
  prefs.detected = detectedOnce;
  savePrefs();
  setChrome();
  location.hash = "#/";
  if ((location.hash || "#/") === "#/") route();
}

function detectState(manual) {
  const note = document.getElementById("geo-note");
  if (!("geolocation" in navigator)) { if (note && manual) note.textContent = t("cameraProblem"); return; }
  if (note) note.textContent = t("findingState");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords; // used here only; never stored or sent
      const box = STATE_BOXES.find((b) => latitude >= b.minLat && latitude <= b.maxLat && longitude >= b.minLng && longitude <= b.maxLng);
      if (box && STATES[box.code]) pickState(box.code, true);
      else if (note) note.textContent = "";
    },
    () => { if (note) note.textContent = ""; },
    { timeout: 8000, maximumAge: 600000 }
  );
}

/* ------------------------------------------------------------- check */
let scanStream = null;
let scanTimer = null;

function stopScan() {
  if (scanTimer) { clearInterval(scanTimer); scanTimer = null; }
  if (scanStream) { scanStream.getTracks().forEach((tr) => tr.stop()); scanStream = null; }
  const v = document.getElementById("scan-video");
  if (v) { v.classList.add("hidden"); v.srcObject = null; }
  const b = document.getElementById("scan-btn");
  if (b) b.textContent = "📷 " + t("scanBtn");
}

function renderCheck() {
  const st = STATES[stateCode];
  if (st.tier === 2) return renderCheckTypes(true);
  const canScan = "BarcodeDetector" in window;
  view.innerHTML = `
    <h1>${esc(t("checkTitle"))} — ${esc(st.name)}</h1>
    ${canScan ? `<button type="button" id="scan-btn" class="btn btn-primary">📷 ${esc(t("scanBtn"))}</button>
    <p id="scan-note" class="small muted" aria-live="polite"></p>
    <video id="scan-video" class="scanner hidden" playsinline muted aria-label="${esc(t("scanBtn"))}"></video>` : ""}
    <form id="check-form" novalidate>
      <label class="flabel" for="code-input">${esc(t("codeLabel"))}</label>
      <input class="code" id="code-input" inputmode="numeric" autocomplete="off"
             placeholder="${esc(t("codePlaceholder"))}" aria-describedby="check-error">
      <p id="check-error" class="small error-text" aria-live="polite"></p>
      <button type="submit" class="btn btn-primary">✅ ${esc(t("checkBtn"))}</button>
    </form>
    <div id="check-result" aria-live="polite"></div>
    <a class="btn btn-small" href="#/browse">🛒 ${esc(t("browseFoods"))}</a>`;
  const scanBtn = document.getElementById("scan-btn");
  if (scanBtn) scanBtn.addEventListener("click", toggleScan);
  document.getElementById("check-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runILCheck(document.getElementById("code-input").value);
  });
  if (pendingCode) {
    const code = pendingCode;
    pendingCode = null;
    document.getElementById("code-input").value = code;
    runILCheck(code);
  }
  focusTitle();
}

async function toggleScan() {
  if (scanStream) { stopScan(); return; }
  const note = document.getElementById("scan-note");
  const video = document.getElementById("scan-video");
  const btn = document.getElementById("scan-btn");
  if (!("BarcodeDetector" in window) || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    note.textContent = t("scanUnsupported");
    return;
  }
  try {
    scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    video.srcObject = scanStream;
    video.classList.remove("hidden");
    await video.play();
    btn.textContent = "⏹ " + t("stopScan");
    const detector = new BarcodeDetector({ formats: ["upc_a", "upc_e", "ean_13", "ean_8", "code_128", "code_39"] });
    scanTimer = setInterval(async () => {
      try {
        const codes = await detector.detect(video);
        if (codes && codes.length && codes[0].rawValue) {
          const val = codes[0].rawValue;
          stopScan();
          document.getElementById("code-input").value = val;
          runILCheck(val);
        }
      } catch (e) { /* keep trying */ }
    }, 350);
  } catch (e) {
    stopScan();
    note.textContent = t("cameraProblem");
  }
}

async function runILCheck(raw) {
  const err = document.getElementById("check-error");
  const out = document.getElementById("check-result");
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) { err.textContent = t("codeError"); return; }
  err.textContent = "";
  out.innerHTML = `<p class="big">${esc(t("looking"))}</p>`;
  let pack;
  try { pack = await loadApl(); }
  catch (e) { out.innerHTML = `<p class="big error-text">${esc(t("loadError"))}</p>`; return; }
  const hit = lookupIL(pack, digits);
  const isPlu = digits.length >= 4 && digits.length <= 5;
  if (hit) {
    out.innerHTML = `
      <div class="verdict verdict-yes">
        <span class="vicon" aria-hidden="true">✅</span>
        <span class="vtitle">${esc(t("yesTitle"))}</span>
        <p class="big" style="margin:4px 0"><strong>${esc(hit.description)}</strong></p>
        ${isStoreBrand(hit.description) ? `<p style="margin:4px 0">⭐ ${esc(t("storeBrandTag", { store: currentStore().name }))}</p>` : ""}
        <p style="margin:4px 0">${esc(lang === "es" ? hit.categoryEs : hit.category)} • ${esc(lang === "es" ? hit.subcategoryEs : hit.subcategory)}</p>
        ${hit.sizeRule ? `<p class="size-rule" style="margin:4px 0">📏 ${esc(t("sizeRule"))} ${esc(hit.sizeRule)}</p>` : ""}
        <p class="small" style="margin:4px 0">${esc(t("yesBasis", { state: pack.state, date: pack.sourceDate }))} ${esc(t("registerFinal"))}</p>
      </div>
      ${CART_ENABLED ? `<button type="button" class="btn btn-primary" id="add-hit">🧺 ${esc(t("addToCart"))}</button>` : ""}`;
    const addHit = document.getElementById("add-hit");
    if (addHit) addHit.addEventListener("click", (e) => {
      addToCart({ name: hit.description, detail: hit.category + " • " + hit.subcategory, verdict: "yes" });
      e.target.textContent = t("added");
    });
  } else {
    out.innerHTML = `
      <div class="verdict verdict-no">
        <span class="vicon" aria-hidden="true">❌</span>
        <span class="vtitle">${esc(t("noTitle", { state: pack.state }))}</span>
        <p style="margin:4px 0">${esc(t("noSub", { state: pack.state, date: pack.sourceDate }))}</p>
        ${isPlu ? `<p style="margin:4px 0">${esc(t("pluNote"))}</p>` : ""}
        <p class="small" style="margin:4px 0">${esc(t("registerFinal"))}</p>
      </div>
      ${CART_ENABLED ? `<button type="button" class="btn" id="add-miss">🧺 ${esc(t("addToCart"))}</button>` : ""}
      <a class="btn btn-primary" href="#/browse">🛒 ${esc(t("noBrowse"))}</a>`;
    const addMiss = document.getElementById("add-miss");
    if (addMiss) addMiss.addEventListener("click", (e) => {
      addToCart({ name: "Barcode " + digits, detail: t("noTitle", { state: pack.state }), verdict: "no" });
      e.target.textContent = t("added");
    });
  }
}

/* Tier 2 (IN/WI): no barcode list exists — pick the kind of food instead. */
async function renderCheckTypes(fromCheck) {
  const st = STATES[stateCode];
  view.innerHTML = `<h1>${esc(t("checkTitle"))} — ${esc(st.name)}</h1><p class="big">${esc(t("looking"))}</p>`;
  let pack;
  try { pack = await loadBrowse(stateCode); }
  catch (e) { view.innerHTML = `<h1>${esc(t("checkTitle"))}</h1><p class="big error-text">${esc(t("loadError"))}</p>`; return; }
  const rows = [];
  pack.groups.forEach((g, gi) => {
    g.items.forEach((it, ii) => {
      rows.push(`<button type="button" class="row-btn" data-item="${gi}/${ii}">
        <span class="icon" aria-hidden="true">${groupIcon(g.name)}</span>
        <span>${esc(iname(it))}<span class="sub" style="display:block;font-size:.95rem;font-weight:700;color:var(--sub-ink)">${esc(gname(g))}</span></span>
        <span class="chev" aria-hidden="true">›</span></button>`);
    });
  });
  view.innerHTML = `
    <h1>${esc(t("tier2Title", { state: st.name }))}</h1>
    <p class="big">${esc(t("tier2Sub", { state: st.name }))}</p>
    ${rows.join("")}
    <a class="btn btn-small" href="#/browse">🛒 ${esc(t("browseFoods"))}</a>`;
  view.querySelectorAll("[data-item]").forEach((b) =>
    b.addEventListener("click", () => {
      const [gi, ii] = b.getAttribute("data-item").split("/");
      location.hash = `#/item/${gi}/${ii}/check`;
    }));
  focusTitle();
}

/* ------------------------------------------------------------- search */
let pendingCode = null;   // set when a search result sends the user to Check

function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return max + 1;
    prev = cur;
  }
  return prev[b.length];
}

function renderSearch() {
  const st = STATES[stateCode];
  view.innerHTML = `
    <h1>${esc(t("searchFoods"))} — ${esc(st.name)}</h1>
    <form id="search-form" novalidate>
      <label class="fld"><span>${esc(t("searchFoods"))}</span>
        <input type="text" id="search-input" autocomplete="off" placeholder="${esc(t("searchPlaceholder"))}"></label>
      <button type="submit" class="btn btn-primary">🔍 ${esc(t("searchGo"))}</button>
    </form>
    <div id="search-results" aria-live="polite"></div>`;
  document.getElementById("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runSearch(document.getElementById("search-input").value.trim());
  });
  focusTitle();
  const input = document.getElementById("search-input");
  if (input) input.focus();
}

function resultRow(r) {
  const cat = lang === "es" && r.catEs ? r.catEs : r.cat;
  const parts = cat.split("||");
  const label = parts[1] ? parts[0] + " • " + parts[1] : parts[0];
  return `<button type="button" class="result-row" data-code="${esc(r.code)}">
    <span class="state-name">${esc(r.desc)}</span>
    <span class="small muted">${esc(label)}${isStoreBrand(r.desc) ? ` · ⭐ ${esc(t("storeBrandTag", { store: currentStore().name }))}` : ""}</span>
  </button>`;
}

/* Concept map: things families search for that WIC does not cover, mapped
   to the covered foods in the same family (Bill, 2026-12-12 — e.g. a
   Pedialyte search should surface nutrient drinks and juice). */
const CONCEPTS = [
  { terms: ["pedialyte", "pedialite", "electrolyte", "gatorade", "powerade", "sports drink", "rehydrat"],
    aplCatTerms: ["nutritional", "medical", "juice"], browseTerms: ["juice"] },
  { terms: ["soda", "coke", "cola", "pepsi", "sprite", "soft drink"],
    aplCatTerms: ["juice"], browseTerms: ["juice"] },
  { terms: ["ensure", "supplement", "nutrient drink", "nutritional drink", "protein shake", "protein drink"],
    aplCatTerms: ["nutritional", "medical"], browseTerms: [] },
];

/* Store brands (Bill, 2026-12-12): each chain's own brands, matched against
   the brand chips in the food lists and the product names in the barcode
   lists, so a shopper can filter to what their store actually carries. */
const STORES = [
  { id: "walmart", name: "Walmart", brands: ["Great Value", "Marketside", "Equate"] },
  { id: "kroger", name: "Kroger, Mariano's, Pick 'n Save, Dillons, Baker's", brands: ["Kroger", "Simple Truth", "Private Selection"] },
  { id: "schnucks", name: "Schnucks", brands: ["Schnucks"] },
  { id: "meijer", name: "Meijer", brands: ["Meijer", "True Goodness"] },
  { id: "hyvee", name: "Hy-Vee", brands: ["Hy-Vee", "That's Smart"] },
  { id: "target", name: "Target", brands: ["Market Pantry", "Good & Gather", "Favorite Day"] },
  { id: "aldi", name: "Aldi", brands: ["Millville", "Friendly Farms", "Happy Farms", "Simply Nature", "Baker's Corner"] },
  { id: "dollargeneral", name: "Dollar General", brands: ["Clover Valley"] },
  { id: "independent", name: "IGA & local stores", brands: ["IGA", "Food Club", "Essential Everyday", "Our Family", "Best Choice", "Always Save"] },
  { id: "cub", name: "Cub Foods", brands: ["Cub", "Essential Everyday", "Wild Harvest"] },
  { id: "coborns", name: "Coborn's & Cash Wise", brands: ["Coborn's", "Cash Wise"] },
  { id: "gianteagle", name: "Giant Eagle", brands: ["Giant Eagle", "Nature's Basket"] },
  { id: "foodlion", name: "Food Lion", brands: ["Food Lion", "Nature's Promise", "Taste of Inspirations"] },
  { id: "giantfood", name: "Giant Food", brands: ["Giant", "Nature's Promise"] },
  { id: "foodcity", name: "Food City", brands: ["Food City"] },
  { id: "harps", name: "Harps", brands: ["Harps", "Best Choice", "Always Save"] },
];
let storeId = prefs.store || "";
function currentStore() { return STORES.find((s) => s.id === storeId) || null; }
function isStoreBrand(text) {
  const s = currentStore();
  if (!s || !text) return false;
  const tl = String(text).toLowerCase();
  return s.brands.some((b) => {
    const bl = b.toLowerCase();
    return tl.startsWith(bl) || tl.slice(0, 30).includes(bl);
  });
}

function matchConcept(ql) {
  return CONCEPTS.find((c) => c.terms.some((term) =>
    ql === term || (term.length >= 4 && ql.includes(term)) || (ql.length >= 4 && term.includes(ql))));
}

async function runSearch(q) {
  const box = document.getElementById("search-results");
  if (!box) return;
  if (!q) { box.innerHTML = ""; return; }
  const st = STATES[stateCode];
  const ql = q.toLowerCase();
  const concept = matchConcept(ql);
  const shownItems = new Set();
  let html = "";
  let notFound = false;
  let relatedShown = false;
  if (st.tier === 1) {
    let pack = null;
    try { pack = await loadApl(); } catch (e) { /* barcode section skipped */ }
    if (pack) {
      const entries = Object.entries(pack.codes);
      const exact = [];
      for (const [code, v] of entries) {
        if (v[0].toLowerCase().includes(ql)) {
          exact.push({ code, desc: v[0], cat: pack.cats[v[1]], catEs: pack.catsEs ? pack.catsEs[v[1]] : null });
        }
      }
      if (exact.length) {
        html += `<h2>${esc(t("barcodeMatches", { state: st.name }))}</h2><div class="state-list">`;
        html += exact.slice(0, 25).map(resultRow).join("");
        html += `</div>`;
        if (exact.length > 25) html += `<p class="small muted">${esc(t("moreResults", { n: exact.length - 25 }))}</p>`;
      } else {
        notFound = true;
        html += `<p class="big">🚫 ${esc(t("notInList", { q, state: st.name }))}</p>`;
        const maxD = ql.length >= 7 ? 2 : 1;
        const similar = [];
        for (const [code, v] of entries) {
          const words = v[0].toLowerCase().split(/[^a-z0-9]+/);
          const isSimilar = (w) => {
            if (w.length < 4) return false;
            let p = 0;
            while (p < w.length && p < ql.length && w[p] === ql[p]) p++;
            return p >= 5 || lev(w, ql, maxD) <= maxD;
          };
          if (words.some(isSimilar)) {
            similar.push({ code, desc: v[0], cat: pack.cats[v[1]], catEs: pack.catsEs ? pack.catsEs[v[1]] : null });
          }
          if (similar.length >= 40) break;
        }
        const shownCodes = new Set(similar.map((s) => s.code));
        if (similar.length) {
          html += `<h2>${esc(t("similarNames"))}</h2><div class="state-list">`;
          html += similar.slice(0, 10).map(resultRow).join("");
          html += `</div>`;
        }
        if (concept) {
          const related = [];
          for (const term of concept.aplCatTerms) {
            let perTerm = 0;
            for (const [code, v] of entries) {
              if (perTerm >= 4) break;
              if (shownCodes.has(code)) continue;
              if (pack.cats[v[1]].toLowerCase().includes(term)) {
                related.push({ code, desc: v[0], cat: pack.cats[v[1]], catEs: pack.catsEs ? pack.catsEs[v[1]] : null });
                shownCodes.add(code);
                perTerm++;
              }
            }
          }
          if (related.length) {
            relatedShown = true;
            html += `<h2>${esc(t("relatedCovered"))}</h2><div class="state-list">`;
            html += related.slice(0, 8).map(resultRow).join("");
            html += `</div>`;
          }
        }
      }
    }
  }
  let pack2 = null;
  try { pack2 = await loadBrowse(stateCode); } catch (e) { /* food-list section skipped */ }
  if (pack2) {
    if (concept && concept.browseTerms.length && (notFound || st.tier !== 1)) {
      const rel = [];
      pack2.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
        if (concept.browseTerms.some((term) => it.name.toLowerCase().includes(term))) {
          rel.push({ gi, ii, it, g });
          shownItems.add(gi + ":" + ii);
        }
      }));
      if (rel.length) {
        if (!relatedShown) html += `<h2>${esc(t("relatedCovered"))}</h2>`;
        html += `<div class="state-list">`;
        html += rel.slice(0, 6).map((h) => `
          <a class="result-row" href="#/item/${h.gi}/${h.ii}/search">
            <span class="state-name">${esc(iname(h.it))}</span>
            <span class="small muted">${esc(gname(h.g))}</span>
          </a>`).join("");
        html += `</div>`;
      }
    }
    const hits = [];
    pack2.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
      if (shownItems.has(gi + ":" + ii)) return;
      let score = 0;
      const name = (it.name + " " + (it.nameEs || "")).toLowerCase();
      if (name.includes(ql)) score = 3;
      else if ((it.brands || []).some((b) => b.toLowerCase().includes(ql))) score = 2;
      else if ((it.plainGuidance + " " + (it.allowed || []).join(" ")).toLowerCase().includes(ql)) score = 1;
      if (score) hits.push({ gi, ii, it, g, score });
    }));
    hits.sort((a, b) => b.score - a.score);
    if (hits.length) {
      html += `<h2>${esc(t("foodListMatches"))}</h2><div class="state-list">`;
      html += hits.slice(0, 15).map((h) => `
        <a class="result-row" href="#/item/${h.gi}/${h.ii}/search">
          <span class="state-name">${esc(iname(h.it))}</span>
          <span class="small muted">${esc(gname(h.g))}</span>
        </a>`).join("");
      html += `</div>`;
    }
  }
  if (!html) html = `<p class="big">${esc(t("noSearchResults", { q, state: st.name }))}</p>`;
  box.innerHTML = html;
  box.querySelectorAll("[data-code]").forEach((r) =>
    r.addEventListener("click", () => goCheckWithCode(r.getAttribute("data-code"))));
}

function goCheckWithCode(code) {
  pendingCode = code;
  if ((location.hash || "") === "#/check") route();
  else location.hash = "#/check";
}

/* ------------------------------------------------- buying helpers (v0.1.25)
   Three small calculators, one family: "Buying Helpers". Fresh design —
   no account, nothing stored; the math happens on the phone.
   Availability is data-driven, per state:
   - produce: every state — the shopper types the fruit & veggie dollars
     from their own WIC list, so no state number is needed.
   - cereal: ONLY where the state's own food list states a total number of
     ounces (KY, OH, VA — each states 36 oz). Everywhere else the list
     defers to the family's own benefit balance, so the helper hides.
   - grains: every state — the shopper types the ounce number printed on
     their own WIC list (the same pattern as the produce dollars). No
     state's list states a grains total, so we never print one. */
const CEREAL_TOTALS = { KY: 36, OH: 36, VA: 36 };
const HELPER_META = {
  produce: { icon: "🍎", titleKey: "produceHelper", subKey: "produceHelperSub" },
  cereal: { icon: "🥣", titleKey: "cerealHelper", subKey: "cerealHelperSub" },
  grains: { icon: "🍞", titleKey: "grainsHelper", subKey: "grainsHelperSub" },
};
function helperAvailable(kind) {
  if (kind === "produce" || kind === "grains") return true;
  if (kind === "cereal") return CEREAL_TOTALS[stateCode] != null;
  return false;
}
function availableHelpers() {
  return ["produce", "cereal", "grains"].filter(helperAvailable);
}
/* Which helper belongs with a browse item, by the item's own name. */
function itemHelperKind(it) {
  const n = String(it.name || "").toLowerCase();
  if (n.includes("infant") || n.includes("baby")) return null;
  if (n.includes("cereal")) return "cereal";
  if ((n.includes("fruit") || n.includes("vegetable")) && !n.includes("juice")) return "produce";
  if (["bread", "pasta", "tortilla", "rice", "oat", "grain", "bulgur", "quinoa",
       "masa", "cornmeal", "barley", "pita", "bagel", "buns", "rolls", "muffin", "flour"]
      .some((k) => n.includes(k))) return "grains";
  return null;
}
function fmtMoney(v) {
  return "$" + v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtOz(v) {
  return String(Math.round(v * 10) / 10);
}
function numVal(id) {
  const el = document.getElementById(id);
  const v = el ? parseFloat(String(el.value).replace(/[^0-9.]/g, "")) : NaN;
  return isNaN(v) ? null : v;
}

/* --- produce widget (shared by the full screen and the item-page embed) */
function produceWidgetHtml(p) {
  return `
  <div class="helper-widget" data-helper="produce">
    <label class="flabel" for="${p}-money">${esc(t("produceMoneyQ"))}</label>
    <input class="code" id="${p}-money" inputmode="decimal" autocomplete="off" placeholder="${esc(t("moneyPh"))}">
    <label class="flabel" for="${p}-price">${esc(t("producePriceQ"))}</label>
    <input class="code" id="${p}-price" inputmode="decimal" autocomplete="off" placeholder="${esc(t("pricePh"))}">
    <div class="seg" role="group" aria-label="${esc(t("producePriceQ"))}">
      <button type="button" class="seg-btn" id="${p}-per-lb" aria-pressed="true">${esc(t("perPound"))}</button>
      <button type="button" class="seg-btn" id="${p}-per-each" aria-pressed="false">${esc(t("perEach"))}</button>
    </div>
    <div class="helper-out" id="${p}-out" aria-live="polite"><p class="big">${esc(t("typeBoth"))}</p></div>
  </div>`;
}
function wireProduce(p) {
  let perLb = true;
  const out = document.getElementById(p + "-out");
  const lbBtn = document.getElementById(p + "-per-lb");
  const eachBtn = document.getElementById(p + "-per-each");
  function calc() {
    const money = numVal(p + "-money");
    const price = numVal(p + "-price");
    if (money == null || price == null || price <= 0 || money < 0) {
      out.innerHTML = `<p class="big">${esc(t("typeBoth"))}</p>`;
      return;
    }
    if (perLb) {
      const lbs = money / price;
      out.innerHTML = `<p class="helper-big">${esc(t("youCanBuyLb", { n: fmtOz(lbs) }))}</p>
        <p class="small muted">${esc(t("costLineLb", { a: fmtMoney(price), b: fmtMoney(price * 2), c: fmtMoney(price * 3) }))}</p>`;
    } else {
      const count = Math.floor(money / price);
      out.innerHTML = `<p class="helper-big">${esc(t("youCanBuyEach", { n: count }))}</p>
        <p class="small muted">${esc(t("costLineEach", { a: fmtMoney(price), b: fmtMoney(price * 2), c: fmtMoney(price * 3) }))}</p>`;
    }
  }
  ["money", "price"].forEach((k) =>
    document.getElementById(p + "-" + k).addEventListener("input", calc));
  lbBtn.addEventListener("click", () => {
    perLb = true;
    lbBtn.setAttribute("aria-pressed", "true");
    eachBtn.setAttribute("aria-pressed", "false");
    calc();
  });
  eachBtn.addEventListener("click", () => {
    perLb = false;
    eachBtn.setAttribute("aria-pressed", "true");
    lbBtn.setAttribute("aria-pressed", "false");
    calc();
  });
}

/* --- ounces widget (cereal with a state total, or grains with the
       shopper's own total typed from their WIC list) */
function ounceWidgetHtml(p, kind) {
  const isCereal = kind === "cereal";
  return `
  <div class="helper-widget" data-helper="${kind}">
    ${isCereal
      ? `<p class="big">${esc(t("cerealRuleLine", { state: STATES[stateCode].name, n: CEREAL_TOTALS[stateCode] }))}</p>`
      : `<p>${esc(t("grainsIntro"))}</p>
         <label class="flabel" for="${p}-target">${esc(t("grainsTargetQ"))}</label>
         <input class="code" id="${p}-target" inputmode="decimal" autocomplete="off" placeholder="${esc(t("targetPh"))}">`}
    <label class="flabel">${esc(t(isCereal ? "boxSizeQ" : "packageSizeQ"))}</label>
    <div id="${p}-boxes">
      <input class="code oz-in" inputmode="decimal" autocomplete="off" placeholder="${esc(t("ozPh"))}" aria-label="${esc(t(isCereal ? "boxSizeQ" : "packageSizeQ"))}">
    </div>
    <button type="button" class="btn btn-small" id="${p}-add">${esc(t(isCereal ? "addBox" : "addPkg"))}</button>
    <div class="helper-out" id="${p}-out" aria-live="polite"></div>
  </div>`;
}
function wireOunces(p, kind) {
  const out = document.getElementById(p + "-out");
  const boxes = document.getElementById(p + "-boxes");
  const sizeLabel = t(kind === "cereal" ? "boxSizeQ" : "packageSizeQ");
  function total() {
    let sum = 0;
    boxes.querySelectorAll(".oz-in").forEach((el) => {
      const v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
      if (!isNaN(v)) sum += v;
    });
    return sum;
  }
  function calc() {
    const sum = total();
    const target = kind === "cereal" ? CEREAL_TOTALS[stateCode] : numVal(p + "-target");
    if (target == null) {
      out.innerHTML = `<p class="big">${esc(t("totalSoFar", { n: fmtOz(sum) }))}</p>
        <p class="small muted">${esc(t("typeTarget"))}</p>`;
      return;
    }
    let line;
    if (sum > target) line = `<p class="helper-big over">${esc(t("ozOver", { n: fmtOz(sum - target), total: fmtOz(target) }))}</p>`;
    else if (sum === target && sum > 0) line = `<p class="helper-big">${esc(t("ozExact", { total: fmtOz(target) }))}</p>`;
    else line = `<p class="helper-big">${esc(t("ozLeft", { n: fmtOz(target - sum) }))}</p>`;
    out.innerHTML = `<p class="big" style="margin-bottom:2px">${esc(t("totalSoFar", { n: fmtOz(sum) }))}</p>` + line;
  }
  boxes.addEventListener("input", calc);
  const targetEl = document.getElementById(p + "-target");
  if (targetEl) targetEl.addEventListener("input", calc);
  document.getElementById(p + "-add").addEventListener("click", () => {
    const inp = document.createElement("input");
    inp.className = "code oz-in";
    inp.setAttribute("inputmode", "decimal");
    inp.setAttribute("autocomplete", "off");
    inp.setAttribute("placeholder", t("ozPh"));
    inp.setAttribute("aria-label", sizeLabel);
    boxes.appendChild(inp);
    inp.focus();
    calc();
  });
  calc();
}
function helperWidgetHtml(kind, p) {
  return kind === "produce" ? produceWidgetHtml(p) : ounceWidgetHtml(p, kind);
}
function wireHelperWidget(kind, p) {
  if (kind === "produce") wireProduce(p);
  else wireOunces(p, kind);
}

/* --- helpers index + single-helper screens */
function renderHelpers() {
  const st = STATES[stateCode];
  view.innerHTML = `
    <a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>${CALC_GLYPH} ${esc(t("helpersTitle"))} — ${esc(st.name)}</h1>
    <p class="big">${esc(t("helpersSub"))}</p>
    ${availableHelpers().map((kind) => `
      <a class="btn" href="#/helper/${kind}"><span class="icon" aria-hidden="true">${HELPER_META[kind].icon}</span><span>${esc(t(HELPER_META[kind].titleKey))}<span class="sub">${esc(t(HELPER_META[kind].subKey))}</span></span></a>`).join("")}`;
  focusTitle();
}
function renderHelper(kind) {
  if (!HELPER_META[kind] || !helperAvailable(kind)) return renderHome();
  const st = STATES[stateCode];
  view.innerHTML = `
    <a class="link-btn" href="#/helpers">${esc(t("back"))} ${esc(t("helpersTitle"))}</a>
    <h1>${HELPER_META[kind].icon} ${esc(t(HELPER_META[kind].titleKey))} — ${esc(st.name)}</h1>
    ${helperWidgetHtml(kind, "hw")}
    <p class="small muted">${esc(t("registerFinal"))}</p>`;
  wireHelperWidget(kind, "hw");
  focusTitle();
}

/* ------------------------------------------------- eligibility pre-screener
   "See if you may qualify" — a few big-button questions for people not yet
   on WIC. Income limits: USDA FNS WIC Income Eligibility Guidelines
   2026-2027, 185% of the federal poverty guidelines for the 48 contiguous
   states (Federal Register 91 FR 23050; WIC Policy Memorandum #2026-5),
   effective July 1, 2026 – June 30, 2027. Every state in the app was
   verified at 185% from an official state source on 2026-12-13 — a state
   that cannot be verified does not get the screener (WIC_SCREEN_STATES). */
const WIC_LIMITS_MONTHLY = { 1: 2461, 2: 3337, 3: 4212, 4: 5088, 5: 5964, 6: 6839, 7: 7715, 8: 8591 };
const WIC_LIMIT_EXTRA = 876; // per person past 8
const WIC_CLINICS = {
  IL: "https://www.dhs.state.il.us/page.aspx?item=147345",
  MI: "https://wiccp.state.mi.us/clientPortal/webforms/PublicPages/WICClinics.aspx",
  MN: "https://www.health.mn.gov/people/wic/eligibility/index.html",
  IN: "https://www.in.gov/health/wic/eligibility-requirements/",
  IA: "https://hhs.iowa.gov/assistance-programs/food-assistance/wic-Iowa",
  WI: "https://www.dhs.wisconsin.gov/wic/agencies.htm",
  KY: "https://chfs.ky.gov/agencies/dph/dmch/nsb/Pages/wic.aspx",
  MO: "https://health.mo.gov/living/wic/clinic-locator",
  KS: "https://www.kdhe.ks.gov/wic/apply",
  NE: "https://dhhs.ne.gov/Pages/WIC.aspx",
  SD: "https://www.sd.gov/wic",
  AR: "https://healthy.arkansas.gov/programs-services/community-family-child-health/wic-women-infants-children/",
  TN: "https://www.tn.gov/health/wic.html",
  OH: "https://odh.ohio.gov/know-our-programs/women-infants-children/resources/ohio-wic-program-eligibility",
  VA: "http://www.vahealth.org/wic/",
  WV: "https://dhhr.wv.gov/WIC/apply/Pages/Do%20I%20Qualify%20For%20WIC.aspx"
};
const WIC_SCREEN_STATES = Object.keys(WIC_CLINICS);
let scr = null;
function scrReset() {
  scr = { step: 1, cats: { a: false, b: false, c: false, d: false }, adjunct: null, size: null, sizePlus: false };
}
function wicLimit(size) {
  if (size <= 8) return WIC_LIMITS_MONTHLY[size];
  return WIC_LIMITS_MONTHLY[8] + (size - 8) * WIC_LIMIT_EXTRA;
}
function renderScreen() {
  if (!WIC_SCREEN_STATES.includes(stateCode)) return renderHome();
  if (!scr) scrReset();
  const st = STATES[stateCode];
  const head = `<a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>${esc(t("screenTitle"))} — ${esc(st.name)}</h1>`;
  if (scr.step === 1) {
    const any = scr.cats.a || scr.cats.b || scr.cats.c || scr.cats.d;
    view.innerHTML = head + `
      <p class="big">${esc(t("screenIntro"))}</p>
      <h2>${esc(t("sq1"))}</h2>
      ${["a", "b", "c", "d"].map((k) => `
        <button type="button" class="row-btn opt-row" data-cat="${k}" aria-pressed="${scr.cats[k] ? "true" : "false"}">
          <span>${esc(t("sq1" + k))}</span><span class="chev" aria-hidden="true">${scr.cats[k] ? "✓" : ""}</span>
        </button>`).join("")}
      <button type="button" class="row-btn opt-row" id="sq1-none"><span>${esc(t("sq1e"))}</span></button>
      <button type="button" class="btn btn-primary" id="sq1-next" ${any ? "" : "disabled"}>${esc(t("nextBtn"))}</button>`;
    view.querySelectorAll("[data-cat]").forEach((b) =>
      b.addEventListener("click", () => {
        const k = b.getAttribute("data-cat");
        scr.cats[k] = !scr.cats[k];
        renderScreen();
      }));
    document.getElementById("sq1-none").addEventListener("click", () => {
      scr.verdict = "not"; scr.why = "cat"; scr.step = 9; renderScreen();
    });
    document.getElementById("sq1-next").addEventListener("click", () => { scr.step = 2; renderScreen(); });
  } else if (scr.step === 2) {
    view.innerHTML = head + `
      <h2>${esc(t("sq2"))}</h2>
      <p class="small muted">${esc(t("pickOne"))}</p>
      <button type="button" class="btn btn-primary" id="sq2-yes">${esc(t("yesWord"))}</button>
      <button type="button" class="btn" id="sq2-no">${esc(t("noWord"))}</button>
      <button type="button" class="link-btn" id="sq-back">${esc(t("back"))}</button>`;
    document.getElementById("sq2-yes").addEventListener("click", () => {
      scr.adjunct = true; scr.verdict = "probably"; scr.why = "adjunct"; scr.step = 9; renderScreen();
    });
    document.getElementById("sq2-no").addEventListener("click", () => { scr.adjunct = false; scr.step = 3; renderScreen(); });
    document.getElementById("sq-back").addEventListener("click", () => { scr.step = 1; renderScreen(); });
  } else if (scr.step === 3) {
    view.innerHTML = head + `
      <h2>${esc(t("sq3"))}</h2>
      <p>${esc(t("sq3note"))}</p>
      ${scr.sizePlus ? `
        <div class="seg">
          <button type="button" class="seg-btn" id="sz-minus" aria-label="−">−</button>
          <span class="sz-num" id="sz-num">${scr.size || 9}</span>
          <button type="button" class="seg-btn" id="sz-plus" aria-label="+">+</button>
        </div>
        <button type="button" class="btn btn-primary" id="sz-next">${esc(t("nextBtn"))}</button>`
      : `
        <div class="sz-grid">
          ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button type="button" class="btn sz-btn" data-size="${n}">${n}</button>`).join("")}
        </div>
        <button type="button" class="btn" id="sz-more">${esc(t("moreThan8"))}</button>`}
      <button type="button" class="link-btn" id="sq-back">${esc(t("back"))}</button>`;
    view.querySelectorAll("[data-size]").forEach((b) =>
      b.addEventListener("click", () => { scr.size = +b.getAttribute("data-size"); scr.step = 4; renderScreen(); }));
    const more = document.getElementById("sz-more");
    if (more) more.addEventListener("click", () => { scr.sizePlus = true; scr.size = 9; renderScreen(); });
    const minus = document.getElementById("sz-minus");
    if (minus) minus.addEventListener("click", () => { scr.size = Math.max(8, (scr.size || 9) - 1); renderScreen(); });
    const plus = document.getElementById("sz-plus");
    if (plus) plus.addEventListener("click", () => { scr.size = Math.min(20, (scr.size || 9) + 1); renderScreen(); });
    const szNext = document.getElementById("sz-next");
    if (szNext) szNext.addEventListener("click", () => { scr.step = 4; renderScreen(); });
    document.getElementById("sq-back").addEventListener("click", () => { scr.step = 2; renderScreen(); });
  } else if (scr.step === 4) {
    const L = wicLimit(scr.size || 1);
    const hi = L + Math.round((L * 0.15) / 10) * 10;
    view.innerHTML = head + `
      <h2>${esc(t("sq4"))}</h2>
      <p class="small muted">${esc(t("pickOne"))}</p>
      <button type="button" class="btn btn-primary" data-band="a">${esc(t("bandUpTo", { amt: fmtMoney(L).replace(".00", "") }))}</button>
      <button type="button" class="btn" data-band="b">${esc(t("bandMid", { lo: fmtMoney(L).replace(".00", ""), hi: fmtMoney(hi).replace(".00", "") }))}</button>
      <button type="button" class="btn" data-band="c">${esc(t("bandOver", { amt: fmtMoney(hi).replace(".00", "") }))}</button>
      <button type="button" class="link-btn" id="sq-back">${esc(t("back"))}</button>`;
    view.querySelectorAll("[data-band]").forEach((b) =>
      b.addEventListener("click", () => {
        const band = b.getAttribute("data-band");
        scr.verdict = band === "a" ? "probably" : band === "b" ? "maybe" : "not";
        scr.why = "income";
        scr.step = 9;
        renderScreen();
      }));
    document.getElementById("sq-back").addEventListener("click", () => { scr.step = 3; renderScreen(); });
  } else {
    const v = scr.verdict || "maybe";
    const title = v === "probably" ? t("verdictProbably") : v === "maybe" ? t("verdictMaybe") : t("verdictProbablyNot");
    const cls = v === "probably" ? "verdict-yes" : v === "maybe" ? "verdict-check" : "verdict-no";
    const icon = v === "probably" ? "✅" : v === "maybe" ? "⚠️" : "❌";
    view.innerHTML = head + `
      <div class="verdict ${cls}">
        <span class="vicon" aria-hidden="true">${icon}</span>
        <span class="vtitle">${esc(title)}</span>
        ${scr.why === "adjunct" ? `<p style="margin:4px 0">${esc(t("screenWhyAdjunct"))}</p>` : ""}
        ${scr.why === "cat" ? `<p style="margin:4px 0">${esc(t("screenWhyCat"))}</p>` : ""}
        <p style="margin:4px 0">${esc(t("screenWhyRisk"))}</p>
        <p class="big" style="margin:8px 0 4px"><strong>${esc(t("screenFinal"))}</strong></p>
      </div>
      <a class="btn btn-primary" href="${esc(WIC_CLINICS[stateCode])}" target="_blank" rel="noopener"><span class="icon" aria-hidden="true">🏥</span><span>${esc(t("findClinic"))} — ${esc(st.name)}</span></a>
      <button type="button" class="btn" id="sq-restart">${esc(t("startOver"))}</button>`;
    document.getElementById("sq-restart").addEventListener("click", () => { scrReset(); renderScreen(); });
  }
  focusTitle();
}

/* ------------------------------------------------------------- browse */
async function renderBrowse() {
  const st = STATES[stateCode];
  view.innerHTML = `<h1>${esc(t("browseTitle"))} — ${esc(st.name)}</h1><p class="big">${esc(t("looking"))}</p>`;
  let pack;
  try { pack = await loadBrowse(stateCode); }
  catch (e) { view.innerHTML = `<h1>${esc(t("browseTitle"))}</h1><p class="big error-text">${esc(t("loadError"))}</p>`; return; }
  view.innerHTML = `
    <h1>${esc(t("browseTitle"))} — ${esc(st.name)}</h1>
    ${pack.groups.map((g, gi) => `
      <button type="button" class="row-btn" data-group="${gi}">
        <span class="icon" aria-hidden="true">${groupIcon(g.name)}</span>
        <span>${esc(gname(g))}</span><span class="chev" aria-hidden="true">›</span>
      </button>`).join("")}
    <p class="small muted">${esc(t("sourceLine"))} ${esc(pack.sourceNote)}</p>
    ${twoListsHtml(pack)}`;
  view.querySelectorAll("[data-group]").forEach((b) =>
    b.addEventListener("click", () => {
      const gi2 = +b.getAttribute("data-group");
      const grp = pack.groups[gi2];
      /* A category with only one subcategory skips the list and goes
         straight to that subcategory's details (Bill, 2026-12-12). */
      location.hash = (grp && grp.items.length === 1)
        ? `#/item/${gi2}/0/browse` : "#/browse/" + gi2;
    }));
  focusTitle();
}

async function renderGroupItems(gi) {
  const st = STATES[stateCode];
  let pack;
  try { pack = await loadBrowse(stateCode); }
  catch (e) { view.innerHTML = `<p class="big error-text">${esc(t("loadError"))}</p>`; return; }
  const g = pack.groups[gi];
  if (!g) return renderBrowse();
  if (g.items.length === 1) { location.replace(`#/item/${gi}/0/browse`); return; }
  /* In-context helper entries: a category page links into the pre-set
     helper for the foods it holds (Bill, 2026-12-13). */
  const groupKinds = [...new Set(g.items.map(itemHelperKind).filter((k) => k && helperAvailable(k)))];
  view.innerHTML = `
    <a class="link-btn" href="#/browse">${esc(t("back"))}</a>
    <h1>${groupIcon(g.name)} ${esc(gname(g))}</h1>
    ${groupKinds.map((kind) => `
      <a class="slim-row" href="#/helper/${kind}"><span class="icon" aria-hidden="true">${HELPER_META[kind].icon}</span><span>${esc(t(HELPER_META[kind].titleKey))}<span class="sub">${esc(t(HELPER_META[kind].subKey))}</span></span><span class="chev" aria-hidden="true">›</span></a>`).join("")}
    ${g.items.map((it, ii) => `
      <button type="button" class="row-btn" data-item="${ii}">
        <span>${esc(iname(it))}</span><span class="chev" aria-hidden="true">›</span>
      </button>`).join("")}
    <p class="small muted">${esc(t("sourceLine"))} ${esc(pack.sourceNote)}</p>
    ${twoListsHtml(pack)}`;
  view.querySelectorAll("[data-item]").forEach((b) =>
    b.addEventListener("click", () => { location.hash = `#/item/${gi}/${b.getAttribute("data-item")}/browse`; }));
  focusTitle();
}

/* ------------------------------------------------------------- item detail */
async function renderItem(gi, ii, from) {
  let pack;
  try { pack = await loadBrowse(stateCode); }
  catch (e) { view.innerHTML = `<p class="big error-text">${esc(t("loadError"))}</p>`; return; }
  const g = pack.groups[gi];
  const it = g && g.items[ii];
  if (!it) return renderBrowse();
  const guidance = esField(it, "guidanceEs", "plainGuidance");
  const sizes = esField(it, "sizesEs", "sizes");
  const allowed = esList(it, "allowedEs", "allowed");
  const notAllowed = esList(it, "notAllowedEs", "notAllowed");
  const backHref = from === "check" ? "#/check"
    : from === "search" ? "#/search"
    : (g.items.length === 1 ? "#/browse" : `#/browse/${gi}`);
  view.innerHTML = `
    <a class="link-btn" href="${backHref}">${esc(t("back"))}</a>
    <h1>${groupIcon(g.name)} ${esc(iname(it))}</h1>
    <p><span class="badge badge-check">⚠️ ${esc(t("selfCheckBadge"))}</span></p>
    <div class="card">
      <p class="big" style="margin-top:0">${esc(guidance)}</p>
      ${sizes ? `<h2>📏 ${esc(t("sizesTitle"))}</h2><p>${esc(sizes)}</p>` : ""}
      ${allowed.length ? `<h2>✅ ${esc(t("youCanBuyIf"))}</h2>
        <ul class="checklist yes">${allowed.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
      ${it.brands && it.brands.length ? `<h2>🏷️ ${esc(t("brandsTitle"))}</h2>
        ${it.brands.some((b) => isStoreBrand(b)) ? `<p class="small muted">${esc(t("storeBrandNote", { store: currentStore().name }))}</p>` : ""}
        <div class="chips">${[...it.brands].sort((a, b) => (isStoreBrand(b) ? 1 : 0) - (isStoreBrand(a) ? 1 : 0)).map((b) => `<span class="chip${isStoreBrand(b) ? " chip-store" : ""}">${isStoreBrand(b) ? "⭐ " : ""}${esc(b)}</span>`).join("")}</div>` : ""}
      ${notAllowed.length ? `<h2>🚫 ${esc(t("notAllowed"))}</h2>
        <ul class="checklist no">${notAllowed.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
    </div>
    ${(() => { const kind = itemHelperKind(it); return kind && helperAvailable(kind) ? `
    <div class="card helper-card">
      <h2 style="margin-top:0">${HELPER_META[kind].icon} ${esc(t("helperForItem"))}: ${esc(t(HELPER_META[kind].titleKey))}</h2>
      ${helperWidgetHtml(kind, "ih")}
    </div>` : ""; })()}
    ${CART_ENABLED ? `<button type="button" class="btn btn-primary" id="add-item">🧺 ${esc(t("addToCart"))}</button>` : ""}
    <p class="small muted">${esc(t("sourceLine"))} ${esc(pack.sourceNote)}. ${esc(t("registerFinal"))}</p>
    ${twoListsHtml(pack)}`;
  const addItem = document.getElementById("add-item");
  if (addItem) addItem.addEventListener("click", (e) => {
    addToCart({ name: it.name, detail: g.name + " • " + pack.state, verdict: "check" });
    e.target.textContent = t("added");
  });
  const itemKind = itemHelperKind(it);
  if (itemKind && helperAvailable(itemKind) && view.querySelector("[data-helper]")) {
    wireHelperWidget(itemKind, "ih");
  }
  focusTitle();
}

/* ------------------------------------------------------------- cart */
function addToCart(entry) {
  entry.id = Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  cart.push(entry);
  saveCart();
}
function verdictBadge(v) {
  if (v === "yes") return `<span class="badge badge-yes">✅ ${esc(t("verdictYes"))}</span>`;
  if (v === "no") return `<span class="badge badge-no">❌ ${esc(t("verdictNo"))}</span>`;
  return `<span class="badge badge-check">⚠️ ${esc(t("verdictCheck"))}</span>`;
}
function renderCart() {
  const n = cart.length;
  view.innerHTML = `
    <h1>🧺 ${esc(t("cartTitle"))} — ${n} ${esc(n === 1 ? t("item") : t("items"))} ${esc(t("inYourCart"))}</h1>
    ${n === 0 ? `<div class="card"><p class="big" style="margin:0">${esc(t("cartEmpty"))}</p></div>` :
      cart.map((c) => `
      <div class="card cart-row">
        <div class="grow">
          ${verdictBadge(c.verdict)}
          <p style="margin:6px 0 0"><strong>${esc(c.name)}</strong></p>
          ${c.detail ? `<p class="small muted" style="margin:2px 0 0">${esc(c.detail)}</p>` : ""}
        </div>
        <button type="button" class="remove-btn" data-remove="${esc(c.id)}">${esc(t("remove"))}</button>
      </div>`).join("")}
    <div class="card"><p style="margin:0">ℹ️ ${esc(t("cartNote"))}</p></div>
    ${n > 0 ? `<button type="button" class="btn" id="clear-cart">🗑️ ${esc(t("clearCart"))}</button>` : ""}
    ${STATES[stateCode].tier === 1 ? `<a class="btn btn-primary" href="#/check">📷 ${esc(t("checkItem"))}</a>` : ""}`;
  view.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => {
      cart = cart.filter((c) => c.id !== b.getAttribute("data-remove"));
      saveCart(); renderCart();
    }));
  const clearBtn = document.getElementById("clear-cart");
  if (clearBtn) clearBtn.addEventListener("click", () => {
    if (window.confirm(t("clearConfirm"))) { cart = []; saveCart(); renderCart(); }
  });
  focusTitle();
}

/* ------------------------------------------- save to home screen (v0.1.26)
   A slim card low on the home screen invites shoppers to save Covered
   Cart like an app. Android/Chrome get a real install button through
   beforeinstallprompt; iOS Safari (no prompt API) gets three pictured
   steps. The card never appears when the app is already installed, and
   dismissing it once (✕) is remembered in the settings cookie — it never
   nags again. The footer link reopens the same instructions any time. */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  /* If the home card is already on screen with a "Show me how" button,
     upgrade the button to the real install button. */
  const btn = document.getElementById("save-action");
  if (btn && !deferredInstallPromptUsed) btn.textContent = "📲 " + t("saveBtn");
  /* On the instructions view, re-render so the real button appears. */
  if ((location.hash || "") === "#/save" && !prefs.installed) renderSave();
});
let deferredInstallPromptUsed = false;
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  prefs.installed = true;
  savePrefs();
  const slot = document.getElementById("save-slot");
  if (slot) slot.innerHTML = "";
});

function isStandalone() {
  return (typeof window.matchMedia === "function" &&
          window.matchMedia("(display-mode: standalone)").matches) ||
         window.navigator.standalone === true;
}
function isIOSDevice() {
  const ua = navigator.userAgent || "";
  return /iphone|ipad|ipod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function isAndroidDevice() {
  return /android/i.test(navigator.userAgent || "");
}
function saveCardShouldShow() {
  if (isStandalone()) return false;      // already running installed
  if (prefs.installed) return false;     // installed earlier
  if (prefs.saveDismissed) return false; // ✕ tapped once — never nag again
  return true;
}

/* Calculator glyph for Buying Helpers (Bill, 2026-12-14): the 🧮 emoji
   renders as a wooden abacus most users don't recognize; a drawn
   calculator reads instantly on every platform. */
const CALC_GLYPH = `<svg class="calc-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7.5h7"/><circle cx="8.7" cy="12" r="0.6" fill="currentColor"/><circle cx="12" cy="12" r="0.6" fill="currentColor"/><circle cx="15.3" cy="12" r="0.6" fill="currentColor"/><circle cx="8.7" cy="15.5" r="0.6" fill="currentColor"/><circle cx="12" cy="15.5" r="0.6" fill="currentColor"/><circle cx="15.3" cy="15.5" r="0.6" fill="currentColor"/></svg>`;

const SHARE_GLYPH = `<svg class="share-glyph" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 15V4"/><path d="M7.5 8L12 3.5L16.5 8"/><path d="M5 12v7a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19v-7"/></svg>`;

function saveStepsHtml() {
  if (isIOSDevice()) {
    return `<ol class="save-list">
      <li><strong>${SHARE_GLYPH}${esc(t("iosStep1"))}</strong><span class="step-sub">${esc(t("iosStep1Sub"))}</span></li>
      <li><strong>${esc(t("iosStep2"))}</strong><span class="step-sub">${esc(t("iosStep2Sub"))}</span></li>
      <li><strong>${esc(t("iosStep3"))}</strong><span class="step-sub">${esc(t("iosStep3Sub"))}</span></li>
    </ol>`;
  }
  if (isAndroidDevice()) {
    return `<ol class="save-list">
      <li><strong>${esc(t("andStep1"))}</strong><span class="step-sub">${esc(t("andStep1Sub"))}</span></li>
      <li><strong>${esc(t("andStep2"))}</strong><span class="step-sub">${esc(t("andStep2Sub"))}</span></li>
      <li><strong>${esc(t("andStep3"))}</strong><span class="step-sub">${esc(t("iosStep3Sub"))}</span></li>
    </ol>`;
  }
  return `<p class="big">${esc(t("saveDesktopNote"))}</p>`;
}

async function promptInstall() {
  if (!deferredInstallPrompt) return;
  const prompt = deferredInstallPrompt;
  deferredInstallPrompt = null;
  deferredInstallPromptUsed = true;
  prompt.prompt();
  let outcome = "dismissed";
  try { outcome = (await prompt.userChoice).outcome; } catch (e) { /* keep dismissed */ }
  if (outcome === "accepted") {
    prefs.installed = true;
    savePrefs();
    const slot = document.getElementById("save-slot");
    if (slot) slot.innerHTML = "";
    if ((location.hash || "") === "#/save") renderSave();
  } else {
    const btn = document.getElementById("save-action");
    if (btn) btn.textContent = "📲 " + t("saveHowBtn");
    const viewBtn = document.getElementById("save-view-btn");
    if (viewBtn) viewBtn.remove();
  }
}

/* Share the app (Bill, 2026-12-13): the phone's own share sheet where the
   browser offers one (Messages, WhatsApp, mail…), otherwise copy the link
   and say so. The shared address is ALWAYS the production site
   (coveredcart.com), no matter which stage the person sharing is using —
   recipients should land on the real thing, never a dev/test build. */
const SHARE_URL = "https://coveredcart.com/";
async function shareApp() {
  const note = document.getElementById("share-note");
  if (navigator.share) {
    try {
      await navigator.share({ title: "Covered Cart", text: t("shareText"), url: SHARE_URL });
    } catch (e) { /* the user closed the share sheet — nothing to do */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(SHARE_URL);
    if (note) note.textContent = t("shareCopied");
  } catch (e) {
    if (note) note.textContent = SHARE_URL;
  }
}

function saveCardHtml() {
  if (!saveCardShouldShow()) return "";
  return `
  <div class="card save-card" id="save-card">
    <button type="button" class="save-close" id="save-close" aria-label="${esc(t("saveClose"))}">✕</button>
    <h2 class="save-title">📲 ${esc(t("saveTitle"))}</h2>
    <p>${esc(t("saveBenefit"))}</p>
    <button type="button" class="btn btn-primary" id="save-action">📲 ${esc(deferredInstallPrompt ? t("saveBtn") : t("saveHowBtn"))}</button>
    <div class="save-steps" id="save-steps" hidden></div>
  </div>`;
}
function wireSaveCard() {
  const close = document.getElementById("save-close");
  if (close) close.addEventListener("click", () => {
    prefs.saveDismissed = true;
    savePrefs();
    const card = document.getElementById("save-card");
    if (card) card.remove();
  });
  const action = document.getElementById("save-action");
  if (action) action.addEventListener("click", async () => {
    if (deferredInstallPrompt) { await promptInstall(); return; }
    const steps = document.getElementById("save-steps");
    if (!steps) return;
    if (steps.hidden) { steps.innerHTML = saveStepsHtml(); steps.hidden = false; }
    else steps.hidden = true;
  });
}

/* The footer link lands here — the same instructions, any time, even
   after the home card was dismissed. */
function renderSave() {
  const already = isStandalone() || prefs.installed;
  view.innerHTML = `
    <a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>📲 ${esc(t("saveStepsTitle"))}</h1>
    ${already ? `<p class="big">${esc(t("saveAlready"))}</p>` : `
    <p class="big">${esc(t("saveBenefit"))}</p>
    ${deferredInstallPrompt ? `<button type="button" class="btn btn-primary" id="save-view-btn">📲 ${esc(t("saveBtn"))}</button>` : ""}
    <div class="save-steps">${saveStepsHtml()}</div>`}`;
  const b = document.getElementById("save-view-btn");
  if (b) b.addEventListener("click", promptInstall);
  focusTitle();
}

/* Version self-check (Bill, 2026-12-13): the service-worker update path
   alone can lag on iOS when the app is left open, so the app also asks the
   site for its current version — a tiny version.json — on boot and whenever
   it returns to the foreground. If the site's version is NEWER than the
   running app, reload once so the fresh app appears by itself. Reloading
   only toward newer, plus a once-per-version-per-session guard, keeps a
   still-propagating deploy (version.json can flip before app.js does) from
   looping the page. Offline, the check simply fails and nothing happens. */
function versionParts(v) {
  const m = /^v(\d+)\.(\d+)\.(\d+)$/.exec(v || "");
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function versionIsNewer(server, running) {
  const a = versionParts(server), b = versionParts(running);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] > b[i]; }
  return false;
}
let versionCheckBusy = false;
function checkVersion() {
  if (versionCheckBusy) return;
  versionCheckBusy = true;
  fetch("version.json", { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      versionCheckBusy = false;
      if (!data || !versionIsNewer(data.version, APP_VERSION)) return;
      const guardKey = "cc_version_reload_" + data.version;
      try {
        if (sessionStorage.getItem(guardKey)) return;
        sessionStorage.setItem(guardKey, "1");
      } catch (e) { /* private mode: reload anyway, once per check is rare */ }
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration()
          .then((reg) => { if (reg) reg.update().catch(() => {}); })
          .catch(() => {});
      }
      location.reload();
    })
    .catch(() => { versionCheckBusy = false; });
}
window.addEventListener("load", checkVersion);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") checkVersion();
});

/* ------------------------------------------------------------- boot */
if ("serviceWorker" in navigator) {
  /* When an updated service worker takes over, reload once so the new app
     appears by itself — nobody should have to reload by hand to see fixes
     (Bill, 2026-12-12: Spanish names only appeared after a manual reload). */
  let swReloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (swReloaded) return;
    swReloaded = true;
    location.reload();
  });
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").then((reg) => {
      /* Prod the browser to check for a new version every time the app
         comes back to the foreground — iOS otherwise holds an open app's
         cached copy for a long time (Bill, 2026-12-12: a live fix did not
         reach his phone until the app was fully closed). */
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") reg.update().catch(() => {});
      });
      reg.update().catch(() => {});
    }).catch(() => { /* offline support is a bonus */ });
  });
}
setChrome();
loadStates().then(() => { setChrome(); route(); });

/* Exported for headless tests (harmless in the browser). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { normalizeCode, lookupIL };
}
