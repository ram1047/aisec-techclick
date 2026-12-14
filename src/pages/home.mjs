// Upgraded Production Homepage for aisec.techclick.in — TechClick AI Security & AI Adoption Academy
// Brand = TechClick only. Zero personal names, zero fake stats/guarantees.
import { SITE, whatsappUrl } from '../data/site.mjs';
import { COURSES, AI_WORK_COURSES } from '../data/courses.mjs';
import { SIMULATORS_HUB } from '../data/simulators-hub.mjs';
import { INFOGRAPHICS_V2 } from '../data/infographics-v2.mjs';
import { CHEATSHEETS } from '../data/cheatsheets.mjs';
import { BLOGS_AIWORK } from '../data/blogs-aiwork.mjs';
import {
  renderDocument,
  renderCourseCard,
  renderCtaBand,
  renderEnquiryForm,
  renderAccordion,
  esc,
} from '../components/layout.mjs';

const ROLE_PATHS = [
  {
    role: 'Non-Technical',
    icon: '💼',
    who: 'Office staff, HR, sales, admin, teachers & freelancers',
    courseTitle: 'AI for Everyone at Work',
    duration: '3 Weeks · Beginner',
    href: '/courses/ai-for-everyone-at-work/',
    simHref: '/simulators/prompt-builder-scorer/',
    simName: 'Prompt Builder & Scorer',
  },
  {
    role: 'Excel & Data',
    icon: '📊',
    who: 'Excel users, MIS executives, accountants & analysts',
    courseTitle: 'AI for Excel & Data Professionals',
    duration: '4 Weeks · Beginner–Int.',
    href: '/courses/ai-for-excel-and-data/',
    simHref: '/simulators/excel-ai-formula-lab/',
    simName: 'Excel AI Formula Lab',
  },
  {
    role: 'Network & Security',
    icon: '🛡️',
    who: 'Network engineers, firewall admins, NOC & SOC analysts',
    courseTitle: 'AI for Network & Security Operations',
    duration: '6 Weeks · Intermediate',
    href: '/courses/ai-for-network-security-operations/',
    simHref: '/simulators/ai-soc-alert-triage/',
    simName: 'AI SOC Alert Triage Sim',
  },
  {
    role: 'Infra & Cloud',
    icon: '⚙️',
    who: 'Sysadmins, cloud/DevOps & operations engineers',
    courseTitle: 'AI for Infrastructure & Cloud Engineers',
    duration: '6 Weeks · Intermediate',
    href: '/courses/ai-for-infrastructure-automation/',
    simHref: '/simulators/ai-agent-workflow-builder/',
    simName: 'AI Agent Workflow Builder',
  },
  {
    role: 'Business Owner',
    icon: '🚀',
    who: 'Founders, SMB owners, managers & consultants',
    courseTitle: 'AI Business Transformation',
    duration: '4 Weeks · No Coding',
    href: '/courses/ai-business-transformation/',
    simHref: '/simulators/ai-roi-calculator/',
    simName: 'AI ROI & Readiness Tools',
  },
];

const HOME_FAQS = [
  {
    q: 'Do I need coding skills to learn AI for my job at TechClick?',
    a: 'No. Our AI for Everyone at Work, AI for Excel & Data, and AI Business Transformation courses require zero coding. Technical tracks (NOC/SOC and Infra/Cloud) teach AI-assisted Python, Ansible, Terraform, and KQL/SPL step by step.',
  },
  {
    q: 'Are the TechClick AI simulators really free and safe to use?',
    a: 'Yes. All 9 browser simulators run 100% locally in your browser using scripted AI responses — no API keys, no credit card, and no real production data required.',
  },
  {
    q: 'How are TechClick courses delivered — live or recorded?',
    a: 'All 5 AI for Work courses and 11 AI Security courses are offered in Live Instructor-Led + Recorded formats, plus custom Corporate Team batches.',
  },
  {
    q: 'Does TechClick provide certificates and placement support?',
    a: 'Yes. Learners who finish the hands-on labs and capstone receive a TechClick Certificate of Completion along with resume, portfolio, and interview placement support.',
  },
  {
    q: 'Can TechClick train our entire SMB or enterprise team on AI?',
    a: 'Yes. Use the "Train your team on AI" corporate block below or message us on WhatsApp (+91-92772-29456) to plan a role-specific workshop for office, Excel, IT/SOC, or management teams.',
  },
  {
    q: 'How do I check if my business is ready to migrate to AI?',
    a: 'Start with our free 20-question Business AI Readiness Quiz (/simulators/business-ai-readiness-quiz/) to get your 5-pillar radar chart and downloadable PDF report, then run the AI ROI Calculator.',
  },
];

export function buildHomePage() {
  const faqAccordions = HOME_FAQS.map((f) => ({
    title: f.q,
    bodyHtml: `<p style="margin:0;">${esc(f.a)}</p>`,
  }));

  const bodyHtml = `
  <!-- HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div>
        <span class="eyebrow">TechClick · AI for Work &amp; AI Security Academy</span>
        <h1>Learn AI for your job. <span class="text-gradient">Secure it. Use it to do more with less.</span></h1>
        <p class="lead">
          TechClick helps working professionals, Excel analysts, network &amp; SOC engineers, infra teams, and Indian business owners adopt AI safely and cut manual workload. Practice free in 9 browser simulators, download 10 A4 cheatsheets and 14 visual guides, and master 16 live + recorded courses.
        </p>
        <div class="btn-row" style="margin-top:24px;">
          <a class="btn btn-primary" href="#choose-path">Choose Your Role Path</a>
          <a class="btn btn-secondary" href="/simulators/">Try 9 Free Simulators</a>
          <a class="btn btn-whatsapp" href="${whatsappUrl()}" target="_blank" rel="noopener noreferrer">WhatsApp Desk</a>
        </div>
        <div class="tag-list" style="margin-top:22px;">
          <span class="tag">5 AI for Work Courses</span>
          <span class="tag">11 AI Security Courses</span>
          <span class="tag">9 Browser Simulators</span>
          <span class="tag">14 Infographics</span>
          <span class="tag">10 A4 PDF Cheatsheets</span>
        </div>
      </div>

      <div class="hero-terminal" aria-label="TechClick AI & Security Sandbox preview">
        <div class="terminal-bar">
          <div class="terminal-dots">
            <span style="background:#EF4444;"></span>
            <span style="background:#F59E0B;"></span>
            <span style="background:#10B981;"></span>
          </div>
          <span>techclick-sandbox · aisec.techclick.in</span>
          <span class="terminal-status">GUARDRAIL ACTIVE</span>
        </div>
        <div class="terminal-body">
          <div><span class="t-prompt">$</span> techclick-ai --track role-based --mode hands-on</div>
          <div><span class="t-violet">[PATH]</span> Office · Excel/MIS · NOC/SOC · Infra/Cloud · Business</div>
          <div><span class="t-ok">[SIMS]</span> 9 browser sandboxes loaded (zero API keys required)</div>
          <div><span class="t-warn">[SAFE]</span> PII redaction + OWASP LLM01–10 + HITL approvals ON</div>
          <div><span class="t-ok">[DOCS]</span> 10 printable A4 PDF cheatsheets + 14 infographics ready</div>
          <div><span class="t-ok">[ROI]</span> Automate repetitive tasks · save hours · work smarter</div>
          <div style="margin-top:10px;color:#94A3B8;">100% browser-based simulators · Live + Recorded courses<span class="t-cursor" aria-hidden="true"></span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- CHOOSE YOUR PATH ROLE SELECTOR -->
  <section class="section" id="choose-path">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Choose Your Path</span>
          <h2>Pick Your Job Role — Start Using AI Today</h2>
          <p>Every role path leads straight to a dedicated live + recorded TechClick course, interactive browser simulator, and printable A4 cheatsheet.</p>
        </div>
        <a class="btn btn-secondary" href="/courses/">View All ${COURSES.length} Courses →</a>
      </div>
      <div class="grid grid-3">
        ${ROLE_PATHS.map(
          (p) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge">${p.icon} ${esc(p.role)}</span>
            <span class="tag">${esc(p.duration)}</span>
          </div>
          <h3><a href="${p.href}" style="color:var(--text);">${esc(p.courseTitle)}</a></h3>
          <p style="font-size:0.88rem;margin:0;">${esc(p.who)}</p>
          <div class="card-footer">
            <div class="btn-row" style="gap:8px;">
              <a class="btn btn-primary btn-sm" href="${p.href}">Open Course →</a>
              <a class="btn btn-secondary btn-sm" href="${p.simHref}">${esc(p.simName)}</a>
            </div>
          </div>
        </article>`
        ).join('')}
        <article class="card" style="border-color:rgba(129,140,248,0.42);">
          <div class="card-meta">
            <span class="badge badge-advanced">🔐 AI Security Track</span>
            <span class="tag">11 Courses · 25 Labs</span>
          </div>
          <h3><a href="/courses/" style="color:var(--text);">Deep AI &amp; LLM Security (AISEC-101 to 400)</a></h3>
          <p style="font-size:0.88rem;margin:0;">OWASP LLM/Agentic 2026, MITRE ATLAS, Red Teaming (garak/PyRIT), AI SOC, GRC &amp; CompTIA SecAI+ prep.</p>
          <div class="card-footer">
            <div class="btn-row" style="gap:8px;">
              <a class="btn btn-primary btn-sm" href="/courses/">Explore AISEC Track →</a>
              <a class="btn btn-secondary btn-sm" href="/labs/">25 Labs</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 5 AI FOR WORK COURSES -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">AI for Work · 5 Flagship Courses</span>
          <h2>Practical AI Courses Built for Indian SMB &amp; Enterprise Roles</h2>
          <p>Live + recorded delivery, hands-on labs, browser simulators, free A4 cheatsheets, capstone project, TechClick certificate, and placement support.</p>
        </div>
        <a class="btn btn-secondary" href="/syllabus/">All 16 Syllabus PDFs →</a>
      </div>
      <div class="grid grid-3">
        ${AI_WORK_COURSES.map((c) => renderCourseCard(c)).join('')}
      </div>
    </div>
  </section>

  <!-- FEATURED SIMULATORS ROW -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">9 Free Browser Simulators</span>
          <h2>Practice AI &amp; Security Live in Your Browser</h2>
          <p>Zero API keys, zero setup — score your prompts, solve Excel formulas, triage 10 SOC alerts, audit firewall rules, test prompt injections, and calculate business AI ROI.</p>
        </div>
        <a class="btn btn-primary" href="/simulators/">Explore All 9 Simulators →</a>
      </div>
      <div class="grid grid-3">
        ${SIMULATORS_HUB.slice(0, 6)
          .map(
            (s, i) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge mono">SIM-0${i + 1}</span>
            <span class="badge">${esc(s.role)}</span>
          </div>
          <h3><a href="/simulators/${s.slug}/" style="color:var(--text);">${esc(s.title)}</a></h3>
          <p style="font-size:0.86rem;margin:0;">${esc(s.goal)}</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/simulators/${s.slug}/">Launch Free Simulator →</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- LATEST INFOGRAPHICS ROW -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">14 Visual Guides · PNG + PDF</span>
          <h2>Latest AI &amp; Security Infographics</h2>
          <p>One-page visual flows for LLMs, Prompt Formula, 25 Excel AI Tasks, SOC/NOC workflows, OWASP LLM Top 10, MCP Agents, and Business AI ROI.</p>
        </div>
        <a class="btn btn-secondary" href="/infographics/">View All 14 Infographics →</a>
      </div>
      <div class="grid grid-4">
        ${INFOGRAPHICS_V2.slice(0, 4)
          .map(
            (ig) => `
        <article class="card">
          <span class="badge">${esc(ig.topic)}</span>
          <h3 style="font-size:1.02rem;"><a href="/infographics/${ig.slug}/" style="color:var(--text);">${esc(ig.title)}</a></h3>
          <p style="font-size:0.84rem;margin:0;">${esc(ig.footer)}</p>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/infographics/${ig.slug}/">View PNG + PDF →</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- CHEATSHEET DOWNLOAD STRIP -->
  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">10 Printable A4 PDFs</span>
          <h2>Free TechClick AI Cheatsheets for Your Desk</h2>
          <p>Copy-ready prompt sheets and checklists for office staff, Excel users, network/SOC engineers, Terraform/Ansible, OWASP LLM, and 90-day business adoption.</p>
        </div>
        <a class="btn btn-primary" href="/cheatsheets/">Browse All 10 Cheatsheets →</a>
      </div>
      <div class="grid grid-4">
        ${CHEATSHEETS.slice(0, 4)
          .map(
            (cs) => `
        <article class="card">
          <span class="badge">${esc(cs.role)}</span>
          <h3 style="font-size:1rem;"><a href="/cheatsheets/${cs.slug}/" style="color:var(--text);">${esc(cs.title)}</a></h3>
          <div class="card-footer">
            <a class="btn btn-secondary btn-sm" href="/cheatsheets/${cs.slug}/">Read &amp; Download PDF →</a>
          </div>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- BLOG HIGHLIGHTS -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Practical Guides</span>
          <h2>Latest AI for Work &amp; Security Articles</h2>
          <p>Step-by-step articles written in simple English with Indian SMB and enterprise examples.</p>
        </div>
        <a class="btn btn-secondary" href="/blog/">Browse All Articles →</a>
      </div>
      <div class="grid grid-3">
        ${BLOGS_AIWORK.slice(0, 3)
          .map(
            (b) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge">${esc(b.category)}</span>
            <span class="tag">${esc(b.readTime)}</span>
          </div>
          <h3 style="font-size:1.05rem;"><a href="/blog/${b.slug}/" style="color:var(--text);">${esc(b.title)}</a></h3>
          <p style="font-size:0.86rem;margin:0;">${esc(b.seoDescription)}</p>
        </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <!-- CORPORATE TRAINING BLOCK: TRAIN YOUR TEAM ON AI -->
  <section class="section" id="corporate-training">
    <div class="container grid grid-2" style="align-items:start;">
      <div>
        <span class="eyebrow">Corporate &amp; SMB Workshops</span>
        <h2>Train Your Team on AI</h2>
        <p class="lead">Upskill your office, Excel/finance, NOC/SOC, infra/cloud, or leadership teams with customised hands-on TechClick workshops — focused on measurable time saved and safe DPDP-compliant AI adoption.</p>
        <ul style="padding-left:20px;color:var(--text-subtle);line-height:1.85;">
          <li><strong>Role-Specific Batches:</strong> Non-technical staff, MIS/Excel, Network/SOC, DevOps/Infra, or Business Leaders.</li>
          <li><strong>Hands-On &amp; Safe:</strong> Live browser simulators, custom prompt libraries, and a 1-page Company AI Usage Policy.</li>
          <li><strong>Flexible Delivery:</strong> Live online or onsite workshops with recorded access and printable A4 cheatsheets.</li>
        </ul>
        <div class="btn-row" style="margin-top:16px;">
          <a class="btn btn-whatsapp" href="${whatsappUrl('Hi TechClick Team, I would like to discuss Corporate / Team AI Training for our organisation.')}" target="_blank" rel="noopener noreferrer">Discuss Team Training on WhatsApp</a>
        </div>
      </div>
      ${renderEnquiryForm({ id: 'corporate-team-enquiry', defaultCourse: 'Corporate / Team AI Training' })}
    </div>
  </section>

  <!-- FAQ SECTION -->
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow">Frequently Asked Questions</span>
          <h2>Everything You Need to Know Before Starting</h2>
        </div>
      </div>
      ${renderAccordion(faqAccordions, 'home-faq')}
    </div>
  </section>

  ${renderCtaBand({
    eyebrow: 'TechClick AI Security & AI Adoption',
    title: 'Ready to Master AI for Your Job — and Use It Safely?',
    description: 'Start with a free browser simulator, download an A4 cheatsheet, or ping our TechClick training desk on WhatsApp for upcoming live + recorded batches.',
    secondaryLabel: 'Explore All 16 Courses',
    secondaryHref: '/courses/',
  })}
  `;

  return renderDocument({
    title: 'Learn AI for Work & Security | TechClick',
    description: 'Learn AI for your job, secure it, and do more with less. 16 TechClick courses, 9 browser simulators, 14 infographics, and 10 printable A4 PDF cheatsheets.',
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
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  });
}
