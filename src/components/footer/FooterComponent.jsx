// Importo lo stile CSS per il componente
import './footer.css';
// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo i dati del ristorante (indirizzo, orari, mappa)
import { info, mapQuery, getHoursLines } from "../../data/restaurantInfo";

function Footer() {
    // Definisco le animazioni per tutto il componente Footer
    const title = {
        initial: {
            opacity: 0, // Inizialmente il titolo è trasparente
            y: -100 // Inizialmente il titolo è posizionato 100px sopra
        },
        animate: {
            opacity: 1, // Il titolo diventa visibile
            y: 0, // Il titolo si sposta nella sua posizione originale
            transition: {
                duration: 1 // Durata dell'animazione in secondi
            }
        }
    }

    return (
        // Contenitore principale del footer con animazione condizionale basata sulla visibilità
        <motion.div initial="initial" whileInView="animate" variants={title} className="footer container">
            <h2>CONTATTI</h2>
            <div className="row text-start">
                <div className="col-12 col-md-6 col-lg-3 mt-5">
                    <h6>CONTATTACI</h6>
                    <ul>
                        <li><strong>Indirizzo:</strong> {info.address}{info.city && `, ${info.city}`}</li>
                        <li><strong>Mail:</strong> <a href={`mailto:${info.email}`}>{info.email}</a></li>
                        <li><strong>Telefono:</strong> <a href={`tel:${info.phone.replace(/\s/g, "")}`}>{info.phone}</a></li>
                    </ul>
                </div>
                <div className="col-12 col-md-6 col-lg-3 mt-5">
                    <h6>ORARI</h6>
                    <ul>
                        {getHoursLines().map(({ days, text }) => (
                            <li key={days}><strong>{days}:</strong> {text}</li>
                        ))}
                    </ul>
                </div>
                <div className="col-12 col-md-6 col-lg-3 mt-5">
                    <h6>LINKS</h6>
                    <ul className="footer-links">
                        {/* Link alle sezioni della pagina (gli id sono definiti in App.jsx) */}
                        <li><a href="#Home">Home</a></li>
                        <li><a href="#Noi">Noi</a></li>
                        <li><a href="#Menu">Menu</a></li>
                        <li><a href="#Prenota">Prenota</a></li>
                        <li><a href="#Contatti">Contatti</a></li>
                    </ul>
                </div>
                <div className="col-12 col-md-6 col-lg-3 mt-5">
                    <h6>SEGUICI SU</h6>
                    <div className="d-flex">
                        {/* Icone con l'effetto whileHover e whileTap da framer-motion */}
                        <motion.a href="#" aria-label="Facebook" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-facebook fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="Instagram" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-instagram fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="X" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-x-twitter fa-2x me-3"></i></motion.a>
                        <motion.a href="#" aria-label="YouTube" whileHover={{ scale: 1.4 }} whileTap={{ scale: 0.9 }}><i className="fa-brands fa-youtube fa-2x me-3"></i></motion.a>
                    </div>
                </div>
                {/* Mappa incorporata (carica Google Maps solo quando arriva in vista) */}
                <div className="col-12 mt-5">
                    <iframe
                        className="footer-map"
                        title={`Mappa: dove si trova ${info.name}`}
                        src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <p className="text-center mt-2">
                        <a className="footer-maplink" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer">
                            <i className="fa-solid fa-location-dot"></i> Apri in Google Maps
                        </a>
                    </p>
                </div>
                <div className="col-12 text-center copyright">
                    <small>Copyright © {new Date().getFullYear()} {info.name}. Tutti i diritti riservati</small>
                </div>
            </div>
        </motion.div>
    )
}

// Esporto la funzione Footer da poter usare nel componente App
export default Footer;
