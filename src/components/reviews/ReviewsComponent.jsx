// Importo il modulo motion da framer-motion per le animazioni
import { motion } from "framer-motion";
// Importo i hook di React
import { useState, useEffect, useMemo } from "react";
// Importo il hook per le traduzioni e il componente per le stelle
import { useLocale } from "../../hooks/useLocale";
import Stars from "./StarsComponent";
// Importo la funzione che restituisce la data di oggi in ora locale ("AAAA-MM-GG")
import { dateString } from "../../data/restaurantInfo";
// Importo lo stile CSS per questo componente
import './reviews.css';

const STORAGE_KEY = "reviews";
const MIN_COMMENT = 10; // Lunghezza minima del commento
const VISIBLE = 6; // Recensioni mostrate prima di "Mostra altre"

// Carica le recensioni scritte dall'utente (salvate nel browser)
function loadMine() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

const emptyForm = { name: "", rating: 0, comment: "" };

// Trasforma "2026-10-12" in una data locale (evita lo slittamento di un giorno dovuto al fuso orario)
const parseDay = (dateStr) => {
    const [y, m, d] = dateStr.split("-").map(Number);
    return new Date(y, m - 1, d);
};

function Reviews() {
    const { t, lang, locale } = useLocale();
    // Recensioni caricate da reviews.json
    const [base, setBase] = useState([]);
    const [loadError, setLoadError] = useState(false);
    // Recensioni scritte da chi usa il sito (restano nel suo browser)
    const [mine, setMine] = useState(loadMine);
    const [showAll, setShowAll] = useState(false);
    const [form, setForm] = useState(emptyForm);
    // Gli errori sono chiavi di traduzione, tradotte solo al momento di mostrarle
    const [errors, setErrors] = useState({});
    const [thanks, setThanks] = useState(false);

    // Carico le recensioni una volta sola
    useEffect(() => {
        fetch('/data/reviews.json')
            .then(response => {
                if (!response.ok) throw new Error(response.status);
                return response.json();
            })
            .then(setBase)
            .catch(() => setLoadError(true));
    }, []);

    // Tutte le recensioni dalla più recente (a parità di data compaiono prima le mie)
    const all = useMemo(
        () => [...mine, ...base].sort((a, b) => b.date.localeCompare(a.date)),
        [mine, base]
    );
    const average = all.length ? all.reduce((sum, r) => sum + r.rating, 0) / all.length : 0;
    const shown = showAll ? all : all.slice(0, VISIBLE);

    // Testo di una recensione: quelle di esempio hanno una versione per lingua
    const textOf = (review) => typeof review.text === "string" ? review.text : (review.text[lang] ?? review.text.it);

    const update = (field) => (e) => {
        setForm(f => ({ ...f, [field]: e.target.value }));
        setErrors(errs => ({ ...errs, [field]: undefined }));
        setThanks(false);
    };

    const chooseRating = (rating) => {
        setForm(f => ({ ...f, rating }));
        setErrors(errs => ({ ...errs, rating: undefined }));
        setThanks(false);
    };

    const submit = (e) => {
        e.preventDefault();
        const found = {};
        if (form.name.trim().length < 2) found.name = "name";
        if (!form.rating) found.rating = "rating";
        if (form.comment.trim().length < MIN_COMMENT) found.comment = "comment";
        setErrors(found);
        if (Object.keys(found).length > 0) return;

        const review = {
            id: `mine-${Date.now()}`,
            name: form.name.trim(),
            rating: form.rating,
            date: dateString(),
            text: form.comment.trim(),
            mine: true,
        };
        const updated = [review, ...mine].slice(0, 50);
        setMine(updated);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
            // Se il salvataggio fallisce la recensione resta visibile finché la pagina è aperta
        }
        setForm(emptyForm);
        setThanks(true);
    };

    // Animazione del titolo, come nelle altre sezioni
    const title = {
        initial: { opacity: 0, y: -100 },
        animate: { opacity: 1, y: 0, transition: { duration: 1 } },
    };

    const errorText = (field) => errors[field] && (
        <small id={`rev-${field}-error`} className="field-error" role="alert">
            {t(`reviews.errors.${errors[field]}`, { min: MIN_COMMENT })}
        </small>
    );

    return (
        <div className="reviews container">
            <motion.h2 initial="initial" whileInView="animate" variants={title}>{t("reviews.title")}</motion.h2>

            {loadError && <p className="text-center">{t("reviews.loadError")}</p>}

            {all.length > 0 && (
                <div className="reviews-summary">
                    <strong className="reviews-average">{average.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}</strong>
                    <Stars value={average}></Stars>
                    <span>{t("reviews.based", { count: all.length })}</span>
                </div>
            )}

            <div className="row g-3">
                {shown.map(review => (
                    <div key={review.id} className="col-12 col-md-6 col-lg-4">
                        <article className="review-card">
                            <div className="review-head">
                                <div>
                                    <p className="review-name">{review.name}</p>
                                    <p className="review-date">
                                        {parseDay(review.date).toLocaleDateString(locale, { month: "long", year: "numeric" })}
                                    </p>
                                </div>
                                {review.mine && <span className="chip">{t("reviews.yours")}</span>}
                            </div>
                            <Stars value={review.rating}></Stars>
                            <p className="review-text">{textOf(review)}</p>
                        </article>
                    </div>
                ))}
            </div>

            {all.length > VISIBLE && (
                <div className="text-center mt-4">
                    <button type="button" className="reviews-more" onClick={() => setShowAll(v => !v)}>
                        {showAll ? t("reviews.showLess") : t("reviews.showMore")}
                    </button>
                </div>
            )}

            {all.some(r => r.sample) && <p className="reviews-note text-center">{t("reviews.sampleNote")}</p>}

            {/* Modulo per lasciare una recensione */}
            <form className="review-form" onSubmit={submit} noValidate>
                <h3>{t("reviews.formTitle")}</h3>
                <div className="row g-3">
                    <div className="col-12 col-md-6">
                        <label htmlFor="rev-name">{t("reviews.name")}</label>
                        <input
                            id="rev-name"
                            type="text"
                            autoComplete="name"
                            maxLength={40}
                            value={form.name}
                            onChange={update("name")}
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? "rev-name-error" : undefined}
                        />
                        {errorText("name")}
                    </div>
                    <div className="col-12 col-md-6">
                        {/* Voto con stelle: sono pulsanti radio veri, quindi funzionano anche con la tastiera */}
                        <fieldset>
                            <legend>{t("reviews.rating")}</legend>
                            <div className="rating-input">
                                {[1, 2, 3, 4, 5].map(n => (
                                    <span key={n}>
                                        <input
                                            className="visually-hidden"
                                            type="radio"
                                            name="rating"
                                            id={`rev-star-${n}`}
                                            value={n}
                                            checked={form.rating === n}
                                            onChange={() => chooseRating(n)}
                                        />
                                        <label htmlFor={`rev-star-${n}`} className={n <= form.rating ? "on" : ""} title={t("reviews.star", { count: n })}>
                                            <i className={n <= form.rating ? "fa-solid fa-star" : "fa-regular fa-star"} aria-hidden="true"></i>
                                            <span className="visually-hidden">{t("reviews.star", { count: n })}</span>
                                        </label>
                                    </span>
                                ))}
                            </div>
                        </fieldset>
                        {errorText("rating")}
                    </div>
                    <div className="col-12">
                        <label htmlFor="rev-comment">{t("reviews.comment")}</label>
                        <textarea
                            id="rev-comment"
                            rows={3}
                            maxLength={400}
                            value={form.comment}
                            onChange={update("comment")}
                            placeholder={t("reviews.commentPlaceholder")}
                            aria-invalid={Boolean(errors.comment)}
                            aria-describedby={errors.comment ? "rev-comment-error" : undefined}
                        />
                        {errorText("comment")}
                    </div>
                </div>
                <button type="submit" className="review-submit">{t("reviews.submit")}</button>
                {thanks && <p className="review-thanks" role="status">{t("reviews.thanks")}</p>}
                <small className="review-local">{t("reviews.localNote")}</small>
            </form>
        </div>
    );
}

// Esporto la funzione Reviews da poter usare nella pagina Home
export default Reviews;
