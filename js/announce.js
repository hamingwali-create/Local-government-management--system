// announcement.js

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
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const sortFilter = document.getElementById('sortFilter');
  const announcementGrid = document.getElementById('announcementGrid');
  const noResults = document.getElementById('noResults');
  const modalOverlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('announcementModal');
  const modalClose = document.getElementById('modalClose');
  const subscribeForm = document.getElementById('subscribeForm');
  const subscribeSuccess = document.getElementById('subscribeSuccess');

  // Set current year
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // ==================== ANNOUNCEMENT DATA ====================
  const announcements = [
    { id: 1, title: 'Monthly Community Health Screening', category: 'health', date: '2026-06-20', summary: 'Free health screening for all community members at the central health center. Services include blood pressure, diabetes, and vision checks.', image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'The local administration is pleased to announce the monthly community health screening program. All residents are invited to participate in this free health initiative. Services provided include blood pressure monitoring, diabetes screening, vision checks, and general health consultations. The event will take place at the Central Health Center from 8:00 AM to 4:00 PM. No appointment is necessary. Please bring your identification documents.' },
    { id: 2, title: 'Public Notice: New Business Permit Guidelines', category: 'notice', date: '2026-06-18', summary: 'Updated guidelines for business permit applications. All business owners must comply with the new regulations effective next month.', image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'The Local Administration Office hereby issues a public notice regarding updated business permit guidelines. Effective from July 1, 2026, all businesses operating within the jurisdiction must comply with the new regulations. Key changes include updated documentation requirements, revised fee structures, and new health and safety standards. Business owners are advised to visit the LAMS portal or the administration office to review the complete guidelines.' },
    { id: 3, title: 'Quarterly Community Development Forum', category: 'meeting', date: '2026-06-25', summary: 'Join us for the quarterly community development forum to discuss infrastructure projects and community improvement initiatives.', image: 'https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'All community members are cordially invited to attend the Quarterly Community Development Forum. This important meeting will cover upcoming infrastructure projects, budget allocations for the next fiscal year, and various community improvement initiatives. Your input and participation are highly valued. The forum will be held at the Community Hall on Main Street from 10:00 AM to 1:00 PM. Refreshments will be provided.' },
    { id: 4, title: 'New Public Library Construction Begins', category: 'development', date: '2026-06-15', summary: 'Construction of the new state-of-the-art public library has commenced. Expected completion by December 2026.', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'We are excited to announce that construction of the new public library has officially begun. This state-of-the-art facility will feature digital learning centers, a children\'s reading area, computer labs, and a community meeting space. The project is expected to be completed by December 2026. During construction, temporary library services will be available at the Community Center. We apologize for any inconvenience and appreciate your patience.' },
    { id: 5, title: 'Emergency Weather Alert: Heavy Rainfall', category: 'emergency', date: '2026-06-14', summary: 'Heavy rainfall expected from June 20-22. Residents in low-lying areas advised to take precautions.', image: 'https://images.unsplash.com/photo-1527482797697-8795b05eeb6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'EMERGENCY ALERT: The meteorological department has issued a heavy rainfall warning for our area from June 20 to June 22, 2026. Residents in low-lying and flood-prone areas are strongly advised to take necessary precautions. Emergency response teams are on standby. Please avoid unnecessary travel during heavy downpours. For emergencies, contact the local administration hotline at +255 123 456 789. Stay safe and stay informed.' },
    { id: 6, title: 'Free ICT Training for Youth', category: 'education', date: '2026-06-12', summary: 'Registration open for free ICT training program for youth aged 18-30. Limited slots available.', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'The Local Administration is launching a free ICT training program for youth aged 18-30 years. The program covers computer literacy, digital skills, online safety, and basic programming. Training will be conducted at the Community Technology Center. Registration is now open and slots are limited. Interested participants should register through the LAMS portal or visit the administration office. Certificate of completion will be awarded.' },
    { id: 7, title: 'Government Notice: Tax Payment Deadline', category: 'government', date: '2026-06-10', summary: 'Reminder that property tax payments for the current fiscal year are due by June 30, 2026.', image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'This is an official government notice reminding all property owners that property tax payments for the current fiscal year are due by June 30, 2026. Payments can be made online through the LAMS portal, at any authorized bank, or at the local administration office. Late payments will incur penalties as per the local government finance regulations. For inquiries or payment arrangements, please contact the revenue department.' },
    { id: 8, title: 'Community Clean-Up Campaign', category: 'notice', date: '2026-06-08', summary: 'Monthly community clean-up campaign scheduled for June 24. All volunteers are welcome.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'Join us for the monthly community clean-up campaign on June 24, 2026. This initiative aims to keep our neighborhoods clean, promote environmental awareness, and foster community spirit. Volunteers will meet at the Community Hall at 8:00 AM. Cleaning equipment and refreshments will be provided. All community members, families, and youth groups are encouraged to participate. Together we can make our community cleaner and healthier.' },
    { id: 9, title: 'Water Service Maintenance Notice', category: 'notice', date: '2026-06-05', summary: 'Scheduled water service maintenance on June 22. Water supply will be interrupted from 8 AM to 6 PM.', image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', content: 'Please be informed that scheduled water service maintenance will take place on June 22, 2026. Water supply will be interrupted from 8:00 AM to 6:00 PM to allow for essential pipeline upgrades. Residents are advised to store sufficient water beforehand. Water tankers will be available at designated points for emergency supply. We apologize for any inconvenience caused and appreciate your cooperation during this essential maintenance work.' }
  ];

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
  hamburger.addEventListener('click', (e) => { e.stopPropagation(); navMenu.classList.contains('active') ? closeMenu() : openMenu(); });
  menuOverlay.addEventListener('click', closeMenu);
  navLinks.forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && navMenu.classList.contains('active')) { closeMenu(); hamburger.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 992 && navMenu.classList.contains('active')) closeMenu(); });

  // ==================== DARK/LIGHT MODE ====================
  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') { body.classList.add('dark-mode'); themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; }
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });

  // ==================== LANGUAGE TOGGLE ====================
  let isEnglish = true;
  languageToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langText.textContent = isEnglish ? 'EN' : 'SW';
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroTitle) heroTitle.textContent = isEnglish ? 'Community Announcements' : 'Matangazo ya Jamii';
    if (heroSubtitle) heroSubtitle.textContent = isEnglish ? 'Stay Updated with the Latest Information and Public Notices from Your Local Administration' : 'Pata Taarifa Mpya na Matangazo ya Umma kutoka kwa Utawala wako wa Mtaa';
  });

  // ==================== RENDER ANNOUNCEMENTS ====================
  function renderAnnouncements(announcementsToRender) {
    if (!announcementGrid) return;
    announcementGrid.innerHTML = '';
    if (announcementsToRender.length === 0) {
      noResults.style.display = 'block';
      return;
    }
    noResults.style.display = 'none';
    announcementsToRender.forEach(ann => {
      const card = document.createElement('div');
      card.className = 'announcement-card scroll-reveal revealed';
      card.setAttribute('data-category', ann.category);
      card.setAttribute('data-date', ann.date);
      card.innerHTML = `
        <div class="card-image"><img src="${ann.image}" alt="${ann.title}" loading="lazy"></div>
        <div class="card-body">
          <span class="announcement-category category-${ann.category}">${ann.category.replace('-', ' ')}</span>
          <h3>${ann.title}</h3>
          <p class="announcement-date"><i class="far fa-calendar-alt"></i> ${new Date(ann.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p class="announcement-summary">${ann.summary}</p>
          <div class="card-actions">
            <button class="btn btn-primary read-more-btn" data-id="${ann.id}">Read More</button>
            <button class="share-btn"><i class="fas fa-share-alt"></i> Share</button>
          </div>
        </div>`;
      announcementGrid.appendChild(card);
    });
    attachCardEvents();
  }

  function attachCardEvents() {
    document.querySelectorAll('.read-more-btn').forEach(btn => {
      btn.addEventListener('click', () => openModal(parseInt(btn.getAttribute('data-id'))));
    });
    document.querySelectorAll('.share-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        alert('Share functionality: Copy link or share via social media.');
      });
    });
  }

  // ==================== SEARCH, FILTER, SORT ====================
  function filterAndSort() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const sort = sortFilter.value;
    let filtered = announcements.filter(ann => {
      const matchesSearch = ann.title.toLowerCase().includes(searchTerm) || ann.summary.toLowerCase().includes(searchTerm) || ann.category.includes(searchTerm);
      const matchesCategory = category === 'all' || ann.category === category;
      return matchesSearch && matchesCategory;
    });
    if (sort === 'latest') filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    else if (sort === 'oldest') filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
    else if (sort === 'important') {
      const priority = { 'emergency': 1, 'notice': 2, 'meeting': 3, 'government': 4, 'health': 5, 'development': 6, 'education': 7 };
      filtered.sort((a, b) => (priority[a.category] || 8) - (priority[b.category] || 8));
    }
    renderAnnouncements(filtered);
  }

  searchInput.addEventListener('input', filterAndSort);
  categoryFilter.addEventListener('change', filterAndSort);
  sortFilter.addEventListener('change', filterAndSort);

  // ==================== MODAL FUNCTIONALITY ====================
  function openModal(id) {
    const ann = announcements.find(a => a.id === id);
    if (!ann) return;
    document.getElementById('modalImage').src = ann.image;
    document.getElementById('modalImage').alt = ann.title;
    document.getElementById('modalTitle').textContent = ann.title;
    document.getElementById('modalDate').innerHTML = `<i class="far fa-calendar-alt"></i> ${new Date(ann.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`;
    document.getElementById('modalCategory').textContent = ann.category.replace('-', ' ');
    document.getElementById('modalCategory').className = `announcement-category category-${ann.category}`;
    document.getElementById('modalContent').textContent = ann.content;
    modalOverlay.classList.add('active');
    modal.classList.add('active');
    body.style.overflow = 'hidden';
  }
  function closeModal() {
    modalOverlay.classList.remove('active');
    modal.classList.remove('active');
    body.style.overflow = '';
  }
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', closeModal);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });

  // Featured announcement read more
  document.querySelector('.featured-card .read-more-btn')?.addEventListener('click', () => openModal(3));

  // ==================== SUBSCRIBE FORM ====================
  subscribeForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('subscribeEmail').value;
    if (email && email.includes('@') && email.includes('.')) {
      subscribeSuccess.classList.add('show');
      document.getElementById('subscribeEmail').value = '';
      setTimeout(() => subscribeSuccess.classList.remove('show'), 4000);
    }
  });

  // ==================== FAQ ACCORDION ====================
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach(item => { item.classList.remove('active'); item.querySelector('.faq-question').setAttribute('aria-expanded', 'false'); });
      if (!isActive) { faqItem.classList.add('active'); question.setAttribute('aria-expanded', 'true'); }
    });
  });

  // ==================== SCROLL REVEAL & STATS COUNTER ====================
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        if (entry.target.classList.contains('stat-card')) {
          const numberEl = entry.target.querySelector('.stat-number');
          if (numberEl && !numberEl.classList.contains('counted')) {
            animateCounter(numberEl);
            numberEl.classList.add('counted');
          }
        }
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
  scrollRevealElements.forEach(el => revealObserver.observe(el));
  document.querySelectorAll('.stat-card').forEach(item => revealObserver.observe(item));

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'), 10);
    if (isNaN(target)) return;
    const duration = 2000; const step = target / (duration / 16); let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { element.textContent = target.toLocaleString(); clearInterval(timer); }
      else { element.textContent = Math.floor(current).toLocaleString(); }
    }, 16);
  }

  // ==================== STICKY NAVBAR & BACK TO TOP ====================
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled');
    if (window.scrollY > 500) backToTopBtn.classList.add('visible'); else backToTopBtn.classList.remove('visible');
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ==================== SMOOTH SCROLLING ====================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === "#" || href === "#!") return;
      const targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar').offsetHeight;
        window.scrollTo({ top: targetElement.offsetTop - navHeight, behavior: 'smooth' });
      }
    });
  });

  // ==================== INITIAL RENDER ====================
  renderAnnouncements(announcements);
  window.dispatchEvent(new Event('scroll'));
  console.log('📢 LAMS Announcements Page - Initialized Successfully');
  console.log('✅ Search & Filter ready | 📋 Modal ready | 📊 Stats animated | 🌓 Dark mode active');
});