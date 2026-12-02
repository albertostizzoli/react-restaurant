// Importo i moduli di framer-motion per le animazioni
import { motion, AnimatePresence } from "framer-motion";
// Importo i hook useState e useRef da React
import { useState, useRef, useCallback } from "react";
// Importo il hook di react-router che dice se siamo su una certa pagina
import { useMatch } from "react-router-dom";
// Importo il carrello e il comportamento comune delle finestre
import { useCart } from "../../context/cartContext";
import { useDialog } from "../../hooks/useDialog";
// Importo il hook per le traduzioni e i prezzi
import { useLocale } from "../../hooks/useLocale";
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
    const { t, price } = useLocale();
    const { items, count, total, increase, decrease, remove, clear } = useCart();
    // Stato per aprire e chiudere il pannello
    const [open, setOpen] = useState(false);
    // Ordine appena confermato (null = si sta ancora compilando il carrello)
    const [confirmed, setConfirmed] = useState(null);
    // Dati facoltativi dell'ordine
    const [table, setTable] = useState("");
    const [note, setNote] = useState("");

    const closeButton = useRef(null);

    // Il pulsante del carrello c'è sempre nella pagina Menu; nelle altre solo se c'è un ordine in corso,
    // così chi ha scelto dei piatti non perde l'accesso al carrello cambiando pagina
    const onMenuPage = useMatch("/menu") !== null;
    const showButton = onMenuPage || count > 0;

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
            {showButton && (
                <motion.button
                    type="button"
                    className="cart-fab"
                    onClick={() => setOpen(true)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={t("cart.open", { count })}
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
            )}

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
                                <h3 id="cart-title">{confirmed ? t("cart.confirmedTitle") : t("cart.title")}</h3>
                                <button ref={closeButton} type="button" className="cart-close" onClick={close} aria-label={t("cart.close")}>
                                    <i className="fa-solid fa-xmark"></i>
                                </button>
                            </div>

                            {confirmed ? (
                                // Schermata di conferma
                                <div className="cart-body cart-done">
                                    <i className="fa-solid fa-circle-check cart-done-icon"></i>
                                    <p>{t("cart.thanks")}</p>
                                    <p className="cart-order-id">{confirmed.id}</p>
                                    <ul className="cart-summary">
                                        {confirmed.items.map(i => (
                                            <li key={i.id}><span>{i.qty} × {i.name}</span><span>{price(i.price * i.qty)} &euro;</span></li>
                                        ))}
                                    </ul>
                                    <p className="cart-total"><span>{t("cart.total")}</span><strong>{price(confirmed.total)} &euro;</strong></p>
                                    {confirmed.table && <p>{t("cart.table", { table: confirmed.table })}</p>}
                                    <small className="cart-note">{t("cart.demoNote")}</small>
                                    <button type="button" className="cart-primary" onClick={close}>{t("cart.close")}</button>
                                </div>
                            ) : items.length === 0 ? (
                                <div className="cart-body cart-empty">
                                    <i className="fa-solid fa-cart-shopping"></i>
                                    <p>{t("cart.empty")}</p>
                                    <small>{t("cart.emptyHint")}</small>
                                </div>
                            ) : (
                                <>
                                    <ul className="cart-body cart-list">
                                        {items.map(item => (
                                            <li key={item.id} className="cart-item">
                                                <img src={item.image} alt="" />
                                                <div className="cart-item-info">
                                                    <p className="cart-item-name">{item.name}</p>
                                                    <p className="cart-item-price">{price(item.price)} &euro;</p>
                                                    <div className="cart-qty">
                                                        <button type="button" onClick={() => decrease(item.id)} aria-label={t("cart.decrease", { name: item.name })}>
                                                            <i className="fa-solid fa-minus"></i>
                                                        </button>
                                                        <span aria-live="polite">{item.qty}</span>
                                                        <button type="button" onClick={() => increase(item.id)} aria-label={t("cart.increase", { name: item.name })}>
                                                            <i className="fa-solid fa-plus"></i>
                                                        </button>
                                                    </div>
                                                </div>
                                                <div className="cart-item-side">
                                                    <strong>{price(item.price * item.qty)} &euro;</strong>
                                                    <button type="button" className="cart-remove" onClick={() => remove(item.id)} aria-label={t("cart.remove", { name: item.name })}>
                                                        <i className="fa-solid fa-trash"></i>
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="cart-footer">
                                        <label>
                                            {t("cart.tableLabel")}
                                            <input type="text" inputMode="numeric" maxLength={3} value={table} onChange={(e) => setTable(e.target.value)} />
                                        </label>
                                        <label>
                                            {t("cart.notesLabel")}
                                            <textarea rows={2} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} placeholder={t("cart.notesPlaceholder")} />
                                        </label>
                                        <p className="cart-total"><span>{t("cart.total")}</span><strong>{price(total)} &euro;</strong></p>
                                        <div className="cart-actions">
                                            <button type="button" className="cart-secondary" onClick={clear}>{t("cart.clear")}</button>
                                            <button type="button" className="cart-primary" onClick={confirmOrder}>{t("cart.confirm")}</button>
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
