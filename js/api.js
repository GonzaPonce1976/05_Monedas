/**
 * api.js — Módulo de obtención de tasas de cambio
 * Responsabilidad: fetch a la API externa con fallback al JSON local.
 */

const API_URL = 'https://cdn.moneyconvert.net/api/latest.json';
const LOCAL_URL = './data/rates.json';

/**
 * Obtiene las tasas de cambio.
 * Primero intenta la API externa; si falla, carga el JSON local.
 * @returns {Promise<{rates: Object, ts: string, fromCache: boolean}>}
 */
async function fetchRates() {
  // Intento 1: API externa
  try {
    const response = await fetch(API_URL, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return { rates: data.rates, ts: data.ts, fromCache: false };
  } catch (externalError) {
    console.warn('[API] Fallo en API externa, usando datos locales.', externalError.message);
  }

  // Intento 2: JSON local (fallback)
  try {
    const response = await fetch(LOCAL_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return { rates: data.rates, ts: data.ts, fromCache: true };
  } catch (localError) {
    throw new Error('No se pudo obtener las tasas de cambio ni localmente.');
  }
}

export { fetchRates };
