// Importo il hook che legge uno stato esterno al componente
import { useSyncExternalStore } from "react";

// Il tema vive su <html data-theme="...">, così tutti i pulsanti (navbar e sidebar) restano sincronizzati
const listeners = new Set();

const read = () => document.documentElement.dataset.theme === "light" ? "light" : "dark";

const subscribe = (callback) => {
    listeners.add(callback);
    return () => listeners.delete(callback);
};

// Applica il tema, lo salva nel browser e avvisa tutti i componenti che lo usano
export function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    listeners.forEach(listener => listener());
}

// Hook: restituisce il tema attuale ("dark" o "light")
export function useTheme() {
    return useSyncExternalStore(subscribe, read, () => "dark");
}
