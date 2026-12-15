(function () {
  var STORAGE_KEY = 'theme';
  var root = document.documentElement;

  function getStoredTheme() {
    try {
      var value = localStorage.getItem(STORAGE_KEY);
      if (value === 'light' || value === 'dark') return value;
    } catch (e) {}
    return null;
  }

  function getPreferredTheme() {
    var stored = getStoredTheme();
    if (stored) return stored;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-theme', theme);

    var sun = document.getElementById('theme-icon-sun');
    var moon = document.getElementById('theme-icon-moon');
    var btn = document.getElementById('theme-toggle');
    var nextLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

    if (sun) sun.style.display = theme === 'dark' ? 'none' : '';
    if (moon) moon.style.display = theme === 'dark' ? '' : 'none';
    if (btn) {
      btn.setAttribute('aria-label', nextLabel);
      btn.setAttribute('title', nextLabel);
      btn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  // Apply before the body paints so there is no flash of the wrong theme.
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    var theme = root.classList.contains('dark') ? 'dark' : 'light';
    applyTheme(theme);

    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        theme = theme === 'dark' ? 'light' : 'dark';
        applyTheme(theme);
        try {
          localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {}
      });
    }

    if (window.matchMedia) {
      var media = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (event) {
        if (getStoredTheme()) return;
        theme = event.matches ? 'dark' : 'light';
        applyTheme(theme);
      };
      if (media.addEventListener) media.addEventListener('change', onChange);
      else if (media.addListener) media.addListener(onChange);
    }
  });
})();
