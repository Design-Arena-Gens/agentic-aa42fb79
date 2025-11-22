// pdf.js - Gera um PDF completo em PT-BR usando jsPDF
// O conte?do foi otimizado para guia 0?1 de canal an?nimo e 100% autom?tico

import { createGuidePdf } from './pdfContent.js';

function wireUi() {
  const downloadBtn = document.getElementById('downloadBtn');
  const viewBtn = document.getElementById('viewBtn');
  if (!downloadBtn || !viewBtn) return;

  downloadBtn.addEventListener('click', async () => {
    const blob = await createGuidePdf();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Guia-Canal-Automatico-Shorts-TikTok.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  viewBtn.addEventListener('click', async () => {
    const blob = await createGuidePdf();
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    // n?o revoga imediatamente para permitir leitura na nova aba
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  });
}

document.addEventListener('DOMContentLoaded', wireUi);

