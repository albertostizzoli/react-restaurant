// Formatta un prezzo con due decimali secondo la lingua: 12.5 -> "12,50" (it) oppure "12.50" (en)
export const formatPrice = (price, locale = "it-IT") =>
    Number(price).toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// Normalizza un testo per la ricerca: minuscolo e senza accenti ("Caffè" -> "caffe")
export const normalize = (text) =>
    text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

// Codice di lingua per le date e i nomi dei giorni ("it" -> "it-IT", "en" -> "en-GB")
export const localeOf = (lang) => (lang === "en" ? "en-GB" : "it-IT");

// Ingredienti di un piatto nella lingua scelta (in inglese usa "ingredientsEn" se presente)
export const ingredientsOf = (dish, lang) =>
    (lang === "en" && dish.ingredientsEn?.length ? dish.ingredientsEn : dish.ingredients) ?? [];

// Ordine in cui compaiono i tag di un piatto
const TAG_ORDER = ["Vegetariano", "Vegano", "Piccante", "Senza glutine", "Senza lattosio"];
// Categorie di bevande
const DRINK_CATEGORIES = ["Bevande", "Caffe"];
// Allergeni di origine animale: un piatto che ne contiene uno non può essere vegano
const ANIMAL_ALLERGENS = ["Uova", "Latte", "Pesce", "Molluschi"];

// Tag di un piatto: quelli scritti in menu.json (Vegetariano, Piccante) più quelli che derivano dagli allergeni dichiarati.
// Derivarli evita che i dati si contraddicano: se cambi gli allergeni di un piatto, cambiano anche i filtri.
//  - Vegetariano: scritto in menu.json; le bevande (Bevande e Caffe) lo sono sempre, se non contengono pesce o molluschi
//  - Vegano: vegetariano senza uova, latte, pesce né molluschi
//  - Senza glutine: il glutine non è tra gli allergeni
//  - Senza lattosio: il latte non è tra gli allergeni
// Sono indicazioni di massima: non garantiscono l'assenza di contaminazioni in cucina.
export const getTags = (dish) => {
    const allergens = dish.allergens ?? [];
    const tags = new Set(dish.tags ?? []);
    const hasFish = allergens.some(a => a === "Pesce" || a === "Molluschi");
    const hasAnimal = allergens.some(a => ANIMAL_ALLERGENS.includes(a));
    if (DRINK_CATEGORIES.includes(dish.category) && !hasFish) tags.add("Vegetariano");
    if (tags.has("Vegetariano") && !hasAnimal) tags.add("Vegano");
    if (!allergens.includes("Glutine")) tags.add("Senza glutine");
    if (!allergens.includes("Latte")) tags.add("Senza lattosio");
    return TAG_ORDER.filter(tag => tags.has(tag));
};
