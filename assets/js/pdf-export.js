/**
 * PDF report export via html2pdf.js.
 */

import { formatTimestamp } from './utils.js';

/**
 * Exports the report container as a PDF file.
 * @param {string} userName
 */
export function exportPDF(userName) {
  const element = document.getElementById('report-container');
  const timeEl = document.getElementById('export-timestamp');
  const btn = document.getElementById('btn-export-pdf');

  timeEl.innerText = 'Generado: ' + formatTimestamp();
  timeEl.classList.remove('pdf-only');

  const opt = {
    margin: 0.2,
    filename: `Reporte_LIVVO_${userName}.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollY: 0 },
    jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  };

  const oldText = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Procesando...';
  btn.disabled = true;

  html2pdf()
    .set(opt)
    .from(element)
    .save()
    .then(() => {
      btn.innerHTML = oldText;
      btn.disabled = false;
      timeEl.classList.add('pdf-only');
    });
}
