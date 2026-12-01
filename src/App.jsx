// Importo la libreria CSS Bootstrap (prima dei nostri stili, così questi hanno la precedenza)
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
// Importo il file CSS Principale
import './App.css'
//Importo i componenti del progetto
import Navbar from './components/navbar/NavbarComponent'
import Header from './components/header/HeaderComponent'
import About from './components/aboutUs/AboutComponent'
import Menu from './components/menu/MenuComponent'
import Footer from './components/footer/FooterComponent'
import Reservation from './components/reservation/ReservationComponent'
import Cart from './components/cart/CartComponent'
// Importo il provider che rende il carrello disponibile a tutti i componenti
import CartProvider from './context/CartProvider'

// Definisco la funzione principale App con tutti i componenti dichiarati
function App() {

  return (

    <CartProvider>
      <header id="Home">
        <Navbar></Navbar>
        <Header></Header>
      </header>
      <main>
        <section id="Noi">
          <About></About>
        </section>
        <section id="Menu">
          <Menu></Menu>
        </section>
        <section id="Prenota">
          <Reservation></Reservation>
        </section>
      </main>
      <footer id="Contatti">
        <Footer></Footer>
      </footer>
      {/* Pulsante flottante e pannello del carrello */}
      <Cart></Cart>
    </CartProvider>
    
  )
}

// Esporto la funzione principale App
export default App
