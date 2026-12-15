// Reusable Component Library for aisec.techclick.in
// One unified component system used across every page — no one-off styling.

import { SITE, PRIMARY_NAV, MORE_NAV, ALL_NAV, whatsappUrl, mailtoUrl, orgJsonLd } from '../data/site.mjs';

export function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function levelBadgeClass(level) {
  const l = String(level || '').toLowerCase();
  if (l.includes('beginner')) return 'badge-beginner';
  if (l.includes('intermediate')) return 'badge-intermediate';
  if (l.includes('capstone')) return 'badge-capstone';
  return 'badge-advanced';
}

export function renderHeader(currentPath = '/') {
  const isCurrent = (href) => (href === '/' ? currentPath === '/' : currentPath.startsWith(href));
  const primaryLinks = PRIMARY_NAV.map(
    (item) =>
      `<a class="nav-link" href="${item.href}"${isCurrent(item.href) ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
  ).join('');

  const moreLinks = MORE_NAV.map(
    (item) =>
      `<a class="nav-link" role="menuitem" href="${item.href}"${isCurrent(item.href) ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
  ).join('');

  const mobileLinks = ALL_NAV.map(
    (item) =>
      `<a class="nav-link" href="${item.href}"${isCurrent(item.href) ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`
  ).join('');

  return `
<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="/" aria-label="${esc(SITE.name)} Home">
      <span class="logo-chip">
        <img src="${SITE.logoPath}" alt="${esc(SITE.logoAlt)}" width="118" height="30" decoding="async" />
      </span>
      <span class="brand-sub">
        <strong>AI Security Academy</strong>
        <span>aisec.techclick.in</span>
      </span>
    </a>

    <nav class="nav-desktop" aria-label="Primary Navigation">
      ${primaryLinks}
      <div class="nav-dropdown" data-dropdown>
        <button class="nav-dropdown-btn" type="button" aria-expanded="false" aria-haspopup="true" data-dropdown-toggle>
          More <span aria-hidden="true">▾</span>
        </button>
        <div class="nav-dropdown-menu" role="menu">
          ${moreLinks}
        </div>
      </div>
    </nav>

    <div class="header-actions">
      <button class="icon-btn" type="button" data-theme-toggle aria-label="Toggle dark and light theme" title="Toggle theme">
        <span data-theme-icon aria-hidden="true">☀</span>
      </button>
      <a class="btn btn-primary btn-sm" href="/enquiry/">Enquire</a>
      <button class="icon-btn mobile-menu-btn" type="button" data-mobile-toggle aria-expanded="false" aria-controls="mobile-nav-drawer" aria-label="Open menu">
        <span aria-hidden="true">☰</span>
      </button>
    </div>
  </div>
  <nav id="mobile-nav-drawer" class="mobile-drawer" aria-label="Mobile Navigation" data-mobile-drawer>
    <div class="container mobile-drawer-grid">
      ${mobileLinks}
    </div>
  </nav>
</header>`;
}

export function renderFooter() {
  const quickLinks = [
    { label: 'Courses (AISEC-101 to 400)', href: '/courses/' },
    { label: 'AI Certifications Guide', href: '/certifications/' },
    { label: 'Master Syllabus & PDFs', href: '/syllabus/' },
    { label: 'AI Attack Simulator (8 Modes)', href: '/simulator/' },
    { label: '25 NovaFin Bank Labs', href: '/labs/' },
    { label: 'Career Roadmaps', href: '/roadmaps/' },
    { label: 'Top 50 Interview Q&A', href: '/interview-qa/' },
    { label: 'AI Security Blog', href: '/blog/' },
  ];
  const serviceLinks = [
    { label: 'Infographics Gallery', href: '/infographics/' },
    { label: 'AI SOC Services (B2B)', href: '/ai-soc-services/' },
    { label: 'Placement Assistance', href: '/placement/' },
    { label: 'Student Support & Tickets', href: '/support/' },
    { label: 'Training Enquiry', href: '/enquiry/' },
  ];

  return `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <a class="brand-link" href="/" style="margin-bottom:14px;">
          <span class="logo-chip">
            <img src="${SITE.logoPath}" alt="${esc(SITE.logoAlt)}" width="118" height="30" loading="lazy" />
          </span>
        </a>
        <p style="color:#E2E8F0;font-weight:600;margin-bottom:6px;">${esc(SITE.orgName)} — ${esc(SITE.shortName)}, ${esc(SITE.location)}</p>
        <p>Hands-on AI &amp; LLM security courses, browser-based AI attack simulators, and 25 guided enterprise labs modeled on NovaFin Bank.</p>
        <ul class="footer-list" style="margin-top:12px;">
          <li>WhatsApp: <a href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">${esc(SITE.contact.whatsappDisplay)}</a></li>
          <li>Email: <a href="${mailtoUrl()}">${esc(SITE.contact.email)}</a></li>
          <li>Website: <a href="${SITE.contact.website}" target="_blank" rel="noopener noreferrer">${esc(SITE.contact.websiteLabel)}</a></li>
        </ul>
        <div class="btn-row" style="margin-top:14px;gap:8px;">
          ${SITE.social
            .map(
              (s) =>
                `<a class="badge" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.label)}">${esc(s.label)}</a>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <h3>Academy Quick Links</h3>
        <ul class="footer-list">
          ${quickLinks.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}
        </ul>
      </div>

      <div>
        <h3>Services &amp; Support</h3>
        <ul class="footer-list">
          ${serviceLinks.map((l) => `<li><a href="${l.href}">${esc(l.label)}</a></li>`).join('')}
        </ul>
      </div>

      <div>
        <h3>TechClick Ecosystem</h3>
        <ul class="footer-list">
          ${SITE.sisterSites
            .map(
              (s) =>
                `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${esc(s.label)}</a> <span style="opacity:.7;">— ${esc(s.name)}</span></li>`
            )
            .join('')}
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© ${SITE.year} ${esc(SITE.orgName)}. All rights reserved.</span>
      <span>Educational AI security training &amp; safe client-side simulators · ${esc(SITE.feesLabel)}</span>
    </div>
  </div>
</footer>`;
}

export function renderFloatingWhatsApp() {
  return `
<div id="ai-chat-widget" class="ai-chat-widget" aria-live="polite">
  <div class="ai-chat-panel" data-chat-panel data-open="false" role="dialog" aria-label="TechClick AI Security Advisor Chat">
    <div class="ai-chat-head">
      <div class="ai-chat-title">
        <strong><span class="ai-chat-dot" aria-hidden="true"></span> AI Security Advisor</strong>
        <span>Instant Answers · WhatsApp Agent Handoff</span>
      </div>
      <div class="ai-chat-head-actions">
        <button class="ai-chat-agent-mini" type="button" data-chat-handoff title="Connect with a live agent on WhatsApp">Live Agent</button>
        <button class="ai-chat-close" type="button" data-chat-close aria-label="Close AI Advisor">&times;</button>
      </div>
    </div>
    <div class="ai-chat-messages" data-chat-messages></div>
    <div class="ai-chat-quick" data-chat-quick>
      <button class="ai-quick-chip" type="button" data-quick-q="Explore Courses">Courses</button>
      <button class="ai-quick-chip" type="button" data-quick-q="AI Attack Simulators">8 Simulators</button>
      <button class="ai-quick-chip" type="button" data-quick-q="25 NovaFin Labs">25 Labs</button>
      <button class="ai-quick-chip" type="button" data-quick-q="AI Certifications">Certifications</button>
      <button class="ai-quick-chip" type="button" data-quick-q="Fees and upcoming batches">Fees &amp; Batches</button>
      <button class="ai-quick-chip ai-quick-chip-wa" type="button" data-quick-q="__WHATSAPP__">💬 Talk to Agent (WhatsApp)</button>
    </div>
    <form class="ai-chat-form" data-chat-form>
      <input type="text" data-chat-input placeholder="Ask about AI courses, labs, certs, or type 'agent'..." aria-label="Ask TechClick AI Advisor" autocomplete="off" />
      <button type="submit">Send</button>
    </form>
  </div>
  <button class="ai-chat-fab" type="button" data-chat-toggle aria-expanded="false" aria-label="Open TechClick AI Advisor Chatbot">
    <span class="ai-chat-dot" aria-hidden="true"></span>
    <span class="ai-chat-fab-label">Ask AI Advisor</span>
  </button>
</div>
<a class="wa-float" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer" aria-label="Chat with TechClick AI Security Academy on WhatsApp">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.8 1.48h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.41ZM12.07 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.62-.24-.37a9.86 9.86 0 0 1-1.52-5.24c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.85-9.91 9.85Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/></svg>
  <span>WhatsApp Us</span>
</a>`;
}

export function renderBreadcrumbs(items) {
  return `
<nav class="breadcrumbs" aria-label="Breadcrumb">
  ${items
    .map((item, idx) =>
      idx === items.length - 1
        ? `<span aria-current="page">${esc(item.label)}</span>`
        : `<a href="${item.href}">${esc(item.label)}</a><span aria-hidden="true">/</span>`
    )
    .join('')}
</nav>`;
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.label,
      item: item.href ? `${SITE.baseUrl}${item.href}` : undefined,
    })),
  };
}

export function renderCourseCard(course) {
  const badgeCls = levelBadgeClass(course.level);
  const roleTag = course.role || 'AI Security';
  const roleSlug = course.roleSlug || 'ai-security';
  const feeText = course.pricePlaceholder ? `Fee: ${course.pricePlaceholder} · Live + Recorded` : SITE.feesLabel;
  return `
<article class="card" data-course-card data-level="${esc(roleSlug)}" data-search="${esc(`${course.code} ${course.title} ${roleTag} ${course.summary} ${course.tools.join(' ')}`.toLowerCase())}">
  <div class="card-meta">
    <span class="badge mono">${esc(course.code)}</span>
    <span class="badge ${badgeCls}">${esc(course.level)}</span>
  </div>
  <h3><a href="/courses/${course.slug}/" style="color:var(--text);">${esc(course.title)}</a></h3>
  <p style="font-size:0.9rem;">${esc(course.summary)}</p>
  <ul class="tag-list">
    <li class="tag">👤 ${esc(roleTag)}</li>
    <li class="tag">⏱ ${esc(course.duration)}</li>
    <li class="tag">📚 ${course.modules.length} Modules</li>
  </ul>
  <div class="card-footer">
    <span class="fee-line">${esc(feeText)}</span>
    <div class="btn-row" style="gap:8px;">
      <a class="btn btn-primary btn-sm" href="/courses/${course.slug}/">View Course</a>
      <a class="btn btn-secondary btn-sm" href="${course.pdfPath}" download>Syllabus PDF</a>
    </div>
  </div>
</article>`;
}

export function renderCertCard(cert) {
  return `
<article class="card" id="${esc(cert.id)}">
  <div class="card-meta">
    <span class="badge mono">${esc(cert.code)}</span>
    <span class="badge badge-verify">Verify current details on official site</span>
  </div>
  <h3>${esc(cert.name)}</h3>
  <p style="font-size:0.88rem;"><strong>Focus:</strong> ${esc(cert.focus)}</p>
  <p style="font-size:0.9rem;">${esc(cert.whatItIs)}</p>
  <p style="font-size:0.86rem;"><strong>Who it’s for:</strong> ${esc(cert.whoItIsFor)}</p>
  <p style="font-size:0.86rem;"><strong>Prerequisites:</strong> ${esc(cert.prerequisites)}</p>
  <p style="font-size:0.86rem;"><strong>Exam format:</strong> ${esc(cert.examFormat)}</p>
  <div>
    <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">Key Domains:</strong>
    <ul style="margin:0;padding-left:18px;font-size:0.85rem;color:var(--text-subtle);">
      ${cert.domains.map((d) => `<li>${esc(d)}</li>`).join('')}
    </ul>
  </div>
  <div>
    <strong style="font-size:0.84rem;display:block;margin-bottom:6px;">Mapped TechClick Courses:</strong>
    <div class="tag-list">
      ${cert.mappedCourses.map((c) => `<a class="tag" href="/courses/${c.toLowerCase()}/">${esc(c)}</a>`).join('')}
    </div>
  </div>
  <div class="card-footer">
    <div class="btn-row" style="gap:8px;">
      <a class="btn btn-secondary btn-sm" href="${cert.officialUrl}" target="_blank" rel="noopener noreferrer">Official Site ↗</a>
      <a class="btn btn-primary btn-sm" href="https://exam.techclick.in" target="_blank" rel="noopener noreferrer">Practice Tests ↗</a>
    </div>
  </div>
</article>`;
}

export function renderLabCard(lab) {
  return `
<article class="card">
  <div class="card-meta">
    <span class="badge mono">LAB-${String(lab.num).padStart(2, '0')}</span>
    <span class="badge ${levelBadgeClass(lab.difficulty)}">${esc(lab.difficulty)}</span>
  </div>
  <h3><a href="${lab.href || '/labs/'}" style="color:var(--text);">${esc(lab.title)}</a></h3>
  <p style="font-size:0.88rem;">${esc(lab.summary)}</p>
  <div class="card-footer">
    <span class="tag">⏱ ${esc(lab.time || '45–60 min')}</span>
  </div>
</article>`;
}

export function renderBlogCard(post) {
  return `
<article class="card">
  <div class="card-meta">
    <span class="badge">${esc(post.category)}</span>
    <span class="tag">${esc(post.readTime || '7 min read')}</span>
  </div>
  <h3><a href="${post.href || '/blog/'}" style="color:var(--text);">${esc(post.title)}</a></h3>
  <p style="font-size:0.88rem;">${esc(post.summary)}</p>
</article>`;
}

export function renderCtaBand({ eyebrow = 'Ready to Start?', title, description, primaryLabel = 'Ping on WhatsApp for Fees', primaryHref = whatsappUrl(), secondaryLabel = 'Explore All Courses', secondaryHref = '/courses/' }) {
  const isExt = primaryHref.startsWith('http');
  return `
<section class="section">
  <div class="container">
    <div class="cta-band">
      <div style="max-width:66ch;">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h2 style="margin-bottom:8px;">${esc(title)}</h2>
        <p style="margin-bottom:0;">${esc(description)}</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-whatsapp" href="${primaryHref}"${isExt ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(primaryLabel)}</a>
        <a class="btn btn-secondary" href="${secondaryHref}">${esc(secondaryLabel)}</a>
      </div>
    </div>
  </div>
</section>`;
}

export function renderAccordion(items, idPrefix = 'acc') {
  return `
<div class="accordion" data-accordion>
  ${items
    .map(
      (item, i) => `
  <div class="accordion-item" data-accordion-item${i === 0 ? ' data-open="true"' : ''}>
    <button class="accordion-trigger" type="button" aria-expanded="${i === 0 ? 'true' : 'false'}" aria-controls="${idPrefix}-${i}">
      <span>${esc(item.title)}</span>
      <span aria-hidden="true">${i === 0 ? '−' : '+'}</span>
    </button>
    <div id="${idPrefix}-${i}" class="accordion-panel">
      ${item.bodyHtml}
    </div>
  </div>`
    )
    .join('')}
</div>`;
}

export function renderSimulatorShell({ id, title, subtitle, owaspTags = [], atlasTags = [], bodyHtml = '' }) {
  return `
<section class="sim-shell" id="${esc(id)}">
  <div class="sim-shell-head">
    <div>
      <h2 style="font-size:1.25rem;margin-bottom:4px;">${esc(title)}</h2>
      <p style="margin:0;font-size:0.88rem;color:var(--text-muted);">${esc(subtitle)}</p>
    </div>
    <div class="tag-list">
      ${owaspTags.map((t) => `<span class="badge">${esc(t)}</span>`).join('')}
      ${atlasTags.map((t) => `<span class="badge mono">${esc(t)}</span>`).join('')}
    </div>
  </div>
  <div class="sim-shell-body">${bodyHtml}</div>
</section>`;
}

export function renderEnquiryForm({ id = 'training-enquiry-form', defaultCourse = '' } = {}) {
  return `
<form id="${esc(id)}" class="card" data-enquiry-form novalidate>
  <div class="card-meta">
    <h3 style="margin:0;">Training Enquiry &amp; Voice Recording</h3>
    <span class="badge">${esc(SITE.feesLabel)}</span>
  </div>
  <p style="font-size:0.86rem;margin-bottom:4px;">Submit directly with an optional voice note or audio/video recording — routed immediately to our TechClick email &amp; admin desk, or open WhatsApp.</p>
  <div class="hp-field" aria-hidden="true">
    <label for="${esc(id)}-website">Leave blank</label>
    <input id="${esc(id)}-website" name="website" type="text" tabindex="-1" autocomplete="off" />
  </div>
  <div class="form-grid form-grid-2">
    <div class="field">
      <label for="${esc(id)}-name">Full Name *</label>
      <input id="${esc(id)}-name" name="name" type="text" required placeholder="e.g., Aarav Sharma" />
    </div>
    <div class="field">
      <label for="${esc(id)}-phone">WhatsApp / Phone *</label>
      <input id="${esc(id)}-phone" name="phone" type="tel" required placeholder="+91-XXXXXXXXXX" />
    </div>
    <div class="field">
      <label for="${esc(id)}-email">Email *</label>
      <input id="${esc(id)}-email" name="email" type="email" required placeholder="you@company.com" />
    </div>
    <div class="field">
      <label for="${esc(id)}-course">Course / Track</label>
      <select id="${esc(id)}-course" name="course">
        <option value="Full AI Security Track (AISEC-101 to 400)">Full AI Security Track (AISEC-101 to 400)</option>
        <option value="AISEC-101 & 102 (Foundations & OWASP/ATLAS)"${defaultCourse === 'AISEC-101' || defaultCourse === 'AISEC-102' ? ' selected' : ''}>AISEC-101 &amp; 102 (Foundations &amp; OWASP/ATLAS)</option>
        <option value="AISEC-201 to 204 (Prompt, RAG, Agentic/MCP, Supply Chain)"${/^AISEC-2/.test(defaultCourse) ? ' selected' : ''}>AISEC-201 to 204 (Prompt, RAG, Agentic/MCP, Supply Chain)</option>
        <option value="AISEC-301 to 304 (Red Team, AI SOC, GRC, Cloud Controls)"${/^AISEC-3/.test(defaultCourse) ? ' selected' : ''}>AISEC-301 to 304 (Red Team, AI SOC, GRC, Cloud Controls)</option>
        <option value="AISEC-400 Capstone & Certification Prep"${defaultCourse === 'AISEC-400' ? ' selected' : ''}>AISEC-400 Capstone &amp; Certification Prep</option>
        <option value="AIW-01: AI for Everyone at Work"${defaultCourse === 'AIW-01' ? ' selected' : ''}>AIW-01: AI for Everyone at Work (Non-Technical)</option>
        <option value="AIW-02: AI for Excel & Data Professionals"${defaultCourse === 'AIW-02' ? ' selected' : ''}>AIW-02: AI for Excel &amp; Data Professionals</option>
        <option value="AIW-03: AI for Network & Security Operations (NOC/SOC)"${defaultCourse === 'AIW-03' ? ' selected' : ''}>AIW-03: AI for Network &amp; Security Ops (NOC/SOC)</option>
        <option value="AIW-04: AI for Infrastructure & Cloud Automation"${defaultCourse === 'AIW-04' ? ' selected' : ''}>AIW-04: AI for Infrastructure &amp; Cloud Automation</option>
        <option value="AIW-05: AI Business Transformation (Migrate to AI)"${defaultCourse === 'AIW-05' ? ' selected' : ''}>AIW-05: AI Business Transformation</option>
        <option value="Corporate / Team AI Training">Corporate / Team AI Training</option>
      </select>
    </div>
  </div>
  <div class="field">
    <label for="${esc(id)}-mode">Preferred Learning Mode</label>
    <select id="${esc(id)}-mode" name="mode">
      <option value="Live Instructor-Led Batch">Live Instructor-Led Batch</option>
      <option value="Self-Paced + Doubt Sessions">Self-Paced + Doubt Sessions</option>
      <option value="Corporate Team Training">Corporate Team Training</option>
    </select>
  </div>
  <div class="field">
    <label for="${esc(id)}-notes">Your Background / Questions</label>
    <textarea id="${esc(id)}-notes" name="notes" rows="3" placeholder="Tell us your current role (e.g., Office, Excel, Network/SOC, Infra/Cloud, Business Owner) and what you want to learn or automate..."></textarea>
  </div>
  <div class="field" style="padding:12px 14px;border-radius:10px;border:1px solid var(--border-strong);background:var(--bg-elevated);" data-rec-box>
    <label style="margin-bottom:4px;">🎙 Attach Voice Note or Recording (Optional · Max 15 MB)</label>
    <div class="btn-row" style="gap:8px;">
      <button class="btn btn-secondary btn-sm" type="button" data-rec-toggle>🎙 Record Voice Note</button>
      <span class="mono" data-rec-timer style="font-size:0.78rem;color:var(--cyan-light);"></span>
      <button class="btn btn-secondary btn-sm" type="button" data-rec-clear style="display:none;">✕ Clear</button>
    </div>
    <audio controls data-rec-preview style="display:none;width:100%;margin-top:8px;height:36px;"></audio>
    <div style="margin-top:8px;">
      <label for="${esc(id)}-file" style="font-size:0.78rem;font-weight:500;color:var(--text-muted);display:block;margin-bottom:4px;">Or upload an existing audio/video recording (MP3, WAV, M4A, WEBM, MP4):</label>
      <input id="${esc(id)}-file" name="recording" type="file" accept="audio/*,video/mp4,video/webm" data-rec-file style="font-size:0.82rem;padding:6px;" />
    </div>
  </div>
  <div class="btn-row">
    <button class="btn btn-primary" type="submit" data-channel="api">Submit Enquiry &amp; Recording</button>
    <button class="btn btn-whatsapp" type="submit" data-channel="whatsapp">Send via WhatsApp</button>
  </div>
  <p data-form-status role="status" aria-live="polite" style="font-size:0.84rem;margin:0;min-height:1.2em;color:var(--cyan-light);"></p>
</form>`;
}

export function renderDocument({
  title,
  description,
  canonicalPath = '/',
  currentPath = '/',
  bodyHtml,
  jsonLd = [],
  extraScripts = [],
}) {
  const canonicalUrl = `${SITE.baseUrl}${canonicalPath}`;
  const fullTitle = title.includes(SITE.name) ? title : `${title} | ${SITE.name}`;
  const schemas = [orgJsonLd(), ...jsonLd];

  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="en-IN" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}" />
  <meta name="theme-color" content="#050816" />

  <!-- Open Graph & Twitter -->
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${esc(SITE.name)}" />
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:image" content="${SITE.baseUrl}/img/ai-security-hero.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${SITE.baseUrl}/img/ai-security-hero.jpg" />

  <link rel="icon" href="/favicon.ico" sizes="any" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />

  <link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/fonts/inter-600.woff2" as="font" type="font/woff2" crossorigin />
  <script>(function(){try{var t=localStorage.getItem('aisec-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();</script>
  <link rel="stylesheet" href="/assets/design-system.css?v=20261215d" />
  <script type="application/ld+json">${JSON.stringify(schemas)}</script>
  <script defer src="${SITE.statsScript}"></script>
</head>
<body>
  <canvas id="ai-neural-bg" aria-hidden="true"></canvas>
  <div class="ai-aurora" aria-hidden="true"></div>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${renderHeader(currentPath)}
  <main id="main-content">
    ${bodyHtml}
  </main>
  ${renderFooter()}
  ${renderFloatingWhatsApp()}
  <script defer src="/assets/app.js?v=20261215f"></script>
  <script defer src="/assets/ai-bg.js?v=20261215c"></script>
  <script defer src="/assets/ai-chat.js?v=20261215c"></script>
  ${extraScripts.map((src) => `<script defer src="${src}"></script>`).join('\n  ')}
</body>
</html>`;
}
