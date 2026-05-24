// index.js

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
  const heroVideo = document.querySelector('.hero-video');

  // Set current year in footer
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // ==================== VIDEO BACKGROUND HANDLING ====================
  if (heroVideo) {
    const playVideo = () => {
      heroVideo.play().catch(error => {
        console.log('Video autoplay failed, showing fallback image:', error);
      });
    };

    playVideo();

    document.addEventListener('click', () => {
      if (heroVideo.paused) {
        playVideo();
      }
    }, { once: true });

    heroVideo.addEventListener('error', () => {
      console.log('Video failed to load, using fallback image');
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        heroVideo.pause();
      } else {
        playVideo();
      }
    });
  }

  // ==================== HAMBURGER MENU TOGGLE ====================
  function openMenu() {
    navMenu.classList.add('active');
    menuOverlay.classList.add('active');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    // Prevent body scroll when menu is open
    body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('active');
    menuOverlay.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    // Restore body scroll
    body.style.overflow = '';
  }

  function toggleMenu() {
    if (navMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Hamburger button click event
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Overlay click to close menu
  menuOverlay.addEventListener('click', closeMenu);

  // Close menu when a navigation link is clicked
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

  // Close menu on window resize if desktop view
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

  // ==================== LANGUAGE TOGGLE ====================
  let isEnglish = true;
  
  const translations = {
    heroTitle: {
      en: 'Local Administration Management System',
      sw: 'Mfumo wa Usimamizi wa Utawala wa Mitaa'
    },
    heroSubtitle: {
      en: 'Improving Community Services Through Digital Transformation',
      sw: 'Kuboresha Huduma za Jamii Kupitia Mabadiliko ya Kidijitali'
    },
    heroDescription: {
      en: 'A comprehensive platform for managing citizens, issuing documents, handling payments, and fostering transparent communication between local government and residents.',
      sw: 'Jukwaa kamili la kusimamia wananchi, kutoa nyaraka, kushughulikia malipo, na kuimarisha mawasiliano ya wazi kati ya serikali ya mtaa na wakazi.'
    }
  };

  languageToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langText.textContent = isEnglish ? 'EN' : 'SW';
    
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');
    
    if (heroTitle) {
      heroTitle.textContent = isEnglish ? translations.heroTitle.en : translations.heroTitle.sw;
    }
    if (heroSubtitle) {
      heroSubtitle.textContent = isEnglish ? translations.heroSubtitle.en : translations.heroSubtitle.sw;
    }
    if (heroDescription) {
      heroDescription.textContent = isEnglish ? translations.heroDescription.en : translations.heroDescription.sw;
    }
    
    [heroTitle, heroSubtitle, heroDescription].forEach(el => {
      if (el) {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = 'fadeInUp 0.5s ease forwards';
      }
    });
  });

  // ==================== STICKY NAVBAR & ACTIVE LINK HIGHLIGHTING ====================
  const sections = document.querySelectorAll('section[id]');
  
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

    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  });

  // ==================== SCROLL REVEAL ANIMATION ====================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        
        if (entry.target.classList.contains('stat-item')) {
          const numberEl = entry.target.querySelector('.stat-number');
          if (numberEl && !numberEl.classList.contains('counted')) {
            animateCounter(numberEl);
            numberEl.classList.add('counted');
          }
        }
        
        revealObserver.unobserve(entry.target);
      }
    });
  }, { 
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  scrollRevealElements.forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.stat-item').forEach(item => {
    revealObserver.observe(item);
  });

  // ==================== ANIMATED COUNTER ====================
  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        element.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current).toLocaleString();
      }
    }, 16);
  }

  // ==================== BACK TO TOP BUTTON ====================
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ 
      top: 0, 
      behavior: 'smooth' 
    });
  });

  // ==================== SMOOTH SCROLLING ====================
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

  console.log('🏛️ LAMS - Local Administration Management System');
  console.log('✅ Hamburger menu ready');
  console.log('✅ Video background active');
  console.log('✅ Dark mode available');
  console.log('✅ Language toggle ready');
});