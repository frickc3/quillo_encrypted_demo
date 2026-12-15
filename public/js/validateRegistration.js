const password = document.getElementById('password');
const confirmation = document.getElementById('confirm-password');

function validatePasswords() {
  const value = password.value;
  const length = Array.from(value).length;
  let error = '';
  if (length < 12 || length > 64) error = 'Use 12 to 64 characters for your password.';
  else if (!/[A-Z]/.test(value)) error = 'Include an uppercase letter (A-Z).';
  else if (!/[0-9]/.test(value)) error = 'Include a number (0-9).';
  else if (!/[!-/:-@\[-`{-~]/.test(value)) error = 'Include a special character, such as ! or #.';

  password.setCustomValidity(error);
  confirmation.setCustomValidity(confirmation.value === value ? '' : 'Passwords must match.');
}

password.form.addEventListener('input', validatePasswords);
password.form.addEventListener('reset', event => {
  event.preventDefault();
  password.form.querySelectorAll('input').forEach(input => {
    input.value = '';
  });
  password.setCustomValidity('');
  confirmation.setCustomValidity('');
  const error = document.getElementById('register-error');
  if (error) error.remove();
});
password.form.addEventListener('submit', event => {
  validatePasswords();
  if (!password.form.reportValidity()) event.preventDefault();
});
