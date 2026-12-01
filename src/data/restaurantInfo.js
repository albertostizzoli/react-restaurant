// Dati del ristorante: sono usati sia dal footer (contatti, orari, mappa) sia dal modulo di prenotazione.
// Modifica qui indirizzo, città e orari: tutto il resto del sito si aggiorna di conseguenza.

export const info = {
    name: "La Brace",
    address: "Via Garofoli 13",
    city: "", // Es. "Verona": serve per posizionare bene la mappa
    phone: "555-123456",
    email: "info@labrace.example.com",
};

// Testo usato per cercare l'indirizzo sulla mappa
export const mapQuery = [info.address, info.city].filter(Boolean).join(", ");

// Orari di servizio per giorno della settimana (0 = domenica ... 6 = sabato). null = chiuso.
const weekday = [{ from: "12:00", to: "15:00" }, { from: "19:00", to: "23:00" }];
export const schedule = {
    0: [{ from: "12:00", to: "15:30" }, { from: "19:00", to: "23:00" }],
    1: null,
    2: weekday,
    3: weekday,
    4: weekday,
    5: weekday,
    6: [{ from: "12:00", to: "15:00" }, { from: "19:00", to: "23:30" }],
};

export const MAX_GUESTS = 12; // Oltre questo numero si prenota per telefono
export const MAX_DAYS_AHEAD = 90; // Quanti giorni in anticipo si può prenotare
const LAST_SEATING_BEFORE_CLOSE = 60; // Ultimo tavolo: minuti prima della chiusura del servizio
const MIN_NOTICE = 60; // Preavviso minimo per prenotare per oggi, in minuti
const STEP = 30; // Intervallo tra un orario e l'altro, in minuti

// Nome del giorno (0 = domenica ... 6 = sabato) nella lingua richiesta, con l'iniziale maiuscola.
// Il 7 gennaio 2024 era una domenica: da lì si ricavano gli altri giorni.
const weekdayName = (day, locale) => {
    const name = new Date(2024, 0, 7 + day).toLocaleDateString(locale, { weekday: "long" });
    return name.charAt(0).toUpperCase() + name.slice(1);
};

const toMinutes = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
};

const toHHMM = (minutes) =>
    `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

// Trasforma "2025-03-08" in una data locale (evita gli sfasamenti di fuso orario)
const parseDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
};

// Data di oggi (o di N giorni dopo) nel formato "AAAA-MM-GG", in ora locale
export const dateString = (offsetDays = 0) => {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

// Il ristorante è chiuso in quella data?
export const isClosed = (dateStr) => !schedule[parseDate(dateStr).getDay()];

// Nome del giorno della settimana per una data, nella lingua richiesta
export const dayName = (dateStr, locale) => weekdayName(parseDate(dateStr).getDay(), locale);

// Orari prenotabili per una data (vuoto se chiuso)
export const getTimeSlots = (dateStr) => {
    const services = schedule[parseDate(dateStr).getDay()];
    if (!services) return [];
    const now = new Date();
    const isToday = dateStr === dateString();
    const earliest = now.getHours() * 60 + now.getMinutes() + MIN_NOTICE;
    const slots = [];
    for (const { from, to } of services) {
        for (let t = toMinutes(from); t <= toMinutes(to) - LAST_SEATING_BEFORE_CLOSE; t += STEP) {
            if (!isToday || t >= earliest) slots.push(toHHMM(t));
        }
    }
    return slots;
};

// Righe degli orari da mostrare, raggruppando i giorni consecutivi con lo stesso orario
// Es. [{ days: "Martedì - Venerdì", text: "12:00 - 15:00 · 19:00 - 23:00" }]
// "locale" è la lingua dei nomi dei giorni (es. "it-IT"), "closedLabel" il testo per il giorno di chiusura
export const getHoursLines = (locale, closedLabel) => {
    const order = [1, 2, 3, 4, 5, 6, 0]; // Da lunedì a domenica
    const describe = (day) => schedule[day]
        ? schedule[day].map(({ from, to }) => `${from} - ${to}`).join(" · ")
        : closedLabel;
    const lines = [];
    for (const day of order) {
        const text = describe(day);
        const last = lines[lines.length - 1];
        if (last && last.text === text) last.to = day;
        else lines.push({ from: day, to: day, text });
    }
    return lines.map(({ from, to, text }) => ({
        days: from === to ? weekdayName(from, locale) : `${weekdayName(from, locale)} - ${weekdayName(to, locale)}`,
        text,
    }));
};
