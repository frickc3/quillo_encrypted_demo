document.addEventListener('DOMContentLoaded', function () {
  function wireToggle(btnId, inputId, eyeId, eyeOffId, label) {
    var btn = document.getElementById(btnId);
    var input = document.getElementById(inputId);
    var eye = document.getElementById(eyeId);
    var eyeOff = document.getElementById(eyeOffId);
    if (!btn || !input || !eye || !eyeOff) return;

    btn.addEventListener('click', function () {
      var show = input.type === 'password';
      var caret = input.selectionStart;

      input.type = show ? 'text' : 'password';
      // Inline styles are used because Font Awesome's unlayered CSS overrides
      // Tailwind's layered `hidden` utility on the <i> elements.
      eye.style.display = show ? 'none' : '';
      eyeOff.style.display = show ? '' : 'none';
      btn.setAttribute('aria-pressed', String(show));
      btn.setAttribute('aria-label', (show ? 'Hide ' : 'Show ') + label);

      input.focus();
      if (caret !== null) {
        try { input.setSelectionRange(caret, caret); } catch (e) {}
      }
    });
  }

  wireToggle('toggle-btn', 'password', 'eye-icon', 'eye-off-icon', 'password');
  wireToggle('toggle-confirm-btn', 'confirm-password', 'eye-confirm-icon', 'eye-off-confirm-icon', 'confirm password');
})