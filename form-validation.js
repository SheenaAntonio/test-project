// Form Validation Module

// Check if a string contains only half-width alphanumeric and symbols
function isHalfWidth(str) {
  const halfWidthRegex = /^[a-zA-Z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]*$/;
  return halfWidthRegex.test(str);
}

// Get full-width character error message
function getCharErrorMsg() {
  const lang = localStorage.getItem('jpTrainingLanguage') || 'en';
  return lang === 'ja'
    ? '半角の英数字でご入力ください'
    : 'Please enter in half-width alphanumeric characters';
}

// Get password strength error message
function getPasswordStrengthMsg() {
  const lang = localStorage.getItem('jpTrainingLanguage') || 'en';
  return lang === 'ja'
    ? '大文字、小文字、数字を含む8文字以上のパスワードをご入力ください'
    : 'Password must contain uppercase, lowercase, and numbers (minimum 8 characters)';
}

// Validate password strength
function validatePasswordStrength(password) {
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const isLongEnough = password.length >= 8;
  return hasUpperCase && hasLowerCase && hasNumber && isLongEnough;
}

// Setup input validation for half-width characters
function setupInputValidation(inputId, errorId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);

  if (!input || !errorEl) return;

  input.addEventListener('input', () => {
    if (input.value && !isHalfWidth(input.value)) {
      input.classList.add('input-error');
      errorEl.textContent = getCharErrorMsg();
      errorEl.classList.add('show');
      return false;
    } else {
      input.classList.remove('input-error');
      errorEl.textContent = '';
      errorEl.classList.remove('show');
      return true;
    }
  });
}

// Setup password strength indicator
function setupPasswordStrengthIndicator(passwordInputId, hintId) {
  const input = document.getElementById(passwordInputId);
  const hint = document.getElementById(hintId);

  if (!input || !hint) return;

  input.addEventListener('input', () => {
    if (!input.value) {
      hint.classList.remove('show', 'valid', 'invalid');
      return;
    }

    const isValid = validatePasswordStrength(input.value);
    hint.classList.add('show');

    if (isValid) {
      hint.classList.remove('invalid');
      hint.classList.add('valid');
      hint.textContent =
        localStorage.getItem('jpTrainingLanguage') === 'ja'
          ? '✓ パスワードが有効です'
          : '✓ Password is valid';
    } else {
      hint.classList.remove('valid');
      hint.classList.add('invalid');
      hint.textContent = getPasswordStrengthMsg();
    }
  });
}

// Setup password visibility toggle
function setupPasswordToggle() {
  const toggleButtons = document.querySelectorAll('.toggle-password');

  toggleButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      const input = button.parentElement.querySelector('input[type="password"], input[type="text"]');
      if (!input) return;

      if (input.type === 'password') {
        input.type = 'text';
        button.classList.add('revealed');
      } else {
        input.type = 'password';
        button.classList.remove('revealed');
      }
    });
  });
}

// Simulate API call for login
async function apiLogin(userId, password) {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      // Check demo account
      const students = JSON.parse(localStorage.getItem('jpTrainingStudents') || '[]');
      const student = students.find(
        (s) => (s.userId === userId || s.email === userId) && s.password === password
      );

      if (student) {
        resolve({ status: 200 });
      } else {
        resolve({ status: 401 });
      }
    }, 300);
  });
}

// Simulate API call for password recovery
async function apiMailRequest(email) {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const students = JSON.parse(localStorage.getItem('jpTrainingStudents') || '[]');
      const student = students.find((s) => s.email === email);

      if (student) {
        resolve({ status: 200 });
      } else {
        resolve({ status: 400 });
      }
    }, 300);
  });
}

// Simulate API call for password change
async function apiChangePassword(userId, newPassword) {
  // Simulate network delay
  return new Promise((resolve) => {
    setTimeout(() => {
      const students = JSON.parse(localStorage.getItem('jpTrainingStudents') || '[]');
      const studentIndex = students.findIndex((s) => s.userId === userId || s.email === userId);

      if (studentIndex === -1) {
        resolve({ status: 404 });
        return;
      }

      // Check if new password is same as current
      if (students[studentIndex].password === newPassword) {
        resolve({
          status: 400,
          code: 'SAME_AS_CURRENT_PASSWORD'
        });
        return;
      }

      // Check password strength
      if (!validatePasswordStrength(newPassword)) {
        resolve({
          status: 400,
          code: null
        });
        return;
      }

      // Update password
      students[studentIndex].password = newPassword;
      localStorage.setItem('jpTrainingStudents', JSON.stringify(students));

      resolve({ status: 200 });
    }, 300);
  });
}

// Initialize form validation on page load
document.addEventListener('DOMContentLoaded', () => {
  // Login page
  setupInputValidation('userId', 'userIdError');
  setupInputValidation('password', 'passwordError');

  // Password recovery page
  setupInputValidation('recoveryEmail', 'emailError');

  // Password reset page
  setupInputValidation('resetUserId', 'userIdError');
  setupInputValidation('resetNewPassword', 'newPasswordError');
  setupPasswordStrengthIndicator('resetNewPassword', 'passwordHint');
  setupInputValidation('resetConfirmPassword', 'confirmPasswordError');

  // All password toggle buttons
  setupPasswordToggle();
});
