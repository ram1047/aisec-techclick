import { CERTIFICATIONS, CERT_QUIZ } from '../data/certifications.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCertCard,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function buildCertificationsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Certifications', href: '/certifications/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Global AI Security Credentials</span>
      <h1>AI Security <span class="text-gradient">Certifications Guide</span></h1>
      <p class="lead">
        Compare the top AI security and governance certifications for 2026 — <strong>CompTIA SecAI+ (CY0-001)</strong>, <strong>ISACA AAISM</strong>, <strong>IAPP AIGP</strong>, and <strong>CAISP</strong> — see which TechClick AISEC courses map to each, and take our quick matcher quiz below.
      </p>
      <div class="notice-box" style="margin-top:18px;">
        <strong>Accuracy &amp; Verification Notice:</strong> Certification bodies update exam objectives, question counts, prerequisites, and voucher fees periodically. We never guess unverified figures — items marked <span class="mono">[VERIFY]</span> should be confirmed on the official certification vendor site before booking your exam.
      </div>
    </div>
  </section>

  <!-- CERTIFICATION CARDS -->
  <section class="section section-alt">
    <div class="container">
      <div class="grid grid-2">
        ${CERTIFICATIONS.map((c) => renderCertCard(c)).join('')}
      </div>
    </div>
  </section>

  <!-- COMPARISON TABLE -->
  <section class="section">
    <div class="container">
      <span class="eyebrow">Side-by-Side Matrix</span>
      <h2>Which AI Security Certification Is Right for Me?</h2>
      <p>Compare audience, focus, prerequisites, and TechClick course mapping at a glance.</p>
      <div class="table-wrap" style="margin-top:20px;">
        <table>
          <thead>
            <tr>
              <th>Certification</th>
              <th>Primary Focus</th>
              <th>Best Suited For</th>
              <th>Prerequisites</th>
              <th>Exam Format</th>
              <th>Mapped AISEC Courses</th>
            </tr>
          </thead>
          <tbody>
            ${CERTIFICATIONS.map(
              (c) => `
            <tr>
              <td><strong>${esc(c.name)}</strong><br/><span class="mono" style="font-size:0.78rem;color:var(--text-muted);">${esc(c.code)}</span></td>
              <td>${esc(c.focus)}</td>
              <td>${esc(c.whoItIsFor)}</td>
              <td>${esc(c.prerequisites)}</td>
              <td>${esc(c.examFormat)}</td>
              <td>${c.mappedCourses.map((m) => `<a href="/courses/${m.toLowerCase()}/">${esc(m)}</a>`).join(', ')}</td>
            </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <!-- INTERACTIVE CERT MATCHER QUIZ -->
  <section class="section section-alt" id="cert-quiz">
    <div class="container">
      <div class="quiz-box" data-cert-quiz>
        <span class="eyebrow">Interactive Matcher</span>
        <h2>Find Your Best-Fit AI Security Certification (30-Second Quiz)</h2>
        <p>Select one option for each question below to get an instant recommendation and mapped TechClick course plan.</p>

        ${CERT_QUIZ.map(
          (q) => `
        <div style="margin-top:20px;">
          <h3 style="font-size:1rem;margin-bottom:8px;">${esc(q.question)}</h3>
          <div class="quiz-options">
            ${q.options
              .map(
                (opt) => `
            <button
              class="quiz-opt"
              type="button"
              data-quiz-opt
              data-qid="${esc(q.id)}"
              data-scores="${esc(JSON.stringify(opt.scores))}"
              data-selected="false"
            >${esc(opt.label)}</button>`
              )
              .join('')}
          </div>
        </div>`
        ).join('')}

        <div data-quiz-result hidden class="card" style="margin-top:24px;border-color:var(--cyan);"></div>
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Exam Practice & Live Mentoring',
    title: 'Combine Hands-On Labs With Timed Practice Tests',
    description: 'Practice certification-style questions on exam.techclick.in and pair them with our 25 NovaFin Bank labs and instructor-led bootcamps.',
    secondaryLabel: 'Practice on exam.techclick.in ↗',
    secondaryHref: 'https://exam.techclick.in',
  })}
  `;

  return renderDocument({
    title: 'AI Security Certifications — CompTIA SecAI+, ISACA AAISM, IAPP AIGP & CAISP',
    description: 'Compare CompTIA SecAI+ (CY0-001), ISACA AAISM, IAPP AIGP, and CAISP. Explore domains, prerequisites, mapped TechClick courses, and take the interactive certification quiz.',
    canonicalPath: '/certifications/',
    currentPath: '/certifications/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}
