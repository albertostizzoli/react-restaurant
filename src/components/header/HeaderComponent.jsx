// Importo lo stile CSS per il componente
import './header.css';
// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il link di react-router (cambia pagina senza ricaricare il sito)
import { Link } from "react-router-dom";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";
// Importo i dati del ristorante (il nome è il titolo della pagina)
import { info } from "../../data/restaurantInfo";
// Importo l'immagine del componente
import Hamburger from '../../assets/img/hamburger.png';

function Header() {
    const { t } = useLocale();

    // Definisco le animazioni per il testo
    const text = {
        initial: {
            x: -100, // Il testo parte da 100px a sinistra
            opacity: 0 // Il testo parte con opacità 0 (invisibile)
        },
        animate: {
            x: 0, // Il testo si sposta nella posizione originale
            opacity: 1, // Il testo diventa completamente visibile
            transition: {
                duration: 1, // Durata dell'animazione in secondi
                staggerChildren: 0.1 // Ritardo di 0.1 secondi tra l'animazione di ciascun figlio
            }
        }
    };

    // Definisco le animazioni per l'immagine
    const image = {
        initial: {
            x: 100, // L'immagine parte da 100px a destra
            opacity: 0 // L'immagine parte con opacità 0 (invisibile)
        },
        animate: {
            x: 0, // L'immagine si sposta nella posizione originale
            opacity: 1, // L'immagine diventa completamente visibile
            transition: {
                duration: 1, // Durata dell'animazione in secondi
                staggerChildren: 0.1 // Ritardo di 0.1 secondi tra l'animazione di ciascun figlio
            }
        }
    };

    return (
        <div className="header">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-12 col-md-6 text-left">
                        {/* Contenitore del testo animato */}
                        <motion.div className="text d-flex flex-column justify-content-center" variants={text} initial="initial" whileInView="animate">
                            <h1>{info.name}</h1>
                            <h2>{t("hero.subtitle")}</h2>
                            {/* Pulsanti animati che portano alle pagine di prenotazione e menu */}
                            <motion.div className="buttons pt-2 d-flex flex-wrap gap-3" variants={text}>
                                <motion.div variants={text} whileHover={{ scale: 1.1 }}>
                                    <Link to="/prenota" className="btn-hero">{t("hero.book")}</Link>
                                </motion.div>
                                <motion.div variants={text} whileHover={{ scale: 1.1 }}>
                                    <Link to="/menu" className="btn-hero btn-hero-outline">{t("hero.menu")}</Link>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                    {/* Contenitore dell'immagine animata */}
                    <motion.div variants={image} initial="initial" whileInView="animate" className="col-md-6">
                        <img className="hamburger img-fluid" src={Hamburger} alt={t("hero.imageAlt")} />
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

// Esporto la funzione Header da poter usare nella pagina Home
export default Header;
