// pdfContent.js - Conte?do e render do PDF
// Usa jsPDF (via UMD) exposto como window.jspdf.jsPDF
const { jsPDF } = window.jspdf || {};

function addTitle(doc, text) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(text, 20, 24);
  doc.setDrawColor(34, 197, 94);
  doc.setLineWidth(0.8);
  doc.line(20, 28, 190, 28);
}

function addSubtitle(doc, text, y) {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(text, 20, y);
}

function addParagraph(doc, text, y, maxWidth = 170, lineHeight = 6) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  const lines = doc.splitTextToSize(text, maxWidth);
  lines.forEach((line, i) => {
    doc.text(line, 20, y + i * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function addList(doc, items, y, bullet = '?', maxWidth = 168, lineHeight = 6) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.2);
  let cursor = y;
  for (const item of items) {
    const lines = doc.splitTextToSize(item, maxWidth);
    doc.text(`${bullet} ${lines[0]}`, 20, cursor);
    for (let i = 1; i < lines.length; i++) {
      doc.text(`  ${lines[i]}`, 20, cursor + i * lineHeight);
    }
    cursor += lines.length * lineHeight + 1.5;
    if (cursor > 278) {
      doc.addPage();
      cursor = 20;
    }
  }
  return cursor;
}

function addDivider(doc, y) {
  doc.setDrawColor(31, 41, 55);
  doc.setLineWidth(0.3);
  doc.line(20, y, 190, y);
}

function addFooter(doc) {
  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(168, 179, 193);
    doc.text(
      `Guia Canal 100% Autom?tico (YouTube/TikTok) ? ${i}/${pageCount}`,
      20,
      290
    );
  }
}

export async function createGuidePdf() {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });

  // CAPA
  addTitle(doc, 'Guia Pr?tico: Canal 100% Autom?tico (Shorts/TikTok)');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12.5);
  doc.setTextColor(0, 0, 0);
  let y = 40;
  y = addParagraph(
    doc,
    'Este guia ensina, do zero, como criar um canal 100% autom?tico e an?nimo voltado para v?deos curtos (YouTube Shorts, TikTok e Reels). Voc? ter? um fluxo completo e replic?vel: idea??o ? roteiro ? voz ? edi??o ? postagem ? an?lise.',
    y
  );
  y += 6;
  y = addList(
    doc,
    [
      'An?nimo: voc? n?o aparece nem usa sua voz.',
      'Automa??o ponta a ponta: minimize trabalho manual.',
      'Foco em escala e consist?ncia: publica??o di?ria.',
      'Conformidade: respeite pol?ticas de plataforma e direitos autorais.'
    ],
    y
  );
  y += 4;
  addDivider(doc, y);
  y += 8;
  addSubtitle(doc, 'Resumo do Fluxo', y);
  y += 8;
  y = addList(
    doc,
    [
      'Pesquisa de nicho ? valida??o r?pida.',
      'Gera??o de ideias ? roteiros curtos.',
      'Voz sint?tica natural (TTS).',
      'Edi??o autom?tica com templates.',
      'Postagem programada e SEO.',
      'Medi??o, A/B e itera??o.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '1) Nicho e Diferencia??o', y);
  y += 8;
  y = addParagraph(
    doc,
    'Escolha um nicho que permita alto volume de conte?do, baixa depend?ncia de imagem pessoal e amplo interesse. Objetivo: identificar formatos com alta reten??o em 15?45s.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Exemplos: curiosidades, fatos hist?ricos, tecnologia, finan?as b?sicas, listas, dicas r?pidas.',
      'Valida??o: procure 10 contas com 100k+ seguidores produzindo tema parecido.',
      'Analise 20?30 v?deos com alta reten??o (salves, cortes, legendas din?micas).'
    ],
    y
  );
  y += 2;
  addSubtitle(doc, 'Checklist de Valida??o', y);
  y += 8;
  y = addList(
    doc,
    [
      'Existe demanda consistente (views est?veis ou crescimento)?',
      'H? ?ngulos n?o explorados (idioma, regi?o, subtemas)?',
      'Conte?do pode ser produzido sem rosto/voz pr?pria?',
      'T?picos t?m fontes confi?veis para evitar desinforma??o?'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '2) Idea??o e Roteiros (100% Autom?tico)', y);
  y += 8;
  y = addParagraph(
    doc,
    'Objetivo: transformar ideias em roteiros curtos e impactantes. Use modelos para padronizar ganchos, estrutura e CTA (call to action).',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Ferramentas: modelos com IA (ChatGPT, Claude), planilhas, Notion.',
      'Formato de roteiro: Gancho (0?3s) ? Contexto (3?10s) ? Valor (10?35s) ? CTA (35?45s).',
      'Pol?ticas: evite sensacionalismo indevido e conte?do enganoso.'
    ],
    y
  );
  y += 4;
  addSubtitle(doc, 'Template de Prompt (ideia ? roteiro curto)', y);
  y += 8;
  y = addParagraph(
    doc,
    '?Gere 10 ideias de v?deos curtos no nicho [NICH0], cada uma com: t?tulo chamativo (?60 caracteres), gancho de 2 linhas, bullets de valor (3?5), CTA discreto. Mantenha linguagem simples, factual e sem claims m?dicos/financeiros sem fonte.?',
    y
  );
  y += 6;
  addSubtitle(doc, 'Template de Roteiro', y);
  y += 8;
  y = addParagraph(
    doc,
    'GANCHO: [1?2 frases diretas]. CONTEXTO: [o porqu?]. VALOR: [3 bullets curtos]. CTA: [inscreva-se/siga para mais].',
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '3) Voz Sint?tica (TTS) Natural', y);
  y += 8;
  y = addParagraph(
    doc,
    'Use TTS de alta qualidade para manter anonimato. Ajuste velocidade, pausas e ?nfases.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Ferramentas: ElevenLabs, Azure TTS, Google Cloud TTS.',
      'Par?metros: 0.95?1.05x velocidade, pausas curtas ap?s cada frase.',
      'Roteiro ? TTS ? exportar WAV/MP3 com 44.1kHz.'
    ],
    y
  );
  y += 4;
  addSubtitle(doc, 'Boas pr?ticas', y);
  y += 8;
  y = addList(
    doc,
    [
      'Prefira vozes com dic??o clara para telas pequenas.',
      'Evite claims question?veis; cite fontes quando necess?rio.',
      'Ajuste tom e ritmo ao tema (curiosidades vs. finan?as).'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '4) Edi??o Autom?tica e Templates', y);
  y += 8;
  y = addParagraph(
    doc,
    'Padronize a est?tica: formato 9:16, textos grandes, legendas din?micas, cortes no beat. Reduza edi??o manual usando templates.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Ferramentas sem c?digo: CapCut, Descript, VEED, Canva (templates 9:16).',
      'Automa??o: CapCut Desktop + templates; Descript Overdub + audiogram.',
      'Pr?: Automa??o com FFmpeg/Cli para batches (intermedi?rio).'
    ],
    y
  );
  y += 4;
  addSubtitle(doc, 'Checklist Visual (Shorts)', y);
  y += 8;
  y = addList(
    doc,
    [
      'Resolu??o: 1080?1920 (9:16).',
      'Texto com alto contraste e legibilidade em 3?5m de dist?ncia.',
      'Legendas autom?ticas com ?nfase nas palavras-chave.',
      'B-rolls isentos de copyright (bancos livres ou pr?prios).',
      'M?sica de biblioteca livre ou plataforma nativa.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '5) Postagem, T?tulos, Hashtags e SEO', y);
  y += 8;
  y = addParagraph(
    doc,
    'Agende publica??es e otimize metadados para CTR e descoberta. Use 1?2 hashtags principais e 2?3 de apoio.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'YouTube Shorts: t?tulo ? 60 caracteres; descri??o com 2?3 linhas de contexto.',
      'TikTok: 2?3 frases claras + 3?5 hashtags relevantes.',
      'Thumbnail (Shorts): frame com texto forte (2?5 palavras).'
    ],
    y
  );
  y += 4;
  addSubtitle(doc, 'Calend?rio Editorial', y);
  y += 8;
  y = addList(
    doc,
    [
      'Meta m?nima: 1 v?deo por dia (30/m?s).',
      'Blocos de produ??o: roteiros 2? por semana; render em lote.',
      'Agendamento com 3?7 dias de anteced?ncia.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '6) Automa??o do Fluxo (Sem aparecer)', y);
  y += 8;
  y = addParagraph(
    doc,
    'Crie um pipeline do in?cio ao fim. Quanto menos cliques, melhor. Foque em repetibilidade e logs simples.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Ideias/roteiros: planilha ou Notion com status (Ideia, Roteiro, TTS, Edi??o, Postado).',
      'Gera??o TTS em lote: exporte m?ltiplos arquivos por roteiro.',
      'Edi??o com template ?nico e campos vari?veis (t?tulo, cor, fonte).',
      'Upload/Agendamento: via apps oficiais; evite APIs n?o suportadas.',
      'Checklist final autom?tico: dura??o, ?udio, legendas, cortes, CTA.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '7) M?tricas, A/B e Itera??o', y);
  y += 8;
  y = addParagraph(
    doc,
    'Mensure para escalar. Teste 1 vari?vel por vez (gancho, ritmo, visual). Itere semanalmente.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Principais: Reten??o m?dia, Visualiza??es por impress?o (CTR), Coment?rios/Compartilhamentos.',
      'A/B: troque apenas gancho ou thumbnail; publique em hor?rios similares.',
      'Meta: alcan?ar consist?ncia de 5?10k views/v?deo e crescer.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '8) Compliance e Direitos Autorais', y);
  y += 8;
  y = addParagraph(
    doc,
    'Siga as pol?ticas do YouTube/TikTok. Evite conte?do enganoso ou a reutiliza??o n?o autorizada de materiais protegidos. Prefira bancos de m?dia livres (Pexels, Pixabay, Unsplash) e m?sicas/licen?as adequadas.',
    y
  );
  y += 4;
  y = addList(
    doc,
    [
      'Verifique guidelines atualizadas das plataformas.',
      'Use fontes confi?veis; evite alega??es sem respaldo.',
      'Mantenha registros de origem de m?dia e licen?as.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '9) Checklist de Execu??o (imprima esta p?gina)', y);
  y += 8;
  y = addList(
    doc,
    [
      'Nicho validado e 50+ ideias na fila.',
      'Template de roteiro pronto e testado.',
      'Voz TTS definida e par?metros salvos.',
      'Template de edi??o 9:16 configurado.',
      'Calend?rio de 30 dias planejado.',
      'Rotina de postagem di?ria automatizada.',
      'Planilha/Notion com status e m?tricas.',
      'Pol?ticas e direitos autorais revisados.'
    ],
    y
  );

  doc.addPage();
  y = 20;
  addSubtitle(doc, '10) Stack Recomendada (r?pida e barata)', y);
  y += 8;
  y = addList(
    doc,
    [
      'Idea??o/Roteiro: ChatGPT/Claude + Notion/Sheets.',
      'TTS: ElevenLabs/Azure TTS.',
      'Edi??o: CapCut/VEED/Descript + templates.',
      'Assets: Pexels/Pixabay/Unsplash + bibliotecas de ?udio livres.',
      'Gest?o: Notion/Sheet + rotinas semanais de batch.'
    ],
    y
  );
  y += 6;
  addSubtitle(doc, 'Roadmap 0 ? 30 dias', y);
  y += 8;
  y = addList(
    doc,
    [
      'Dia 1?3: validar nicho e montar 50 ideias.',
      'Dia 4?7: criar templates (roteiro, edi??o).',
      'Dia 8?14: publicar 7?10 v?deos e ajustar voz/edi??o.',
      'Dia 15?21: padronizar automa??es e calend?rio.',
      'Dia 22?30: revisar m?tricas, A/B e duplicar formatos vencedores.'
    ],
    y
  );

  addFooter(doc);
  return doc.output('blob');
}

