"use strict";
/* Covered Cart — WIC shopping helper for all 50 states and DC (51
   jurisdictions), in English and Spanish, offline-capable: browse, check,
   search, buying helpers, eligibility pre-screener, and My Shopping List.
   No accounts, no tracking. User data stays on the phone — including
   the store-suggestion lookup, which matches the phone's position
   against store locations bundled in the app's data packs, entirely
   on-device (Bill, 2026-12-17; the earlier live lookup against
   OpenStreetMap's community servers was retired the same day after
   it proved unreliable from phones). */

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
    myList: "My Shopping List",
    myListShort: "My List",
    items: "items",
    item: "item",
    pickState: "Pick your state",
    stateLabel: "State",
    tierShort1: "barcode list",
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
    similarNames: "Similar names in the list — these are different foods. Check carefully:",
    relatedCovered: "Similar foods you can buy:",
    yourStore: "Your store",
    storeLabel: "Store",
    anyStore: "Any store",
    pickStore: "Where are you shopping?",
    storeNote: "Pick your store and we will mark that store's own brands with a ⭐, so you can find the ones your store sells.",
    storeBrandNote: "⭐ = a {store} brand",
    storeBrandTag: "{store} brand",
    storeWicNote: "Most stores in these chains take WIC, but not all. Check that your store does.",
    storeSuggestTwo: "Is it one of these two stores?",
    storeSuggestOne: "Is this the store you're at?",
    fromLocation: "from your location",
    storeGeoDisclosure: "When you open the state or store chooser, your phone automatically checks your location on the device to suggest a state or the closest stores. Your state and store choices are kept on this phone until you change them. Your location is not sent anywhere, and we don't keep it.",
    aboutLink: "About",
    aboutTitle: "About Covered Cart",
    aboutMade: "Covered Cart is a free helper made for WIC families. It is NOT part of WIC or any state WIC program, and it is not affiliated with any state WIC agency.",
    aboutRegister: "The store register is the final word. Covered Cart helps you check before you get to the line, but the store decides what it accepts.",
    aboutData: "Food lists come from each state's official WIC documents. Every list shows its source and date.",
    aboutAnalytics: "Covered Cart counts page visits with GoatCounter, a privacy-friendly counter: no cookies, nothing stored about you — just aggregate counts.",
    aboutPrivacy: "No accounts. Card numbers and PINs are never asked for, stored, or sent. Your shopping list and your photos stay on this phone.",
    helpLink: "Help",
    helpTitle: "Help",
    aboutHelpQ: "Questions about using the app?",
    aboutHelpLink: "See the Help page",
    helpWhatTitle: "What Covered Cart does",
    helpWhat: "Covered Cart helps you check if a food is covered by WIC before you get to the register. It is free, and it works right on your phone, even in the store.",
    helpToolsTitle: "How to use the tools",
    helpCheckHow: "Type the barcode number from the food package. For fruits and veggies, type the small number on the sticker. You can also tap Scan the barcode to use the camera.",
    helpSearchHow: "Type the name of a food or a brand, like yogurt or Cheerios. The app looks for it in your state's lists.",
    helpBrowseHow: "Look through the food groups to see the foods WIC covers in your state, with the size and brand rules for each food.",
    helpListHow: "When you check a food or find one in the lists, tap Add to My Shopping List to save it here. Use the + and − buttons to change how many you need. Tap Remove to take a food off. If a food came from a barcode check, its barcode number shows under its name, so you can find the same food again.",
    helpAnswersTitle: "What the answers mean",
    helpYesMeans: "This food is on your state's list. You can buy it with WIC.",
    helpCheckMeans: "This food might be covered. Read the size and brand rules on the food's page, and check them before you buy.",
    helpNoMeans: "WIC does not pay for this food. You can still buy it with other money.",
    helpFaqTitle: "Common questions",
    helpQ1: "The app said yes, but the register said no. Why?",
    helpA1: "Food lists change, and some foods have size or brand rules. The store register uses the newest list, so the register is the final word. If you think the register was wrong, save the food's name and barcode number and ask your WIC clinic to look into it.",
    helpQ2: "A food is not on the list. What can I do?",
    helpA2: "Check the barcode number for mistakes. Check the size and brand rules for that food. You can also ask a store worker, or pick a similar food that is on the list.",
    helpQ3: "Does the app work with no internet?",
    helpA3: "Yes. After your state's list loads one time, the app saves it on your phone. You can check foods in the store, even with no signal.",
    helpQ4: "Does the app save my information?",
    helpA4: "No. There is no account to make. Your shopping list stays on your phone. The app never asks for your WIC card number or PIN.",
    helpQ5: "Which state do I pick?",
    helpA5: "Pick the state where you shop with WIC. Each state has its own food list.",
    helpQ6: "Why can't I check barcodes in my state?",
    helpA6: "Some states do not share a barcode list. In those states, the app checks the food rules instead. Pick the kind of food, and the app shows the size and brand rules.",
    helpWicTitle: "Questions about your WIC benefits",
    helpWic: "Covered Cart is a free helper. It is not part of WIC. For questions about your benefits, your card, or your visits, please contact your WIC office.",
    helpReportTitle: "Something not working?",
    reportIntro: "Tell us what went wrong. We read every message, and your note helps us fix the app.",
    reportTransparency: "The email starts with a few details about your phone and the app, to help us find the problem. You can change or delete any of it before you send. Nothing is sent until you send the email from your own mail app.",
    reportBtn: "Send us an email",
    reportOrWrite: "or write to us at",
    reportWarn: "Please do not send your WIC card number or PIN. We never need it.",
    reportSubject: "Covered Cart problem report",
    reportPrompt1: "What were you trying to do?",
    reportPrompt2: "What happened?",
    reportPrompt3: "If this is about a food, write its barcode number or name:",
    reportPrompt4: "Anything else?",
    reportDetailsHead: "Details about my phone and the app:",
    reportDetailVersion: "App version",
    reportDetailData: "Data version",
    reportDetailState: "State",
    reportDetailLang: "Language",
    reportDetailDevice: "Phone and browser",
    reportDetailScreen: "Screen size",
    reportDetailInstalled: "On my home screen",
    reportDetailOnline: "Internet",
    reportDetailUa: "Browser details (as reported by your browser)",
    reportYes: "Yes",
    reportNo: "No",
    reportOnline: "Online",
    reportOffline: "No internet right now",
    reportNoState: "No state picked yet",
    reportLangEn: "English",
    reportLangEs: "Spanish",
    away: "away",
    moreResults: "…and {n} more. Try a longer name or a different spelling.",
    noSearchResults: "We couldn't find \"{q}\" in {state}'s lists. Try another spelling, or browse the food list.",
    dataUpdatedLine: "Food data version: {date}",
    currentVersion: "Current version",
    versionsDatesNote: "The food data version is when we last updated our files. The state list date is when your state published its list.",
    dataTier1: "{state} barcode list ({date})",
    dataTier2: "{state} food list ({date})",
    offlineSaved: "{state} data is saved for offline use.",
    checkTitle: "Check an Item",
    scanBtn: "Scan the barcode",
    stopScan: "Turn off the camera",
    scanUnsupported: "The camera can't scan on this phone. You can type the number below.",
    cameraProblem: "We could not use the camera. You can type the number below.",
    codeLabel: "Barcode number (or the sticker number on fruits and veggies)",
    barcodeWord: "Barcode",
    listGoneNote: "This item is not in the {state} barcode list anymore. Check the number again before you buy it.",
    codePlaceholder: "Type the numbers",
    checkBtn: "Check the number",
    codeError: "Type the numbers from the barcode first.",
    looking: "Looking it up…",
    loadError: "We could not load the food list. Check your connection and try again.",
    yesTitle: "You can buy this",
    yesBasis: "It is in the {state} barcode list — {date}.",
    registerFinal: "The store register is the final word.",
    noTitle: "Not in the {state} barcode list",
    noSub: "We could not find this number in the {state} barcode list ({date}). It may be new, or it may not be a WIC food.",
    twoListsNote: "{state} has two lists. This page uses the food list ({foodDate}). Barcode checks use the barcode list ({aplDate}).",
    noBrowse: "See foods you can buy",
    tier2Title: "No barcode list for {state} yet",
    tier2Sub: "{state} does not share a barcode list. We can still help. Tell us what kind of food it is:",
    selfCheckBadge: "Probably — check the rules",
    youCanBuyIf: "You can buy this if:",
    notAllowed: "WIC does not pay for:",
    sizesTitle: "Sizes WIC pays for",
    brandsTitle: "Brands WIC pays for",
    sourceLine: "Source:",
    addToList: "Add to My Shopping List",
    addShort: "Add to list",
    added: "Added ✓",
    browseTitle: "Browse Foods",
    back: "← Back",
    listTitle: "My Shopping List",
    listEmpty: "Your shopping list is empty. Check an item or browse foods to add things.",
    listNote: "This list does not check your WIC balance. It only keeps the foods you picked. The store register is the final word.",
    remove: "Remove",
    clearList: "Clear the whole list",
    clearAsk: "Take everything off your list?",
    clearYes: "Yes, clear my list",
    keepList: "Keep my list",
    qtyLess: "One less",
    qtyMore: "One more",
    inYourList: "on your list",
    verdictYes: "You can buy this",
    verdictCheck: "Probably — check the rules",
    verdictNo: "WIC doesn't pay for this one",
    disclaimer: "Covered Cart is a free helper, not part of WIC. The store register is the final word.",
    home: "Home",
    sizeRule: "Size rule:",
    helpersTitle: "Buying Helpers",
    helpersSub: "Little tools that do the math at the store.",
    helpersLinkSub: "Little tools that do the math",
    produceHelper: "Fruit & Veggie Money Helper",
    produceHelperSub: "See how much fruit and veggies your money can buy",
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
    cerealRuleLine: "{state}'s food list says you can get up to {n} oz of cereal total.",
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
    screenLink: "New to WIC? See if you can get WIC",
    screenTitle: "See if you can get WIC",
    screenIntro: "Answer a few questions. This is a quick check, not the official answer.",
    screenStateNote: "WIC money limits in {state} are figured in a different way. This quick check does not cover {state}. The WIC program there can tell you if you can get WIC.",
    screenStateBtn: "Go to the {state} WIC website",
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
    verdictProbably: "You can probably get WIC",
    verdictMaybe: "You might be able to get WIC — it's close",
    verdictProbablyNot: "You probably can't get WIC",
    screenFinal: "The WIC clinic makes the final decision.",
    screenWhyAdjunct: "Families on SNAP, Medicaid, or TANF meet the money rule for WIC.",
    screenWhyCat: "WIC is for pregnant people, new parents, babies, and children under 5. No one in your home is in one of those groups right now.",
    screenWhyRisk: "The clinic also checks health and nutrition needs at your visit.",
    findClinic: "Find a WIC clinic",
    startOver: "Start over",
    saveTitle: "Save Covered Cart to your home screen",
    saveBenefit: "Open it like an app — it works in the store, even with no signal.",
    saveBtn: "Save the app",
    saveHowBtn: "Show me how",
    saveClose: "Close",
    shareBtn: "Share Covered Cart",
    shareSub: "Send it to someone who uses WIC",
    shareText: "Covered Cart helps you check if WIC pays for a food in your state before you check out. It's free and needs no account.",
    shareCopied: "Link copied — paste it in a text or message to share it.",
    phoneStripLine: "Covered Cart is made for your phone, so you can check foods right in the store.",
    phoneStripBtn: "Get it on your phone",
    phoneStripScan: "Point your phone camera at this code:",
    phoneShareBtn: "Share",
    phoneSms: "Text message",
    phoneWhatsApp: "WhatsApp",
    phoneEmail: "Email",
    phoneCopy: "Copy link",
    phoneCopied: "Link copied.",
    phoneShareText: "Covered Cart — a free helper to check WIC foods in the store:",
    phoneEmailSubject: "Covered Cart for your phone",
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
    saveDesktopNote: "In Chrome or Edge, click the install icon in the address bar to save Covered Cart as an app.",
    /* --- v0.1.40: check-path honesty — produce PLU answer + typed-digit guard */
    produceTitle: "Fresh fruits and vegetables work a different way",
    produceBody: "Fresh fruits and vegetables are usually bought with your fruit & veggie money. The small number on the sticker is not a barcode, so it is not in the barcode list. The register uses the sticker number when you check out.",
    produceHelperBtn: "🍎 Use the Fruit & Veggie Money Helper",
    youTyped: "You typed: {code}",
    codeLengthTitle: "Check the numbers",
    codeLengthNote: "That number has {n} digits. Barcodes have 12 or 13 digits. One number may be wrong. Check the package and try again.",
    codeShortTitle: "We couldn't match this barcode",
    codeShortNote: "Some packages print a shorter code, and we can't read those yet. Try the full number on the package, or find the food by name.",
    closeNumbersTitle: "Foods with numbers close to this one are on the list:",
    closeNumbersSub: "The same food in a different size may count. Tap one to check it.",
    couldntBuyBtn: "Save a food the register said no to",
    checkOutTipsBtn: "🧾 See how checking out works",
    /* --- v0.1.40: helpers remember — produce running tally */
    amountLbQ: "How many pounds will you buy?",
    amountEachQ: "How many will you buy?",
    amountPh: "Type the amount",
    addFoodBtn: "＋ Add this food",
    tallySpent: "So far: {n}",
    moneyLeftLine: "You have {n} left for fruits and veggies.",
    moneyOverLine: "That is {n} over your fruit & veggie money.",
    moneyExactLine: "That uses all your fruit & veggie money. Perfect.",
    typeMoneyFirst: "Type your fruit & veggie money to start.",
    canBuyLeftLb: "With the money you have left, you can buy about {n} lb of this food.",
    canBuyLeftEach: "With the money you have left, you can buy about {n} of this food.",
    thisCosts: "This food costs about {n}. Tap “Add this food.”",
    perLbShort: "per lb",
    perEachShort: "each",
    /* --- v0.1.40: at the register */
    registerTitle: "At the Register",
    registerLinkSub: "How checking out with WIC works",
    registerIntro: "Checking out with WIC is easier when you plan ahead. Here is how it usually works.",
    regBeforeTitle: "Before you get in line",
    regBefore1: "Keep your WIC foods apart from your other foods, in their own pile. It makes checking out faster and easier.",
    regBefore2: "Have your WIC card ready. Tell the cashier you are paying with WIC before they start.",
    regFirstTitle: "Pay for WIC foods first",
    regFirst1: "In most stores, your WIC foods are paid for first, in their own payment. Then you pay for everything else.",
    regFirst2: "If your store does it a different way, the cashier will tell you. Stores do this part differently.",
    regWatchTitle: "Look at the receipt partway through",
    regWatch1: "Many registers print or show a receipt partway through. It lists what WIC is paying for.",
    regWatch2: "Look at it before you finish paying. If a food you expected is missing, ask about it right then — that is the easiest time to fix it.",
    regSelfTitle: "Self-checkout",
    regSelf1: "Some stores let you use self-checkout with WIC, and some do not. It changes from store to store.",
    regSelf2: "If you are not sure, ask a store worker before you start scanning.",
    regNoTitle: "If the register says no to a food",
    regNo1: "Stay calm. It happens a lot, and it is often a small thing — like the size or the brand.",
    regNo2: "Check the food against this app: the brand, the size, and the kind.",
    regNo3: "You can ask the cashier what the register screen says about the food.",
    regNo4: "You can set the food aside, or pay for it yourself. If you pay yourself, WIC will not pay you back.",
    regNo5: "The register is the final word at the store. But if you think the register was wrong, your WIC clinic can look into it. Save the food's name and barcode number to show them.",
    regReceiptTitle: "Keep your receipt",
    regReceipt1: "Your receipt shows what you have left for next time. It is your balance record.",
    regReceipt2: "Keep it in your purse or on your fridge. Look at it before your next trip.",
    regCardNote: "These tips are general. Your store may do some steps a little differently.",
    /* --- v0.1.40: "I couldn't buy this" local capture */
    declinedTitle: "Foods I Couldn't Buy",
    declinedSub: "Save a food the store register said no to. Show the list at your WIC clinic — they can look into it.",
    declinedOnlyPhone: "This list is saved only on this phone. Covered Cart cannot send it to WIC or to anyone.",
    declinedNameQ: "What is the food?",
    declinedNamePh: "Example: whole milk, 1 gallon",
    declinedUpcQ: "Barcode number (if you have it)",
    declinedUpcPh: "Type the numbers",
    declinedPhotoBtn: "📷 Add a photo of the food",
    declinedPhotoNote: "A photo of the food and its barcode helps the clinic.",
    declinedSaveBtn: "Save this food",
    declinedNeedOne: "Add a name, a barcode number, or a photo first.",
    declinedSaved: "Saved ✓",
    declinedEmpty: "You have not saved any foods yet.",
    declinedShowBtn: "Show this at the WIC clinic",
    declinedClinicTitle: "For my WIC clinic",
    declinedClinicIntro: "The store register said no to these foods. Please help me check them.",
    declinedBackBtn: "Back to my list",
    declinedFull: "Your list is full ({n} foods). Delete an old food to add a new one.",
    declinedSaveError: "We could not save that. Your phone may be full. Try deleting an old food first.",
    declinedStoreLine: "Store: {store}",
    declinedDateLine: "Date: {date}",
    declinedUpcLine: "Barcode: {code}"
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
    myList: "Mi lista de compras",
    myListShort: "Mi lista",
    items: "productos",
    item: "producto",
    pickState: "Elija su estado",
    stateLabel: "Estado",
    tierShort1: "lista de códigos de barras",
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
    similarNames: "Nombres parecidos en la lista — son alimentos diferentes. Revise bien:",
    relatedCovered: "Alimentos parecidos que sí puede comprar:",
    yourStore: "Su tienda",
    storeLabel: "Tienda",
    anyStore: "Cualquier tienda",
    pickStore: "¿Dónde hace sus compras?",
    storeNote: "Elija su tienda y marcaremos las marcas propias de esa tienda con una ⭐, para que encuentre rápido las que su tienda vende.",
    storeBrandNote: "⭐ = marca de {store}",
    storeBrandTag: "marca de {store}",
    storeWicNote: "La mayoría de las tiendas de estas cadenas aceptan WIC, pero no todas — confirme que la suya sí.",
    storeSuggestTwo: "¿Es una de estas dos tiendas?",
    storeSuggestOne: "¿Es esta la tienda donde se encuentra?",
    fromLocation: "según su ubicación",
    storeGeoDisclosure: "Cuando abre el selector de estado o de tienda, su teléfono revisa automáticamente su ubicación en el dispositivo para sugerir un estado o las tiendas más cercanas. Su estado y su tienda se guardan en este teléfono hasta que los cambie. Su ubicación no se envía a ningún lado, y no la guardamos.",
    aboutLink: "Acerca de",
    aboutTitle: "Acerca de Covered Cart",
    aboutMade: "Covered Cart es una ayuda gratuita hecha para las familias de WIC. NO es parte de WIC ni de ningún programa estatal de WIC, y no está afiliado a ninguna agencia estatal de WIC.",
    aboutRegister: "La caja registradora de la tienda tiene la última palabra. Covered Cart le ayuda a revisar antes de llegar a la línea, pero la tienda decide qué acepta.",
    aboutData: "Las listas de alimentos provienen de los documentos oficiales de WIC de cada estado. Cada lista muestra su fuente y su fecha.",
    aboutAnalytics: "Covered Cart cuenta las visitas con GoatCounter, un contador respetuoso con la privacidad: sin cookies, sin guardar nada sobre usted — solo conteos agregados.",
    aboutPrivacy: "Sin cuentas. Nunca se piden, se guardan ni se envían números de tarjeta ni PIN. Su lista de compras y sus fotos quedan en este teléfono.",
    helpLink: "Ayuda",
    helpTitle: "Ayuda",
    aboutHelpQ: "¿Preguntas sobre cómo usar la aplicación?",
    aboutHelpLink: "Vea la página de ayuda",
    helpWhatTitle: "Qué hace Covered Cart",
    helpWhat: "Covered Cart le ayuda a revisar si un alimento está cubierto por WIC antes de llegar a la caja. Es gratis y funciona en su teléfono, incluso en la tienda.",
    helpToolsTitle: "Cómo usar las herramientas",
    helpCheckHow: "Escriba el número del código de barras del paquete. Para frutas y verduras, escriba el número pequeño de la etiqueta. También puede tocar Escanear el código de barras para usar la cámara.",
    helpSearchHow: "Escriba el nombre de un alimento o una marca, como yogur o Cheerios. La aplicación lo busca en las listas de su estado.",
    helpBrowseHow: "Vea los grupos de alimentos para ver qué alimentos cubre WIC en su estado, con las reglas de tamaño y marca de cada alimento.",
    helpListHow: "Cuando revise un alimento o lo encuentre en las listas, toque Agregar a mi lista de compras para guardarlo aquí. Use los botones + y − para cambiar cuántos necesita. Toque Quitar para sacar un alimento. Si un alimento vino de una revisión de código de barras, su número aparece debajo de su nombre, para que pueda encontrar el mismo alimento otra vez.",
    helpAnswersTitle: "Qué significan las respuestas",
    helpYesMeans: "Este alimento está en la lista de su estado. Puede comprarlo con WIC.",
    helpCheckMeans: "Este alimento podría estar cubierto. Lea las reglas de tamaño y marca en la página del alimento, y revíselas antes de comprar.",
    helpNoMeans: "WIC no paga por este alimento. Aun así puede comprarlo con otro dinero.",
    helpFaqTitle: "Preguntas comunes",
    helpQ1: "La aplicación dijo que sí, pero la caja dijo que no. ¿Por qué?",
    helpA1: "Las listas de alimentos cambian, y algunos alimentos tienen reglas de tamaño o marca. La caja de la tienda usa la lista más nueva, así que la caja tiene la última palabra. Si cree que la caja se equivocó, guarde el nombre del alimento y su número de código de barras, y pida a su clínica de WIC que lo revise.",
    helpQ2: "Un alimento no está en la lista. ¿Qué puedo hacer?",
    helpA2: "Revise que el número del código de barras esté bien escrito. Revise las reglas de tamaño y marca de ese alimento. También puede preguntar a un empleado de la tienda, o elegir un alimento parecido que sí esté en la lista.",
    helpQ3: "¿La aplicación funciona sin internet?",
    helpA3: "Sí. Después de que la lista de su estado se carga una vez, la aplicación la guarda en su teléfono. Puede revisar alimentos en la tienda, incluso sin señal.",
    helpQ4: "¿La aplicación guarda mi información?",
    helpA4: "No. No hay que crear una cuenta. Su lista de compras queda en su teléfono. La aplicación nunca pide el número de su tarjeta de WIC ni su PIN.",
    helpQ5: "¿Qué estado debo elegir?",
    helpA5: "Elija el estado donde compra con WIC. Cada estado tiene su propia lista de alimentos.",
    helpQ6: "¿Por qué no puedo revisar códigos de barras en mi estado?",
    helpA6: "Algunos estados no comparten una lista de códigos de barras. En esos estados, la aplicación revisa las reglas de los alimentos. Elija el tipo de alimento, y la aplicación muestra las reglas de tamaño y marca.",
    helpWicTitle: "Preguntas sobre sus beneficios de WIC",
    helpWic: "Covered Cart es una ayuda gratuita. No es parte de WIC. Para preguntas sobre sus beneficios, su tarjeta o sus citas, por favor comuníquese con su oficina de WIC.",
    helpReportTitle: "¿Algo no funciona?",
    reportIntro: "Cuéntenos qué salió mal. Leemos cada mensaje, y su nota nos ayuda a arreglar la aplicación.",
    reportTransparency: "El correo empieza con algunos detalles de su teléfono y de la aplicación, para ayudarnos a encontrar el problema. Puede cambiar o borrar lo que quiera antes de enviarlo. Nada se envía hasta que usted envíe el correo desde su propia aplicación de correo.",
    reportBtn: "Envíenos un correo",
    reportOrWrite: "o escríbanos a",
    reportWarn: "Por favor no envíe el número de su tarjeta de WIC ni su PIN. Nunca lo necesitamos.",
    reportSubject: "Reporte de un problema en Covered Cart",
    reportPrompt1: "¿Qué estaba tratando de hacer?",
    reportPrompt2: "¿Qué pasó?",
    reportPrompt3: "Si es sobre un alimento, escriba su número de código de barras o su nombre:",
    reportPrompt4: "¿Algo más?",
    reportDetailsHead: "Detalles de mi teléfono y de la aplicación:",
    reportDetailVersion: "Versión de la aplicación",
    reportDetailData: "Versión de los datos",
    reportDetailState: "Estado",
    reportDetailLang: "Idioma",
    reportDetailDevice: "Teléfono y navegador",
    reportDetailScreen: "Tamaño de pantalla",
    reportDetailInstalled: "En mi pantalla de inicio",
    reportDetailOnline: "Internet",
    reportDetailUa: "Detalles del navegador (tal como los reporta su navegador)",
    reportYes: "Sí",
    reportNo: "No",
    reportOnline: "Con internet",
    reportOffline: "Sin internet ahora",
    reportNoState: "Todavía no eligió un estado",
    reportLangEn: "inglés",
    reportLangEs: "español",
    away: "de distancia",
    moreResults: "…y {n} más. Pruebe un nombre más largo u otra forma de escribirlo.",
    noSearchResults: "No encontramos \"{q}\" en las listas de {state}. Pruebe otra ortografía o explore la lista de alimentos.",
    dataUpdatedLine: "Versión de los datos de alimentos: {date}",
    currentVersion: "Versión actual",
    versionsDatesNote: "La versión de los datos de alimentos es la última vez que actualizamos nuestros archivos. La fecha de la lista estatal es cuando su estado publicó su lista.",
    dataTier1: "Lista de códigos de barras de {state} ({date})",
    dataTier2: "Lista de alimentos de {state} ({date})",
    offlineSaved: "Datos de {state}: guardados para usar sin conexión.",
    checkTitle: "Revisar un producto",
    scanBtn: "Escanear el código de barras",
    stopScan: "Apagar la cámara",
    scanUnsupported: "La cámara no puede escanear en este teléfono. Puede escribir el número abajo.",
    cameraProblem: "No pudimos usar la cámara. Puede escribir el número abajo.",
    codeLabel: "Número del código de barras (o el número de la etiqueta de las frutas y verduras)",
    barcodeWord: "Código de barras",
    listGoneNote: "Este artículo ya no está en la lista de códigos de barras de {state}. Revisa el número otra vez antes de comprarlo.",
    codePlaceholder: "Escriba los números",
    checkBtn: "Revisar el número",
    codeError: "Primero escriba los números del código de barras.",
    looking: "Buscando…",
    loadError: "No pudimos cargar la lista de alimentos. Revise su conexión e inténtelo de nuevo.",
    yesTitle: "Puede comprar esto",
    yesBasis: "Está en la lista de códigos de barras de {state} — {date}.",
    registerFinal: "La caja registradora de la tienda tiene la última palabra.",
    noTitle: "No está en la lista de códigos de barras de {state}",
    noSub: "No encontramos este número en la lista de códigos de barras de {state} ({date}). Puede ser nuevo, o puede que no sea un alimento de WIC.",
    twoListsNote: "{state} tiene dos listas. Esta página usa la lista de alimentos ({foodDate}). La revisión de códigos usa la lista de códigos de barras ({aplDate}).",
    noBrowse: "Ver los alimentos que sí puede comprar",
    tier2Title: "Todavía no hay lista de códigos para {state}",
    tier2Sub: "{state} no comparte una lista de códigos de barras. Aun así podemos ayudar. Díganos qué tipo de alimento es:",
    selfCheckBadge: "Probablemente — revise las reglas",
    youCanBuyIf: "Puede comprarlo si:",
    notAllowed: "WIC no paga por:",
    sizesTitle: "Tamaños que WIC paga",
    brandsTitle: "Marcas que WIC paga",
    sourceLine: "Fuente:",
    addToList: "Agregar a mi lista de compras",
    addShort: "Agregar a la lista",
    added: "Agregado ✓",
    browseTitle: "Ver alimentos",
    back: "← Atrás",
    listTitle: "Mi lista de compras",
    listEmpty: "Su lista de compras está vacía. Revise un producto o vea los alimentos para agregar cosas.",
    listNote: "Esta lista no revisa su saldo de WIC. Solo guarda los alimentos que usted eligió. La caja registradora de la tienda tiene la última palabra.",
    remove: "Quitar",
    clearList: "Vaciar toda la lista",
    clearAsk: "¿Sacar todo de su lista?",
    clearYes: "Sí, vaciar mi lista",
    keepList: "Dejar mi lista",
    qtyLess: "Uno menos",
    qtyMore: "Uno más",
    inYourList: "en su lista",
    verdictYes: "Puede comprar esto",
    verdictCheck: "Probablemente — revise las reglas",
    verdictNo: "Este no lo paga WIC",
    disclaimer: "Covered Cart es una ayuda gratuita, no es parte de WIC. La caja registradora de la tienda tiene la última palabra.",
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
    ozOver: "Eso es {n} oz de más. WIC paga hasta {total} oz.",
    ozExact: "Eso es exactamente {total} oz. Perfecto.",
    typeTarget: "Escriba las onzas de su lista de WIC para ver cuánto le queda.",
    screenLink: "¿Es nuevo en WIC? Vea si puede recibir WIC",
    screenTitle: "Vea si puede recibir WIC",
    screenIntro: "Responda unas preguntas. Esta es una revisión rápida, no la respuesta oficial.",
    screenStateNote: "Los límites de dinero de WIC en {state} se calculan de otra manera. Esta revisión rápida no cubre a {state}. El programa WIC de allí le puede decir si puede recibir WIC.",
    screenStateBtn: "Ir al sitio web de WIC de {state}",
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
    verdictProbably: "Probablemente sí puede recibir WIC",
    verdictMaybe: "Tal vez pueda recibir WIC — está cerca",
    verdictProbablyNot: "Probablemente no puede recibir WIC",
    screenFinal: "La clínica de WIC toma la decisión final.",
    screenWhyAdjunct: "Las familias con SNAP, Medicaid o TANF ya cumplen la parte del dinero de WIC.",
    screenWhyCat: "WIC es para personas embarazadas, padres nuevos, bebés y niños menores de 5 años. Nadie en su casa está en esos grupos ahora.",
    screenWhyRisk: "La clínica también revisa la salud y la nutrición en su visita.",
    findClinic: "Buscar una clínica de WIC",
    startOver: "Empezar de nuevo",
    saveTitle: "Guarde Covered Cart en su pantalla de inicio",
    saveBenefit: "Ábralo como una aplicación — funciona en la tienda, incluso sin señal.",
    saveBtn: "Guardar la aplicación",
    saveHowBtn: "Muéstrame cómo",
    saveClose: "Cerrar",
    shareBtn: "Compartir Covered Cart",
    shareSub: "Envíeselo a alguien que usa WIC",
    shareText: "Covered Cart le ayuda a ver si WIC paga por un alimento en su estado antes de pagar. Es gratis y no necesita una cuenta.",
    shareCopied: "Enlace copiado — péguelo en un texto o mensaje para compartirlo.",
    phoneStripLine: "Covered Cart está hecho para su teléfono, para que pueda revisar los alimentos en la tienda.",
    phoneStripBtn: "Llévelo en su teléfono",
    phoneStripScan: "Apunte la cámara de su teléfono a este código:",
    phoneShareBtn: "Compartir",
    phoneSms: "Mensaje de texto",
    phoneWhatsApp: "WhatsApp",
    phoneEmail: "Correo",
    phoneCopy: "Copiar el enlace",
    phoneCopied: "Enlace copiado.",
    phoneShareText: "Covered Cart — una ayuda gratis para revisar los alimentos de WIC en la tienda:",
    phoneEmailSubject: "Covered Cart para su teléfono",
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
    saveDesktopNote: "En Chrome o Edge, haga clic en el icono de instalar en la barra de direcciones para guardar Covered Cart como una aplicación.",
    /* --- v0.1.40: check-path honesty — produce PLU answer + typed-digit guard */
    produceTitle: "Las frutas y verduras frescas funcionan de otra manera",
    produceBody: "Las frutas y verduras frescas casi siempre se compran con su dinero para frutas y verduras. El número de la etiqueta pequeña no es un código de barras, así que no está en la lista de códigos. La caja usa el número de la etiqueta cuando usted paga.",
    produceHelperBtn: "🍎 Usar la ayuda para el dinero de frutas y verduras",
    youTyped: "Usted escribió: {code}",
    codeLengthTitle: "Revise los números",
    codeLengthNote: "Ese número tiene {n} dígitos. Los códigos de barras tienen 12 o 13 dígitos. Puede que un número esté mal escrito. Revise el paquete e inténtelo de nuevo.",
    codeShortTitle: "No pudimos emparejar este código",
    codeShortNote: "Algunos paquetes imprimen un código más corto, y todavía no sabemos leerlos. Pruebe con el número completo del paquete, o busque el alimento por nombre.",
    closeNumbersTitle: "Alimentos con números parecidos a este que sí están en la lista:",
    closeNumbersSub: "El mismo alimento en otro tamaño puede contar. Toque uno para revisarlo.",
    couldntBuyBtn: "Guardar un alimento que la caja no aceptó",
    checkOutTipsBtn: "🧾 Ver cómo funciona pagar",
    /* --- v0.1.40: helpers remember — produce running tally */
    amountLbQ: "¿Cuántas libras va a comprar?",
    amountEachQ: "¿Cuántos va a comprar?",
    amountPh: "Escriba la cantidad",
    addFoodBtn: "＋ Agregar este alimento",
    tallySpent: "Hasta ahora: {n}",
    moneyLeftLine: "Le quedan {n} para frutas y verduras.",
    moneyOverLine: "Eso es {n} de más de su dinero para frutas y verduras.",
    moneyExactLine: "Eso usa todo su dinero para frutas y verduras. Perfecto.",
    typeMoneyFirst: "Escriba su dinero para frutas y verduras para empezar.",
    canBuyLeftLb: "Con el dinero que le queda, puede comprar unas {n} lb de este alimento.",
    canBuyLeftEach: "Con el dinero que le queda, puede comprar unos {n} de este alimento.",
    thisCosts: "Este alimento cuesta unos {n}. Toque «Agregar este alimento».",
    perLbShort: "por lb",
    perEachShort: "cada uno",
    /* --- v0.1.40: at the register */
    registerTitle: "En la caja",
    registerLinkSub: "Cómo funciona pagar con WIC",
    registerIntro: "Pagar con WIC es más fácil cuando lo planea un poco antes. Así es como funciona casi siempre.",
    regBeforeTitle: "Antes de formarse en la fila",
    regBefore1: "Mantenga sus alimentos de WIC apartados de sus otros alimentos, en un grupo aparte. Así pagar es más rápido y fácil.",
    regBefore2: "Tenga su tarjeta de WIC lista. Diga al cajero que va a pagar con WIC antes de que empiece.",
    regFirstTitle: "Pague primero los alimentos de WIC",
    regFirst1: "En la mayoría de las tiendas, sus alimentos de WIC se cobran primero, en un pago aparte. Luego usted paga todo lo demás.",
    regFirst2: "Si su tienda lo hace de otra manera, el cajero le dirá. Las tiendas hacen esta parte de formas distintas.",
    regWatchTitle: "Revise el recibo que sale a mitad del pago",
    regWatch1: "Muchas cajas imprimen o muestran un recibo a mitad del pago. Dice qué está pagando WIC.",
    regWatch2: "Revíselo antes de terminar de pagar. Si falta un alimento que usted esperaba, pregunte en ese momento — es el momento más fácil para arreglarlo.",
    regSelfTitle: "Cajas de autopago",
    regSelf1: "Algunas tiendas dejan usar el autopago con WIC, y otras no. Cambia de tienda en tienda.",
    regSelf2: "Si no está seguro, pregunte a un trabajador de la tienda antes de empezar a escanear.",
    regNoTitle: "Si la caja dice que no a un alimento",
    regNo1: "Mantenga la calma. Pasa mucho, y muchas veces es algo pequeño — como el tamaño o la marca.",
    regNo2: "Compare el alimento con esta aplicación: la marca, el tamaño y el tipo.",
    regNo3: "Puede preguntar al cajero qué dice la pantalla de la caja sobre el alimento.",
    regNo4: "Puede dejar el alimento a un lado, o pagarlo usted. Si paga usted, WIC no le devolverá el dinero.",
    regNo5: "La caja tiene la última palabra en la tienda. Pero si usted cree que la caja se equivocó, su clínica de WIC puede revisarlo. Guarde el nombre del alimento y el número de código para mostrárselos.",
    regReceiptTitle: "Guarde su recibo",
    regReceipt1: "Su recibo muestra cuánto le queda para la próxima vez. Es su registro de saldo.",
    regReceipt2: "Guárdelo en su bolsa o en su refrigerador. Revíselo antes de su próximo viaje.",
    regCardNote: "Estos consejos son generales. Su tienda puede hacer algunos pasos un poco diferentes.",
    /* --- v0.1.40: "I couldn't buy this" local capture */
    declinedTitle: "Alimentos que no pude comprar",
    declinedSub: "Guarde un alimento que la caja de la tienda no aceptó. Muestre la lista en su clínica de WIC — ellos pueden revisarlo.",
    declinedOnlyPhone: "Esta lista se guarda solo en este teléfono. Covered Cart no puede enviarla a WIC ni a nadie.",
    declinedNameQ: "¿Qué alimento es?",
    declinedNamePh: "Ejemplo: leche entera, 1 galón",
    declinedUpcQ: "Número de código de barras (si lo tiene)",
    declinedUpcPh: "Escriba los números",
    declinedPhotoBtn: "📷 Agregar una foto del alimento",
    declinedPhotoNote: "Una foto del alimento y de su código ayuda a la clínica.",
    declinedSaveBtn: "Guardar este alimento",
    declinedNeedOne: "Primero agregue un nombre, un número de código o una foto.",
    declinedSaved: "Guardado ✓",
    declinedEmpty: "Todavía no ha guardado ningún alimento.",
    declinedShowBtn: "Mostrar esto en la clínica de WIC",
    declinedClinicTitle: "Para mi clínica de WIC",
    declinedClinicIntro: "La caja de la tienda no aceptó estos alimentos. Por favor, ayúdenme a revisarlos.",
    declinedBackBtn: "Volver a mi lista",
    declinedFull: "Su lista está llena ({n} alimentos). Borre un alimento viejo para agregar uno nuevo.",
    declinedSaveError: "No pudimos guardar eso. Su teléfono puede estar lleno. Pruebe borrar un alimento viejo primero.",
    declinedStoreLine: "Tienda: {store}",
    declinedDateLine: "Fecha: {date}",
    declinedUpcLine: "Código: {code}"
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
/* ------------------------------------------------------------- data source
   Data packs live in their own repository now (CoveredCart/data), served
   from DATA_BASE on the same origin (Bill, 2026-12-14). One dataset serves
   every stage. The manifest guard keeps code and data independent: the
   app only accepts remote packs whose manifest schema it understands, and
   the in-repo data/ copy stays as the fallback, so a data-site outage can
   never brick the app. */
const DATA_BASE = "https://coveredcart.com/data/";
const DATA_SCHEMA_KNOWN = 1;
let dataSource = "local";   // "remote" once the manifest is accepted
let dataTag = null;         // manifest tag of the dataset in use (cache keys)
let dataManifestPacks = null; // accepted manifest's pack list (name → {rows, bytes}); warm-up validates names against it
let dataManifestLabel = null; // optional human-readable label from a future data manifest (v0.1.77, G16)

function dataUrl(path) {
  const rel = String(path).replace(/^data\//, "");
  return dataSource === "remote" ? DATA_BASE + rel : "data/" + rel;
}

/* Decide where packs come from. Accept the remote dataset when its
   manifest schema is one this build understands. When the data site is
   unreachable or the schema is too new, keep using the last accepted
   remote dataset if one was saved on this phone (the service worker holds
   its packs in cache); otherwise use the in-repo packs. */
async function initData() {
  let saved = null;
  try { saved = store.get("dataManifest", null); } catch (e) { /* ignore */ }
  try {
    /* Timeout so a black-holed connection (captive portal) can't blank
       first paint indefinitely (v0.1.75; the SW's install-time manifest
       fetch already does this). AbortController, not AbortSignal.timeout:
       the audience includes older browsers (spec §3). */
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4000);
    let res;
    try {
      res = await fetch(DATA_BASE + "manifest.json", { cache: "no-cache", signal: ctrl.signal });
    } finally {
      clearTimeout(timer);
    }
    if (res.ok) {
      const m = await res.json();
      if (m && typeof m.schema === "number" && m.schema <= DATA_SCHEMA_KNOWN) {
        dataSource = "remote";
        dataTag = m.tag || null;
        dataManifestLabel = (typeof m.label === "string" && m.label.trim()) ? m.label.trim() : null;
        dataManifestPacks = (m && typeof m.packs === "object" && m.packs) ? m.packs : null;
        try { store.set("dataManifest", { schema: m.schema, tag: dataTag }); } catch (e) { /* ignore */ }
        return;
      }
      /* Schema newer than this build understands: refuse the remote packs. */
    }
  } catch (e) { /* data site unreachable — fall through to saved/local */ }
  if (saved && typeof saved.schema === "number" && saved.schema <= DATA_SCHEMA_KNOWN) {
    dataSource = "remote";
    dataTag = saved.tag || null;
  }
}

/* Fetch one pack as JSON from the chosen source. If the remote fetch
   fails OR the pack fails its shape check, retry against the in-repo
   copy before giving up (v0.1.75: a botched-but-valid-JSON publish used
   to throw deep inside a renderer and wedge the view on "Looking it
   up…", and the service worker then cached the broken pack). */
async function fetchPackJson(path, validate) {
  const rel = String(path).replace(/^data\//, "");
  async function from(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("pack " + rel + " " + res.status);
    const pack = await res.json();
    if (validate) validate(pack, rel);
    return pack;
  }
  try {
    return await from(dataUrl(rel));
  } catch (e) {
    if (dataSource !== "remote") throw e;
    return await from("data/" + rel);
  }
}

/* Pack shape guards (adjudicated fixes G6/D5): minimal structural checks
   per pack type, so a wrong-shaped pack falls back to the in-repo copy
   instead of crashing a renderer. */
function validateBrowsePack(p, rel) {
  if (!p || !Array.isArray(p.groups) || !p.groups.length ||
      !p.groups.every((g) => g && typeof g.name === "string" && Array.isArray(g.items))) {
    throw new Error("browse pack shape: " + rel);
  }
}
function validateGeoPack(p, rel) {
  if (!p || !Array.isArray(p.points) ||
      !p.points.every((pt) => Array.isArray(pt) && typeof pt[0] === "string" &&
        typeof pt[1] === "number" && typeof pt[2] === "number" &&
        /* v0.1.113: an optional 4th element — the store's display
           street address, present only where OpenStreetMap carries
           one (sparse). When present it must be a string. */
        (pt.length === 3 || (pt.length === 4 && typeof pt[3] === "string")))) {
    throw new Error("store-locations pack shape: " + rel);
  }
}
function validateAplPack(p, rel) {
  if (!p || !Array.isArray(p.cats) || !Array.isArray(p.catsEs) ||
      p.catsEs.length !== p.cats.length || !p.codes || typeof p.codes !== "object" ||
      typeof p.stateCode !== "string") {
    throw new Error("APL pack shape: " + rel);
  }
}

/* Per-state pack warm-up (v0.1.73): a best-effort background fetch of the
   selected state's packs, so the offline promise (spec §4 — the full
   in-store experience with no signal) holds for every state, not just a
   precached few. Fire-and-forget: failures are swallowed and the next
   online open retries; shopping is never blocked. When the data manifest
   is loaded, pack names are validated against it first — nothing blind is
   fetched, so a renamed pack can never strand a hardcoded list (the
   v0.1.70 drift class). The service worker caches whatever succeeds.
   When EVERY pack for the state comes back OK, the state joins
   warmDone and a toast says so (v0.1.79, Bill's ask; toast
   presentation v0.1.80 — showOfflineToast below); a failed or
   partial warm-up stays silent and the next online open retries,
   exactly as before. */
const warmRequested = new Set();
const warmDone = new Set();
function warmStatePacks(code) {
  const st = STATES[code];
  if (!st || warmRequested.has(code)) return;
  warmRequested.add(code);
  const rels = [];
  if (st.browseFile) rels.push(String(st.browseFile).replace(/^data\//, ""));
  if (st.tier === 1) rels.push("apl-" + code.toLowerCase() + ".json");
  rels.push("stores-geo-" + code.toLowerCase() + ".json");
  (async () => {
    let fetched = 0;
    for (const rel of rels) {
      if (dataManifestPacks && !dataManifestPacks[rel]) continue; /* not part of this dataset */
      try {
        const res = await fetch(dataUrl(rel), { cache: "default" });
        if (!res || !res.ok) return; /* partial warm-up: no notice */
        /* A response the SW served from the PREVIOUS data edition
           (mid-refresh fallback, marked x-cc-prev-edition) is not
           this edition's pack landing — it must not earn the notice
           for the current dataset (v0.1.79). */
        if (res.headers && res.headers.get("x-cc-prev-edition")) return;
        fetched++;
      } catch (e) { return; /* best-effort: no notice */ }
    }
    if (fetched > 0) { warmDone.add(code); showOfflineToast(code); }
  })();
}

/* Bottom toast (v0.1.80): a temporary bottom-anchored pop-up —
   role="status" so it is announced politely, with a real close
   button; it auto-hides after ~6 seconds, never blocks the app,
   and never steals focus. showToast(message) is the presenter;
   callers pass the already-localized message text. Its one job is
   the offline-ready notice (showOfflineToast; v0.1.79 added it as
   a persistent home line, v0.1.80 made it this pop-up — Bill's
   feedback after seeing it live). Same honesty rules: it fires
   only from a completed warm-up of the CURRENTLY selected state
   (warmStatePacks, above), never for a different state and never
   for previous-edition data. Anti-nag: at most one pop per state
   + data edition per session (toastShown) — a genuinely new save,
   e.g. a new edition's warm-up completing, may pop again.
   (v0.1.105 briefly routed the location outcome notices through
   this toast too, and v0.1.106 moved them to a popover over the
   location button; v0.1.109 removed the location buttons and the
   outcome notices altogether — location is attempted automatically
   and fails silently — so the toast is back to this one job.) */
const toastShown = new Set();
let toastTimer = null;
function showToast(message) {
  let el = document.getElementById("offline-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "offline-toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  el.innerHTML = `<span class="grow">${esc(message)}</span>
    <button type="button" class="toast-close" id="offline-toast-close" aria-label="${esc(t("saveClose"))}">✕</button>`;
  el.hidden = false;
  document.getElementById("offline-toast-close").addEventListener("click", hideToast);
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 6000);
}
function hideToast() {
  const el = document.getElementById("offline-toast");
  if (el) el.hidden = true;
  if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
}
function showOfflineToast(code) {
  const st = STATES[code];
  if (!st || code !== stateCode) return;
  const key = code + "|" + (dataTag || "");
  if (toastShown.has(key)) return;
  toastShown.add(key);
  showToast("✓ " + t("offlineSaved", { state: st.name }));
}

async function loadStates() {
  try {
    const list = await fetchPackJson("states.json");
    if (!Array.isArray(list)) return;
    /* v0.1.75: validate the entries, not just the array — a malformed
       entry used to produce a broken picker row (same family as the pack
       shape guards; loadStores already works this way). */
    const okState = (s) => s && typeof s.code === "string" && /^[A-Z]{2}$/.test(s.code) &&
      typeof s.name === "string" && (s.tier === 1 || s.tier === 2) && typeof s.browseFile === "string";
    if (!list.every(okState)) return;
    const map = {};
    list.forEach((s) => { map[s.code] = { name: s.name, tier: s.tier, browseFile: s.browseFile, sourceNote: s.sourceNote, sourceDate: s.sourceDate, aplDate: s.aplDate }; });
    if (Object.keys(map).length) STATES = map;
  } catch (e) { /* fallback STATES stay */ }
}

/* The store list is part of the dataset (Bill, 2026-12-14): stores.json
   in CoveredCart/data carries the chains, their own brands, the map-name
   patterns, and the states each chain operates in, so a state import can
   update the store list with the food data. Loaded under the same
   discipline as the packs — the manifest guard in initData has already
   decided whether the remote dataset may be used, and the built-in
   STORES_BUILTIN / STORE_NAME_PATTERNS_BUILTIN copies stay as the
   fallback when the file cannot be fetched or fails validation. */
function storeAppliesTo(s, code) {
  if (!s) return false;
  if (!code) return true;
  if (!Array.isArray(s.states) || !s.states.length) return true;
  return s.states.includes("all") || s.states.includes(code);
}

/* A saved store selection must still resolve against the store data in
   use and the selected state; when it cannot, fall back to Any store
   (the where-bar and brand highlighting read currentStore(), so they
   follow the reset on their next render). */
function resolveStoreSelection() {
  if (!storeId) return;
  const s = STORES.find((x) => x.id === storeId);
  if (!s || !storeAppliesTo(s, stateCode)) {
    storeId = "";
    prefs.store = "";
    savePrefs();
  }
}

async function loadStores() {
  try {
    const d = await fetchPackJson("stores.json");
    if (!d || !Array.isArray(d.stores) || !d.stores.length) return;
    const okStore = (s) => s && typeof s.id === "string" && typeof s.name === "string" &&
      Array.isArray(s.brands) && s.brands.every((b) => typeof b === "string") &&
      (s.states === undefined ||
        (Array.isArray(s.states) && s.states.every((c) => typeof c === "string")));
    if (!d.stores.every(okStore)) return;
    STORES = d.stores;
    if (Array.isArray(d.namePatterns) && d.namePatterns.length &&
        d.namePatterns.every((p) => Array.isArray(p) && typeof p[0] === "string" && typeof p[1] === "string")) {
      STORE_NAME_PATTERNS = d.namePatterns;
    }
  } catch (e) { /* bundled fallback stays */ }
  resolveStoreSelection();
}
/* Rough state boxes for on-device detection — one per jurisdiction (all 50
   states and DC), sized to cover the state, plus four tight metro boxes
   (NYC, Philadelphia, St. Louis, El Paso) whose cities sit at the edge of
   a big neighbor's rectangle. Where boxes overlap, the one whose center is
   nearest the position wins. It stays rough at river borders by design:
   Jersey City/Hoboken read as NY and Camden reads as PA — the confirmation
   line ("You look like you're in {state}. If that's wrong, tap Change.")
   is the safety net. Alaska's box covers the mainland; the far eastern
   Aleutians (which cross the antimeridian) are not represented. Coordinates
   are used only in this moment, on this phone — never stored, never sent
   anywhere. */
const STATE_BOXES = [
  { code: "AL", minLat: 30.2, maxLat: 35.05, minLng: -88.5, maxLng: -84.9 },
  { code: "AK", minLat: 51.2, maxLat: 71.4, minLng: -179.2, maxLng: -129.9 },
  { code: "AZ", minLat: 31.33, maxLat: 37.0, minLng: -114.82, maxLng: -109.05 },
  { code: "AR", minLat: 33.0, maxLat: 36.5, minLng: -94.62, maxLng: -89.65 },
  { code: "CA", minLat: 32.53, maxLat: 42.0, minLng: -124.48, maxLng: -114.13 },
  { code: "CO", minLat: 36.99, maxLat: 41.0, minLng: -109.05, maxLng: -102.04 },
  { code: "CT", minLat: 40.95, maxLat: 42.05, minLng: -73.73, maxLng: -71.79 },
  { code: "DE", minLat: 38.45, maxLat: 39.84, minLng: -75.79, maxLng: -74.98 },
  { code: "DC", minLat: 38.79, maxLat: 38.99, minLng: -77.12, maxLng: -76.91 },
  { code: "FL", minLat: 24.4, maxLat: 31.0, minLng: -87.6, maxLng: -79.97 },
  { code: "GA", minLat: 30.36, maxLat: 35.0, minLng: -85.61, maxLng: -80.84 },
  { code: "HI", minLat: 18.91, maxLat: 22.24, minLng: -160.25, maxLng: -154.8 },
  { code: "ID", minLat: 41.99, maxLat: 49.0, minLng: -117.24, maxLng: -111.04 },
  { code: "IL", minLat: 36.9, maxLat: 42.65, minLng: -91.7, maxLng: -87.0 },
  { code: "IN", minLat: 37.7, maxLat: 41.9, minLng: -87.6, maxLng: -84.7 },
  { code: "IA", minLat: 40.3, maxLat: 43.5, minLng: -96.6, maxLng: -90.0 },
  { code: "KS", minLat: 36.99, maxLat: 40.0, minLng: -102.05, maxLng: -94.59 },
  { code: "KY", minLat: 36.5, maxLat: 39.2, minLng: -89.6, maxLng: -81.9 },
  { code: "LA", minLat: 28.92, maxLat: 33.02, minLng: -94.04, maxLng: -88.82 },
  { code: "ME", minLat: 43.06, maxLat: 47.46, minLng: -71.08, maxLng: -66.88 },
  { code: "MD", minLat: 37.9, maxLat: 39.73, minLng: -79.49, maxLng: -74.99 },
  { code: "MA", minLat: 41.18, maxLat: 42.89, minLng: -73.51, maxLng: -69.92 },
  { code: "MI", minLat: 41.6, maxLat: 48.3, minLng: -90.5, maxLng: -82.3 },
  { code: "MN", minLat: 43.5, maxLat: 49.38, minLng: -97.23, maxLng: -89.5 },
  { code: "MS", minLat: 30.17, maxLat: 35.0, minLng: -91.66, maxLng: -88.1 },
  { code: "MO", minLat: 35.9, maxLat: 40.7, minLng: -95.8, maxLng: -89.0 },
  { code: "MO", minLat: 38.3, maxLat: 39.05, minLng: -90.85, maxLng: -90.17 }, /* St. Louis metro — east of it lies Illinois across the river */
  { code: "MT", minLat: 44.36, maxLat: 49.0, minLng: -116.05, maxLng: -104.02 },
  { code: "NE", minLat: 39.99, maxLat: 43.0, minLng: -104.05, maxLng: -95.31 },
  { code: "NV", minLat: 35.0, maxLat: 42.0, minLng: -120.0, maxLng: -114.02 },
  { code: "NH", minLat: 42.7, maxLat: 45.31, minLng: -72.56, maxLng: -70.62 },
  { code: "NJ", minLat: 38.92, maxLat: 41.36, minLng: -75.56, maxLng: -73.89 },
  { code: "NM", minLat: 31.33, maxLat: 37.0, minLng: -109.05, maxLng: -103.0 },
  { code: "NY", minLat: 40.47, maxLat: 45.02, minLng: -79.76, maxLng: -71.86 },
  { code: "NY", minLat: 40.4, maxLat: 41.25, minLng: -74.3, maxLng: -73.85 }, /* NYC metro — a tight box so the five boroughs out-center the NJ box */
  { code: "NC", minLat: 33.75, maxLat: 36.58, minLng: -84.32, maxLng: -75.46 },
  { code: "ND", minLat: 45.94, maxLat: 49.0, minLng: -104.05, maxLng: -96.55 },
  { code: "OH", minLat: 38.4, maxLat: 41.98, minLng: -84.82, maxLng: -80.52 },
  { code: "OK", minLat: 33.62, maxLat: 37.0, minLng: -103.0, maxLng: -94.43 },
  { code: "OR", minLat: 41.99, maxLat: 46.29, minLng: -124.57, maxLng: -116.46 },
  { code: "PA", minLat: 39.72, maxLat: 42.27, minLng: -80.52, maxLng: -74.69 },
  { code: "PA", minLat: 39.6, maxLat: 40.45, minLng: -75.45, maxLng: -75.08 }, /* Philadelphia metro — tight box for the same reason */
  { code: "RI", minLat: 41.14, maxLat: 42.02, minLng: -71.91, maxLng: -71.12 },
  { code: "SC", minLat: 32.03, maxLat: 35.22, minLng: -83.35, maxLng: -78.54 },
  { code: "SD", minLat: 42.48, maxLat: 45.95, minLng: -104.06, maxLng: -96.43 },
  { code: "TN", minLat: 34.98, maxLat: 36.68, minLng: -90.31, maxLng: -81.65 },
  { code: "TX", minLat: 25.83, maxLat: 36.5, minLng: -106.65, maxLng: -93.51 },
  { code: "TX", minLat: 31.4, maxLat: 32.3, minLng: -107.0, maxLng: -106.2 }, /* El Paso metro — the big NM box's rectangle swallows it otherwise */
  { code: "UT", minLat: 37.0, maxLat: 42.0, minLng: -114.05, maxLng: -109.04 },
  { code: "VT", minLat: 42.72, maxLat: 45.02, minLng: -73.44, maxLng: -71.46 },
  { code: "VA", minLat: 36.54, maxLat: 39.47, minLng: -83.68, maxLng: -75.24 },
  { code: "WA", minLat: 45.54, maxLat: 49.0, minLng: -124.85, maxLng: -116.92 },
  { code: "WV", minLat: 37.2, maxLat: 40.64, minLng: -82.64, maxLng: -77.72 },
  { code: "WI", minLat: 42.35, maxLat: 47.3, minLng: -93.0, maxLng: -86.7 },
  { code: "WY", minLat: 40.99, maxLat: 45.0, minLng: -111.06, maxLng: -104.05 }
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

/* List contents live in localStorage (data, not a setting). */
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
    /* Secure, like gate.js's cookie — the site is HTTPS-only (v0.1.75). */
    document.cookie = PREFS_COOKIE + "=" + encodeURIComponent(JSON.stringify(prefs)) +
      "; max-age=15552000; path=/; SameSite=Lax; Secure";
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
let shopList = store.get("list", []);
/* Quantity migration (v0.1.47): entries saved before quantities existed
   carry no qty — the shopper planned one of the food, so load as 1. */
shopList.forEach((c) => { if (!c.qty || !(c.qty >= 1)) c.qty = 1; });
/* Pointer-model migration (v0.1.84, Bill, 2026-12-16): a list entry
   points at pack data instead of copying it. Entries saved by older
   versions carry snapshots (product name, category line, the APL
   category index); convert the ones whose pointer is already known to
   pure pointer form here and save the list back. Entries whose number
   was lost before v0.1.83 (ref rewritten to browse indices) cannot be
   converted without the pack — resolveListExtras heals those from a
   unique name match first, then converts them the same way. */
if (migrateListPointers()) store.set("list", shopList);
if (!prefs.lang) prefs.lang = lang;   // persist the device-detected language
savePrefs();
/* The shopping list (Bill, 2026-12-14): revived from the cart that was
   shelved 2026-12-12, and renamed — it is a LIST, never a "cart".
   Clear-all bug, root-caused at revival: the old clear button's only
   path ran through window.confirm(), which is not implemented in some
   in-app browsers/webviews — there it returns false silently, no dialog
   appears, and the tap did nothing (Bill's 2026-12-12 report). The list
   view confirms inline in the page instead, so clearing works in every
   browser. The storage key moved "cart" -> "list"; the feature never
   shipped enabled, so no real user data exists under the old key. */
const dataCache = {};   // browse packs by state code
const aplPacks = {};    // per-state APL packs (loaded on first check)

function t(key, vars) {
  let s = (STR[lang] && STR[lang][key]) || STR.en[key] || key;
  if (vars) for (const k in vars) s = s.replaceAll("{" + k + "}", vars[k]);
  return s;
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function saveList() { store.set("list", shopList); updateListBadge(); }

const view = document.getElementById("view");

/* Semantic versioning (Bill, 2026-12-12): for now only the patch number
   moves — v0.1.13, v0.1.14, … The old sequential "v13"/"v14" labels map
   onto the patch position. */
const APP_VERSION = "v0.1.113";
/* Stage banner: on dev/test a fixed banner across the very top names the
   stage and carries the app version (Bill, 2026-12-17 — so the build on
   screen is identifiable at a glance). Production (STAGE "") renders no
   banner. Text follows the app's language; the version is APP_VERSION,
   the app's one version source — never a second copy. */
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
  b.textContent = t(STAGE === "test" ? "stageTest" : "stageDev") + " — " + APP_VERSION;
}
/* Desktop share strip (Bill, 2026-12-18): a wide-screen visitor is most
   likely on a desktop or laptop, where the app works but is not where
   it belongs — it is made for a phone, in the store. A slim strip
   under the header (below the stage banner when there is one) says so
   and offers a "Get it on your phone" panel for sending the app's
   address to the visitor's own phone: a QR code plus share links
   (the phone's share sheet where offered, text message, WhatsApp,
   email, copy link). styles.css shows the strip only at the wide
   breakpoint (900px — the same one the wide layout uses); the element
   is built on every screen and simply never displays on a phone.
   The QR code is drawn on the device by the vendored qrcode.js
   (kazuhikoarase qrcode-generator, MIT) — no image service and no
   network call, so it renders offline like everything else. The
   address shared here is ALWAYS the production site (SHARE_URL,
   coveredcart.com), never the stage on screen — Bill overruled the
   original this-stage design the same day (2026-12-18): a shared
   link should land on the top-level production site no matter which
   stage the visitor happens to be looking at, exactly like shareApp
   on the home screen. There is NO dismiss/close (Bill, 2026-12-18):
   once dismissed there would be no way to bring the strip back, and
   there is no reason to dismiss it — it always shows at wide widths.
   The "Get it on your phone" toggle only expands/collapses the share
   panel; that stays. */
let phoneStripOpen = false;
function phoneQrSvg(url) {
  if (typeof qrcode !== "function") return "";
  try {
    const qr = qrcode(0, "M");
    qr.addData(url);
    qr.make();
    return qr.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
  } catch (e) { return ""; }
}
function renderPhoneStrip() {
  let s = document.getElementById("phone-strip");
  if (!s) {
    s = document.createElement("div");
    s.id = "phone-strip";
    const head = document.querySelector(".sticky-head");
    if (head && head.nextSibling) document.body.insertBefore(s, head.nextSibling);
    else if (head) document.body.appendChild(s);
    else document.body.prepend(s);
  }
  const url = SHARE_URL;
  const msg = t("phoneShareText") + " " + url;
  const shareBtn = typeof navigator !== "undefined" && typeof navigator.share === "function"
    ? `<button type="button" class="phone-act" id="phone-share">${esc(t("phoneShareBtn"))}</button>` : "";
  s.innerHTML = `
  <div class="wrap phone-strip-in">
    <div class="phone-strip-row">
      <p class="phone-strip-line">📱 ${esc(t("phoneStripLine"))}</p>
      <button type="button" class="phone-act" id="phone-strip-toggle" aria-expanded="${phoneStripOpen ? "true" : "false"}" aria-controls="phone-panel">${esc(t("phoneStripBtn"))}</button>
    </div>
    <div class="phone-panel" id="phone-panel"${phoneStripOpen ? "" : " hidden"}>
      <div class="phone-panel-qr">
        <p class="phone-panel-label">${esc(t("phoneStripScan"))}</p>
        <div class="phone-qr">${phoneQrSvg(url)}</div>
        <p class="phone-url small">${esc(url)}</p>
      </div>
      <div class="phone-panel-links">
        ${shareBtn}
        <a class="phone-act" href="sms:?&body=${encodeURIComponent(msg)}">${esc(t("phoneSms"))}</a>
        <a class="phone-act" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${esc(t("phoneWhatsApp"))}</a>
        <a class="phone-act" href="mailto:?subject=${encodeURIComponent(t("phoneEmailSubject"))}&body=${encodeURIComponent(t("phoneShareText") + "\n" + url)}">${esc(t("phoneEmail"))}</a>
        <button type="button" class="phone-act" id="phone-copy">${esc(t("phoneCopy"))}</button>
        <p class="small phone-copy-note" id="phone-copy-note" role="status" aria-live="polite"></p>
      </div>
    </div>
  </div>`;
  document.getElementById("phone-strip-toggle").addEventListener("click", () => {
    phoneStripOpen = !phoneStripOpen;
    renderPhoneStrip();
  });
  const shareEl = document.getElementById("phone-share");
  if (shareEl) shareEl.addEventListener("click", async () => {
    try { await navigator.share({ title: "Covered Cart", text: t("phoneShareText"), url }); }
    catch (e) { /* the user closed the share sheet — nothing to do */ }
  });
  const copyEl = document.getElementById("phone-copy");
  if (copyEl) copyEl.addEventListener("click", () => copyPhoneLink());
}
async function copyPhoneLink() {
  const note = document.getElementById("phone-copy-note");
  const url = SHARE_URL;
  try {
    await navigator.clipboard.writeText(url);
    if (note) note.textContent = t("phoneCopied");
    return;
  } catch (e) { /* fall through to the legacy path */ }
  const inp = document.createElement("input");
  inp.value = url;
  inp.setAttribute("readonly", "");
  inp.style.position = "absolute";
  inp.style.left = "-9999px";
  document.body.appendChild(inp);
  inp.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) { /* no copy path at all */ }
  inp.remove();
  /* If every copy path failed, the note shows the address itself as
     plain selectable text (it is also printed under the QR code). */
  if (note) note.textContent = ok ? t("phoneCopied") : url;
}
const MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_ES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
/* Human-readable label for a data tag. Prefers a manifest "label"
   field when the data repo provides one; otherwise derives the date
   from the tag's import date (tags are import-YYYY-MM-DD-name).
   Manual month names — no Intl dependence in old webviews. Used by
   the About page's versions line (the footer dropped it, Bill
   2026-12-16). */
function dataLabelFor(tag) {
  if (dataManifestLabel) return dataManifestLabel;
  const m = String(tag).match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return String(tag); /* unexpected tag shape — stay honest */
  const d = new Date(+m[1], +m[2] - 1, +m[3]);
  if (isNaN(d.getTime())) return String(tag);
  return lang === "es"
    ? d.getDate() + " de " + MONTHS_ES[d.getMonth()] + " de " + d.getFullYear()
    : MONTHS_EN[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
}

/* The footer is fixed tight to the bottom of the screen (Bill,
   2026-12-16), so it leaves the flow — reserve exactly its height at
   the end of the page, or it would cover the last content. Its
   height varies with language, state and width, so measure the real
   element after its text is set, and again on resize/rotation. */
function syncFootSpace() {
  const foot = document.getElementById("foot");
  if (foot) document.body.style.paddingBottom = foot.offsetHeight + "px";
}
window.addEventListener("resize", syncFootSpace);

function setChrome() {
  document.documentElement.lang = lang;
  renderStageBanner();
  renderPhoneStrip();
  document.getElementById("lang-en").setAttribute("aria-pressed", lang === "en" ? "true" : "false");
  document.getElementById("lang-es").setAttribute("aria-pressed", lang === "es" ? "true" : "false");
  document.getElementById("foot-disclaimer").textContent = t("disclaimer");
  const aboutLink = document.getElementById("foot-about");
  if (aboutLink) aboutLink.textContent = t("aboutLink");
  const helpLink = document.getElementById("foot-help");
  if (helpLink) helpLink.textContent = t("helpLink");
  const pillLabel = document.getElementById("list-shortcut-label");
  if (pillLabel) pillLabel.textContent = t("myListShort");
  updateListBadge();
  syncFootSpace();
}
document.getElementById("lang-en").addEventListener("click", () => { lang = "en"; prefs.lang = lang; savePrefs(); setChrome(); route(); });
document.getElementById("lang-es").addEventListener("click", () => { lang = "es"; prefs.lang = lang; savePrefs(); setChrome(); route(); });

/* ------------------------------------------------------------- data */
async function loadBrowse(code) {
  if (dataCache[code]) return dataCache[code];
  dataCache[code] = await fetchPackJson(STATES[code].browseFile, validateBrowsePack);
  return dataCache[code];
}
async function loadApl(code) {
  code = code || stateCode;
  if (aplPacks[code]) return aplPacks[code];
  aplPacks[code] = await fetchPackJson("apl-" + code.toLowerCase() + ".json",
    (p, rel) => { validateAplPack(p, rel); if (p.stateCode !== code) throw new Error("APL state mismatch: " + rel); });
  return aplPacks[code];
}
/* Store-location packs (Bill, 2026-12-17): one per state, chain
   locations collected from OpenStreetMap by the data pipeline
   (wic-checker/build-store-locations.py) and published through
   CoveredCart/data like every other pack. Loaded through the same
   fetchPackJson path — data-repo URL with the in-repo copy as
   fallback — and matched on-device by suggestStoreFromLocation.
   A point is [chain, lat, lon] plus, where OpenStreetMap carries
   the store's own addr:* tags, a sparse 4th element with its street
   address (v0.1.113, Bill, 2026-12-18) — display only, so a shopper
   can recognize a suggested store; matching never uses it. */
const geoPacks = {};
async function loadGeoPack(code) {
  code = code || stateCode;
  if (geoPacks[code]) return geoPacks[code];
  geoPacks[code] = await fetchPackJson("stores-geo-" + code.toLowerCase() + ".json",
    (p, rel) => { validateGeoPack(p, rel); if (p.stateCode !== code) throw new Error("store-locations state mismatch: " + rel); });
  return geoPacks[code];
}
/* Strip spaces/padding so UPC-A, EAN-13 and the APL's padded codes match. */
function normalizeCode(raw) {
  const digits = String(raw || "").replace(/\D/g, "").replace(/^0+/, "");
  return digits || "0";
}
/* v0.1.77 (D8): join a pack's category and subcategory for display,
   dropping empty parts — one NM entry carries an empty "||" category,
   which rendered as a bare " • " separator on the verdict and in saved
   list details. Truncated source labels (VA's 20-char column) are a
   data-import issue, flagged for the next import; this only hides what
   is empty. */
function catLine(cat, sub) {
  return [cat, sub]
    .filter((p) => typeof p === "string" && p.trim().length > 0)
    .map((p) => p.trim())
    .join(" • ");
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
           categoryEs: pairEs[0], subcategoryEs: pairEs[1], cat: hit[1],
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
/* The footer is one shared component (static HTML in index.html, text
   set by setChrome) shown in full on EVERY view — Bill, 2026-12-16,
   superseding the 2026-12-14 home-only full footer. Nothing per-view
   shows or hides any part of it. */
/* Chooser-entry tracking (v0.1.111, Bill, 2026-12-18): a fresh
   location attempt fires on every ENTRY to the state or store
   chooser — and only on entry. route() clears each flag whenever
   the shopper is somewhere else, so leaving and coming back counts
   as a new entry, while a re-render that stays on the same chooser
   (no route change away) does not fire a second attempt. */
let stateChooserOpen = false;
let storeChooserOpen = false;
function route() {
  stopScan();
  const hash = location.hash.replace(/^#/, "") || "/";
  const parts = hash.split("/").filter(Boolean);
  if (parts[0] !== "state") stateChooserOpen = false;
  if (parts[0] !== "store") storeChooserOpen = false;
  /* Wide-screen layout (v0.1.44): home, browse and search use the full
     desktop width; every other view keeps a centered reading column.
     The class only has an effect at 900px and up (see styles.css) —
     phone rendering is untouched. */
  const wideLayout = parts.length === 0 || parts[0] === "browse" || parts[0] === "search";
  view.classList.toggle("layout-wide", wideLayout);
  document.getElementById("foot").classList.toggle("layout-wide", wideLayout);
  if (parts[0] !== "screen") scr = null; // leaving the screener starts it fresh next time
  /* v0.1.88: the standalone save view is retired — its instructions
     now live in About and Help, so old #/save bookmarks land on About
     (which, like Help, works with or without a state selected). */
  if (parts[0] === "save") { location.hash = "#/about"; return renderAbout(); }
  if (!stateCode && parts[0] !== "state" && parts[0] !== "about" && parts[0] !== "help") return renderState(true);
  if (parts.length === 0) return renderHome();
  if (parts[0] === "state") return renderState(false);
  /* States without barcode details (Tier 2) get no Check option at all
     (Bill, 2026-12-12) — the route bounces home. */
  if (parts[0] === "search") return renderSearch();
  if (parts[0] === "store") return renderStore();
  if (parts[0] === "helpers") return renderHelpers();
  if (parts[0] === "helper" && parts[1]) return renderHelper(parts[1]);
  if (parts[0] === "screen") return renderScreen();
  if (parts[0] === "register") return renderRegister();
  if (parts[0] === "declined") return renderDeclined(parts[1] === "show");
  /* v0.1.77 (G15): About works with or without a state selected. */
  if (parts[0] === "about") return renderAbout();
  /* v0.1.85: Help is About's sibling — same state-free treatment. */
  if (parts[0] === "help") return renderHelp();
  if (parts[0] === "check" && STATES[stateCode].tier !== 1) return renderHome();
  if (parts[0] === "check" && parts[1] === "type") return renderCheckTypes();
  if (parts[0] === "check") return renderCheck();
  if (parts[0] === "browse" && parts[1] != null) return renderGroupItems(+parts[1]);
  if (parts[0] === "browse") return renderBrowse();
  if (parts[0] === "item") return renderItem(+parts[1], +parts[2], parts[3] || "browse");
  if (parts[0] === "list") return renderList();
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
  const st = STATES[stateCode];
  const n = shopList.length;
  view.innerHTML = `
    <h1>${esc(t("tagline"))}</h1>
    ${detectedOnce ? `<div class="banner" role="status"><span class="grow">📍 ${esc(t("detected", { state: st.name }))}</span></div>` : ""}
    <div class="card where-card">
      <a class="where-half" href="#/state" aria-label="${esc(t("yourState"))}: ${esc(st.name)}. ${esc(t("change"))}">
        <span class="small muted">${esc(t("stateLabel"))}</span>
        <strong>${esc(stateBarName())}</strong>
        ${"" /* v0.1.110 (Bill, 2026-12-18): when the state on show came
             from automatic detection, a small muted "from your location"
             sits beside the state name — the automatic flows are silent,
             and without it nothing on screen says location was used at
             all. It rides the same one-render lifecycle as the banner
             above (detectedOnce is cleared below); a state the shopper
             picks by hand never carries it. */}
        ${detectedOnce ? `<span class="small muted">${esc(t("fromLocation"))}</span>` : ""}
      </a>
      <a class="where-half" href="#/store" aria-label="${esc(t("yourStore"))}: ${esc(currentStore() ? currentStore().name : t("anyStore"))}. ${esc(t("change"))}">
        <span class="small muted">${esc(t("storeLabel"))}</span>
        <strong>${esc(storeBarName())}</strong>
      </a>
    </div>
    <div class="home-grid">
    ${/* The list leads the home actions whenever it has anything on it
         (Bill, 2026-12-14 — "it should be at the top, if there is a
         shopping list"); empty, it keeps its usual place. Emitted in
         DOM order either way, so focus order matches the screen in the
         phone column and the wide grid alike. */
      n > 0 ? `<a class="btn hm-list" href="#/list"><span class="icon" aria-hidden="true">${LIST_MARK}</span><span>${esc(t("myList"))} (${n} ${esc(n === 1 ? t("item") : t("items"))})</span></a>` : ""}
    <a class="btn hm-browse" href="#/browse"><span class="icon" aria-hidden="true">🛒</span><span>${esc(t("browseFoods"))}<span class="sub">${esc(t("browseFoodsSub"))}</span></span></a>
    <a class="btn btn-primary hm-search" href="#/search"><span class="icon" aria-hidden="true">🔍</span><span>${esc(t("searchFoods"))}<span class="sub">${esc(t("searchFoodsSub"))}</span></span></a>
    ${st.tier === 1 ? `<a class="btn hm-check" href="#/check"><span class="icon" aria-hidden="true">📷</span><span>${esc(t("checkItem"))}<span class="sub">${esc(t("checkItemSub"))}</span></span></a>` : ""}
    ${"" /* No list row at all when the list is empty (Bill, 2026-12-14): the row only exists — at the top — when there is a list. */}
    <a class="slim-row hm-helpers" href="#/helpers"><span class="icon" aria-hidden="true">${CALC_GLYPH}</span><span>${esc(t("helpersTitle"))}<span class="sub">${esc(t("helpersLinkSub"))}</span></span><span class="chev" aria-hidden="true">›</span></a>
    <a class="slim-row hm-register" href="#/register"><span class="icon" aria-hidden="true">🧾</span><span>${esc(t("registerTitle"))}<span class="sub">${esc(t("registerLinkSub"))}</span></span><span class="chev" aria-hidden="true">›</span></a>
    <p class="screen-link-wrap hm-screen"><a class="link-btn" href="#/screen">${esc(t("screenLink"))}</a></p>
    <button type="button" class="slim-row hm-share" id="share-btn"><span class="icon" aria-hidden="true">📤</span><span>${esc(t("shareBtn"))}<span class="sub">${esc(t("shareSub"))}</span></span></button>
    <div id="share-note" class="small hm-note" role="status" aria-live="polite"></div>
    <div id="save-slot" class="hm-save">${saveCardHtml()}</div>
    </div>`;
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
    .concat(STORES
      .filter((s) => storeAppliesTo(s, stateCode))
      .sort((a, b) => a.name.localeCompare(b.name, lang))
      .map((s) => `<button type="button" class="state-row" data-store="${esc(s.id)}"${s.id === storeId ? " aria-current=\"true\"" : ""}>
      <span class="state-name">${esc(s.name)}</span>
      ${s.id === storeId ? `<span class="state-check" aria-hidden="true">✓</span>` : ""}
    </button>`)).join("");
  view.innerHTML = `
    <h1>${esc(t("pickStore"))}</h1>
    <p class="muted">${esc(t("storeNote"))}</p>
    <p class="small muted">${esc(t("storeWicNote"))}</p>
    <p id="store-geo-disclosure" class="small muted" style="margin:6px 0 0">${esc(t("storeGeoDisclosure"))}</p>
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
  focusTitle();
  /* Automatic store suggestion (Bill, 2026-12-18; fresh on every
     entry, v0.1.111): no button — on ENTRY to this chooser the app
     simply tries the location on its own, whether or not a store
     choice is already saved. Success fills the suggestion box above
     the picker; the saved store stays selected unless the shopper
     taps a suggestion or another store. Any failure shows nothing
     at all, and the picker below is just there, unchanged. A
     re-render that never left this step does not fire again. */
  if (!storeChooserOpen) { storeChooserOpen = true; suggestStoreFromLocation(); }
}

/* Store names as map data spells them -> our store list. */
const STORE_NAME_PATTERNS_BUILTIN = [
  ["walmart", "walmart"], ["kroger", "kroger"], ["mariano", "kroger"], ["pick 'n save", "kroger"],
  ["pick n save", "kroger"], ["dillons", "kroger"], ["baker's", "kroger"], ["bakers", "kroger"],
  ["schnucks", "schnucks"], ["meijer", "meijer"], ["hy-vee", "hyvee"], ["hyvee", "hyvee"],
  ["target", "target"], ["aldi", "aldi"], ["dollar general", "dollargeneral"], ["iga", "independent"],
  ["cub foods", "cub"], ["cub", "cub"], ["coborn", "coborns"], ["cash wise", "coborns"],
  ["giant eagle", "gianteagle"], ["food lion", "foodlion"], ["food city", "foodcity"], ["harps", "harps"],
  ["giant food", "giantfood"], ["giant", "giantfood"], ["king soopers", "kroger"], ["city market", "kroger"],
  ["harris teeter", "kroger"], ["safeway", "safeway"], ["albertsons", "safeway"], ["crest", "cresthomeland"],
  ["homeland", "cresthomeland"], ["rouses", "rouses"], ["winn-dixie", "winndixie"], ["winn dixie", "winndixie"],
  ["weis", "weis"], ["shoprite", "shoprite"], ["shop rite", "shoprite"], ["wegmans", "wegmans"],
  ["hornbacher", "coborns"],
];
let STORE_NAME_PATTERNS = STORE_NAME_PATTERNS_BUILTIN;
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

/* Automatic location suggestion (Bill, 2026-12-12; on-device since
   2026-12-17; automatic since 2026-12-18; fresh on every chooser
   entry since v0.1.111): there is no "Use my location" button
   anymore (Bill, 2026-12-18) — when the shopper enters the store
   step, the app simply tries the location on its own, whether or
   not a store is already saved. The match runs against the store locations
   bundled in the state's data pack — OpenStreetMap data collected
   ahead of time by the data pipeline, matched entirely on the
   phone. On success the two closest stores appear above the picker
   under a question ("Is it one of these two stores?") — never a
   claim that the shopper IS at a store — and the shopper always
   confirms; the store is never set silently, and ignoring the
   suggestion leaves the ordinary picker exactly as it is. On ANY
   failure — denied, unavailable, no fix in the window, a fix too
   imprecise to trust, the pack not loading, no applicable store in
   the pack — nothing is shown and no message appears; the picker
   is simply there. The coordinates are never sent anywhere and
   never stored — only the store the shopper confirms is kept, and
   the disclosure above the picker (storeGeoDisclosure) says so.
   State detection likewise stays fully on-device (STATE_BOXES).
   The live Overpass lookup this replaced was retired 2026-12-17:
   from a phone on a carrier network every public Overpass server
   could time out at once. */
let suggestInFlight = false;
async function suggestStoreFromLocation() {
  if (suggestInFlight) return;
  if (!navigator.geolocation) return;
  if (!document.getElementById("store-suggest")) return;
  suggestInFlight = true;
  try {
    /* Best-fix collection (Bill, 2026-12-18): take two or three
       fixes within a two-to-three second window and use the most
       accurate one — the lookup felt slow at the old length, so the
       window is now 3 seconds and collection also stops once 3
       fixes have arrived, or early once a fix is good to 50 m.
       (The 8 second window was the 2026-12-17 parking-lot design,
       superseded on time; a single coarse fix is still not trusted
       alone, so whatever fixes arrive are compared, and the
       accuracy gate below stays.) Precise Location does not have
       to be on for this to help. */
    let pos = null;
    await new Promise((done) => {
      let watchId = null;
      let finished = false;
      let fixCount = 0;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (watchId != null) navigator.geolocation.clearWatch(watchId);
        done();
      };
      const timer = setTimeout(finish, 3000);
      try {
        watchId = navigator.geolocation.watchPosition(
          (p) => {
            fixCount++;
            if (!pos || (p.coords.accuracy || Infinity) < (pos.coords.accuracy || Infinity)) pos = p;
            if ((p.coords.accuracy && p.coords.accuracy <= 50) || fixCount >= 3) finish();
          },
          () => { /* Errors during a watch are not final — a later fix
                     may still arrive before the window closes; a
                     denial simply means no fix ever does, and the
                     flow ends silently either way. */ },
          { enableHighAccuracy: true, timeout: 3000, maximumAge: 0 });
      } catch (e) { finish(); }
    });
    if (!pos) return;
    const { latitude, longitude, accuracy } = pos.coords;
    /* The accuracy gate stays (Bill, 2026-12-17): a fix coarser than
       1000 m is not trusted to name the closest stores — but where
       the old button flow showed an "imprecise" message, the
       automatic flow simply shows nothing. */
    if (accuracy && accuracy > 1000) return;
    /* Bundled locations (Bill, 2026-12-17): load the selected state's
       store-location pack through the same data path as every other
       pack and match on-device, nearest location per chain. Two
       closest stores (Bill, 2026-12-18): there is NO distance cap —
       the suggestions are simply the two nearest applicable stores,
       wherever the shopper is, with truthful distance labels even
       at long range. A pack that cannot be loaded at all, or one
       holding no applicable store, ends the flow silently, like
       every other failure. Suggestions stay confirm-only. */
    let geoPack;
    try {
      geoPack = await loadGeoPack(stateCode);
    } catch (e) { return; }
    const found = [];
    for (const pt of geoPack.points) {
      /* The address (pt[3], when the point carries one) rides along
         with the point it belongs to, so the nearest-per-chain pick
         below keeps the NEAREST location's address. Display only. */
      found.push({ id: pt[0], dist: distMeters(latitude, longitude, pt[1], pt[2]), addr: pt[3] || null });
    }
    const byChain = new Map();
    for (const f of found) if (!byChain.has(f.id) || f.dist < byChain.get(f.id).dist) byChain.set(f.id, f);
    const matches = [...byChain.values()]
      .filter((f) => storeAppliesTo(STORES.find((x) => x.id === f.id), stateCode))
      .sort((a, b) => a.dist - b.dist).slice(0, 2);
    if (!matches.length) return;
    /* The view may have been re-rendered while the fix was being
       collected — write into the suggestion box on screen now, or
       not at all. */
    const box = document.getElementById("store-suggest");
    if (!box) return;
    box.innerHTML = `<h2>${esc(t(matches.length === 1 ? "storeSuggestOne" : "storeSuggestTwo"))}</h2>` +
    /* v0.1.110 (Bill, 2026-12-18): the same "from your location"
       attribution under the question, so the shopper can see why
       these stores appeared. */
    `<p class="small muted">${esc(t("fromLocation"))}</p>` + matches.map((m) => {
      const s = STORES.find((x) => x.id === m.id);
      /* v0.1.113 (Bill, 2026-12-18): the store's street address as
         its own line under the store name, when the point carries
         one — a shopper choosing between two nearby stores can tell
         which is theirs. No address in the data, no line: the card
         renders exactly as before. The address is data, not a UI
         string, so it needs no translation. */
      return `<button type="button" class="btn btn-primary" data-suggest="${esc(m.id)}">
        <span class="icon" aria-hidden="true">📍</span><span>${esc(s ? s.name : m.id)}${m.addr ? `<span class="sub">${esc(m.addr)}</span>` : ""}<span class="sub">${esc(distLabel(m.dist))} ${esc(t("away"))}</span></span></button>`;
    }).join("");
    box.querySelectorAll("[data-suggest]").forEach((b) =>
      b.addEventListener("click", () => {
        storeId = b.getAttribute("data-suggest");
        prefs.store = storeId;
        savePrefs();
        location.hash = "#/";
      }));
  } finally {
    suggestInFlight = false;
  }
}

/* ------------------------------------------------------------- state select */
function renderState(firstRun) {
  const codes = Object.keys(STATES).sort((a, b) => STATES[a].name.localeCompare(STATES[b].name));
  const rows = codes.map((code) => {
    const st = STATES[code];
    const cur = code === stateCode;
    return `<button type="button" class="state-row" data-code="${esc(code)}"${cur ? " aria-current=\"true\"" : ""}>
      <span class="state-name">${esc(st.name)}</span>
      <span class="badge ${st.tier === 1 ? "badge-t1" : "badge-t2"}">${esc(t(st.tier === 1 ? "tierShort1" : "tierShort2"))}</span>
      ${cur ? `<span class="state-check" aria-hidden="true">✓</span>` : ""}
    </button>`;
  }).join("");
  view.innerHTML = `
    <h1>${esc(firstRun ? t("pickStateFirst") : t("pickState"))}</h1>
    <label class="fld"><span>${esc(t("searchStates"))}</span>
      <input type="search" id="state-search" autocomplete="off" placeholder="${esc(t("searchStates"))}"></label>
    <p class="small muted">${esc(t("storeGeoDisclosure"))}</p>
    <div id="state-suggest"></div>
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
  view.querySelectorAll("[data-code]").forEach((r) =>
    r.addEventListener("click", () => pickState(r.getAttribute("data-code"), false)));
  focusTitle();
  /* Automatic state detection (Bill, 2026-12-18; fresh on every
     entry, v0.1.111): no button — on ENTRY to this chooser the app
     simply tries the location on its own, whether or not a state
     is already saved. With no state saved, success picks the state
     (the home banner then offers Change if it is wrong). With a
     state saved, success NEVER switches it: the detected state is
     offered as a suggestion pinned above the picker (see
     detectState), and only a tap on it changes the state. Any
     failure is silent and the picker is simply there. A re-render
     that never left this step does not fire again. */
  if (!stateChooserOpen) { stateChooserOpen = true; detectState(); }
}

function pickState(code, wasDetected) {
  stateCode = code;
  prefs.state = code;
  /* A store that does not operate in the newly selected state cannot
     stay selected — reset to Any store (Bill, 2026-12-14). */
  if (storeId && !storeAppliesTo(currentStore(), code)) {
    storeId = "";
    prefs.store = "";
  }
  detectedOnce = !!wasDetected;
  prefs.detected = detectedOnce;
  savePrefs();
  warmStatePacks(code);
  setChrome();
  location.hash = "#/";
  if ((location.hash || "#/") === "#/") route();
}

/* Automatic state detection (Bill, 2026-12-18; fresh on every
   chooser entry, v0.1.111): attempted on entry to the state step —
   there is no button and there are no outcome messages. A fix that
   lands inside a state box: with NO state saved yet, it picks that
   state; with a state ALREADY saved, it never switches anything —
   the detected state is pinned above the picker as a suggestion
   carrying the fromLocation note, and only the shopper's tap on it
   calls pickState(code, true). A fix in the already-saved state
   shows no suggestion at all. Denial, unavailability, timeout, or
   a fix outside every box all end silently with the picker simply
   there. Coordinates are used here only; never stored or sent. */
let detectStateInFlight = false;
function detectState() {
  if (detectStateInFlight) return;
  if (!navigator.geolocation) return;
  detectStateInFlight = true;
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      detectStateInFlight = false;
      const { latitude, longitude } = pos.coords; // used here only; never stored or sent
      /* Nearest box center wins where the rough boxes overlap (state
         borders) — first-match would be arbitrary there. */
      let sbox = null, bestDist = Infinity;
      for (const b of STATE_BOXES) {
        if (latitude < b.minLat || latitude > b.maxLat || longitude < b.minLng || longitude > b.maxLng) continue;
        const dLat = latitude - (b.minLat + b.maxLat) / 2;
        const dLng = longitude - (b.minLng + b.maxLng) / 2;
        const dist = dLat * dLat + dLng * dLng;
        if (dist < bestDist) { bestDist = dist; sbox = b; }
      }
      if (!sbox || !STATES[sbox.code]) return;
      if (!stateCode) { pickState(sbox.code, true); return; }
      if (sbox.code === stateCode) return;
      /* Saved-state case: suggestion only, never a switch. The view
         may have moved on while the fix was collected — write into
         the suggestion box on screen now, or not at all. */
      const sug = document.getElementById("state-suggest");
      if (!sug) return;
      const st = STATES[sbox.code];
      sug.innerHTML = `<div class="state-list"><button type="button" class="state-row state-suggest-row" data-suggest-state="${esc(sbox.code)}">
      <span class="state-name">${esc(st.name)}</span>
      <span class="small muted">${esc(t("fromLocation"))}</span>
      <span class="badge ${st.tier === 1 ? "badge-t1" : "badge-t2"}">${esc(t(st.tier === 1 ? "tierShort1" : "tierShort2"))}</span>
    </button></div>`;
      sug.querySelectorAll("[data-suggest-state]").forEach((b) =>
        b.addEventListener("click", () => pickState(b.getAttribute("data-suggest-state"), true)));
    },
    () => { detectStateInFlight = false; /* any failure is silent — the picker is simply there */ },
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
  /* Live check (v0.1.87): the same check runs as the shopper types —
     see onCodeInput. The button above stays exactly as it was. */
  document.getElementById("code-input").addEventListener("input", onCodeInput);
  if (pendingCode) {
    const code = pendingCode;
    pendingCode = null;
    document.getElementById("code-input").value = code;
    runILCheck(code);
  }
  focusTitle();
}

/* Live check (v0.1.87, Bill 2026-12-16): Check an Item answers as the
   shopper types, under one hard rule — NEVER a verdict for a partial
   number. A verdict may appear only when the number is COMPLETE, where
   complete means exactly the inputs for which the button flow
   (runILCheck) has a determinate answer:
   - "hit": the digits match a barcode in the state's list;
   - "plu": a 4–5 digit sticker number (the button flow's produce
     answer) that cannot still grow into a listed barcode;
   - "miss": a full-length barcode (12–13 digits, the lengths the
     button flow accepts for its not-on-the-list answer) that is not
     on the list and cannot still grow into a listed one.
   The growth test is what keeps the rule honest mid-typing: the first
   digits of the bagels barcode (1111, 11110, …) are PLU-length, but
   hundreds of listed barcodes start with them, so they are partial,
   not PLUs. A sticker number like 4011 begins no listed barcode, so
   it is complete the moment it is typed. Every other length (1–3,
   6–11, 14+) is partial: the live path stays neutral — no verdict, no
   "not covered" language, not even the button flow's wrong-length
   notes; those remain one tap away on the button, unchanged. */
const CHECK_DEBOUNCE_MS = 300;
let checkDebounce = null;
let checkLiveSeq = 0;

function codeCouldGrow(pack, norm) {
  for (const code of Object.keys(pack.codes)) {
    if (code.length > norm.length && code.startsWith(norm)) return true;
  }
  return false;
}

function checkCompleteness(pack, digits) {
  if (!digits) return null;
  if (lookupIL(pack, digits)) return "hit";
  const norm = normalizeCode(digits);
  if (digits.length >= 4 && digits.length <= 5) {
    return codeCouldGrow(pack, norm) ? null : "plu";
  }
  if (digits.length >= 12 && digits.length <= 13) {
    return codeCouldGrow(pack, norm) ? null : "miss";
  }
  return null;
}

/* Every keystroke first returns the result area to neutral (a verdict
   on screen belongs to the number that produced it, and the digits
   just changed), then schedules one evaluation for when typing
   pauses. The evaluation re-reads the input and hands COMPLETE
   numbers to the very same runILCheck the button calls, so a live
   answer and a button answer can never disagree. */
function onCodeInput() {
  const out = document.getElementById("check-result");
  if (out) out.innerHTML = "";
  const err = document.getElementById("check-error");
  if (err) err.textContent = "";
  checkLiveSeq++;
  if (checkDebounce) { clearTimeout(checkDebounce); checkDebounce = null; }
  const input = document.getElementById("code-input");
  if (!input || !String(input.value || "").replace(/\D/g, "")) return;
  const seq = checkLiveSeq;
  checkDebounce = setTimeout(() => {
    checkDebounce = null;
    liveCheck(input, seq);
  }, CHECK_DEBOUNCE_MS);
}

async function liveCheck(input, seq) {
  if (seq !== checkLiveSeq) return;
  if (document.getElementById("code-input") !== input) return;
  const raw = input.value;
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return;
  let pack;
  try { pack = await loadApl(); } catch (e) { return; } // neutral; the button surfaces load errors
  if (seq !== checkLiveSeq) return;
  if (document.getElementById("code-input") !== input || input.value !== raw) return;
  if (!checkCompleteness(pack, digits)) return;
  runILCheck(raw);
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
  if (hit) {
    out.innerHTML = `
      <div class="verdict verdict-yes">
        <span class="vicon" aria-hidden="true">✅</span>
        <span class="vtitle">${esc(t("yesTitle"))}</span>
        <p class="big" style="margin:4px 0"><strong>${esc(hit.description)}</strong></p>
        ${isStoreBrand(hit.description) ? `<p style="margin:4px 0">⭐ ${esc(t("storeBrandTag", { store: currentStore().name }))}</p>` : ""}
        <p style="margin:4px 0">${esc(catLine(lang === "es" ? hit.categoryEs : hit.category, lang === "es" ? hit.subcategoryEs : hit.subcategory))}</p>
        ${hit.sizeRule ? `<p class="size-rule" style="margin:4px 0">📏 ${esc(t("sizeRule"))} ${esc(hit.sizeRule)}</p>` : ""}
        <p class="small" style="margin:4px 0">${esc(t("yesBasis", { state: pack.state, date: pack.sourceDate }))} ${esc(t("registerFinal"))}</p>
      </div>
      <button type="button" class="btn btn-primary" id="add-hit">${LIST_MARK} ${esc(t("addToList"))}</button>
      <a class="btn btn-small" href="#/register">${esc(t("checkOutTipsBtn"))}</a>`;
    const addHit = document.getElementById("add-hit");
    if (addHit) addHit.addEventListener("click", (e) => {
      /* Pointer model (v0.1.84): the entry stores only the number it
         matched — the APL pack's key for this product — plus the
         shopper's own data (verdict, quantity, state). The product
         name, category line, and barcode line are all read back from
         the pack when the list renders; nothing about the product is
         copied into the entry. */
      addToList({ verdict: "yes", qty: 1, st: stateCode, ref: { kind: "apl", code: normalizeCode(digits) } });
      e.target.textContent = t("added");
    });
    return;
  }
  /* Miss. Before showing any verdict, work out WHY it most likely missed
     (UX review, 2026-12-14): a 4–5 digit number is a produce PLU, which
     is not a barcode at all and must never get the red ❌; a number whose
     length is wrong for a UPC is most likely a typing slip, so say that
     instead of "not covered." Only a full-length barcode that truly is
     not in the list earns the ❌ — and even that screen gets an exit:
     covered foods whose numbers start the same way. */
  const isPlu = digits.length >= 4 && digits.length <= 5;
  if (isPlu) {
    out.innerHTML = `
      <div class="verdict verdict-check">
        <span class="vicon" aria-hidden="true">🍎</span>
        <span class="vtitle">${esc(t("produceTitle"))}</span>
        <p style="margin:4px 0">${esc(t("produceBody"))}</p>
        <p class="small" style="margin:4px 0">${esc(t("youTyped", { code: digits }))}</p>
      </div>
      <a class="btn btn-primary" href="#/helper/produce">${esc(t("produceHelperBtn"))}</a>
      <a class="btn btn-small" href="#/browse">🛒 ${esc(t("noBrowse"))}</a>`;
    return;
  }
  /* v0.1.75: 7-8 digit codes are real barcodes (UPC-E, EAN-8) — the
     scanner reads them — but this build cannot expand or match them.
     Say that honestly instead of implying a typo (adjudicated fix G5). */
  if (digits.length >= 7 && digits.length <= 8) {
    out.innerHTML = `
      <div class="verdict verdict-check">
        <span class="vicon" aria-hidden="true">⚠️</span>
        <span class="vtitle">${esc(t("codeShortTitle"))}</span>
        <p style="margin:4px 0">${esc(t("codeShortNote"))}</p>
        <p class="small" style="margin:4px 0">${esc(t("youTyped", { code: digits }))} ${esc(t("registerFinal"))}</p>
      </div>
      <a class="btn btn-small" href="#/browse">🛒 ${esc(t("noBrowse"))}</a>`;
    return;
  }
  if (digits.length < 12 || digits.length > 13) {
    out.innerHTML = `
      <div class="verdict verdict-check">
        <span class="vicon" aria-hidden="true">⚠️</span>
        <span class="vtitle">${esc(t("codeLengthTitle"))}</span>
        <p style="margin:4px 0">${esc(t("codeLengthNote", { n: digits.length }))}</p>
        <p class="small" style="margin:4px 0">${esc(t("youTyped", { code: digits }))} ${esc(t("registerFinal"))}</p>
      </div>
      <a class="btn btn-small" href="#/browse">🛒 ${esc(t("noBrowse"))}</a>`;
    return;
  }
  const close = similarByCode(pack, digits);
  out.innerHTML = `
    <div class="verdict verdict-no">
      <span class="vicon" aria-hidden="true">❌</span>
      <span class="vtitle">${esc(t("noTitle", { state: pack.state }))}</span>
      <p style="margin:4px 0">${esc(t("noSub", { state: pack.state, date: pack.sourceDate }))}</p>
      <p class="small" style="margin:4px 0">${esc(t("youTyped", { code: digits }))} ${esc(t("registerFinal"))}</p>
    </div>
    ${close.length ? `<h2>${esc(t("closeNumbersTitle"))}</h2>
    <p class="small muted">${esc(t("closeNumbersSub"))}</p>
    <div class="state-list">${close.map(resultRow).join("")}</div>` : ""}
    <button type="button" class="btn" id="add-miss">${LIST_MARK} ${esc(t("addToList"))}</button>
    <a class="btn btn-primary" href="#/browse">🛒 ${esc(t("noBrowse"))}</a>
    <button type="button" class="btn" id="declined-btn">🧾 ${esc(t("couldntBuyBtn"))}</button>`;
  const addMiss = document.getElementById("add-miss");
  if (addMiss) addMiss.addEventListener("click", (e) => {
    addToList({ name: "Barcode " + digits, detail: t("noTitle", { state: pack.state }), verdict: "no", qty: 1, st: stateCode });
    e.target.textContent = t("added");
  });
  out.querySelectorAll("[data-code]").forEach((r) =>
    r.addEventListener("click", () => goCheckWithCode(r.getAttribute("data-code"))));
  const decBtn = document.getElementById("declined-btn");
  if (decBtn) decBtn.addEventListener("click", () => {
    pendingDeclinedCode = digits;
    location.hash = "#/declined";
  });
}

/* Covered foods whose barcode numbers start the same way as the typed
   one. A bare barcode carries no name to match (Search matches names),
   so the honest equivalent for a ❌ is the number family: sizes of the
   same food from the same maker usually share their first digits, and
   the wrong-size twin is the most common real near-miss. Requires at
   least 5 shared leading digits so the list stays meaningful. */
function similarByCode(pack, digits) {
  const target = normalizeCode(digits);
  if (target.length < 6) return [];
  let best = [];
  let bestLen = 4;
  for (const [code, v] of Object.entries(pack.codes)) {
    let p = 0;
    while (p < code.length && p < target.length && code[p] === target[p]) p++;
    if (p > bestLen) {
      bestLen = p;
      best = [{ code, desc: v[0], cat: pack.cats[v[1]], catEs: pack.catsEs ? pack.catsEs[v[1]] : null }];
    } else if (p === bestLen && p >= 5 && best.length < 40) {
      best.push({ code, desc: v[0], cat: pack.cats[v[1]], catEs: pack.catsEs ? pack.catsEs[v[1]] : null });
    }
  }
  return bestLen >= 5 ? best.slice(0, 5) : [];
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

/* Live search (v0.1.87, Bill 2026-12-16): results update as the
   shopper types, ~200 ms after the last keystroke. The button runs
   the very same runSearch immediately, so a live answer and a button
   answer are the same answer. Only the results box is ever rewritten
   — the input keeps focus — and the box is aria-live="polite", so
   screen readers hear one settled update per pause, not a letter-by-
   letter narration. Clearing the box restores the empty pre-search
   state (runSearch with no query). If a pack is not loaded yet,
   runSearch loads it the same way the button path does and then
   applies the pending query. */
const SEARCH_DEBOUNCE_MS = 200;
let searchDebounce = null;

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
  if (input) {
    input.addEventListener("input", () => {
      if (searchDebounce) clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        searchDebounce = null;
        runSearch(input.value.trim());
      }, SEARCH_DEBOUNCE_MS);
    });
    input.focus();
  }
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
   lists, so a shopper can filter to what their store actually carries.
   The list itself is dataset content now (Bill, 2026-12-14): the live
   copy is stores.json in CoveredCart/data, loaded by loadStores(); this
   built-in copy (with each chain's operating states) is the fallback. */
const STORES_BUILTIN = [
  { id: "walmart", name: "Walmart", brands: ["Great Value", "Marketside", "Equate"], states: ["all"] },
  { id: "kroger", name: "Kroger, Mariano's, Pick 'n Save, Dillons, Baker's", short: "Kroger", brands: ["Kroger", "Simple Truth", "Private Selection"], states: ["AR", "CO", "IL", "IN", "KS", "KY", "MD", "MI", "MO", "MS", "NC", "NE", "OH", "TN", "VA", "WI", "WV", "WY"] },
  { id: "schnucks", name: "Schnucks", brands: ["Schnucks"], states: ["IL", "IN", "MO"] },
  { id: "meijer", name: "Meijer", brands: ["Meijer", "True Goodness"], states: ["IL", "IN", "KY", "MI", "OH", "WI"] },
  { id: "hyvee", name: "Hy-Vee", brands: ["Hy-Vee", "That's Smart"], states: ["IA", "IL", "IN", "KS", "MN", "MO", "NE", "SD", "WI"] },
  { id: "target", name: "Target", brands: ["Market Pantry", "Good & Gather", "Favorite Day"], states: ["all"] },
  { id: "aldi", name: "Aldi", brands: ["Millville", "Friendly Farms", "Happy Farms", "Simply Nature", "Baker's Corner"], states: ["all"] },
  { id: "dollargeneral", name: "Dollar General", short: "Dollar Gen.", brands: ["Clover Valley"], states: ["all"] },
  { id: "independent", name: "IGA & local stores", short: "IGA", brands: ["IGA", "Food Club", "Essential Everyday", "Our Family", "Best Choice", "Always Save"], states: ["all"] },
  { id: "cub", name: "Cub Foods", brands: ["Cub", "Essential Everyday", "Wild Harvest"], states: ["MN"] },
  { id: "coborns", name: "Coborn's & Cash Wise", short: "Coborn's", brands: ["Coborn's", "Cash Wise"], states: ["MN", "ND", "SD", "WI"] },
  { id: "gianteagle", name: "Giant Eagle", brands: ["Giant Eagle", "Nature's Basket"], states: ["IN", "MD", "OH", "PA", "WV"] },
  { id: "foodlion", name: "Food Lion", brands: ["Food Lion", "Nature's Promise", "Taste of Inspirations"], states: ["KY", "MD", "NC", "PA", "TN", "VA", "WV"] },
  { id: "giantfood", name: "Giant Food", brands: ["Giant", "Nature's Promise"], states: ["MD", "PA", "VA", "WV"] },
  { id: "foodcity", name: "Food City", brands: ["Food City"], states: ["KY", "TN", "VA"] },
  { id: "harps", name: "Harps", brands: ["Harps", "Best Choice", "Always Save"], states: ["AR", "KS", "MO", "OK"] },
  { id: "safeway", name: "Safeway & Albertsons", short: "Safeway", brands: ["Signature Select", "O Organics", "Lucerne", "Open Nature"], states: ["CO", "MD", "SD", "VA", "WY"] },
  { id: "cresthomeland", name: "Crest & Homeland", short: "Crest", brands: ["Crest", "Homeland", "Best Choice", "Always Save"], states: ["OK"] },
  { id: "rouses", name: "Rouses", brands: ["Rouses"], states: ["LA", "MS"] },
  { id: "winndixie", name: "Winn-Dixie", brands: ["Winn-Dixie", "Winn Dixie", "SE Grocers"], states: ["LA", "MS"] },
  { id: "weis", name: "Weis Markets", short: "Weis", brands: ["Weis"], states: ["MD", "PA", "VA", "WV"] },
  { id: "shoprite", name: "ShopRite", brands: ["ShopRite", "Bowl & Basket"], states: ["MD", "PA"] },
  { id: "wegmans", name: "Wegmans", brands: ["Wegmans"], states: ["MD", "NC", "PA", "VA"] },
];
let STORES = STORES_BUILTIN;
let storeId = prefs.store || "";
function currentStore() { return STORES.find((s) => s.id === storeId) || null; }
/* Home State/Store bar short forms (Bill, 2026-12-14 — "if a state name
   or store name is really really long abbreviate it in the main page").
   Display-only: these feed ONLY the two value texts in the home
   where-bar. The pickers, the aria-labels, the stored selection and
   every other page keep the full names.
   Thresholds set by measuring the real bar at phone width (390px,
   v0.1.54 verification): a value gets about 115px next to its label
   when the other cell is also wide, and the longest everyday values
   measure "South Dakota" 115px, "Dollar General" 122px, ES
   "Cualquier tienda" 140px. Pairings past that budget ellipsized
   mid-word — "South Dak…" / "Dollar Gen…" — which is exactly what
   this rule exists to prevent.
   States: a name of 12+ characters shows the USPS code (the STATES
   key) instead. At 12, South Dakota already overflows in Spanish
   next to "Cualquier tienda", and in English next to Dollar General.
   Everyday names stay spelled out: Illinois (8), Minnesota (9),
   Washington and California (10), Mississippi and Connecticut (11).
   The 12+ group: South Dakota, North Dakota, Pennsylvania, Rhode
   Island (12), West Virginia, Massachusetts, New Hampshire (13),
   the Carolinas (14), District of Columbia (20).
   Stores: a name of 14+ characters shows the chain's `short` form
   where one is defined in STORES: Dollar General (14, the longest
   single chain name) becomes "Dollar Gen.", and the three composite
   banner lists — the Kroger bundle (49), Coborn's & Cash Wise (20),
   IGA & local stores (18) — shorten to their lead, recognizable
   banner. The next longest chain, Giant Eagle (11), stays whole.
   "Any store" / "Cualquier tienda" (9/16) are untouched: the ES
   value is not a chain name, so the store rule never applies to it,
   and it fits in full once long state names are coded. No ellipsis
   is used by this rule — the only shortened forms are the state
   codes and the `short` names above. A future long chain with no
   `short` defined keeps its full name and the bar's existing
   ellipsis backstop. */
function stateBarName() {
  const st = STATES[stateCode];
  if (!st) return "";
  return st.name.length >= 12 ? stateCode : st.name;
}
function storeBarName() {
  const s = currentStore();
  if (!s) return t("anyStore");
  return s.name.length >= 14 && s.short ? s.short : s.name;
}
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

/* Search matching (v0.1.81): a multi-word query matches when EVERY word
   appears somewhere in the item's searchable text — the words no longer
   have to sit side by side as one phrase, or even in the same field
   ("Kroger yogurt" = the brand Kroger + the food yogurt). Matching is
   case-insensitive and accent-insensitive, so Spanish words match with
   or without their accents ("yógur" finds "yogur"). A whole-phrase hit
   still ranks first; it is no longer required. */
function normSearchText(s) {
  return String(s == null ? "" : s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function searchTokens(q) {
  return normSearchText(q).split(/\s+/).filter(Boolean);
}
function tokensAllIn(text, tokens) {
  return tokens.every((tk) => text.includes(tk));
}
/* The rank CORES work on precomputed normalized text (v0.1.87): live
   search re-runs the scan on every keystroke, so the pack's strings
   are normalized ONCE — when its search index is built, below — and
   each keystroke only scans the ready strings. The field-based
   wrappers under them keep the v0.1.81 semantics as the reference
   form and delegate to the same cores, so the indexed scan and the
   reference form can never drift apart. */
/* Barcode-list (APL) entry rank: 2 = the whole phrase is in the product
   description, 1 = every word appears across description + category
   (EN + ES), 0 = no match. */
function aplRankCore(dNorm, allNorm, tokens, phrase) {
  if (phrase && dNorm.includes(phrase)) return 2;
  return tokensAllIn(allNorm, tokens) ? 1 : 0;
}
function aplSearchRank(desc, cat, catEs, tokens, phrase) {
  const d = normSearchText(desc);
  return aplRankCore(d, d + " " + normSearchText(cat) + " " + normSearchText(catEs), tokens, phrase);
}
/* Food-list (browse) item score: 4 = whole phrase in the name,
   3 = every word in the name (EN + ES), 2 = every word across name +
   brands + category (EN + ES), 1 = every word anywhere in the item's
   text (guidance and allowed lists included), 0 = no match. */
function browseScoreCore(nameText, shelfText, allText, tokens, phrase) {
  if (phrase && nameText.includes(phrase)) return 4;
  if (tokensAllIn(nameText, tokens)) return 3;
  if (tokensAllIn(shelfText, tokens)) return 2;
  return tokensAllIn(allText, tokens) ? 1 : 0;
}
function browseSearchScore(it, g, tokens, phrase) {
  const nameText = normSearchText(it.name + " " + (it.nameEs || ""));
  const shelfText = nameText + " " + normSearchText((it.brands || []).join(" ")) +
    " " + normSearchText(g.name + " " + (g.nameEs || ""));
  const allText = shelfText + " " + normSearchText(
    (it.plainGuidance || "") + " " + (it.guidanceEs || "") + " " +
    (it.allowed || []).join(" ") + " " + (it.allowedEs || []).join(" "));
  return browseScoreCore(nameText, shelfText, allText, tokens, phrase);
}

/* Per-pack search indexes (v0.1.87): each entry carries the exact
   normalized strings the rank cores scan, computed once per pack —
   the packs themselves are cached singletons (aplPacks / dataCache),
   so a WeakMap keyed by the pack object rebuilds only when a genuinely
   new pack object arrives. Entry order matches the pack's own
   iteration order, so ranking ties resolve exactly as before. */
const aplSearchIdx = new WeakMap();
function aplSearchIndex(pack) {
  let idx = aplSearchIdx.get(pack);
  if (idx) return idx;
  idx = Object.entries(pack.codes).map(([code, v]) => {
    const cat = pack.cats[v[1]];
    const catEs = pack.catsEs ? pack.catsEs[v[1]] : null;
    const d = normSearchText(v[0]);
    return { code, desc: v[0], cat, catEs, dNorm: d,
      allNorm: d + " " + normSearchText(cat) + " " + normSearchText(catEs),
      catLower: cat.toLowerCase(),
      wordsLower: v[0].toLowerCase().split(/[^a-z0-9]+/) };
  });
  aplSearchIdx.set(pack, idx);
  return idx;
}
const browseSearchIdx = new WeakMap();
function browseSearchIndex(pack) {
  let idx = browseSearchIdx.get(pack);
  if (idx) return idx;
  idx = [];
  pack.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
    const nameText = normSearchText(it.name + " " + (it.nameEs || ""));
    const shelfText = nameText + " " + normSearchText((it.brands || []).join(" ")) +
      " " + normSearchText(g.name + " " + (g.nameEs || ""));
    const allText = shelfText + " " + normSearchText(
      (it.plainGuidance || "") + " " + (it.guidanceEs || "") + " " +
      (it.allowed || []).join(" ") + " " + (it.allowedEs || []).join(" "));
    idx.push({ gi, ii, it, g, nameText, shelfText, allText,
      nameLower: it.name.toLowerCase() });
  }));
  browseSearchIdx.set(pack, idx);
  return idx;
}

/* Live search (v0.1.87): runSearch is called by the Search button and,
   debounced, by the input as the shopper types. Overlapping runs are
   possible (a slow pack load, fast typing), so each run takes a
   sequence number and only the newest run may write results — a stale
   run finishing late must never overwrite a newer answer. */
let searchSeq = 0;

async function runSearch(q) {
  const box = document.getElementById("search-results");
  if (!box) return;
  const seq = ++searchSeq;
  if (!q) { box.innerHTML = ""; return; }
  const st = STATES[stateCode];
  const ql = q.toLowerCase();
  const tokens = searchTokens(q);
  if (!tokens.length) { box.innerHTML = ""; return; }
  const phrase = tokens.length > 1 ? tokens.join(" ") : "";
  const concept = matchConcept(ql);
  const shownItems = new Set();
  let html = "";
  let notFound = false;
  let relatedShown = false;
  if (st.tier === 1) {
    let pack = null;
    try { pack = await loadApl(); } catch (e) { /* barcode section skipped */ }
    if (pack) {
      const entries = aplSearchIndex(pack);
      const phraseHits = [];
      const wordHits = [];
      for (const e of entries) {
        const rank = aplRankCore(e.dNorm, e.allNorm, tokens, phrase);
        if (rank === 2) phraseHits.push({ code: e.code, desc: e.desc, cat: e.cat, catEs: e.catEs });
        else if (rank === 1) wordHits.push({ code: e.code, desc: e.desc, cat: e.cat, catEs: e.catEs });
      }
      const exact = phraseHits.concat(wordHits);
      if (exact.length) {
        html += `<h2>${esc(t("barcodeMatches", { state: st.name }))}</h2><div class="state-list result-list">`;
        html += exact.slice(0, 25).map(resultRow).join("");
        html += `</div>`;
        if (exact.length > 25) html += `<p class="small muted">${esc(t("moreResults", { n: exact.length - 25 }))}</p>`;
      } else {
        notFound = true;
        html += `<p class="big">🚫 ${esc(t("notInList", { q, state: st.name }))}</p>`;
        const maxD = ql.length >= 7 ? 2 : 1;
        const similar = [];
        for (const e of entries) {
          const words = e.wordsLower;
          const isSimilar = (w) => {
            if (w.length < 4) return false;
            let p = 0;
            while (p < w.length && p < ql.length && w[p] === ql[p]) p++;
            return p >= 5 || lev(w, ql, maxD) <= maxD;
          };
          if (words.some(isSimilar)) {
            similar.push({ code: e.code, desc: e.desc, cat: e.cat, catEs: e.catEs });
          }
          if (similar.length >= 40) break;
        }
        const shownCodes = new Set(similar.map((s) => s.code));
        if (similar.length) {
          html += `<h2>${esc(t("similarNames"))}</h2><div class="state-list result-list">`;
          html += similar.slice(0, 10).map(resultRow).join("");
          html += `</div>`;
        }
        if (concept) {
          const related = [];
          for (const term of concept.aplCatTerms) {
            let perTerm = 0;
            for (const e of entries) {
              if (perTerm >= 4) break;
              if (shownCodes.has(e.code)) continue;
              if (e.catLower.includes(term)) {
                related.push({ code: e.code, desc: e.desc, cat: e.cat, catEs: e.catEs });
                shownCodes.add(e.code);
                perTerm++;
              }
            }
          }
          if (related.length) {
            relatedShown = true;
            html += `<h2>${esc(t("relatedCovered"))}</h2><div class="state-list result-list">`;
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
    const browseIdx = browseSearchIndex(pack2);
    if (concept && concept.browseTerms.length && (notFound || st.tier !== 1)) {
      const rel = [];
      for (const e of browseIdx) {
        if (concept.browseTerms.some((term) => e.nameLower.includes(term))) {
          rel.push({ gi: e.gi, ii: e.ii, it: e.it, g: e.g });
          shownItems.add(e.gi + ":" + e.ii);
        }
      }
      if (rel.length) {
        if (!relatedShown) html += `<h2>${esc(t("relatedCovered"))}</h2>`;
        html += `<div class="state-list result-list">`;
        html += rel.slice(0, 6).map((h) => `
          <a class="result-row" href="#/item/${h.gi}/${h.ii}/search">
            <span class="state-name">${esc(iname(h.it))}</span>
            <span class="small muted">${esc(gname(h.g))}</span>
          </a>`).join("");
        html += `</div>`;
      }
    }
    const hits = [];
    for (const e of browseIdx) {
      if (shownItems.has(e.gi + ":" + e.ii)) continue;
      const score = browseScoreCore(e.nameText, e.shelfText, e.allText, tokens, phrase);
      if (score) hits.push({ gi: e.gi, ii: e.ii, it: e.it, g: e.g, score });
    }
    hits.sort((a, b) => b.score - a.score);
    if (hits.length) {
      html += `<h2>${esc(t("foodListMatches"))}</h2><div class="state-list result-list">`;
      html += hits.slice(0, 15).map((h) => `
        <a class="result-row" href="#/item/${h.gi}/${h.ii}/search">
          <span class="state-name">${esc(iname(h.it))}</span>
          <span class="small muted">${esc(gname(h.g))}</span>
        </a>`).join("");
      html += `</div>`;
    }
  }
  if (!html) html = `<p class="big">${esc(t("noSearchResults", { q, state: st.name }))}</p>`;
  /* A newer search (or a cleared box, or leaving the view) supersedes
     this run — never let a stale answer land. */
  if (seq !== searchSeq || document.getElementById("search-results") !== box) return;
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
   no account; the math happens on the phone. (v0.1.40: entries are saved
   on this phone only, so the math survives the trip — see wireProduce /
   wireOunces.)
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

/* --- produce widget (shared by the full screen and the item-page embed)
   v0.1.40: a running tally, not a one-shot calculator (UX review,
   2026-12-14). The shopper types her fruit & veggie money once, then
   adds each food (price, per-lb or per-each, amount) and watches the
   money left go down. Everything — money, half-typed next food, and the
   items so far — is saved on this phone (localStorage `store`) as she
   goes, so leaving to check another food and coming back loses nothing.
   The helper page and the item-page embed share the same saved tally. */
function produceWidgetHtml(p) {
  return `
  <div class="helper-widget" data-helper="produce">
    <label class="flabel" for="${p}-money">${esc(t("produceMoneyQ"))}</label>
    <input class="code" id="${p}-money" inputmode="decimal" autocomplete="off" placeholder="${esc(t("moneyPh"))}">
    <div id="${p}-items"></div>
    <label class="flabel" for="${p}-price">${esc(t("producePriceQ"))}</label>
    <input class="code" id="${p}-price" inputmode="decimal" autocomplete="off" placeholder="${esc(t("pricePh"))}">
    <div class="seg" role="group" aria-label="${esc(t("producePriceQ"))}">
      <button type="button" class="seg-btn" id="${p}-per-lb" aria-pressed="true">${esc(t("perPound"))}</button>
      <button type="button" class="seg-btn" id="${p}-per-each" aria-pressed="false">${esc(t("perEach"))}</button>
    </div>
    <label class="flabel" for="${p}-qty" id="${p}-qty-label">${esc(t("amountLbQ"))}</label>
    <input class="code" id="${p}-qty" inputmode="decimal" autocomplete="off" placeholder="${esc(t("amountPh"))}">
    <button type="button" class="btn btn-small" id="${p}-add">${esc(t("addFoodBtn"))}</button>
    <div class="helper-out" id="${p}-out" aria-live="polite"></div>
    <button type="button" class="link-btn" id="${p}-clear">${esc(t("startOver"))}</button>
  </div>`;
}
function wireProduce(p) {
  const SKEY = "helper-produce";
  const saved = store.get(SKEY, null) || {};
  let items = Array.isArray(saved.items) ? saved.items : [];
  let perLb = saved.perLb !== false;
  const moneyEl = document.getElementById(p + "-money");
  const priceEl = document.getElementById(p + "-price");
  const qtyEl = document.getElementById(p + "-qty");
  const qtyLabel = document.getElementById(p + "-qty-label");
  const out = document.getElementById(p + "-out");
  const itemsBox = document.getElementById(p + "-items");
  const lbBtn = document.getElementById(p + "-per-lb");
  const eachBtn = document.getElementById(p + "-per-each");
  if (saved.money != null) moneyEl.value = saved.money;
  if (saved.price != null) priceEl.value = saved.price;
  if (saved.qty != null) qtyEl.value = saved.qty;
  function persist() {
    store.set(SKEY, { money: moneyEl.value, price: priceEl.value, qty: qtyEl.value, perLb, items });
  }
  function spent() { return items.reduce((s, it) => s + it.cost, 0); }
  function renderItems() {
    itemsBox.innerHTML = items.map((it, i) => `
      <div class="card list-row">
        <div class="grow">
          <p style="margin:0"><strong>${esc(fmtMoney(it.cost))}</strong></p>
          <p class="small muted" style="margin:2px 0 0">${esc(fmtMoney(it.price))} ${esc(t(it.perLb ? "perLbShort" : "perEachShort"))} × ${esc(fmtOz(it.qty))}${it.perLb ? " lb" : ""}</p>
        </div>
        <button type="button" class="remove-btn" data-rm="${i}">${esc(t("remove"))}</button>
      </div>`).join("");
    itemsBox.querySelectorAll("[data-rm]").forEach((b) =>
      b.addEventListener("click", () => {
        items.splice(+b.getAttribute("data-rm"), 1);
        persist(); renderItems(); calc();
      }));
  }
  function calc() {
    const money = numVal(p + "-money");
    const price = numVal(p + "-price");
    const qty = numVal(p + "-qty");
    if (money == null) {
      out.innerHTML = `<p class="big">${esc(t("typeMoneyFirst"))}</p>`;
      return;
    }
    const sp = spent();
    const left = money - sp;
    let html = `<p class="big" style="margin-bottom:2px">${esc(t("tallySpent", { n: fmtMoney(sp) }))}</p>`;
    if (left > 0.004) html += `<p class="helper-big">${esc(t("moneyLeftLine", { n: fmtMoney(left) }))}</p>`;
    else if (left < -0.004) html += `<p class="helper-big over">${esc(t("moneyOverLine", { n: fmtMoney(-left) }))}</p>`;
    else html += `<p class="helper-big">${esc(t("moneyExactLine"))}</p>`;
    if (price != null && price > 0) {
      if (qty != null && qty > 0) {
        html += `<p class="small muted">${esc(t("thisCosts", { n: fmtMoney(price * qty) }))}</p>`;
      } else if (left > 0) {
        /* The original one-shot answer, kept as a live hint: how much of
           THIS food the money she still has left would buy. */
        const can = perLb ? left / price : Math.floor(left / price);
        html += `<p class="small muted">${esc(t(perLb ? "canBuyLeftLb" : "canBuyLeftEach", { n: perLb ? fmtOz(can) : can }))}</p>`;
      }
    }
    out.innerHTML = html;
  }
  function setMode(lb) {
    perLb = lb;
    lbBtn.setAttribute("aria-pressed", lb ? "true" : "false");
    eachBtn.setAttribute("aria-pressed", lb ? "false" : "true");
    qtyLabel.textContent = t(lb ? "amountLbQ" : "amountEachQ");
  }
  [moneyEl, priceEl, qtyEl].forEach((el) => el.addEventListener("input", () => { persist(); calc(); }));
  lbBtn.addEventListener("click", () => { setMode(true); persist(); calc(); });
  eachBtn.addEventListener("click", () => { setMode(false); persist(); calc(); });
  document.getElementById(p + "-add").addEventListener("click", () => {
    const price = numVal(p + "-price");
    const qty = numVal(p + "-qty");
    if (price == null || price <= 0 || qty == null || qty <= 0) { qtyEl.focus(); return; }
    items.push({ price, perLb, qty, cost: Math.round(price * qty * 100) / 100 });
    priceEl.value = ""; qtyEl.value = "";
    persist(); renderItems(); calc();
    priceEl.focus();
  });
  document.getElementById(p + "-clear").addEventListener("click", () => {
    items = [];
    moneyEl.value = ""; priceEl.value = ""; qtyEl.value = "";
    persist(); renderItems(); calc();
    moneyEl.focus();
  });
  setMode(perLb);
  renderItems();
  calc();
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
    <button type="button" class="link-btn" id="${p}-clear">${esc(t("startOver"))}</button>
  </div>`;
}
function wireOunces(p, kind) {
  const out = document.getElementById(p + "-out");
  const boxes = document.getElementById(p + "-boxes");
  const sizeLabel = t(kind === "cereal" ? "boxSizeQ" : "packageSizeQ");
  const targetEl = document.getElementById(p + "-target");
  /* v0.1.40: entries persist on this phone (UX review, 2026-12-14) —
     add up boxes at home, leave to check a brand, come back, and the
     ounces are still here. Saved per helper kind via the `store`. */
  const SKEY = "helper-" + kind;
  const saved = store.get(SKEY, null) || {};
  function addInput(val) {
    const inp = document.createElement("input");
    inp.className = "code oz-in";
    inp.setAttribute("inputmode", "decimal");
    inp.setAttribute("autocomplete", "off");
    inp.setAttribute("placeholder", t("ozPh"));
    inp.setAttribute("aria-label", sizeLabel);
    if (val != null) inp.value = val;
    boxes.appendChild(inp);
    return inp;
  }
  if (Array.isArray(saved.boxes) && saved.boxes.length) {
    boxes.innerHTML = "";
    saved.boxes.forEach((v) => addInput(v));
  }
  if (targetEl && saved.target != null && saved.target !== "") targetEl.value = saved.target;
  function persist() {
    const vals = [];
    boxes.querySelectorAll(".oz-in").forEach((el) => vals.push(el.value));
    store.set(SKEY, { target: targetEl ? targetEl.value : "", boxes: vals });
  }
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
    /* float-safe equality (v0.1.77, G17): 0.1 + 0.2 !== 0.3 exactly, so
       a strict === showed "0 oz left" where the shopper meant "exact". */
    else if (Math.abs(sum - target) < 0.005 && sum > 0) line = `<p class="helper-big">${esc(t("ozExact", { total: fmtOz(target) }))}</p>`;
    else line = `<p class="helper-big">${esc(t("ozLeft", { n: fmtOz(target - sum) }))}</p>`;
    out.innerHTML = `<p class="big" style="margin-bottom:2px">${esc(t("totalSoFar", { n: fmtOz(sum) }))}</p>` + line;
  }
  boxes.addEventListener("input", () => { persist(); calc(); });
  if (targetEl) targetEl.addEventListener("input", () => { persist(); calc(); });
  document.getElementById(p + "-add").addEventListener("click", () => {
    const inp = addInput("");
    persist();
    inp.focus();
    calc();
  });
  document.getElementById(p + "-clear").addEventListener("click", () => {
    boxes.innerHTML = "";
    addInput("");
    if (targetEl) targetEl.value = "";
    persist();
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

/* ------------------------------------------------- at the register (v0.1.40)
   One offline, plain-language card for the highest-stakes 90 seconds of
   the trip (UX review, 2026-12-14): WIC foods separate and first, watch
   the mid-transaction receipt, what to do when an item is declined, and
   "keep your receipt — it's your balance record." Written generally on
   purpose: checkout choreography varies by store and state, and the app
   has no verified per-chain facts, so it names the pattern and never
   invents a per-store rule. */
function renderRegister() {
  view.innerHTML = `
    <a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>🧾 ${esc(t("registerTitle"))}</h1>
    <p class="big">${esc(t("registerIntro"))}</p>
    <div class="card">
      <h2 style="margin-top:0">🛒 ${esc(t("regBeforeTitle"))}</h2>
      <p>${esc(t("regBefore1"))}</p>
      <p>${esc(t("regBefore2"))}</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">💳 ${esc(t("regFirstTitle"))}</h2>
      <p>${esc(t("regFirst1"))}</p>
      <p>${esc(t("regFirst2"))}</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">👀 ${esc(t("regWatchTitle"))}</h2>
      <p>${esc(t("regWatch1"))}</p>
      <p>${esc(t("regWatch2"))}</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">🏪 ${esc(t("regSelfTitle"))}</h2>
      <p>${esc(t("regSelf1"))}</p>
      <p>${esc(t("regSelf2"))}</p>
    </div>
    <div class="card">
      <h2 style="margin-top:0">📋 ${esc(t("regNoTitle"))}</h2>
      <p>${esc(t("regNo1"))}</p>
      <p>${esc(t("regNo2"))}</p>
      <p>${esc(t("regNo3"))}</p>
      <p>${esc(t("regNo4"))}</p>
      <p>${esc(t("regNo5"))}</p>
      <a class="btn" href="#/declined">📷 ${esc(t("couldntBuyBtn"))}</a>
    </div>
    <div class="card">
      <h2 style="margin-top:0">🧾 ${esc(t("regReceiptTitle"))}</h2>
      <p>${esc(t("regReceipt1"))}</p>
      <p>${esc(t("regReceipt2"))}</p>
    </div>
    <p class="small muted">${esc(t("regCardNote"))} ${esc(t("registerFinal"))}</p>`;
  focusTitle();
}

/* ------------------------------------------- "I couldn't buy this" (v0.1.40)
   Local-only capture for a wrongful denial (UX review, 2026-12-14): when
   the register says no to a food the shopper believes counts, the state
   guidance everywhere is "photograph the food and its UPC and take it to
   your WIC clinic." This assembles that packet on the phone — name,
   barcode, store, date, photo — into a list and a big plain summary
   screen to show at the clinic. Honest limits, stated on the screens:
   the list lives ONLY on this phone and Covered Cart cannot send or
   submit it anywhere. Photos are downscaled to ~800px JPEG on a canvas
   before saving, and the list is capped at DECLINED_MAX entries, because
   localStorage is small (roughly 5 MB) and a handful of full-size phone
   photos would blow it and silently break saving. */
let pendingDeclinedCode = null;   // set when a ❌ verdict sends the user here
let declinedPhoto = null;         // dataURL being composed, not yet saved
const DECLINED_MAX = 10;

function loadDeclined() {
  const l = store.get("declined", []);
  return Array.isArray(l) ? l : [];
}
function saveDeclinedList(list) {
  /* Direct setItem (not `store`) so a full phone reports back instead of
     failing silently behind the store's try/catch. */
  try { localStorage.setItem(LS_PREFIX + "declined", JSON.stringify(list)); return true; }
  catch (e) { return false; }
}
function declinedDate(iso) {
  const d = new Date(iso);
  return isNaN(d) ? "" : d.toLocaleDateString(lang === "es" ? "es-US" : "en-US",
    { year: "numeric", month: "long", day: "numeric" });
}
function declinedMetaHtml(e) {
  return `<p class="small muted" style="margin:2px 0 0">${esc(t("declinedDateLine", { date: declinedDate(e.date) }))} · ${esc(t("declinedStoreLine", { store: e.store || t("anyStore") }))}</p>
    ${e.upc ? `<p class="small muted" style="margin:2px 0 0">${esc(t("declinedUpcLine", { code: e.upc }))}</p>` : ""}`;
}
function renderDeclined(showSummary) {
  const list = loadDeclined();
  if (showSummary) {
    view.innerHTML = `
      <a class="link-btn" href="#/declined">${esc(t("declinedBackBtn"))}</a>
      <h1>🏥 ${esc(t("declinedClinicTitle"))}</h1>
      <p class="big">${esc(t("declinedClinicIntro"))}</p>
      ${list.length ? list.map((e) => `
      <div class="card">
        <p class="big" style="margin:0"><strong>${esc(e.name || t("declinedTitle"))}</strong></p>
        ${e.upc ? `<p class="declined-upc">${esc(e.upc)}</p>` : ""}
        ${declinedMetaHtml(e)}
        ${e.photo ? `<img class="declined-photo" src="${e.photo}" alt="">` : ""}
      </div>`).join("") : `<div class="card"><p class="big" style="margin:0">${esc(t("declinedEmpty"))}</p></div>`}
      <p class="small muted">${esc(t("declinedOnlyPhone"))} ${esc(t("registerFinal"))}</p>`;
    focusTitle();
    return;
  }
  const prefill = pendingDeclinedCode || "";
  view.innerHTML = `
    <a class="link-btn" href="#/register">${esc(t("back"))} ${esc(t("registerTitle"))}</a>
    <h1>📷 ${esc(t("declinedTitle"))}</h1>
    <p class="big">${esc(t("declinedSub"))}</p>
    <p class="small muted">${esc(t("declinedOnlyPhone"))}</p>
    <div class="card">
      <label class="flabel" for="dc-name">${esc(t("declinedNameQ"))}</label>
      <input class="code" id="dc-name" autocomplete="off" placeholder="${esc(t("declinedNamePh"))}">
      <label class="flabel" for="dc-upc">${esc(t("declinedUpcQ"))}</label>
      <input class="code" id="dc-upc" inputmode="numeric" autocomplete="off" placeholder="${esc(t("declinedUpcPh"))}" value="${esc(prefill)}">
      <label class="flabel" for="dc-photo">${esc(t("declinedPhotoBtn"))}</label>
      <input type="file" id="dc-photo" class="photo-input" accept="image/*" capture="environment">
      <p class="small muted">${esc(t("declinedPhotoNote"))}</p>
      <img id="dc-preview" class="declined-photo" alt="" hidden>
      <p id="dc-error" class="small error-text" aria-live="polite"></p>
      <button type="button" class="btn btn-primary" id="dc-save">💾 ${esc(t("declinedSaveBtn"))}</button>
      <p id="dc-saved" class="small" role="status" aria-live="polite"></p>
    </div>
    ${list.length ? `<a class="btn" href="#/declined/show">🧾 ${esc(t("declinedShowBtn"))}</a>` : ""}
    <div id="dc-list">
    ${list.length ? list.map((e) => `
      <div class="card list-row">
        ${e.photo ? `<img class="declined-thumb" src="${e.photo}" alt="">` : ""}
        <div class="grow">
          <p style="margin:0"><strong>${esc(e.name || t("declinedTitle"))}</strong></p>
          ${declinedMetaHtml(e)}
        </div>
        <button type="button" class="remove-btn" data-del="${esc(e.id)}">${esc(t("remove"))}</button>
      </div>`).join("") : `<div class="card"><p class="big" style="margin:0">${esc(t("declinedEmpty"))}</p></div>`}
    </div>`;
  pendingDeclinedCode = null;
  declinedPhoto = null;
  const err = document.getElementById("dc-error");
  document.getElementById("dc-photo").addEventListener("change", (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      /* Downscale to ~800px on the long side as JPEG — see the section
         comment for why (localStorage size). */
      const scale = Math.min(1, 800 / Math.max(img.width || 1, img.height || 1));
      const cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round((img.width || 1) * scale));
      cv.height = Math.max(1, Math.round((img.height || 1) * scale));
      const ctx = cv.getContext("2d");
      if (!ctx) { declinedPhoto = null; return; }
      ctx.drawImage(img, 0, 0, cv.width, cv.height);
      try { declinedPhoto = cv.toDataURL("image/jpeg", 0.72); } catch (e2) { declinedPhoto = null; }
      const pv = document.getElementById("dc-preview");
      if (pv && declinedPhoto) { pv.src = declinedPhoto; pv.hidden = false; }
    };
    img.onerror = () => { URL.revokeObjectURL(url); };
    img.src = url;
  });
  document.getElementById("dc-save").addEventListener("click", () => {
    const name = document.getElementById("dc-name").value.trim();
    const upc = document.getElementById("dc-upc").value.replace(/\D/g, "");
    if (!name && !upc && !declinedPhoto) { err.textContent = t("declinedNeedOne"); return; }
    const cur = loadDeclined();
    if (cur.length >= DECLINED_MAX) { err.textContent = t("declinedFull", { n: DECLINED_MAX }); return; }
    err.textContent = "";
    const entry = {
      id: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      date: new Date().toISOString(),
      name, upc,
      store: currentStore() ? currentStore().name : "",
      photo: declinedPhoto
    };
    cur.unshift(entry);
    if (!saveDeclinedList(cur)) {
      /* Phone storage is full — retry once without the photo rather
         than losing the entry entirely. */
      entry.photo = null;
      if (!saveDeclinedList(cur)) { err.textContent = t("declinedSaveError"); return; }
    }
    declinedPhoto = null;
    renderDeclined(false);
    const note = document.getElementById("dc-saved");
    if (note) note.textContent = t("declinedSaved");
  });
  view.querySelectorAll("[data-del]").forEach((b) =>
    b.addEventListener("click", () => {
      saveDeclinedList(loadDeclined().filter((e) => e.id !== b.getAttribute("data-del")));
      renderDeclined(false);
    }));
  focusTitle();
}

/* ------------------------------------------------- eligibility pre-screener
   "See if you may qualify" — a few big-button questions for people not yet
   on WIC. Income limits: USDA FNS WIC Income Eligibility Guidelines
   2026-2027, 185% of the federal poverty guidelines for the 48 contiguous
   states (Federal Register 91 FR 23050; WIC Policy Memorandum #2026-5),
   effective July 1, 2026 – June 30, 2027. Every state in the app was
   verified at 185% from an official state source on 2026-12-13 — a state
   that cannot be verified does not get the screener (WIC_SCREEN_STATES).
   Expansion round 2026-12-14: 32 more jurisdictions verified the same way
   (official clinic/apply page opened + 185% confirmed from a state or FNS
   source; see the clinic-verification report in CoveredCart/project,
   reviews/clinic-verification-2026-12-14.md).
   DC stays out — its clinic pages verify, but no DC-published income
   figure could be confirmed. AK and HI stay out by rule: they use their
   own higher poverty guidelines, so this table would be wrong for them.
   Fallback (v0.1.89, Bill 2026-12-16): a state outside the screener no
   longer loses the home link or bounces off the screener route — the
   link shows for every state, and renderScreen shows a short note plus
   a button to that state's official WIC website (WIC_STATE_SITES).
   The two maps partition all 51 jurisdictions: a state is in exactly
   one of WIC_CLINICS (screener) or WIC_STATE_SITES (fallback link). */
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
  MO: "https://health.mo.gov/families/women-infants-children-wic",
  KS: "https://www.kdhe.ks.gov/wic/apply",
  NE: "https://dhhs.ne.gov/Pages/WIC.aspx",
  SD: "https://www.sd.gov/wic",
  AR: "https://healthy.arkansas.gov/programs-services/community-family-child-health/wic-women-infants-children/",
  TN: "https://www.tn.gov/health/wic.html",
  OH: "https://odh.ohio.gov/know-our-programs/women-infants-children/resources/ohio-wic-program-eligibility",
  VA: "http://www.vahealth.org/wic/",
  WV: "https://dhhr.wv.gov/WIC/apply/Pages/Do%20I%20Qualify%20For%20WIC.aspx",
  AL: "https://www.alabamapublichealth.gov/WIC/apply.html",
  AZ: "https://www.azdhs.gov/prevention/azwic/families/index.php",
  CA: "https://www.cdph.ca.gov/Programs/CFH/DWICSN/Pages/HowCanIGetWIC.aspx",
  CO: "https://www.coloradowic.gov/eligibility",
  CT: "https://portal.ct.gov/DPH/WIC/How-To-Apply",
  DE: "https://delaware.wicresources.org/what-is-wic/",
  FL: "https://santarosa.floridahealth.gov/programs-services/clinical-and-nutrition-services/wic/",
  GA: "https://dph.georgia.gov/WIC",
  ID: "https://healthandwelfare.idaho.gov/services-programs/food-assistance/apply-wic",
  LA: "https://louisianawic.org/about-wic/how-to-apply/",
  ME: "https://maine.gov/WIC",
  MD: "https://health.maryland.gov/phpa/wic/Pages/wic-apply.aspx",
  MA: "https://www.mass.gov/info-details/check-eligibility-for-wic",
  MS: "https://www.msdh.ms.gov/wic",
  MT: "https://dphhs.mt.gov/ecfsd/WIC/Eligibility",
  NH: "https://www.dhhs.nh.gov/programs-services/population-health/women-infant-children-nutrition-program",
  NJ: "https://www.nj.gov/health/fhs/wic/",
  NM: "https://www.nmwic.org/locations/",
  NV: "https://nevadawic.org/eligibility/",
  NY: "https://www.health.ny.gov/prevention/nutrition/wic/eligibility.htm",
  NC: "https://www.ncdhhs.gov/divisions/child-and-family-well-being/community-nutrition-services-section/wic/apply-wic",
  ND: "https://www.hhs.nd.gov/food-programs/WIC/apply",
  OK: "https://oklahoma.gov/health/services/children-family-health/wic.html",
  OR: "https://www.oregon.gov/oha/ph/healthypeoplefamilies/wic/pages/income.aspx",
  PA: "https://www.pa.gov/agencies/health/programs/maternal-health-and-infant-care/wic",
  RI: "https://health.ri.gov/women-infants-and-children/check-eligibility-and-apply-wic",
  SC: "https://dph.sc.gov/health-wellness/family-planning/women-infants-and-children-wic-nutrition-program/apply-wic-its-easy",
  TX: "https://www.texaswic.org/apply",
  UT: "https://wic.utah.gov/about/apply/",
  VT: "https://www.healthvermont.gov/family/wic/apply-wic",
  WA: "https://doh.wa.gov/you-and-your-family/wic/wic-eligibility",
  WY: "https://health.wyo.gov/publichealth/wic/wic-clinic-locator/"
};
const WIC_SCREEN_STATES = Object.keys(WIC_CLINICS);
/* States the screener cannot cover (see the header note above) get a
   link to their own official WIC website instead — NEVER add these to
   WIC_CLINICS, which would switch the screener (and its wrong-for-them
   limits) on for them. URLs verified 2026-12-16: each loads and is the
   state WIC program's own page on a .gov domain. */
const WIC_STATE_SITES = {
  AK: "https://health.alaska.gov/en/services/division-of-public-assistance-dpa-services/wic/",
  DC: "https://dchealth.dc.gov/service/special-supplemental-nutrition-program-women-infants-and-children-wic",
  HI: "https://health.hawaii.gov/wic/"
};
let scr = null;
function scrReset() {
  scr = { step: 1, cats: { a: false, b: false, c: false, d: false }, adjunct: null, size: null, sizePlus: false };
}
function wicLimit(size) {
  if (size <= 8) return WIC_LIMITS_MONTHLY[size];
  return WIC_LIMITS_MONTHLY[8] + (size - 8) * WIC_LIMIT_EXTRA;
}
/* Screener fallback for the states the quick check cannot cover
   (v0.1.89, Bill 2026-12-16): no questions, no limits, no verdict —
   a plain note and one button to the state's own WIC website, which
   can tell the family if they qualify. */
function renderScreenStateSite() {
  const st = STATES[stateCode];
  view.innerHTML = `<a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>${esc(t("screenTitle"))} — ${esc(st.name)}</h1>
    <p class="big">${esc(t("screenStateNote", { state: st.name }))}</p>
    <a class="btn btn-primary" href="${esc(WIC_STATE_SITES[stateCode])}" target="_blank" rel="noopener"><span class="icon" aria-hidden="true">🌐</span><span>${esc(t("screenStateBtn", { state: st.name }))}</span></a>`;
  focusTitle();
}
function renderScreen() {
  if (!WIC_SCREEN_STATES.includes(stateCode)) {
    /* An excluded state with no verified site link keeps the old
       bounce home rather than rendering a dead button. */
    if (WIC_STATE_SITES[stateCode]) return renderScreenStateSite();
    return renderHome();
  }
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
    <div class="grid-list">
    ${pack.groups.map((g, gi) => `
      <button type="button" class="row-btn" data-group="${gi}">
        <span class="icon" aria-hidden="true">${groupIcon(g.name)}</span>
        <span>${esc(gname(g))}</span><span class="chev" aria-hidden="true">›</span>
      </button>`).join("")}
    </div>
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
    <div class="grid-list">
    ${g.items.map((it, ii) => `
      <div class="item-row">
        <button type="button" class="row-btn" data-item="${ii}">
          <span>${esc(iname(it))}</span><span class="chev" aria-hidden="true">›</span>
        </button>
        <button type="button" class="add-mini" data-add="${ii}">${LIST_MARK} ${esc(t("addShort"))}</button>
      </div>`).join("")}
    </div>
    <p class="small muted">${esc(t("sourceLine"))} ${esc(pack.sourceNote)}</p>
    ${twoListsHtml(pack)}`;
  view.querySelectorAll("[data-item]").forEach((b) =>
    b.addEventListener("click", () => { location.hash = `#/item/${gi}/${b.getAttribute("data-item")}/browse`; }));
  view.querySelectorAll("[data-add]").forEach((b) =>
    b.addEventListener("click", () => {
      const idx2 = +b.getAttribute("data-add");
      addToList(listEntryForItem(g, g.items[idx2], gi, idx2));
      b.textContent = t("added");
    }));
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
    : from === "list" ? "#/list"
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
    <button type="button" class="btn btn-primary" id="add-item">${LIST_MARK} ${esc(t("addToList"))}</button>
    <p class="small muted">${esc(t("sourceLine"))} ${esc(pack.sourceNote)}. ${esc(t("registerFinal"))}</p>
    ${twoListsHtml(pack)}`;
  const addItem = document.getElementById("add-item");
  if (addItem) addItem.addEventListener("click", (e) => {
    addToList(listEntryForItem(g, it, gi, ii));
    e.target.textContent = t("added");
  });
  const itemKind = itemHelperKind(it);
  if (itemKind && helperAvailable(itemKind) && view.querySelector("[data-helper]")) {
    wireHelperWidget(itemKind, "ih");
  }
  focusTitle();
}


/* ------------------------------------------- list guidance (v0.1.47)
   A list entry shows one short line of the food's own what-to-look-for
   guidance, resolved at render time from the loaded packs — the text is
   never copied into the stored entry. Browse entries match their browse
   item (by the indices saved when the food was added, or by exact name
   for entries saved before that). A barcode (Tier 1) entry reaches a
   browse item only through APL_BROWSE_LINKS: the same hand-made APL
   category curation build_data.py uses for its catRules, stored here as
   "Cat||Sub" -> [group, item, English item name] and name-checked
   against the live pack at use, so a renamed or reordered pack yields
   no line rather than a wrong one. An entry with no match shows nothing
   extra — guidance is never invented. */
const APL_BROWSE_LINKS = {"IL":{"Cheese||Cheese":[4,3,"Cheese"],"Cheese||Lowfat Cheese":[4,3,"Cheese"],"Cheese||Cheese - Kosher":[4,3,"Cheese"],"Cheese||Tofu":[1,2,"Tofu"],"Eggs||Eggs":[1,3,"Eggs"],"Breakfast Cereal||Whole Grain Cereal":[0,7,"Cereal"],"Breakfast Cereal||Non Whole Grain Cere":[0,7,"Cereal"],"Legumes||Peanut Butter":[1,1,"Peanut Butter"],"Legumes||Beans-Dry or Canned":[1,0,"Beans, Peas & Lentils"],"Fish||Light Tuna":[1,4,"Canned Fish"],"Fish||Sardines":[1,4,"Canned Fish"],"Fish||Salmon":[1,4,"Canned Fish"],"Infant Cereal||Infant Cereal":[2,1,"Infant Cereal"],"Infant Fruits & Vegetables||Infant Fruits":[2,3,"Infant Fruits and Vegetables"],"Infant Fruits & Vegetables||InfantFruit&VegCombo":[2,3,"Infant Fruits and Vegetables"],"Infant Fruits & Vegetables||Infant Vegetables":[2,3,"Infant Fruits and Vegetables"],"Infant Meats||Infant Meats":[2,2,"Infant Meats"],"Bread/Whole Grains||100%WholeWheat Bread":[0,0,"100% Whole Wheat Bread, Buns, Bagels, English Muffins"],"Bread/Whole Grains||WholeWheatEngMuffin":[0,0,"100% Whole Wheat Bread, Buns, Bagels, English Muffins"],"Bread/Whole Grains||Whole Wheat Bagel":[0,0,"100% Whole Wheat Bread, Buns, Bagels, English Muffins"],"Bread/Whole Grains||Oatmeal":[0,6,"Oatmeal"],"Bread/Whole Grains||Brown Rice":[0,3,"Brown Rice"],"Bread/Whole Grains||Corn Masa Flour":[0,4,"Corn Masa Flour"],"Bread/Whole Grains||Whole Wheat Tortilla":[0,5,"Tortillas"],"Bread/Whole Grains||Soft Corn Tortilla":[0,5,"Tortillas"],"Bread/Whole Grains||Bulgur":[0,2,"Bulgur"],"Bread/Whole Grains||Whole Wheat Pasta":[0,1,"100% Whole Wheat Pasta"],"Yogurt||Yogurt - Non/Low Fat":[4,2,"Yogurt"],"Yogurt||Yogurt - Whole Milk":[4,2,"Yogurt"],"Milk - Fat Reduced||Soy Milk":[4,1,"Soy Milk"],"Juice - 64 oz||Juice Child - Bottle":[3,4,"Juice"],"Juice - 64 oz||Juice Child- Calcium":[3,4,"Juice"]},"MI":{"Tofu||Tofu":[5,0,"Tofu"],"Legumes||16 - 18 oz Jar Peanut Butter":[7,0,"Peanut Butter"],"Juice 64 oz||Juice 64 oz":[12,0,"Juice — 64 oz (named brands)"],"Infant Meat||INFANT MEATS":[0,2,"Infant Meats"],"Infant Fruits and Vegetables||Infant Fruits":[0,0,"Infant Fruits & Vegetables"],"Infant Fruits and Vegetables||Infant Vegetables":[0,0,"Infant Fruits & Vegetables"],"Infant Fruits and Vegetables||Inf Fruit/Vegetable Combination":[0,0,"Infant Fruits & Vegetables"],"Infant Cereal||Infant Cereal":[0,1,"Infant Cereals"],"Eggs||DOZEN EGGS":[4,0,"Eggs"],"Eggs||DOZEN EGGS CAGE FREE":[4,0,"Eggs"],"Cheese||Low fat Cheese":[9,0,"Cheese"],"Cheese||Low Sodium Cheese":[9,0,"Cheese"],"Cheese||All other cheese":[9,0,"Cheese"],"Fish||Chunk Light Tuna":[6,0,"Fish"],"Fish||Salmon":[6,0,"Fish"],"Fish||Sardines":[6,0,"Fish"],"Fish||Mackerel":[6,0,"Fish"],"Fish||Fish Convenient Pack":[6,0,"Fish"],"Whole Grains||Whole Wheat Bread":[2,0,"Breads"],"Whole Grains||Whole Grain Bread":[2,0,"Breads"],"Whole Grains||Whole Wheat Pita":[2,1,"Other Bread Products"],"Whole Grains||Oatmeal":[2,2,"Oats"],"Whole Grains||Whole Wheat Pasta":[2,3,"Pasta"],"Whole Grains||Soft Corn Tortillas":[2,5,"Tortillas"],"Whole Grains||Whole Wheat Tortillas":[2,5,"Tortillas"],"Whole Grains||Whole Grains":[2,4,"Other Whole Grains"],"Whole Grains||Brown Rice":[2,4,"Other Whole Grains"],"Whole Grains||Bulgur":[2,4,"Other Whole Grains"],"Whole Grains||Quinoa":[2,4,"Other Whole Grains"],"Whole Grains||Corn Masa Flour":[2,4,"Other Whole Grains"],"Whole Grains||Whole Grain Corn Meal":[2,4,"Other Whole Grains"]},"MN":{"Cheese or Tofu||Cheese":[1,5,"Cheese"],"Cheese or Tofu||Lowfat Cheese":[1,5,"Cheese"],"Cheese or Tofu||(12 to 16 oz)pkg WIC-allowed Tofu":[1,4,"Tofu"],"Eggs||Fresh shell eggs - White":[2,0,"Eggs"],"Eggs||Fresh shell eggs - Brown":[2,0,"Eggs"],"Eggs||Fresh shell eggs cage free - White":[2,0,"Eggs"],"Eggs||Fresh shell eggs cage free - Brown":[2,0,"Eggs"],"Legumes||Peanut Butter":[2,1,"Peanut Butter / SunButter"],"Legumes||Peanut Butter-Reduced Fat or Sodium":[2,1,"Peanut Butter / SunButter"],"Legumes||Dry legumes or dry peas":[2,2,"Dry Peas & Beans"],"Legumes||Canned Beans":[2,3,"Canned Beans"],"Fish||Light Tuna":[2,4,"Tuna & Salmon (Fish)"],"Fish||Salmon":[2,4,"Tuna & Salmon (Fish)"],"Infant Cereal||Infant Cereal":[0,2,"Infant Cereal"],"Infant Fruits & Vegetables||Infant Fruits":[0,1,"Infant Food — Fruits & Vegetables"],"Infant Fruits & Vegetables||Infant Vegetables":[0,1,"Infant Food — Fruits & Vegetables"],"Infant Meats||Infant Meats":[0,3,"Infant Food — Meats"],"Breads/Whole Grains||Bread - 100% Whole Wheat":[5,0,"100% Whole Wheat Bread"],"Breads/Whole Grains||Brown Rice":[5,1,"Brown Rice and Wild Rice"],"Breads/Whole Grains||Wild Rice":[5,1,"Brown Rice and Wild Rice"],"Breads/Whole Grains||Oatmeal":[5,2,"Oats (Whole Grain)"],"Breads/Whole Grains||Soft Corn Tortilla":[5,3,"Tortillas"],"Breads/Whole Grains||Whole Wheat Tortilla":[5,3,"Tortillas"],"Breads/Whole Grains||Whole Wheat Pasta":[5,4,"100% Whole Wheat Pasta"],"Yogurt||Yogurt - Whole Milk":[1,6,"Yogurt"],"Yogurt||(32 oz) WIC-allowed LowFat or NonFat Yogurt":[1,6,"Yogurt"],"Milk - Whole||gallon(s) Whole Milk":[1,0,"Fluid Milk"],"Milk - Whole||gallon(s) Whole Lactose Free Milk":[1,0,"Fluid Milk"],"Milk - Whole||(12 oz) can(s) Evaporated Whole Milk":[1,2,"Evaporated and Powdered Milk"],"Milk Low Fat/fat free||gallon(s) Fat Free/Skim Milk":[1,0,"Fluid Milk"],"Milk Low Fat/fat free||gallon(s) 1% Milk":[1,0,"Fluid Milk"],"Milk Low Fat/fat free||gallon(s) 2% Milk":[1,0,"Fluid Milk"],"Milk Low Fat/fat free||gallon(s) Fat Free or 1% Lactose Free Milk":[1,0,"Fluid Milk"],"Milk Low Fat/fat free||gallon(s) Fresh Goat Milk (in qt containers)":[1,3,"Goat Milk"],"Milk Low Fat/fat free||(12 oz) can(s) Evaporated Goat Milk":[1,3,"Goat Milk"],"Milk Low Fat/fat free||gallon(s) WIC-allowed Unflavored Soy Beverage":[1,1,"Soy Beverage"],"Milk Low Fat/fat free||gallon(s) Nonfat Powdered Milk":[1,2,"Evaporated and Powdered Milk"],"Milk Low Fat/fat free||(12 oz) can(s) Fat Free/Skim or 1% Evaporated Milk":[1,2,"Evaporated and Powdered Milk"],"Milk Low Fat/fat free||gallon(s) 2% Lactose Free Milk":[1,0,"Fluid Milk"],"Milk Low Fat/fat free||(12 oz.) can(s) 2% Evaporated Milk":[1,2,"Evaporated and Powdered Milk"],"Juice - 64 oz.||Juice - Frozen Conc":[4,1,"Juice — Frozen Concentrate"],"Juice - 64 oz.||Juice - Single strength,  ready-to-drink":[4,2,"Juice — Non-Refrigerated 64 oz"]},"NE":{"Cheese||Cheese":[1,3,"Cheese"],"Cheese||Tofu":[1,4,"Tofu"],"Eggs||Eggs":[2,0,"Eggs"],"P. B. & Beans||Peanut Butter":[2,1,"Peanut Butter / Nut and Seed Butters"],"P. B. & Beans||Canned Beans":[2,2,"Canned Beans"],"Canned Fish||Chunk Light Tuna":[2,4,"Fish"],"Canned Fish||Pink Salmon":[2,4,"Fish"],"Canned Fish||Sardines":[2,4,"Fish"],"Canned Fish||Mackerel":[2,4,"Fish"],"Infant Cereal||Infant Cereal":[0,2,"Infant Cereal"],"Baby Foods||Infant Fruits":[0,1,"Baby Food — Fruits & Vegetables"],"Baby Foods||Infant Vegetables":[0,1,"Baby Food — Fruits & Vegetables"],"Baby Foods||Infant Combinations":[0,1,"Baby Food — Fruits & Vegetables"],"Infant Meats||Infant Meats":[0,3,"Infant Meats"],"Whole Grains||Whole Wheat Bread":[5,0,"100% Whole Wheat and Whole Grain Bread"],"Whole Grains||Brown Rice":[5,3,"Brown Rice, Wild Rice, Quinoa and Oats"],"Whole Grains||Old Fashioned Oats":[5,3,"Brown Rice, Wild Rice, Quinoa and Oats"],"Whole Grains||Tortillas-Soft Corn":[5,1,"Soft Corn Tortillas"],"Whole Grains||Tortillas-Whole Wheat":[5,2,"100% Whole Wheat Tortillas"],"Whole Grains||Whole Wheat Pasta":[5,4,"100% Whole Wheat Pasta"],"Yogurt||Whole Milk Yogurt":[1,5,"Yogurt — Whole Milk (children 1 year)"],"Yogurt||Non/Low Fat Yogurt":[1,6,"Yogurt — Lowfat / Nonfat (children 2-5 & women)"],"Whole Milk||Whole Milk":[1,0,"Fluid Milk"],"Whole Milk||Lactose Free Whole Milk":[1,0,"Fluid Milk"],"Fat Reduced Milk||1% or Skim Milk":[1,0,"Fluid Milk"],"Fat Reduced Milk||Lactose Free 1% or Skim Milk":[1,0,"Fluid Milk"],"Fat Reduced Milk||2% Milk":[1,0,"Fluid Milk"],"Fat Reduced Milk||Lactose Free 2% Milk":[1,0,"Fluid Milk"],"Soy Beverage||Soy-Based Beverage":[1,2,"Plant-Based Milk Beverage"],"Soy Beverage||Plant-Based Beverage":[1,2,"Plant-Based Milk Beverage"],"Juice||Shelf Stable Juice":[4,0,"Juice — 64 oz Plastic Bottle"]},"VA":{"MILK LOW FAT/FAT FREE||2 PERCENT MILK":[1,0,"Cow's Milk"],"MILK LOW FAT/FAT FREE||1 PERCENT MILK":[1,0,"Cow's Milk"],"MILK LOW FAT/FAT FREE||SKIM MILK":[1,0,"Cow's Milk"],"MILK - WHOLE||COW S MILK - GENERIC":[1,0,"Cow's Milk"],"MILK - WHOLE||ULTRA HIGH TEMPERATU":[1,0,"Cow's Milk"],"MILK LOW FAT/FAT FREE||ULTRA HIGH TEMPERATU":[1,0,"Cow's Milk"],"MILK - WHOLE||WHOLE LACTOSE FREE M":[1,0,"Cow's Milk"],"MILK LOW FAT/FAT FREE||1% SKIM LACTOSE FREE":[1,1,"Specialty Milk — Lactose-Free and UHT"],"MILK LOW FAT/FAT FREE||SOY MILK - LOW FAT O":[1,2,"Soy Milk"],"JUICE 12 OZ - FROZEN CONC||FROZEN CONCENTRATED":[5,0,"Juice — Frozen (women only)"],"JUICE 64 OZ - LIQUID||JUICE 64 OZ":[5,1,"Juice — Liquid (children only)"],"BREAD/WHOLE GRAINS||WHOLE WHEAT TORTILLA":[4,3,"Tortillas"],"BREAD/WHOLE GRAINS||SOFT CORN TORTILLA":[4,3,"Tortillas"],"BREAD/WHOLE GRAINS||100% WHOLE WHEAT BRE":[4,0,"Whole Wheat Breads"],"BREAD/WHOLE GRAINS||BROWN RICE":[4,2,"Brown Rice"],"BREAD/WHOLE GRAINS||WHOLE WHEAT PASTA":[4,1,"Whole Wheat Pasta"],"LEGUMES||PEANUT BUTTER - 18 O":[2,2,"Peanut Butter"],"LEGUMES||CANNED BEANS":[2,1,"Canned Beans"],"LEGUMES||DRY LEGUMES OR DRY P":[2,0,"Dried Peas, Beans, Lentils"],"BREAKFAST CEREAL||CEREAL - WHOLE GRAIN":[4,4,"Breakfast Cereal — Cold"],"BREAKFAST CEREAL||CEREAL - NON WHOLE G":[4,4,"Breakfast Cereal — Cold"],"YOGURT||LOW FAT/NON FAT YOGU":[1,5,"Yogurt"],"YOGURT||WHOLE FAT YOGURT":[1,5,"Yogurt"],"CHEESE OR TOFU||SLICED CHEESE IN 16":[1,4,"Cheese"],"CHEESE OR TOFU||BLOCK CHEESE IN 16 O":[1,4,"Cheese"],"EGGS||EGGS":[1,3,"Eggs"],"FISH||CANNED CHUNK LIGHT T":[2,3,"Canned Fish — Tuna"],"FISH||CANNED ALASKA OR PIN":[2,4,"Canned Fish — Pink Salmon"],"INFANT FRUITS AND VEGETABLES||INFANT FRUITS":[0,2,"Infant Food — Fruits & Vegetables"],"INFANT FRUITS AND VEGETABLES||INFANT FRUIT/VEGETAB":[0,2,"Infant Food — Fruits & Vegetables"],"INFANT FRUITS AND VEGETABLES||INFANT VEGETABLES":[0,2,"Infant Food — Fruits & Vegetables"],"INFANT MEAT||INFANT MEATS":[0,3,"Infant Food — Meats"],"INFANT CEREAL||INFANT CEREAL":[0,1,"Infant Cereal"]},"AR":{"Cheese||Cheese":[1,3,"Cheese"],"Cheese||Cheese-Lowfat":[1,3,"Cheese"],"Eggs||Eggs":[2,0,"Eggs"],"Legumes||Peanut Butter":[2,4,"Peanut Butter"],"Legumes||Peanut Butter-":[2,4,"Peanut Butter"],"Legumes||Dry legumes or dry":[2,2,"Beans, Lentils, and Peas — Dry"],"Legumes||Canned beans":[2,3,"Beans, Lentils, and Peas — Canned"],"Infant Cereal||Infant Cereal":[0,3,"Infant Cereal"],"Infant Fruits &||Infant Fruits":[0,1,"Infant Fruits & Vegetables"],"Infant Fruits &||Infant Vegetables":[0,1,"Infant Fruits & Vegetables"],"Infant Fruits &||Infant Fruits or":[0,1,"Infant Fruits & Vegetables"],"Infant Meats||Infant Meats":[0,2,"Infant Meats"],"Whole Wheat||Whole Wheat Bread":[5,0,"Bread"],"Whole Wheat||Whole Grain Bread":[5,0,"Bread"],"Whole Wheat||Brown Rice":[5,4,"Brown Rice"],"Whole Wheat||Oatmeal":[5,3,"Oats (Whole Grain choice)"],"Whole Wheat||Soft corn Tortilla":[5,1,"Tortillas"],"Whole Wheat||Whole Weat Pasta":[5,2,"Pasta"],"Yogurt||Yogurt-Whole Milk":[1,2,"Yogurt"],"Yogurt||Yogurt-Low fat":[1,2,"Yogurt"],"Yogurt||Yogurt-Non fat":[1,2,"Yogurt"],"Whole Milk||Cow's Milk":[1,0,"Fluid Milk"],"Whole Milk||Lactose reduced or":[1,0,"Fluid Milk"],"Fat Reduced Milk||Fat Reduced Milk-All":[1,0,"Fluid Milk"],"Fat Reduced Milk||Fat Free Milk":[1,0,"Fluid Milk"],"Fat Reduced Milk||Low Fat Milk (1%)":[1,0,"Fluid Milk"],"Fat Reduced Milk||Buttermilk Low fat":[1,0,"Fluid Milk"],"Fat Reduced Milk||Lactose free Milk-":[1,0,"Fluid Milk"],"Fat Reduced Milk||Lactose Free Milk-":[1,0,"Fluid Milk"],"Fat Reduced Milk||Soy based beverage":[1,1,"Soy-Based Beverage"],"Women's Juice||Frozen Concentrate":[4,1,"Juice — Women (frozen concentrate / single strength)"],"Women's Juice||Ready to Drink 46-48":[4,1,"Juice — Women (frozen concentrate / single strength)"],"Child's Juice||Ready to Drink 64 oz":[4,0,"Juice — Children (64 oz)"],"Child's Juice||Calcuim Fortified":[4,0,"Juice — Children (64 oz)"]}};

/* List-context guidance cleanup (Bill, 2026-12-14): pack guidance is
   written for the detail page, where the sizes and brand lists really
   are below the text. In My Shopping List the size line sits ABOVE the
   guidance, so positional references ("sizes are listed below", "la
   lista de abajo") are wrong there. This display-side pass — used only
   when composing a list entry's guidance line, never on detail pages
   and never written back to the packs — drops the positional phrases:
   a "<positional clause> — <advice>" sentence keeps only its advice,
   and a trailing "below / abajo / a continuación" is removed. The
   result is tidied (single spaces, no space before punctuation), and a
   line left with no words is dropped by the caller as no guidance. */
function neutralizeListGuidance(text) {
  let s = String(text || "").replace(/\s+/g, " ").trim();
  if (!s) return "";
  const marker = /(listed below|lista(?: de)? abajo|se (?:enumeran|indican|muestran) a continuación)/i;
  const sentences = splitSentences(s).map((sent) => {
    const dash = sent.match(/^([^—]*)—\s*/);
    if (dash && marker.test(dash[1])) {
      const rest = sent.slice(dash[0].length).trim();
      return rest.charAt(0).toUpperCase() + rest.slice(1);
    }
    return sent;
  });
  s = sentences.join(" ");
  s = s.replace(/\s+(?:below|abajo|a continuación)(?=[.!?)]|\s*\(|$)/gi, "");
  s = s.replace(/\s+/g, " ").replace(/\s+([.!?,;:])/g, "$1").trim();
  s = splitSentences(s).filter((x) => /[\p{L}\p{N}]/u.test(x)).join(" ").trim();
  return s;
}
/* Lookbehind-free sentence split (v0.1.75): Safari before 16.4 rejects
   lookbehind regex literals at parse time — one such literal stops this
   whole file from loading, and the audience includes older iPhones
   (spec §3). Same approach shortGuidance uses: match runs of non-terminal
   characters plus their terminal punctuation, then trim. */
function splitSentences(text) {
  return (text.match(/[^.!?]+[.!?]*/g) || []).map((x) => x.trim()).filter(Boolean);
}
function shortGuidance(text) {
  const s = String(text || "").trim().replace(/\s+/g, " ");
  if (!s) return "";
  if (s.length <= 140) return s;
  const sentences = s.match(/[^.!?]+[.!?]+/g) || [];
  let out = "";
  for (const sent of sentences) {
    const next = out ? out + " " + sent.trim() : sent.trim();
    if (next.length > 140) break;
    out = next;
  }
  if (out) return out;
  const cut = s.slice(0, 140);
  const sp = cut.lastIndexOf(" ");
  return (sp > 60 ? cut.slice(0, sp) : cut).trim() + "…";
}
/* Name comparison for list-entry resolution: pack rebuilds and sister
   states vary small things — "&" vs "and", curly vs straight quotes,
   extra spaces — and an exact-string match fails forever on those. */
function normName(s) {
  return String(s || "").toLowerCase().replace(/[\u2019\u2018]/g, "'").replace(/&/g, " and ")
    .replace(/[^\p{L}\p{N}' ]/gu, " ").replace(/\s+/g, " ").trim();
}
function nameMatches(it, stored) {
  const n = normName(stored);
  return n !== "" && (normName(it.name) === n || (it.nameEs && normName(it.nameEs) === n));
}
function findBrowseItem(pack, entry) {
  if (entry.ref && entry.ref.kind === "browse") {
    const g = pack.groups[entry.ref.gi];
    const it = g && g.items[entry.ref.ii];
    /* Pointer model (v0.1.84): an entry with no stored name is a pure
       pointer — the indices ARE its identity (the same indices the
       item pages are addressed by), so the pointed item is the entry's
       food. A legacy entry that still carries a snapshot name keeps
       the name check, so a stale pointer falls through to the name
       scan below instead of silently naming a different food. */
    if (it && (!entry.name || nameMatches(it, entry.name))) return { gi: entry.ref.gi, ii: entry.ref.ii, it, g };
  }
  const matches = [];
  pack.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
    if (nameMatches(it, entry.name)) matches.push({ gi, ii, it, g });
  }));
  if (matches.length === 1) return matches[0];
  if (matches.length > 1 && entry.detail) {
    const nd = normName(entry.detail);
    const byGroup = matches.filter((m) => nd.startsWith(normName(m.g.name)) || (m.g.nameEs && nd.startsWith(normName(m.g.nameEs))));
    if (byGroup.length === 1) return byGroup[0];
  }
  return null;
}
/* Which APL category an entry belongs to, resolved at render time:
   by the saved barcode or category index, else by matching the stored
   detail line (either language) or the product name. -1 = unknown. */
function resolveAplCatIdx(aplPack, entry) {
  let catIdx = -1;
  if (entry.ref && entry.ref.kind === "apl") {
    if (entry.ref.code && aplPack.codes[entry.ref.code]) catIdx = aplPack.codes[entry.ref.code][1];
    else if (typeof entry.ref.cat === "number" && aplPack.cats[entry.ref.cat]) catIdx = entry.ref.cat;
  }
  if (catIdx < 0 && entry.detail) {
    aplPack.cats.forEach((c, i) => {
      if (catIdx >= 0) return;
      const p = c.split("||");
      const pEs = aplPack.catsEs ? aplPack.catsEs[i].split("||") : p;
      if (entry.detail === p[0] + " • " + p[1] || entry.detail === pEs[0] + " • " + pEs[1]) catIdx = i;
    });
  }
  if (catIdx < 0 && entry.name) {
    const catsForName = new Set();
    Object.values(aplPack.codes).forEach((v) => { if (v[0] === entry.name) catsForName.add(v[1]); });
    if (catsForName.size === 1) catIdx = [...catsForName][0];
  }
  return catIdx;
}
function findAplBrowseItem(aplPack, browsePack, entry) {
  const catIdx = resolveAplCatIdx(aplPack, entry);
  if (catIdx < 0) return null;
  const link = (APL_BROWSE_LINKS[stateCode] || {})[aplPack.cats[catIdx]];
  if (!link) return null;
  const g = browsePack.groups[link[0]];
  const it = g && g.items[link[1]];
  if (!it || it.name !== link[2]) return null;
  return { gi: link[0], ii: link[1], it, g };
}
/* Render-time display resolution for list entries (extended v0.1.58).
   Entries store the name and detail line as they read when the food was
   added — in whatever language the app was in at that moment — so a list
   built in English kept showing English after switching to Spanish
   (Bill, 2026-12-14). The stored strings stay as the fallback, but at
   render each entry is resolved against the loaded packs and its name,
   category/size line, and guidance are rebuilt in the current language,
   the same way the detail page picks its fields:
   - browse entries: the item's name and its group + sizes, per language;
   - barcode hits: the product name is APL data and exists only in
     English (it stays), but the category line is rebuilt from the
     pack's category list (cats / catsEs);
   - barcode misses: the "not in the list" line is recomputed with t()
     and the saved "Barcode <digits>" label is reworded per language.
   Guidance passes through neutralizeListGuidance (list context only).
   An entry that cannot be resolved keeps its stored strings.
   v0.1.84 (Bill, 2026-12-16): entries no longer store those strings at
   all — a list entry is a pointer (the APL number, or the browse
   indices) plus the shopper's own data, and everything it displays is
   resolved from the packs here. The stored-string fallbacks above now
   serve only legacy entries that predate a pointer, and barcode
   misses, whose typed number is the shopper's own record (there is no
   pack record for it to point at). */
async function resolveListExtras() {
  const extras = new Map();
  if (!shopList.length || !stateCode || !STATES[stateCode]) return extras;
  /* v0.1.60: entries remember the state they were added in (entry.st).
     v0.1.66 (Bill, 2026-12-14): resolution order flipped — an entry
     first resolves against the CURRENTLY selected state's pack, so the
     list shows the sizes and guidance of the state you are shopping in
     now (Illinois' "Infant Fruits and Vegetables" finds Arkansas'
     "Infant Fruits & Vegetables" through normalized name matching).
     Only when the food does not appear in the current state's list at
     all does the entry fall back to its home state's data, so it still
     renders in the current language instead of the frozen add-time
     strings. */
  const browseByState = new Map();
  const aplByState = new Map();
  const getBrowse = async (code) => {
    if (!browseByState.has(code)) {
      let p = null;
      try { p = await loadBrowse(code); } catch (e) { /* no pack, no lines */ }
      browseByState.set(code, p);
    }
    return browseByState.get(code);
  };
  const getApl = async (code) => {
    if (!aplByState.has(code)) {
      let p = null;
      if (STATES[code] && STATES[code].tier === 1) {
        try { p = await loadApl(code); } catch (e) { /* barcode lines skipped */ }
      }
      aplByState.set(code, p);
    }
    return aplByState.get(code);
  };
  let dirty = false;
  for (const c of shopList) {
    const out = {};
    let found = null;
    let foundIn = null;
    const homeState = (c.st && STATES[c.st]) ? c.st : stateCode;
    if (c.verdict === "check") {
      /* A pure browse pointer's indices are positions in its OWN
         state's pack — they name a different food in another state's
         pack — so a pointer entry away from home resolves against
         its home pack only. Snapshot entries keep the name-matched
         current-state-first order (names transfer across states;
         positions do not). */
      const purePointer = c.ref && c.ref.kind === "browse" && !c.name;
      if (!(purePointer && homeState !== stateCode)) {
        const curPack = await getBrowse(stateCode);
        if (curPack) { found = findBrowseItem(curPack, c); if (found) foundIn = stateCode; }
      }
      if (!found && homeState !== stateCode) {
        const homePack = await getBrowse(homeState);
        if (homePack) { found = findBrowseItem(homePack, c); if (found) foundIn = homeState; }
      }
      if (found) {
        out.name = iname(found.it);
        const sizes = esField(found.it, "sizesEs", "sizes");
        out.detail = gname(found.g) + (sizes ? " • " + sizes : "");
      }
    } else if (c.verdict === "yes") {
      /* Heal a barcode hit whose saved number was lost (v0.1.83).
         Before that fix, the browse-ref refresh in this function also
         ran for barcode hits whose category has a browse link
         (APL_BROWSE_LINKS) and overwrote ref with the browse indices —
         the number was gone from storage, so the list showed no
         barcode line for exactly those products (Bill's Kroger yogurt
         and whole-wheat bagels, 2026-12-16; his milk, whose category
         has no browse link, kept its number). A lost number is
         recoverable only when the entry's own state pack holds exactly
         ONE product with the entry's exact name and that product's
         category agrees with the category the entry resolves to —
         anything less is a guess, and the entry is left as it is
         rather than healed with a wrong number. Healing runs BEFORE
         the pointer conversion below, while the entry still carries
         the stored name it needs. */
      if (!(c.ref && c.ref.kind === "apl" && c.ref.code)) {
        const homeApl = await getApl(homeState);
        if (homeApl && c.name) {
          const named = Object.entries(homeApl.codes).filter(([, v]) => v[0] === c.name);
          if (named.length === 1) {
            const hCat = resolveAplCatIdx(homeApl, c);
            if (hCat < 0 || named[0][1][1] === hCat) {
              c.ref = { kind: "apl", code: named[0][0], cat: named[0][1][1] };
              dirty = true;
            }
          }
        }
      }
      /* Pointer conversion (v0.1.84): an entry that still carries the
         v0.1.83 snapshot shape — including one healed just above —
         drops its copied name/detail/category index now, keeping only
         the number as its pointer into the pack. */
      if (toPointerForm(c)) dirty = true;
      /* Resolve the pointer against the packs: the currently selected
         state's pack first (the v0.1.66 order — the list speaks for
         the state you are shopping in now), then the entry's own
         state's pack. Name and category line are read from the pack
         record the number points at, in the current language (product
         names are pack data and exist in English; the category line
         follows cats/catsEs). Nothing is read from the entry itself —
         it no longer carries a copy. */
      const code = (c.ref && c.ref.kind === "apl" && c.ref.code) ? String(c.ref.code) : null;
      let rec = null;
      let recPack = null;
      let recIn = null;
      if (code) {
        const curApl = await getApl(stateCode);
        if (curApl && curApl.codes[code]) { rec = curApl.codes[code]; recPack = curApl; recIn = stateCode; }
        if (!rec && homeState !== stateCode) {
          const homeApl = await getApl(homeState);
          if (homeApl && homeApl.codes[code]) { rec = homeApl.codes[code]; recPack = homeApl; recIn = homeState; }
        }
      }
      if (rec) {
        out.name = rec[0];
        const catStr = (lang === "es" && recPack.catsEs) ? recPack.catsEs[rec[1]] : recPack.cats[rec[1]];
        out.detail = catStr.split("||").join(" • ");
        if (recIn === stateCode) {
          const curPack = await getBrowse(stateCode);
          if (curPack) found = findAplBrowseItem(recPack, curPack, c);
          if (found) foundIn = stateCode;
        }
      } else if (code) {
        /* Dangling pointer: the number is in neither pack. Say so only
           when the entry's own state pack actually loaded and lacks it
           — a pack that failed to load proves nothing, and the row
           then falls back to showing the number alone. A dangling
           entry never shows a remembered name or an unqualified
           "You can buy this": it shows the number the shopper checked,
           a plain note that the item is not in the state's current
           list, and (in renderList) the neutral check badge. */
        const homeApl = await getApl(homeState);
        if (homeApl && !homeApl.codes[code]) {
          out.name = t("barcodeWord") + " " + code;
          out.detail = t("listGoneNote", { state: STATES[homeState].name });
          out.dangling = true;
        }
      }
    } else if (c.verdict === "no") {
      out.detail = t("noTitle", { state: STATES[homeState].name });
      const digits = String(c.name || "").replace(/^Barcode\s+/i, "");
      if (digits && digits !== String(c.name || "")) out.name = t("barcodeWord") + " " + digits;
    }
    if (found) {
      out.guidance = shortGuidance(neutralizeListGuidance(esField(found.it, "guidanceEs", "plainGuidance")));
      if (foundIn === stateCode) out.href = "#/item/" + found.gi + "/" + found.ii + "/list";
      /* Only browse ("check") entries carry their food's pack position
         in ref — this refresh keeps it current when a pack is
         reordered. A barcode hit's ref holds its number instead;
         rewriting it here is what destroyed the number (v0.1.83). */
      if (foundIn === homeState && c.verdict === "check" && (!c.ref || c.ref.gi !== found.gi || c.ref.ii !== found.ii)) {
        c.ref = { kind: "browse", gi: found.gi, ii: found.ii };
        dirty = true;
      }
    }
    if (found || out.name || out.detail) extras.set(c.id, out);
  }
  /* Legacy migration: entries saved before v0.1.60 carry no state stamp.
     One that did not resolve in the current state's pack may belong to
     another state (added while testing or traveling). Search the other
     packs for a unique name + detail match and adopt that state, so the
     entry renders in the current language from its own state's data. */
  for (const c of shopList) {
    if (c.st || c.verdict !== "check" || !c.name || c.unresolved) continue;
    const ex0 = extras.get(c.id);
    if (ex0 && ex0.name) continue;
    const candidates = [];
    for (const code of Object.keys(STATES)) {
      if (code === stateCode) continue;
      const pack = await getBrowse(code);
      if (!pack) continue;
      pack.groups.forEach((g, gi) => g.items.forEach((it, ii) => {
        if (!nameMatches(it, c.name)) return;
        if (c.detail) {
          const szEn = it.sizes || "";
          const szEs = it.sizesEs || it.sizes || "";
          const dEn = g.name + (szEn ? " • " + szEn : "");
          const dEs = (g.nameEs || g.name) + (szEs ? " • " + szEs : "");
          if (normName(c.detail) !== normName(dEn) && normName(c.detail) !== normName(dEs)) return;
        }
        candidates.push({ code, gi, ii, it, g });
      }));
      if (candidates.length > 1) break;
    }
    if (candidates.length === 1) {
      const m = candidates[0];
      c.st = m.code;
      c.ref = { kind: "browse", gi: m.gi, ii: m.ii };
      dirty = true;
      const out = extras.get(c.id) || {};
      out.name = iname(m.it);
      const sizes = esField(m.it, "sizesEs", "sizes");
      out.detail = gname(m.g) + (sizes ? " • " + sizes : "");
      out.guidance = shortGuidance(neutralizeListGuidance(esField(m.it, "guidanceEs", "plainGuidance")));
      extras.set(c.id, out);
    } else {
      /* v0.1.75: stamp entries that found no unique match — without the
         stamp, every renderList() re-ran this sweep over up to 51 state
         packs (adjudicated fix G13/D13). The entry still renders from
         its own saved name/detail, and still resolves against the
         current state on every render (the cheap main path). */
      c.unresolved = true;
      dirty = true;
    }
  }
  if (dirty) saveList();
  return extras;
}


/* The Checked Basket brand mark, used wherever a basket glyph stands
   for My Shopping List (Bill, 2026-12-14 — the logo, consistently,
   instead of the generic basket emoji). Same assets as the header
   brand; the picture swap handles dark mode. */
const LIST_MARK = `<picture class="list-mark" aria-hidden="true"><source srcset="assets/brand/mark-dark.svg" media="(prefers-color-scheme: dark)"><img src="assets/brand/mark-color.svg" alt=""></picture>`;

/* ------------------------------------------------------ shopping list */
/* A planning list, not a checkout: foods the user picked while browsing
   or checking, saved on this phone only. An entry is a plan, never a
   promise — each row keeps the verdict badge it was added with, and the
   note under the list says the register is the final word. */
/* Pointer model (v0.1.84, Bill, 2026-12-16): "The list items should
   just point to data, and if that data happens to have barcode data it
   displays it. The list should not duplicate data like barcodes within
   the list itself." An entry therefore stores only its pointer — the
   APL number (the pack's key for the product) or the browse indices —
   the state it belongs to, and the shopper's own data (verdict as
   recorded when checked, quantity, order). Product names, category
   lines, and sizes are pack data and are read back from the pack at
   render time, never copied into the entry. */
/* Convert one saved entry to pointer form in place; returns true when
   it changed. Entries with no usable pointer (a barcode miss — the
   typed number is the shopper's own record, with no pack record to
   point at — or a legacy entry saved before refs existed) are left
   exactly as they are. */
function toPointerForm(c) {
  if (c.ref && c.ref.kind === "apl" && c.ref.code) {
    const changed = c.name !== undefined || c.detail !== undefined || c.ref.cat !== undefined;
    if (changed) {
      c.ref = { kind: "apl", code: String(c.ref.code) };
      delete c.name;
      delete c.detail;
    }
    return changed;
  }
  if (c.verdict === "check" && c.ref && c.ref.kind === "browse" &&
      typeof c.ref.gi === "number" && typeof c.ref.ii === "number") {
    const changed = c.name !== undefined || c.detail !== undefined;
    if (changed) { delete c.name; delete c.detail; }
    return changed;
  }
  return false;
}
/* Load-time sweep (called where the list is first read): convert every
   saved entry whose pointer is already known. Clobbered entries whose
   number was lost before v0.1.83 need their state pack to heal, so
   they convert later, inside resolveListExtras. */
function migrateListPointers() {
  let changed = false;
  for (const c of shopList) if (toPointerForm(c)) changed = true;
  return changed;
}
function listEntryForItem(g, it, gi, ii) {
  /* Pure pointer when the caller knows the item's pack position (both
     add buttons do); the snapshot shape remains only for a caller with
     no position to point at. */
  if (gi != null && ii != null) {
    return { verdict: "check", qty: 1, st: stateCode, ref: { kind: "browse", gi, ii } };
  }
  const sizes = esField(it, "sizesEs", "sizes");
  return { name: iname(it), detail: gname(g) + (sizes ? " • " + sizes : ""), verdict: "check", qty: 1, st: stateCode,
           ref: null };
}
/* Adding a food that is already on the list adds one more to its
   quantity instead of refusing (Bill, 2026-12-14 — two cartons of eggs
   is a normal plan). The quantity is the shopper's plan only; it says
   nothing about what WIC allows, and the note under the list already
   says the register is the final word. */
/* Entry identity for the add-to-list merge: pointer entries are the
   same food when their pointers and states agree (the number for a
   barcode hit, the pack position for a browse food). Snapshot entries
   (barcode misses, legacy saves) keep the name + detail comparison —
   and the comparison requires a stored name on BOTH sides, so two
   pointer entries of different kinds can never merge by both having
   no name. */
function sameListEntry(a, b) {
  if (a.ref && b.ref && a.ref.kind === "apl" && b.ref.kind === "apl" && a.ref.code && b.ref.code) {
    return String(a.ref.code) === String(b.ref.code) && (a.st || "") === (b.st || "");
  }
  if (a.ref && b.ref && a.ref.kind === "browse" && b.ref.kind === "browse" &&
      typeof a.ref.gi === "number" && typeof b.ref.gi === "number") {
    return a.ref.gi === b.ref.gi && a.ref.ii === b.ref.ii && (a.st || "") === (b.st || "");
  }
  return !!a.name && !!b.name && a.name === b.name && a.detail === b.detail;
}
function addToList(entry) {
  if (!entry.qty || entry.qty < 1) entry.qty = 1;
  const existing = shopList.find((c) => sameListEntry(c, entry));
  if (existing) {
    existing.qty = Math.min(99, (existing.qty || 1) + entry.qty);
    saveList();
    return;
  }
  entry.id = Date.now() + "-" + Math.random().toString(36).slice(2, 7);
  shopList.push(entry);
  saveList();
}
function listTotalQty() { return shopList.reduce((s, c) => s + (c.qty || 1), 0); }
/* Header basket badge (v0.1.47): the count is the total number of foods
   planned — quantities included, so two cartons of eggs reads as 2.
   No badge at all when the list is empty; the button always shows. */
function updateListBadge() {
  const badge = document.getElementById("list-badge");
  const btn = document.getElementById("list-shortcut");
  if (!badge || !btn) return;
  const n = listTotalQty();
  badge.hidden = n === 0;
  badge.textContent = n > 99 ? "99+" : String(n);
  /* WCAG 2.5.3 (Label in Name): the accessible name must contain the
     visible pill text — so start from the pill's own string and append
     the count, rather than the longer "My Shopping List" title. */
  btn.setAttribute("aria-label", t("myListShort") + (n > 0
    ? " — " + n + " " + (n === 1 ? t("item") : t("items")) + " " + t("inYourList") : ""));
}
function verdictBadge(v) {
  if (v === "yes") return `<span class="badge badge-yes">✅ ${esc(t("verdictYes"))}</span>`;
  if (v === "no") return `<span class="badge badge-no">❌ ${esc(t("verdictNo"))}</span>`;
  return `<span class="badge badge-check">⚠️ ${esc(t("verdictCheck"))}</span>`;
}
/* The barcode number a list entry carries, or "" when it has none.
   Only a barcode hit names one specific product: Check an Item saves
   the number it matched in ref.code, and the list summary shows it so
   the shopper can match the package on the shelf (Bill, 2026-12-16,
   v0.1.82). Browse foods are generic — no one product, no number. A
   barcode miss keeps its number in its name instead, so it needs no
   second line. Entries saved before ref.code existed (or with no ref
   at all) simply have no code: they still load and render, just
   without a barcode line. */
function listEntryBarcode(c) {
  if (!c || !c.ref || c.ref.kind !== "apl" || !c.ref.code) return "";
  return String(c.ref.code);
}
/* keepScroll: in-list re-renders (qty/remove taps) must not yank the
   shopper back to the top or move focus out of the button she just
   tapped (v0.1.75). View entry still focuses the title. */
async function renderList(keepScroll) {
  const n = shopList.length;
  const extras = await resolveListExtras();
  view.innerHTML = `
    <a class="link-btn" href="#/">${esc(t("back"))} ${esc(t("home"))}</a>
    <h1>${LIST_MARK} ${esc(t("listTitle"))} — ${n} ${esc(n === 1 ? t("item") : t("items"))} ${esc(t("inYourList"))}</h1>
    ${n === 0 ? `<div class="card"><p class="big" style="margin:0">${esc(t("listEmpty"))}</p></div>` :
      shopList.map((c) => {
        const ex = extras.get(c.id);
        const dispBarcode = listEntryBarcode(c);
        /* Pointer entries carry no stored name: the resolved name is
           the only name. If resolution produced none (the pack could
           not be read), the number itself labels the row rather than
           a blank. Legacy and miss entries keep their stored name. */
        const dispName = ex && ex.name ? ex.name
          : (c.name || (dispBarcode ? t("barcodeWord") + " " + dispBarcode : ""));
        const dispDetail = ex && typeof ex.detail === "string" ? ex.detail : c.detail;
        const qty = c.qty || 1;
        return `
      <div class="card list-row">
        <div class="grow">
          ${verdictBadge(ex && ex.dangling ? "check" : c.verdict)}
          <p style="margin:6px 0 0">${ex && ex.href
            ? `<a class="list-name" href="${ex.href}"><strong>${esc(dispName)}</strong> <span class="chev" aria-hidden="true">›</span></a>`
            : `<strong>${esc(dispName)}</strong>`}</p>
          ${dispDetail ? `<p class="small muted" style="margin:2px 0 0">${esc(dispDetail)}</p>` : ""}
          ${dispBarcode ? `<p class="small muted" style="margin:2px 0 0">${esc(t("barcodeWord"))}: ${esc(dispBarcode)}</p>` : ""}
          ${ex && ex.guidance ? `<p class="small list-guide">${esc(ex.guidance)}</p>` : ""}
          <div class="qty-ctrl">
            <button type="button" class="qty-btn" data-dec="${esc(c.id)}" aria-label="${esc(t("qtyLess"))}: ${esc(dispName)}" ${qty <= 1 ? "disabled" : ""}>−</button>
            <span class="qty-num">${qty}</span>
            <button type="button" class="qty-btn" data-inc="${esc(c.id)}" aria-label="${esc(t("qtyMore"))}: ${esc(dispName)}" ${qty >= 99 ? "disabled" : ""}>+</button>
          </div>
        </div>
        <button type="button" class="remove-btn" data-remove="${esc(c.id)}">${esc(t("remove"))}</button>
      </div>`;
      }).join("")}
    <div class="card"><p style="margin:0">ℹ️ ${esc(t("listNote"))}</p></div>
    ${n > 0 ? `<div id="clear-zone"><button type="button" class="btn" id="clear-list">🗑️ ${esc(t("clearList"))}</button></div>` : ""}
    ${STATES[stateCode].tier === 1 ? `<a class="btn btn-primary" href="#/check">📷 ${esc(t("checkItem"))}</a>` : ""}`;
  view.querySelectorAll("[data-remove]").forEach((b) =>
    b.addEventListener("click", () => {
      shopList = shopList.filter((c) => c.id !== b.getAttribute("data-remove"));
      saveList(); renderList(true);
    }));
  view.querySelectorAll("[data-dec]").forEach((b) =>
    b.addEventListener("click", () => {
      const c = shopList.find((x) => x.id === b.getAttribute("data-dec"));
      if (c && (c.qty || 1) > 1) { c.qty--; saveList(); renderList(true); }
    }));
  view.querySelectorAll("[data-inc]").forEach((b) =>
    b.addEventListener("click", () => {
      const c = shopList.find((x) => x.id === b.getAttribute("data-inc"));
      if (c && (c.qty || 1) < 99) { c.qty++; saveList(); renderList(true); }
    }));
  const clearBtn = document.getElementById("clear-list");
  if (clearBtn) clearBtn.addEventListener("click", showClearAsk);
  if (!keepScroll) focusTitle();
}
/* Clear-all confirms INLINE, in the page — never window.confirm(). That
   native dialog is not implemented in some in-app browsers/webviews,
   where the old cart's clear button silently did nothing at all (the
   bug Bill reported 2026-12-12, root-caused at this revival). */
function showClearAsk() {
  const zone = document.getElementById("clear-zone");
  if (!zone) return;
  zone.innerHTML = `
    <div class="card">
      <p class="big" style="margin-top:0">${esc(t("clearAsk"))}</p>
      <button type="button" class="btn" id="clear-yes">🗑️ ${esc(t("clearYes"))}</button>
      <button type="button" class="btn" id="clear-no">${esc(t("keepList"))}</button>
    </div>`;
  document.getElementById("clear-yes").addEventListener("click", () => {
    shopList = []; saveList(); renderList();
  });
  document.getElementById("clear-no").addEventListener("click", renderList);
}

/* ------------------------------------------- save to home screen (v0.1.26)
   A slim card low on the home screen invites shoppers to save Covered
   Cart like an app. Android/Chrome get a real install button through
   beforeinstallprompt; iOS Safari (no prompt API) gets three pictured
   steps. The card never appears when the app is already installed, and
   dismissing it once (✕) is remembered on this phone (settings cookie
   plus the localStorage mirror) when the browser keeps site data —
   private browsing forgets it, and the card may come back. (v0.1.77,
   D2: the old "never nags again" promise overstated what storage can
   guarantee.) The long-term instructions live in About and Help
   (v0.1.88): each carries a permanent save section — the explainer
   and steps, plus the real install button while the browser offers
   one — that dismissal never hides. */
let deferredInstallPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  /* If the home card is already on screen with a "Show me how" button,
     upgrade the button to the real install button. */
  const btn = document.getElementById("save-action");
  if (btn && !deferredInstallPromptUsed) btn.textContent = "📲 " + t("saveBtn");
  /* On About or Help, re-render so the real button appears in the
     save section there. */
  const h = location.hash || "";
  if ((h === "#/about" || h === "#/help") && !prefs.installed) route();
});
let deferredInstallPromptUsed = false;
window.addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
  prefs.installed = true;
  savePrefs();
  const slot = document.getElementById("save-slot");
  if (slot) slot.innerHTML = "";
  /* About/Help swap their save section to the already-saved note. */
  const h = location.hash || "";
  if (h === "#/about" || h === "#/help") route();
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
  if (prefs.saveDismissed) return false; // ✕ tapped once — remembered on this phone (private browsing forgets)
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
  } else {
    const btn = document.getElementById("save-action");
    if (btn) btn.textContent = "📲 " + t("saveHowBtn");
  }
  /* About/Help carry the save section now: re-render either one so it
     reflects the outcome — the already-saved note after an accept, or
     the steps without a button after a dismissal (the prompt is spent
     either way). */
  const h = location.hash || "";
  if (h === "#/about" || h === "#/help") route();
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

/* The save instructions' long-term home (v0.1.88, Bill 2026-12-16):
   About and Help each carry this section permanently — the explainer
   and the platform steps the retired #/save view used to show, plus
   the real install button while the browser offers one. It has no ✕:
   dismissal belongs to the home card only, and dismissing that card
   never hides these details. Once the app is installed, the section
   shrinks to the already-saved note. */
function saveSectionHtml() {
  if (isStandalone() || prefs.installed) {
    return `
  <div class="card save-card">
    <h2 class="save-title">📲 ${esc(t("saveTitle"))}</h2>
    <p style="margin:0">${esc(t("saveAlready"))}</p>
  </div>`;
  }
  return `
  <div class="card save-card">
    <h2 class="save-title">📲 ${esc(t("saveTitle"))}</h2>
    <p>${esc(t("saveBenefit"))}</p>
    ${deferredInstallPrompt ? `<button type="button" class="btn btn-primary" id="save-action">📲 ${esc(t("saveBtn"))}</button>` : ""}
    <div class="save-steps">${saveStepsHtml()}</div>
  </div>`;
}
function wireSaveSection() {
  const action = document.getElementById("save-action");
  if (action) action.addEventListener("click", promptInstall);
}

/* About view (v0.1.77, G15 / spec §8): who made it, the not-official and
   register-final-word statements, data provenance, the analytics
   disclosure, and the on-device privacy promises. Works with or without
   a state selected (route() exempts it from the state check). */
/* Versions live on the About page, not in the footer (Bill,
   2026-12-16), in their own "Current version" card (Bill,
   2026-12-17): the app version (plus stage tag on dev/test), our
   food data version — the date WE last published our data files
   (dataLabelFor of the import tag) — and, when a state is selected,
   the state's own list line with the date the STATE published its
   list (st.sourceDate). The two dates are different things, and the
   card says so in plain language (versionsDatesNote) — Bill found
   them confusing side by side unlabeled. The problem-report email
   carries the app version and the raw data tag as well
   (buildReportMailto). */
function aboutVersionsLine() {
  const ver = "Covered Cart " + APP_VERSION +
    (STAGE ? " · " + t(STAGE === "test" ? "stageTagTest" : "stageTagDev") : "");
  const upd = dataTag ? t("dataUpdatedLine", { date: dataLabelFor(dataTag) }) : "";
  return [ver, upd].filter(Boolean).join(" · ");
}

function renderAbout() {
  const st = stateCode && STATES[stateCode] ? STATES[stateCode] : null;
  /* The Current version card (Bill, 2026-12-17): its own titled card
     like the other About sections, at the bottom of the page. The
     state's list line moved here from the data card so it appears
     exactly once. */
  const versionLines = [
    t("reportDetailVersion") + ": Covered Cart " + APP_VERSION +
      (STAGE ? " · " + t(STAGE === "test" ? "stageTagTest" : "stageTagDev") : ""),
    dataTag ? t("dataUpdatedLine", { date: dataLabelFor(dataTag) }) : "",
    st ? t(st.tier === 1 ? "dataTier1" : "dataTier2", { state: st.name, date: st.sourceDate }) : "",
  ].filter(Boolean);
  view.innerHTML = `
    <h1>${esc(t("aboutTitle"))}</h1>
    <div class="card"><p style="margin:0">${esc(t("aboutMade"))}</p></div>
    <div class="card"><p style="margin:0">${esc(t("aboutRegister"))}</p></div>
    <div class="card"><p style="margin:0">${esc(t("aboutData"))}</p></div>
    <div class="card"><p style="margin:0">${esc(t("aboutAnalytics"))}</p></div>
    <div class="card"><p style="margin:0">${esc(t("aboutPrivacy"))}</p></div>
    ${saveSectionHtml()}
    <div class="card"><p style="margin:0">${esc(t("aboutHelpQ"))} <a href="#/help">${esc(t("aboutHelpLink"))}</a></p></div>
    <div class="card">
      <h2 style="margin:0 0 8px">${esc(t("currentVersion"))}</h2>
      ${versionLines.map((l) => `<p style="margin:0">${esc(l)}</p>`).join("")}
      <p class="small muted" style="margin:8px 0 0">${esc(t("versionsDatesNote"))}</p>
    </div>
    <a class="btn" href="#/">← ${esc(t("back"))} ${esc(t("home"))}</a>`;
  wireSaveSection();
  focusTitle();
}

/* Help view (v0.1.85, Bill 2026-12-16): About's sibling — how to use
   each tool, what the verdicts mean, common questions, the
   not-part-of-WIC line, and one small problem-report section. Like
   About, it works with or without a state selected (route() exempts
   it), and it is plain app code, so the service worker serves it
   offline like every other view. */
function renderHelp() {
  const st = stateCode && STATES[stateCode] ? STATES[stateCode] : null;
  const clinicBtn = st && WIC_CLINICS[stateCode]
    ? `<a class="btn btn-primary" href="${esc(WIC_CLINICS[stateCode])}" target="_blank" rel="noopener"><span class="icon" aria-hidden="true">🏥</span><span>${esc(t("findClinic"))} — ${esc(st.name)}</span></a>`
    : "";
  view.innerHTML = `
    <h1>${esc(t("helpTitle"))}</h1>
    <h2>${esc(t("helpWhatTitle"))}</h2>
    <div class="card"><p style="margin:0">${esc(t("helpWhat"))}</p></div>
    <h2>${esc(t("helpToolsTitle"))}</h2>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("checkItem"))}</strong></p><p style="margin:0">${esc(t("helpCheckHow"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("searchFoods"))}</strong></p><p style="margin:0">${esc(t("helpSearchHow"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("browseFoods"))}</strong></p><p style="margin:0">${esc(t("helpBrowseHow"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("myList"))}</strong></p><p style="margin:0">${esc(t("helpListHow"))}</p></div>
    <h2>${esc(t("helpAnswersTitle"))}</h2>
    <div class="card"><p style="margin:0 0 6px">${verdictBadge("yes")}</p><p style="margin:0">${esc(t("helpYesMeans"))}</p></div>
    <div class="card"><p style="margin:0 0 6px">${verdictBadge("check")}</p><p style="margin:0">${esc(t("helpCheckMeans"))}</p></div>
    <div class="card"><p style="margin:0 0 6px">${verdictBadge("no")}</p><p style="margin:0">${esc(t("helpNoMeans"))}</p></div>
    <div class="card"><p style="margin:0">${esc(t("registerFinal"))}</p></div>
    <h2>${esc(t("helpFaqTitle"))}</h2>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ1"))}</strong></p><p style="margin:0">${esc(t("helpA1"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ2"))}</strong></p><p style="margin:0">${esc(t("helpA2"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ3"))}</strong></p><p style="margin:0">${esc(t("helpA3"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ4"))}</strong></p><p style="margin:0">${esc(t("helpA4"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ5"))}</strong></p><p style="margin:0">${esc(t("helpA5"))}</p></div>
    <div class="card"><p style="margin:0 0 6px"><strong>${esc(t("helpQ6"))}</strong></p><p style="margin:0">${esc(t("helpA6"))}</p></div>
    <h2>${esc(t("helpWicTitle"))}</h2>
    <div class="card"><p style="margin:0">${esc(t("helpWic"))}</p></div>
    ${clinicBtn}
    ${saveSectionHtml()}
    <h2>${esc(t("helpReportTitle"))}</h2>
    <div class="card">
      <p style="margin:0 0 6px">${esc(t("reportIntro"))}</p>
      <p style="margin:0 0 6px">${esc(t("reportTransparency"))}</p>
      <p style="margin:0 0 10px"><strong>${esc(t("reportWarn"))}</strong></p>
      <button type="button" class="btn btn-primary" id="help-report-btn">✉️ ${esc(t("reportBtn"))}</button>
      <p class="small muted" style="margin:10px 0 0">${esc(t("reportOrWrite"))} help@coveredcart.com</p>
    </div>
    <a class="btn" href="#/">← ${esc(t("back"))} ${esc(t("home"))}</a>`;
  const rb = document.getElementById("help-report-btn");
  if (rb) rb.addEventListener("click", async () => {
    location.href = buildReportMailto(await androidVersionFromHints());
  });
  wireSaveSection();
  focusTitle();
}

/* Friendly device line for the problem-report email (v0.1.85;
   corrected v0.1.86, Bill 2026-12-16): device family + browser ONLY —
   never an OS version read from the user-agent string. Those tokens
   are frozen or capped in modern browsers: Safari's said "iOS 18" for
   a phone running iOS 26.3, and printing that as fact would send the
   diagnosis the wrong way. The one exception is Android, whose
   version may come from the browser's own Client Hints value
   (androidVersionFromHints, resolved by the tap handler) — and only
   when it actually returns one. The raw user-agent string rides
   along in the details block, labeled as browser-reported, where it
   belongs. When nothing is recognized, the raw string stands in for
   the line too, so the detail is never silently wrong. Browser test
   order matters: Edge, Samsung Internet, and Chrome-on-iOS tokens
   ride inside other agents' strings, so they are tested first. */
function reportDeviceLine(androidVersion) {
  const ua = navigator.userAgent || "";
  const parts = [];
  if (/iphone/i.test(ua)) parts.push("iPhone");
  else if (/ipad/i.test(ua)) parts.push("iPad");
  else if (/android/i.test(ua)) parts.push(androidVersion ? "Android " + androidVersion : "Android");
  else if (/windows/i.test(ua)) parts.push("Windows");
  else if (/macintosh|mac os x/i.test(ua)) parts.push("Mac");
  else if (/linux/i.test(ua)) parts.push("Linux");
  let browser = "";
  if (/edg(a|ios)?\//i.test(ua)) browser = "Edge";
  else if (/samsungbrowser\//i.test(ua)) browser = "Samsung Internet";
  else if (/fxios\/|firefox\//i.test(ua)) browser = "Firefox";
  else if (/crios\/|chrome\//i.test(ua)) browser = "Chrome";
  else if (/safari\//i.test(ua)) browser = "Safari";
  if (browser) parts.push(browser);
  return parts.length >= 2 ? parts.join(" · ") : ua;
}

/* The Android version, only when the browser itself reports it
   through User-Agent Client Hints (v0.1.86). Anything else — not
   Android, no Client Hints, no value, an error — yields "", and the
   version is left out of the report. Never guessed, and never parsed
   from the user-agent string (see reportDeviceLine). */
async function androidVersionFromHints() {
  try {
    if (!/android/i.test(navigator.userAgent || "")) return "";
    const uad = navigator.userAgentData;
    if (!uad || typeof uad.getHighEntropyValues !== "function") return "";
    const v = await uad.getHighEntropyValues(["platformVersion"]);
    const pv = v && typeof v.platformVersion === "string" ? v.platformVersion.trim() : "";
    const m = pv.match(/^(\d+)/);
    return m ? m[1] : "";
  } catch (e) { return ""; }
}

/* The problem-report email (v0.1.85), composed at tap time so the
   details block describes the phone as it is right now. A mailto: the
   draft opens in the shopper's own mail app, fully visible and
   editable — nothing leaves the phone until they send it, and the app
   itself collects nothing. Kept compact: some mail apps cut off very
   long mailto bodies. */
function buildReportMailto(androidVersion) {
  const st = stateCode && STATES[stateCode] ? STATES[stateCode].name : t("reportNoState");
  const screen = window.screen
    ? window.screen.width + " × " + window.screen.height
    : window.innerWidth + " × " + window.innerHeight;
  const lines = [
    t("reportPrompt1"), "", "",
    t("reportPrompt2"), "", "",
    t("reportPrompt3"), "", "",
    t("reportPrompt4"), "", "",
    "— " + t("reportDetailsHead"),
    t("reportDetailVersion") + ": " + APP_VERSION,
    t("reportDetailData") + ": " + (dataTag || "—"),
    t("reportDetailState") + ": " + st,
    t("reportDetailLang") + ": " + t(lang === "en" ? "reportLangEn" : "reportLangEs"),
    t("reportDetailDevice") + ": " + reportDeviceLine(androidVersion),
    t("reportDetailScreen") + ": " + screen,
    t("reportDetailInstalled") + ": " + t(isStandalone() ? "reportYes" : "reportNo"),
    t("reportDetailOnline") + ": " + t(navigator.onLine ? "reportOnline" : "reportOffline"),
    t("reportDetailUa") + ": " + (navigator.userAgent || "")
  ];
  return "mailto:help@coveredcart.com?subject=" + encodeURIComponent(t("reportSubject")) +
    "&body=" + encodeURIComponent(lines.join("\n"));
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
      /* The guard is a timestamp, not a one-shot flag (Bill, 2026-12-14:
         the test app never auto-updated until he forced it). The old
         one-shot guard was spent by the first reload even when that
         reload landed mid-propagation — version.json flips before
         app.js does — so the phone kept running the old code with the
         guard already used up, and no later check would ever retry for
         that version within the session. Now: at most one reload per
         version per 2 minutes (still loop-safe), retrying until the
         running version actually catches up. */
      const guardKey = "cc_version_reload_" + data.version;
      try {
        const last = Number(sessionStorage.getItem(guardKey) || 0);
        if (last && Date.now() - last < 120000) return;
        sessionStorage.setItem(guardKey, String(Date.now()));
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
/* While the app sits open (a phone left on the counter), re-check every
   few minutes so a fix still arrives without a foreground cycle. */
setInterval(() => { if (document.visibilityState === "visible") checkVersion(); }, 300000);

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
initData().then(() => Promise.all([loadStates(), loadStores()])).then(() => {
  /* v0.1.75: a saved state code the loaded index no longer knows (a
     future import dropping a state) must not crash every route — reset
     to the picker. Checked here, after loadStates, because the built-in
     fallback STATES only holds three states. */
  if (stateCode && !STATES[stateCode]) {
    stateCode = null;
    prefs.state = "";
    savePrefs();
  }
  setChrome(); route();
  /* First successful render: warm the saved state's packs in the
     background (best-effort, never blocks shopping), and ask the browser
     to hold onto storage so low-end devices don't evict the offline packs
     under pressure (v0.1.73). */
  if (stateCode) warmStatePacks(stateCode);
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
});

/* Exported for headless tests (harmless in the browser). */
if (typeof module !== "undefined" && module.exports) {
  module.exports = { normalizeCode, lookupIL };
}
