// Top 50 AI Security Interview Q&A Page with Category Filter, Search & FAQPage Schema
import { QA50 } from '../data/qa50.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function buildQaPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Top 50 Q&A', href: '/interview-qa/' },
  ];
  const categories = [...new Set(QA50.map((q) => q.cat))];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Interview Preparation · 50 Plain-English Answers</span>
      <h1>Top 50 AI Security <span class="text-gradient">Interview Questions &amp; Answers</span></h1>
      <p class="lead">
        Grouped across 8 high-frequency interview domains — Fundamentals, LLM Attacks, Agentic &amp; MCP, RAG &amp; Vector DBs, Red Teaming &amp; Supply Chain, AI SOC &amp; Cloud, Governance &amp; GRC, and Real-World Scenarios. Filter by category, experience level, or keyword.
      </p>

      <div class="filter-bar" style="margin-top:22px;">
        <button class="filter-btn" type="button" data-qa-cat="all" aria-pressed="true">All (50)</button>
        ${categories.map((c) => `<button class="filter-btn" type="button" data-qa-cat="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}
        <input class="search-input" type="search" data-qa-search placeholder="Search Q&A (e.g., MCP, RAG, DPDP, garak, canary, HITL)..." aria-label="Search interview questions" />
      </div>
      <p data-qa-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:16px;">50 of 50 questions shown</p>

      <div class="accordion" data-accordion>
        ${QA50.map(
          (item, i) => `
        <div class="accordion-item" data-accordion-item data-qa-item data-cat="${esc(item.cat)}" data-search="${esc(`${item.q} ${item.a} ${item.cat} ${item.level}`.toLowerCase())}"${i === 0 ? ' data-open="true"' : ''}>
          <button class="accordion-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="qa-${item.num}">
            <span>
              <span class="badge mono" style="margin-right:8px;">Q${String(item.num).padStart(2, '0')}</span>
              <span class="badge ${item.level === 'Fresher' ? 'badge-beginner' : 'badge-advanced'}" style="margin-right:8px;">${esc(item.level)}</span>
              ${esc(item.q)}
            </span>
            <span aria-hidden="true">${i === 0 ? '−' : '+'}</span>
          </button>
          <div id="qa-${item.num}" class="accordion-panel">
            <p style="margin-bottom:8px;">${esc(item.a)}</p>
            <span class="tag">${esc(item.cat)}</span>
          </div>
        </div>`
        ).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Mock Interviews & Capstone Coaching',
    title: 'Practice These Answers Live With Senior Security Engineers',
    description: 'Pair our Top 50 Q&A with 25 NovaFin Bank labs and Placement Assistance mock interviews.',
    secondaryLabel: 'Explore Placement Assistance →',
    secondaryHref: '/placement/',
  })}
  `;

  return renderDocument({
    title: 'Top 50 AI Security Interview Questions & Answers (2026)',
    description: '50 plain-English AI Security interview questions and model answers covering OWASP LLM/Agentic 2026, Prompt Injection, RAG, MCP, garak/PyRIT/promptfoo, AI SOC, NIST AI RMF, ISO 42001 & India DPDP Act.',
    canonicalPath: '/interview-qa/',
    currentPath: '/interview-qa/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: QA50.slice(0, 20).map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  });
}
