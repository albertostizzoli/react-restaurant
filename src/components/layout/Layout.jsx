// Importo Outlet, che mostra la pagina scelta dal router
import { Outlet } from "react-router-dom";
// Importo i componenti presenti in tutte le pagine
import Navbar from "../navbar/NavbarComponent";
import Footer from "../footer/FooterComponent";
import Cart from "../cart/CartComponent";

// Struttura comune a tutte le pagine: barra in alto, contenuto, footer e carrello
function Layout() {
    return (
        <>
            <header className="site-header">
                <Navbar></Navbar>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
            {/* Pulsante flottante e pannello del carrello */}
            <Cart></Cart>
        </>
    );
}

// Esporto il componente Layout da poter usare nel componente App
export default Layout;
