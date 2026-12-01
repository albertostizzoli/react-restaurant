import { motion } from "framer-motion"; // Importo il modulo motion da framer-motion per le animazioni
import PropTypes from "prop-types"; // Importo PropTypes per validare le proprietà del componente
import { useLocale } from "../../../hooks/useLocale"; // Importo il hook per le traduzioni

function Button({ setOpen }) {
    const { t } = useLocale();
    return (
        // Bottone che cambia lo stato 'open' al click
        <button onClick={() => setOpen((prev) => !prev)} className="toggle-button" aria-label={t("nav.toggle")}>
            {/* Icona del menu, visibile quando lo stato è 'closed' */}
            <motion.i 
                className="fa-solid fa-bars" 
                variants={{
                    open: { display: "none", scale: 0 }, // Nasconde l'icona quando lo stato è 'open'
                    closed: { display: "block" } // Mostra l'icona quando lo stato è 'closed'
                }} 
                transition={{ duration: 0.5 }} // Durata della transizione per la scala
            ></motion.i>
            {/* Icona della 'X', visibile quando lo stato è 'open' */}
            <motion.i 
                className="fa-solid fa-x" 
                variants={{
                    closed: { display: "none", scale: 0 }, // Nasconde l'icona quando lo stato è 'closed'
                    open: { display: "block" } // Mostra l'icona quando lo stato è 'open'
                }}
            ></motion.i>
        </button>
    );
}

Button.propTypes = {
    setOpen: PropTypes.func.isRequired,
};

export default Button; // Esporto il componente Button da poter usare nel componente Sidebar
