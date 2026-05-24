// ==========================================
// EXPENSAVE CORE JS - WISPR FLOW STYLE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initAndroidDetection();
  initTheme();
  initMobileMenu();
  initFAQs();
  initNewsletterForm();
  initLegalScroll();
});

// ==========================================
// 0. ANDROID DEVICE DETECTION
// ==========================================
function initAndroidDetection() {
  const urlParams = new URLSearchParams(window.location.search);
  const isAndroid = /Android/i.test(navigator.userAgent) || urlParams.has('android') || urlParams.get('platform') === 'android';
  if (isAndroid) {
    document.documentElement.classList.add('is-android');
  }
}

// ==========================================
// 1. THEME MANAGEMENT (LIGHT / DARK)
// ==========================================
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const savedTheme = localStorage.getItem('expensave-theme');
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcons(savedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = prefersDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', initialTheme);
    updateThemeIcons(initialTheme);
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('expensave-theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('.theme-toggle-btn .material-symbols-outlined');
  icons.forEach(icon => {
    if (theme === 'dark') {
      icon.textContent = 'light_mode';
    } else {
      icon.textContent = 'dark_mode';
    }
  });
}

// ==========================================
// 2. MOBILE NAVIGATION MENU
// ==========================================
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navPanel = document.querySelector('.mobile-nav-panel');

  if (menuBtn && navPanel) {
    menuBtn.addEventListener('click', () => {
      const isExpanded = navPanel.classList.contains('show');
      if (isExpanded) {
        navPanel.classList.remove('show');
        menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
      } else {
        navPanel.classList.add('show');
        menuBtn.innerHTML = '<span class="material-symbols-outlined">close</span>';
      }
    });

    const mobileLinks = navPanel.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        navPanel.classList.remove('show');
        menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
      });
    });
  }
}

// ==========================================
// 3. ACCORDION FAQs
// ==========================================
function initFAQs() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');
      
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('active');
      });

      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ==========================================
// 4. NEWSLETTER FORM
// ==========================================
function initNewsletterForm() {
  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('.newsletter-input');
      if (input && input.value) {
        showToast(`Subscribed! Welcome pack sent to ${input.value}.`, 'success');
        input.value = '';
      }
    });
  });
}

function showToast(message, type = 'success') {
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }

  const icon = type === 'success' ? 'check_circle' : 'error';
  const color = type === 'success' ? 'var(--color-primary)' : 'var(--color-primary)';
  
  toast.innerHTML = `
    <span class="material-symbols-outlined" style="color: ${color}; font-size: 18px;">${icon}</span>
    <span>${message}</span>
  `;

  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4000);
}


// ==========================================
// 6. SCROLLABLE LEGAL NAVIGATION HELPER
// ==========================================
function initLegalScroll() {
  const hash = window.location.hash;
  if (hash) {
    const targetElement = document.querySelector(hash);
    if (targetElement) {
      setTimeout(() => {
        window.scrollTo({
          top: targetElement.offsetTop - 90,
          behavior: 'smooth'
        });
      }, 300);
    }
  }

  const links = document.querySelectorAll('.legal-nav-link, .legal-nav a');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetHash = link.getAttribute('href');
      if (targetHash.startsWith('#')) {
        const targetElement = document.querySelector(targetHash);
        if (targetElement) {
          e.preventDefault();
          window.scrollTo({
            top: targetElement.offsetTop - 90,
            behavior: 'smooth'
          });
          history.pushState(null, null, targetHash);
        }
      }
    });
  });
}
