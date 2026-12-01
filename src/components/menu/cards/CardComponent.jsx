// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo i hook useState, useEffect, useMemo e useCallback da React
import { useState, useEffect, useMemo, useCallback } from "react";
// Importo il componente con i dettagli del piatto
import DishModal from "../modal/DishModalComponent";
// Importo il carrello
import { useCart } from "../../../context/cartContext";
// Importo le funzioni di utilità per la ricerca e i tag dei piatti
import { normalize, getTags } from "../../../utils/menuUtils";
// Importo il hook per le traduzioni
import { useLocale } from "../../../hooks/useLocale";
// Importo lo stile CSS per questo componente
import './card.css';

// Categorie del menu, nell'ordine in cui compaiono i bottoni
const categories = ["Primi", "Secondi", "Hamburger", "Pizze", "Desserts", "Caffe", "Bevande"];
// Filtri rapidi: corrispondono ai tag restituiti da getTags (alcuni sono in menu.json, altri derivano dagli allergeni)
const tagFilters = ["Vegetariano", "Vegano", "Piccante", "Senza glutine", "Senza lattosio"];
// Icone dei tag (quelli senza icona mostrano solo il testo)
const tagIcons = { Vegetariano: "fa-leaf", Vegano: "fa-seedling", Piccante: "fa-pepper-hot" };
// Filtri dietetici: se ne è attivo uno compare l'avviso che sono indicativi
const dietFilters = ["Vegano", "Senza glutine", "Senza lattosio"];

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
    const { t, price } = useLocale();
    // Funzione per aggiungere un piatto al carrello
    const { add } = useCart();
    // Stato per tenere traccia della categoria selezionata (default: Primi)
    const [selected, setSelected] = useState(categories[0]);
    // Stato per memorizzare i dati del menu
    const [data, setData] = useState([]);
    // Stato per segnalare un eventuale errore di caricamento
    const [error, setError] = useState(false);
    // Testo della ricerca
    const [query, setQuery] = useState("");
    // Filtri rapidi attivi (es. "Vegetariano")
    const [activeTags, setActiveTags] = useState([]);
    // Piatto di cui mostrare i dettagli (null = finestra chiusa)
    const [dish, setDish] = useState(null);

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

    const searching = query.trim() !== "";

    // Piatti da mostrare: con una ricerca attiva cerco in tutto il menu (per nome o ingrediente),
    // altrimenti mostro la categoria selezionata. I filtri rapidi si applicano in entrambi i casi.
    const visible = useMemo(() => {
        const q = normalize(query.trim());
        return data.filter(item => {
            if (q) {
                const found = normalize(item.name).includes(q)
                    || [...(item.ingredients ?? []), ...(item.ingredientsEn ?? [])].some(ing => normalize(ing).includes(q));
                if (!found) return false;
            } else if (item.category !== selected) {
                return false;
            }
            const tags = getTags(item);
            return activeTags.every(tag => tags.includes(tag));
        });
    }, [data, query, selected, activeTags]);

    // Scegliere una categoria azzera la ricerca
    const chooseCategory = (category) => {
        setSelected(category);
        setQuery("");
    };

    // Attiva o disattiva un filtro rapido
    const toggleTag = (tag) => {
        setActiveTags(tags => tags.includes(tag) ? tags.filter(t => t !== tag) : [...tags, tag]);
    };

    // Funzione stabile per chiudere il dettaglio (evita di rieseguire l'effetto del modale a ogni render)
    const closeDish = useCallback(() => setDish(null), []);

    const showCount = searching || activeTags.length > 0;
    const showDietNote = activeTags.some(tag => dietFilters.includes(tag));

    return (
        <>
            <motion.div variants={buttonBox} initial="initial" whileInView="animate" className="box">
                {categories.map(category => (
                    <motion.button
                        key={category}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => chooseCategory(category)}
                        type="button"
                        className={`button-menu ${!searching && selected === category ? "active" : ""}`}
                    >
                        {t(`categories.${category}`)}
                    </motion.button>
                ))}
            </motion.div>

            {/* Barra di ricerca e filtri rapidi */}
            <div className="toolbar">
                <div className="search">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder={t("menu.searchPlaceholder")}
                        aria-label={t("menu.searchLabel")}
                    />
                    {searching && (
                        <button type="button" className="search-clear" onClick={() => setQuery("")} aria-label={t("menu.clearSearch")}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                    )}
                </div>
                <div className="tag-filters">
                    {tagFilters.map(tag => (
                        <button
                            key={tag}
                            type="button"
                            className={`tag-filter ${activeTags.includes(tag) ? "active" : ""}`}
                            aria-pressed={activeTags.includes(tag)}
                            onClick={() => toggleTag(tag)}
                        >
                            {tagIcons[tag] && <i className={`fa-solid ${tagIcons[tag]}`}></i>} {t(`tags.${tag}`)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="container">
                {error && <p className="text-center pt-3">{t("menu.loadError")}</p>}
                {showCount && !error && (
                    <p className="results text-center" role="status">
                        {visible.length === 0 ? t("menu.noResults") : t("menu.results", { count: visible.length })}
                    </p>
                )}
                {showDietNote && <p className="results text-center diet-note">{t("menu.dietNote")}</p>}
                <div className="row">
                    {visible.map(item => (
                        <div className="col-12 col-md-3 col-lg-4 pt-3" key={item.id}>
                            <motion.div
                                variants={card}
                                initial="initial"
                                whileInView="animate"
                                whileHover={{ y: -4 }}
                                className="food"
                            >
                                {/* Zona cliccabile che apre il dettaglio del piatto */}
                                <button type="button" className="food-main" onClick={() => setDish(item)} aria-label={t("menu.details", { name: item.name })}>
                                    <div className="pic">
                                        <img src={item.image} alt="" loading="lazy" />
                                    </div>
                                    <div className="food-info">
                                        <div className="food-inf">
                                            <h5 className="text-center">{item.name}</h5>
                                            <p className="price">{price(item.price)} &euro;</p>
                                            {/* Piccole icone per i piatti vegetariani, vegani e piccanti */}
                                            <div className="food-icons">
                                                {/* Un piatto vegano mostra solo l'icona vegana (è già anche vegetariano) */}
                                                {getTags(item)
                                                    .filter((tag, _, tags) => tagIcons[tag] && !(tag === "Vegetariano" && tags.includes("Vegano")))
                                                    .map(tag => (
                                                        <i key={tag} className={`fa-solid ${tagIcons[tag]}`} title={t(`tags.${tag}`)}></i>
                                                    ))}
                                            </div>
                                        </div>
                                    </div>
                                </button>
                                {/* Pulsante separato per aggiungere il piatto al carrello */}
                                <motion.button
                                    type="button"
                                    className="add-btn"
                                    onClick={() => add(item)}
                                    whileTap={{ scale: 0.85 }}
                                    aria-label={t("menu.add", { name: item.name })}
                                    title={t("menu.addTitle")}
                                >
                                    <i className="fa-solid fa-plus"></i>
                                </motion.button>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Finestra con il dettaglio del piatto */}
            <DishModal dish={dish} onClose={closeDish} />
        </>
    )
}

// Esporto la funzione Card da poterla usare nel componente Menu
export default Card
