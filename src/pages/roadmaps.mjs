// 6 Role-Based 3 / 6 / 12-Month AI Security Career Roadmaps
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

const ROADMAPS = [
  {
    id: 'network-to-aisec',
    title: 'Network-Security Engineer → AI Security Engineer',
    persona: 'Firewall, Zscaler/SASE, Proxy, VPN, or WAF engineers',
    analogy: 'You already understand trust boundaries, egress DLP, and proxy inspection — AI security applies those instincts to LLM gateways, Shadow AI, and MCP traffic.',
    m3: ['Complete AISEC-101 & AISEC-102 (LLM basics + OWASP LLM/Agentic 2026)', 'Finish NovaFin Labs 01–06 (AI asset discovery, threat modeling, prompt injection)', 'Master SASE Shadow-AI discovery & DLP coaching policies (Lab 21)'],
    m6: ['Complete AISEC-201, AISEC-203 & AISEC-304 (Guardrails, MCP, Cloud & Edge AI Gateways)', 'Deploy Cloudflare AI Gateway / Firewall for AI & Prisma AIRS patterns (Labs 17, 20, 22)', 'Pass all 8 TechClick AI Attack Simulators'],
    m12: ['Complete AISEC-302 & AISEC-400 Capstone', 'Earn CompTIA SecAI+ (CY0-001)', 'Lead enterprise AI Gateway, Shadow-AI SASE & zero-trust agent architecture'],
    certs: ['CompTIA SecAI+ (CY0-001)', 'CAISP'],
  },
  {
    id: 'soc-to-aisoc',
    title: 'SOC Analyst → AI SOC Engineer',
    persona: 'SOC L1/L2 analysts, SIEM detection engineers, incident responders',
    analogy: 'Move from triaging classic endpoint alerts to detecting prompt injection bursts, canary leaks, poisoned RAG chunks, and rogue agent tool calls.',
    m3: ['Complete AISEC-101 & AISEC-102 (OWASP LLM/ASI + MITRE ATLAS mapping)', 'Complete Labs 01–06 & Simulator 07 (AI SOC Triage — 600/600)', 'Learn safe "AI for SOC" copilot triage without leaking SIEM PII'],
    m6: ['Complete AISEC-302 (AI SOC) & AISEC-201/203', 'Build privacy-safe AI gateway telemetry schemas & 4 SIEM detection rules (Labs 17–19)', 'Run NovaFin AI Incident Response Playbook drills'],
    m12: ['Complete AISEC-301 (Red Teaming with garak/PyRIT) & AISEC-400 Capstone', 'Earn CompTIA SecAI+ (CY0-001)', 'Own SOC-for-AI detection engineering & AI IR runbooks'],
    certs: ['CompTIA SecAI+ (CY0-001)', 'ISACA AAISM (for SOC leads)'],
  },
  {
    id: 'dev-to-aiappsec',
    title: 'Developer → AI AppSec Engineer',
    persona: 'Backend, full-stack, Python/Node, or classic AppSec engineers',
    analogy: 'You already know parameterized queries and RBAC — now apply them to RAG pre-retrieval ACLs, output sanitization, least-privilege agent tools, and CI red-teaming.',
    m3: ['Complete AISEC-102, AISEC-201 & AISEC-202 (Prompt/Indirect Injection, RAG & Vector ACLs)', 'Complete Labs 03–09 (including LLM XSS & pre-filtered vector DB RBAC)', 'Master Simulators 01–04'],
    m6: ['Complete AISEC-203, AISEC-204 & AISEC-301 (Agentic/MCP, Supply Chain, promptfoo CI)', 'Embed promptfoo security gates & Safetensors/ModelScan checks into GitHub Actions (Labs 10–16)', 'Build an automated CycloneDX AI-BOM pipeline'],
    m12: ['Complete AISEC-400 Capstone & publish sanitized security architecture write-ups', 'Earn CAISP or CompTIA SecAI+', 'Own secure-by-design LLM/agent frameworks across engineering orgs'],
    certs: ['CAISP', 'CompTIA SecAI+ (CY0-001)'],
  },
  {
    id: 'cloud-to-aicloud',
    title: 'Cloud Engineer → AI Cloud Security Architect',
    persona: 'AWS, Azure, GCP cloud security & DevSecOps engineers',
    analogy: 'Extend cloud IAM, KMS, and VPC boundaries to Azure AI Content Safety, AWS Bedrock Guardrails, Google Model Armor, and private model registries.',
    m3: ['Complete AISEC-101, AISEC-102 & AISEC-204 (Foundations, Threat Landscape, Model Supply Chain)', 'Complete Labs 01, 02, 12, 13 (Asset discovery, ModelScan, AI-BOM)'],
    m6: ['Complete AISEC-304 & AISEC-202/203 (Cloud Guardrails, RAG IAM, Agent OAuth2 Scopes)', 'Benchmark Azure Content Safety, AWS Bedrock Guardrails & Google Model Armor (Labs 20–22)'],
    m12: ['Complete AISEC-302, AISEC-303 & AISEC-400 Capstone', 'Earn CompTIA SecAI+ (CY0-001)', 'Architect multi-cloud AI landing zones with edge gateways, DLP & compliance guardrails'],
    certs: ['CompTIA SecAI+ (CY0-001)', 'CAISP'],
  },
  {
    id: 'fresher-to-aisec',
    title: 'Fresher / Graduate → Junior AI Security Analyst',
    persona: 'Final-year students, B.Tech/MCA/BSc grads, career switchers',
    analogy: 'Build rock-solid security fundamentals first, then stand out from thousands of generic resumes with a real NovaFin Bank AI security portfolio.',
    m3: ['Master Linux, HTTP/APIs, IAM, and Python basics alongside AISEC-101 & AISEC-102', 'Complete NovaFin Labs 01–06 and Simulators 01–04', 'Study Top 50 Interview Q&A (Fresher-tagged questions)'],
    m6: ['Complete AISEC-201, AISEC-202, AISEC-203 & AISEC-204', 'Complete Labs 07–16 (RAG, MCP, ModelScan, garak, promptfoo)', 'Publish 3 original lab walkthroughs on LinkedIn/GitHub'],
    m12: ['Complete AISEC-302 & AISEC-400 Capstone Report', 'Prepare for CompTIA SecAI+ (CY0-001) + mock interviews via Placement Assistance', 'Target Junior AI Security Analyst, AI SOC L1, or Junior AppSec roles'],
    certs: ['CompTIA SecAI+ (CY0-001)'],
  },
  {
    id: 'grc-to-aigov',
    title: 'GRC / Privacy Pro → AI Governance & Risk Lead',
    persona: 'ISO 27001 auditors, privacy officers, IT risk & compliance managers',
    analogy: 'Translate your ISO 27001 and privacy expertise into NIST AI RMF, ISO/IEC 42001 (AIMS), EU AI Act, and India DPDP Act readiness.',
    m3: ['Complete AISEC-101 & AISEC-102 (understand AI risks plainly without needing to code)', 'Complete Labs 01, 02, 06 (AI Asset Register, Threat Model, PII/DPDP Audit)'],
    m6: ['Complete AISEC-303 (AI GRC) & Labs 23–24 (NIST AI RMF Risk Register + ISO 42001 Gap Assessment)', 'Draft an Enterprise GenAI Acceptable Use & Shadow-AI Policy'],
    m12: ['Complete AISEC-400 Executive Capstone & third-party AI vendor assessment kit', 'Earn IAPP AIGP and/or ISACA AAISM (if CISM/CISSP holder)', 'Lead enterprise ISO/IEC 42001 certification & regulatory readiness'],
    certs: ['IAPP AIGP', 'ISACA AAISM'],
  },
];

export function buildRoadmapsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Roadmaps', href: '/roadmaps/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Step-by-Step 3 / 6 / 12-Month Tracks</span>
      <h1>AI Security <span class="text-gradient">Career Roadmaps</span></h1>
      <p class="lead">
        Choose the transition track that matches your current background. Every roadmap maps directly to our 16 AISEC &amp; AIWORK courses, 8 browser simulators, 25 NovaFin Bank labs, and global certifications.
      </p>
      <div class="tag-list" style="margin-top:18px;">
        ${ROADMAPS.map((r) => `<a class="badge" href="#${r.id}">${esc(r.title.split('→')[0].trim())} →</a>`).join('')}
      </div>
    </div>
  </section>

  ${ROADMAPS.map(
    (r, idx) => `
  <section class="section${idx % 2 === 0 ? ' section-alt' : ''}" id="${r.id}">
    <div class="container">
      <div class="section-head" style="margin-bottom:20px;">
        <div>
          <span class="badge mono">TRACK 0${idx + 1} · ${esc(r.persona)}</span>
          <h2 style="margin-top:8px;">${esc(r.title)}</h2>
          <p>${esc(r.analogy)}</p>
        </div>
        <div class="tag-list">
          ${r.certs.map((c) => `<a class="badge" href="/certifications/">Target: ${esc(c)}</a>`).join('')}
        </div>
      </div>
      <div class="grid grid-3">
        <article class="card">
          <span class="badge badge-beginner">Months 1–3 · Foundation</span>
          <h3>Build Core Mental Model</h3>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.75;color:var(--text-subtle);">
            ${r.m3.map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
        </article>
        <article class="card">
          <span class="badge badge-intermediate">Months 4–6 · Hands-On Mastery</span>
          <h3>Deploy, Attack &amp; Defend</h3>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.75;color:var(--text-subtle);">
            ${r.m6.map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
        </article>
        <article class="card">
          <span class="badge badge-advanced">Months 7–12 · Certification &amp; Impact</span>
          <h3>Lead Production AI Security</h3>
          <ul style="margin:0;padding-left:18px;font-size:0.88rem;line-height:1.75;color:var(--text-subtle);">
            ${r.m12.map((x) => `<li>${esc(x)}</li>`).join('')}
          </ul>
        </article>
      </div>
    </div>
  </section>`
  ).join('')}

  ${renderCtaBand({
    eyebrow: 'Not Sure Where You Fit?',
    title: 'Get a Free 1-on-1 Roadmap Call on WhatsApp',
    description: 'Share your resume or current role and our Lucknow instructors will map your exact 90-day starting plan.',
    secondaryLabel: 'Review Top 50 Interview Q&A →',
    secondaryHref: '/interview-qa/',
  })}
  `;

  return renderDocument({
    title: 'AI Security Career Roadmaps (3 / 6 / 12-Month Plans)',
    description: 'Visual 3, 6, and 12-month AI security career roadmaps for Network Security Engineers, SOC Analysts, Developers, Cloud Engineers, Freshers, and GRC Professionals.',
    canonicalPath: '/roadmaps/',
    currentPath: '/roadmaps/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}
