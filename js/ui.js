/**
 * ui.js — Módulo de interfaz: renderizado y manipulación del DOM
 * Regla: NO usar innerHTML. Todo con createElement / appendChild.
 */

/* ---- Banderas emoji por código de moneda (las más comunes) ---- */
const CURRENCY_FLAGS = {
  USD: '🇺🇸', EUR: '🇪🇺', GBP: '🇬🇧', JPY: '🇯🇵', CNY: '🇨🇳',
  CAD: '🇨🇦', AUD: '🇦🇺', CHF: '🇨🇭', HKD: '🇭🇰', SGD: '🇸🇬',
  MXN: '🇲🇽', BRL: '🇧🇷', INR: '🇮🇳', RUB: '🇷🇺', ZAR: '🇿🇦',
  KRW: '🇰🇷', TRY: '🇹🇷', NOK: '🇳🇴', SEK: '🇸🇪', DKK: '🇩🇰',
  NZD: '🇳🇿', THB: '🇹🇭', IDR: '🇮🇩', MYR: '🇲🇾', PHP: '🇵🇭',
  AED: '🇦🇪', SAR: '🇸🇦', QAR: '🇶🇦', KWD: '🇰🇼', EGP: '🇪🇬',
  NGN: '🇳🇬', PLN: '🇵🇱', CZK: '🇨🇿', HUF: '🇭🇺', RON: '🇷🇴',
  ILS: '🇮🇱', CLP: '🇨🇱', COP: '🇨🇴', ARS: '🇦🇷', PEN: '🇵🇪',
  VES: '🇻🇪', UYU: '🇺🇾', VND: '🇻🇳', PKR: '🇵🇰', BDT: '🇧🇩',
  MAD: '🇲🇦', TND: '🇹🇳', DZD: '🇩🇿',
};

/**
 * Devuelve el emoji de bandera para una moneda (o globo si no existe).
 * @param {string} code
 * @returns {string}
 */
function getFlagEmoji(code) {
  return CURRENCY_FLAGS[code] || '🌐';
}

/**
 * Actualiza el emoji de bandera visible en un wrapper.
 * @param {HTMLElement} wrapper 
 * @param {string} code 
 */
function updateFlag(wrapper, code) {
  const flagEl = wrapper.querySelector('.currency-flag');
  if (flagEl) flagEl.textContent = getFlagEmoji(code);
}

/**
 * Rellena un elemento <select> con las opciones de monedas.
 * @param {HTMLSelectElement} selectEl
 * @param {string[]} currencies - Lista ordenada de códigos
 * @param {string} selected - Código seleccionado por defecto
 */
function populateCurrencySelect(selectEl, currencies, selected) {
  // Limpiar sin innerHTML
  while (selectEl.firstChild) {
    selectEl.removeChild(selectEl.firstChild);
  }

  currencies.forEach(function(code) {
    const option = document.createElement('option');
    option.value = code;
    option.textContent = code + ' — ' + getFlagEmoji(code);
    if (code === selected) option.selected = true;
    selectEl.appendChild(option);
  });
}

/**
 * Muestra u oculta el overlay de carga.
 * @param {HTMLElement} overlay
 * @param {boolean} visible
 */
function setLoadingVisible(overlay, visible) {
  if (visible) {
    overlay.classList.add('visible');
  } else {
    overlay.classList.remove('visible');
  }
}

/**
 * Muestra u oculta el banner de error con un mensaje.
 * @param {HTMLElement} banner
 * @param {string|null} message - null para ocultar
 */
function setErrorMessage(banner, message) {
  const msgEl = banner.querySelector('.error-banner__text');
  if (message) {
    if (msgEl) msgEl.textContent = message;
    banner.classList.add('visible');
  } else {
    banner.classList.remove('visible');
  }
}

/**
 * Formatea una fecha ISO a formato legible en español.
 * @param {string} isoString
 * @returns {string}
 */
function formatDate(isoString) {
  try {
    const date = new Date(isoString);
    const hoy = new Date();
    const ayer = new Date(hoy);
    ayer.setDate(hoy.getDate() - 1);

    const hora = date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

    if (date.toDateString() === hoy.toDateString()) {
      return 'Hoy, ' + hora;
    }
    if (date.toDateString() === ayer.toDateString()) {
      return 'Ayer, ' + hora;
    }
    return date.toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }) + ', ' + hora;
  } catch {
    return isoString;
  }
}

/**
 * Renderiza la lista de historial en el panel.
 * @param {HTMLElement} listEl - El <ul> del historial
 * @param {HTMLElement} emptyEl - Elemento de "sin historial"
 * @param {HTMLElement} countEl - Badge del contador
 * @param {Array} items - Entradas del historial
 */
function renderHistory(listEl, emptyEl, countEl, items) {
  // Limpiar lista
  while (listEl.firstChild) {
    listEl.removeChild(listEl.firstChild);
  }

  // Actualizar contador
  countEl.textContent = items.length;

  if (items.length === 0) {
    emptyEl.style.display = '';
    return;
  }

  emptyEl.style.display = 'none';

  items.forEach(function(item) {
    const li = document.createElement('li');
    li.className = 'history-item';

    // Columna izquierda: par de monedas + fecha
    const leftDiv = document.createElement('div');

    const pairDiv = document.createElement('div');
    pairDiv.className = 'history-item__pair';

    const fromFlag = document.createTextNode(getFlagEmoji(item.fromCurrency) + ' ');
    const fromText = document.createTextNode(item.fromCurrency);
    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.textContent = ' → ';
    const toFlag = document.createTextNode(getFlagEmoji(item.toCurrency) + ' ');
    const toText = document.createTextNode(item.toCurrency);

    pairDiv.appendChild(fromFlag);
    pairDiv.appendChild(fromText);
    pairDiv.appendChild(arrow);
    pairDiv.appendChild(toFlag);
    pairDiv.appendChild(toText);

    const dateDiv = document.createElement('div');
    dateDiv.className = 'history-item__date';
    dateDiv.textContent = formatDate(item.ts);

    leftDiv.appendChild(pairDiv);
    leftDiv.appendChild(dateDiv);

    // Columna derecha: cantidades
    const rightDiv = document.createElement('div');
    rightDiv.className = 'history-item__amounts';

    const originDiv = document.createElement('div');
    originDiv.className = 'history-item__origin';
    originDiv.textContent = item.amountFormatted + ' ' + item.fromCurrency;

    const resultDiv = document.createElement('div');
    resultDiv.className = 'history-item__result';
    resultDiv.textContent = item.resultFormatted + ' ' + item.toCurrency;

    rightDiv.appendChild(originDiv);
    rightDiv.appendChild(resultDiv);

    li.appendChild(leftDiv);
    li.appendChild(rightDiv);
    listEl.appendChild(li);
  });
}

export { populateCurrencySelect, updateFlag, setLoadingVisible, setErrorMessage, renderHistory };
