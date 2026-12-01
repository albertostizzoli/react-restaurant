// Importo i moduli di framer-motion per le animazioni
import { motion, AnimatePresence } from "framer-motion";
// Importo i hook di React
import { useState, useEffect, useRef, useCallback } from "react";
// Importo il comportamento comune delle finestre e il hook per le traduzioni
import { useDialog } from "../../hooks/useDialog";
import { useLocale } from "../../hooks/useLocale";
// Importo lo stile CSS per questo componente
import './gallery.css';

// Foto della galleria (stanno in public/img/gallery); "key" collega ogni foto alla sua descrizione tradotta
const photos = [
    { key: "interiorCheckered", src: "/img/gallery/interior-checkered.jpg" },
    { key: "woodOvenPizza", src: "/img/gallery/wood-oven-pizza.jpg" },
    { key: "lasagna", src: "/img/gallery/lasagna.jpg" },
    { key: "burgerFries", src: "/img/gallery/burger-fries.jpg" },
    { key: "bruschetta", src: "/img/gallery/bruschetta.jpg" },
    { key: "tiramisu", src: "/img/gallery/tiramisu.jpg" },
    { key: "coffee", src: "/img/gallery/coffee.jpg" },
    { key: "interiorTables", src: "/img/gallery/interior-tables.jpg" },
];

function Gallery() {
    const { t } = useLocale();
    // Posizione della foto aperta (null = nessuna)
    const [current, setCurrent] = useState(null);
    const closeButton = useRef(null);
    const open = current !== null;

    const close = useCallback(() => setCurrent(null), []);
    const next = useCallback(() => setCurrent(i => (i + 1) % photos.length), []);
    const prev = useCallback(() => setCurrent(i => (i - 1 + photos.length) % photos.length), []);

    // Esc per chiudere, scroll bloccato e focus sul pulsante di chiusura
    useDialog(open, close, closeButton);

    // Frecce sinistra e destra per scorrere le foto
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e) => {
            if (e.key === "ArrowRight") next();
            if (e.key === "ArrowLeft") prev();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, next, prev]);

    // Animazione del titolo, come nelle altre sezioni
    const title = {
        initial: { opacity: 0, y: -100 },
        animate: { opacity: 1, y: 0, transition: { duration: 1 } },
    };

    const photo = open ? photos[current] : null;

    return (
        <div className="gallery container">
            <motion.h2 initial="initial" whileInView="animate" variants={title}>{t("gallery.title")}</motion.h2>

            <div className="gallery-grid">
                {photos.map(({ key, src }, index) => (
                    <button
                        key={key}
                        type="button"
                        className="gallery-tile"
                        onClick={() => setCurrent(index)}
                        aria-label={t("gallery.open", { label: t(`gallery.alt.${key}`) })}
                    >
                        <img src={src} alt="" loading="lazy" />
                    </button>
                ))}
            </div>

            {/* Foto a schermo intero */}
            <AnimatePresence>
                {photo && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={close}
                    >
                        <div
                            className="lightbox-content"
                            role="dialog"
                            aria-modal="true"
                            aria-label={t(`gallery.alt.${photo.key}`)}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={photo.src} alt={t(`gallery.alt.${photo.key}`)} />
                            <p className="lightbox-caption">
                                {t(`gallery.alt.${photo.key}`)} · {t("gallery.counter", { current: current + 1, total: photos.length })}
                            </p>
                        </div>
                        <button ref={closeButton} type="button" className="lightbox-btn lightbox-close" onClick={close} aria-label={t("gallery.close")}>
                            <i className="fa-solid fa-xmark"></i>
                        </button>
                        <button type="button" className="lightbox-btn lightbox-prev" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label={t("gallery.prev")}>
                            <i className="fa-solid fa-chevron-left"></i>
                        </button>
                        <button type="button" className="lightbox-btn lightbox-next" onClick={(e) => { e.stopPropagation(); next(); }} aria-label={t("gallery.next")}>
                            <i className="fa-solid fa-chevron-right"></i>
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Esporto la funzione Gallery da poter usare nella pagina Chi siamo
export default Gallery;
