// Importo il hook useEffect da React
import { useEffect } from "react";

// Comportamento comune delle finestre sovrapposte (menu laterale, carrello, dettaglio del piatto, galleria):
// con la finestra aperta chiude con Esc, blocca lo scroll della pagina e sposta il focus.
export function useDialog(open, onClose, focusRef) {
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", onKeyDown);
        // Lo scroll della pagina è sull'elemento <html>, non su <body>: bloccare solo il body non basta
        // (la pagina continuerebbe a scorrere sotto la finestra aperta)
        const root = document.documentElement;
        const previousOverflow = root.style.overflow;
        root.style.overflow = "hidden";
        focusRef?.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            root.style.overflow = previousOverflow;
        };
    }, [open, onClose, focusRef]);
}
