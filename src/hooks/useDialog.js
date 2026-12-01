// Importo il hook useEffect da React
import { useEffect } from "react";

// Comportamento comune delle finestre sovrapposte (modale e carrello):
// con la finestra aperta chiude con Esc, blocca lo scroll della pagina e sposta il focus.
export function useDialog(open, onClose, focusRef) {
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
        document.addEventListener("keydown", onKeyDown);
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        focusRef?.current?.focus();
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = previousOverflow;
        };
    }, [open, onClose, focusRef]);
}
