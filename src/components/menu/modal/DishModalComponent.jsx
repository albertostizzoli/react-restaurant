// Importo i moduli di framer-motion per le animazioni di entrata e uscita
import { motion, AnimatePresence } from "framer-motion";
// Importo il hook useRef da React
import { useRef } from "react";
// Importo PropTypes per validare le proprietà del componente
import PropTypes from "prop-types";
// Importo il comportamento comune delle finestre
import { useDialog } from "../../../hooks/useDialog";
// Importo gli ingredienti nella lingua scelta e il hook per le traduzioni
import { ingredientsOf, getTags } from "../../../utils/menuUtils";
import { useLocale } from "../../../hooks/useLocale";
// Importo lo stile CSS per questo componente
import './modal.css';

// Finestra con i dettagli di un piatto. Se "dish" è null non mostra nulla.
function DishModal({ dish, onClose }) {
    const { t, lang, price } = useLocale();
    const closeButton = useRef(null);

    // Esc per chiudere, scroll bloccato e focus sul pulsante di chiusura
    useDialog(Boolean(dish), onClose, closeButton);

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
                        <button ref={closeButton} type="button" className="modal-close" onClick={onClose} aria-label={t("dish.close")}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        {/* Versione grande della foto (se manca uso la miniatura della card).
                            Le foto sono in formato 4:3, quindi tutte le finestre hanno la foto della stessa dimensione */}
                        <img className="modal-img" src={dish.imageFull ?? dish.image} alt={dish.name} />
                        <div className="modal-body">
                            <p className="modal-category">{t(`categories.${dish.category}`)}</p>
                            <h3 id="dish-title">{dish.name}</h3>
                            <p className="price modal-price">{price(dish.price)} &euro;</p>

                            {/* Tag scritti nel menu più quelli derivati dagli allergeni (vegano, senza glutine, senza lattosio) */}
                            <ul className="modal-chips">
                                {getTags(dish).map(tag => <li key={tag} className="chip">{t(`tags.${tag}`)}</li>)}
                            </ul>

                            <h4>{t("dish.ingredients")}</h4>
                            <p>{ingredientsOf(dish, lang).join(", ")}</p>

                            <h4>{t("dish.allergens")}</h4>
                            {dish.allergens?.length > 0 ? (
                                <ul className="modal-chips">
                                    {dish.allergens.map(a => <li key={a} className="chip chip-allergen">{t(`allergens.${a}`)}</li>)}
                                </ul>
                            ) : (
                                <p>{t("dish.noAllergens")}</p>
                            )}
                            <small className="modal-note">{t("dish.note")}</small>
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
        imageFull: PropTypes.string,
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
