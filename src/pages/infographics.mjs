// 20 Code-Built SVG Infographics Gallery — Zero Stock Images
// Each includes TechClick top-right brand badge, contact footer strip, Download PNG & Share on LinkedIn
import { SITE } from '../data/site.mjs';
import {
  renderDocument,
  renderBreadcrumbs,
  breadcrumbJsonLd,
  renderCtaBand,
  esc,
} from '../components/layout.mjs';

const INFOGRAPHICS = [
  { id: 'inf-01', cat: 'Attacks', title: 'AI Attack Kill Chain (Recon → Prompt → Tool Abuse → Exfil)', nodes: ['1. Recon & Asset Discovery', '2. Direct / Indirect Injection', '3. Context & RAG Hijack', '4. Agent Tool Abuse / Exfil'], footer: 'Map every stage to MITRE ATLAS & OWASP LLM/ASI' },
  { id: 'inf-02', cat: 'Frameworks', title: 'OWASP Top 10 for LLM Applications (2026) One-Pager', nodes: ['LLM01 Injection · LLM02 Info Leak', 'LLM03 Supply Chain · LLM04 Poisoning', 'LLM05 Output · LLM06 Excess Agency', 'LLM07–10 Prompt Leak, RAG, Misinfo, DoS'], footer: 'Complete 2026 LLM Security Baseline' },
  { id: 'inf-03', cat: 'Frameworks', title: 'OWASP Top 10 for Agentic Applications (ASI01–ASI10)', nodes: ['ASI01 Goal Hijack · ASI02 Tool Misuse', 'ASI03 Identity Abuse · ASI04 Supply Chain', 'ASI05 Code Exec · ASI06 Memory Poison', 'ASI07–10 Inter-Agent, Cascading, Rogue'], footer: 'Securing Autonomous Multi-Step AI Agents' },
  { id: 'inf-04', cat: 'RAG', title: 'Enterprise RAG Attack Surface & Defense Map', nodes: ['Untrusted Docs -> Signed Ingestion', 'Chunking -> PII Scrubbing', 'Vector DB -> Pre-Retrieval ACLs', 'LLM Context -> Grounded Output'], footer: 'Never Delegate Authorization to the LLM' },
  { id: 'inf-05', cat: 'Agents', title: 'Zero-Trust Agent Permission Model', nodes: ['User Identity (OIDC)', 'Short-Lived Scoped OAuth2 Token', 'Allow-Listed Read/Write Tools', 'Mandatory HITL Gate for High Impact'], footer: 'Eliminating Confused-Deputy Excessive Agency' },
  { id: 'inf-06', cat: 'Agents', title: 'MCP Server Security & Tool-Pinning Blueprint', nodes: ['Private Vetted MCP Registry', 'SHA-256 Tool Schema Pinning', 'Sandboxed Runtime (No Host Keys)', 'Immutable Tool-Call SIEM Logging'], footer: 'Stopping MCP Tool Poisoning & Rug-Pulls' },
  { id: 'inf-07', cat: 'AI SOC', title: 'AI SOC Workflow — AI for SOC + SOC for AI', nodes: ['AI Gateway Telemetry Tap', 'PII-Masked SIEM Ingestion', 'Canary / Token / Tool Detections', 'Kill-Switch & RAG Rollback IR'], footer: 'Detect, Contain & Recover AI Breaches < 15m' },
  { id: 'inf-08', cat: 'Governance', title: 'Enterprise AI Governance Stack (2026)', nodes: ['NIST AI RMF (Govern/Map/Measure/Manage)', 'ISO/IEC 42001 (AIMS + ISO 27001)', 'EU AI Act (Risk Tiers & Transparency)', 'India DPDP Act (Consent & Minimization)'], footer: 'From Board Policy to Technical Controls' },
  { id: 'inf-09', cat: 'Certifications', title: 'AI Security Certifications Compared (2026)', nodes: ['CompTIA SecAI+ (Technical Vendor-Neutral)', 'ISACA AAISM (CISM/CISSP Management)', 'IAPP AIGP (Governance & Privacy)', 'CAISP (Practical Hands-On Red Team)'], footer: 'Verify current exam details on official vendor sites' },
  { id: 'inf-10', cat: 'Roadmaps', title: 'Network Security → AI Security 6-Month Roadmap', nodes: ['M1–2: AISEC-101/102 + Shadow AI', 'M3–4: SASE DLP + AI Gateways', 'M5: MCP & Agent Zero Trust', 'M6: NovaFin Capstone + SecAI+'], footer: 'Turn Firewall & SASE Skills Into AI Security' },
  { id: 'inf-11', cat: 'Roadmaps', title: 'SOC Analyst → AI SOC Engineer Roadmap', nodes: ['M1–2: OWASP LLM/ASI + ATLAS', 'M3–4: Safe AI Copilots + AI Telemetry', 'M5: SIEM Rules & AI IR Playbooks', 'M6: Sim-07 600/600 + Capstone'], footer: 'Level Up From SOC L1/L2 to AI SOC' },
  { id: 'inf-12', cat: 'Roadmaps', title: 'Developer → AI AppSec Engineer Roadmap', nodes: ['M1–2: Prompt/Indirect Injection', 'M3–4: Pre-Filter RAG ACLs + XSS Fix', 'M5: promptfoo CI + ModelScan', 'M6: CAISP / SecAI+ + Portfolio'], footer: 'Build Secure-by-Design GenAI Apps' },
  { id: 'inf-13', cat: 'Defenses', title: 'Layered LLM Guardrail Pipeline (Fast → Deep)', nodes: ['L1: Rate Limit & Token Cap (1ms)', 'L2: Deterministic PII & XSS Regex (5ms)', 'L3: Semantic Injection Classifier (18ms)', 'L4: Canary Check & Tool Allow-List (4ms)'], footer: 'Defense-in-Depth Under 35ms Latency Budget' },
  { id: 'inf-14', cat: 'Red Teaming', title: 'Continuous AI Red Teaming Stack', nodes: ['NVIDIA garak (Broad Probe Discovery)', 'Microsoft PyRIT (Multi-Turn Campaigns)', 'promptfoo (GitHub Actions CI Gate)', 'Human Red Team (Business Logic)'], footer: 'Test Every Prompt & Model Change Automatically' },
  { id: 'inf-15', cat: 'Supply Chain', title: 'AI-BOM Anatomy (CycloneDX ML-BOM)', nodes: ['Base Model & Weight SHA-256', 'Training / Fine-Tune Dataset Provenance', 'System Prompts & Guardrail Versions', 'Connected Vector DBs & MCP Servers'], footer: '60-Second Impact Analysis During Zero-Days' },
  { id: 'inf-16', cat: 'Supply Chain', title: 'Pickle Deserialization vs Safetensors', nodes: ['Unsafe: .pkl / .pt executes bytecode', 'Risk: Arbitrary RCE on torch.load()', 'Safe: Safetensors (Zero Code Execution)', 'Gate: ModelScan + Private Model Mirror'], footer: 'Scan Weights Like Executable Binaries' },
  { id: 'inf-17', cat: 'Cloud', title: 'Cloud AI Guardrails Matrix (Azure / AWS / GCP)', nodes: ['Azure AI Content Safety + Prompt Shields', 'AWS Bedrock Guardrails + Grounding', 'Google Cloud Model Armor + Vertex IAM', 'Edge: Cloudflare AI Gateway / Prisma AIRS'], footer: 'Multi-Cloud Control Plane Without Lock-In' },
  { id: 'inf-18', cat: 'Enterprise', title: 'Shadow AI Governance via SASE & DLP', nodes: ['Discover: DNS/Proxy GenAI App Inventory', 'Inspect: TLS + PII/Source-Code DLP', 'Coach: Redirect Staff to Sanctioned LLM', 'Monitor: Stream Repeat Alerts to SOC'], footer: 'Enable Safely Instead of Blind Blocking' },
  { id: 'inf-19', cat: 'Attacks', title: 'Prompt Injection vs Jailbreak Cheat Sheet', nodes: ['Jailbreak: Bypasses Model Safety Policy', 'Prompt Injection: Hijacks App Logic/Tools', 'Direct: User Chat Box Payload', 'Indirect (XPIA): Hidden in Email/PDF/Web'], footer: 'Fix With Architecture, Not Regex Blocklists' },
  { id: 'inf-20', cat: 'AI SOC', title: 'AI Incident Response Playbook (6 Steps)', nodes: ['1. Detect: Canary / Token / Tool Alert', '2. Contain: Agent Kill-Switch + Revoke OAuth', '3. Purge: Quarantine Poisoned RAG Chunks', '4–6: Forensics -> Snapshot Restore -> CI Test'], footer: 'Restarting Containers Does Not Clean Vector DBs' },
];

function renderInfographicSvg(item) {
  const colors = ['#7C3AED', '#2563EB', '#0891B2', '#06B6D4'];
  const boxes = item.nodes
    .map((label, i) => {
      const y = 104 + i * 68;
      return `
      <rect x="28" y="${y}" width="544" height="52" rx="10" fill="#13203A" stroke="${colors[i]}" stroke-width="1.6"/>
      <circle cx="52" cy="${y + 26}" r="11" fill="${colors[i]}"/>
      <text x="52" y="${y + 30}" text-anchor="middle" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="700">${i + 1}</text>
      <text x="76" y="${y + 31}" fill="#F1F5F9" font-family="Inter,Arial,sans-serif" font-size="13.5" font-weight="600">${esc(label)}</text>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 430" width="600" height="430" role="img" aria-label="${esc(item.title)}" data-infographic-svg="${item.id}">
  <defs>
    <linearGradient id="grad-${item.id}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#7C3AED"/>
      <stop offset="100%" stop-color="#06B6D4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="430" rx="16" fill="#0B1324"/>
  <rect x="0" y="0" width="600" height="6" fill="url(#grad-${item.id})"/>
  <!-- Top-right TechClick Brand Chip -->
  <rect x="444" y="18" width="132" height="30" rx="7" fill="#FFFFFF"/>
  <text x="510" y="37" text-anchor="middle" fill="#0F172A" font-family="Inter,Arial,sans-serif" font-size="12.5" font-weight="800" font-style="italic">TechClick</text>
  <!-- Category & Title -->
  <text x="28" y="37" fill="#22D3EE" font-family="JetBrains Mono,monospace" font-size="11" font-weight="600">${esc(item.cat.toUpperCase())} · AI SECURITY ACADEMY</text>
  <text x="28" y="72" fill="#FFFFFF" font-family="Inter,Arial,sans-serif" font-size="16" font-weight="700">${esc(item.title.length > 52 ? item.title.slice(0, 50) + '…' : item.title)}</text>
  <line x1="28" y1="86" x2="572" y2="86" stroke="rgba(148,163,184,0.25)" stroke-width="1"/>
  ${boxes}
  <!-- Footer Contact Strip -->
  <rect x="0" y="382" width="600" height="48" fill="#070D1A"/>
  <text x="28" y="401" fill="#A78BFA" font-family="Inter,Arial,sans-serif" font-size="11" font-weight="600">${esc(item.footer)}</text>
  <text x="28" y="418" fill="#94A3B8" font-family="JetBrains Mono,monospace" font-size="10">aisec.techclick.in · WhatsApp: ${esc(SITE.contact.whatsappDisplay)} · ${esc(SITE.contact.email)}</text>
</svg>`;
}

export function buildInfographicsPage() {
  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Infographics', href: '/infographics/' },
  ];

  const bodyHtml = `
  <section class="section">
    <div class="container">
      ${renderBreadcrumbs(crumbs)}
      <span class="eyebrow">20 Code-Built Visual Cheat Sheets</span>
      <h1>AI Security <span class="text-gradient">Infographics Gallery</span></h1>
      <p class="lead">
        20 crisp, original SVG infographics built directly in code (zero stock graphics) — branded with TechClick AI Security Academy contact details. Download any poster as a high-resolution PNG or share directly to LinkedIn.
      </p>

      <div class="grid grid-2" style="margin-top:26px;">
        ${INFOGRAPHICS.map(
          (item) => `
        <article class="card">
          <div style="border-radius:12px;overflow:hidden;border:1px solid var(--border);">
            ${renderInfographicSvg(item)}
          </div>
          <div class="card-meta">
            <span class="badge mono">${item.id.toUpperCase()}</span>
            <span class="tag">${esc(item.cat)}</span>
          </div>
          <h3 style="font-size:1.05rem;">${esc(item.title)}</h3>
          <div class="btn-row">
            <button type="button" class="btn btn-primary btn-sm" data-download-png="${item.id}" data-filename="${item.id}-techclick-aisec.png">Download PNG</button>
            <a class="btn btn-secondary btn-sm" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${SITE.baseUrl}/infographics/#${item.id}`)}" target="_blank" rel="noopener noreferrer">Share on LinkedIn ↗</a>
          </div>
        </article>`
        ).join('')}
      </div>
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'Want Editable Team Posters?',
    title: 'Use These Infographics in Your Security Awareness & Training Programs',
    description: 'Reach out on WhatsApp for corporate AI security awareness packs and live workshops.',
  })}
  `;

  return renderDocument({
    title: '20 AI Security Infographics Gallery (Downloadable PNG)',
    description: 'Download 20 original AI Security infographics: AI Attack Kill Chain, OWASP LLM 2026, Agentic ASI01–10, RAG Attack Surface, MCP Pinning, AI SOC Workflow, Governance Stack & Roadmaps.',
    canonicalPath: '/infographics/',
    currentPath: '/infographics/',
    bodyHtml,
    jsonLd: [breadcrumbJsonLd(crumbs)],
    extraScripts: ['/assets/infographics.js'],
  });
}
