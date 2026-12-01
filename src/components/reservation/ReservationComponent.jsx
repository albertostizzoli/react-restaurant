// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il hook useState da React
import { useState } from "react";
// Importo i dati del ristorante e le funzioni per orari e date
import {
    info, MAX_GUESTS, MAX_DAYS_AHEAD,
    dateString, isClosed, dayName, getTimeSlots, getHoursLines,
} from "../../data/restaurantInfo";
// Importo lo stile CSS per questo componente
import './reservation.css';

const STORAGE_KEY = "reservations";

// Salva la prenotazione nel browser (non c'è un server: restano solo le ultime 20)
function saveReservation(reservation) {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        const list = Array.isArray(saved) ? saved : [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([reservation, ...list].slice(0, 20)));
    } catch {
        // Se il salvataggio fallisce la prenotazione viene comunque confermata a schermo
    }
}

// Formatta "2025-03-08" come "sabato 8 marzo 2025"
const longDate = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
};

const emptyForm = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

// Controlla i campi e restituisce gli errori (oggetto vuoto = tutto valido)
function validate(form) {
    const errors = {};
    if (form.name.trim().length < 2) errors.name = "Inserisci il tuo nome.";
    const digits = form.phone.replace(/[\s.-]/g, "").replace(/^\+/, "");
    if (!/^\d{8,13}$/.test(digits)) errors.phone = "Inserisci un numero di telefono valido (8-13 cifre).";
    if (!form.date) {
        errors.date = "Scegli una data.";
    } else if (form.date < dateString() || form.date > dateString(MAX_DAYS_AHEAD)) {
        errors.date = `Puoi prenotare da oggi fino a ${MAX_DAYS_AHEAD} giorni.`;
    } else if (isClosed(form.date)) {
        errors.date = `Il ${dayName(form.date).toLowerCase()} siamo chiusi.`;
    }
    if (!errors.date && !getTimeSlots(form.date).includes(form.time)) errors.time = "Scegli un orario disponibile.";
    return errors;
}

function Reservation() {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    // Prenotazione appena confermata (null = si sta compilando il modulo)
    const [confirmed, setConfirmed] = useState(null);

    // Orari disponibili per la data scelta (vuoto se chiuso o data non valida)
    const slots = form.date && form.date >= dateString() ? getTimeSlots(form.date) : [];
    const closedDay = form.date && form.date >= dateString() && isClosed(form.date);

    // Aggiorna un campo; se cambia la data, azzera l'orario perché potrebbe non essere più valido
    const update = (field) => (e) => {
        const value = e.target.value;
        setForm(f => ({ ...f, [field]: value, ...(field === "date" ? { time: "" } : {}) }));
        setErrors(errs => ({ ...errs, [field]: undefined }));
    };

    const submit = (e) => {
        e.preventDefault();
        const found = validate(form);
        setErrors(found);
        if (Object.keys(found).length > 0) {
            // Porto il focus sul primo campo con errore
            const first = ["name", "phone", "date", "time"].find(f => found[f]);
            document.getElementById(`res-${first}`)?.focus();
            return;
        }
        const reservation = {
            id: `PREN-${Date.now().toString(36).toUpperCase()}`,
            createdAt: new Date().toISOString(),
            ...form,
            name: form.name.trim(),
            phone: form.phone.trim(),
            notes: form.notes.trim(),
        };
        saveReservation(reservation);
        setConfirmed(reservation);
        setForm(emptyForm);
    };

    // Animazione del titolo, come nelle altre sezioni
    const title = {
        initial: { opacity: 0, y: -100 },
        animate: { opacity: 1, y: 0, transition: { duration: 1 } },
    };

    // Proprietà comuni per collegare ogni campo al suo messaggio di errore
    const fieldProps = (field) => ({
        id: `res-${field}`,
        "aria-invalid": Boolean(errors[field]),
        "aria-describedby": errors[field] ? `res-${field}-error` : undefined,
    });
    const error = (field) => errors[field] && <small id={`res-${field}-error`} className="field-error" role="alert">{errors[field]}</small>;

    return (
        <div className="reservation container">
            <motion.h2 initial="initial" whileInView="animate" variants={title}>PRENOTA UN TAVOLO</motion.h2>

            {confirmed ? (
                // Schermata di conferma
                <div className="reservation-card reservation-done">
                    <i className="fa-solid fa-circle-check reservation-done-icon"></i>
                    <h3>Prenotazione registrata</h3>
                    <p className="reservation-code">{confirmed.id}</p>
                    <p>
                        {confirmed.name}, ti aspettiamo <strong>{longDate(confirmed.date)}</strong> alle <strong>{confirmed.time}</strong> per{" "}
                        <strong>{confirmed.guests} {Number(confirmed.guests) === 1 ? "persona" : "persone"}</strong>.
                    </p>
                    {confirmed.notes && <p>Note: {confirmed.notes}</p>}
                    <small>Questa è una prenotazione dimostrativa: non viene inviata a nessun server. Per prenotare davvero chiama il {info.phone}.</small>
                    <button type="button" className="reservation-submit" onClick={() => setConfirmed(null)}>Nuova prenotazione</button>
                </div>
            ) : (
                <div className="row g-4 align-items-start">
                    <form className="reservation-card col-12 col-lg-7" onSubmit={submit} noValidate>
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-name">Nome</label>
                                <input type="text" autoComplete="name" value={form.name} onChange={update("name")} {...fieldProps("name")} />
                                {error("name")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-phone">Telefono</label>
                                <input type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} {...fieldProps("phone")} />
                                {error("phone")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-date">Data</label>
                                <input
                                    type="date"
                                    min={dateString()}
                                    max={dateString(MAX_DAYS_AHEAD)}
                                    value={form.date}
                                    onChange={update("date")}
                                    {...fieldProps("date")}
                                />
                                {error("date")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-time">Orario</label>
                                <select value={form.time} onChange={update("time")} disabled={slots.length === 0} {...fieldProps("time")}>
                                    <option value="">
                                        {!form.date ? "Scegli prima la data" : closedDay ? "Giorno di chiusura" : slots.length === 0 ? "Nessun orario disponibile" : "Scegli un orario"}
                                    </option>
                                    {slots.map(t => <option key={t} value={t}>{t}</option>)}
                                </select>
                                {error("time")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-guests">Persone</label>
                                <select id="res-guests" value={form.guests} onChange={update("guests")}>
                                    {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <small className="field-hint">Per più di {MAX_GUESTS} persone chiamaci.</small>
                            </div>
                            <div className="col-12">
                                <label htmlFor="res-notes">Note (facoltative)</label>
                                <textarea id="res-notes" rows={2} maxLength={200} value={form.notes} onChange={update("notes")} placeholder="Es. seggiolone, allergie, compleanno" />
                            </div>
                        </div>
                        <motion.button type="submit" className="reservation-submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            Prenota
                        </motion.button>
                    </form>

                    {/* Orari di apertura, presi dagli stessi dati usati per la validazione */}
                    <aside className="reservation-card reservation-hours col-12 col-lg-5">
                        <h3>Orari di apertura</h3>
                        <ul>
                            {getHoursLines().map(({ days, text }) => (
                                <li key={days}><span>{days}</span><span>{text}</span></li>
                            ))}
                        </ul>
                        <small>L&apos;ultimo tavolo si prenota un&apos;ora prima della chiusura del servizio.</small>
                    </aside>
                </div>
            )}
        </div>
    );
}

// Esporto la funzione Reservation da poter usare nel componente App
export default Reservation;
