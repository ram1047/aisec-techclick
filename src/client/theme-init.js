// Prevents dark/light theme flash before CSS renders
(function () {
  try {
    var saved = localStorage.getItem('aisec-theme');
    if (saved === 'light' || saved === 'dark') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch (e) {}
})();
