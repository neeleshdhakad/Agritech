/* ============================================
   Agritech — Signup Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initFormValidation();
  initFormSubmission();
  initInputFocusEffects();
});

/* ── Password Visibility Toggle ── */
function initPasswordToggle() {
  const toggleBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('signupPassword');
  if (!toggleBtn || !passwordInput) return;

  const eyeOpen = toggleBtn.querySelector('.eye-open');
  const eyeClosed = toggleBtn.querySelector('.eye-closed');

  toggleBtn.addEventListener('click', () => {
    const isPassword = passwordInput.type === 'password';
    passwordInput.type = isPassword ? 'text' : 'password';

    if (eyeOpen && eyeClosed) {
      eyeOpen.style.display = isPassword ? 'none' : 'block';
      eyeClosed.style.display = isPassword ? 'block' : 'none';
    }
  });
}

/* ── Form Validation ── */
function initFormValidation() {
  const validationMap = [
    { input: 'fullName', field: 'fullNameField', error: 'fullNameError' },
    { input: 'signupEmail', field: 'emailField', error: 'emailError' },
    { input: 'signupPassword', field: 'passwordField', error: 'passwordError' },
  ];

  validationMap.forEach(({ input, field, error }) => {
    const el = document.getElementById(input);
    if (!el) return;

    el.addEventListener('blur', () => validateSingleField(input, field, error));
    el.addEventListener('input', () => {
      const fieldEl = document.getElementById(field);
      if (fieldEl && fieldEl.classList.contains('has-error')) {
        validateSingleField(input, field, error);
      }
    });
  });
}

function validateSingleField(inputId, fieldId, errorId) {
  const input = document.getElementById(inputId);
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  if (!input || !field) return true;

  const value = input.value.trim();

  switch (inputId) {
    case 'fullName':
      if (!value) { setError(field, error, 'Full name is required'); return false; }
      if (value.length < 2) { setError(field, error, 'Name must be at least 2 characters'); return false; }
      break;

    case 'signupEmail':
      if (!value) { setError(field, error, 'Email address is required'); return false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        setError(field, error, 'Please enter a valid email address');
        return false;
      }
      break;

    case 'signupPassword':
      if (!value) { setError(field, error, 'Password is required'); return false; }
      if (value.length < 8) {
        setError(field, error, 'Must be at least 8 characters');
        return false;
      }
      if (!/[^A-Za-z0-9]/.test(value)) {
        setError(field, error, 'Must include at least one special symbol');
        return false;
      }
      break;
  }

  clearError(field, error);
  return true;
}

function setError(field, errorEl, message) {
  if (field) field.classList.add('has-error');
  if (errorEl) errorEl.textContent = message;
}

function clearError(field, errorEl) {
  if (field) field.classList.remove('has-error');
  if (errorEl) errorEl.textContent = '';
}

/* ── Form Submission ── */
function initFormSubmission() {
  const form = document.getElementById('signupForm');
  const submitBtn = document.getElementById('signupSubmitBtn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all required fields
    const validations = [
      validateSingleField('fullName', 'fullNameField', 'fullNameError'),
      validateSingleField('signupEmail', 'emailField', 'emailError'),
      validateSingleField('signupPassword', 'passwordField', 'passwordError'),
    ];

    if (validations.includes(false)) {
      submitBtn.classList.add('shake');
      setTimeout(() => submitBtn.classList.remove('shake'), 500);
      return;
    }

    // Show loading
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));
      window.location.href = 'dashboard.html';
    } catch (err) {
      console.error('Signup failed:', err);
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
    }
  });

  // Inject shake keyframes
  if (!document.getElementById('signup-shake-styles')) {
    const style = document.createElement('style');
    style.id = 'signup-shake-styles';
    style.textContent = `
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-6px); }
        40% { transform: translateX(6px); }
        60% { transform: translateX(-4px); }
        80% { transform: translateX(4px); }
      }
      .shake { animation: shake 0.4s ease; }
    `;
    document.head.appendChild(style);
  }
}

/* ── Input Focus Ring Effects ── */
function initInputFocusEffects() {
  const inputs = document.querySelectorAll('.signup__input');

  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      input.closest('.signup__field')?.classList.add('is-focused');
    });

    input.addEventListener('blur', () => {
      input.closest('.signup__field')?.classList.remove('is-focused');
    });
  });
}
