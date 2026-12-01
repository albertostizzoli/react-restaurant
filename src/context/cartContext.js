// Importo le funzioni di React per creare e leggere un contesto
import { createContext, useContext } from "react";

// Contesto del carrello: contiene articoli, totali e funzioni per modificarli
export const CartContext = createContext(null);

// Hook comodo per usare il carrello da qualsiasi componente
export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart va usato dentro CartProvider");
    return context;
}
