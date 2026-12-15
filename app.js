// ==========================================
// EXPENSAVE CORE JS - WISPR FLOW STYLE
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initAndroidDetection();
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
// 3. ACCORDION FAQs (SMOOTH HEIGHT ANIMATION)
// ==========================================
function initFAQs() {
  const faqItems = document.querySelectorAll('.faq-item');

  function openAnswer(item) {
    const answer = item.querySelector('.faq-answer');
    if (!answer) return;

    item.classList.add('active');
    const targetHeight = answer.scrollHeight;
    answer.style.height = targetHeight + 'px';

    const onEnd = (e) => {
      if (e.propertyName !== 'height') return;
      if (item.classList.contains('active')) {
        answer.style.height = 'auto';
      }
      answer.removeEventListener('transitionend', onEnd);
    };
    answer.addEventListener('transitionend', onEnd);
  }

  function closeAnswer(item) {
    const answer = item.querySelector('.faq-answer');
    if (!answer) return;

    // Lock the current height first so the collapse animates smoothly
    answer.style.height = answer.scrollHeight + 'px';
    void answer.offsetHeight;
    item.classList.remove('active');
    answer.style.height = '0px';
  }

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;

    // Reflect the initial open state without animating on page load
    if (item.classList.contains('active')) {
      answer.style.height = 'auto';
    }

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach(other => {
        if (other !== item && other.classList.contains('active')) {
          closeAnswer(other);
        }
      });

      if (isActive) {
        closeAnswer(item);
      } else {
        openAnswer(item);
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
