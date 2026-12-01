// Importo lo stile CSS per il componente
import './footer.css';
// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il link di react-router
import { Link } from "react-router-dom";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";
// Importo i dati del ristorante
import { info } from "../../data/restaurantInfo";

// Pagine del sito: "to" è l'indirizzo, "label" la chiave della traduzione
const links = [
    { to: "/", label: "nav.home" },
    { to: "/chi-siamo", label: "nav.about" },
    { to: "/menu", label: "nav.menu" },
    { to: "/prenota", label: "nav.book" },
    { to: "/contatti", label: "nav.contacts" },
];

function Footer() {
    const { t } = useLocale();

    return (
        <div className="footer container">
            <div className="row text-start">
                <div className="col-12 col-md-6 mt-4">
                    <h6>{t("footer.links")}</h6>
                    <ul className="footer-links">
                        {links.map(({ to, label }) => (
                            <li key={to}><Link to={to}>{t(label)}</Link></li>
                        ))}
                    </ul>
                </div>
                <div className="col-12 col-md-6 mt-4">
                    <h6>{t("footer.follow")}</h6>
                    <div className="d-flex">
                        {/* Icone con l'effetto whileHover e whileTap da framer-motion */}
                        <motion.a href="#" aria-label="Facebook" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-facebook fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="Instagram" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-instagram fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="X" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-x-twitter fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="YouTube" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-youtube fa-2x me-3"></i></motion.a>
                    </div>
                </div>
                <div className="col-12 text-center copyright">
                    <small>{t("footer.copyright", { year: new Date().getFullYear(), name: info.name })}</small>
                </div>
            </div>
        </div>
    )
}

// Esporto la funzione Footer da poter usare nel componente Layout
export default Footer;
