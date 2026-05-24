// citizen.js
document.addEventListener('DOMContentLoaded', () => {
  // ==================== DOM REFERENCES ====================
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const sidebarToggle = document.getElementById('sidebarToggle');
  const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
  const pageContents = document.querySelectorAll('.page-content');
  const themeToggle = document.getElementById('themeToggle');
  const languageToggle = document.getElementById('languageToggle');
  const langText = document.querySelector('.lang-text');
  const notificationBtn = document.getElementById('notificationBtn');
  const notificationDropdown = document.getElementById('notificationDropdown');
  const notifBadge = document.getElementById('notifBadge');
  const markAllRead = document.getElementById('markAllRead');
  const backToTopBtn = document.getElementById('backToTop');
  const userDropdownBtn = document.getElementById('userDropdownBtn');
  const userDropdownMenu = document.getElementById('userDropdownMenu');
  const citizenSearch = document.getElementById('citizenSearch');

  // ==================== PAGE NAVIGATION ====================
  function navigateToPage(pageName) {
    // Update sidebar active link
    sidebarLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-page') === pageName) link.classList.add('active');
    });
    // Show selected page, hide others
    pageContents.forEach(page => {
      page.classList.remove('active');
      if (page.id === `page-${pageName}`) page.classList.add('active');
    });
    // Scroll to top of content
    document.querySelector('.page-content-wrapper').scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Close mobile sidebar if open
    if (window.innerWidth <= 992) sidebar.classList.remove('active');
  }

  sidebarLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const pageName = link.getAttribute('data-page');
      navigateToPage(pageName);
      window.location.hash = pageName;
    });
  });

  // Quick action buttons and dropdown links
  document.querySelectorAll('[data-page]').forEach(el => {
    if (!el.classList.contains('sidebar-link')) {
      el.addEventListener('click', () => {
        const pageName = el.getAttribute('data-page');
        if (pageName) navigateToPage(pageName);
      });
    }
  });

  // Handle initial hash
  function handleHashChange() {
    const hash = window.location.hash.replace('#', '');
    if (hash && document.getElementById(`page-${hash}`)) {
      navigateToPage(hash);
    }
  }
  window.addEventListener('hashchange', handleHashChange);
  handleHashChange();

  // ==================== SIDEBAR TOGGLE (MOBILE) ====================
  sidebarToggle.addEventListener('click', () => sidebar.classList.toggle('active'));
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 992 && !sidebar.contains(e.target) && e.target !== sidebarToggle && !sidebarToggle.contains(e.target)) {
      sidebar.classList.remove('active');
    }
  });

  // ==================== DARK/LIGHT MODE ====================
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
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
  languageToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langText.textContent = isEnglish ? 'EN' : 'SW';
    const welcomeH1 = document.querySelector('.welcome-left h1');
    if (welcomeH1) {
      welcomeH1.innerHTML = isEnglish 
        ? 'Welcome back, <span id="dashboardCitizenName">Maria Joseph</span>!'
        : 'Karibu tena, <span id="dashboardCitizenName">Maria Joseph</span>!';
    }
  });

  // ==================== NOTIFICATION DROPDOWN ====================
  notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationDropdown.classList.toggle('active');
    userDropdownMenu.classList.remove('active');
  });
  document.addEventListener('click', (e) => {
    if (!notificationDropdown.contains(e.target) && e.target !== notificationBtn && !notificationBtn.contains(e.target)) {
      notificationDropdown.classList.remove('active');
    }
    if (!userDropdownMenu.contains(e.target) && e.target !== userDropdownBtn && !userDropdownBtn.contains(e.target)) {
      userDropdownMenu.classList.remove('active');
    }
  });
  markAllRead.addEventListener('click', () => {
    document.querySelectorAll('.notif-item.unread').forEach(item => item.classList.remove('unread'));
    notifBadge.textContent = '0';
  });

  // ==================== USER DROPDOWN ====================
  userDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdownMenu.classList.toggle('active');
    notificationDropdown.classList.remove('active');
  });

  // ==================== BACK TO TOP ====================
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTopBtn.classList.add('visible');
    else backToTopBtn.classList.remove('visible');
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ==================== ANIMATED COUNTERS ====================
  function animateCounters() {
    const statNumbers = document.querySelectorAll('.stat-number[data-target]:not(.counted)');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute('data-target'));
          if (isNaN(target)) return;
          const duration = 1800;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target.toLocaleString();
              clearInterval(timer);
            } else {
              el.textContent = Math.floor(current).toLocaleString();
            }
          }, 16);
          el.classList.add('counted');
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.3 });
    statNumbers.forEach(num => observer.observe(num));
  }
  animateCounters();

  // ==================== NEW APPLICATION MODAL ====================
  const appModalOverlay = document.getElementById('appModalOverlay');
  const appModal = document.getElementById('appModal');
  const newAppBtn = document.getElementById('newApplicationBtn');
  const appForm = document.getElementById('applicationForm');

  function openAppModal() { appModalOverlay.classList.add('active'); appModal.classList.add('active'); document.body.style.overflow = 'hidden'; }
  function closeAppModal() { appModalOverlay.classList.remove('active'); appModal.classList.remove('active'); document.body.style.overflow = ''; }

  newAppBtn?.addEventListener('click', openAppModal);
  appModalOverlay?.addEventListener('click', closeAppModal);
  appModal?.querySelector('.modal-close')?.addEventListener('click', closeAppModal);

  appForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Application submitted successfully! (Demo)\nYour application ID is #APP-005');
    closeAppModal();
    appForm.reset();
  });

  // ==================== APPLICATION FILTER ====================
  const appFilter = document.getElementById('appStatusFilter');
  appFilter?.addEventListener('change', (e) => {
    const filter = e.target.value;
    document.querySelectorAll('#appTableBody tr').forEach(row => {
      const status = row.querySelector('.status-badge').textContent.trim();
      row.style.display = (filter === 'all' || status === filter) ? '' : 'none';
    });
  });

  // ==================== ANNOUNCEMENT FILTER ====================
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      document.querySelectorAll('#citizenAnnouncementGrid .announcement-card').forEach(card => {
        card.style.display = (filter === 'all' || card.getAttribute('data-category') === filter) ? '' : 'none';
      });
    });
  });

  // ==================== CITIZEN CHAT ====================
  const chatInput = document.getElementById('citizenChatInput');
  const sendBtn = document.getElementById('citizenSendBtn');
  const chatBody = document.getElementById('citizenChatBody');

  function sendCitizenMessage() {
    const text = chatInput?.value.trim();
    if (!text) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg sent';
    msgDiv.innerHTML = `<div class="bubble">${text}</div><small>${timeStr}</small>`;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
    chatInput.value = '';
    // Simulate auto-reply
    setTimeout(() => {
      const replyDiv = document.createElement('div');
      replyDiv.className = 'msg received';
      replyDiv.innerHTML = `<div class="bubble">Thank you for your message. We will respond shortly.</div><small>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>`;
      chatBody.appendChild(replyDiv);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 2000);
  }

  sendBtn?.addEventListener('click', sendCitizenMessage);
  chatInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendCitizenMessage(); });

  // Inbox switching
  document.querySelectorAll('.inbox-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.inbox-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const name = item.querySelector('strong').textContent;
      document.getElementById('citizenChatContactName').textContent = name;
    });
  });

  // ==================== DOWNLOAD BUTTONS ====================
  document.querySelectorAll('.btn-download').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) alert('Downloading document... (Demo simulation)');
    });
  });

  // ==================== VIEW BUTTONS ====================
  document.querySelectorAll('.btn-view').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const appId = row?.querySelector('td')?.textContent || 'Unknown';
      alert(`Viewing details for ${appId} (Demo)`);
    });
  });

  // ==================== SEARCH ====================
  citizenSearch?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      alert(`Searching citizen portal for: "${citizenSearch.value}"`);
    }
  });

  // ==================== INITIALIZATION LOG ====================
  console.log('👤 LAMS Citizen Portal - Initialized Successfully');
  console.log('✅ All 8 sections loaded | 🌓 Dark mode ready | 🌐 Language toggle ready');
  console.log('✅ New application modal | 💬 Chat active | 🔔 Notifications ready');
});