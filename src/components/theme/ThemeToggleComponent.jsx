// Importo il hook useState e useEffect da React
import { useState, useEffect } from "react";
// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo lo stile CSS per il componente
import './theme.css';
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";

// Legge il tema salvato (default: scuro)
const getInitialTheme = () => localStorage.getItem('theme') === 'light' ? 'light' : 'dark';

function ThemeToggle() {
    const { t } = useLocale();
    // Stato con il tema corrente: 'dark' o 'light'
    const [theme, setTheme] = useState(getInitialTheme);

    // Ogni volta che il tema cambia lo applico a <html> e lo salvo nel browser
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('theme', theme);
    }, [theme]);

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

// Esporto il componente ThemeToggle da poter usare nel componente Navbar
export default ThemeToggle;
