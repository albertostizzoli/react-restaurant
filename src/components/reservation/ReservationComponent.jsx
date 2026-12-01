// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo il hook useState da React
import { useState } from "react";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";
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

const emptyForm = { name: "", phone: "", date: "", time: "", guests: "2", notes: "" };

// Controlla i campi e restituisce gli errori come chiavi di traduzione (oggetto vuoto = tutto valido).
// Le chiavi si traducono solo al momento di mostrarle, così cambiano lingua insieme al sito.
function validate(form) {
    const errors = {};
    if (form.name.trim().length < 2) errors.name = "name";
    const digits = form.phone.replace(/[\s.-]/g, "").replace(/^\+/, "");
    if (!/^\d{8,13}$/.test(digits)) errors.phone = "phone";
    if (!form.date) {
        errors.date = "date";
    } else if (form.date < dateString() || form.date > dateString(MAX_DAYS_AHEAD)) {
        errors.date = "dateRange";
    } else if (isClosed(form.date)) {
        errors.date = "closed";
    }
    if (!errors.date && !getTimeSlots(form.date).includes(form.time)) errors.time = "time";
    return errors;
}

function Reservation() {
    const { t, lang, locale } = useLocale();
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    // Prenotazione appena confermata (null = si sta compilando il modulo)
    const [confirmed, setConfirmed] = useState(null);

    // Formatta "2025-03-08" come "sabato 8 marzo 2025" (o in inglese, a seconda della lingua)
    const longDate = (dateStr) => {
        const [y, m, d] = dateStr.split("-").map(Number);
        return new Date(y, m - 1, d).toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    };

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

    // Testo dell'errore di un campo, tradotto nella lingua corrente
    const errorText = (field) => {
        const key = errors[field];
        if (!key) return null;
        let day = "";
        if (key === "closed") {
            // In italiano il giorno va in minuscolo ("Il martedì siamo chiusi"), in inglese resta maiuscolo
            const name = dayName(form.date, locale);
            day = lang === "it" ? name.toLowerCase() : name;
        }
        return t(`reservation.errors.${key}`, { days: MAX_DAYS_AHEAD, day });
    };
    const error = (field) => errors[field] && <small id={`res-${field}-error`} className="field-error" role="alert">{errorText(field)}</small>;

    return (
        <div className="reservation container">
            <motion.h2 initial="initial" whileInView="animate" variants={title}>{t("reservation.title")}</motion.h2>

            {confirmed ? (
                // Schermata di conferma
                <div className="reservation-card reservation-done">
                    <i className="fa-solid fa-circle-check reservation-done-icon"></i>
                    <h3>{t("reservation.confirmedTitle")}</h3>
                    <p className="reservation-code">{confirmed.id}</p>
                    <p>
                        {t("reservation.summary", {
                            name: confirmed.name,
                            date: longDate(confirmed.date),
                            time: confirmed.time,
                            count: Number(confirmed.guests),
                        })}
                    </p>
                    {confirmed.notes && <p>{t("reservation.notesShown", { notes: confirmed.notes })}</p>}
                    <small>{t("reservation.demoNote", { phone: info.phone })}</small>
                    <button type="button" className="reservation-submit" onClick={() => setConfirmed(null)}>{t("reservation.newBooking")}</button>
                </div>
            ) : (
                <div className="row g-4 align-items-start">
                    <div className="col-12 col-lg-7">
                    <form className="reservation-card" onSubmit={submit} noValidate>
                        <div className="row g-3">
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-name">{t("reservation.name")}</label>
                                <input type="text" autoComplete="name" value={form.name} onChange={update("name")} {...fieldProps("name")} />
                                {error("name")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-phone">{t("reservation.phone")}</label>
                                <input type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} {...fieldProps("phone")} />
                                {error("phone")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-date">{t("reservation.date")}</label>
                                <input
                                    type="date"
                                    lang={lang}
                                    min={dateString()}
                                    max={dateString(MAX_DAYS_AHEAD)}
                                    value={form.date}
                                    onChange={update("date")}
                                    {...fieldProps("date")}
                                />
                                {error("date")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-time">{t("reservation.time")}</label>
                                <select value={form.time} onChange={update("time")} disabled={slots.length === 0} {...fieldProps("time")}>
                                    <option value="">
                                        {!form.date
                                            ? t("reservation.timeChooseDate")
                                            : closedDay
                                                ? t("reservation.timeClosed")
                                                : slots.length === 0
                                                    ? t("reservation.timeNone")
                                                    : t("reservation.timeChoose")}
                                    </option>
                                    {slots.map(time => <option key={time} value={time}>{time}</option>)}
                                </select>
                                {error("time")}
                            </div>
                            <div className="col-12 col-md-6">
                                <label htmlFor="res-guests">{t("reservation.guests")}</label>
                                <select id="res-guests" value={form.guests} onChange={update("guests")}>
                                    {Array.from({ length: MAX_GUESTS }, (_, i) => i + 1).map(n => <option key={n} value={n}>{n}</option>)}
                                </select>
                                <small className="field-hint">{t("reservation.guestsHint", { max: MAX_GUESTS })}</small>
                            </div>
                            <div className="col-12">
                                <label htmlFor="res-notes">{t("reservation.notes")}</label>
                                <textarea id="res-notes" rows={2} maxLength={200} value={form.notes} onChange={update("notes")} placeholder={t("reservation.notesPlaceholder")} />
                            </div>
                        </div>
                        <motion.button type="submit" className="reservation-submit" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                            {t("reservation.submit")}
                        </motion.button>
                    </form>
                    </div>

                    {/* Orari di apertura, presi dagli stessi dati usati per la validazione */}
                    <div className="col-12 col-lg-5">
                    <aside className="reservation-card reservation-hours">
                        <h3>{t("reservation.hoursTitle")}</h3>
                        <ul>
                            {getHoursLines(locale, t("contacts.closed")).map(({ days, text }) => (
                                <li key={days}><span>{days}</span><span>{text}</span></li>
                            ))}
                        </ul>
                        <small>{t("reservation.lastSeating")}</small>
                    </aside>
                    </div>
                </div>
            )}
        </div>
    );
}

// Esporto la funzione Reservation da poter usare nella pagina Prenota
export default Reservation;
