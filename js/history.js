/**
 * history.js — Módulo de historial de conversiones (localStorage)
 * Almacena las últimas 10 conversiones.
 */

const STORAGE_KEY = 'conversor_historial';
const MAX_ITEMS = 10;

/**
 * Lee el historial desde localStorage.
 * @returns {Array}
 */
function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/**
 * Guarda el historial en localStorage.
 * @param {Array} items
 */
function saveHistory(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Si el storage falla (modo privado estricto), ignoramos silenciosamente.
  }
}

/**
 * Añade una entrada al historial.
 * @param {{fromCurrency: string, toCurrency: string, amount: number, result: number, ts: string}} entry
 */
function addHistoryEntry(entry) {
  const items = getHistory();
  // Insertar al principio
  items.unshift(entry);
  // Mantener solo los últimos MAX_ITEMS
  const trimmed = items.slice(0, MAX_ITEMS);
  saveHistory(trimmed);
  return trimmed;
}

/**
 * Limpia todo el historial.
 */
function clearHistory() {
  saveHistory([]);
}

export { getHistory, addHistoryEntry, clearHistory };
