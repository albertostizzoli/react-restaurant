// Formatta un prezzo all'italiana: 12.5 -> "12,50"
export const formatPrice = (price) => Number(price).toFixed(2).replace('.', ',');

// Normalizza un testo per la ricerca: minuscolo e senza accenti ("Caffè" -> "caffe")
export const normalize = (text) =>
    text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
