// TechClick AI Security Academy — AI Advisor Chatbot with Seamless WhatsApp Agent Handoff
// 100% client-side, instant answers, zero API cost, routes to live WhatsApp agent on request
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919277229456';
  var WHATSAPP_DISPLAY = '+91-92772-29456';

  var root = document.getElementById('ai-chat-widget');
  if (!root) return;

  var toggleBtn = root.querySelector('[data-chat-toggle]');
  var closeBtn = root.querySelector('[data-chat-close]');
  var panel = root.querySelector('[data-chat-panel]');
  var messagesEl = root.querySelector('[data-chat-messages]');
  var form = root.querySelector('[data-chat-form]');
  var input = root.querySelector('[data-chat-input]');
  var quickWrap = root.querySelector('[data-chat-quick]');
  var handoffBtn = root.querySelector('[data-chat-handoff]');

  var userHistory = [];
  var initialized = false;

  function buildWhatsAppUrl(customSummary) {
    var page = window.location.pathname || '/';
    var context = customSummary || (userHistory.length ? userHistory.slice(-2).join(' | ') : 'AI Security courses, batches, and fees');
    var msg =
      'Hi TechClick AI Security Academy Team, I was chatting with the AI Advisor on aisec.techclick.in (' +
      page +
      ') and would like to talk to a live agent.\n\nMy query: ' +
      context;
    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function addMessage(sender, htmlContent, waAction) {
    var row = document.createElement('div');
    row.className = 'ai-msg ai-msg-' + sender;

    var bubble = document.createElement('div');
    bubble.className = 'ai-msg-bubble';
    bubble.innerHTML = htmlContent;

    if (waAction) {
      var cta = document.createElement('a');
      cta.className = 'ai-wa-handoff-btn';
      cta.href = buildWhatsAppUrl(waAction.summary);
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
      cta.innerHTML =
        '<span>💬 ' + escapeHtml(waAction.label || 'Connect with Live Agent on WhatsApp') + ' →</span>';
      bubble.appendChild(cta);
    }

    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function wantsHumanAgent(q) {
    return /\b(agent|human|live|talk to|speak|call|callback|call back|whatsapp|counselor|counsellor|advisor|mentor|person|representative|support team|contact|phone|number|enroll|enrol|join|admission|register|fee|fees|price|pricing|cost|discount|batch|schedule|timing|demo|corporate|b2b|hire|quote)\b/i.test(q);
  }

  function answerQuery(rawText) {
    var q = rawText.trim().toLowerCase();

    // 1. Explicit agent / human / WhatsApp / fees / enrollment routing
    if (/\b(agent|human|live|talk to|speak|call|callback|whatsapp|counselor|counsellor|representative|person|phone|number)\b/i.test(q)) {
      return {
        html:
          '<strong>Connecting you to a Live TechClick Agent</strong><br/>Our Lucknow AI Security training desk (' +
          WHATSAPP_DISPLAY +
          ') is ready to help you directly on WhatsApp with personalized guidance, batch timings, and fees. Click below — your question is already pre-filled:',
        wa: { label: 'Chat with Live Agent on WhatsApp', summary: rawText },
      };
    }

    // 2. Fees / Pricing / Batch / Enrollment / Demo
    if (/\b(fee|fees|price|pricing|cost|discount|batch|timing|schedule|demo|enroll|enrol|admission|join)\b/i.test(q)) {
      return {
        html:
          '<strong>Fees, Upcoming Batches &amp; Free Demo</strong><br/>We offer <strong>Live Instructor-Led</strong>, <strong>Self-Paced + Doubt Sessions</strong>, and <strong>Corporate</strong> formats for AISEC-101 to AISEC-400.<br/>For the latest fee structure, EMI/combo offers, and next live batch date, connect directly with our training advisor on WhatsApp or visit <a href="/enquiry/">Training Enquiry</a>.',
        wa: { label: 'Get Fees & Batch Details on WhatsApp', summary: rawText },
      };
    }

    // 3. Simulators
    if (/\b(sim|simulator|simulators|playground|prompt injection|rag|mcp|red vs blue|guardrail|novabot)\b/i.test(q)) {
      return {
        html:
          '<strong>8 Free Browser-Based AI Attack Simulators</strong><br/>Practice safely in your browser with zero API cost:<br/>• Prompt Injection (7 levels) &amp; Indirect Injection<br/>• RAG Poisoning &amp; Agent Tool Abuse (ASI02)<br/>• MCP Server Trust &amp; Guardrail Builder<br/>• AI SOC Triage &amp; Red vs Blue Arena<br/><a href="/simulator/">Launch AI Attack Simulator →</a>',
        wa: null,
      };
    }

    // 4. Labs / NovaFin
    if (/\b(lab|labs|novafin|hands-on|hands on|practical|range|garak|pyrit|promptfoo)\b/i.test(q)) {
      return {
        html:
          '<strong>25 Guided NovaFin Bank Enterprise Labs</strong><br/>Follow a realistic banking AI story from asset discovery &amp; threat modeling (Labs 01–06), RAG/Agent/MCP attacks (Labs 07–11), garak/PyRIT/promptfoo red teaming (Labs 12–16), to AI SOC, Cloud, NIST AI RMF, ISO 42001 &amp; Capstone (Labs 17–25).<br/><a href="/labs/">Browse All 25 Labs →</a>',
        wa: null,
      };
    }

    // 5. Certifications
    if (/\b(cert|certification|certifications|secai|comptia|aaism|isaca|aigp|iapp|caisp|exam)\b/i.test(q)) {
      return {
        html:
          '<strong>AI Security Certifications Alignment</strong><br/>Our curriculum maps cleanly to:<br/>• <strong>CompTIA SecAI+ (CY0-001)</strong> — Technical AI Security<br/>• <strong>ISACA AAISM</strong> — AI Security Management<br/>• <strong>IAPP AIGP</strong> — AI Governance &amp; Privacy<br/>• <strong>CAISP</strong> — Hands-on AI Security Practitioner<br/><a href="/certifications/">Compare Certs &amp; Take the Fit Quiz →</a>',
        wa: null,
      };
    }

    // 6a. Applied AI for Work Courses (AIW-01 to AIW-05)
    if (/\b(excel|sheet|spreadsheet|vba|mis|office|business|migrate|migration|sme|owner|founder|less resource|automate|automation|no-code|nocode|n8n|zapier|infra|infrastructure|sysadmin|operation|operations|cheatsheet|pdf|roi|readiness)\b/i.test(q)) {
      return {
        html:
          '<strong>5 Practical "AI for Work" Courses (Live + Recorded)</strong><br/>• <a href="/courses/ai-for-everyone-at-work/">AI for Everyone at Work</a> (Non-Technical, 3w)<br/>• <a href="/courses/ai-for-excel-and-data/">AI for Excel &amp; Data</a> (4w)<br/>• <a href="/courses/ai-for-network-security-operations/">AI for Network &amp; Security Ops (NOC/SOC)</a> (6w)<br/>• <a href="/courses/ai-for-infrastructure-automation/">AI for Infrastructure &amp; Cloud</a> (6w)<br/>• <a href="/courses/ai-business-transformation/">AI Business Transformation</a> (4w)<br/>Also try our <a href="/simulators/">9 Free Simulators</a> &amp; <a href="/cheatsheets/">10 A4 Cheatsheets</a>!',
        wa: { label: 'Ask Live Agent About Courses & Fees', summary: rawText },
      };
    }

    // 6. Courses / Syllabus / Curriculum
    if (/\b(course|courses|syllabus|curriculum|pdf|aisec|module|modules|learn|start|beginner|fresher)\b/i.test(q)) {
      return {
        html:
          '<strong>16 Structured Courses (2 Complete Tracks)</strong><br/>• <strong>AI Security (11 Courses):</strong> AISEC-101 to AISEC-400 (LLM, OWASP/ATLAS, Prompt, RAG, MCP, Red Team, AI SOC, GRC, Cloud)<br/>• <strong>Applied AI for Work &amp; Business (5 Courses):</strong> AIWORK-101 to 105 (IT Infra, NetSec/Cyber Ops, Excel Mastery, Business AI Migration &amp; No-Code Automation)<br/><a href="/courses/">Explore All 16 Courses →</a> · <a href="/syllabus/">Download Syllabus PDFs →</a>',
        wa: null,
      };
    }

    // 7. Career Roadmaps / Placement / Interview Q&A
    if (/\b(roadmap|career|job|placement|interview|qa|q&a|salary|transition|soc|network|cloud|dev|grc)\b/i.test(q)) {
      return {
        html:
          '<strong>Career Roadmaps, Interview Prep &amp; Placement</strong><br/>• <strong>6 Role-Based Roadmaps</strong> (Network, SOC, Dev, Cloud, Fresher, GRC → AI Security): <a href="/roadmaps/">View Roadmaps →</a><br/>• <strong>Top 50 AI Security Interview Q&amp;A</strong>: <a href="/interview-qa/">Read Q&amp;A →</a><br/>• <strong>Placement Assistance</strong> (resume, mock interviews, lab portfolio): <a href="/placement/">View Placement →</a>',
        wa: null,
      };
    }

    // 8. Corporate / AI SOC B2B Services
    if (/\b(corporate|b2b|company|enterprise|soc service|audit|pentest|red team service)\b/i.test(q)) {
      return {
        html:
          '<strong>Enterprise AI SOC &amp; Corporate Training</strong><br/>TechClick provides B2B AI security assessments, LLM/Agent red teaming, guardrail architecture, and custom corporate team training.<br/><a href="/ai-soc-services/">View AI SOC Services →</a>',
        wa: { label: 'Discuss Corporate Needs on WhatsApp', summary: rawText },
      };
    }

    // 9. Greetings
    if (/^(hi|hello|hey|namaste|good morning|good evening|hii+)\b/i.test(q)) {
      return {
        html:
          'Hello! 👋 Welcome to <strong>TechClick AI Security Academy</strong>. Ask me anything about our <strong>16 courses</strong> (11 AI Security + 5 Applied AI for Infra, NetSec, Excel &amp; Business), <strong>8 browser simulators</strong>, <strong>25 NovaFin labs</strong>, <strong>certifications</strong>, or <strong>fees &amp; batches</strong> — or click below anytime to talk to a live agent on WhatsApp.',
        wa: null,
      };
    }

    // 10. Smart fallback with direct WhatsApp agent handoff
    return {
      html:
        'Great question! I can instantly answer about <strong>Courses (AISEC-101–400)</strong>, <strong>8 Live Simulators</strong>, <strong>25 Labs</strong>, <strong>Certifications (SecAI+/AAISM/AIGP)</strong>, <strong>Roadmaps</strong>, and <strong>Syllabus PDFs</strong>.<br/><br/>For specific or personalized guidance, our live team can answer right away on WhatsApp:',
      wa: { label: 'Talk to a Live Agent on WhatsApp', summary: rawText },
    };
  }

  function handleUserMessage(text) {
    var clean = text.trim();
    if (!clean) return;
    userHistory.push(clean);
    addMessage('user', escapeHtml(clean));

    // Brief natural typing delay
    window.setTimeout(function () {
      var reply = answerQuery(clean);
      addMessage('bot', reply.html, reply.wa);
    }, 220);
  }

  function openChat() {
    panel.setAttribute('data-open', 'true');
    toggleBtn.setAttribute('aria-expanded', 'true');
    if (!initialized) {
      initialized = true;
      addMessage(
        'bot',
        'Hi! 👋 I’m the <strong>TechClick AI Advisor</strong>. Ask me about courses, simulators, 25 NovaFin labs, certifications, or career roadmaps.<br/><span style="color:var(--text-muted);font-size:0.78rem;">Need a human counselor? Tap <strong>Talk to Agent (WhatsApp)</strong> anytime.</span>'
      );
    }
    if (input) input.focus();
  }

  function closeChat() {
    panel.setAttribute('data-open', 'false');
    toggleBtn.setAttribute('aria-expanded', 'false');
  }

  toggleBtn.addEventListener('click', function () {
    var isOpen = panel.getAttribute('data-open') === 'true';
    if (isOpen) closeChat();
    else openChat();
  });

  if (closeBtn) closeBtn.addEventListener('click', closeChat);

  if (handoffBtn) {
    handoffBtn.addEventListener('click', function () {
      window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    });
  }

  if (quickWrap) {
    quickWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-quick-q]');
      if (!btn) return;
      var q = btn.getAttribute('data-quick-q');
      if (q === '__WHATSAPP__') {
        addMessage('user', 'Talk to Live Agent on WhatsApp');
        window.setTimeout(function () {
          addMessage(
            'bot',
            'Sure! Tap below to connect directly with our live TechClick training desk on WhatsApp (' + WHATSAPP_DISPLAY + '):',
            { label: 'Open WhatsApp Live Chat', summary: userHistory.slice(-2).join(' | ') || 'Requesting live agent assistance' }
          );
        }, 160);
        return;
      }
      handleUserMessage(q);
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!input) return;
      var val = input.value;
      input.value = '';
      handleUserMessage(val);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.getAttribute('data-open') === 'true') {
      closeChat();
    }
  });
})();
