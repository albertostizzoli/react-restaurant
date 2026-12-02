# La Brace – sito web di un ristorante

Sito vetrina per un ristorante-pizzeria fittizio ("La Brace"), realizzato con **React** e **Vite**.
Ha un menu con 105 piatti, carrello, prenotazione del tavolo, recensioni, galleria foto, tema chiaro/scuro e interfaccia in italiano e inglese.

Il progetto è solo front-end: non c'è un server, quindi ordini, prenotazioni e recensioni inviati dal sito restano salvati nel browser di chi li crea (vedi [Limiti noti](#limiti-noti)).

## Funzionalità

- **Pagine con routing** (`react-router-dom`): Home, Chi siamo, Menu, Prenota, Contatti e una pagina 404.
- **Navigazione responsive**: su desktop (da 992px) un header fisso in alto con i link alle pagine, il tema e la lingua; su tablet e telefono un pulsante apre un menu a schermo intero.
- **Menu** con 105 piatti in sette categorie (Primi, Secondi, Hamburger, Pizze, Desserts, Caffè, Bevande), ricerca per nome o ingrediente (senza distinguere accenti e maiuscole), filtri rapidi (*Vegetariano*, *Vegano*, *Piccante*, *Senza glutine*, *Senza lattosio*).
- **Dettaglio del piatto** in una finestra con ingredienti, allergeni e tag.
- **Carrello** con quantità modificabili, note e numero del tavolo; riepilogo finale con codice ordine. Il carrello resta salvato anche se si ricarica la pagina.
- **Prenotazione del tavolo** con validazione dei campi. Gli orari disponibili si ricavano dagli orari di apertura del locale: giorni di chiusura, ultimo tavolo e preavviso minimo per le prenotazioni di oggi.
- **Contatti** con indirizzo, orari di apertura e mappa incorporata.
- **Recensioni** con media, stelle e modulo per lasciarne una nuova.
- **Galleria** di foto con visualizzazione a schermo intero (frecce e tastiera).
- **Tema chiaro e scuro**, con scelta salvata nel browser.
- **Italiano e inglese**: tutta l'interfaccia, i messaggi di errore, le date e gli ingredienti dei piatti.
- **Accessibilità**: controlli raggiungibili da tastiera, finestre chiudibili con `Esc`, etichette per i lettori di schermo e scroll fluido disattivato per chi preferisce meno movimento (`prefers-reduced-motion`). Le animazioni di Framer Motion, invece, non lo rispettano ancora.
- **Animazioni** con Framer Motion.

## Tecnologie

| Strumento | Uso |
|---|---|
| [React 18](https://react.dev) | interfaccia |
| [Vite 5](https://vitejs.dev) | sviluppo e build |
| [react-router-dom 6](https://reactrouter.com) | pagine e navigazione |
| [react-i18next](https://react.i18next.com) | traduzioni |
| [Framer Motion](https://www.framer.com/motion/) | animazioni |
| [Bootstrap 5](https://getbootstrap.com) | griglia e utility CSS |
| [Font Awesome 6](https://fontawesome.com) | icone (caricate da CDN in `index.html`) |
| ESLint + PropTypes | qualità del codice |

## Come avviarlo

Servono [Node.js](https://nodejs.org) 18 o superiore e npm.

```bash
git clone https://github.com/albertostizzoli/react-restaurant.git
cd react-restaurant
npm install
npm run dev
```

Il sito si apre su `http://localhost:5173`.

### Comandi disponibili

| Comando | Cosa fa |
|---|---|
| `npm run dev` | avvia il server di sviluppo con aggiornamento automatico |
| `npm run build` | crea la versione di produzione nella cartella `dist` |
| `npm run preview` | mostra in locale la versione compilata |
| `npm run lint` | controlla il codice con ESLint |

## Struttura del progetto

```
public/
  data/
    menu.json            piatti del menu
    reviews.json         recensioni di esempio
  img/
    menu/                miniature dei piatti per le card (320×240, ritagliate)
    menu/full/           versioni grandi e non ritagliate, usate nel dettaglio del piatto
    gallery/             foto della galleria
    CREDITS.md           crediti delle foto
  _redirects             regola per Netlify (vedi "Pubblicazione")
src/
  App.jsx                definisce le pagine (rotte)
  main.jsx               avvio di React, router e traduzioni
  pages/                 una pagina per ogni indirizzo
  components/            componenti, ognuno con il proprio CSS
    layout/              barra in alto, footer e carrello comuni a tutte le pagine
    menu/                menu, card dei piatti e finestra di dettaglio
    cart/  reservation/  reviews/  gallery/  contacts/  ...
  context/               stato del carrello (CartProvider)
  hooks/                 useLocale, useTheme, useDialog, usePageTitle
  data/restaurantInfo.js nome, indirizzo, contatti e orari di apertura
  data/navItems.js       elenco delle pagine (navbar, sidebar e footer)
  i18n/                  configurazione e file di traduzione (it.json, en.json)
  utils/menuUtils.js     formattazione prezzi e ricerca
```

## Come modificare i contenuti

### Il menu (`public/data/menu.json`)

Ogni piatto è un oggetto con questi campi:

```json
{
  "id": 1,
  "name": "Spaghetti alla Carbonara",
  "image": "/img/menu/01-spaghetti-alla-carbonara.jpg",
  "imageFull": "/img/menu/full/01-spaghetti-alla-carbonara.jpg",
  "price": 12.5,
  "category": "Primi",
  "ingredients": ["Spaghetti", "Guanciale", "Uova"],
  "ingredientsEn": ["Spaghetti", "Guanciale (cured pork cheek)", "Eggs"],
  "allergens": ["Glutine", "Uova", "Latte"],
  "tags": []
}
```

- `id` deve essere unico.
- `category` deve essere una tra `Primi`, `Secondi`, `Hamburger`, `Pizze`, `Desserts`, `Caffe`, `Bevande`.
- `tags` può contenere `Vegetariano` e/o `Piccante`. I tag *Vegano*, *Senza glutine* e *Senza lattosio* non si scrivono: si ricavano dagli `allergens` (funzione `getTags` in `src/utils/menuUtils.js`), così i filtri non possono contraddire gli allergeni dichiarati.
- `allergens` usa i nomi presenti in `src/i18n/locales/it.json` sotto `allergens` (ad esempio `Glutine`, `Latte`, `Frutta a guscio`).
- Ogni piatto ha due immagini: `image` è la miniatura per la card, in formato 4:3 (320×240); `imageFull` è la foto grande e intera per il dettaglio (meglio almeno 800px di larghezza). Se manca `imageFull`, il dettaglio usa la miniatura.

> **Attenzione:** ingredienti, allergeni e filtri dietetici inclusi sono indicativi e vanno verificati prima di un uso reale.

### Nome, indirizzo, contatti e orari (`src/data/restaurantInfo.js`)

Qui si cambiano il **nome del ristorante** (compare nell'header, nel titolo della Home, nei titoli delle schede, nel testo "Chi siamo" e nel copyright), indirizzo, città (serve a posizionare bene la mappa), telefono, email e orari di apertura (`schedule`). Footer, pagina Contatti, orari mostrati e validazione della prenotazione leggono tutti da questo file.

### Recensioni (`public/data/reviews.json`)

Le recensioni incluse sono **esempi inventati** (hanno `"sample": true`, un contrassegno che oggi non cambia nulla a schermo). Per usare recensioni vere sostituisci il file con le tue, senza `sample`. Il testo può essere una stringa oppure un oggetto con una versione per lingua: `{ "it": "...", "en": "..." }`.

### Testi e traduzioni (`src/i18n/locales/`)

Tutti i testi dell'interfaccia sono in `it.json` e `en.json`, che devono avere le stesse chiavi. Nei componenti si usano con `t("sezione.chiave")`. Per aggiungere una terza lingua si crea il nuovo file, lo si registra in `src/i18n/index.js` e si aggiorna `LanguageSwitcherComponent`, che oggi alterna solo italiano e inglese.

## Pubblicazione (Netlify)

Il sito si pubblica come sito statico:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Il file `public/_redirects` (`/* /index.html 200`) è indispensabile: senza, aprire o ricaricare direttamente un indirizzo come `/menu` darebbe errore 404, perché le pagine esistono solo dentro l'app React.

## Limiti noti

- **Nessun backend.** Ordini, prenotazioni e recensioni scritti dai visitatori vengono salvati nel `localStorage` del loro browser e non arrivano al ristorante. Le schermate di conferma lo specificano. Per riceverli davvero andrebbe aggiunto un server, ad esempio collegandolo alle funzioni `confirmOrder` (carrello), `submit` (prenotazione e recensioni).
- **Dati d'esempio.** Indirizzo, orari, telefono, email e recensioni sono inventati.
- **Allergeni indicativi.** Non sostituiscono le informazioni ufficiali del locale.
- **Immagine di Sant'Anna.** È un logo trovato online: verifica i diritti d'uso prima di una pubblicazione vera.
- **Crediti foto.** Le immagini prese da Wikimedia Commons sono elencate in `public/img/CREDITS.md`; autore e licenza sono indicati nella pagina di ciascun file.
