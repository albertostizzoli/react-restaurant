// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";
// Importo lo stile CSS per il componente
import './language.css';

// Pulsante per passare da italiano a inglese: mostra il codice della lingua verso cui si passa
function LanguageSwitcher() {
    const { t, lang, changeLanguage } = useLocale();

    return (
        <motion.button
            type="button"
            className="lang-toggle"
            onClick={() => changeLanguage(lang === "it" ? "en" : "it")}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label={t("lang.switchTo")}
            title={t("lang.switchTo")}
        >
            {t("lang.code")}
        </motion.button>
    );
}

// Esporto il componente LanguageSwitcher da poter usare nella sidebar
export default LanguageSwitcher;
