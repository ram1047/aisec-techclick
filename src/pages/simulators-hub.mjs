// /simulators/ Hub + 9 Dedicated Interactive Browser Simulator Pages
// 100% browser-side scripted AI responses — zero API keys in front-end code.
import { SITE } from '../data/site.mjs';
import { SIMULATORS_HUB } from '../data/simulators-hub.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function buildSimulatorsHubPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Simulators', href: '/simulators/' },
  ];

  const roles = ['All', 'Non-Technical', 'Excel & Data', 'Network & Security', 'Infra & Cloud', 'Business Owner'];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">9 Interactive Browser Simulators · 100% Free &amp; Safe</span>
      <h1>TechClick <span class="text-gradient">AI &amp; Security Simulators</span></h1>
      <p class="lead">
        Practice real workplace AI and cybersecurity workflows directly in your browser with scripted AI responses, instant scoring, and zero API keys required. Progress and scores are saved locally in your browser.
      </p>

      <div class="filter-bar" style="margin-top:24px;" role="region" aria-label="Filter simulators by role">
        ${roles
          .map(
            (r, i) =>
              `<button class="filter-btn" type="button" data-course-filter="${r === 'All' ? 'all' : r.toLowerCase()}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(r)}</button>`
          )
          .join('')}
        <input class="search-input" type="search" data-course-search placeholder="Search Prompt, Excel, SOC, Firewall, Injection, Agent, ROI, Quiz..." aria-label="Search simulators" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">${SIMULATORS_HUB.length} of ${SIMULATORS_HUB.length} simulators shown</p>

      <div class="grid grid-3">
        ${SIMULATORS_HUB.map(
          (s, idx) => `
        <article class="card" data-course-card data-level="${esc(s.role.toLowerCase())}" data-search="${esc(`${s.title} ${s.role} ${s.goal}`.toLowerCase())}">
          <div class="card-meta">
            <span class="badge mono">SIM-0${idx + 1}</span>
            <span class="badge">${esc(s.role)}</span>
          </div>
          <h3><a href="/simulators/${s.slug}/" style="color:var(--text);">${esc(s.title)}</a></h3>
          <p style="font-size:0.88rem;">${esc(s.goal)}</p>
          <div class="card-footer">
            <span style="font-size:0.78rem;color:var(--text-muted);">Course: <a href="/courses/${s.courseSlug}/">${esc(s.courseTitle)}</a></span>
            <a class="btn btn-primary btn-sm" href="/simulators/${s.slug}/">Launch Simulator →</a>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Want Guided Training?',
    title: 'Pair These 9 Simulators With Live + Recorded TechClick Courses',
    description: 'Every simulator maps directly to one of our 5 AI for Work courses and 11 AI Security courses — with instructor feedback and capstone review.',
    secondaryLabel: 'Browse All Courses',
    secondaryHref: '/courses/',
  })}
  `;

  return renderDocument({
    title: '9 Interactive AI & Security Simulators | TechClick',
    description: 'Run 9 free browser-based AI simulators by TechClick: Prompt Scorer, Excel Formula Lab, AI SOC Triage, Firewall Checker, Prompt Injection, Agent Builder & ROI.',
    canonicalPath: '/simulators/',
    currentPath: '/simulators/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'TechClick AI & Security Interactive Simulators',
        itemListElement: SIMULATORS_HUB.map((s, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: s.title,
          url: `${SITE.baseUrl}/simulators/${s.slug}/`,
        })),
      },
    ],
  });
}

export function buildSimulatorDetailPage(sim) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Simulators', href: '/simulators/' },
    { label: sim.title, href: `/simulators/${sim.slug}/` },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div class="btn-row" style="gap:8px;margin-bottom:12px;">
        <span class="badge mono">BROWSER SIMULATOR</span>
        <span class="badge">${esc(sim.role)}</span>
        <span class="tag">100% Client-Side · Zero API Keys</span>
      </div>
      <h1>${esc(sim.title)}</h1>
      <p class="lead">${esc(sim.answerSummary)}</p>

      <!-- Goal & Instructions -->
      <div class="grid grid-2" style="margin-top:24px;margin-bottom:28px;">
        <div class="card">
          <h2 style="font-size:1.1rem;">🎯 Goal</h2>
          <p style="margin:0;font-size:0.92rem;">${esc(sim.goal)}</p>
        </div>
        <div class="card">
          <h2 style="font-size:1.1rem;">📋 How to Use</h2>
          <ol style="margin:0;padding-left:20px;font-size:0.88rem;color:var(--text-subtle);line-height:1.7;">
            ${sim.instructions.map((ins) => `<li>${esc(ins)}</li>`).join('')}
          </ol>
        </div>
      </div>

      <!-- Interactive Simulator Mount -->
      <section class="sim-shell" id="sim-app" data-sim-id="${esc(sim.id)}">
        <div class="sim-shell-head">
          <div>
            <h2 style="font-size:1.2rem;margin:0;">Interactive Sandbox — ${esc(sim.title)}</h2>
            <p style="margin:2px 0 0;font-size:0.82rem;color:var(--text-muted);">Safe scripted engine · progress saved locally in browser</p>
          </div>
          <span class="badge badge-beginner" data-sim-saved-score>Ready</span>
        </div>
        <div class="sim-shell-body" data-sim-root>
          <p style="color:var(--text-muted);">Loading interactive simulator…</p>
        </div>
      </section>

      <!-- What You Learned + Linked Course & Cheatsheet -->
      <div class="grid grid-2" style="margin-top:32px;">
        <div class="card">
          <span class="eyebrow">Key Takeaways</span>
          <h2 style="font-size:1.2rem;">What You Learned</h2>
          <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.8;font-size:0.92rem;">
            ${sim.whatYouLearned.map((w) => `<li>${esc(w)}</li>`).join('')}
          </ul>
        </div>
        <div class="card">
          <span class="eyebrow">Continue Learning</span>
          <h2 style="font-size:1.2rem;">Related Course &amp; Cheatsheet</h2>
          <p style="font-size:0.9rem;">Master this skill end to end with live instructor guidance, labs, and capstone review:</p>
          <div class="btn-row" style="margin-top:6px;">
            <a class="btn btn-primary btn-sm" href="/courses/${sim.courseSlug}/">Course: ${esc(sim.courseTitle)} →</a>
            <a class="btn btn-secondary btn-sm" href="/cheatsheets/${sim.cheatsheetSlug}/">Cheatsheet: ${esc(sim.cheatsheetTitle)}</a>
          </div>
          <div style="margin-top:14px;">
            <a href="/simulators/" style="font-size:0.86rem;">← Back to All 9 Simulators</a>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;

  return renderDocument({
    title: sim.seoTitle,
    description: sim.seoDescription,
    canonicalPath: `/simulators/${sim.slug}/`,
    currentPath: '/simulators/',
    bodyHtml,
    extraScripts: ['/assets/simulators-v2.js?v=20261215d'],
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: sim.title,
        url: `${SITE.baseUrl}/simulators/${sim.slug}/`,
        description: sim.answerSummary,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        publisher: { '@type': 'Organization', name: 'TechClick', url: SITE.contact.website },
      },
    ],
  });
}
