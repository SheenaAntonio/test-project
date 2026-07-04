const STORAGE_KEY = 'jpTrainingStudents';

const translations = {
  en: {
    languageLabel: 'Language / 言語',
    heroTitle: 'Student Portal',
    heroDescription: 'Access your courses, timetable, assignments, and progress reports in one place.',
    feature1: 'Live class schedule',
    feature2: 'Learning progress tracking',
    feature3: 'Announcements and deadlines',
    tabLogin: 'Log In',
    tabSignup: 'Sign Up',
    welcomeTitle: 'Welcome to JP Training',
    welcomeSubtitle: 'Choose a path to continue to your student portal.',
    choiceLoginTitle: 'Existing Student',
    choiceLoginText: 'Log in to your account and continue learning.',
    choiceSignupTitle: 'New Student',
    choiceSignupText: 'Create an account and join the portal.',
    authTitleLogin: 'Log In',
    authTitleSignup: 'Sign Up',
    authSubtitleLogin: 'For students who already have an account.',
    authSubtitleSignup: 'For new students who need to create an account.',
    userLabel: 'User ID or Email Address',
    userPlaceholder: 'student@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: '••••••••',
    loginButton: 'Log In',
    forgotLink: 'Forgot your password? Click here to reset',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Alex Morgan',
    newUserLabel: 'Create User ID',
    newUserPlaceholder: 'alex2026',
    newEmailLabel: 'Email Address',
    newEmailPlaceholder: 'alex@example.com',
    newPasswordLabel: 'Create Password',
    newPasswordPlaceholder: '••••••••',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: '••••••••',
    signupButton: 'Sign Up',
    emptyUser: 'Please enter your User ID or Email Address',
    emptyPassword: 'Please enter your password',
    invalidLogin: 'Invalid account or password',
    emptyFullName: 'Please enter your full name',
    emptyUserId: 'Please create a user ID',
    emptyEmail: 'Please enter your email address',
    emptySignupPassword: 'Please create a password',
    passwordMismatch: 'Passwords do not match',
    accountExists: 'That user ID or email is already registered',
    signupSuccess: 'Account created successfully. You can now log in.',
    passwordRecoveryTitle: 'Password Recovery',
    passwordRecoverySubtitle: 'Enter your email address to receive a password reset link.',
    passwordResetTitle: 'Reset Password',
    passwordResetSubtitle: 'Enter your new password below.',
    sendButton: 'Send Reset Link',
    backToLogin: 'Back to Log In',
    dashboardLabel: 'Dashboard',
    logoutButton: 'Logout',
    userInfoLabel: 'User Information',
    coursesLabel: 'Courses',
    testLabel: 'Tests',
    userInfoTitle: 'User Information',
    coursesTitle: 'My Courses',
    testsTitle: 'Tests',
    noCoursesMessage: 'No courses assigned yet.',
    noTestsMessage: 'No tests available.',
    backToTop: '↑ Back to Top',
    nameLabel: 'Name',
    userIdLabel: 'User ID',
    emailLabel: 'Email',
    recoveryEmailSent: 'Please check your email for password reset instructions.',
    passwordUpdated: 'Password updated successfully. You can now log in.',
    invalidEmail: 'Email address not found in our system.',
    currentUser: 'Logged in as',
    accountDisabled: 'This account cannot be used',
    unexpectedError: 'An unexpected error occurred',
    samePassword: 'Please enter a new password that is different from the current one.',
    invalidPasswordStrength: 'The password does not meet the input rules.'
  },
  ja: {
    languageLabel: '言語 / Language',
    heroTitle: '学生ポータル',
    heroDescription: '授業、時間割、課題、進捗状況を1か所で確認できます。',
    feature1: 'リアルタイムな授業スケジュール',
    feature2: '学習進捗の管理',
    feature3: 'お知らせと締切',
    tabLogin: 'ログイン',
    tabSignup: '新規登録',
    welcomeTitle: 'JP Training へようこそ',
    welcomeSubtitle: '学生ポータルに進むために、どちらかを選択してください。',
    choiceLoginTitle: '既存の学生',
    choiceLoginText: 'アカウントにログインして学習を続けます。',
    choiceSignupTitle: '新規学生',
    choiceSignupText: 'アカウントを作成してポータルに参加します。',
    authTitleLogin: 'ログイン',
    authTitleSignup: '新規登録',
    authSubtitleLogin: 'すでにアカウントをお持ちの学生向けです。',
    authSubtitleSignup: '新しい学生用のアカウントを作成します。',
    userLabel: 'ユーザーIDまたはメールアドレス',
    userPlaceholder: 'student@example.com',
    passwordLabel: 'パスワード',
    passwordPlaceholder: '••••••••',
    loginButton: 'ログイン',
    forgotLink: 'パスワードを忘れた場合はこちらで再発行',
    fullNameLabel: '氏名',
    fullNamePlaceholder: '山田 太郎',
    newUserLabel: 'ユーザーIDを作成',
    newUserPlaceholder: 'taro2026',
    newEmailLabel: 'メールアドレス',
    newEmailPlaceholder: 'taro@example.com',
    newPasswordLabel: 'パスワードを作成',
    newPasswordPlaceholder: '••••••••',
    confirmPasswordLabel: 'パスワード確認',
    confirmPasswordPlaceholder: '••••••••',
    signupButton: '登録する',
    emptyUser: 'ユーザーIDまたはメールアドレスを入力してください',
    emptyPassword: 'パスワードを入力してください',
    invalidLogin: 'アカウントもしくはパスワードが違っています',
    emptyFullName: '氏名を入力してください',
    emptyUserId: 'ユーザーIDを作成してください',
    emptyEmail: 'メールアドレスを入力してください',
    emptySignupPassword: 'パスワードを作成してください',
    passwordMismatch: 'パスワードが一致しません',
    accountExists: 'そのユーザーIDまたはメールアドレスはすでに登録されています',
    signupSuccess: 'アカウントが作成されました。ログインしてください。',
    passwordRecoveryTitle: 'パスワード再発行',
    passwordRecoverySubtitle: 'パスワードをリセットするために、メールアドレスを入力してください。',
    passwordResetTitle: 'パスワード再設定',
    passwordResetSubtitle: '新しいパスワードを入力してください。',
    sendButton: 'リセットリンクを送信',
    backToLogin: 'ログインに戻る',
    dashboardLabel: 'ダッシュボード',
    logoutButton: 'ログアウト',
    userInfoLabel: 'ユーザー情報',
    coursesLabel: 'コース',
    testLabel: 'テスト',
    userInfoTitle: 'ユーザー情報',
    coursesTitle: '私のコース',
    testsTitle: 'テスト',
    noCoursesMessage: 'まだコースが割り当てられていません。',
    noTestsMessage: 'テストはありません。',
    backToTop: '↑ トップに戻る',
    nameLabel: '名前',
    userIdLabel: 'ユーザーID',
    emailLabel: 'メール',
    recoveryEmailSent: 'パスワードリセット手順については、メールをご確認ください。',
    passwordUpdated: 'パスワードが更新されました。ログインできます。',
    invalidEmail: 'そのメールアドレスはシステムに見つかりません。',
    currentUser: 'ログイン: ',
    accountDisabled: 'このアカウントは使用できません',
    unexpectedError: '予期しないエラーが発生しました',
    samePassword: '現在のパスワードと異なるパスワードを入力してください。',
    invalidPasswordStrength: 'パスワードは入力ルールを満たしていません。'
  }
};

const LANGUAGE_KEY = 'jpTrainingLanguage';
let currentLanguage = 'en';

function seedDemoAccount() {
  const existingAccounts = getStoredStudents();
  if (existingAccounts.length === 0) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([{ fullName: 'Demo Student', userId: 'student', email: 'student@example.com', password: 'password123' }]));
  }
}

function getStoredStudents() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch (error) {
    return [];
  }
}

function saveStudent(student) {
  const students = getStoredStudents();
  students.push(student);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
}

function applyLanguage(language) {
  currentLanguage = language;
  localStorage.setItem(LANGUAGE_KEY, language);
  document.documentElement.lang = language;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.getAttribute('data-i18n');
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.getAttribute('data-i18n-placeholder');
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  clearMessage();
}

function clearMessage() {
  const formMessage = document.getElementById('formMessage');
  if (formMessage) {
    formMessage.textContent = '';
    formMessage.hidden = true;
    formMessage.className = 'status-message';
  }
}

function showMessage(message, isError = false) {
  const formMessage = document.getElementById('formMessage');
  if (!formMessage) return;
  formMessage.textContent = message;
  formMessage.hidden = false;
  formMessage.className = isError ? 'error-message' : 'success-message';
}

function setActiveNavButton() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.top-actions a');
  
  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.remove('active', 'primary');
    
    if ((currentPage === 'index.html' && href === 'index.html') ||
        (currentPage === 'login.html' && href === 'login.html') ||
        (currentPage === 'signup.html' && href === 'signup.html')) {
      link.classList.add('active', 'primary');
    }
  });
}

function initAuth() {
  setActiveNavButton();
  
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
    languageSelect.value = savedLanguage;
    applyLanguage(savedLanguage);

    languageSelect.addEventListener('change', (event) => {
      applyLanguage(event.target.value);
    });
  }

  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const userId = document.getElementById('userId').value.trim();
      const password = document.getElementById('password').value.trim();

      if (!userId) {
        showMessage(translations[currentLanguage].emptyUser, true);
        return;
      }

      if (!password) {
        showMessage(translations[currentLanguage].emptyPassword, true);
        return;
      }

      // Check for full-width characters
      if (!isHalfWidth(userId) || !isHalfWidth(password)) {
        showMessage(translations[currentLanguage].emptyUser, true);
        return;
      }

      // Call API
      const response = await apiLogin(userId, password);

      if (response.status === 200) {
        const students = getStoredStudents();
        const matchedStudent = students.find((student) =>
          (student.userId === userId || student.email === userId) && student.password === password
        );
        localStorage.setItem('currentUser', JSON.stringify(matchedStudent));
        setTimeout(() => {
          window.location.href = 'dashboard.html';
        }, 300);
      } else if (response.status === 401) {
        showMessage(translations[currentLanguage].invalidLogin, true);
      } else if (response.status === 403) {
        const msg = translations[currentLanguage]['accountDisabled'] || 'This account cannot be used';
        showMessage(msg, true);
      } else {
        const msg = translations[currentLanguage]['unexpectedError'] || 'An unexpected error occurred';
        showMessage(msg, true);
      }
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const newUserId = document.getElementById('newUserId').value.trim();
      const newEmail = document.getElementById('newEmail').value.trim();
      const newPassword = document.getElementById('newPassword').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();

      if (!fullName) {
        showMessage(translations[currentLanguage].emptyFullName, true);
        return;
      }

      if (!newUserId) {
        showMessage(translations[currentLanguage].emptyUserId, true);
        return;
      }

      if (!newEmail) {
        showMessage(translations[currentLanguage].emptyEmail, true);
        return;
      }

      if (!newPassword) {
        showMessage(translations[currentLanguage].emptySignupPassword, true);
        return;
      }

      if (newPassword !== confirmPassword) {
        showMessage(translations[currentLanguage].passwordMismatch, true);
        return;
      }

      const students = getStoredStudents();
      const existingStudent = students.find((student) => student.userId === newUserId || student.email === newEmail);
      if (existingStudent) {
        showMessage(translations[currentLanguage].accountExists, true);
        return;
      }

      saveStudent({ fullName, userId: newUserId, email: newEmail, password: newPassword });
      signupForm.reset();
      showMessage(translations[currentLanguage].signupSuccess, false);
    });
  }

  // Password Recovery Form Handler
  const recoveryForm = document.getElementById('recoveryForm');
  if (recoveryForm) {
    recoveryForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const email = document.getElementById('recoveryEmail').value.trim();

      if (!email) {
        showMessage(translations[currentLanguage].emptyEmail, true);
        return;
      }

      if (!isHalfWidth(email)) {
        showMessage(translations[currentLanguage].emptyEmail, true);
        return;
      }

      // Call API
      const response = await apiMailRequest(email);

      if (response.status === 200) {
        const msg = translations[currentLanguage]['recoveryEmailSent'] || 'Email sent to the target address';
        showMessage(msg, false);
        recoveryForm.reset();
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 2000);
      } else {
        const msg = translations[currentLanguage]['unexpectedError'] || 'An unexpected error occurred';
        showMessage(msg, true);
      }
    });
  }

  // Password Reset Form Handler
  const resetForm = document.getElementById('resetForm');
  if (resetForm) {
    resetForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const userId = document.getElementById('resetUserId').value.trim();
      const newPassword = document.getElementById('resetNewPassword').value.trim();
      const confirmPassword = document.getElementById('resetConfirmPassword').value.trim();

      if (!userId) {
        showMessage(translations[currentLanguage].emptyUser, true);
        return;
      }

      if (!newPassword) {
        showMessage(translations[currentLanguage].emptySignupPassword, true);
        return;
      }

      if (newPassword !== confirmPassword) {
        showMessage(translations[currentLanguage].passwordMismatch, true);
        return;
      }

      if (!isHalfWidth(userId) || !isHalfWidth(newPassword)) {
        showMessage(translations[currentLanguage].emptyUser, true);
        return;
      }

      // Call API
      const response = await apiChangePassword(userId, newPassword);

      if (response.status === 200) {
        const msg = translations[currentLanguage]['passwordUpdated'] || 'Password updated successfully. You can now log in.';
        showMessage(msg, false);
        resetForm.reset();
        setTimeout(() => {
          window.location.href = 'login.html';
        }, 2000);
      } else if (response.status === 400) {
        if (response.code === 'SAME_AS_CURRENT_PASSWORD') {
          const msg =
            translations[currentLanguage]['samePassword'] ||
            'Please enter a new password that is different from the current one.';
          showMessage(msg, true);
        } else if (response.code === null) {
          const msg =
            translations[currentLanguage]['invalidPasswordStrength'] ||
            'The password does not meet the input rules.';
          showMessage(msg, true);
        } else {
          const msg = translations[currentLanguage]['unexpectedError'] || 'An unexpected error occurred';
          showMessage(msg, true);
        }
      } else {
        const msg = translations[currentLanguage]['unexpectedError'] || 'An unexpected error occurred';
        showMessage(msg, true);
      }
    });
  }
}

seedDemoAccount();
initAuth();
applyLanguage(currentLanguage);
