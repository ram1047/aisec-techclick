import { SITE, whatsappUrl, mailtoUrl } from '../data/site.mjs';
import { COURSES } from '../data/courses.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCourseCard,
  renderAccordion,
  renderCtaBand,
  renderEnquiryForm,
  levelBadgeClass,
  esc,
} from '../components/layout.mjs';

export function buildCoursesCatalogPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">11 Production-Grade Courses</span>
      <h1>AI Security Academy <span class="text-gradient">Course Catalog</span></h1>
      <p class="lead">
        Structured progression from AI/ML security fundamentals (AISEC-101) to Red Teaming, AI SOC, Governance, Cloud Controls, and the end-to-end NovaFin Bank Capstone (AISEC-400). Available self-paced or live instructor-led. <strong>${esc(SITE.feesLabel)}.</strong>
      </p>

      <div class="filter-bar" style="margin-top:26px;" role="region" aria-label="Filter courses">
        <button class="filter-btn" type="button" data-course-filter="all" aria-pressed="true">All (11)</button>
        <button class="filter-btn" type="button" data-course-filter="beginner" aria-pressed="false">Beginner (2)</button>
        <button class="filter-btn" type="button" data-course-filter="intermediate" aria-pressed="false">Intermediate (4)</button>
        <button class="filter-btn" type="button" data-course-filter="advanced" aria-pressed="false">Advanced (4)</button>
        <button class="filter-btn" type="button" data-course-filter="capstone" aria-pressed="false">Capstone (1)</button>
        <input class="search-input" type="search" data-course-search placeholder="Search by code, tool, OWASP, RAG, MCP, garak, ISO 42001..." aria-label="Search courses" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">11 of 11 courses shown</p>

      <div class="grid grid-3">
        ${COURSES.map((c) => renderCourseCard(c)).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Need Help Choosing?',
    title: 'Get a Custom Learning Path & Fee Details',
    description: 'Tell us your current role (Network, SOC, Dev, Cloud, GRC, or Fresher) and we will recommend the exact AISEC modules and labs for your goal.',
    secondaryLabel: 'View Master Syllabus & PDFs',
    secondaryHref: '/syllabus/',
  })}
  `;

  return renderDocument({
    title: 'AI Security Courses (AISEC-101 to AISEC-400)',
    description: 'Explore all 11 hands-on AI & LLM security courses at TechClick AI Security Academy: OWASP LLM/Agentic 2026, Prompt Injection, RAG, MCP, Red Teaming (garak, PyRIT, promptfoo), AI SOC, GRC, and Cloud Guardrails.',
    canonicalPath: '/courses/',
    currentPath: '/courses/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'TechClick AI Security Academy Courses',
        itemListElement: COURSES.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${c.code} — ${c.title}`,
          url: `${SITE.baseUrl}/courses/${c.slug}/`,
        })),
      },
    ],
  });
}

export function buildCourseDetailPage(course) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses/' },
    { label: course.code, href: `/courses/${course.slug}/` },
  ];

  const moduleAccordions = course.modules.map((m) => ({
    title: m.title,
    bodyHtml: `<ul style="margin:0;padding-left:20px;line-height:1.75;">${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`,
  }));

  const related = COURSES.filter((c) => c.code !== course.code).slice(0, 3);

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div class="grid" style="grid-template-columns:1fr;gap:28px;">
        <div>
          <div class="btn-row" style="margin-bottom:14px;gap:8px;">
            <span class="badge mono">${esc(course.code)}</span>
            <span class="badge ${levelBadgeClass(course.level)}">${esc(course.level)}</span>
            <span class="badge">⏱ ${esc(course.duration)}</span>
            ${course.delivery.map((d) => `<span class="tag">${esc(d)}</span>`).join('')}
          </div>
          <h1>${esc(course.title)}</h1>
          <p class="lead">${esc(course.summary)}</p>
          <div class="btn-row" style="margin-top:20px;">
            <a class="btn btn-primary" href="${course.pdfPath}" download>Download Syllabus PDF</a>
            <a class="btn btn-whatsapp" href="${whatsappUrl(`Hi TechClick AI Security Academy, please share batch schedule and fees for ${course.code}: ${course.title}.`)}" target="_blank" rel="noopener noreferrer">Ping on WhatsApp for Fees</a>
            <a class="btn btn-secondary" href="${mailtoUrl(`Enquiry: ${course.code} — ${course.title}`)}" >Email Enquiry</a>
          </div>
          <p class="fee-line" style="margin-top:12px;">${esc(SITE.feesLabel)} · Self-paced or Live Instructor-led</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <h2>Curriculum Modules</h2>
        <p>Hands-on, lab-backed modules updated for 2026 threat frameworks.</p>
        ${renderAccordion(moduleAccordions, `mod-${course.slug}`)}
      </div>

      <div style="display:flex;flex-direction:column;gap:20px;">
        <div class="card">
          <h3>Learning Outcomes</h3>
          <ul style="margin:0;padding-left:20px;line-height:1.75;color:var(--text-subtle);">
            ${course.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}
          </ul>
        </div>

        <div class="card">
          <h3>Tools &amp; Frameworks Covered</h3>
          <div class="tag-list">
            ${course.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
          </div>
          <p style="font-size:0.86rem;margin-top:10px;margin-bottom:0;"><strong>Prerequisites:</strong> ${esc(course.prerequisites)}</p>
        </div>

        <div class="card">
          <h3>Mapped NovaFin Bank Labs</h3>
          <ul style="margin:0;padding-left:20px;line-height:1.75;">
            ${course.mappedLabs.map((l) => `<li><a href="${l.href}">Lab ${String(l.num).padStart(2, '0')}: ${esc(l.title)}</a></li>`).join('')}
          </ul>
        </div>

        <div class="card">
          <h3>Mapped Interview Q&amp;A &amp; Certifications</h3>
          <ul style="margin:0 0 12px;padding-left:20px;font-size:0.88rem;color:var(--text-subtle);">
            ${course.mappedQa.map((q) => `<li><a href="/interview-qa/">${esc(q)}</a></li>`).join('')}
          </ul>
          <div class="tag-list">
            ${course.certsMapped.map((cert) => `<a class="badge" href="/certifications/">${esc(cert)}</a>`).join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Enroll or Request Corporate Batch</span>
        <h2>Enquire About ${esc(course.code)}</h2>
        <p>Ask for upcoming weekend/weekday live batch timings, self-paced lab access, or team pricing.</p>
        <div class="btn-row" style="margin-top:14px;">
          <a class="btn btn-secondary btn-sm" href="https://exam.techclick.in" target="_blank" rel="noopener noreferrer">Practice Tests (exam.techclick.in) ↗</a>
          <a class="btn btn-secondary btn-sm" href="/simulator/">Try AI Attack Simulator</a>
        </div>
      </div>
      ${renderEnquiryForm({ id: `enq-${course.slug}`, defaultCourse: course.code })}
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2>Explore Other Courses</h2>
      <div class="grid grid-3" style="margin-top:18px;">
        ${related.map((c) => renderCourseCard(c)).join('')}
      </div>
    </div>
  </section>
  `;

  return renderDocument({
    title: `${course.code}: ${course.title}`,
    description: `${course.code} (${course.level}, ${course.duration}) — ${course.summary} Download syllabus PDF and explore mapped NovaFin Bank labs.`,
    canonicalPath: `/courses/${course.slug}/`,
    currentPath: '/courses/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        courseCode: course.code,
        name: course.title,
        description: course.summary,
        educationalLevel: course.level,
        provider: { '@id': `${SITE.baseUrl}/#organization` },
      },
    ],
  });
}

export function buildSyllabusHubPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Syllabus', href: '/syllabus/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Complete Curriculum &amp; Downloads</span>
      <h1>Master AI Security <span class="text-gradient">Syllabus &amp; PDF Downloads</span></h1>
      <p class="lead">
        Download individual course syllabus PDFs for AISEC-101 through AISEC-400. Every syllabus includes module breakdowns, NovaFin Bank lab mappings, tools, and certification alignment. <strong>${esc(SITE.feesLabel)}.</strong>
      </p>

      <div class="table-wrap" style="margin-top:26px;">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Title</th>
              <th>Level</th>
              <th>Duration</th>
              <th>Mapped Labs</th>
              <th>Syllabus PDF</th>
            </tr>
          </thead>
          <tbody>
            ${COURSES.map(
              (c) => `
            <tr>
              <td class="mono"><strong>${esc(c.code)}</strong></td>
              <td><a href="/courses/${c.slug}/"><strong>${esc(c.title)}</strong></a></td>
              <td><span class="badge ${levelBadgeClass(c.level)}">${esc(c.level)}</span></td>
              <td>${esc(c.duration)}</td>
              <td>${c.mappedLabs.map((l) => `Lab ${String(l.num).padStart(2, '0')}`).join(', ')}</td>
              <td><a class="btn btn-primary btn-sm" href="${c.pdfPath}" download>Download PDF</a></td>
            </tr>`
            ).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Custom Corporate Curriculum',
    title: 'Need a Tailored Syllabus for Your Security or Engineering Team?',
    description: 'We customize AISEC tracks for SOC analysts, cloud architects, AppSec engineers, and GRC leads.',
    secondaryLabel: 'Explore AI SOC Services',
    secondaryHref: '/ai-soc-services/',
  })}
  `;

  return renderDocument({
    title: 'Master AI Security Syllabus & PDF Downloads (AISEC-101 to 400)',
    description: 'Download official syllabus PDFs for all 11 TechClick AI Security Academy courses covering OWASP LLM/Agentic 2026, RAG, MCP, AI Red Teaming, AI SOC, GRC, and Cloud AI Security.',
    canonicalPath: '/syllabus/',
    currentPath: '/syllabus/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}
