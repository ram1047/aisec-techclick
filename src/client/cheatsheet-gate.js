// TechClick Cheatsheet Light Gate (Name + Email + Optional WhatsApp -> Instant A4 PDF Unlock)
(function () {
  'use strict';
  var gate = document.querySelector('[data-cs-gate]');
  if (!gate) return;

  var form = gate.querySelector('[data-cs-form]');
  var status = gate.querySelector('[data-cs-status]');
  var unlockedBox = gate.querySelector('[data-cs-unlocked]');
  var pdfUrl = gate.getAttribute('data-pdf-url');
  var storageKey = 'tc-cs-unlocked';

  function showUnlocked(autoDownload) {
    if (form) form.style.display = 'none';
    if (unlockedBox) unlockedBox.style.display = 'block';
    if (autoDownload && pdfUrl) {
      var a = document.createElement('a');
      a.href = pdfUrl;
      a.download = '';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }

  try {
    if (localStorage.getItem(storageKey) === 'yes') {
      showUnlocked(false);
      return;
    }
  } catch (e) {}

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (form.querySelector('[name="name"]').value || '').trim();
      var email = (form.querySelector('[name="email"]').value || '').trim();
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (status) status.textContent = 'Please enter your name and a valid email address to unlock the PDF.';
        return;
      }
      try { localStorage.setItem(storageKey, 'yes'); } catch (err) {}
      if (status) status.textContent = 'Unlocked! Downloading your TechClick A4 PDF...';
      showUnlocked(true);
    });
  }
})();
