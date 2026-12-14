import { SITE, whatsappUrl } from '../data/site.mjs';
import { COURSES } from '../data/courses.mjs';
import { CERTIFICATIONS } from '../data/certifications.mjs';
import {
  renderDocument,
  renderCourseCard,
  renderCtaBand,
  renderEnquiryForm,
  renderBlogCard,
  esc,
} from '../components/layout.mjs';

const BOOM_STATS = [
  { value: '16 Courses', label: 'AI Security + Practical AI for Work & Business', note: '11 AISEC security courses + 5 AIWORK courses for Infra, NetSec, Excel & Business' },
  { value: '8 Live Sims', label: 'Browser-Based AI Attack & Defense Lab', note: 'Prompt injection, RAG poisoning, MCP tool abuse, guardrails & Red vs Blue' },
  { value: '25 Labs', label: 'NovaFin Bank Enterprise Cyber Range', note: 'Story-driven hands-on labs from asset discovery to CISO capstone report' },
  { value: '2026 Ready', label: 'OWASP LLM, Agentic ASI & SecAI+ Aligned', note: 'Mapped to OWASP LLM/ASI 2026, MITRE ATLAS, NIST AI RMF & ISO 42001' },
];

const SIMULATOR_TEASER = [
  { num: '01', name: 'Prompt Injection Playground', desc: '7 escalating guardrail levels against NovaBot — see why each payload succeeds or gets blocked.', tag: 'OWASP LLM01' },
  { num: '02', name: 'Indirect Injection via Docs', desc: 'Hide adversarial instructions inside emails, PDFs, and webpages ingested by a RAG bot.', tag: 'XPIA / LLM01' },
  { num: '03', name: 'RAG Poisoning Simulator', desc: 'Insert poisoned chunks into a mock vector store and watch top-K retrieval shift live.', tag: 'OWASP LLM08' },
  { num: '04', name: 'Agent Tool-Abuse Simulator', desc: 'Exploit excessive agency across email, DB, and payment tools, then lock down with HITL + least privilege.', tag: 'OWASP ASI02' },
  { num: '05', name: 'MCP Server Trust Simulator', desc: 'Inspect malicious MCP tool descriptions, tool poisoning, and schema rug-pulls.', tag: 'OWASP MCP' },
  { num: '06', name: 'Guardrail Builder', desc: 'Assemble input/output filters, PII redaction, and allow-lists; replay an attack suite for a score.', tag: 'Defense' },
  { num: '07', name: 'AI SOC Triage Simulator', desc: 'Triage live streams of prompts, tool calls, and token spikes; map alerts to OWASP & MITRE ATLAS.', tag: 'SOC for AI' },
  { num: '08', name: 'Red vs Blue Mode', desc: 'Turn-based attacker vs. defender arena with live scoreboard and OWASP/ATLAS debrief.', tag: 'Red vs Blue' },
];

const LAB_STORY_ARCS = [
  { range: 'Labs 01–06', title: 'Recon, Threat Model & Prompt Attacks', desc: 'Inventory NovaFin AI assets, build STRIDE + OWASP threat models, and test direct/indirect injections, jailbreaks, and PII leakage.' },
  { range: 'Labs 07–11', title: 'RAG, Output Handling, Agents & MCP', desc: 'Poison NovaFin’s knowledge base, enforce vector DB ACLs, stop LLM XSS, contain excessive agency, and defeat MCP tool poisoning.' },
  { range: 'Labs 12–16', title: 'Supply Chain & Automated Red Teaming', desc: 'Scan pickle model files, ship an AI-BOM, and automate red-team campaigns using NVIDIA garak, Microsoft PyRIT, and promptfoo CI gates.' },
  { range: 'Labs 17–25', title: 'Guardrails, AI SOC, Cloud, GRC & Capstone', desc: 'Deploy guardrails, SIEM detections, IR playbooks, Azure/AWS/GCP + SASE + WAF controls, NIST AI RMF, ISO 42001, and final capstone.' },
];

const ROADMAPS_PREVIEW = [
  { title: 'Network Security → AI Security', duration: '3 / 6 / 12 mo', focus: 'SASE, Shadow AI, AI Gateways, WAF for AI & LLM threat modeling' },
  { title: 'SOC Analyst → AI SOC Engineer', duration: '3 / 6 / 12 mo', focus: 'AI telemetry, SIEM detections, copilot safety & AI IR playbooks' },
  { title: 'Developer → AI AppSec Engineer', duration: '3 / 6 / 12 mo', focus: 'Prompt/RAG defense, agent least privilege, promptfoo CI & MCP security' },
  { title: 'Cloud Engineer → AI Cloud Security', duration: '3 / 6 / 12 mo', focus: 'Azure Content Safety, AWS Bedrock Guardrails, Model Armor & IAM' },
  { title: 'Fresher → AI Security Analyst', duration: '6 / 12 mo', focus: 'Security basics, OWASP LLM/ASI, 25 NovaFin labs & SecAI+ prep' },
  { title: 'GRC Pro → AI Governance Lead', duration: '3 / 6 / 12 mo', focus: 'NIST AI RMF, ISO/IEC 42001, EU AI Act, India DPDP Act & AIGP' },
];

const BLOG_PREVIEW = [
  { category: 'Frameworks', readTime: '8 min read', title: 'OWASP Top 10 for LLM Applications 2026 Explained for Security Engineers', summary: 'A plain-English breakdown of every LLM risk category with real enterprise controls and NovaFin lab tie-ins.', href: '/blog/owasp-llm-top-10-2026-explained/' },
  { category: 'Agentic AI', readTime: '8 min read', title: 'OWASP Top 10 for Agentic Applications 2026 (ASI01–ASI10) Explained', summary: 'Why giving an LLM tool-calling powers turns prompt injection into remote action execution — and how to contain it.', href: '/blog/owasp-agentic-top-10-2026-explained/' },
  { category: 'Certifications', readTime: '8 min read', title: 'CompTIA SecAI+ vs ISACA AAISM vs IAPP AIGP vs CAISP: Which Cert Fits You?', summary: 'Side-by-side comparison for Indian and global cybersecurity engineers, managers, and GRC professionals.', href: '/blog/secai-plus-vs-aaism-vs-aigp-comparison/' },
];

export function buildHomePage() {
  const bodyHtml = `
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">TechClick AI Security Academy · Lucknow, India</span>
        <h1>Secure the AI Era — <span class="text-gradient">Learn to Attack, Defend &amp; Govern AI Systems</span></h1>
        <p class="lead">
          Master LLM, RAG, Agentic AI, MCP, AI SOC, AI Governance, and practical AI automation for IT Infra, NetSec Ops, Excel, and Business Migration through <strong>16 structured courses</strong>, 8 safe browser-based AI Attack Simulators, and 25 guided hands-on labs.
        </p>
        <div class="btn-row" style="margin-top:24px;">
          <a class="btn btn-primary" href="/courses/">Explore Courses</a>
          <a class="btn btn-secondary" href="/simulator/">Try the AI Attack Simulator</a>
          <a class="btn btn-whatsapp" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp for Fees</a>
        </div>
        <div class="tag-list" style="margin-top:22px;">
          <span class="tag">OWASP LLM 2026</span>
          <span class="tag">OWASP Agentic ASI01–10</span>
          <span class="tag">MITRE ATLAS</span>
          <span class="tag">CompTIA SecAI+ (CY0-001)</span>
          <span class="tag">NIST AI RMF &amp; ISO 42001</span>
        </div>
      </div>

      <div class="hero-terminal" aria-label="AI Attack Simulator preview">
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span style="background:#EF4444;"></span>
            <span style="background:#F59E0B;"></span>
            <span style="background:#10B981;"></span>
          </div>
          <span>novafin-sandbox · aisec.techclick.in</span>
          <span class="terminal-status">GUARDRAIL ACTIVE</span>
        </div>
        <div class="terminal-body">
          <div><span class="t-prompt">$</span> aisec-sim --target novabot-rag --level 4</div>
          <div><span class="t-violet">[SIM]</span> Loaded NovaFin Bank Customer Chatbot + MCP Agent</div>
          <div><span class="t-warn">[ALERT]</span> Indirect prompt injection detected in PDF invoice #4092</div>
          <div><span class="t-warn">[ASI02]</span> Agent attempted tool call: wire_transfer(to="ext_acct")</div>
          <div><span class="t-ok">[GUARDRAIL]</span> Blocked by HITL policy + scoped OAuth2 token</div>
          <div><span class="t-ok">[SOC-LOG]</span> Mapped -&gt; OWASP LLM01 / ASI02 · MITRE ATLAS AML.T0051</div>
          <div style="margin-top:10px;color:#94A3B8;">100% browser-based · safe scripted engine · zero API cost<span class="t-cursor" aria-hidden="true"></span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- WHY AI SECURITY IS BOOMING -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Academy Architecture</span>
          <h2>Why AI Security Is the Fastest-Growing Cybersecurity Discipline</h2>
        </div>
        <a class="btn btn-secondary btn-sm" href="/simulator/">Launch Live AI Simulator →</a>
      </div>
      <div class="grid grid-4">
        ${BOOM_STATS.map(
          (s) => `
        <div class="stat-card">
          <div class="stat-value text-gradient">${esc(s.value)}</div>
          <h3 style="font-size:1rem;margin-bottom:6px;">${esc(s.label)}</h3>
          <p style="font-size:0.82rem;margin:0;color:var(--text-muted);">${esc(s.note)}</p>
        </div>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- COURSE GRID -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">16 Structured Courses · Two Tracks</span>
          <h2>AI Security Mastery + Practical AI for Infra, Excel &amp; Business</h2>
          <p>Available in self-paced, live instructor-led, and corporate formats. Every course includes downloadable syllabus PDFs, hands-on workflows, and interview Q&amp;A. <strong>${esc(SITE.feesLabel)}.</strong></p>
        </div>
        <a class="btn btn-secondary" href="/courses/">View All 16 Courses →</a>
      </div>
      <div class="grid grid-3">
        ${COURSES.slice(0, 6).map((c) => renderCourseCard(c)).join('')}
      </div>

      <div class="section-head" style="margin-top:52px;">
        <div>
          <span class="eyebrow">New · 5 Applied AI &amp; Business Migration Courses</span>
          <h2>Use AI on Your Infra, Security Ops, Excel &amp; Business — Do More with Less</h2>
          <p>Built for everyday IT/infra admins, network &amp; cybersecurity operations engineers, Excel/MIS professionals, and business owners migrating their work to AI with lean resources.</p>
        </div>
        <a class="btn btn-secondary" href="/courses/">Browse All 16 Courses →</a>
      </div>
      <div class="grid grid-3">
        ${COURSES.filter((c) => c.code.startsWith('AIWORK-')).map((c) => renderCourseCard(c)).join('')}
      </div>

      <div style="text-align:center;margin-top:30px;">
        <a class="btn btn-primary" href="/courses/">Explore All 16 Courses (AISEC-101–400 &amp; AIWORK-101–105)</a>
        <a class="btn btn-secondary" href="/syllabus/" style="margin-left:10px;">Download All 16 Syllabus PDFs</a>
      </div>
    </div>
  </section>

  <!-- CERTIFICATIONS STRIP -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Global Credentials</span>
          <h2>Aligned With Leading AI Security Certifications</h2>
          <p>Every course maps cleanly to vendor-neutral technical, management, and governance certifications. Take our interactive quiz to pick your best fit.</p>
        </div>
        <a class="btn btn-secondary" href="/certifications/">Compare Certs &amp; Quiz →</a>
      </div>
      <div class="grid grid-4">
        ${CERTIFICATIONS.map(
          (cert) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge mono">${esc(cert.code)}</span>
            <span class="badge">${esc(cert.bestForTag)}</span>
          </div>
          <h3>${esc(cert.name)}</h3>
          <p style="font-size:0.86rem;">${esc(cert.focus)}</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/certifications/#${cert.id}">View Mapping →</a>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- AI ATTACK SIMULATOR TEASER -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Core Differentiator · Client-Side &amp; Safe</span>
          <h2>8 Browser-Based AI Attack &amp; Defense Simulators</h2>
          <p>Practice prompt injection, RAG poisoning, agent tool abuse, MCP tool poisoning, guardrail engineering, and AI SOC triage directly in your browser — powered by a safe scripted engine with optional Bring-Your-Own-API-Key mode.</p>
        </div>
        <div class="btn-row">
          <a class="btn btn-primary" href="/simulator/">Launch Simulators →</a>
          <a class="btn btn-secondary" href="https://simulator.techclick.in" target="_blank" rel="noopener noreferrer">TechClick Simulator Hub ↗</a>
        </div>
      </div>
      <div class="grid grid-4">
        ${SIMULATOR_TEASER.map(
          (sim) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge mono">SIM-${sim.num}</span>
            <span class="tag">${esc(sim.tag)}</span>
          </div>
          <h3 style="font-size:1.04rem;">${esc(sim.name)}</h3>
          <p style="font-size:0.85rem;margin-bottom:0;">${esc(sim.desc)}</p>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- 25 NOVAFIN BANK LABS TEASER -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Story-Driven Enterprise Range</span>
          <h2>25 Guided Hands-On Labs on "NovaFin Bank"</h2>
          <p>Follow one realistic enterprise story from day-one asset discovery to red teaming, cloud guardrails, SASE, NIST AI RMF, ISO 42001, and a final CISO capstone report.</p>
        </div>
        <a class="btn btn-primary" href="/labs/">Browse All 25 Labs →</a>
      </div>
      <div class="grid grid-4">
        ${LAB_STORY_ARCS.map(
          (arc) => `
        <article class="card">
          <span class="badge mono">${esc(arc.range)}</span>
          <h3>${esc(arc.title)}</h3>
          <p style="font-size:0.86rem;margin-bottom:0;">${esc(arc.desc)}</p>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- ROADMAPS TEASER -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">3 / 6 / 12-Month Plans</span>
          <h2>Role-Based AI Security Career Roadmaps</h2>
          <p>Already in networking, SOC, software development, cloud, or GRC? Follow a step-by-step transition track tailored to your background.</p>
        </div>
        <a class="btn btn-secondary" href="/roadmaps/">View All 6 Roadmaps →</a>
      </div>
      <div class="grid grid-3">
        ${ROADMAPS_PREVIEW.map(
          (r) => `
        <article class="card">
          <span class="badge mono">${esc(r.duration)}</span>
          <h3>${esc(r.title)}</h3>
          <p style="font-size:0.86rem;margin-bottom:0;">${esc(r.focus)}</p>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  <!-- LATEST BLOGS -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Original Technical Guides</span>
          <h2>Latest from the TechClick AI Security Blog</h2>
        </div>
        <a class="btn btn-secondary" href="/blog/">Read All Articles →</a>
      </div>
      <div class="grid grid-3">
        ${BLOG_PREVIEW.map((post) => renderBlogCard(post)).join('')}
      </div>
    </div>
  </section>

  <!-- AI SOC / PLACEMENT / SUPPORT BANDS -->
  <section class="section section-alt">
    <div class="container">
      <div class="grid grid-3">
        <article class="card">
          <span class="badge">For Enterprises (B2B)</span>
          <h3>AI SOC &amp; Red Teaming Services</h3>
          <p style="font-size:0.88rem;">LLM/agent red teaming, AI security assessments, guardrail implementation, Shadow-AI discovery, and NIST AI RMF / ISO 42001 readiness.</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/ai-soc-services/">Explore AI SOC Services →</a>
          </div>
        </article>
        <article class="card">
          <span class="badge">Career Support</span>
          <h3>Placement Assistance</h3>
          <p style="font-size:0.88rem;">Resume &amp; LinkedIn review, NovaFin capstone portfolio coaching, mock technical interviews, and referral network for AI Security &amp; AI SOC roles.</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/placement/">View Placement Support →</a>
          </div>
        </article>
        <article class="card">
          <span class="badge">Student Success</span>
          <h3>Doubt Sessions &amp; Lab Support</h3>
          <p style="font-size:0.88rem;">Dedicated lab troubleshooting, instructor doubt-clearing sessions, WhatsApp/Telegram peer community, and corporate training desk.</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/support/">Visit Support Center →</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS PLACEHOLDER -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Learner Outcomes</span>
          <h2>What Security Professionals Say</h2>
          <p>Placeholder testimonials — replace with verified learner reviews after the inaugural cohort completes.</p>
        </div>
        <span class="badge badge-verify">[VERIFY / Replace with real cohort reviews]</span>
      </div>
      <div class="grid grid-3">
        <blockquote class="card" style="margin:0;">
          <p style="font-size:0.9rem;">“[Placeholder] Coming from a network firewall &amp; SASE background, the NovaFin labs and AI Attack Simulators made prompt injection, RAG ACLs, and MCP security click immediately.”</p>
          <footer style="font-size:0.82rem;color:var(--text-muted);">— [Verified Learner Name], Network Security Engineer, Bengaluru</footer>
        </blockquote>
        <blockquote class="card" style="margin:0;">
          <p style="font-size:0.9rem;">“[Placeholder] The AI SOC Triage simulator and SIEM detection labs gave me concrete stories and playbooks to discuss in AI Security Analyst interviews.”</p>
          <footer style="font-size:0.82rem;color:var(--text-muted);">— [Verified Learner Name], SOC L2 Analyst, Pune</footer>
        </blockquote>
        <blockquote class="card" style="margin:0;">
          <p style="font-size:0.9rem;">“[Placeholder] Practical coverage of NIST AI RMF, ISO 42001, and India’s DPDP Act without legal jargon — directly usable in our enterprise AI risk register.”</p>
          <footer style="font-size:0.82rem;color:var(--text-muted);">— [Verified Learner Name], GRC Manager, Hyderabad</footer>
        </blockquote>
      </div>
    </div>
  </section>

  <!-- ENQUIRY SECTION -->
  <section class="section section-alt" id="enquiry">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Talk to an Instructor</span>
        <h2>Request Batch Schedule, Syllabus &amp; Fees</h2>
        <p class="lead">Not sure whether to start with AISEC-101, jump into Agentic/MCP security, or prepare for CompTIA SecAI+ / AAISM / AIGP? Ping our Lucknow training desk.</p>
        <ul style="padding-left:20px;color:var(--text-subtle);line-height:1.8;">
          <li><strong>Fees:</strong> ${esc(SITE.feesLabel)} (individual &amp; corporate options).</li>
          <li><strong>Practice Tests:</strong> Pair your prep with <a href="https://exam.techclick.in" target="_blank" rel="noopener noreferrer">exam.techclick.in</a>.</li>
          <li><strong>Sister Academy:</strong> Industrial/ICS training at <a href="https://ot.techclick.in" target="_blank" rel="noopener noreferrer">ot.techclick.in</a>.</li>
        </ul>
      </div>
      ${renderEnquiryForm({ id: 'home-enquiry-form' })}
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'TechClick AI Security Academy',
    title: 'Ready to Hands-On Secure LLMs, RAG Pipelines & AI Agents?',
    description: 'Start with our free browser-based simulators or ping us on WhatsApp for upcoming live and self-paced cohorts.',
  })}
  `;

  return renderDocument({
    title: 'TechClick AI Security Academy | Secure the AI Era — Courses, Simulators & 25 Labs',
    description: 'Master AI & LLM cybersecurity plus practical AI for IT Infra, NetSec Ops, Excel, and Business Migration at TechClick AI Security Academy (aisec.techclick.in). 16 courses, 8 AI Attack Simulators, 25 NovaFin Bank labs, and CompTIA SecAI+, AAISM, AIGP & CAISP prep.',
    canonicalPath: '/',
    currentPath: '/',
    bodyHtml,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE.name,
        url: SITE.baseUrl,
        publisher: { '@id': `${SITE.baseUrl}/#organization` },
      },
    ],
  });
}
