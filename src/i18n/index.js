// Configurazione delle traduzioni (italiano / inglese)
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import it from "./locales/it.json";
import en from "./locales/en.json";

// Lingua iniziale: quella salvata dall'utente, altrimenti quella del browser (italiano o inglese)
const saved = localStorage.getItem("lang");
const initial = saved === "it" || saved === "en"
    ? saved
    : (navigator.language || "it").toLowerCase().startsWith("it") ? "it" : "en";

i18n.use(initReactI18next).init({
    resources: { it: { translation: it }, en: { translation: en } },
    lng: initial,
    fallbackLng: "it",
    interpolation: { escapeValue: false }, // React protegge già dall'XSS
});

// A ogni cambio di lingua aggiorno l'attributo lang della pagina e salvo la scelta
document.documentElement.lang = initial;
i18n.on("languageChanged", (lng) => {
    document.documentElement.lang = lng;
    localStorage.setItem("lang", lng);
});

export default i18n;
