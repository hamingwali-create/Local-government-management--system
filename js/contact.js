// contact.js

document.addEventListener('DOMContentLoaded', () => {
  // ==================== DOM ELEMENTS ====================
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('backToTop');
  const scrollRevealElements = document.querySelectorAll('.scroll-reveal');
  const languageToggle = document.getElementById('languageToggle');
  const langText = document.querySelector('.lang-text');
  const yearSpan = document.getElementById('year');
  const faqQuestions = document.querySelectorAll('.faq-question');
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const sendAnotherBtn = document.getElementById('sendAnother');

  // Set current year in footer
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // ==================== HAMBURGER MENU ====================
  function openMenu() {
    navMenu.classList.add('active');
    menuOverlay.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    body.style.overflow = '';
  }

  function toggleMenu() {
    if (navMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  menuOverlay.addEventListener('click', closeMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Close menu with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Close menu on window resize to desktop view
  window.addEventListener('resize', () => {
    if (window.innerWidth > 992 && navMenu.classList.contains('active')) {
      closeMenu();
    }
  });

  // ==================== DARK/LIGHT MODE TOGGLE ====================
  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // ==================== LANGUAGE TOGGLE (English/Swahili) ====================
  let isEnglish = true;

  // Translations for key page elements
  const translations = {
    heroTitle: {
      en: 'Contact Us',
      sw: 'Wasiliana Nasi'
    },
    heroSubtitle: {
      en: 'We Are Here To Help You Anytime',
      sw: 'Tuko Hapa Kukusaidia Wakati Wowote'
    },
    heroDescription: {
      en: 'Reach out to your local administration office for support, inquiries, or service assistance. Our team is dedicated to serving you.',
      sw: 'Wasiliana na ofisi yako ya utawala wa mtaa kwa msaada, maswali, au usaidizi wa huduma. Timu yetu imejitolea kukuhudumia.'
    },
    getInTouch: {
      en: 'Get In Touch',
      sw: 'Wasiliana Nasi'
    },
    sendMessage: {
      en: 'Send Us a Message',
      sw: 'Tutumie Ujumbe'
    },
    officeAddress: {
      en: 'Office Address',
      sw: 'Anwani ya Ofisi'
    },
    phoneNumber: {
      en: 'Phone Number',
      sw: 'Nambari ya Simu'
    },
    emailAddress: {
      en: 'Email Address',
      sw: 'Anwani ya Barua Pepe'
    },
    workingHours: {
      en: 'Working Hours',
      sw: 'Saa za Kazi'
    }
  };

  languageToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langText.textContent = isEnglish ? 'EN' : 'SW';

    // Update hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');

    if (heroTitle) heroTitle.textContent = isEnglish ? translations.heroTitle.en : translations.heroTitle.sw;
    if (heroSubtitle) heroSubtitle.textContent = isEnglish ? translations.heroSubtitle.en : translations.heroSubtitle.sw;
    if (heroDescription) heroDescription.textContent = isEnglish ? translations.heroDescription.en : translations.heroDescription.sw;

    // Animate text changes
    [heroTitle, heroSubtitle, heroDescription].forEach(el => {
      if (el) {
        el.style.animation = 'none';
        el.offsetHeight; // Trigger reflow
        el.style.animation = 'fadeInUp 0.5s ease forwards';
      }
    });
  });

  // ==================== CONTACT FORM VALIDATION ====================
  const fullNameInput = document.getElementById('fullName');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  const fullNameError = document.getElementById('fullNameError');
  const emailError = document.getElementById('emailError');
  const phoneError = document.getElementById('phoneError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  // Clear error messages on input
  [fullNameInput, emailInput, phoneInput, subjectInput, messageInput].forEach(input => {
    if (input) {
      input.addEventListener('input', () => {
        const errorElement = document.getElementById(input.id + 'Error');
        if (errorElement) errorElement.textContent = '';
      });
    }
  });

  // Form submission
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Reset all error messages
    fullNameError.textContent = '';
    emailError.textContent = '';
    phoneError.textContent = '';
    subjectError.textContent = '';
    messageError.textContent = '';

    let isValid = true;

    // Validate Full Name
    if (!fullNameInput.value.trim()) {
      fullNameError.textContent = 'Full name is required';
      isValid = false;
    } else if (fullNameInput.value.trim().length < 3) {
      fullNameError.textContent = 'Name must be at least 3 characters';
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Email address is required';
      isValid = false;
    } else if (!emailRegex.test(emailInput.value.trim())) {
      emailError.textContent = 'Please enter a valid email address';
      isValid = false;
    }

    // Validate Phone (optional but must be valid if provided)
    if (phoneInput.value.trim() && !/^[\d\s\+\-\(\)]{7,15}$/.test(phoneInput.value.trim())) {
      phoneError.textContent = 'Please enter a valid phone number';
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value) {
      subjectError.textContent = 'Please select a subject';
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim()) {
      messageError.textContent = 'Message is required';
      isValid = false;
    } else if (messageInput.value.trim().length < 10) {
      messageError.textContent = 'Message must be at least 10 characters';
      isValid = false;
    }

    // If valid, show success message
    if (isValid) {
      // Hide the form
      contactForm.classList.add('hidden');
      // Show success message
      formSuccess.classList.add('show');
      // Scroll to success message
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
      
      // Log form data (for demonstration)
      console.log('Form submitted successfully:', {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        subject: subjectInput.value,
        message: messageInput.value.trim()
      });
    } else {
      // Scroll to the first error
      const firstError = document.querySelector('.error-message:not(:empty)');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  });

  // Send Another Message button
  sendAnotherBtn.addEventListener('click', () => {
    // Reset form
    contactForm.reset();
    // Clear all error messages
    [fullNameError, emailError, phoneError, subjectError, messageError].forEach(el => {
      if (el) el.textContent = '';
    });
    // Show form, hide success
    contactForm.classList.remove('hidden');
    formSuccess.classList.remove('show');
    // Scroll to form
    contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // ==================== FAQ ACCORDION ====================
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
        item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle current FAQ item
      if (!isActive) {
        faqItem.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ==================== SCROLL REVEAL ANIMATION ====================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  scrollRevealElements.forEach(el => revealObserver.observe(el));

  // ==================== STICKY NAVBAR & BACK TO TOP ====================
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Back to top button click
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ==================== SMOOTH SCROLLING FOR ANCHOR LINKS ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === "#" || href === "#!") return;
      
      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar').offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==================== INITIAL SCROLL EVENT ====================
  window.dispatchEvent(new Event('scroll'));

  console.log('📞 LAMS Contact Page - Initialized Successfully');
  console.log('✅ Hamburger menu ready | 🌓 Dark mode active | 🌐 Language toggle ready');
  console.log('✅ Form validation active | 📋 FAQ accordion ready');
});