// Importo il hook useEffect da React
import { useEffect } from "react";
// Importo il hook per le traduzioni
import { useLocale } from "./useLocale";
// Importo i dati del ristorante (il nome compare nel titolo)
import { info } from "../data/restaurantInfo";

// Imposta il titolo della scheda del browser in base alla pagina e alla lingua
export function usePageTitle(key) {
    const { t, lang } = useLocale();
    useEffect(() => {
        document.title = t(key, { name: info.name });
    }, [key, lang, t]);
}
