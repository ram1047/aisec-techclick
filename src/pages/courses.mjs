import { SITE, whatsappUrl, mailtoUrl } from '../data/site.mjs';
import { COURSES, AI_WORK_COURSES } from '../data/courses.mjs';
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

function renderCertificateSampleSvg(course) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 440" width="720" height="440" role="img" aria-label="Sample TechClick Certificate of Completion for ${esc(course.title)}" style="width:100%;max-width:640px;height:auto;border-radius:16px;border:1px solid rgba(129,140,248,0.45);box-shadow:var(--shadow-md);">
    <defs>
      <linearGradient id="cert-grad-${course.slug}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#050816"/>
        <stop offset="100%" stop-color="#0F172E"/>
      </linearGradient>
      <linearGradient id="cert-bar-${course.slug}" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#6366F1"/>
        <stop offset="50%" stop-color="#8B5CF6"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
    </defs>
    <rect width="720" height="440" rx="14" fill="url(#cert-grad-${course.slug})"/>
    <rect x="14" y="14" width="692" height="412" rx="10" fill="none" stroke="url(#cert-bar-${course.slug})" stroke-width="2"/>
    <rect x="22" y="22" width="676" height="396" rx="8" fill="none" stroke="rgba(148,163,184,0.22)" stroke-width="1"/>
    <!-- Official Blue Italic TechClick Wordmark Top-Right -->
    <rect x="536" y="34" width="144" height="36" rx="8" fill="#FFFFFF"/>
    <text x="608" y="57" text-anchor="middle" fill="#1D4ED8" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="800" font-style="italic">TechClick</text>
    <!-- Header -->
    <text x="48" y="58" fill="#22D3EE" font-family="JetBrains Mono,monospace" font-size="11" font-weight="600">CERTIFICATE OF COMPLETION · SAMPLE</text>
    <text x="48" y="112" fill="#94A3B8" font-family="Inter,Arial,sans-serif" font-size="13">This certifies that</text>
    <text x="48" y="152" fill="#F8FAFC" font-family="Inter,Arial,sans-serif" font-size="28" font-weight="700">[Learner Name]</text>
    <line x1="48" y1="168" x2="460" y2="168" stroke="rgba(34,211,238,0.45)" stroke-width="1.5"/>
    <text x="48" y="200" fill="#CBD5E1" font-family="Inter,Arial,sans-serif" font-size="13.5">has successfully completed all modules, hands-on labs, and the capstone project for</text>
    <text x="48" y="236" fill="#A5B4FC" font-family="Inter,Arial,sans-serif" font-size="19" font-weight="700">${esc(course.title.length > 52 ? course.title.slice(0, 50) + '…' : course.title)}</text>
    <text x="48" y="264" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="12">Course Code: ${esc(course.code)} · Duration: ${esc(course.duration)} · Mode: ${esc(course.mode || 'Live + Recorded')}</text>
    <!-- Footer verification row -->
    <line x1="48" y1="340" x2="672" y2="340" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>
    <text x="48" y="366" fill="#F8FAFC" font-family="Inter,Arial,sans-serif" font-size="13" font-weight="700">TechClick Training &amp; Assessment Desk</text>
    <text x="48" y="386" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="11">aisec.techclick.in · ${esc(SITE.contact.email)} · ${esc(SITE.contact.whatsappDisplay)}</text>
    <rect x="520" y="354" width="152" height="36" rx="8" fill="rgba(16,185,129,0.14)" stroke="rgba(16,185,129,0.45)" stroke-width="1"/>
    <text x="596" y="376" text-anchor="middle" fill="#34D399" font-family="JetBrains Mono,monospace" font-size="11" font-weight="600">VERIFIED CAPSTONE</text>
  </svg>`;
}

export function buildCoursesCatalogPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses/' },
  ];

  const roles = [
    { slug: 'all', label: `All (${COURSES.length})` },
    { slug: 'non-technical', label: 'Non-Technical (1)' },
    { slug: 'excel-and-data', label: 'Excel & Data (1)' },
    { slug: 'network-and-security', label: 'Network & Security (1)' },
    { slug: 'infra-and-cloud', label: 'Infra & Cloud (1)' },
    { slug: 'business-owner', label: 'Business Owner (1)' },
    { slug: 'ai-security', label: `AI Security Track (${COURSES.length - AI_WORK_COURSES.length})` },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">AI for Work (5 Courses) + AI Security (11 Courses)</span>
      <h1>TechClick <span class="text-gradient">AI Courses Hub</span></h1>
      <p class="lead">
        Choose practical, role-based AI courses built by TechClick for non-technical staff, Excel &amp; data teams, network &amp; SOC engineers, infra/cloud admins, business owners, and AI security specialists. Live + recorded sessions, hands-on browser simulators, and downloadable A4 cheatsheets.
      </p>

      <div class="filter-bar" style="margin-top:26px;" role="region" aria-label="Filter courses by role">
        ${roles
          .map(
            (r, i) =>
              `<button class="filter-btn" type="button" data-course-filter="${r.slug}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(r.label)}</button>`
          )
          .join('')}
        <input class="search-input" type="search" data-course-search placeholder="Search Excel, Network, SOC, Infra, Business, Prompting, OWASP, MCP..." aria-label="Search courses" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">${COURSES.length} of ${COURSES.length} courses shown</p>

      <div class="grid grid-3">
        ${COURSES.map((c) => renderCourseCard(c)).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Need Help Choosing?',
    title: 'Not Sure Which AI Course Matches Your Role?',
    description: 'Tell us your daily work (office, Excel, network/SOC, infra/cloud, or business owner) and our TechClick desk will map the exact course, simulator, and batch schedule for you.',
    secondaryLabel: 'Try Free Browser Simulators',
    secondaryHref: '/simulators/',
  })}
  `;

  return renderDocument({
    title: 'AI Courses for Work & Security | TechClick',
    description: 'Explore 16 practical AI courses by TechClick: AI for Everyone, Excel & Data, Network & SOC Ops, Infra/Cloud Automation, Business Transformation & AI Security.',
    canonicalPath: '/courses/',
    currentPath: '/courses/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'TechClick AI for Work & AI Security Courses',
        itemListElement: COURSES.map((c, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: `${c.code}: ${c.title}`,
          url: `${SITE.baseUrl}/courses/${c.slug}/`,
        })),
      },
    ],
  });
}

function buildAiWorkCourseDetailPage(course) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses/' },
    { label: course.title, href: `/courses/${course.slug}/` },
  ];

  const moduleAccordions = course.modules.map((m, idx) => ({
    title: m.title,
    bodyHtml: `<ul style="margin:0;padding-left:20px;line-height:1.75;">${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`,
  }));

  const faqAccordions = course.faqs.map((f) => ({
    title: f.q,
    bodyHtml: `<p style="margin:0;">${esc(f.a)}</p>`,
  }));

  const waCourseMsg = `Hi TechClick Team, I want to enquire about ${course.title} (${course.code}) — please share upcoming batch dates and fee details.`;

  const bodyHtml = `
  <!-- 1. HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        ${renderBreadcrumbs(crumbs)}
        <div class="btn-row" style="gap:8px;margin-bottom:14px;">
          <span class="badge mono">${esc(course.code)}</span>
          <span class="badge ${levelBadgeClass(course.level)}">${esc(course.level)}</span>
          <span class="badge">${esc(course.role)}</span>
          <span class="tag">⏱ ${esc(course.duration)}</span>
          <span class="tag">🎥 ${esc(course.mode)}</span>
        </div>
        <h1>${esc(course.title)}</h1>
        <p class="lead">${esc(course.answerSummary)}</p>
        <p style="font-size:0.92rem;color:var(--cyan-light);margin-top:8px;"><strong>Who it’s for:</strong> ${esc(course.whoItsFor)}</p>
        <div class="btn-row" style="margin-top:22px;">
          <a class="btn btn-whatsapp" href="${whatsappUrl(waCourseMsg)}" target="_blank" rel="noopener noreferrer">Enquire / Enrol on WhatsApp</a>
          <a class="btn btn-primary" href="#enrol-form">Enrol / Request Batch Info</a>
          <a class="btn btn-secondary" href="${course.pdfPath}" download>Download Syllabus PDF</a>
        </div>
      </div>

      <!-- Pricing & Quick Facts Card -->
      <aside class="card" style="border-color:rgba(129,140,248,0.45);">
        <div class="card-meta">
          <span class="badge mono">COURSE FEE</span>
          <span class="badge badge-beginner">Live + Recorded</span>
        </div>
        <div class="stat-value text-gradient" style="font-size:2.2rem;margin:4px 0;">${esc(course.pricePlaceholder)}</div>
        <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">Ask on WhatsApp for current batch fee, combo discounts, or corporate team pricing.</p>
        <ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;color:var(--text-subtle);line-height:1.75;">
          <li><strong>Duration:</strong> ${esc(course.duration)}</li>
          <li><strong>Level:</strong> ${esc(course.level)}</li>
          <li><strong>Mode:</strong> ${esc(course.mode)}</li>
          <li><strong>Modules:</strong> ${course.modules.length} structured modules + capstone</li>
          <li><strong>Includes:</strong> Browser simulators, A4 PDF cheatsheet, certificate &amp; placement support</li>
        </ul>
        <div class="btn-row" style="margin-top:10px;">
          <a class="btn btn-whatsapp btn-sm" style="flex:1;" href="${whatsappUrl(waCourseMsg)}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a>
          <a class="btn btn-secondary btn-sm" style="flex:1;" href="${course.cheatsheet.href}">Free Cheatsheet</a>
        </div>
      </aside>
    </div>
  </section>

  <!-- 2. WHAT YOU'LL BE ABLE TO DO (6 OUTCOMES) -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">6 Practical Outcomes</span>
          <h2>What You Will Be Able to Do After This Course</h2>
        </div>
      </div>
      <div class="grid grid-3">
        ${course.outcomes
          .map(
            (o, i) => `
        <article class="card">
          <span class="badge mono">OUTCOME 0${i + 1}</span>
          <p style="margin:0;font-size:0.93rem;">${esc(o)}</p>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- 3. WHO SHOULD JOIN + 4. PREREQUISITES -->
  <section class="section section-alt">
    <div class="container grid grid-2">
      <div class="card">
        <span class="eyebrow">Ideal Learners</span>
        <h2>Who Should Join</h2>
        <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.8;">
          ${course.whoShouldJoin.map((w) => `<li>${esc(w)}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <span class="eyebrow">Before You Start</span>
        <h2>Prerequisites</h2>
        <p style="font-size:0.96rem;">${esc(course.prerequisites)}</p>
        <p style="font-size:0.88rem;color:var(--text-muted);margin:0;">All TechClick browser simulators run right inside Chrome, Edge, Safari, or mobile — zero heavy hardware or paid API keys needed.</p>
      </div>
    </div>
  </section>

  <!-- 5. MODULE-BY-MODULE SYLLABUS (ACCORDION) -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">${course.modules.length} Modules</span>
          <h2>Module-by-Module Syllabus</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="${course.pdfPath}" download>Download Full Syllabus PDF</a>
      </div>
      ${renderAccordion(moduleAccordions, `mod-${course.slug}`)}
    </div>
  </section>

  <!-- 6. HANDS-ON LABS + 7. LINKED SIMULATORS + 8. FREE CHEATSHEET -->
  <section class="section section-alt">
    <div class="container grid grid-2">
      <div class="card">
        <span class="eyebrow">Practical Practice</span>
        <h2>Hands-On Labs</h2>
        <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.8;">
          ${course.handsOnLabs.map((l) => `<li>${esc(l)}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <span class="eyebrow">Interactive Browser Tools</span>
        <h2>Linked Simulators &amp; Free Cheatsheet</h2>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${course.linkedSimulators
            .map(
              (s) => `
          <a href="${s.href}" style="display:block;padding:12px 14px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-elevated);text-decoration:none;">
            <strong style="color:var(--cyan-light);display:block;font-size:0.92rem;">🧪 ${esc(s.title)} →</strong>
            <span style="font-size:0.82rem;color:var(--text-muted);">${esc(s.desc)}</span>
          </a>`
            )
            .join('')}
          <a href="${course.cheatsheet.href}" style="display:block;padding:12px 14px;border-radius:10px;border:1px solid rgba(16,185,129,0.45);background:rgba(16,185,129,0.08);text-decoration:none;">
            <strong style="color:#34D399;display:block;font-size:0.92rem;">📄 Free Cheatsheet: ${esc(course.cheatsheet.title)} →</strong>
            <span style="font-size:0.82rem;color:var(--text-muted);">View online or download the 1–2 page TechClick A4 PDF.</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 9. CAPSTONE PROJECT + 10. TOOLS COVERED -->
  <section class="section">
    <div class="container grid grid-2">
      <div class="card">
        <span class="eyebrow">Real-World Deliverable</span>
        <h2>Capstone Project</h2>
        <p style="font-size:0.96rem;margin:0;">${esc(course.capstone)}</p>
      </div>
      <div class="card">
        <span class="eyebrow">Stack &amp; Platforms</span>
        <h2>Tools Covered</h2>
        <div class="tag-list" style="margin-top:6px;">
          ${course.tools.map((t) => `<span class="badge mono" style="padding:6px 12px;font-size:0.78rem;">${esc(t)}</span>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <!-- 11. CERTIFICATE OF COMPLETION (SAMPLE IMAGE) -->
  <section class="section section-alt">
    <div class="container" style="text-align:center;">
      <span class="eyebrow">Verified Credential</span>
      <h2>TechClick Certificate of Completion</h2>
      <p class="lead" style="margin:0 auto 24px;">Earn a verified TechClick Certificate of Completion after finishing the hands-on labs and capstone project, along with resume &amp; interview placement support.</p>
      <div style="display:flex;justify-content:center;">
        ${renderCertificateSampleSvg(course)}
      </div>
    </div>
  </section>

  <!-- 12. 8 FAQs -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Common Questions</span>
          <h2>Frequently Asked Questions</h2>
        </div>
      </div>
      ${renderAccordion(faqAccordions, `faq-${course.slug}`)}
    </div>
  </section>

  <!-- 13. ENQUIRY / ENROL CTA (WHATSAPP + FORM) -->
  <section class="section section-alt" id="enrol-form">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Enrol · ${esc(course.code)}</span>
        <h2>Ready to Join ${esc(course.title)}?</h2>
        <p class="lead">Live + recorded batches with hands-on labs, browser simulators, and TechClick placement support. Course fee: <strong>${esc(course.pricePlaceholder)}</strong>.</p>
        <div class="btn-row" style="margin-top:16px;">
          <a class="btn btn-whatsapp" href="${whatsappUrl(waCourseMsg)}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp (${esc(SITE.contact.whatsappDisplay)})</a>
          <a class="btn btn-secondary" href="${mailtoUrl(`Enquiry: ${course.code} — ${course.title}`)}">Email ${esc(SITE.contact.email)}</a>
        </div>
      </div>
      ${renderEnquiryForm({ id: `enrol-${course.slug}`, defaultCourse: course.code })}
    </div>
  </section>
  `;

  return renderDocument({
    title: course.seoTitle,
    description: course.seoDescription,
    canonicalPath: `/courses/${course.slug}/`,
    currentPath: '/courses/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: course.title,
        courseCode: course.code,
        description: course.answerSummary,
        educationalLevel: course.level,
        timeRequired: course.timeRequired,
        provider: {
          '@type': 'Organization',
          name: 'TechClick',
          sameAs: SITE.contact.website,
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: ['online', 'blended'],
          courseWorkload: course.timeRequired,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: course.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}

export function buildCourseDetailPage(course) {
  if (course.track === 'AI for Work') {
    return buildAiWorkCourseDetailPage(course);
  }

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses/' },
    { label: `${course.code}: ${course.title}`, href: `/courses/${course.slug}/` },
  ];

  const moduleAccordions = course.modules.map((m) => ({
    title: m.title,
    bodyHtml: `<ul style="margin:0;padding-left:20px;line-height:1.7;">${m.topics.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`,
  }));

  const bodyHtml = `
  <section class="hero">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <div class="btn-row" style="gap:8px;margin-bottom:14px;">
        <span class="badge mono">${esc(course.code)}</span>
        <span class="badge ${levelBadgeClass(course.level)}">${esc(course.level)}</span>
        <span class="tag">⏱ ${esc(course.duration)}</span>
        <span class="tag">${esc(course.delivery.join(' · '))}</span>
      </div>
      <h1>${esc(course.title)}</h1>
      <p class="lead">${esc(course.summary)}</p>
      <div class="btn-row" style="margin-top:22px;">
        <a class="btn btn-primary" href="${course.pdfPath}" download>Download Syllabus PDF</a>
        <a class="btn btn-whatsapp" href="${whatsappUrl(`Hi TechClick Team, I want fees and batch details for ${course.code} (${course.title}).`)}" target="_blank" rel="noopener noreferrer">Ping on WhatsApp for Fees</a>
        <a class="btn btn-secondary" href="${mailtoUrl(`Enquiry: ${course.code} — ${course.title}`)}">Email Support</a>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid grid-2">
      <div class="card">
        <h2>Learning Outcomes</h2>
        <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.75;">
          ${course.outcomes.map((o) => `<li>${esc(o)}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <h2>Prerequisites &amp; Tools Covered</h2>
        <p><strong>Prerequisites:</strong> ${esc(course.prerequisites)}</p>
        <p style="margin-bottom:8px;"><strong>Tools &amp; Frameworks:</strong></p>
        <div class="tag-list">
          ${course.tools.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
        </div>
        <p style="margin-top:14px;margin-bottom:6px;"><strong>Mapped Certifications:</strong></p>
        <div class="tag-list">
          ${course.certsMapped.map((c) => `<a class="badge" href="/certifications/">${esc(c)}</a>`).join('')}
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Detailed Syllabus</span>
          <h2>Module-by-Module Breakdown</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="${course.pdfPath}" download>Download PDF (${esc(course.code)})</a>
      </div>
      ${renderAccordion(moduleAccordions, `mod-${course.slug}`)}
    </div>
  </section>

  <section class="section">
    <div class="container grid grid-2">
      <div class="card">
        <h2>Mapped NovaFin Bank Hands-On Labs</h2>
        <ul style="margin:0;padding-left:20px;line-height:1.8;">
          ${course.mappedLabs
            .map(
              (l) =>
                `<li><a href="${l.href}"><strong>Lab ${String(l.num).padStart(2, '0')}:</strong> ${esc(l.title)}</a></li>`
            )
            .join('')}
        </ul>
        <div class="card-footer">
          <a class="btn btn-secondary btn-sm" href="/labs/">Browse All 25 Labs →</a>
        </div>
      </div>
      <div class="card">
        <h2>Mapped Interview Q&amp;A</h2>
        <ul style="margin:0;padding-left:20px;color:var(--text-subtle);line-height:1.75;">
          ${course.mappedQa.map((q) => `<li>${esc(q)}</li>`).join('')}
        </ul>
        <div class="card-footer">
          <a class="btn btn-secondary btn-sm" href="/interview-qa/">Explore Top 50 Interview Q&amp;A →</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Enroll in ${esc(course.code)}</span>
        <h2>Get Upcoming Batch Dates &amp; Fee Details</h2>
        <p class="lead">${esc(SITE.feesLabel)}. Available in Self-Paced, Live Instructor-Led, and Corporate formats.</p>
      </div>
      ${renderEnquiryForm({ id: `enrol-${course.slug}`, defaultCourse: course.code })}
    </div>
  </section>
  `;

  return renderDocument({
    title: `${course.code}: ${course.title}`.slice(0, 60),
    description: `${course.summary} Duration: ${course.duration}. Level: ${course.level}.`.slice(0, 155),
    canonicalPath: `/courses/${course.slug}/`,
    currentPath: '/courses/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: `${course.code}: ${course.title}`,
        courseCode: course.code,
        description: course.summary,
        educationalLevel: course.level,
        provider: { '@type': 'Organization', name: 'TechClick', sameAs: SITE.contact.website },
      },
    ],
  });
}

export function buildSyllabusHubPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Syllabus & PDFs', href: '/syllabus/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Master Curriculum · Downloadable PDFs</span>
      <h1>Master <span class="text-gradient">Syllabus &amp; PDFs</span></h1>
      <p class="lead">
        Compare all ${COURSES.length} TechClick AI for Work &amp; AI Security courses side by side and download official syllabus PDFs directly.
      </p>

      <div class="table-wrap" style="margin-top:26px;">
        <table>
          <thead>
            <tr>
              <th>Code</th>
              <th>Course Title</th>
              <th>Role / Track</th>
              <th>Level</th>
              <th>Duration</th>
              <th>Syllabus PDF</th>
            </tr>
          </thead>
          <tbody>
            ${COURSES.map(
              (c) => `
            <tr>
              <td class="mono"><strong>${esc(c.code)}</strong></td>
              <td><a href="/courses/${c.slug}/"><strong>${esc(c.title)}</strong></a></td>
              <td><span class="badge">${esc(c.role || 'AI Security')}</span></td>
              <td><span class="badge ${levelBadgeClass(c.level)}">${esc(c.level)}</span></td>
              <td>${esc(c.duration)}</td>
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
    title: 'Need a Tailored AI Syllabus for Your Team?',
    description: 'We customise AI for Work and AI Security tracks for office staff, finance/MIS, NOC/SOC, cloud/infra, and leadership teams.',
    secondaryLabel: 'Explore Free Cheatsheets',
    secondaryHref: '/cheatsheets/',
  })}
  `;

  return renderDocument({
    title: 'Master AI Syllabus & PDF Downloads | TechClick',
    description: 'Download official syllabus PDFs for all 16 TechClick AI for Work and AI Security courses: Office AI, Excel, Network/SOC, Infra/Cloud, Business & OWASP LLM.',
    canonicalPath: '/syllabus/',
    currentPath: '/syllabus/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}
