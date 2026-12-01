// Importo i moduli di framer-motion per le animazioni di entrata e uscita
import { motion, AnimatePresence } from "framer-motion";
// Importo il hook useEffect e useRef da React
import { useEffect, useRef } from "react";
// Importo PropTypes per validare le proprietà del componente
import PropTypes from "prop-types";
// Importo la funzione per formattare il prezzo
import { formatPrice } from "../../../utils/menuUtils";
// Importo lo stile CSS per questo componente
import './modal.css';

// Finestra con i dettagli di un piatto. Se "dish" è null non mostra nulla.
function DishModal({ dish, onClose }) {
    const closeButton = useRef(null);

    // Con la finestra aperta: chiudo con il tasto Esc, blocco lo scroll della pagina e sposto il focus
    useEffect(() => {
        if (!dish) return;
        const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButton.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [dish, onClose]);

    return (
        <AnimatePresence>
            {dish && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose} // Il clic sullo sfondo chiude la finestra
                >
                    <motion.div
                        className="modal-dish"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="dish-title"
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        onClick={(e) => e.stopPropagation()} // Il clic dentro non chiude la finestra
                    >
                        <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label="Chiudi">
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        <img className="modal-img" src={dish.image} alt={dish.name} />
                        <div className="modal-body">
                            <p className="modal-category">{dish.category}</p>
                            <h3 id="dish-title">{dish.name}</h3>
                            <p className="price modal-price">{formatPrice(dish.price)} &euro;</p>

                            {dish.tags?.length > 0 && (
                                <ul className="modal-chips">
                                    {dish.tags.map(tag => <li key={tag} className="chip">{tag}</li>)}
                                </ul>
                            )}

                            <h4>Ingredienti</h4>
                            <p>{dish.ingredients?.join(", ")}</p>

                            <h4>Allergeni</h4>
                            {dish.allergens?.length > 0 ? (
                                <ul className="modal-chips">
                                    {dish.allergens.map(a => <li key={a} className="chip chip-allergen">{a}</li>)}
                                </ul>
                            ) : (
                                <p>Nessun allergene dichiarato.</p>
                            )}
                            <small className="modal-note">Informazioni indicative: per allergie o intolleranze chiedi al nostro personale.</small>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

DishModal.propTypes = {
    dish: PropTypes.shape({
        name: PropTypes.string.isRequired,
        image: PropTypes.string,
        category: PropTypes.string,
        price: PropTypes.number,
        ingredients: PropTypes.arrayOf(PropTypes.string),
        allergens: PropTypes.arrayOf(PropTypes.string),
        tags: PropTypes.arrayOf(PropTypes.string),
    }),
    onClose: PropTypes.func.isRequired,
};

// Esporto il componente DishModal da poter usare nel componente Card
export default DishModal;
