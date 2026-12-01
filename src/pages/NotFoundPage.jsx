// Importo il link di react-router e il hook delle traduzioni
import { Link } from "react-router-dom";
import { useLocale } from "../hooks/useLocale";
import { usePageTitle } from "../hooks/usePageTitle";

// Pagina mostrata quando l'indirizzo non esiste
function NotFoundPage() {
    const { t } = useLocale();
    usePageTitle("meta.notFound");
    return (
        <section className="not-found text-center">
            <h1>404</h1>
            <h2>{t("notFound.title")}</h2>
            <p>{t("notFound.text")}</p>
            <Link to="/" className="btn-hero">{t("notFound.back")}</Link>
        </section>
    );
}

export default NotFoundPage;
