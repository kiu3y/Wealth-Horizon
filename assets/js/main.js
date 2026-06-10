/**
 * LIVVO Retirement Simulator — Application entry point.
 */

import { FORM_FIELD_IDS } from './config.js';
import { calculateSimulation, calculateDelayProjection } from './calculator.js';
import { renderComparisonChart } from './charts.js';
import { navigateTo, selectAvatar } from './navigation.js';
import { exportPDF } from './pdf-export.js';
import { renderResults, updateSplashData } from './results-renderer.js';
import { clearStoredForm, loadFormFromStorage, saveFormToStorage } from './storage.js';
import { formatDate, readFormInputs } from './utils.js';
import { validateInputs } from './validation.js';

const state = {
  user: { name: '', avatar: 1 },
  inputs: {},
  results: {},
  annualRate: 0.07,
  charts: { comparison: null },
};

function clearForm() {
  state.user = { name: '', avatar: 1 };
  state.inputs = {};
  state.results = {};

  FORM_FIELD_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });

  document.getElementById('riskProfile').value = 'medium';
  selectAvatar(1);
  clearStoredForm();
}

function calculateResults() {
  const inputs = readFormInputs();
  const validation = validateInputs(inputs);

  if (!validation.valid) {
    alert(validation.message);
    return;
  }

  const { results, annualRate } = calculateSimulation(inputs);

  state.inputs = inputs;
  state.user.name = inputs.name;
  state.user.avatar = inputs.avatar;
  state.annualRate = annualRate;
  state.results = results;

  saveFormToStorage();
  renderResults(state, updateDelaySimulation);
  navigateTo('results');
  window.scrollTo(0, 0);
}

function updateDelaySimulation(delayYears) {
  delayYears = parseInt(delayYears, 10);
  const label =
    delayYears + (delayYears === 1 ? ' año' : ' años');
  document.getElementById('delayLabel').innerText = label;

  const dataDelayed = calculateDelayProjection(
    state.inputs,
    state.results,
    state.annualRate,
    delayYears
  );

  const canvas = document.getElementById('comparisonChart');
  state.charts.comparison = renderComparisonChart(
    canvas,
    state.charts.comparison,
    state.results.labelsYear,
    state.results.dataAccumulated,
    dataDelayed,
    state.results.goal
  );
}

function resetSimulation() {
  clearForm();
  navigateTo('form');
}

function exitToSplash() {
  clearForm();
  navigateTo('splash');
}

function init() {
  document.getElementById('current-date').innerText = formatDate();

  const storedAvatar = loadFormFromStorage();
  selectAvatar(storedAvatar || 1);

  bindEvents();
}

function bindEvents() {
  document.getElementById('sim-form').addEventListener('submit', (event) => {
    event.preventDefault();
    calculateResults();
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => navigateTo(el.dataset.nav));
  });

  document.getElementById('btn-scroll-features')?.addEventListener('click', () => {
    document.getElementById('features-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-avatar]').forEach((el) => {
    el.addEventListener('click', () => selectAvatar(parseInt(el.dataset.avatar, 10)));
  });

  document.getElementById('btn-update-splash')?.addEventListener('click', () => {
    updateSplashData(state);
  });

  document.getElementById('btn-export-pdf')?.addEventListener('click', () => {
    exportPDF(state.user.name);
  });

  document.getElementById('btn-reset-simulation')?.addEventListener('click', resetSimulation);
  document.getElementById('btn-exit-splash')?.addEventListener('click', exitToSplash);

  document.getElementById('delaySlider')?.addEventListener('input', (event) => {
    updateDelaySimulation(event.target.value);
  });

  const form = document.getElementById('sim-form');
  form.addEventListener('change', saveFormToStorage);
  form.addEventListener('input', saveFormToStorage);
}

window.addEventListener('load', init);
