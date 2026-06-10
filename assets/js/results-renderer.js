/**
 * Results view rendering and visual metaphor updates.
 */

import { AVATAR_SEEDS } from './config.js';
import { formatMoney } from './utils.js';

const TIER_IDS = ['tier-basic', 'tier-standard', 'tier-premium'];

/**
 * Renders all results UI elements.
 * @param {object} state - Application state
 * @param {function} updateDelaySimulation - Callback to refresh delay chart
 */
export function renderResults(state, updateDelaySimulation) {
  const r = state.results;
  const i = state.inputs;
  const user = state.user;

  document.getElementById('res-name').innerText = user.name;
  document.getElementById('res-avatar').src =
    `https://api.dicebear.com/7.x/avataaars/svg?seed=${AVATAR_SEEDS[user.avatar]}`;

  document.getElementById('kpi-total').innerText = formatMoney(r.totalAccumulated);
  document.getElementById('kpi-goal').innerText = formatMoney(r.goal);
  document.getElementById('kpi-monthly').innerText = formatMoney(r.monthlyPension);
  document.getElementById('kpi-years-living-val').innerText = i.yearsPostRetire;

  if (r.calculationMode === 'pension') {
    document.getElementById('label-goal-type').innerText =
      'Meta para Pensión de ' + formatMoney(i.desiredPension);
  } else {
    document.getElementById('label-goal-type').innerText = 'Meta Establecida';
  }

  const percentAchieved = Math.min(100, (r.totalAccumulated / r.goal) * 100);
  document.getElementById('kpi-gap').innerText = percentAchieved.toFixed(0) + '%';
  document.getElementById('progress-bar-fill').style.width = `${percentAchieved}%`;
  document.getElementById('kpi-shortfall-amount').innerText =
    r.shortfall > 0 ? formatMoney(r.shortfall) : 'Cubierta';

  const statusTitle = document.getElementById('status-title');
  const statusMsg = document.getElementById('status-msg');
  const analysisText = document.getElementById('expert-analysis-text');
  const progressBar = document.getElementById('progress-bar-fill');
  const shortfallEl = document.getElementById('kpi-shortfall-amount');

  let extraAdvice = '';
  if (r.shortfall > 0) {
    const diffMonthly = r.requiredStartMonthly - i.monthlySavings;
    extraAdvice =
      `<br><br><b>Acción Sugerida:</b> Para alcanzar tu meta exacta, deberías comenzar ahorrando <b>${formatMoney(r.requiredStartMonthly)}</b> mensuales (una diferencia de ${formatMoney(diffMonthly)} vs tu ahorro actual), manteniendo tu estrategia de incremento anual.`;
  }

  if (percentAchieved >= 100) {
    statusTitle.innerText = 'Meta Superada';
    statusTitle.className = 'text-2xl font-bold text-green-600 mb-2';
    statusMsg.innerText = 'Tu estrategia excede los requerimientos.';
    progressBar.className =
      'bg-green-500 h-3 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]';
    shortfallEl.className = 'text-sm font-bold text-green-500';
    analysisText.innerHTML =
      `Excelente trabajo, <b>${user.name}</b>. Con tu ahorro actual, superas la meta de <b>${formatMoney(r.goal)}</b>. Tu estrategia es sólida.`;
  } else {
    statusTitle.innerText = 'Brecha Detectada';
    statusTitle.className = 'text-2xl font-bold text-amber-600 mb-2';
    statusMsg.innerText = `Cubres el ${percentAchieved.toFixed(0)}% de tu objetivo.`;
    progressBar.className =
      'bg-amber-500 h-3 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.5)]';
    shortfallEl.className = 'text-sm font-bold text-amber-500';

    if (r.calculationMode === 'pension') {
      analysisText.innerHTML =
        `Para recibir una pensión de <b>${formatMoney(i.desiredPension)}</b> durante ${i.yearsPostRetire} años, necesitas un capital de <b>${formatMoney(r.goal)}</b>. Actualmente proyectas <b>${formatMoney(r.totalAccumulated)}</b>. ${extraAdvice}`;
    } else {
      analysisText.innerHTML =
        `Tu proyección actual de <b>${formatMoney(r.totalAccumulated)}</b> está por debajo de tu meta de <b>${formatMoney(r.goal)}</b>. ${extraAdvice}`;
    }
  }

  document.getElementById('tbl-contributions').innerText = formatMoney(r.totalContributed);
  document.getElementById('tbl-interest').innerText = formatMoney(r.interestEarned);
  document.getElementById('tbl-total').innerText = formatMoney(r.totalAccumulated);

  const contPct = (r.totalContributed / r.totalAccumulated) * 100;
  document.getElementById('tbl-contributions-pct').innerText = contPct.toFixed(1) + '%';
  document.getElementById('tbl-interest-pct').innerText = (100 - contPct).toFixed(1) + '%';

  updateVisualMetaphor(percentAchieved);

  const delaySlider = document.getElementById('delaySlider');
  delaySlider.value = '0';
  updateDelaySimulation(0);
}

/**
 * Updates the lifestyle visual metaphor based on goal progress.
 * @param {number} percent
 */
export function updateVisualMetaphor(percent) {
  TIER_IDS.forEach((id) => {
    const el = document.getElementById(id);
    el.className =
      'p-2 bg-white/5 rounded border border-white/5 transition-all duration-500 text-slate-500';
  });

  const container = document.getElementById('visual-metaphor-container');
  let icon = '';
  let activeId = '';

  if (percent < 50) {
    icon = `
      <div class="relative w-full h-32 flex items-end justify-center overflow-hidden">
        <i class="fa-solid fa-cloud text-slate-600 absolute top-4 left-10 text-xl animate-float" aria-hidden="true"></i>
        <div class="absolute bottom-0 w-full h-1 bg-slate-600/30 rounded-full"></div>
        <i class="fa-solid fa-house-chimney text-5xl text-slate-400 relative z-10" aria-hidden="true"></i>
        <i class="fa-solid fa-bicycle text-2xl text-slate-500 absolute bottom-1 right-12 animate-bounce-subtle" aria-hidden="true"></i>
      </div>
    `;
    activeId = 'tier-basic';
  } else if (percent < 90) {
    icon = `
      <div class="relative w-full h-32 flex items-end justify-center overflow-hidden">
        <i class="fa-solid fa-cloud text-sky-200 absolute top-2 right-12 text-2xl animate-float" aria-hidden="true"></i>
        <i class="fa-solid fa-tree text-emerald-500 text-3xl absolute bottom-1 left-8" aria-hidden="true"></i>
        <i class="fa-solid fa-house text-6xl text-sky-400 relative z-10 drop-shadow-md" aria-hidden="true"></i>
        <i class="fa-solid fa-car-side text-2xl text-blue-300 absolute bottom-0 right-6 animate-[drive_1s_infinite]" aria-hidden="true"></i>
        <i class="fa-solid fa-people-roof text-xl text-sky-200 absolute bottom-1 left-20" aria-hidden="true"></i>
      </div>
    `;
    activeId = 'tier-standard';
  } else {
    icon = `
      <div class="relative w-full h-32 flex items-end justify-center overflow-hidden">
        <i class="fa-solid fa-sun text-yellow-300 absolute top-2 right-4 text-3xl animate-[spin-slow_10s_linear_infinite]" aria-hidden="true"></i>
        <i class="fa-solid fa-plane text-white/50 absolute top-6 left-4 text-lg animate-fly-plane" aria-hidden="true"></i>
        <i class="fa-solid fa-umbrella-beach text-amber-400 text-3xl absolute bottom-1 left-6" aria-hidden="true"></i>
        <i class="fa-solid fa-house-flag text-7xl text-yellow-400 relative z-10 drop-shadow-2xl" aria-hidden="true"></i>
        <i class="fa-solid fa-car text-3xl text-red-400 absolute bottom-0 right-4 animate-[drive_0.5s_infinite]" aria-hidden="true"></i>
      </div>
    `;
    activeId = 'tier-premium';
  }

  container.style.opacity = '0';
  container.style.transform = 'scale(0.8)';

  setTimeout(() => {
    container.innerHTML = icon;
    container.style.opacity = '1';
    container.style.transform = 'scale(1)';
  }, 200);

  const activeEl = document.getElementById(activeId);
  if (percent < 50) {
    activeEl.className =
      'p-2 bg-slate-700 text-white font-bold rounded shadow-lg border border-slate-500 scale-105';
  } else if (percent < 90) {
    activeEl.className =
      'p-2 bg-sky-600 text-white font-bold rounded shadow-lg border border-sky-400 scale-105';
  } else {
    activeEl.className =
      'p-2 bg-gradient-to-r from-yellow-500 to-amber-600 text-white font-bold rounded shadow-lg border border-yellow-300 scale-110';
  }
}

/**
 * Updates splash card with latest simulation data.
 * @param {object} state
 */
export function updateSplashData(state) {
  if (!state.results || !state.results.goal) {
    alert('Por favor, realice primero una proyección.');
    return;
  }

  const r = state.results;
  const percent = Math.min(100, (r.totalAccumulated / r.goal) * 100).toFixed(0);

  document.getElementById('splash-meta-val').innerText = formatMoney(r.goal);
  document.getElementById('splash-progress-text').innerText = percent + '%';
  document.getElementById('splash-real-bar').style.width = percent + '%';
  document.getElementById('splash-contrib-val').innerText = formatMoney(state.inputs.monthlySavings);
  document.getElementById('splash-rate-val').innerText =
    (state.annualRate * 100).toFixed(0) + '%';

  const icon = document.getElementById('splash-icon');
  icon.className = 'fa-solid fa-chart-line text-sky-400 text-xl';
}
