// Pure Node.js zero-dependency A4 PDF generator for:
// - 10 TechClick Cheatsheets -> public/cheatsheets/<slug>.pdf
// - 14 TechClick Infographics -> public/infographics/<slug>.pdf
// Every page carries official blue italic TechClick brand mark (top-right) and TechClick footer contact strip.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { CHEATSHEETS } from '../src/data/cheatsheets.mjs';
import { INFOGRAPHICS_V2 } from '../src/data/infographics-v2.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function pdfEscape(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, (ch) => {
      const map = { '—': '-', '–': '-', '’': "'", '‘': "'", '“': '"', '”': '"', '→': '->', '·': '|', '©': '(c)', '₹': 'INR ', '×': 'x', '÷': '/', '−': '-' };
      return map[ch] || ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars = 84) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + ' ' + w).length <= maxChars) cur += ' ' + w;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

function buildA4Pdf(title, subtitle, bodyLines) {
  // A4: 595 x 842 pt
  const PAGE_LINES = 44;
  const pages = [];
  for (let i = 0; i < bodyLines.length; i += PAGE_LINES) {
    pages.push(bodyLines.slice(i, i + PAGE_LINES));
  }
  if (!pages.length) pages.push([{ text: title, bold: true }]);

  const objects = [];
  const addObj = (body) => { objects.push(body); return objects.length; };
  const catalogId = addObj('');
  const pagesId = addObj('');
  const fReg = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fBold = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const fBoldItalic = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-BoldOblique >>');

  const pageIds = [];
  for (let p = 0; p < pages.length; p++) {
    const ops = [];
    // Dark top bar
    ops.push('0.031 0.055 0.141 rg 0 778 595 64 re f');
    // White logo chip top-right + official blue italic TechClick wordmark
    ops.push('1 1 1 rg 455 793 112 32 re f');
    ops.push('0.114 0.306 0.847 rg BT /F3 15 Tf 474 804 Td (TechClick) Tj ET');
    // Left header title
    ops.push('0.133 0.827 0.933 rg BT /F2 9 Tf 36 822 Td (' + pdfEscape(subtitle.toUpperCase()) + ') Tj ET');
    ops.push('1 1 1 rg BT /F2 13 Tf 36 798 Td (' + pdfEscape(title.slice(0, 62)) + ') Tj ET');

    let y = 752;
    for (const line of pages[p]) {
      if (line.heading) {
        y -= 6;
        ops.push('0.114 0.306 0.847 rg BT /F2 11 Tf 36 ' + y + ' Td (' + pdfEscape(line.text) + ') Tj ET');
        y -= 16;
      } else if (line.bold) {
        ops.push('0.06 0.09 0.16 rg BT /F2 9.5 Tf 36 ' + y + ' Td (' + pdfEscape(line.text) + ') Tj ET');
        y -= 14;
      } else {
        ops.push('0.18 0.23 0.31 rg BT /F1 9.2 Tf 40 ' + y + ' Td (' + pdfEscape(line.text) + ') Tj ET');
        y -= 13.5;
      }
    }

    // TechClick Footer on every page
    ops.push('0.88 0.91 0.95 rg 0 0 595 36 re f');
    ops.push(
      '0.20 0.25 0.33 rg BT /F1 8.5 Tf 36 15 Td (' +
        pdfEscape(`TechClick | aisec.techclick.in | WhatsApp: ${SITE.contact.whatsappDisplay} | ${SITE.contact.email} | Page ${p + 1}/${pages.length}`) +
        ') Tj ET'
    );

    const stream = ops.join('\n');
    const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fReg} 0 R /F2 ${fBold} 0 R /F3 ${fBoldItalic} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefPos = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

// 1. Build 10 Cheatsheet A4 PDFs
const csDir = path.join(ROOT, 'public', 'cheatsheets');
fs.mkdirSync(csDir, { recursive: true });
for (const cs of CHEATSHEETS) {
  const lines = [];
  for (const w of wrapText(cs.answerSummary, 88)) lines.push({ text: w });
  lines.push({ text: '' });
  for (const sec of cs.sections) {
    lines.push({ text: sec.heading, heading: true });
    for (const item of sec.items) {
      const wrapped = wrapText('- ' + item, 86);
      wrapped.forEach((w) => lines.push({ text: w }));
    }
    lines.push({ text: '' });
  }
  lines.push({ text: `Related Course: https://aisec.techclick.in/courses/${cs.courseSlug}/`, bold: true });
  lines.push({ text: `Interactive Simulator: https://aisec.techclick.in/simulators/${cs.simSlug}/`, bold: true });
  fs.writeFileSync(path.join(csDir, `${cs.slug}.pdf`), buildA4Pdf(cs.title, `TECHCLICK CHEATSHEET | ${cs.role}`, lines));
}

// 2. Build 14 Infographic A4 PDFs
const igDir = path.join(ROOT, 'public', 'infographics');
fs.mkdirSync(igDir, { recursive: true });
for (const ig of INFOGRAPHICS_V2) {
  const lines = [
    { text: 'Visual Architecture Flow', heading: true },
    ...ig.nodes.map((n) => ({ text: '  ' + n, bold: true })),
    { text: '' },
    { text: 'Key Takeaway', heading: true },
    { text: ig.footer, bold: true },
    { text: '' },
    { text: 'Plain-English Explanation', heading: true },
    ...wrapText(ig.explanation, 88).map((w) => ({ text: w })),
    { text: '' },
    { text: `Related Course: https://aisec.techclick.in/courses/${ig.courseSlug}/`, bold: true },
    { text: `Interactive Simulator: https://aisec.techclick.in/simulators/${ig.simSlug}/`, bold: true },
    { text: `Free Cheatsheet: https://aisec.techclick.in/cheatsheets/${ig.cheatsheetSlug}/`, bold: true },
  ];
  fs.writeFileSync(path.join(igDir, `${ig.slug}.pdf`), buildA4Pdf(ig.title, `TECHCLICK INFOGRAPHIC | ${ig.topic}`, lines));
}

console.log(`Generated ${CHEATSHEETS.length} cheatsheet A4 PDFs and ${INFOGRAPHICS_V2.length} infographic A4 PDFs.`);
