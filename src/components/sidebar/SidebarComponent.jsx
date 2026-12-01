import { useState, useEffect, useCallback } from "react"; // Importo i hook di React
import { motion } from "framer-motion"; // Importo il modulo motion da framer-motion per animazioni
import './sidebar.css'; // Importo il file CSS per gli stili del componente Sidebar
import Button from "./button/ButtonComponent"; // Importo il componente Button
import Links from "./links/LinksComponent"; // Importo il componente Links
import { useDialog } from "../../hooks/useDialog"; // Importo il comportamento comune delle finestre

function Sidebar() {
    // Definisco una variabile di stato 'open' con il suo setter 'setOpen', inizialmente impostata su false
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    // Con la sidebar aperta: Esc per chiudere e scroll della pagina bloccato
    useDialog(open, close);

    // Se la finestra diventa abbastanza larga per la navbar da desktop (992px), chiudo la sidebar
    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 992px)");
        const onChange = (e) => { if (e.matches) setOpen(false); };
        desktop.addEventListener("change", onChange);
        return () => desktop.removeEventListener("change", onChange);
    }, []);

    // Definisco le varianti per l'animazione della sidebar
    const variants = {
        open: {
            // Quando 'open' è true, la clipPath si espande per mostrare la sidebar
            // Il cerchio parte dal pulsante (45px, 40px) e cresce fino a coprire tutto lo schermo
            clipPath: 'circle(2500px at 45px 40px)',
            visibility: 'visible',
            transition: {
                type: 'spring', // Tipo di transizione
                stiffness: 20, // Rigidità della molla
            }
        },
        closed: {
            // Quando 'open' è false, la clipPath si riduce a zero per nascondere la sidebar
            clipPath: 'circle(0px at 45px 40px)',
            // A fine animazione il menu viene nascosto del tutto: così i suoi link non si raggiungono con il tasto Tab
            transitionEnd: { visibility: 'hidden' },
            transition: {
                delay: 0.5, // Ritardo prima della transizione
                type: 'spring', // Tipo di transizione
                stiffness: 400, // Rigidità della molla
                damping: 40 // Ammortizzazione della molla
            }
        }
    };

    return (
        // Componente principale della sidebar con animazione condizionale basata sullo stato 'open'
        <motion.div className="side-bar d-flex flex-column justify-content-center align-items-center" animate={open ? 'open' : 'closed'}>
            <motion.div className="back" variants={variants}>
                {/* Componente Links, checontiene i link della sidebar */}
                <Links onNavigate={close}></Links>
            </motion.div>
            {/* Componente Button, che  cambia lo stato 'open' quando viene cliccato */}
            <Button setOpen={setOpen}></Button>
        </motion.div>
    );
}

export default Sidebar; // Esporto il componente Sidebar da poter usare nel componente Navbar
