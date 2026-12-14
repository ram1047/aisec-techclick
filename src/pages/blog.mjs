// Blog Index (30 Posts) + Individual SEO Blog Post Renderer
import { SITE } from '../data/site.mjs';
import { COURSES } from '../data/courses.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderAccordion,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

function renderPostDiagramSvg(post) {
  const nodes = (post.diagramNodes && post.diagramNodes.length === 4)
    ? post.diagramNodes
    : ['Untrusted Input / Source', 'AI Gateway & Guardrails', 'LLM / RAG / Scoped Tools', 'SIEM / AI SOC Telemetry'];
  const colors = ['#7C3AED', '#2563EB', '#0891B2', '#06B6D4'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 175" width="760" height="175" role="img" aria-label="${esc(post.diagramCaption || post.title)}" style="width:100%;height:auto;border-radius:12px;border:1px solid var(--border);background:#0B1324;">
    <rect width="760" height="175" fill="#0B1324"/>
    ${nodes
      .map((label, i) => {
        const x = 18 + i * 186;
        const arrow = i < 3 ? `<line x1="${x + 166}" y1="84" x2="${x + 184}" y2="84" stroke="#22D3EE" stroke-width="2"/><polygon points="${x + 184},84 ${x + 178},79 ${x + 178},89" fill="#22D3EE"/>` : '';
        return `<rect x="${x}" y="46" width="166" height="76" rx="10" fill="#13203A" stroke="${colors[i]}" stroke-width="1.6"/>
        <text x="${x + 83}" y="76" text-anchor="middle" fill="#22D3EE" font-family="JetBrains Mono,monospace" font-size="10">STAGE 0${i + 1}</text>
        <text x="${x + 83}" y="98" text-anchor="middle" fill="#F1F5F9" font-family="Inter,Arial,sans-serif" font-size="11.5" font-weight="600">${esc(label.length > 22 ? label.slice(0, 21) + '…' : label)}</text>
        ${arrow}`;
      })
      .join('')}
    <text x="18" y="156" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="10.5">Architecture Flow: ${esc(post.diagramCaption || post.title)} · aisec.techclick.in</text>
  </svg>`;
}

export function buildBlogIndexPage(allPosts) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog/' },
  ];
  const categories = [...new Set(allPosts.map((p) => p.category))];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">${allPosts.length} Practical Guides · AI for Work &amp; AI Security</span>
      <h1>TechClick <span class="text-gradient">AI &amp; Security Blog</span></h1>
      <p class="lead">
        Plain-English guides for working professionals, Excel/MIS teams, network &amp; SOC engineers, infra/cloud teams, and business owners — each linked directly to its course, browser simulator, and A4 PDF cheatsheet.
      </p>

      <div class="filter-bar" style="margin-top:22px;">
        <button class="filter-btn" type="button" data-course-filter="all" aria-pressed="true">All (${allPosts.length})</button>
        ${categories.map((c) => `<button class="filter-btn" type="button" data-course-filter="${esc(c.toLowerCase())}" aria-pressed="false">${esc(c)}</button>`).join('')}
        <input class="search-input" type="search" data-course-search placeholder="Search articles (OWASP, MCP, RAG, garak, DPDP, SecAI+)..." aria-label="Search blog posts" />
      </div>
      <p data-course-count style="font-size:0.84rem;color:var(--text-muted);margin-bottom:18px;">${allPosts.length} of ${allPosts.length} articles shown</p>

      <div class="grid grid-3">
        ${allPosts
          .map(
            (p) => `
        <article class="card" data-course-card data-level="${esc(p.category.toLowerCase())}" data-search="${esc(`${p.title} ${p.summary} ${p.category}`.toLowerCase())}">
          <div class="card-meta">
            <span class="badge">${esc(p.category)}</span>
            <span class="tag">${esc(p.readTime || '8 min read')}</span>
          </div>
          <h3><a href="/blog/${p.slug}/" style="color:var(--text);">${esc(p.title)}</a></h3>
          <p style="font-size:0.86rem;">${esc(p.summary)}</p>
          <div class="card-footer">
            <span style="font-size:0.78rem;color:var(--text-muted);">By ${esc(p.author || 'TechClick AI Security Team')} · ${esc(p.date)}</span>
            <a class="btn btn-secondary btn-sm" href="/blog/${p.slug}/">Read Full Guide →</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Go From Reading to Hands-On Labs',
    title: 'Practice Every Concept in Our 8 Simulators & 25 NovaFin Labs',
    description: 'Pair these guides with interactive attacks, guardrail engineering, and instructor-led cohorts.',
    secondaryLabel: 'Try AI Attack Simulator →',
    secondaryHref: '/simulator/',
  })}
  `;

  return renderDocument({
    title: 'AI & Security Blog — Practical Guides | TechClick',
    description: '42 practical guides by TechClick on AI at work, Excel AI, NOC/SOC troubleshooting, prompt injection, OWASP LLM, AI agents, AIOps & small business AI ROI.',
    canonicalPath: '/blog/',
    currentPath: '/blog/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildBlogPostPage(post, allPosts) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog/' },
    { label: post.title, href: `/blog/${post.slug}/` },
  ];

  const relatedCourses = (post.relatedCourses || [])
    .map((code) => COURSES.find((c) => c.code === code))
    .filter(Boolean);

  const otherPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const faqAccordions = (post.faqs || []).map((f) => ({
    title: f.q,
    bodyHtml: `<p style="margin:0;">${esc(f.a)}</p>`,
  }));

  const bodyHtml = `
  <article class="section">
    <div class="container" style="max-width:920px;">
      ${renderBreadcrumbs(crumbs)}
      <div class="btn-row" style="margin-bottom:12px;gap:8px;">
        <span class="badge">${esc(post.category)}</span>
        <span class="tag">${esc(post.readTime || '8 min read')}</span>
        <span class="tag">Published ${esc(post.date)}</span>
      </div>
      <h1>${esc(post.title)}</h1>
      <p class="lead">${esc(post.summary)}</p>
      <p style="font-size:0.86rem;color:var(--text-muted);">Author: <strong>${esc(post.author || 'TechClick AI Security Team')}</strong> · TechClick Infosec Pvt Ltd, Lucknow, India</p>

      <!-- TL;DR -->
      <div class="card" style="margin:24px 0;border-color:rgba(6,182,212,0.45);">
        <h2 style="font-size:1.1rem;margin-bottom:6px;">TL;DR — Key Takeaways</h2>
        <ul style="margin:0;padding-left:20px;line-height:1.75;color:var(--text-subtle);">
          ${(post.tldr || []).map((t) => `<li>${esc(t)}</li>`).join('')}
        </ul>
      </div>

      <!-- Table of Contents -->
      <nav class="card" aria-label="Table of contents" style="margin-bottom:26px;">
        <h2 style="font-size:1.05rem;margin-bottom:6px;">Table of Contents</h2>
        <ol style="margin:0;padding-left:20px;line-height:1.8;font-size:0.9rem;">
          ${(post.sections || []).map((s) => `<li><a href="#${esc(s.id)}">${esc(s.heading)}</a></li>`).join('')}
          <li><a href="#faq">Frequently Asked Questions</a></li>
        </ol>
      </nav>

      <!-- Architecture Diagram -->
      <figure style="margin:0 0 28px;">
        ${renderPostDiagramSvg(post)}
        <figcaption style="font-size:0.82rem;color:var(--text-muted);margin-top:8px;">Figure: ${esc(post.diagramCaption || post.title)}</figcaption>
      </figure>

      <!-- Article Sections -->
      ${(post.sections || [])
        .map(
          (sec) => `
      <section id="${esc(sec.id)}" style="margin-bottom:30px;">
        <h2>${esc(sec.heading)}</h2>
        ${(sec.paragraphs || []).map((para) => `<p>${esc(para)}</p>`).join('')}
        ${sec.bullets && sec.bullets.length ? `<ul style="padding-left:22px;line-height:1.8;color:var(--text-subtle);">${sec.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
      </section>`
        )
        .join('')}

      <!-- Hands-On Practice Callout -->
      <div class="cta-band" style="margin:32px 0;">
        <div>
          <span class="eyebrow">Hands-On Practice</span>
          <h3 style="margin-bottom:6px;">Master This Topic in the NovaFin Bank Lab &amp; Simulator</h3>
          <p style="margin:0;font-size:0.9rem;">
            ${relatedCourses.length ? `Covered in: ${relatedCourses.map((c) => `${c.code} (${c.title})`).join(' · ')}. ` : ''}
            ${esc(SITE.feesLabel)}.
          </p>
        </div>
        <div class="btn-row">
          ${relatedCourses.map((c) => `<a class="btn btn-primary btn-sm" href="/courses/${c.slug}/">Course: ${esc(c.code)} →</a>`).join('')}
          ${post.relatedSimulator ? `<a class="btn btn-secondary btn-sm" href="${post.relatedSimulator}">Simulator: ${esc(post.relatedSimulatorLabel || 'Try Now')} →</a>` : `<a class="btn btn-secondary btn-sm" href="/simulators/">Try Simulators →</a>`}
          ${post.relatedCheatsheet ? `<a class="btn btn-secondary btn-sm" href="${post.relatedCheatsheet}">Cheatsheet: ${esc(post.relatedCheatsheetLabel || 'Download PDF')}</a>` : ''}
          ${post.relatedInfographic ? `<a class="btn btn-secondary btn-sm" href="${post.relatedInfographic}">Infographic →</a>` : ''}
          ${post.relatedLab ? `<a class="btn btn-secondary btn-sm" href="${post.relatedLab}">Open Lab</a>` : ''}
        </div>
      </div>

      <!-- FAQs -->
      <section id="faq" style="margin-top:36px;">
        <h2>Frequently Asked Questions</h2>
        ${renderAccordion(faqAccordions, `faq-${post.slug}`)}
      </section>
    </div>
  </article>

  <section class="section section-alt">
    <div class="container">
      <h2>More From the AI Security Blog</h2>
      <div class="grid grid-3" style="margin-top:16px;">
        ${otherPosts
          .map(
            (p) => `
        <article class="card">
          <span class="badge">${esc(p.category)}</span>
          <h3 style="font-size:1.02rem;"><a href="/blog/${p.slug}/" style="color:var(--text);">${esc(p.title)}</a></h3>
          <p style="font-size:0.85rem;margin:0;">${esc(p.summary)}</p>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>
  `;

  return renderDocument({
    title: (post.seoTitle || post.title).slice(0, 60),
    description: (post.seoDescription || post.summary).slice(0, 155),
    canonicalPath: `/blog/${post.slug}/`,
    currentPath: '/blog/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.summary,
        datePublished: post.date,
        dateModified: post.date,
        author: { '@type': 'Organization', name: post.author || 'TechClick AI Security Team' },
        publisher: { '@id': `${SITE.baseUrl}/#organization` },
        mainEntityOfPage: `${SITE.baseUrl}/blog/${post.slug}/`,
      },
      ...(post.faqs && post.faqs.length
        ? [
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: post.faqs.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            },
          ]
        : []),
    ],
  });
}
