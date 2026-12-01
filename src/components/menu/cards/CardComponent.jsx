// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo i hook useState e useEffect da React per la gestione dello stato e degli effetti
import { useState, useEffect } from "react";
// Importo lo stile CSS per questo componente
import './card.css';

// Categorie del menu, nell'ordine in cui compaiono i bottoni
const categories = ["Primi", "Secondi", "Hamburger", "Pizze", "Desserts", "Bevande"];

// Definisco le animazioni per il contenitore dei bottoni
const buttonBox = {
    initial: {
        opacity: 0, // Opacità iniziale
        y: -100 // Posizione iniziale sopra il punto di origine
    },
    animate: {
        opacity: 1, // Opacità finale
        y: 0, // Posizione finale al punto di origine
        transition: {
            duration: 0.5 // Durata dell'animazione in secondi
        }
    }
};

// Definisco le animazioni per le carte del menu
const card = {
    initial: {
        x: -100, // Posizione iniziale a sinistra
        opacity: 0 // Opacità iniziale
    },
    animate: {
        x: 0, // Posizione finale
        opacity: 1, // Opacità finale
        transition: {
            duration: 0.5, // Durata dell'animazione in secondi
            staggerChildren: 0.1 // Tempo di ritardo tra l'animazione dei figli
        }
    }
};

function Card() {
    // Stato per tenere traccia della categoria selezionata (default: Primi)
    const [selected, setSelected] = useState(categories[0]);
    // Stato per memorizzare i dati del menu
    const [data, setData] = useState([]);
    // Stato per segnalare un eventuale errore di caricamento
    const [error, setError] = useState(false);

    // Hook useEffect per caricare i dati del menu una volta che il componente è montato
    useEffect(() => {
        // Fetch dei dati dal file JSON
        fetch('/data/menu.json')
            .then(response => {
                if (!response.ok) throw new Error(response.status); // Gestisco le risposte non valide
                return response.json(); // Converte la risposta in JSON
            })
            .then(setData) // Imposta i dati nello state
            .catch(() => setError(true)); // Segnala l'errore
    }, []); // Dipendenza vuota per eseguire l'effetto solo una volta al montaggio

    return (
        <>
            <motion.div variants={buttonBox} initial="initial" whileInView="animate" className="box">
                {categories.map(category => (
                    <motion.button
                        key={category}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelected(category)}
                        type="button"
                        className={`button-menu ${selected === category ? "active" : ""}`}
                    >
                        {category}
                    </motion.button>
                ))}
            </motion.div>

            <div className="container">
                {error && <p className="text-center pt-3">Impossibile caricare il menu. Riprova più tardi.</p>}
                <div className="row">
                    {data.filter(item => item.category === selected).map(item => (
                        <div className="col-12 col-md-3 col-lg-4 pt-3" key={item.id}>
                            <motion.div variants={card} initial="initial" whileInView="animate" whileHover={{ y: -4 }} className="food">
                                <div className="pic">
                                    <img src={item.image} alt={item.name} loading="lazy" />
                                </div>
                                <div className="food-info">
                                    <div className="food-inf">
                                        <h5 className="text-center">{item.name}</h5>
                                        <p className="price">{item.price} &euro;</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

// Esporto la funzione Card da poterla usare nel componente Menu
export default Card
