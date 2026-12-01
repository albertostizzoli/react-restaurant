// Importo il componente con il testo e l'immagine principali
import Header from "../components/header/HeaderComponent";
// Importo il hook che imposta il titolo della scheda
import { usePageTitle } from "../hooks/usePageTitle";

function HomePage() {
    usePageTitle("meta.home");
    return <Header></Header>;
}

export default HomePage;
