// Importo i hook di React e di react-router
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Quando cambia pagina riporta lo scroll in alto (altrimenti si resta a metà della pagina precedente)
function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

// Esporto il componente ScrollToTop da poter usare nel componente App
export default ScrollToTop;
