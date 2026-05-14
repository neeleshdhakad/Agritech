/* ============================================
   Agritech — Login Page Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initPasswordToggle();
  initFormValidation();
  initFormSubmission();
  initInputAnimations();
});

/* ── Password Visibility Toggle ── */
function initPasswordToggle() {
  const toggleBtn = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('loginPassword');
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

/* ── Real-time Validation ── */
function initFormValidation() {
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');

  if (emailInput) {
    emailInput.addEventListener('blur', () => validateEmail(emailInput));
    emailInput.addEventListener('input', () => {
      const field = document.getElementById('emailField');
      if (field && field.classList.contains('has-error')) {
        validateEmail(emailInput);
      }
    });
  }

  if (passwordInput) {
    passwordInput.addEventListener('blur', () => validatePassword(passwordInput));
    passwordInput.addEventListener('input', () => {
      const field = document.getElementById('passwordField');
      if (field && field.classList.contains('has-error')) {
        validatePassword(passwordInput);
      }
    });
  }
}

function validateEmail(input) {
  const field = document.getElementById('emailField');
  const error = document.getElementById('emailError');
  const value = input.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!value) {
    setError(field, error, 'Email address is required');
    return false;
  }
  if (!emailRegex.test(value)) {
    setError(field, error, 'Please enter a valid email address');
    return false;
  }
  clearError(field, error);
  return true;
}

function validatePassword(input) {
  const field = document.getElementById('passwordField');
  const error = document.getElementById('passwordError');
  const value = input.value;

  if (!value) {
    setError(field, error, 'Password is required');
    return false;
  }
  if (value.length < 6) {
    setError(field, error, 'Password must be at least 6 characters');
    return false;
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
  const form = document.getElementById('loginForm');
  const submitBtn = document.getElementById('loginSubmitBtn');
  if (!form || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');

    const isEmailValid = validateEmail(emailInput);
    const isPasswordValid = validatePassword(passwordInput);

    if (!isEmailValid || !isPasswordValid) {
      // Shake the button
      submitBtn.classList.add('shake');
      setTimeout(() => submitBtn.classList.remove('shake'), 500);
      return;
    }

    // Show loading state
    submitBtn.classList.add('is-loading');
    submitBtn.disabled = true;

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Success — redirect to dashboard
      window.location.href = 'dashboard.html';
    } catch (error) {
      console.error('Login failed:', error);
      submitBtn.classList.remove('is-loading');
      submitBtn.disabled = false;
    }
  });
}

/* ── Input Focus Animations ── */
function initInputAnimations() {
  const inputs = document.querySelectorAll('.login__input');

  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      input.closest('.login__input-wrap').classList.add('is-focused');
    });

    input.addEventListener('blur', () => {
      input.closest('.login__input-wrap').classList.remove('is-focused');
    });
  });

  // Inject shake animation
  if (!document.getElementById('login-extra-styles')) {
    const style = document.createElement('style');
    style.id = 'login-extra-styles';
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
