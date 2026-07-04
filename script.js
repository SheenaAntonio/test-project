const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const dashboard = document.getElementById('dashboard');
const userIdInput = document.getElementById('userId');
const passwordInput = document.getElementById('password');
const fullNameInput = document.getElementById('fullName');
const newUserIdInput = document.getElementById('newUserId');
const newEmailInput = document.getElementById('newEmail');
const newPasswordInput = document.getElementById('newPassword');
const confirmPasswordInput = document.getElementById('confirmPassword');
const languageSelect = document.getElementById('languageSelect');
const showLoginButton = document.getElementById('showLogin');
const showSignupButton = document.getElementById('showSignup');
const authChoice = document.getElementById('authChoice');
const authContent = document.getElementById('authContent');
const authTitle = document.getElementById('authTitle');
const authSubtitle = document.getElementById('authSubtitle');
const formMessage = document.getElementById('formMessage');

const STORAGE_KEY = 'jpTrainingStudents';

const translations = {
  en: {
    languageLabel: 'Language / 言語',
    heroTitle: 'Student Portal',
    heroDescription: 'Access your courses, timetable, assignments, and progress reports in one place.',
    feature1: 'Live class schedule',
    feature2: 'Learning progress tracking',
    feature3: 'Announcements and deadlines',
    chooseAccountTitle: 'Choose an option',
    chooseAccountSubtitle: 'Select whether you are a new student or an existing student.',
    tabLogin: 'Log In',
    tabSignup: 'Sign Up',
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
    dashboardTitle: 'Welcome back, Student',
    dashboardSubtitle: 'Your portal overview is ready.',
    courseCardTitle: 'My Courses',
    courseCardText: '6 active modules',
    scheduleCardTitle: 'Schedule',
    scheduleCardText: '3 classes today',
    progressCardTitle: 'Progress',
    progressCardText: '82% completed',
    emptyUser: 'Please enter your User ID or Email Address',
    emptyPassword: 'Please enter your password',
    invalidLogin: 'Invalid account or password',
    emptyFullName: 'Please enter your full name',
    emptyUserId: 'Please create a user ID',
    emptyEmail: 'Please enter your email address',
    emptySignupPassword: 'Please create a password',
    passwordMismatch: 'Passwords do not match',
    accountExists: 'That user ID or email is already registered',
    signupSuccess: 'Account created successfully. You can now log in.'
  },
  ja: {
    languageLabel: '言語 / Language',
    heroTitle: '学生ポータル',
    heroDescription: '授業、時間割、課題、進捗状況を1か所で確認できます。',
    feature1: 'リアルタイムな授業スケジュール',
    feature2: '学習進捗の管理',
    feature3: 'お知らせと締切',
    chooseAccountTitle: '選択してください',
    chooseAccountSubtitle: '新規学生か、すでに登録済みの学生かを選択してください。',
    tabLogin: 'ログイン',
    tabSignup: '新規登録',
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
    dashboardTitle: 'おかえりなさい、学生さん',
    dashboardSubtitle: 'ポータルの概要を確認できます。',
    courseCardTitle: '受講中のコース',
    courseCardText: '6件のアクティブなモジュール',
    scheduleCardTitle: '時間割',
    scheduleCardText: '本日の授業は3件です',
    progressCardTitle: '進捗状況',
    progressCardText: '82%完了',
    emptyUser: 'ユーザーIDまたはメールアドレスを入力してください',
    emptyPassword: 'パスワードを入力してください',
    invalidLogin: 'アカウントもしくはパスワードが違っています',
    emptyFullName: '氏名を入力してください',
    emptyUserId: 'ユーザーIDを作成してください',
    emptyEmail: 'メールアドレスを入力してください',
    emptySignupPassword: 'パスワードを作成してください',
    passwordMismatch: 'パスワードが一致しません',
    accountExists: 'そのユーザーIDまたはメールアドレスはすでに登録されています',
    signupSuccess: 'アカウントが作成されました。ログインしてください。'
  }
};

let currentLanguage = 'en';
let authMode = 'login';

function seedDemoAccount() {
  const existingAccounts = getStoredStudents();
  if (existingAccounts.length === 0) {
    const demoAccount = {
      fullName: 'Demo Student',
      userId: 'student',
      email: 'student@example.com',
      password: 'password123'
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify([demoAccount]));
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

  setAuthMode(authMode);
  clearMessage();
}

function setAuthMode(mode) {
  authMode = mode;
  authChoice.hidden = true;
  authContent.hidden = false;
  loginForm.hidden = mode !== 'login';
  signupForm.hidden = mode !== 'signup';
  showLoginButton.classList.toggle('active', mode === 'login');
  showSignupButton.classList.toggle('active', mode === 'signup');

  authTitle.textContent = translations[currentLanguage][mode === 'login' ? 'authTitleLogin' : 'authTitleSignup'];
  authSubtitle.textContent = translations[currentLanguage][mode === 'login' ? 'authSubtitleLogin' : 'authSubtitleSignup'];
}

function clearMessage() {
  formMessage.textContent = '';
  formMessage.hidden = true;
  formMessage.className = 'status-message';
}

function showMessage(message, isError = false) {
  formMessage.textContent = message;
  formMessage.hidden = false;
  formMessage.className = isError ? 'error-message' : 'success-message';
}

showLoginButton.addEventListener('click', () => setAuthMode('login'));
showSignupButton.addEventListener('click', () => setAuthMode('signup'));
languageSelect.addEventListener('change', (event) => {
  applyLanguage(event.target.value);
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const userId = userIdInput.value.trim();
  const password = passwordInput.value.trim();

  if (!userId) {
    showMessage(translations[currentLanguage].emptyUser, true);
    return;
  }

  if (!password) {
    showMessage(translations[currentLanguage].emptyPassword, true);
    return;
  }

  const students = getStoredStudents();
  const matchedStudent = students.find((student) =>
    (student.userId === userId || student.email === userId) && student.password === password
  );

  if (matchedStudent) {
    clearMessage();
    authChoice.hidden = true;
    authContent.hidden = true;
    loginForm.hidden = true;
    signupForm.hidden = true;
    dashboard.hidden = false;
    return;
  }

  showMessage(translations[currentLanguage].invalidLogin, true);
});

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fullName = fullNameInput.value.trim();
  const newUserId = newUserIdInput.value.trim();
  const newEmail = newEmailInput.value.trim();
  const newPassword = newPasswordInput.value.trim();
  const confirmPassword = confirmPasswordInput.value.trim();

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
  const existingStudent = students.find(
    (student) => student.userId === newUserId || student.email === newEmail
  );

  if (existingStudent) {
    showMessage(translations[currentLanguage].accountExists, true);
    return;
  }

  saveStudent({ fullName, userId: newUserId, email: newEmail, password: newPassword });
  signupForm.reset();
  setAuthMode('login');
  showMessage(translations[currentLanguage].signupSuccess, false);
});

seedDemoAccount();
applyLanguage(currentLanguage);
