/**
 * Chart.js integration for growth trajectory visualization.
 */

import { CHART_COLORS } from './config.js';
import { formatMoney } from './utils.js';

/**
 * Renders or updates the comparison line chart.
 * @param {HTMLCanvasElement} canvas
 * @param {import('chart.js').Chart | null} existingChart
 * @param {number[]} labels
 * @param {number[]} dataNow
 * @param {Array<number | null>} dataDelayed
 * @param {number} goal
 * @returns {import('chart.js').Chart}
 */
export function renderComparisonChart(canvas, existingChart, labels, dataNow, dataDelayed, goal) {
  const ctx = canvas.getContext('2d');

  if (existingChart) {
    existingChart.destroy();
  }

  const goalLine = Array(labels.length).fill(goal);

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Tu Proyección',
          data: dataNow,
          borderColor: CHART_COLORS.projection,
          backgroundColor: CHART_COLORS.projectionFill,
          fill: true,
          tension: 0.4,
          borderWidth: 3,
          pointRadius: 3,
          pointHoverRadius: 6,
        },
        {
          label: 'Meta',
          data: goalLine,
          borderColor: CHART_COLORS.goal,
          borderDash: [5, 5],
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
        },
        {
          label: 'Con Retraso',
          data: dataDelayed,
          borderColor: CHART_COLORS.delay,
          borderDash: [2, 2],
          borderWidth: 2,
          pointRadius: 0,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: 'index',
        intersect: false,
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: 'rgba(15, 23, 42, 0.9)',
          titleFont: { size: 13 },
          bodyFont: { size: 13 },
          padding: 12,
          cornerRadius: 8,
          callbacks: {
            title(context) {
              return 'Año: ' + context[0].label;
            },
            label(context) {
              let label = context.dataset.label || '';
              if (label) {
                label += ': ';
              }
              if (context.parsed.y !== null) {
                label += formatMoney(context.parsed.y);
              }
              return label;
            },
          },
        },
      },
      scales: {
        y: {
          ticks: {
            callback: (v) => '$' + v / 1000000 + 'M',
            font: { size: 10 },
          },
          grid: { color: '#f1f5f9' },
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 10 } },
        },
      },
    },
  });
}
