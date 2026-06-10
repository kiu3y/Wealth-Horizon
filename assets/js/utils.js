/**
 * Shared utility functions.
 */

/**
 * Formats a number as Mexican Peso currency.
 * @param {number} amount
 * @returns {string}
 */
export function formatMoney(amount) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats the current date in Spanish locale.
 * @param {Date} [date=new Date()]
 * @returns {string}
 */
export function formatDate(date = new Date()) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('es-ES', options);
}

/**
 * Formats a timestamp for PDF export.
 * @param {Date} [date=new Date()]
 * @returns {string}
 */
export function formatTimestamp(date = new Date()) {
  return date.toLocaleString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

/**
 * Reads form inputs from the DOM.
 * @returns {import('./calculator.js').SimulationInputs}
 */
export function readFormInputs() {
  return {
    name: document.getElementById('userName').value || 'Usuario',
    avatar: document.getElementById('selectedAvatar').value,
    currentAge: parseInt(document.getElementById('currentAge').value, 10),
    retireAge: parseInt(document.getElementById('retireAge').value, 10),
    yearsPostRetire: parseInt(document.getElementById('yearsPostRetire').value, 10),
    monthlySavings: parseFloat(document.getElementById('monthlySavings').value) || 0,
    targetAmount: parseFloat(document.getElementById('targetAmount').value) || 0,
    desiredPension: document.getElementById('desiredPension')
      ? parseFloat(document.getElementById('desiredPension').value) || 0
      : 0,
    annualIncrement: parseFloat(document.getElementById('annualIncrement').value) / 100,
    riskProfile: document.getElementById('riskProfile').value,
  };
}
