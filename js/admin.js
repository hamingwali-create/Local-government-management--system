// admin.js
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
  const profileDropdownBtn = document.getElementById('profileDropdownBtn');
  const profileDropdownMenu = document.getElementById('profileDropdownMenu');
  const globalSearch = document.getElementById('globalSearch');
  const settingTheme = document.getElementById('settingTheme');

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
      // Update URL hash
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
  // Close sidebar when clicking outside on mobile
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
    if (settingTheme) settingTheme.value = 'dark';
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (settingTheme) settingTheme.value = isDark ? 'dark' : 'light';
  });

  if (settingTheme) {
    settingTheme.addEventListener('change', () => {
      if (settingTheme.value === 'dark') {
        body.classList.add('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
      } else {
        body.classList.remove('dark-mode');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
      }
      localStorage.setItem('theme', settingTheme.value);
    });
  }

  // ==================== LANGUAGE TOGGLE ====================
  let isEnglish = true;
  languageToggle.addEventListener('click', () => {
    isEnglish = !isEnglish;
    langText.textContent = isEnglish ? 'EN' : 'SW';
    // Update page title as example
    const activePage = document.querySelector('.page-content.active');
    if (activePage) {
      const title = activePage.querySelector('.page-title');
      if (title) {
        const originalText = title.getAttribute('data-original') || title.textContent;
        if (!title.getAttribute('data-original')) title.setAttribute('data-original', originalText);
        title.textContent = isEnglish ? originalText : translateToSwahili(originalText);
      }
    }
  });

  function translateToSwahili(text) {
    const translations = {
      'Dashboard Overview': 'Muhtasari wa Dashibodi',
      'Citizens Management': 'Usimamizi wa Wananchi',
      'Document Management': 'Usimamizi wa Nyaraka',
      'Payments Management': 'Usimamizi wa Malipo',
      'Announcements Management': 'Usimamizi wa Matangazo',
      'Messages': 'Ujumbe',
      'Reports': 'Ripoti',
      'My Profile': 'Wasifu Wangu',
      'Settings': 'Mipangilio'
    };
    return translations[text] || text;
  }

  // ==================== NOTIFICATION DROPDOWN ====================
  notificationBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notificationDropdown.classList.toggle('active');
    profileDropdownMenu.classList.remove('active');
  });

  document.addEventListener('click', (e) => {
    if (!notificationDropdown.contains(e.target) && e.target !== notificationBtn && !notificationBtn.contains(e.target)) {
      notificationDropdown.classList.remove('active');
    }
    if (!profileDropdownMenu.contains(e.target) && e.target !== profileDropdownBtn && !profileDropdownBtn.contains(e.target)) {
      profileDropdownMenu.classList.remove('active');
    }
  });

  markAllRead.addEventListener('click', () => {
    document.querySelectorAll('.notif-item.unread').forEach(item => item.classList.remove('unread'));
    notifBadge.textContent = '0';
  });

  // ==================== PROFILE DROPDOWN ====================
  profileDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    profileDropdownMenu.classList.toggle('active');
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

  // ==================== MODALS ====================
  function setupModal(openBtnId, overlayId, modalId, formId, successMsg) {
    const openBtn = document.getElementById(openBtnId);
    const overlay = document.getElementById(overlayId);
    const modal = document.getElementById(modalId);
    const form = document.getElementById(formId);

    if (!openBtn || !overlay || !modal) return;

    function openModal() { overlay.classList.add('active'); modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
    function closeModal() { overlay.classList.remove('active'); modal.classList.remove('active'); document.body.style.overflow = ''; }

    openBtn.addEventListener('click', openModal);
    overlay.addEventListener('click', closeModal);
    modal.querySelector('.modal-close')?.addEventListener('click', closeModal);

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(successMsg || 'Operation completed successfully! (Demo)');
        closeModal();
        form.reset();
      });
    }
  }

  setupModal('addCitizenBtn', 'citizenModalOverlay', 'citizenModal', 'citizenForm', 'Citizen added successfully!');
  setupModal('issueDocBtn', 'docModalOverlay', 'docModal', 'docForm', 'Document issued successfully!');
  setupModal('createAnnouncementBtn', 'announcementModalOverlay', 'announcementModal', 'announcementForm', 'Announcement published successfully!');

  // ==================== CITIZEN SEARCH ====================
  const citizenSearch = document.getElementById('citizenSearch');
  if (citizenSearch) {
    citizenSearch.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      document.querySelectorAll('#citizenTableBody tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(term) ? '' : 'none';
      });
    });
  }

  // ==================== CITIZEN DELETE ====================
  document.querySelectorAll('#citizenTableBody .btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete this citizen?')) {
        btn.closest('tr').remove();
        alert('Citizen deleted successfully!');
      }
    });
  });

  // ==================== DOCUMENT APPROVE ====================
  document.querySelectorAll('.btn-approve').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const statusEl = row.querySelector('.status-badge');
      statusEl.textContent = 'Approved';
      statusEl.className = 'status-badge status-approved';
      btn.remove();
      alert('Document approved successfully!');
    });
  });

  // ==================== PAYMENT FILTER ====================
  const paymentFilter = document.getElementById('paymentStatusFilter');
  if (paymentFilter) {
    paymentFilter.addEventListener('change', (e) => {
      const filter = e.target.value;
      document.querySelectorAll('#paymentTableBody tr').forEach(row => {
        const status = row.querySelector('.status-badge').textContent.trim();
        row.style.display = (filter === 'all' || status === filter) ? '' : 'none';
      });
    });
  }

  // ==================== ANNOUNCEMENT TOGGLE ====================
  document.querySelectorAll('.btn-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const statusEl = row.querySelector('.status-badge');
      if (statusEl.textContent.trim() === 'Published') {
        statusEl.textContent = 'Draft';
        statusEl.className = 'status-badge status-draft';
        btn.textContent = 'Publish';
      } else {
        statusEl.textContent = 'Published';
        statusEl.className = 'status-badge status-published';
        btn.textContent = 'Unpublish';
      }
    });
  });

  // ==================== ANNOUNCEMENT DELETE ====================
  document.querySelectorAll('#announcementTableBody .btn-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this announcement?')) btn.closest('tr').remove();
    });
  });

  // ==================== CHAT FUNCTIONALITY ====================
  const chatInput = document.getElementById('adminChatInput');
  const sendBtn = document.getElementById('adminSendBtn');
  const chatBody = document.getElementById('adminChatBody');

  function sendAdminMessage() {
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
    // Simulate reply
    setTimeout(() => {
      const replyDiv = document.createElement('div');
      replyDiv.className = 'msg received';
      replyDiv.innerHTML = `<div class="bubble">Thank you for your message. We will get back to you shortly.</div><small>${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>`;
      chatBody.appendChild(replyDiv);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 2000);
  }

  sendBtn?.addEventListener('click', sendAdminMessage);
  chatInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendAdminMessage(); });

  // Inbox item switching
  document.querySelectorAll('.inbox-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.inbox-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      const name = item.querySelector('strong').textContent;
      document.getElementById('chatContactName').textContent = name;
      // Simulate loading chat history
      chatBody.innerHTML = `<div class="msg received"><div class="bubble">Hello Admin, this is ${name}.</div><small>10:00 AM</small></div>`;
    });
  });

  // ==================== GLOBAL SEARCH ====================
  globalSearch?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      alert(`Searching for: "${globalSearch.value}"`);
    }
  });

  // ==================== INITIALIZATION LOG ====================
  console.log('🏛️ LAMS Admin Dashboard - Initialized Successfully');
  console.log('✅ All 9 pages loaded | 🌓 Dark mode ready | 🌐 Language toggle ready');
  console.log('✅ Modals configured | 💬 Chat active | 🔔 Notifications ready');
});