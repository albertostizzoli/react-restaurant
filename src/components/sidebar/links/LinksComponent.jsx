import { motion } from "framer-motion"; // Importo il modulo motion da framer-motion per le animazioni
import { NavLink } from "react-router-dom"; // Importo NavLink: un link che sa se la pagina è quella attuale
import PropTypes from "prop-types"; // Importo PropTypes per validare le proprietà del componente
import ThemeToggle from "../../theme/ThemeToggleComponent"; // Importo il pulsante per il cambio tema
import LanguageSwitcher from "../../language/LanguageSwitcherComponent"; // Importo il pulsante per il cambio lingua
import { useLocale } from "../../../hooks/useLocale"; // Importo il hook per le traduzioni

// Pagine del sito: "to" è l'indirizzo, "label" la chiave della traduzione
const items = [
    { to: "/", label: "nav.home" },
    { to: "/chi-siamo", label: "nav.about" },
    { to: "/menu", label: "nav.menu" },
    { to: "/prenota", label: "nav.book" },
    { to: "/contatti", label: "nav.contacts" },
];

function Links({ onNavigate }) {
    const { t } = useLocale();

    // Definisco le varianti per l'animazione dei collegamenti (links)
    const links = {
        open: {
            transition: {
                staggerChildren: 0.01, // Ritardo di 0.01 secondi tra l'animazione di ciascun figlio quando la sidebar è aperta
            }
        },
        closed: {
            transition: {
                staggerChildren: 0.05, // Ritardo di 0.05 secondi tra l'animazione di ciascun figlio quando la sidebar è chiusa
                staggerDirection: -1 // Inverte la direzione della transizione
            }
        }
    };

    // Definisco le varianti per l'animazione dei singoli elementi dei collegamenti
    const itemLinks = {
        open: {
            y: 0, // Sposto l'elemento nella sua posizione originale sull'asse y
            opacity: 1 // Rende l'elemento completamente visibile
        },
        closed: {
            y: 50, // Sposto l'elemento 50px verso il basso sull'asse y
            opacity: 0 // Rende l'elemento trasparente
        }
    };

    return (
        // Contenitore principale dei collegamenti con animazione condizionale basata sullo stato 'open' della sidebar
        <motion.div className="links d-flex flex-column justify-content-center align-items-center gap-3" variants={links}>
            {items.map(({ to, label }) => (
                // Un collegamento per ogni pagina, con varianti di animazione e effetti hover/tap
                <motion.div key={to} variants={itemLinks} whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                    {/* "end" sulla Home evita che resti evidenziata anche nelle altre pagine; al clic la sidebar si chiude */}
                    <NavLink to={to} end={to === "/"} onClick={onNavigate}>
                        {t(label)}
                    </NavLink>
                </motion.div>
            ))}
            <motion.div className="icons" variants={itemLinks}>
                <motion.a href="#" aria-label="Facebook" whileHover={{scale: 1.4}} whileTap={{scale: 0.9}}><i className="fa-brands fa-facebook"></i></motion.a>
                <motion.a href="#" aria-label="Instagram" whileHover={{scale: 1.4}} whileTap={{scale: 0.9}}><i className="fa-brands fa-instagram"></i></motion.a>
                <motion.a href="#" aria-label="X" whileHover={{scale: 1.4}} whileTap={{scale: 0.9}}><i className="fa-brands fa-x-twitter"></i></motion.a>
                <motion.a href="#" aria-label="YouTube" whileHover={{scale: 1.4}} whileTap={{scale: 0.9}}><i className="fa-brands fa-youtube"></i></motion.a>
            </motion.div>
            {/* Pulsanti per cambiare tema e lingua, animati come gli altri elementi */}
            <motion.div className="d-flex gap-3" variants={itemLinks}>
                <ThemeToggle></ThemeToggle>
                <LanguageSwitcher></LanguageSwitcher>
            </motion.div>
        </motion.div>
    );
}

Links.propTypes = {
    onNavigate: PropTypes.func,
};

export default Links; // Esporto il componente Links da poter usare nel componente Sidebar
