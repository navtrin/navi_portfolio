// ==========================================================================
// NAVI MAHARAJ PORTFOLIO - INTERACTIVE SCRIPT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (navLinks.classList.contains('mobile-open')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close menu when clicking nav items
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-open');
        const icon = menuToggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }

  // 3. App Fullscreen / Interactive Modal
  const appModal = document.getElementById('app-modal');
  const openAppBtns = document.querySelectorAll('.open-app-modal');
  const closeAppBtn = document.getElementById('close-app-modal');

  openAppBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (appModal) {
        appModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeAppBtn && appModal) {
    closeAppBtn.addEventListener('click', () => {
      appModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    appModal.addEventListener('click', (e) => {
      if (e.target === appModal) {
        appModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // 4. Coming Soon Social Modal Handler (for Instagram & YouTube)
  const socialModal = document.getElementById('social-modal');
  const closeSocialBtn = document.getElementById('close-social-modal');
  const socialModalTitle = document.getElementById('social-modal-title');
  const socialModalText = document.getElementById('social-modal-text');
  const comingSoonLinks = document.querySelectorAll('[data-social-status="coming-soon"]');

  comingSoonLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = link.getAttribute('data-platform') || 'Social Channel';
      if (socialModalTitle && socialModalText && socialModal) {
        socialModalTitle.textContent = `${platform} Launching Soon`;
        socialModalText.textContent = `Thank you for your interest! My ${platform} channel is currently in preparation and will be live shortly with project walk-throughs, tutorials, and data analytics insights.`;
        socialModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeSocialBtn && socialModal) {
    closeSocialBtn.addEventListener('click', () => {
      socialModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    socialModal.addEventListener('click', (e) => {
      if (e.target === socialModal) {
        socialModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // 5. Contact Form Handler with Toast Notice
  const contactForm = document.getElementById('contact-form');
  const toastNotice = document.getElementById('toast-notice');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sender-name')?.value || 'Friend';
      
      // Show confirmation toast
      showToast(`Thank you, ${name}! Your message has been sent successfully.`);
      contactForm.reset();
    });
  }

  function showToast(message) {
    if (!toastNotice) return;
    toastNotice.querySelector('.toast-msg').textContent = message;
    toastNotice.classList.add('show');
    setTimeout(() => {
      toastNotice.classList.remove('show');
    }, 4500);
  }

  // 6. Active Nav Link on Scroll
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navItem = document.querySelector(`.nav-links a[href*='${sectionId}']`);

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        if (navItem) navItem.classList.add('active');
      } else {
        if (navItem) navItem.classList.remove('active');
      }
    });
  });
});
