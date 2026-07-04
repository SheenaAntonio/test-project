// Dashboard functionality
const CURRENT_USER_KEY = 'currentUser';
const LANGUAGE_KEY = 'jpTrainingLanguage';

function getCurrentUser() {
  const userJSON = localStorage.getItem(CURRENT_USER_KEY);
  return userJSON ? JSON.parse(userJSON) : null;
}

function logout() {
  localStorage.removeItem(CURRENT_USER_KEY);
  window.location.href = 'login.html';
}

function checkAuth() {
  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

function displayUserInfo() {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  document.getElementById('displayName').textContent = currentUser.fullName || '-';
  document.getElementById('displayUserId').textContent = currentUser.userId || '-';
  document.getElementById('displayEmail').textContent = currentUser.email || '-';
}

function setupSidebarNavigation() {
  const menuItems = document.querySelectorAll('.menu-item');
  const sections = document.querySelectorAll('.content-section');

  menuItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = item.getAttribute('href').substring(1);

      // Remove active class from all items and sections
      menuItems.forEach((m) => m.classList.remove('active'));
      sections.forEach((s) => s.classList.remove('active'));

      // Add active class to clicked item and corresponding section
      item.classList.add('active');
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });
}

function setupLogout() {
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
  }

  const backToTopBtn = document.querySelector('.back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

// Initialize dashboard on page load
window.addEventListener('DOMContentLoaded', () => {
  // Check authentication
  if (!checkAuth()) return;

  // Display user information
  displayUserInfo();

  // Setup sidebar navigation
  setupSidebarNavigation();

  // Setup logout and other buttons
  setupLogout();
});
