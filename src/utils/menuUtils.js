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
