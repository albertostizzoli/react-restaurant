// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";
// Importo i dati del ristorante (indirizzo, orari, mappa)
import { info, mapQuery, getHoursLines } from "../../data/restaurantInfo";
// Importo lo stile CSS per il componente
import './contacts.css';

function Contacts() {
    const { t, locale } = useLocale();

    // Definisco le animazioni per il titolo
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
    };

    return (
        <div className="contacts container">
            <motion.h2 initial="initial" whileInView="animate" variants={title}>{t("contacts.title")}</motion.h2>
            <div className="row text-start justify-content-center">
                <div className="col-12 col-md-6 mt-5">
                    <h6>{t("contacts.contactUs")}</h6>
                    <ul>
                        <li><strong>{t("contacts.address")}:</strong> {info.address}{info.city && `, ${info.city}`}</li>
                        <li><strong>{t("contacts.mail")}:</strong> <a href={`mailto:${info.email}`}>{info.email}</a></li>
                        <li><strong>{t("contacts.phone")}:</strong> <a href={`tel:${info.phone.replace(/\s/g, "")}`}>{info.phone}</a></li>
                    </ul>
                </div>
                <div className="col-12 col-md-6 mt-5">
                    <h6>{t("contacts.hours")}</h6>
                    <ul>
                        {getHoursLines(locale, t("contacts.closed")).map(({ days, text }) => (
                            <li key={days}><strong>{days}:</strong> {text}</li>
                        ))}
                    </ul>
                </div>
                {/* Mappa incorporata (carica Google Maps solo quando arriva in vista) */}
                <div className="col-12 mt-4">
                    <iframe
                        className="contacts-map"
                        title={t("contacts.mapTitle", { name: info.name })}
                        src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                    <p className="text-center mt-2">
                        <a className="contacts-maplink" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`} target="_blank" rel="noreferrer">
                            <i className="fa-solid fa-location-dot"></i> {t("contacts.openMaps")}
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}

// Esporto la funzione Contacts da poter usare nella pagina Contatti
export default Contacts;
