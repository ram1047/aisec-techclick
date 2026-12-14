// /cheatsheets/ Hub + 10 Indexable HTML Cheatsheet Pages with Light-Gated A4 PDF Download
import { SITE } from '../data/site.mjs';
import { CHEATSHEETS } from '../data/cheatsheets.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function buildCheatsheetsHubPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Cheatsheets', href: '/cheatsheets/' },
  ];
  const roles = ['All', 'Non-Technical', 'Excel & Data', 'Network & Security', 'Infra & Cloud', 'Business Owner'];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">10 Free Desk Guides · HTML + Printable A4 PDF</span>
      <h1>TechClick <span class="text-gradient">AI &amp; Security Cheatsheets</span></h1>
      <p class="lead">
        Practical, copy-ready prompt sheets and checklists for daily office work, Excel, network/SOC operations, Terraform/Ansible, OWASP LLM Top 10, AI agents, and 90-day business AI adoption. Read online or download the printable TechClick A4 PDF.
      </p>

      <div class="filter-bar" style="margin-top:22px;" role="region" aria-label="Filter cheatsheets by role">
        ${roles
          .map(
            (r, i) =>
              `<button class="filter-btn" type="button" data-course-filter="${r === 'All' ? 'all' : r.toLowerCase()}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(r)}</button>`
          )
          .join('')}
        <input class="search-input" type="search" data-course-search placeholder="Search prompts, Excel, SOC, Firewall, Terraform, OWASP, DPDP..." aria-label="Search cheatsheets" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">${CHEATSHEETS.length} of ${CHEATSHEETS.length} cheatsheets shown</p>

      <div class="grid grid-3">
        ${CHEATSHEETS.map(
          (c, i) => `
        <article class="card" data-course-card data-level="${esc(c.role.toLowerCase())}" data-search="${esc(`${c.title} ${c.role} ${c.answerSummary}`.toLowerCase())}">
          <div class="card-meta">
            <span class="badge mono">CS-${String(i + 1).padStart(2, '0')}</span>
            <span class="badge">${esc(c.role)}</span>
          </div>
          <h3><a href="/cheatsheets/${c.slug}/" style="color:var(--text);">${esc(c.title)}</a></h3>
          <p style="font-size:0.86rem;">${esc(c.seoDescription)}</p>
          <div class="card-footer">
            <div class="btn-row" style="gap:8px;">
              <a class="btn btn-primary btn-sm" href="/cheatsheets/${c.slug}/">Read &amp; Download A4 PDF →</a>
            </div>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Practice What You Read',
    title: 'Test These Prompts & Checklists in Our 9 Browser Simulators',
    description: 'Every cheatsheet pairs directly with a free TechClick browser simulator and hands-on course.',
    secondaryLabel: 'Launch 9 Simulators',
    secondaryHref: '/simulators/',
  })}
  `;

  return renderDocument({
    title: '10 Free AI & Security Cheatsheets (PDF) | TechClick',
    description: 'Download 10 free TechClick AI & cybersecurity A4 PDF cheatsheets: Office Prompts, Excel AI, Network/SOC Prompts, Firewall Audit, Terraform, OWASP LLM & 90-Day Plan.',
    canonicalPath: '/cheatsheets/',
    currentPath: '/cheatsheets/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'TechClick AI & Security Cheatsheets',
        itemListElement: CHEATSHEETS.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: c.title,
          url: `${SITE.baseUrl}/cheatsheets/${c.slug}/`,
        })),
      },
    ],
  });
}

export function buildCheatsheetDetailPage(cs) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Cheatsheets', href: '/cheatsheets/' },
    { label: cs.title, href: `/cheatsheets/${cs.slug}/` },
  ];
  const pdfUrl = `/cheatsheets/${cs.slug}.pdf`;

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px;">
        <div class="btn-row" style="gap:8px;">
          <span class="badge mono">A4 PDF + ONLINE GUIDE</span>
          <span class="badge">${esc(cs.role)}</span>
        </div>
        <span class="logo-chip" style="padding:4px 10px;"><img src="${SITE.logoPath}" alt="TechClick logo" width="96" height="24" loading="lazy" style="height:24px;width:auto;" /></span>
      </div>
      <h1>${esc(cs.title)}</h1>
      <p class="lead">${esc(cs.answerSummary)}</p>

      <div class="grid grid-2" style="margin-top:26px;align-items:start;">
        <!-- Indexable Full HTML Reference -->
        <div style="display:flex;flex-direction:column;gap:18px;">
          ${cs.sections
            .map(
              (sec) => `
          <article class="card">
            <h2 style="font-size:1.22rem;">${esc(sec.heading)}</h2>
            <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.8;font-size:0.92rem;">
              ${sec.items.map((item) => `<li>${esc(item)}</li>`).join('')}
            </ul>
          </article>`
            )
            .join('')}
        </div>

        <!-- Light-Gated A4 PDF Download + Linked Course & Simulator -->
        <aside style="display:flex;flex-direction:column;gap:18px;">
          <div class="card" style="border-color:rgba(129,140,248,0.45);" data-cs-gate data-pdf-url="${esc(pdfUrl)}" data-cs-slug="${esc(cs.slug)}">
            <span class="eyebrow">Free 1–2 Page A4 PDF</span>
            <h2 style="font-size:1.25rem;">Download Printable TechClick PDF</h2>
            <p style="font-size:0.86rem;color:var(--text-muted);">Enter your name and email (WhatsApp optional) to unlock the printable A4 PDF with official TechClick branding and desk reference formatting.</p>
            <form data-cs-form class="form-grid" novalidate>
              <div class="field">
                <label for="cs-name">Full Name *</label>
                <input id="cs-name" name="name" type="text" required placeholder="Your name" />
              </div>
              <div class="field">
                <label for="cs-email">Work or Personal Email *</label>
                <input id="cs-email" name="email" type="email" required placeholder="you@company.com" />
              </div>
              <div class="field">
                <label for="cs-wa">WhatsApp Number (Optional)</label>
                <input id="cs-wa" name="whatsapp" type="tel" placeholder="+91-XXXXXXXXXX (optional)" />
              </div>
              <button class="btn btn-primary" type="submit">Unlock &amp; Download A4 PDF →</button>
              <p data-cs-status style="margin:0;font-size:0.82rem;color:var(--cyan-light);min-height:1.2em;"></p>
            </form>
            <div data-cs-unlocked style="display:none;margin-top:8px;">
              <a class="btn btn-whatsapp" style="width:100%;" href="${esc(pdfUrl)}" download>⬇ Download ${esc(cs.slug)}.pdf (A4 PDF)</a>
            </div>
          </div>

          <div class="card">
            <span class="eyebrow">Go Deeper</span>
            <h3 style="margin-bottom:8px;">Related Course &amp; Simulator</h3>
            <div class="btn-row" style="gap:8px;">
              <a class="btn btn-primary btn-sm" href="/courses/${cs.courseSlug}/">Course: ${esc(cs.courseTitle)} →</a>
              <a class="btn btn-secondary btn-sm" href="/simulators/${cs.simSlug}/">Try Simulator →</a>
            </div>
            <div style="margin-top:12px;">
              <a href="/cheatsheets/" style="font-size:0.85rem;">← Browse All 10 Cheatsheets</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
  `;

  return renderDocument({
    title: cs.seoTitle,
    description: cs.seoDescription,
    canonicalPath: `/cheatsheets/${cs.slug}/`,
    currentPath: '/cheatsheets/',
    bodyHtml,
    extraScripts: ['/assets/cheatsheet-gate.js?v=20261215'],
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'DigitalDocument',
        name: cs.title,
        description: cs.answerSummary,
        url: `${SITE.baseUrl}/cheatsheets/${cs.slug}/`,
        encodingFormat: 'application/pdf',
        publisher: { '@type': 'Organization', name: 'TechClick', url: SITE.contact.website },
      },
    ],
  });
}
