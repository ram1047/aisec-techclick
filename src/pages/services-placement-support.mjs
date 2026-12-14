// B2B AI SOC Services, Placement Assistance, and Student Support Pages
import { SITE, whatsappUrl, mailtoUrl } from '../data/site.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderAccordion,
  renderEnquiryForm,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

export function buildAiSocServicesPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'AI SOC Services', href: '/ai-soc-services/' },
  ];

  const services = [
    { title: 'AI Security Architecture Assessment', desc: 'End-to-end review of LLM apps, RAG pipelines, vector DB ACLs, API gateways, and data flows mapped to OWASP LLM/Agentic 2026 & MITRE ATLAS.' },
    { title: 'LLM & Agentic Red Teaming', desc: 'Manual + automated adversarial testing (garak, PyRIT, promptfoo) covering prompt/indirect injection, jailbreaks, RAG poisoning, excessive agency, and MCP tool abuse.' },
    { title: 'AI SOC Monitoring & Telemetry Setup', desc: 'Design privacy-safe AI gateway logging, SIEM detection rules (KQL/SPL/Sigma), canary alerts, and <15-minute AI incident response playbooks.' },
    { title: 'Runtime Guardrail Implementation', desc: 'Configure Azure AI Content Safety, AWS Bedrock Guardrails, Google Model Armor, Cloudflare AI Gateway / Firewall for AI, or Prisma AIRS with latency benchmarking.' },
    { title: 'Shadow-AI Discovery & SASE DLP', desc: 'Discover unsanctioned GenAI SaaS usage across endpoints, deploy Zscaler/SASE prompt DLP, and roll out safe employee coaching workflows.' },
    { title: 'AI Governance Readiness (NIST AI RMF & ISO 42001)', desc: 'Build executive AI risk registers, ISO/IEC 42001 gap assessments, AI-BOMs, EU AI Act tiering, and India DPDP Act privacy controls.' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Enterprise Advisory · TechClick Infosec Pvt Ltd</span>
      <h1>Enterprise <span class="text-gradient">AI SOC &amp; Red Teaming Services</span></h1>
      <p class="lead">
        Move GenAI pilots into production safely. Our engineers help Indian and global enterprises assess, red-team, monitor, and govern LLM, RAG, and agentic AI deployments.
      </p>
      <div class="btn-row" style="margin-top:18px;">
        <a class="btn btn-whatsapp" href="${whatsappUrl('Hi TechClick Enterprise Team, I would like to book a discovery call for AI SOC / AI Red Teaming services.')}" target="_blank" rel="noopener noreferrer">Book a Discovery Call on WhatsApp</a>
        <a class="btn btn-secondary" href="#book-call">Request Proposal</a>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2>Core B2B AI Security Engagements</h2>
      <div class="grid grid-3" style="margin-top:18px;">
        ${services.map((s) => `<article class="card"><h3>${esc(s.title)}</h3><p style="font-size:0.88rem;margin:0;">${esc(s.desc)}</p></article>`).join('')}
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container grid grid-2" style="align-items:start;">
      <div class="card">
        <span class="badge mono" style="align-self:flex-start;">4-WEEK ENGAGEMENT TIMELINE</span>
        <h3>Delivery Process &amp; Deliverables</h3>
        <ol style="margin:0;padding-left:20px;line-height:1.85;color:var(--text-subtle);">
          <li><strong>Week 1 — Discovery &amp; Threat Model:</strong> AI Asset Register, AI-BOM, STRIDE + OWASP LLM/ASI threat model.</li>
          <li><strong>Week 2 — Offensive Red Team:</strong> Manual + garak/PyRIT/promptfoo testing across prompts, RAG, agents &amp; MCP.</li>
          <li><strong>Week 3 — Hardening &amp; AI SOC:</strong> Guardrail tuning, pre-filter vector ACLs, SIEM rules &amp; AI IR playbooks.</li>
          <li><strong>Week 4 — Executive Readout &amp; Retest:</strong> Retest verification, NIST AI RMF / ISO 42001 summary, CISO briefing.</li>
        </ol>
      </div>

      <div class="hero-terminal">
        <div class="terminal-bar"><span>Fictional Sample Report Preview — NovaFin Bank</span><span>CONFIDENTIAL (SAMPLE)</span></div>
        <div class="terminal-body">
          <div><span class="t-violet">EXECUTIVE SUMMARY:</span> 14 Findings (2 Critical, 4 High, 5 Medium, 3 Low)</div>
          <div style="margin-top:8px;"><span class="t-warn">[CRIT-01 · ASI02]</span> OpsAgent holds unrestricted wire_transfer() -> Fixed via OAuth2 scope + HITL.</div>
          <div><span class="t-warn">[CRIT-02 · LLM08]</span> Cross-tenant vector leak on HR docs -> Fixed via pre-retrieval RBAC filter.</div>
          <div><span class="t-ok">[RETEST]</span> Attack Success Rate reduced from 64% -> 3.2%; promptfoo CI gate active.</div>
          <div style="margin-top:8px;color:#94A3B8;">Deliverables: Executive Deck + Technical PoC Pack + SIEM Rules + CI Test Suite.</div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-alt" id="book-call">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">B2B Consultation</span>
        <h2>Book an AI Security Architecture Call</h2>
        <p>Tell us about your AI stack (Azure OpenAI, AWS Bedrock, Vertex AI, RAG, or internal agents). Engagement scoping &amp; pricing: <strong>${esc(SITE.feesLabel)}</strong>.</p>
        <p style="font-size:0.88rem;">Also see our full security consulting practice at <a href="https://services.techclick.in" target="_blank" rel="noopener noreferrer">services.techclick.in</a>.</p>
      </div>
      ${renderEnquiryForm({ id: 'b2b-call-form', defaultCourse: 'Corporate / AI SOC B2B Enquiry' })}
    </div>
  </section>
  `;

  return renderDocument({
    title: 'AI SOC & Red Teaming Services for Enterprises (B2B)',
    description: 'Enterprise AI security assessments, LLM & agent red teaming, AI SOC monitoring setup, guardrail deployment, Shadow-AI SASE DLP, and NIST AI RMF / ISO 42001 readiness by TechClick Infosec Pvt Ltd.',
    canonicalPath: '/ai-soc-services/',
    currentPath: '/ai-soc-services/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildPlacementPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Placement Assistance', href: '/placement/' },
  ];

  const roles = [
    { role: 'AI Security Engineer', skills: 'OWASP LLM/ASI 2026, Guardrails, RAG ACLs, Cloud AI IAM, AI Gateways', courses: 'AISEC-101 to 204, 304, 400' },
    { role: 'AI Red Teamer', skills: 'Prompt/Indirect Injection, MCP Exploits, garak, PyRIT, promptfoo CI, Reporting', courses: 'AISEC-201, 203, 301, 400' },
    { role: 'AI SOC Analyst', skills: 'AI Gateway Telemetry, SIEM Rules (KQL/Sigma), Copilot Triage, AI IR Playbooks', courses: 'AISEC-102, 302, 304' },
    { role: 'AI GRC Analyst', skills: 'NIST AI RMF, ISO/IEC 42001, EU AI Act, India DPDP Act, AI-BOM & Vendor Risk', courses: 'AISEC-101, 102, 303' },
    { role: 'LLM AppSec Engineer', skills: 'Output Sanitization/XSS, Pre-Filter Vector RBAC, OAuth2 Agent Scopes, DevSecOps', courses: 'AISEC-201 to 204, 301' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Career Acceleration · Transparent Placement Assistance</span>
      <h1>AI Security <span class="text-gradient">Placement Assistance</span></h1>
      <p class="lead">
        We provide structured <strong>placement assistance</strong> — never fake "100% job guarantees." Hiring managers hire proof of skill, so we help you build a standout NovaFin Bank capstone portfolio, sharpen your resume &amp; LinkedIn, practice real technical interviews, and connect with our hiring referral network.
      </p>

      <div class="grid grid-4" style="margin-top:26px;">
        <article class="card"><h3>1. Resume &amp; LinkedIn Audit</h3><p style="font-size:0.86rem;margin:0;">Reframe your networking, SOC, dev, cloud, or GRC background with high-impact AI security keywords and measurable lab artifacts.</p></article>
        <article class="card"><h3>2. Capstone Portfolio</h3><p style="font-size:0.86rem;margin:0;">Ship a sanitized NovaFin Bank End-to-End AI Security Assessment &amp; Hardening Report that you can walk interviewers through.</p></article>
        <article class="card"><h3>3. Mock Interviews</h3><p style="font-size:0.86rem;margin:0;">1-on-1 technical + scenario mock interviews modeled on our Top 50 Q&amp;A and real enterprise AI hiring loops.</p></article>
        <article class="card"><h3>4. Referral Network</h3><p style="font-size:0.86rem;margin:0;">Direct job alerts and warm referrals across TechClick’s cybersecurity alumni and partner network in India &amp; remote global teams.</p></article>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container">
      <h2>Target Job Roles &amp; Skills Matrix</h2>
      <div class="table-wrap" style="margin-top:18px;">
        <table>
          <thead><tr><th>Target Role</th><th>Core Skills Hiring Managers Test</th><th>Recommended AISEC Track</th></tr></thead>
          <tbody>
            ${roles.map((r) => `<tr><td><strong>${esc(r.role)}</strong></td><td>${esc(r.skills)}</td><td class="mono">${esc(r.courses)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <h2>Learner Transition Stories</h2>
          <p>Placeholder slots — to be updated with verified cohort transitions.</p>
        </div>
        <span class="badge badge-verify">[VERIFY / Replace with verified alumni stories]</span>
      </div>
      <div class="grid grid-3">
        <article class="card"><h3>[Placeholder] SOC L2 → AI SOC Engineer</h3><p style="font-size:0.86rem;margin:0;">Used Simulator 07 + NovaFin SIEM detection labs to demonstrate SOC-for-AI readiness during technical rounds.</p></article>
        <article class="card"><h3>[Placeholder] Network Engineer → AI Security Engineer</h3><p style="font-size:0.86rem;margin:0;">Combined Zscaler/SASE experience with Shadow-AI DLP &amp; Cloudflare AI Gateway labs to transition into an enterprise AI security team.</p></article>
        <article class="card"><h3>[Placeholder] ISO 27001 Auditor → AI GRC Lead</h3><p style="font-size:0.86rem;margin:0;">Built a sample NIST AI RMF register + ISO 42001 gap report in Labs 23–24 and cleared AIGP prep.</p></article>
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Start Building Your Portfolio',
    title: 'Pair Placement Assistance With 25 Hands-On Labs',
    description: 'Ping our Lucknow team on WhatsApp for upcoming cohort dates and fees.',
    secondaryLabel: 'Review Top 50 Interview Q&A →',
    secondaryHref: '/interview-qa/',
  })}
  `;

  return renderDocument({
    title: 'AI Security Placement Assistance & Job Roles Matrix',
    description: 'Structured placement assistance for AI Security Engineer, AI Red Teamer, AI SOC Analyst, AI GRC Analyst, and LLM AppSec roles: resume/LinkedIn review, capstone portfolio, mock interviews, and referrals.',
    canonicalPath: '/placement/',
    currentPath: '/placement/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
  });
}

export function buildSupportPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Support', href: '/support/' },
  ];

  const faqs = [
    { title: 'How do live doubt-clearing sessions and lab support work?', bodyHtml: '<p>Enrolled learners get weekly live mentor doubt sessions plus dedicated WhatsApp/Telegram peer and instructor channels for fast NovaFin lab troubleshooting.</p>' },
    { title: 'Where can I check course fees and batch timings?', bodyHtml: `<p>${esc(SITE.feesLabel)}. We share current individual, student, and corporate team pricing directly via WhatsApp (${esc(SITE.contact.whatsappDisplay)}) or email (${esc(SITE.contact.email)}).</p>` },
    { title: 'Do I need a paid OpenAI/Claude API key to run the 8 simulators?', bodyHtml: '<p>No! All 8 browser simulators run 100% client-side on our safe scripted engine at zero cost. Optional BYOK mode is available strictly in browser RAM if you ever want to experiment with your own key.</p>' },
    { title: 'Do you offer custom corporate workshops for SOC or engineering teams?', bodyHtml: '<p>Yes. TechClick Infosec Pvt Ltd delivers tailored 2-day to 4-week corporate AI security bootcamps (online or onsite across India). Use the ticket form or WhatsApp us to scope your team’s needs.</p>' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">Student Success &amp; Corporate Desk</span>
      <h1>Support Center &amp; <span class="text-gradient">Help Desk</span></h1>
      <p class="lead">
        Stuck on a NovaFin lab, need doubt-session timings, or planning corporate team training? Reach our Lucknow support team directly.
      </p>

      <div class="grid grid-3" style="margin-top:24px;">
        <article class="card">
          <h3>Doubt Sessions &amp; Lab Help</h3>
          <p style="font-size:0.86rem;">Weekly live instructor Q&amp;A + step-by-step troubleshooting on NovaFin Labs 01–25 and simulator scoring.</p>
          <a class="btn btn-whatsapp btn-sm" href="${whatsappUrl('Hi TechClick Support, I need help with an AI Security Academy lab/doubt.')}" target="_blank" rel="noopener noreferrer">WhatsApp Lab Support</a>
        </article>
        <article class="card">
          <h3>Learner Community</h3>
          <p style="font-size:0.86rem;">Join our moderated WhatsApp &amp; Telegram AI Security community for peer discussions, job alerts, and weekly threat briefings.</p>
          <a class="btn btn-secondary btn-sm" href="${whatsappUrl('Hi TechClick Team, please share the invite link for the AI Security Academy community.')}" target="_blank" rel="noopener noreferrer">Request Community Invite</a>
        </article>
        <article class="card">
          <h3>Corporate Training Desk</h3>
          <p style="font-size:0.86rem;">Custom AISEC tracks for enterprise SOC, cloud, AppSec, and GRC teams across India &amp; globally.</p>
          <a class="btn btn-secondary btn-sm" href="${mailtoUrl('Corporate AI Security Training Enquiry')}">Email Corporate Desk</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section section-alt">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <h2>Frequently Asked Questions</h2>
        ${renderAccordion(faqs, 'sup-faq')}
      </div>

      <form id="support-ticket-form" class="card" data-enquiry-form novalidate>
        <h3>Raise a Support Ticket</h3>
        <p style="font-size:0.86rem;">Protected with honeypot &amp; rate limiting. Dispatches straight to our support desk via WhatsApp or Email.</p>
        <div class="hp-field" aria-hidden="true">
          <label for="sup-website">Leave blank</label>
          <input id="sup-website" name="website" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <div class="form-grid form-grid-2">
          <div class="field"><label for="sup-name">Full Name *</label><input id="sup-name" name="name" type="text" required placeholder="Your name" /></div>
          <div class="field"><label for="sup-phone">Phone / WhatsApp *</label><input id="sup-phone" name="phone" type="tel" required placeholder="+91-XXXXXXXXXX" /></div>
          <div class="field"><label for="sup-email">Email *</label><input id="sup-email" name="email" type="email" required placeholder="you@domain.com" /></div>
          <div class="field">
            <label for="sup-course">Course / Topic</label>
            <select id="sup-course" name="course">
              <option value="Lab Troubleshooting">Lab Troubleshooting (NovaFin 01–25)</option>
              <option value="Simulator Issue">AI Attack Simulator Help</option>
              <option value="Batch / Fees Enquiry">Batch Schedule / Fees</option>
              <option value="Corporate Training">Corporate Training Enquiry</option>
              <option value="Certification Guidance">Certification Guidance</option>
            </select>
          </div>
        </div>
        <input type="hidden" name="mode" value="Support Ticket" />
        <div class="field"><label for="sup-notes">Describe Your Issue *</label><textarea id="sup-notes" name="notes" rows="4" required placeholder="Include lab number, course code, or error details..."></textarea></div>
        <div class="btn-row">
          <button class="btn btn-whatsapp" type="submit" data-channel="whatsapp">Send Ticket via WhatsApp</button>
          <button class="btn btn-secondary" type="submit" data-channel="email">Send Ticket via Email</button>
        </div>
        <p data-form-status role="status" aria-live="polite" style="font-size:0.84rem;margin:0;min-height:1.2em;"></p>
      </form>
    </div>
  </section>
  `;

  return renderDocument({
    title: 'Student Support, Doubt Sessions & Corporate Training Desk',
    description: 'Get lab help, weekly doubt sessions, WhatsApp/Telegram community access, FAQs, and raise a support ticket with TechClick AI Security Academy (Lucknow, India).',
    canonicalPath: '/support/',
    currentPath: '/support/',
    bodyHtml,
    jsonLd: [
      breadcrumbJsonLd(crumbs),
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.title,
          acceptedAnswer: { '@type': 'Answer', text: f.bodyHtml.replace(/<[^>]+>/g, '') },
        })),
      },
    ],
  });
}
