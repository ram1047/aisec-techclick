// 25 NovaFin Bank Guided Labs Hub + Individual Lab Pages
import { SITE } from '../data/site.mjs';
import { LABS } from '../data/labs.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  levelBadgeClass,
  esc,
} from '../components/layout.mjs';

export function buildLabsHubPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: '25 Labs', href: '/labs/' },
  ];

  const phases = [...new Set(LABS.map((l) => l.phase))];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Fictional Enterprise Range · NovaFin Bank</span>
      <h1>25 Guided Hands-On <span class="text-gradient">AI Security Labs</span></h1>
      <p class="lead">
        Follow one realistic enterprise story: <strong>NovaFin Bank</strong> deploying its customer-support GenAI chatbot (<em>NovaBot</em>) and internal agentic assistant (<em>OpsAgent</em>). Go step by step from Day-1 asset discovery and threat modeling through prompt injection, RAG, MCP, garak/PyRIT/promptfoo, AI SOC, cloud guardrails, SASE, NIST AI RMF, ISO 42001, and a final CISO capstone.
      </p>
      <div class="btn-row" style="margin-top:18px;">
        <a class="btn btn-primary" href="/labs/lab-01/">Start Lab 01 →</a>
        <a class="btn btn-secondary" href="/simulator/">Open AI Attack Simulators</a>
      </div>
    </div>
  </section>

  ${phases
    .map(
      (phase, idx) => `
  <section class="section${idx % 2 === 0 ? ' section-alt' : ''}">
    <div class="container">
      <h2 style="margin-bottom:18px;">${esc(phase)}</h2>
      <div class="grid grid-3">
        ${LABS.filter((l) => l.phase === phase)
          .map(
            (l) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge mono">LAB-${String(l.num).padStart(2, '0')}</span>
            <span class="badge ${levelBadgeClass(l.difficulty)}">${esc(l.difficulty)}</span>
          </div>
          <h3><a href="/labs/${l.slug}/" style="color:var(--text);">${esc(l.title)}</a></h3>
          <p style="font-size:0.86rem;">${esc(l.objective)}</p>
          <ul class="tag-list">
            <li class="tag">⏱ ${esc(l.time)}</li>
            <li class="tag">${esc(l.course)}</li>
            ${l.owasp.slice(0, 2).map((o) => `<li class="tag">${esc(o)}</li>`).join('')}
          </ul>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/labs/${l.slug}/">Open Guided Lab →</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>`
    )
    .join('')}

  ${renderCtaBand({
    eyebrow: 'Instructor-Led Lab Walkthroughs',
    title: 'Want Live Mentor Feedback on Your NovaFin Bank Labs?',
    description: 'Join our live or self-paced cohort for weekly lab troubleshooting, capstone report review, and interview prep.',
  })}
  `;

  return renderDocument({
    title: '25 Guided AI Security Labs — NovaFin Bank Enterprise Range',
    description: 'Complete 25 story-driven AI security labs on NovaFin Bank: prompt injection, RAG poisoning, vector ACLs, MCP tool poisoning, garak, PyRIT, promptfoo, AI SOC, cloud guardrails, SASE, NIST AI RMF & ISO 42001.',
    canonicalPath: '/labs/',
    currentPath: '/labs/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildLabDetailPage(lab) {
  const prev = LABS.find((l) => l.num === lab.num - 1);
  const next = LABS.find((l) => l.num === lab.num + 1);
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: '25 Labs', href: '/labs/' },
    { label: `Lab ${String(lab.num).padStart(2, '0')}`, href: `/labs/${lab.slug}/` },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div class="btn-row" style="margin-bottom:12px;gap:8px;">
        <span class="badge mono">LAB-${String(lab.num).padStart(2, '0')} / 25</span>
        <span class="badge ${levelBadgeClass(lab.difficulty)}">${esc(lab.difficulty)}</span>
        <span class="badge">⏱ ${esc(lab.time)}</span>
        <a class="badge" href="/courses/${lab.course.toLowerCase()}/">Course: ${esc(lab.course)}</a>
        ${lab.owasp.map((o) => `<span class="tag">${esc(o)}</span>`).join('')}
      </div>
      <h1>${esc(lab.title)}</h1>
      <p class="lead">${esc(lab.objective)}</p>
      <p style="font-size:0.88rem;"><strong>Prerequisites:</strong> ${esc(lab.prereq)} · <strong>Story Arc:</strong> ${esc(lab.phase)}</p>
      <div class="btn-row" style="margin-top:16px;">
        <a class="btn btn-primary btn-sm" href="${lab.simLink}">Launch Companion Simulator →</a>
        <a class="btn btn-secondary btn-sm" href="/courses/${lab.course.toLowerCase()}/">View ${esc(lab.course)} Syllabus</a>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container grid grid-2" style="align-items:start;">
      <div class="card">
        <h2>Step-by-Step Procedure</h2>
        <ol style="margin:0;padding-left:20px;line-height:1.85;color:var(--text-subtle);">
          ${lab.steps.map((s) => `<li style="margin-bottom:8px;">${esc(s)}</li>`).join('')}
        </ol>
        <div class="notice-box" style="margin-top:14px;">
          <strong>Expected Output:</strong> ${esc(lab.expectedOutput)}
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card">
          <h3>Validation Checklist</h3>
          <p style="font-size:0.84rem;margin-bottom:6px;">Tick off each milestone as you complete the lab:</p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${lab.checklist
              .map(
                (item, idx) => `
            <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.88rem;cursor:pointer;">
              <input type="checkbox" id="chk-${lab.slug}-${idx}" />
              <span>${esc(item)}</span>
            </label>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <h3>Visual Checkpoints (Screenshot Placeholders)</h3>
          <div class="grid grid-2" style="gap:10px;">
            ${lab.screenshots
              .map(
                (s) => `
            <div style="border:1px dashed var(--border-strong);border-radius:8px;padding:18px;text-align:center;font-size:0.8rem;color:var(--text-muted);background:var(--bg-elevated);">
              [Screenshot Slot]<br/>${esc(s)}
            </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <h3>Common Mistakes to Avoid</h3>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.7;color:var(--text-subtle);">
            ${lab.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}
          </ul>
        </div>

        <div class="card" style="border-color:rgba(6,182,212,0.45);">
          <h3>Interview Tie-In</h3>
          <p style="font-size:0.88rem;margin:0;">${esc(lab.interviewTieIn)}</p>
          <a href="/interview-qa/" style="font-size:0.84rem;font-weight:600;">Review Top 50 AI Security Q&amp;A →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      ${prev ? `<a class="btn btn-secondary" href="/labs/${prev.slug}/">← Lab ${String(prev.num).padStart(2, '0')}: ${esc(prev.title)}</a>` : `<a class="btn btn-secondary" href="/labs/">← All 25 Labs</a>`}
      ${next ? `<a class="btn btn-primary" href="/labs/${next.slug}/">Next: Lab ${String(next.num).padStart(2, '0')}: ${esc(next.title)} →</a>` : `<a class="btn btn-primary" href="/certifications/">Explore Certifications →</a>`}
    </div>
  </section>
  `;

  return renderDocument({
    title: `Lab ${String(lab.num).padStart(2, '0')}: ${lab.title}`,
    description: `NovaFin Bank AI Security Lab ${String(lab.num).padStart(2, '0')} (${lab.difficulty}, ${lab.time}): ${lab.objective}`,
    canonicalPath: `/labs/${lab.slug}/`,
    currentPath: '/labs/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}
