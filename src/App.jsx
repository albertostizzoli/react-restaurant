// Importo la libreria CSS Bootstrap (prima dei nostri stili, così questi hanno la precedenza)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// Importo il file CSS Principale
import './App.css'
// Importo Routes e Route per definire le pagine del sito
import { Routes, Route } from 'react-router-dom'
// Importo la struttura comune e le pagine
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import MenuPage from './pages/MenuPage'
import ReservationPage from './pages/ReservationPage'
import ContactsPage from './pages/ContactsPage'
import NotFoundPage from './pages/NotFoundPage'
// Importo il provider che rende il carrello disponibile a tutti i componenti
import CartProvider from './context/CartProvider'

// Definisco la funzione principale App con le pagine del sito
function App() {

  return (

    <CartProvider>
      {/* Ad ogni cambio di pagina riporta lo scroll in alto */}
      <ScrollToTop></ScrollToTop>
      <Routes>
        {/* Layout contiene barra in alto, footer e carrello; le pagine compaiono al suo interno */}
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="chi-siamo" element={<AboutPage />} />
          <Route path="menu" element={<MenuPage />} />
          <Route path="prenota" element={<ReservationPage />} />
          <Route path="contatti" element={<ContactsPage />} />
          {/* Qualsiasi altro indirizzo mostra la pagina 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </CartProvider>

  )
}

// Esporto la funzione principale App
export default App
