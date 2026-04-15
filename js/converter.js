/**
 * converter.js — Lógica de conversión de monedas
 * Responsabilidad: calcular el resultado de conversión.
 */

/**
 * Convierte una cantidad de una moneda a otra usando tasas base USD.
 * @param {number} amount - Cantidad a convertir
 * @param {string} fromCurrency - Moneda de origen (ej: 'EUR')
 * @param {string} toCurrency - Moneda de destino (ej: 'USD')
 * @param {Object} rates - Mapa de tasas (base USD)
 * @returns {number} - Resultado de la conversión
 */
function convert(amount, fromCurrency, toCurrency, rates) {
  if (!rates[fromCurrency] || !rates[toCurrency]) return 0;

  // Convertir fromCurrency → USD → toCurrency
  const amountInUSD = amount / rates[fromCurrency];
  const result = amountInUSD * rates[toCurrency];
  return result;
}

/**
 * Calcula la tasa de cambio entre dos monedas.
 * @param {string} fromCurrency
 * @param {string} toCurrency
 * @param {Object} rates
 * @returns {number}
 */
function getRate(fromCurrency, toCurrency, rates) {
  if (!rates[fromCurrency] || !rates[toCurrency]) return 0;
  return rates[toCurrency] / rates[fromCurrency];
}

/**
 * Formatea un número con hasta 6 decimales significativos.
 * @param {number} value
 * @returns {string}
 */
function formatAmount(value) {
  if (value === 0) return '0.00';
  if (value >= 1000) return value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  if (value >= 1) return value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 4 });
  return value.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 6 });
}

export { convert, getRate, formatAmount };
