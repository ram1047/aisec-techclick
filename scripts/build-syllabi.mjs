// Pure Node.js zero-dependency Syllabus PDF generator for AISEC-101 to AISEC-400
// Outputs valid, clean, readable PDFs into public/syllabi/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COURSES } from '../src/data/courses.mjs';
import { SITE } from '../src/data/site.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'syllabi');

function pdfEscape(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, (ch) => {
      const map = { '—': '-', '–': '-', '’': "'", '‘': "'", '“': '"', '”': '"', '→': '->', '·': '|', '©': '(c)' };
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
    if (!cur) {
      cur = w;
    } else if ((cur + ' ' + w).length <= maxChars) {
      cur += ' ' + w;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function buildPdfBuffer(lines) {
  // Split lines into pages (~48 lines per page)
  const PAGE_LINES = 48;
  const pages = [];
  for (let i = 0; i < lines.length; i += PAGE_LINES) {
    pages.push(lines.slice(i, i + PAGE_LINES));
  }

  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  // 1: Catalog, 2: Pages (placeholders)
  const catalogId = addObj('');
  const pagesId = addObj('');
  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds = [];
  for (let p = 0; p < pages.length; p++) {
    const pageLines = pages[p];
    const ops = [];
    // Dark navy top header bar on page 1
    if (p === 0) {
      ops.push('0.043 0.075 0.141 rg 0 742 612 50 re f');
      ops.push('1 1 1 rg BT /F2 13 Tf 42 764 Td (TechClick AI Security Academy | aisec.techclick.in) Tj ET');
      ops.push('0.133 0.827 0.933 rg BT /F1 9 Tf 42 750 Td (TechClick Infosec Pvt Ltd - Lucknow, India) Tj ET');
    }
    let y = p === 0 ? 718 : 756;
    for (const item of pageLines) {
      const font = item.bold ? '/F2' : '/F1';
      const size = item.size || 10;
      const color = item.color || '0.08 0.11 0.18';
      ops.push(`${color} rg BT ${font} ${size} Tf 42 ${y} Td (${pdfEscape(item.text)}) Tj ET`);
      y -= item.gap || 14;
    }
    // Footer
    ops.push(`0.4 0.45 0.55 rg BT /F1 8 Tf 42 28 Td (${pdfEscape(`${SITE.orgName} | WhatsApp: ${SITE.contact.whatsappDisplay} | ${SITE.contact.email} | ${SITE.feesLabel} | Page ${p + 1}/${pages.length}`)}) Tj ET`);

    const stream = ops.join('\n');
    const contentId = addObj(`<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}\nendstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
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
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`;
  return Buffer.from(pdf, 'utf8');
}

fs.mkdirSync(OUT_DIR, { recursive: true });

for (const course of COURSES) {
  const lines = [];
  const pushHeading = (text) => {
    lines.push({ text: '', gap: 6 });
    lines.push({ text, bold: true, size: 12, color: '0.42 0.16 0.85', gap: 16 });
  };
  const pushWrapped = (text, prefix = '', bold = false) => {
    const wrapped = wrapText(prefix + text, 86);
    wrapped.forEach((l) => lines.push({ text: l, bold, size: 10, gap: 13 }));
  };

  lines.push({ text: `${course.code}: ${course.title}`, bold: true, size: 15, color: '0.04 0.08 0.16', gap: 20 });
  lines.push({ text: `Level: ${course.level}  |  Duration: ${course.duration}  |  Modes: ${course.delivery.join(', ')}`, bold: true, size: 9.5, color: '0.03 0.45 0.56', gap: 15 });
  lines.push({ text: `${SITE.feesLabel}  |  WhatsApp: ${SITE.contact.whatsappDisplay}  |  ${SITE.contact.email}`, size: 9.5, color: '0.25 0.30 0.40', gap: 16 });

  pushHeading('Course Overview');
  pushWrapped(course.summary);
  pushWrapped(`Prerequisites: ${course.prerequisites}`);

  pushHeading('Curriculum Modules');
  for (const mod of course.modules) {
    pushWrapped(mod.title, '', true);
    for (const topic of mod.topics) {
      pushWrapped(topic, '  - ');
    }
  }

  pushHeading('Learning Outcomes');
  for (const out of course.outcomes) {
    pushWrapped(out, '  * ');
  }

  pushHeading('Tools & Frameworks');
  pushWrapped(course.tools.join(', '));

  pushHeading('Mapped NovaFin Bank Guided Labs');
  for (const lab of course.mappedLabs) {
    pushWrapped(`Lab ${String(lab.num).padStart(2, '0')}: ${lab.title}`, '  - ');
  }

  pushHeading('Aligned Certifications');
  pushWrapped(course.certsMapped.join(', '));

  const pdfBuf = buildPdfBuffer(lines);
  const outPath = path.join(OUT_DIR, `${course.code}-syllabus.pdf`);
  fs.writeFileSync(outPath, pdfBuf);
}

console.log(`Generated ${COURSES.length} syllabus PDFs in public/syllabi/`);
