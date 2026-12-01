// Importo i hook di React
import { useReducer, useEffect, useMemo, useCallback } from "react";
// Importo PropTypes per validare le proprietà del componente
import PropTypes from "prop-types";
// Importo il contesto del carrello
import { CartContext } from "./cartContext";

const STORAGE_KEY = "cart";
const MAX_QTY = 20; // Quantità massima per ogni piatto

// Carica il carrello salvato nel browser (se valido)
function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

// Reducer: descrive come cambia il carrello per ogni azione
function reducer(items, action) {
    switch (action.type) {
        case "add": {
            const existing = items.find(i => i.id === action.item.id);
            if (existing) {
                return items.map(i => i.id === existing.id ? { ...i, qty: Math.min(i.qty + 1, MAX_QTY) } : i);
            }
            return [...items, { ...action.item, qty: 1 }];
        }
        case "increase":
            return items.map(i => i.id === action.id ? { ...i, qty: Math.min(i.qty + 1, MAX_QTY) } : i);
        case "decrease":
            return items.map(i => i.id === action.id ? { ...i, qty: i.qty - 1 } : i).filter(i => i.qty > 0);
        case "remove":
            return items.filter(i => i.id !== action.id);
        case "clear":
            return [];
        default:
            return items;
    }
}

// Provider: rende il carrello disponibile a tutta l'app
function CartProvider({ children }) {
    const [items, dispatch] = useReducer(reducer, [], loadCart);

    // Salvo il carrello nel browser a ogni modifica
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }, [items]);

    const add = useCallback((dish) => dispatch({
        type: "add",
        item: { id: dish.id, name: dish.name, price: dish.price, image: dish.image },
    }), []);
    const increase = useCallback((id) => dispatch({ type: "increase", id }), []);
    const decrease = useCallback((id) => dispatch({ type: "decrease", id }), []);
    const remove = useCallback((id) => dispatch({ type: "remove", id }), []);
    const clear = useCallback(() => dispatch({ type: "clear" }), []);

    const value = useMemo(() => {
        const count = items.reduce((sum, i) => sum + i.qty, 0);
        // Calcolo in centesimi per evitare errori di arrotondamento con i decimali
        const total = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0) / 100;
        return { items, count, total, add, increase, decrease, remove, clear };
    }, [items, add, increase, decrease, remove, clear]);

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = {
    children: PropTypes.node,
};

export default CartProvider;
