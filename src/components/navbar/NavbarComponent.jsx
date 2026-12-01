// Importo lo stile CSS per il componente
import './navbar.css';
// Importo i link di react-router: NavLink evidenzia la pagina attuale
import { Link, NavLink } from "react-router-dom";
// Importo il componente Sidebar (menu a schermo intero, solo per tablet e telefoni)
import Sidebar from "../sidebar/SidebarComponent";
// Importo i pulsanti per cambiare tema e lingua
import ThemeToggle from "../theme/ThemeToggleComponent";
import LanguageSwitcher from "../language/LanguageSwitcherComponent";
// Importo il hook per le traduzioni, i dati del ristorante e l'elenco delle pagine
import { useLocale } from "../../hooks/useLocale";
import { info } from "../../data/restaurantInfo";
import { navItems } from "../../data/navItems";

function Navbar() {
    const { t } = useLocale();

    return (
        <nav className="navbar">
            {/* Sidebar: visibile solo sotto i 992px (d-lg-none la nasconde su desktop) */}
            <div className="d-lg-none">
                <Sidebar></Sidebar>
            </div>

            {/* Nome del ristorante, che riporta alla home */}
            <Link to="/" className="brand">{info.name}</Link>

            {/* Link alle pagine: visibili solo da 992px in su */}
            <ul className="nav-links d-none d-lg-flex">
                {navItems.map(({ to, label }) => (
                    <li key={to}>
                        <NavLink to={to} end={to === "/"}>{t(label)}</NavLink>
                    </li>
                ))}
            </ul>

            {/* Tema e lingua: su telefono e tablet sono dentro la sidebar */}
            <div className="nav-actions d-none d-lg-flex">
                <ThemeToggle></ThemeToggle>
                <LanguageSwitcher></LanguageSwitcher>
            </div>
        </nav>
    )
}

// Esporto la funzione Navbar da poter usare nel componente Layout
export default Navbar
