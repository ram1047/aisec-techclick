// TechClick AI Security Academy — Shared Client Interactions (lightweight, zero deps)
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '919277229456';
  var CONTACT_EMAIL = 'support@techclick.in';

  // 1. Dark / Light Theme Toggle
  var html = document.documentElement;
  var themeBtn = document.querySelector('[data-theme-toggle]');
  var themeIcon = document.querySelector('[data-theme-icon]');
  function syncThemeIcon() {
    var isLight = html.getAttribute('data-theme') === 'light';
    if (themeIcon) themeIcon.textContent = isLight ? '☾' : '☀';
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      try { localStorage.setItem('aisec-theme', next); } catch (e) {}
      syncThemeIcon();
    });
  }

  // 2. Desktop "More" Dropdown
  document.querySelectorAll('[data-dropdown]').forEach(function (dd) {
    var btn = dd.querySelector('[data-dropdown-toggle]');
    if (!btn) return;
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dd.getAttribute('data-open') === 'true';
      dd.setAttribute('data-open', open ? 'false' : 'true');
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
    document.addEventListener('click', function (e) {
      if (!dd.contains(e.target)) {
        dd.setAttribute('data-open', 'false');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // 3. Mobile Nav Drawer
  var mobileBtn = document.querySelector('[data-mobile-toggle]');
  var mobileDrawer = document.querySelector('[data-mobile-drawer]');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', function () {
      var open = mobileDrawer.getAttribute('data-open') === 'true';
      mobileDrawer.setAttribute('data-open', open ? 'false' : 'true');
      mobileBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });
  }

  // 4. Reusable Accordions
  document.querySelectorAll('[data-accordion-item]').forEach(function (item) {
    var btn = item.querySelector('.accordion-trigger');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = item.getAttribute('data-open') === 'true';
      item.setAttribute('data-open', open ? 'false' : 'true');
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      var icon = btn.querySelector('span[aria-hidden="true"]');
      if (icon) icon.textContent = open ? '+' : '−';
    });
  });

  // 5. Course Catalog Filtering & Search
  var courseCards = Array.prototype.slice.call(document.querySelectorAll('[data-course-card]'));
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-course-filter]'));
  var searchInput = document.querySelector('[data-course-search]');
  var countEl = document.querySelector('[data-course-count]');
  var activeLevel = 'all';

  function applyCourseFilter() {
    if (!courseCards.length) return;
    var q = searchInput ? searchInput.value.trim().toLowerCase() : '';
    var visible = 0;
    courseCards.forEach(function (card) {
      var level = card.getAttribute('data-level') || '';
      var text = card.getAttribute('data-search') || '';
      var okLevel = activeLevel === 'all' || level === activeLevel;
      var okQuery = !q || text.indexOf(q) !== -1;
      card.style.display = okLevel && okQuery ? '' : 'none';
      if (okLevel && okQuery) visible++;
    });
    if (countEl) countEl.textContent = visible + ' of ' + courseCards.length + ' courses shown';
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeLevel = btn.getAttribute('data-course-filter') || 'all';
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      applyCourseFilter();
    });
  });
  if (searchInput) searchInput.addEventListener('input', applyCourseFilter);

  // 5b. Top 50 Q&A Filtering & Search
  var qaItems = Array.prototype.slice.call(document.querySelectorAll('[data-qa-item]'));
  var qaBtns = Array.prototype.slice.call(document.querySelectorAll('[data-qa-cat]'));
  var qaSearch = document.querySelector('[data-qa-search]');
  var qaCount = document.querySelector('[data-qa-count]');
  var activeQaCat = 'all';

  function applyQaFilter() {
    if (!qaItems.length) return;
    var q = qaSearch ? qaSearch.value.trim().toLowerCase() : '';
    var visible = 0;
    qaItems.forEach(function (item) {
      var cat = item.getAttribute('data-cat') || '';
      var text = item.getAttribute('data-search') || '';
      var okCat = activeQaCat === 'all' || cat === activeQaCat;
      var okQ = !q || text.indexOf(q) !== -1;
      item.style.display = okCat && okQ ? '' : 'none';
      if (okCat && okQ) visible++;
    });
    if (qaCount) qaCount.textContent = visible + ' of ' + qaItems.length + ' questions shown';
  }
  qaBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeQaCat = btn.getAttribute('data-qa-cat') || 'all';
      qaBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      applyQaFilter();
    });
  });
  if (qaSearch) qaSearch.addEventListener('input', applyQaFilter);

  // 6. Certification Recommendation Quiz
  var quizEl = document.querySelector('[data-cert-quiz]');
  if (quizEl) {
    var answers = {};
    var resultBox = quizEl.querySelector('[data-quiz-result]');
    var CERT_LABELS = {
      'secai-plus': { name: 'CompTIA SecAI+ (CY0-001)', why: 'Ideal vendor-neutral technical credential covering AI foundations, attacks, RAG/agentic defense, and SOC.', courses: 'AISEC-101, 102, 201–204, 301, 302, 304', href: '#secai-plus' },
      'caisp': { name: 'CAISP (Practical AI Security Assessment)', why: 'Best fit for hands-on pentesters, AppSec engineers, and red teamers who want lab-proven credentials.', courses: 'AISEC-201, 202, 203, 204, 301, 400', href: '#caisp' },
      'aaism': { name: 'ISACA AAISM', why: 'Designed for CISM/CISSP holders and security leaders driving enterprise AI security programs.', courses: 'AISEC-102, 302, 303, 400', href: '#aaism' },
      'aigp': { name: 'IAPP AIGP', why: 'Top choice for GRC, privacy, and compliance pros navigating NIST AI RMF, ISO 42001, EU AI Act & India DPDP Act.', courses: 'AISEC-101, 102, 303', href: '#aigp' }
    };

    quizEl.querySelectorAll('[data-quiz-opt]').forEach(function (opt) {
      opt.addEventListener('click', function () {
        var qid = opt.getAttribute('data-qid');
        var scores = JSON.parse(opt.getAttribute('data-scores') || '{}');
        answers[qid] = scores;
        quizEl.querySelectorAll('[data-qid="' + qid + '"]').forEach(function (sib) {
          sib.setAttribute('data-selected', sib === opt ? 'true' : 'false');
        });
        if (Object.keys(answers).length >= 3 && resultBox) {
          var totals = { 'secai-plus': 0, caisp: 0, aaism: 0, aigp: 0 };
          Object.keys(answers).forEach(function (k) {
            Object.keys(answers[k]).forEach(function (cid) {
              totals[cid] = (totals[cid] || 0) + answers[k][cid];
            });
          });
          var bestId = Object.keys(totals).sort(function (a, b) { return totals[b] - totals[a]; })[0];
          var rec = CERT_LABELS[bestId];
          resultBox.hidden = false;
          resultBox.innerHTML =
            '<p class="eyebrow" style="margin-bottom:8px;">Recommended Match</p>' +
            '<h3 style="margin-bottom:6px;">' + rec.name + '</h3>' +
            '<p style="margin-bottom:8px;">' + rec.why + '</p>' +
            '<p style="font-size:0.86rem;margin-bottom:12px;"><strong>Mapped TechClick Courses:</strong> ' + rec.courses + '</p>' +
            '<div class="btn-row"><a class="btn btn-primary btn-sm" href="' + rec.href + '">Jump to Cert Details</a><a class="btn btn-secondary btn-sm" href="/courses/">Explore Mapped Courses</a></div>';
        }
      });
    });
  }

  // 7. Enquiry Forms (Honeypot + Client Rate Limit + WhatsApp/Email dispatch)
  var lastSubmitTs = 0;
  document.querySelectorAll('[data-enquiry-form]').forEach(function (form) {
    var chosenChannel = 'whatsapp';
    form.querySelectorAll('button[data-channel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        chosenChannel = btn.getAttribute('data-channel') || 'whatsapp';
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var statusEl = form.querySelector('[data-form-status]');
      var hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== '') {
        if (statusEl) statusEl.textContent = 'Submission blocked.';
        return;
      }
      var now = Date.now();
      if (now - lastSubmitTs < 8000) {
        if (statusEl) statusEl.textContent = 'Please wait a few seconds before sending another enquiry.';
        return;
      }
      var name = (form.querySelector('[name="name"]') || {}).value || '';
      var phone = (form.querySelector('[name="phone"]') || {}).value || '';
      var email = (form.querySelector('[name="email"]') || {}).value || '';
      var course = (form.querySelector('[name="course"]') || {}).value || '';
      var mode = (form.querySelector('[name="mode"]') || {}).value || '';
      var notes = (form.querySelector('[name="notes"]') || {}).value || '';

      if (!name.trim() || !phone.trim() || !email.trim()) {
        if (statusEl) statusEl.textContent = 'Please fill in your Name, WhatsApp/Phone, and Email.';
        return;
      }
      lastSubmitTs = now;
      var text =
        'Hi TechClick AI Security Academy,\n' +
        'Name: ' + name.trim() + '\n' +
        'Phone: ' + phone.trim() + '\n' +
        'Email: ' + email.trim() + '\n' +
        'Course/Track: ' + course + '\n' +
        'Mode: ' + mode + '\n' +
        (notes.trim() ? 'Notes: ' + notes.trim() + '\n' : '') +
        'Please share batch details and fees.';

      if (chosenChannel === 'email') {
        var mailHref = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('AI Security Academy Enquiry — ' + course) + '&body=' + encodeURIComponent(text);
        window.location.href = mailHref;
        if (statusEl) statusEl.textContent = 'Opening your email client to send enquiry to ' + CONTACT_EMAIL + '.';
      } else {
        var waHref = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);
        window.open(waHref, '_blank', 'noopener,noreferrer');
        if (statusEl) statusEl.textContent = 'Opening WhatsApp with your pre-filled enquiry.';
      }
    });
  });
})();
