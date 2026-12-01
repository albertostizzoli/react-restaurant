// Importo il hook delle traduzioni
import { useTranslation } from "react-i18next";
// Importo le utilità per lingua e prezzi
import { localeOf, formatPrice } from "../utils/menuUtils";

// Hook unico per i componenti: traduzioni (t), lingua ("it" o "en"), locale per date e numeri, prezzo formattato
export function useLocale() {
    const { t, i18n } = useTranslation();
    const lang = i18n.language?.startsWith("en") ? "en" : "it";
    const locale = localeOf(lang);
    const price = (value) => formatPrice(value, locale);
    return { t, lang, locale, price, changeLanguage: i18n.changeLanguage };
}
