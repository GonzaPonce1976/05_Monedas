/**
 * app.js — Punto de entrada principal
 * Orquesta: API, conversión, historial e interfaz.
 */

import { fetchRates } from './api.js';
import { convert, getRate, formatAmount } from './converter.js';
import { getHistory, addHistoryEntry, clearHistory } from './history.js';
import { populateCurrencySelect, updateFlag, setLoadingVisible, setErrorMessage, renderHistory } from './ui.js';

/* ============================================================
   ESTADO DE LA APLICACIÓN
   ============================================================ */
const state = {
  rates: {},
  ts: '',
  fromCache: false,
  lastAmount: 1,
  debounceTimer: null,
};

/* ============================================================
   REFERENCIAS AL DOM
   ============================================================ */
const amountInput       = document.getElementById('amount-input');
const fromSelect        = document.getElementById('from-currency');
const toSelect          = document.getElementById('to-currency');
const fromWrapper       = document.getElementById('from-currency-wrapper');
const toWrapper         = document.getElementById('to-currency-wrapper');
const resultDisplay     = document.getElementById('result-display');
const rateDisplay       = document.getElementById('rate-display');
const lastUpdateDisplay = document.getElementById('last-update');
const loadingOverlay    = document.getElementById('loading-overlay');
const errorBanner       = document.getElementById('error-banner');
const btnSwap           = document.getElementById('btn-swap');
const historyToggle     = document.getElementById('history-toggle');
const historyPanel      = document.getElementById('history-panel');
const historyList       = document.getElementById('history-list');
const historyEmpty      = document.getElementById('history-empty');
const historyCount      = document.getElementById('history-count');
const btnClearHistory   = document.getElementById('btn-clear-history');
const cacheNotice       = document.getElementById('cache-notice');

/* ============================================================
   MONEDAS PRIORITARIAS (aparecen primero en el selector)
   ============================================================ */
const PRIORITY_CURRENCIES = [
  'USD', 'EUR', 'GBP', 'JPY', 'CNY', 'CAD', 'AUD', 'CHF',
  'HKD', 'SGD', 'MXN', 'BRL', 'ARS', 'CLP', 'COP', 'PEN',
  'INR', 'KRW', 'THB', 'IDR', 'MYR', 'PHP', 'VND',
  'AED', 'SAR', 'QAR', 'KWD', 'EGP', 'NGN',
  'NOK', 'SEK', 'DKK', 'PLN', 'CZK', 'HUF', 'RON',
  'ZAR', 'MAD', 'TND', 'DZD',
];

/**
 * Ordena las monedas: prioritarias primero, luego el resto alfabéticamente.
 */
function sortCurrencies(allCodes) {
  const priority = PRIORITY_CURRENCIES.filter(function(c) { return allCodes.includes(c); });
  const rest = allCodes.filter(function(c) { return !PRIORITY_CURRENCIES.includes(c); }).sort();
  return priority.concat(rest);
}

/* ============================================================
   INICIALIZACIÓN
   ============================================================ */
async function init() {
  setLoadingVisible(loadingOverlay, true);
  setErrorMessage(errorBanner, null);

  try {
    const result = await fetchRates();
    state.rates = result.rates;
    state.ts = result.ts;
    state.fromCache = result.fromCache;

    const allCodes = sortCurrencies(Object.keys(state.rates));

    populateCurrencySelect(fromSelect, allCodes, 'USD');
    populateCurrencySelect(toSelect, allCodes, 'EUR');

    updateFlag(fromWrapper, 'USD');
    updateFlag(toWrapper, 'EUR');

    // Mostrar aviso si estamos usando datos de caché local
    if (state.fromCache && cacheNotice) {
      cacheNotice.style.display = 'flex';
    }

    // Actualizar timestamp de última actualización
    updateLastUpdateDisplay();

    // Convertir con el valor inicial
    performConversion();

    // Renderizar historial guardado
    renderHistory(historyList, historyEmpty, historyCount, getHistory());

  } catch (error) {
    setErrorMessage(errorBanner, 'No se pudieron obtener las tasas de cambio. Comprueba tu conexión a internet.');
    console.error('[App] Error crítico:', error);
  } finally {
    setLoadingVisible(loadingOverlay, false);
  }
}

/* ============================================================
   LÓGICA DE CONVERSIÓN
   ============================================================ */
function performConversion() {
  const rawAmount = parseFloat(amountInput.value);
  const amount = isNaN(rawAmount) || rawAmount < 0 ? 0 : rawAmount;
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!from || !to || Object.keys(state.rates).length === 0) return;

  state.lastAmount = amount;

  const result = convert(amount, from, to, state.rates);
  const rate = getRate(from, to, state.rates);
  const formattedResult = formatAmount(result);
  const formattedRate = formatAmount(rate);

  // Actualizar resultado
  resultDisplay.textContent = amount === 0 ? '0.00' : formattedResult;

  // Actualizar tasa de cambio
  rateDisplay.textContent = '1 ' + from + ' = ' + formattedRate + ' ' + to;

  // Si el monto es válido y > 0, guardar en historial
  if (amount > 0) {
    addHistoryToState(from, to, amount, result, formattedResult);
  }
}

/**
 * Añade la conversión al historial de estado y lo renderiza.
 */
function addHistoryToState(from, to, amount, result, formattedResult) {
  const entry = {
    fromCurrency: from,
    toCurrency: to,
    amount: amount,
    result: result,
    amountFormatted: formatAmount(amount),
    resultFormatted: formattedResult,
    ts: new Date().toISOString(),
  };

  const updatedHistory = addHistoryEntry(entry);
  renderHistory(historyList, historyEmpty, historyCount, updatedHistory);
}

/* ============================================================
   ACTUALIZACIÓN DE TIMESTAMP
   ============================================================ */
function updateLastUpdateDisplay() {
  if (!state.ts) return;

  try {
    const date = new Date(state.ts);
    const formatted = date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
    lastUpdateDisplay.textContent = 'Actualizado: ' + formatted + ' UTC';
  } catch {
    lastUpdateDisplay.textContent = 'Tasas actualizadas';
  }
}

/* ============================================================
   DEBOUNCE para el input de cantidad
   ============================================================ */
function debounceConversion() {
  clearTimeout(state.debounceTimer);
  state.debounceTimer = setTimeout(performConversion, 200);
}

/* ============================================================
   EVENTOS
   ============================================================ */

// Input de cantidad: conversión en tiempo real
amountInput.addEventListener('input', debounceConversion);

// Cambio de moneda origen
fromSelect.addEventListener('change', function() {
  updateFlag(fromWrapper, fromSelect.value);
  performConversion();
});

// Cambio de moneda destino
toSelect.addEventListener('change', function() {
  updateFlag(toWrapper, toSelect.value);
  performConversion();
});

// Botón de intercambio de divisas
btnSwap.addEventListener('click', function(event) {
  event.preventDefault();

  const tempValue = fromSelect.value;

  fromSelect.value = toSelect.value;
  toSelect.value = tempValue;

  updateFlag(fromWrapper, fromSelect.value);
  updateFlag(toWrapper, toSelect.value);

  performConversion();
});

// Toggle del panel de historial
historyToggle.addEventListener('click', function(event) {
  event.preventDefault();

  const isExpanded = historyToggle.getAttribute('aria-expanded') === 'true';

  historyToggle.setAttribute('aria-expanded', String(!isExpanded));
  historyPanel.classList.toggle('open', !isExpanded);
});

// Botón limpiar historial
btnClearHistory.addEventListener('click', function(event) {
  event.preventDefault();
  clearHistory();
  renderHistory(historyList, historyEmpty, historyCount, []);
});

/* ============================================================
   ARRANQUE
   ============================================================ */
init();
