import { SITE } from '../data/site.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderEnquiryForm,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export const PHASE_STUBS = [
  {
    path: '/simulator/',
    title: 'AI Attack Simulator (8 Interactive Browser Modules)',
    phase: 'Phase 2 & Phase 3',
    description: 'Safe client-side browser simulators for Prompt Injection, Indirect Injection, RAG Poisoning, Agent Tool Abuse, MCP Tool Poisoning, Guardrail Builder, AI SOC Triage, and Red vs Blue.',
    items: [
      'Phase 2: Prompt Injection Playground (7 levels), Indirect Injection via Docs, RAG Poisoning Simulator, Agent Tool-Abuse Simulator',
      'Phase 3: MCP Server Trust Simulator, Guardrail Builder, AI SOC Triage Simulator, Red vs Blue Mode',
    ],
  },
  {
    path: '/labs/',
    title: '25 Guided NovaFin Bank AI Security Labs',
    phase: 'Phase 2 & Phase 3',
    description: 'Story-driven hands-on labs following NovaFin Bank from AI asset discovery and threat modeling through prompt injection, RAG, MCP, garak/PyRIT/promptfoo, AI SOC, cloud guardrails, SASE, NIST AI RMF, ISO 42001, and capstone.',
    items: [
      'Phase 2: Labs 01–10 (Discovery, Threat Model, Prompt/Indirect Injection, Jailbreaks, Data Leakage, RAG Poisoning, Vector ACLs, LLM XSS, Excessive Agency)',
      'Phase 3: Labs 11–25 (MCP Tool Poisoning, Pickle/AI-BOM, garak, PyRIT, promptfoo, Guardrails, SIEM/IR, Cloud/SASE/WAF, NIST AI RMF, ISO 42001, Capstone)',
    ],
  },
  {
    path: '/roadmaps/',
    title: 'AI Security Career Roadmaps (3 / 6 / 12-Month)',
    phase: 'Phase 3',
    description: 'Step-by-step transition plans for Network Security Engineers, SOC Analysts, Developers, Cloud Engineers, Freshers, and GRC Professionals.',
    items: ['6 visual role-based transition tracks mapped to AISEC courses, NovaFin labs, and certifications.'],
  },
  {
    path: '/interview-qa/',
    title: 'Top 50 AI Security Interview Questions & Answers',
    phase: 'Phase 3',
    description: 'Grouped accordion of 50 plain-English Q&As across fundamentals, LLM attacks, agentic/MCP, RAG, red teaming, SOC, governance, and scenarios with Fresher/Experienced tags.',
    items: ['50 structured interview Q&As with search, category filter, and FAQPage JSON-LD schema.'],
  },
  {
    path: '/blog/',
    title: 'TechClick AI Security Blog (30 Deep-Dive Guides)',
    phase: 'Phase 4',
    description: '30 original 1,200–1,800 word technical guides on OWASP LLM/Agentic 2026, MCP security, RAG poisoning, AI SOC, Shadow AI in India, NIST AI RMF, ISO 42001, EU AI Act, and DPDP Act.',
    items: ['Each article includes TL;DR, Table of Contents, architecture diagram, FAQPage schema, and related course CTAs.'],
  },
  {
    path: '/infographics/',
    title: '20 Downloadable AI Security Infographics',
    phase: 'Phase 4',
    description: '20 code-built SVG/HTML infographics with TechClick branding, downloadable PNG export, and LinkedIn sharing.',
    items: ['AI Attack Kill Chain, OWASP LLM 2026 & Agentic Top 10 one-pagers, RAG attack surface, Agent permission model, AI SOC workflow, Governance stack, and Cert comparison.'],
  },
  {
    path: '/ai-soc-services/',
    title: 'Enterprise AI SOC & Red Teaming Services (B2B)',
    phase: 'Phase 4',
    description: 'Enterprise AI security assessments, LLM/agent red teaming, AI SOC monitoring setup, guardrail engineering, Shadow-AI discovery, and NIST AI RMF / ISO 42001 readiness.',
    items: ['Includes process timeline, deliverables, fictional sample report preview, and Book-a-Call enquiry.'],
  },
  {
    path: '/placement/',
    title: 'AI Security Placement Assistance',
    phase: 'Phase 4',
    description: 'Resume & LinkedIn coaching, mock technical interviews, referral support, job role skills matrices, and NovaFin capstone portfolio guidance.',
    items: ['Covers AI Security Engineer, AI Red Teamer, AI SOC Analyst, AI GRC Analyst, and LLM AppSec Engineer roles (placement assistance — never guaranteed jobs).'],
  },
  {
    path: '/support/',
    title: 'Student Support & Corporate Training Desk',
    phase: 'Phase 4',
    description: 'Doubt sessions, lab troubleshooting, WhatsApp/Telegram peer community, FAQs, and support ticket form with honeypot & rate limiting.',
    items: ['Direct access to Lucknow support desk via WhatsApp and email.'],
  },
];

export function buildStubPage(stub) {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: stub.title, href: stub.path },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Scheduled in ${esc(stub.phase)}</span>
      <h1>${esc(stub.title)}</h1>
      <p class="lead">${esc(stub.description)}</p>
      <div class="card" style="margin-top:22px;">
        <h3>What’s Coming on This Page</h3>
        <ul style="margin:0;padding-left:20px;line-height:1.8;color:var(--text-subtle);">
          ${stub.items.map((i) => `<li>${esc(i)}</li>`).join('')}
        </ul>
        <div class="btn-row" style="margin-top:14px;">
          <a class="btn btn-primary btn-sm" href="/courses/">Explore Courses Now</a>
          <a class="btn btn-secondary btn-sm" href="/certifications/">Certifications Guide</a>
          <a class="btn btn-secondary btn-sm" href="/syllabus/">Download Syllabus PDFs</a>
        </div>
      </div>
    </div>
  </section>
  ${renderCtaBand({
    eyebrow: 'Early Access & Live Cohorts',
    title: 'Want Early Access or Batch Details?',
    description: 'Ping our Lucknow training desk on WhatsApp or email to reserve a seat or request corporate training.',
  })}
  `;

  return renderDocument({
    title: stub.title,
    description: stub.description,
    canonicalPath: stub.path,
    currentPath: stub.path,
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildEnquiryPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Training Enquiry', href: '/enquiry/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        ${renderBreadcrumbs(crumbs)}
        <span class="eyebrow">Lucknow Training Desk</span>
        <h1>Training &amp; <span class="text-gradient">Fees Enquiry</span></h1>
        <p class="lead">
          Reach TechClick Infosec Pvt Ltd for live batch schedules, self-paced lab access, corporate AI security workshops, or certification mentorship. <strong>${esc(SITE.feesLabel)}.</strong>
        </p>
        <div class="card" style="margin-top:20px;">
          <h3>Direct Contact</h3>
          <ul style="margin:0;padding-left:20px;line-height:1.85;color:var(--text-subtle);">
            <li><strong>Organization:</strong> ${esc(SITE.orgName)} — ${esc(SITE.shortName)}, ${esc(SITE.location)}</li>
            <li><strong>WhatsApp:</strong> ${esc(SITE.contact.whatsappDisplay)}</li>
            <li><strong>Email:</strong> ${esc(SITE.contact.email)}</li>
            <li><strong>Website:</strong> <a href="${SITE.contact.website}" target="_blank" rel="noopener noreferrer">${esc(SITE.contact.websiteLabel)}</a></li>
          </ul>
        </div>
      </div>
      ${renderEnquiryForm({ id: 'page-enquiry-form' })}
    </div>
  </section>
  `;

  return renderDocument({
    title: 'Training Enquiry & Fees',
    description: 'Enquire about TechClick AI Security Academy courses (AISEC-101 to AISEC-400), upcoming live cohorts, corporate training, and fees via WhatsApp or email.',
    canonicalPath: '/enquiry/',
    currentPath: '/enquiry/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildNotFoundPage() {
  const bodyHtml = `
  <section class="section">
    <div class="container" style="text-align:center;max-width:640px;">
      <span class="eyebrow">404 · Page Not Found</span>
      <h1>We Couldn’t Find That Page</h1>
      <p class="lead" style="margin:0 auto 24px;">The route you requested doesn’t exist on aisec.techclick.in. Explore our courses, certifications, or home page below.</p>
      <div class="btn-row" style="justify-content:center;">
        <a class="btn btn-primary" href="/">Go to Home</a>
        <a class="btn btn-secondary" href="/courses/">Explore Courses</a>
        <a class="btn btn-secondary" href="/certifications/">Certifications</a>
      </div>
    </div>
  </section>`;

  return renderDocument({
    title: 'Page Not Found (404)',
    description: 'Page not found on TechClick AI Security Academy (aisec.techclick.in).',
    canonicalPath: '/404.html',
    currentPath: '/',
    bodyHtml,
  });
}
