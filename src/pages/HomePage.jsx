// Importo il componente con il testo e l'immagine principali
import Header from "../components/header/HeaderComponent";
// Importo le recensioni dei clienti
import Reviews from "../components/reviews/ReviewsComponent";
// Importo il hook che imposta il titolo della scheda
import { usePageTitle } from "../hooks/usePageTitle";

function HomePage() {
    usePageTitle("meta.home");
    return (
        <>
            <Header></Header>
            <section>
                <Reviews></Reviews>
            </section>
        </>
    );
}

export default HomePage;
