// login.js
document.addEventListener('DOMContentLoaded', () => {
  // ==================== DOM REFERENCES ====================
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const languageToggle = document.getElementById('languageToggle');
  const langText = document.querySelector('.lang-text');
  
  // Step elements
  const stepLogin = document.getElementById('stepLogin');
  const stepOTP = document.getElementById('stepOTP');
  const stepSuccess = document.getElementById('stepSuccess');
  
  // Login form
  const loginForm = document.getElementById('loginForm');
  const loginEmail = document.getElementById('loginEmail');
  const loginPassword = document.getElementById('loginPassword');
  const togglePassword = document.getElementById('togglePassword');
  const loginBtn = document.getElementById('loginBtn');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  
  // Role tabs
  const roleTabs = document.querySelectorAll('.role-tab');
  
  // OTP form
  const otpForm = document.getElementById('otpForm');
  const otpInputs = document.querySelectorAll('.otp-input');
  const otpError = document.getElementById('otpError');
  const timerDisplay = document.getElementById('timerDisplay');
  const otpTimer = document.getElementById('otpTimer');
  const resendOtpBtn = document.getElementById('resendOtpBtn');
  const backToLoginBtn = document.getElementById('backToLoginBtn');
  const verifyOtpBtn = document.getElementById('verifyOtpBtn');
  const otpEmailDisplay = document.getElementById('otpEmailDisplay');
  
  // Success
  const successMessage = document.getElementById('successMessage');
  const redirectMessage = document.getElementById('redirectMessage');
  
  // Toast
  const toastContainer = document.getElementById('toastContainer');
  
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // ==================== STATE VARIABLES ====================
  let selectedRole = 'citizen';
  let generatedOTP = '';
  let timerInterval = null;
  let timerSeconds = 60;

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
    
    // Translate main UI elements
    if (isEnglish) {
      document.querySelector('.form-header h2').textContent = 'Welcome Back';
      document.querySelector('.form-header p').textContent = 'Sign in to access your account';
      document.querySelector('.role-tab[data-role="citizen"]').innerHTML = '<i class="fas fa-user"></i> Citizen';
      document.querySelector('.role-tab[data-role="admin"]').innerHTML = '<i class="fas fa-user-tie"></i> Admin';
      loginEmail.placeholder = 'Enter your email address';
      loginPassword.placeholder = 'Enter your password';
      loginBtn.querySelector('.btn-text').textContent = 'Sign In';
      document.querySelector('.forgot-password').textContent = 'Forgot Password?';
      document.querySelector('.remember-me span').textContent = 'Remember me';
      document.querySelector('.visual-content h1').textContent = 'Local Administration Management System';
      document.querySelector('.visual-subtitle').textContent = 'Secure digital platform for efficient local government services and community management.';
      document.querySelector('.features-title').textContent = 'Why Our Authentication System?';
    } else {
      document.querySelector('.form-header h2').textContent = 'Karibu Tena';
      document.querySelector('.form-header p').textContent = 'Ingia kufikia akaunti yako';
      document.querySelector('.role-tab[data-role="citizen"]').innerHTML = '<i class="fas fa-user"></i> Mwananchi';
      document.querySelector('.role-tab[data-role="admin"]').innerHTML = '<i class="fas fa-user-tie"></i> Afisa';
      loginEmail.placeholder = 'Weka anwani yako ya barua pepe';
      loginPassword.placeholder = 'Weka nenosiri lako';
      loginBtn.querySelector('.btn-text').textContent = 'Ingia';
      document.querySelector('.forgot-password').textContent = 'Umesahau Nenosiri?';
      document.querySelector('.remember-me span').textContent = 'Nikumbuke';
      document.querySelector('.visual-content h1').textContent = 'Mfumo wa Usimamizi wa Utawala wa Mitaa';
      document.querySelector('.visual-subtitle').textContent = 'Jukwaa salama la kidijitali kwa huduma bora za serikali za mitaa na usimamizi wa jamii.';
      document.querySelector('.features-title').textContent = 'Kwa Nini Mfumo Wetu wa Uthibitishaji?';
    }
  });

  // ==================== TOAST NOTIFICATION SYSTEM ====================
  window.showToast = function(type, message) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    let icon = '';
    switch(type) {
      case 'success': icon = '<i class="fas fa-check-circle"></i>'; break;
      case 'error': icon = '<i class="fas fa-times-circle"></i>'; break;
      case 'info': icon = '<i class="fas fa-info-circle"></i>'; break;
      case 'warning': icon = '<i class="fas fa-exclamation-triangle"></i>'; break;
    }
    toast.innerHTML = `${icon} ${message}`;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 4000);
  };

  // ==================== ROLE TAB SWITCHING ====================
  roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      roleTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      selectedRole = tab.getAttribute('data-role');
      
      // Update placeholder hints based on role
      if (selectedRole === 'admin') {
        loginEmail.placeholder = 'admin@lams.go.tz';
      } else {
        loginEmail.placeholder = 'citizen@lams.go.tz';
      }
    });
  });

  // ==================== PASSWORD TOGGLE ====================
  togglePassword.addEventListener('click', () => {
    const type = loginPassword.getAttribute('type') === 'password' ? 'text' : 'password';
    loginPassword.setAttribute('type', type);
    togglePassword.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
  });

  // ==================== LOGIN FORM VALIDATION & SUBMISSION ====================
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Reset errors
    emailError.textContent = '';
    passwordError.textContent = '';
    
    const email = loginEmail.value.trim();
    const password = loginPassword.value.trim();
    let isValid = true;

    // Email validation
    if (!email) {
      emailError.textContent = isEnglish ? 'Email address is required' : 'Anwani ya barua pepe inahitajika';
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      emailError.textContent = isEnglish ? 'Please enter a valid email address' : 'Tafadhali weka anwani sahihi ya barua pepe';
      isValid = false;
    }

    // Password validation
    if (!password) {
      passwordError.textContent = isEnglish ? 'Password is required' : 'Nenosiri linahitajika';
      isValid = false;
    } else if (password.length < 6) {
      passwordError.textContent = isEnglish ? 'Password must be at least 6 characters' : 'Nenosiri lazima liwe na angalau herufi 6';
      isValid = false;
    }

    if (!isValid) return;

    // Show loading state
    loginBtn.disabled = true;
    loginBtn.querySelector('.btn-text').style.display = 'none';
    loginBtn.querySelector('.btn-loader').style.display = 'flex';

    // Simulate authentication delay
    setTimeout(() => {
      loginBtn.disabled = false;
      loginBtn.querySelector('.btn-text').style.display = '';
      loginBtn.querySelector('.btn-loader').style.display = 'none';

      // Check role-email match (simulated validation)
      const isAdminEmail = email.toLowerCase().includes('admin');
      const isCitizenEmail = email.toLowerCase().includes('citizen');
      
      if (selectedRole === 'admin' && !isAdminEmail) {
        showToast('warning', isEnglish ? 'Please use an admin email (admin@lams.go.tz)' : 'Tafadhali tumia barua pepe ya afisa');
        return;
      }
      if (selectedRole === 'citizen' && !isCitizenEmail && email !== 'citizen@lams.go.tz') {
        showToast('warning', isEnglish ? 'Please use a citizen email (citizen@lams.go.tz)' : 'Tafadhali tumia barua pepe ya mwananchi');
        return;
      }

      // Authentication successful - proceed to OTP
      showToast('success', isEnglish ? 'Credentials verified! Please enter OTP.' : 'Vitambulisho vimethibitishwa! Tafadhali weka OTP.');
      switchToOTPStep(email);
    }, 1500);
  });

  // ==================== SWITCH TO OTP STEP ====================
  function switchToOTPStep(email) {
    stepLogin.classList.remove('active');
    stepOTP.classList.add('active');
    otpEmailDisplay.textContent = email;
    
    // Generate random OTP
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('🔑 Generated OTP (simulation):', generatedOTP);
    
    // Show OTP in toast for demo purposes
    showToast('info', `Demo OTP: ${generatedOTP}`);
    
    // Reset OTP inputs
    otpInputs.forEach(input => input.value = '');
    otpInputs[0].focus();
    otpError.textContent = '';
    
    // Start timer
    startOTPTimer();
  }

  // ==================== OTP INPUT HANDLING ====================
  otpInputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
      const value = e.target.value;
      // Only allow digits
      if (!/^\d$/.test(value)) {
        input.value = '';
        return;
      }
      // Auto-focus next input
      if (value && index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && index > 0) {
        otpInputs[index - 1].focus();
      }
    });

    // Handle paste event
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData('text').trim();
      if (/^\d{6}$/.test(pastedData)) {
        const digits = pastedData.split('');
        otpInputs.forEach((inp, i) => {
          inp.value = digits[i] || '';
        });
        otpInputs[otpInputs.length - 1].focus();
      }
    });
  });

  // ==================== OTP TIMER ====================
  function startOTPTimer() {
    clearInterval(timerInterval);
    timerSeconds = 60;
    updateTimerDisplay();
    resendOtpBtn.disabled = true;
    otpTimer.classList.remove('expired');
    
    timerInterval = setInterval(() => {
      timerSeconds--;
      updateTimerDisplay();
      
      if (timerSeconds <= 0) {
        clearInterval(timerInterval);
        otpTimer.classList.add('expired');
        resendOtpBtn.disabled = false;
        timerDisplay.textContent = '00:00';
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const minutes = Math.floor(timerSeconds / 60);
    const seconds = timerSeconds % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  // ==================== RESEND OTP ====================
  resendOtpBtn.addEventListener('click', () => {
    if (timerSeconds > 0) return;
    
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    console.log('🔑 New OTP generated:', generatedOTP);
    showToast('info', `New OTP sent! Demo: ${generatedOTP}`);
    
    otpInputs.forEach(input => input.value = '');
    otpInputs[0].focus();
    otpError.textContent = '';
    
    startOTPTimer();
  });

  // ==================== BACK TO LOGIN ====================
  backToLoginBtn.addEventListener('click', () => {
    stepOTP.classList.remove('active');
    stepLogin.classList.add('active');
    clearInterval(timerInterval);
    otpInputs.forEach(input => input.value = '');
    otpError.textContent = '';
  });

  // ==================== OTP VERIFICATION ====================
  otpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Check if timer expired
    if (timerSeconds <= 0) {
      otpError.textContent = isEnglish ? 'OTP has expired. Please request a new one.' : 'OTP imekwisha muda. Tafadhali ombi mpya.';
      showToast('error', isEnglish ? 'OTP expired!' : 'OTP imekwisha!');
      return;
    }

    // Collect OTP digits
    const enteredOTP = Array.from(otpInputs).map(input => input.value).join('');
    
    if (enteredOTP.length !== 6) {
      otpError.textContent = isEnglish ? 'Please enter all 6 digits' : 'Tafadhali weka tarakimu zote 6';
      return;
    }

    // Show loading
    verifyOtpBtn.disabled = true;
    verifyOtpBtn.querySelector('.btn-text').style.display = 'none';
    verifyOtpBtn.querySelector('.btn-loader').style.display = 'flex';

    // Simulate verification delay
    setTimeout(() => {
      verifyOtpBtn.disabled = false;
      verifyOtpBtn.querySelector('.btn-text').style.display = '';
      verifyOtpBtn.querySelector('.btn-loader').style.display = 'none';

      if (enteredOTP === generatedOTP) {
        // OTP correct
        otpError.textContent = '';
        clearInterval(timerInterval);
        showToast('success', isEnglish ? 'OTP verified successfully!' : 'OTP imethibitishwa!');
        switchToSuccessStep();
      } else {
        // OTP incorrect
        otpError.textContent = isEnglish ? 'Incorrect OTP. Please try again.' : 'OTP si sahihi. Tafadhali jaribu tena.';
        showToast('error', isEnglish ? 'Invalid OTP code!' : 'Nambari ya OTP si sahihi!');
        otpInputs.forEach(input => input.value = '');
        otpInputs[0].focus();
      }
    }, 1200);
  });

  // ==================== SUCCESS & REDIRECT ====================
  function switchToSuccessStep() {
    stepOTP.classList.remove('active');
    stepSuccess.classList.add('active');

    if (selectedRole === 'admin') {
      successMessage.textContent = isEnglish ? 'Admin Access Granted!' : 'Ufikiaji wa Afisa Umekubaliwa!';
      redirectMessage.textContent = isEnglish ? 'Redirecting to Admin Dashboard...' : 'Inaelekeza kwenye Dashibodi ya Afisa...';
      
      setTimeout(() => {
        window.location.href = 'admin-dashboard.html';
      }, 2000);
    } else {
      successMessage.textContent = isEnglish ? 'Login Successful!' : 'Umeingia kwa Mafanikio!';
      redirectMessage.textContent = isEnglish ? 'Redirecting to Citizen Portal...' : 'Inaelekeza kwenye Lango la Mwananchi...';
      
      setTimeout(() => {
        window.location.href = 'citizen.html';
      }, 2000);
    }
  }

  // ==================== INITIALIZATION ====================
  // Focus email field on load
  setTimeout(() => loginEmail.focus(), 500);

  console.log('🔐 LAMS Login System - Initialized Successfully');
  console.log('✅ Dark mode ready | 🌐 Language toggle ready | 📱 OTP system active');
  console.log('👤 Citizen demo: citizen@lams.go.tz | 👔 Admin demo: admin@lams.go.tz');
  console.log('🔑 Any password with 6+ characters will work for demo');
});