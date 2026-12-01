// Importo i moduli di framer-motion per le animazioni
import { motion, AnimatePresence } from "framer-motion";
// Importo i hook useState e useRef da React
import { useState, useRef, useCallback } from "react";
// Importo il carrello e il comportamento comune delle finestre
import { useCart } from "../../context/cartContext";
import { useDialog } from "../../hooks/useDialog";
// Importo la funzione per formattare i prezzi
import { formatPrice } from "../../utils/menuUtils";
// Importo lo stile CSS per questo componente
import './cart.css';

const ORDERS_KEY = "orders";

// Salva l'ordine nel browser (non c'è un server: restano solo gli ultimi 20 ordini)
function saveOrder(order) {
    try {
        const saved = JSON.parse(localStorage.getItem(ORDERS_KEY));
        const orders = Array.isArray(saved) ? saved : [];
        localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders].slice(0, 20)));
    } catch {
        // Se il salvataggio fallisce l'ordine viene comunque confermato a schermo
    }
}

function Cart() {
    const { items, count, total, increase, decrease, remove, clear } = useCart();
    // Stato per aprire e chiudere il pannello
    const [open, setOpen] = useState(false);
    // Ordine appena confermato (null = si sta ancora compilando il carrello)
    const [confirmed, setConfirmed] = useState(null);
    // Dati facoltativi dell'ordine
    const [table, setTable] = useState("");
    const [note, setNote] = useState("");

    const closeButton = useRef(null);

    const close = useCallback(() => {
        setOpen(false);
        setConfirmed(null); // Alla prossima apertura si riparte dal carrello
    }, []);

    // Esc per chiudere, scroll bloccato e focus sul pulsante di chiusura
    useDialog(open, close, closeButton);

    // Conferma l'ordine: lo salvo, svuoto il carrello e mostro il riepilogo
    const confirmOrder = () => {
        const order = {
            id: `ORD-${Date.now().toString(36).toUpperCase()}`,
            date: new Date().toISOString(),
            table: table.trim(),
            note: note.trim(),
            items,
            total,
        };
        saveOrder(order);
        setConfirmed(order);
        clear();
        setTable("");
        setNote("");
    };

    return (
        <>
            {/* Pulsante flottante con il numero di articoli */}
            <motion.button
                type="button"
                className="cart-fab"
                onClick={() => setOpen(true)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={`Apri il carrello, ${count} ${count === 1 ? "articolo" : "articoli"}`}
            >
                <i className="fa-solid fa-cart-shopping"></i>
                {count > 0 && (
                    // La key fa ripartire l'animazione a ogni cambio di quantità
                    <motion.span
                        key={count}
                        className="cart-badge"
                        initial={{ scale: 1.6 }}
                        animate={{ scale: 1 }}
                    >
                        {count}
                    </motion.span>
                )}
            </motion.button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="cart-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                    >
                        <motion.aside
                            className="cart-panel"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="cart-title"
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ type: "tween", duration: 0.3 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="cart-header">
                                <h3 id="cart-title">{confirmed ? "Ordine confermato" : "Il tuo ordine"}</h3>
                                <button ref={closeButton} type="button" className="cart-close" onClick={close} aria-label="Chiudi">
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                            </div>

                            {confirmed ? (
                                // Schermata di conferma
                                <div className="cart-body cart-done">
                                    <i className="fa-solid fa-circle-check cart-done-icon"></i>
                                    <p>Grazie! Il tuo ordine è stato registrato.</p>
                                    <p className="cart-order-id">{confirmed.id}</p>
                                    <ul className="cart-summary">
                                        {confirmed.items.map(i => (
                                            <li key={i.id}><span>{i.qty} × {i.name}</span><span>{formatPrice(i.price * i.qty)} &euro;</span></li>
                                        ))}
                                    </ul>
                                    <p className="cart-total"><span>Totale</span><strong>{formatPrice(confirmed.total)} &euro;</strong></p>
                                    {confirmed.table && <p>Tavolo: {confirmed.table}</p>}
                                    <small className="cart-note">Questo è un ordine dimostrativo: non viene inviato a nessun server.</small>
                                    <button type="button" className="cart-primary" onClick={close}>Chiudi</button>
                                </div>
                            ) : items.length === 0 ? (
                                <div className="cart-body cart-empty">
                                    <i className="fa-solid fa-cart-shopping"></i>
                                    <p>Il carrello è vuoto.</p>
                                    <small>Aggiungi i piatti dal menu con il pulsante +</small>
                                </div>
                            ) : (
                                <>
                                    <ul className="cart-body cart-list">
                                        {items.map(item => (
                                            <li key={item.id} className="cart-item">
                                                <img src={item.image} alt="" />
                                                <div className="cart-item-info">
                                                    <p className="cart-item-name">{item.name}</p>
                                                    <p className="cart-item-price">{formatPrice(item.price)} &euro;</p>
                                                    <div className="cart-qty">
                                                        <button type="button" onClick={() => decrease(item.id)} aria-label={`Diminuisci ${item.name}`}>
                                                            <i className="fa-solid fa-minus"></i>
                                                        </button>
                                                        <span aria-live="polite">{item.qty}</span>
                                                        <button type="button" onClick={() => increase(item.id)} aria-label={`Aumenta ${item.name}`}>
                                                            <i className="fa-solid fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="cart-item-side">
                                                    <strong>{formatPrice(item.price * item.qty)} &euro;</strong>
                                                    <button type="button" className="cart-remove" onClick={() => remove(item.id)} aria-label={`Rimuovi ${item.name}`}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="cart-footer">
                                        <label>
                                            Numero tavolo (facoltativo)
                                            <input type="text" inputMode="numeric" maxLength={3} value={table} onChange={(e) => setTable(e.target.value)} />
                                        </label>
                                        <label>
                                            Note (facoltative)
                                            <textarea rows={2} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Es. senza cipolla" />
                                        </label>
                                        <p className="cart-total"><span>Totale</span><strong>{formatPrice(total)} &euro;</strong></p>
                                        <div className="cart-actions">
                                            <button type="button" className="cart-secondary" onClick={clear}>Svuota</button>
                                            <button type="button" className="cart-primary" onClick={confirmOrder}>Conferma ordine</button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </motion.aside>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

// Esporto il componente Cart da poter usare nel componente App
export default Cart;
