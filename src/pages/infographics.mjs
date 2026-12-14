// Infographics Gallery (/infographics/) + 14 Dedicated Infographic Pages (/infographics/<slug>/)
// Official blue italic TechClick wordmark top-right + TechClick footer strip + PNG & PDF download + ImageObject JSON-LD
import { SITE } from '../data/site.mjs';
import { INFOGRAPHICS_V2 } from '../data/infographics-v2.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function renderInfographicSvg(item) {
  const colors = ['#6366F1', '#8B5CF6', '#0891B2', '#06B6D4'];
  const boxes = item.nodes
    .map((label, i) => {
      const y = 104 + i * 68;
      return `
      <rect x="28" y="${y}" width="544" height="52" rx="10" fill="#0F172E" stroke="${colors[i]}" stroke-width="1.6"/>
      <circle cx="52" cy="${y + 26}" r="11" fill="${colors[i]}"/>
      <text x="52" y="${y + 30}" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="700">${i + 1}</text>
      <text x="76" y="${y + 31}" fill="#F8FAFC" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="600">${esc(label)}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 436" width="600" height="436" role="img" aria-label="${esc(item.title)}" data-infographic-svg="${item.id}" style="width:100%;height:auto;border-radius:14px;border:1px solid var(--border);">
  <defs>
    <linearGradient id="grad-${item.id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#6366F1"/>
      <stop offset="50%" stop-color="#8B5CF6"/>
      <stop offset="100%" stop-color="#06B6D4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="436" rx="16" fill="#050816"/>
  <rect x="0" y="0" width="600" height="6" fill="url(#grad-${item.id})"/>
  <!-- Top-right Official Blue Italic TechClick Wordmark Chip -->
  <rect x="444" y="16" width="132" height="32" rx="8" fill="#FFFFFF"/>
  <text x="510" y="37" text-anchor="middle" fill="#1D4ED8" font-family="Inter,Arial,sans-serif" font-size="14.5" font-weight="800" font-style="italic">TechClick</text>
  <!-- Topic & Title -->
  <text x="28" y="36" fill="#22D3EE" font-family="JetBrains Mono,monospace" font-size="11" font-weight="600">${esc(item.topic.toUpperCase())} · TECHCLICK AI GUIDE</text>
  <text x="28" y="72" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="15.5" font-weight="700">${esc(item.title.length > 52 ? item.title.slice(0, 50) + '…' : item.title)}</text>
  <line x1="28" y1="86" x2="572" y2="86" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>
  ${boxes}
  <!-- Footer Contact Strip -->
  <rect x="0" y="384" width="600" height="52" fill="#040712"/>
  <text x="28" y="404" fill="#A5B4FC" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="600">${esc(item.footer)}</text>
  <text x="28" y="422" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="10">TechClick · aisec.techclick.in · WhatsApp: ${esc(SITE.contact.whatsappDisplay)} · ${esc(SITE.contact.email)}</text>
</svg>`;
}

export function buildInfographicsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Infographics', href: '/infographics/' },
  ];
  const topics = [...new Set(INFOGRAPHICS_V2.map((i) => i.topic))];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">14 Visual Guides · PNG + PDF Downloads</span>
      <h1>TechClick <span class="text-gradient">AI &amp; Security Infographics</span></h1>
      <p class="lead">
        Clean, engineer-verified visual guides covering LLMs, prompting, Excel AI, NOC/SOC workflows, OWASP LLM Top 10, RAG, MCP agents, and business AI migration. Every infographic has its own page with PNG &amp; PDF downloads.
      </p>

      <div class="filter-bar" style="margin-top:22px;" role="region" aria-label="Filter infographics by topic">
        <button class="filter-btn" type="button" data-course-filter="all" aria-pressed="true">All (${INFOGRAPHICS_V2.length})</button>
        ${topics.map((t) => `<button class="filter-btn" type="button" data-course-filter="${esc(t.toLowerCase())}" aria-pressed="false">${esc(t)}</button>`).join('')}
        <input class="search-input" type="search" data-course-search placeholder="Search LLM, Prompt, Excel, SOC, NOC, OWASP, RAG, MCP, ROI..." aria-label="Search infographics" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">${INFOGRAPHICS_V2.length} of ${INFOGRAPHICS_V2.length} infographics shown</p>

      <div class="grid grid-2">
        ${INFOGRAPHICS_V2.map(
          (item) => `
        <article class="card" data-course-card data-level="${esc(item.topic.toLowerCase())}" data-search="${esc(`${item.title} ${item.topic} ${item.footer}`.toLowerCase())}">
          <div class="card-meta">
            <span class="badge">${esc(item.topic)}</span>
            <a class="badge mono" href="/infographics/${item.slug}/">Full Page →</a>
          </div>
          <h3><a href="/infographics/${item.slug}/" style="color:var(--text);">${esc(item.title)}</a></h3>
          <a href="/infographics/${item.slug}/" aria-label="View ${esc(item.title)}">${renderInfographicSvg(item)}</a>
          <div class="card-footer">
            <div class="btn-row" style="gap:8px;">
              <button class="btn btn-primary btn-sm" type="button" data-download-png="${item.id}" data-filename="${item.slug}.png">Download PNG</button>
              <a class="btn btn-secondary btn-sm" href="/infographics/${item.slug}.pdf" download>Download PDF</a>
              <a class="btn btn-secondary btn-sm" href="/infographics/${item.slug}/">Read Explanation →</a>
            </div>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Want Printable Cheatsheets Too?',
    title: 'Download 10 Free TechClick A4 PDF Cheatsheets',
    description: 'Pair these visual flows with copy-ready prompt sheets and checklists for office work, Excel, NOC/SOC, infra, and business owners.',
    secondaryLabel: 'Browse 10 Cheatsheets',
    secondaryHref: '/cheatsheets/',
  })}
  `;

  return renderDocument({
    title: '14 AI & Security Infographics (PNG + PDF) | TechClick',
    description: 'Browse 14 visual AI & cybersecurity infographics by TechClick: LLM flow, Prompt Formula, Excel AI, SOC/NOC, OWASP LLM, RAG, MCP & Business AI ROI.',
    canonicalPath: '/infographics/',
    currentPath: '/infographics/',
    bodyHtml,
    extraScripts: ['/assets/infographics.js'],
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'TechClick AI & Security Infographics',
        itemListElement: INFOGRAPHICS_V2.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.title,
          url: `${SITE.baseUrl}/infographics/${item.slug}/`,
        })),
      },
    ],
  });
}

export function buildInfographicDetailPage(item) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Infographics', href: '/infographics/' },
    { label: item.title, href: `/infographics/${item.slug}/` },
  ];
  const pageUrl = `${SITE.baseUrl}/infographics/${item.slug}/`;
  const shareText = `${item.title} — Free AI visual guide by TechClick: ${pageUrl}`;

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div class="btn-row" style="gap:8px;margin-bottom:12px;">
        <span class="badge">${esc(item.topic)}</span>
        <span class="tag">PNG + A4 PDF Download</span>
      </div>
      <h1>${esc(item.title)}</h1>
      <p class="lead">${esc(item.seoDescription)}</p>

      <div class="grid grid-2" style="margin-top:26px;align-items:start;">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span class="badge mono">${esc(item.topic.toUpperCase())}</span>
            <span class="logo-chip" style="padding:3px 8px;"><img src="${SITE.logoPath}" alt="TechClick logo" width="84" height="22" loading="lazy" style="height:22px;width:auto;" /></span>
          </div>
          ${renderInfographicSvg(item)}
          <div class="btn-row" style="margin-top:14px;">
            <button class="btn btn-primary btn-sm" type="button" data-download-png="${item.id}" data-filename="${item.slug}.png">Download PNG</button>
            <a class="btn btn-secondary btn-sm" href="/infographics/${item.slug}.pdf" download>Download PDF</a>
            <a class="btn btn-whatsapp btn-sm" href="https://wa.me/?text=${encodeURIComponent(shareText)}" target="_blank" rel="noopener noreferrer">Share WhatsApp</a>
            <a class="btn btn-secondary btn-sm" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}" target="_blank" rel="noopener noreferrer">Share LinkedIn</a>
          </div>
        </div>

        <div class="card">
          <span class="eyebrow">Plain-English Explanation</span>
          <h2 style="font-size:1.3rem;">How to Use This Visual at Work</h2>
          <p style="font-size:0.95rem;line-height:1.78;">${esc(item.explanation)}</p>
          <div style="margin-top:12px;padding-top:14px;border-top:1px solid var(--border);">
            <h3 style="font-size:1rem;margin-bottom:10px;">Related Course, Simulator &amp; Cheatsheet</h3>
            <div class="btn-row" style="gap:8px;">
              <a class="btn btn-primary btn-sm" href="/courses/${item.courseSlug}/">Course: ${esc(item.courseTitle)} →</a>
              <a class="btn btn-secondary btn-sm" href="/simulators/${item.simSlug}/">Try Simulator →</a>
              <a class="btn btn-secondary btn-sm" href="/cheatsheets/${item.cheatsheetSlug}/">Free Cheatsheet →</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return renderDocument({
    title: item.seoTitle,
    description: item.seoDescription,
    canonicalPath: `/infographics/${item.slug}/`,
    currentPath: '/infographics/',
    bodyHtml,
    extraScripts: ['/assets/infographics.js'],
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ImageObject',
        name: item.title,
        description: item.explanation,
        contentUrl: `${SITE.baseUrl}/infographics/${item.slug}.pdf`,
        url: pageUrl,
        creator: { '@type': 'Organization', name: 'TechClick', url: SITE.contact.website },
        copyrightHolder: { '@type': 'Organization', name: 'TechClick' },
      },
    ],
  });
}
