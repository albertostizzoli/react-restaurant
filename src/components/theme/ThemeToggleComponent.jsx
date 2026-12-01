// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo lo stile CSS per il componente
import './theme.css';
// Importo il hook per le traduzioni e quello per il tema condiviso
import { useLocale } from "../../hooks/useLocale";
import { useTheme, setTheme } from "../../hooks/useTheme";

function ThemeToggle() {
    const { t } = useLocale();
    // Tema corrente: 'dark' o 'light' (condiviso con gli altri pulsanti del tema)
    const theme = useTheme();
    const isDark = theme === 'dark';

    return (
        <motion.button
            type="button"
            className="theme-toggle"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isDark ? t("theme.toLight") : t("theme.toDark")}
            title={isDark ? t("theme.titleLight") : t("theme.titleDark")}
        >
            {/* Mostro il sole nel tema scuro (per passare al chiaro) e la luna nel tema chiaro */}
            <i className={isDark ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
        </motion.button>
    );
}

// Esporto il componente ThemeToggle da poter usare nella navbar e nella sidebar
export default ThemeToggle;
