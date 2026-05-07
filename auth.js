/* ===========================
   AUTH PAGES — auth.js
   Shared by login.html & signup.html
   =========================== */

// ─── Toast Helper ────────────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  // Remove any existing toast
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const icon = type === 'success' ? '✅' : '❌';
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ─── Google Button ────────────────────────────────────────────────────────────
const googleBtn = document.getElementById('googleLoginBtn') || document.getElementById('googleSignupBtn');

if (googleBtn) {
  googleBtn.addEventListener('click', () => {
    googleBtn.disabled = true;
    googleBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#888" stroke-width="2">
        <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
        <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
        <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
        <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
      </svg>
      Connecting to Google…`;
    googleBtn.style.color = '#888';

    // Simulate OAuth redirect (replace with real Firebase/Google OAuth URL)
    setTimeout(() => {
      showToast('Google sign-in is not connected yet. Add your OAuth credentials.', 'error');
      googleBtn.disabled = false;
      googleBtn.innerHTML = `
        <svg class="google-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
          <path fill="none" d="M0 0h48v48H0z"/>
        </svg>
        Continue with Google`;
      googleBtn.style.color = '#3c4043';
    }, 1600);
  });
}

// ─── Password Visibility Toggle ───────────────────────────────────────────────
function setupToggle(btnId, inputId) {
  const btn   = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
    btn.innerHTML = isHidden
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
  });
}

setupToggle('toggleLoginPw',  'loginPassword');
setupToggle('toggleSignupPw', 'signupPassword');

// ─── Password Strength Meter (Signup only) ────────────────────────────────────
const signupPw      = document.getElementById('signupPassword');
const strengthFill  = document.getElementById('strengthFill');
const strengthLabel = document.getElementById('strengthLabel');

if (signupPw) {
  signupPw.addEventListener('input', () => {
    const val = signupPw.value;
    const score = getStrength(val);
    const configs = [
      { pct: '0%',   color: 'transparent',              label: '',          labelColor: '' },
      { pct: '25%',  color: '#f87171',                  label: 'Weak',      labelColor: '#f87171' },
      { pct: '50%',  color: '#fbbf24',                  label: 'Fair',      labelColor: '#fbbf24' },
      { pct: '75%',  color: '#38bdf8',                  label: 'Good',      labelColor: '#38bdf8' },
      { pct: '100%', color: '#4ade80',                  label: 'Strong 💪', labelColor: '#4ade80' },
    ];
    const cfg = configs[score];
    strengthFill.style.width      = cfg.pct;
    strengthFill.style.background = cfg.color;
    strengthLabel.textContent     = cfg.label;
    strengthLabel.style.color     = cfg.labelColor;
  });
}

function getStrength(pw) {
  if (!pw) return 0;
  let score = 0;
  if (pw.length >= 8)              score++;
  if (/[A-Z]/.test(pw))           score++;
  if (/[0-9]/.test(pw))           score++;
  if (/[^A-Za-z0-9]/.test(pw))    score++;
  return score;
}

// ─── Login Form ───────────────────────────────────────────────────────────────
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email    = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    let ok = true;

    if (!validateEmail(email.value)) {
      email.classList.add('invalid');
      ok = false;
    } else { email.classList.remove('invalid'); email.classList.add('valid'); }

    if (password.value.length < 6) {
      password.classList.add('invalid');
      ok = false;
    } else { password.classList.remove('invalid'); password.classList.add('valid'); }

    if (!ok) { showToast('Please fill in all fields correctly.', 'error'); return; }

    const btn = document.getElementById('loginSubmitBtn');
    btn.disabled    = true;
    btn.textContent = 'Signing in…';

    // Simulate login call — replace with real backend / Firebase call
    setTimeout(() => {
      showToast('Welcome back! Redirecting…', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 2000);
    }, 1400);
  });
}

// ─── Signup Form ──────────────────────────────────────────────────────────────
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first   = document.getElementById('signupFirst');
    const last    = document.getElementById('signupLast');
    const email   = document.getElementById('signupEmail');
    const pw      = document.getElementById('signupPassword');
    const confirm = document.getElementById('signupConfirm');
    const terms   = document.getElementById('agreeTerms');
    let ok = true;

    [first, last].forEach(f => {
      if (!f.value.trim()) { f.classList.add('invalid'); ok = false; }
      else { f.classList.remove('invalid'); f.classList.add('valid'); }
    });

    if (!validateEmail(email.value)) {
      email.classList.add('invalid'); ok = false;
    } else { email.classList.remove('invalid'); email.classList.add('valid'); }

    if (pw.value.length < 8) {
      pw.classList.add('invalid'); ok = false;
    } else { pw.classList.remove('invalid'); pw.classList.add('valid'); }

    if (confirm.value !== pw.value || !confirm.value) {
      confirm.classList.add('invalid'); ok = false;
    } else { confirm.classList.remove('invalid'); confirm.classList.add('valid'); }

    if (!terms.checked) {
      showToast('Please agree to the Terms of Service.', 'error'); return;
    }

    if (!ok) { showToast('Please fix the highlighted fields.', 'error'); return; }

    const btn = document.getElementById('signupSubmitBtn');
    btn.disabled    = true;
    btn.textContent = 'Creating account…';

    // Simulate signup — replace with real backend / Firebase call
    setTimeout(() => {
      showToast('Account created! Welcome 🎉', 'success');
      setTimeout(() => { window.location.href = 'index.html'; }, 2200);
    }, 1600);
  });
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Clear invalid state on input
document.querySelectorAll('input').forEach(input => {
  input.addEventListener('input', () => {
    input.classList.remove('invalid');
  });
});
