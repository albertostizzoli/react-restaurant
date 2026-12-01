// Importo PropTypes per validare le proprietà del componente
import PropTypes from "prop-types";
// Importo il hook per le traduzioni
import { useLocale } from "../../hooks/useLocale";

// Mostra un voto da 0 a 5 con stelle piene, mezze e vuote (arrotondato alla mezza stella)
function Stars({ value }) {
    const { t, locale } = useLocale();
    const rounded = Math.round(value * 2) / 2;
    const label = t("reviews.outOf", { value: value.toLocaleString(locale, { maximumFractionDigits: 1 }) });

    return (
        // Le singole icone sono decorative: ai lettori di schermo basta il voto complessivo
        <span className="stars" role="img" aria-label={label}>
            {[1, 2, 3, 4, 5].map(n => {
                const icon = rounded >= n ? "fa-solid fa-star" : rounded >= n - 0.5 ? "fa-solid fa-star-half-stroke" : "fa-regular fa-star";
                return <i key={n} className={icon} aria-hidden="true"></i>;
            })}
        </span>
    );
}

Stars.propTypes = {
    value: PropTypes.number.isRequired,
};

// Esporto il componente Stars da poter usare nelle recensioni
export default Stars;
