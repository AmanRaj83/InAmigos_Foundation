/* ===== JAVASCRIPT ===== */

// ─── Typed Text Effect ───────────────────────────────────────────────────────
const phrases = [
  'Full-Stack Developer',
  'React Enthusiast',
  'Node.js Engineer',
  'UI/UX Lover',
  'Open Source Contributor',
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;
let typingTimeout;

function typeEffect() {
  const el      = document.getElementById('typedText');
  const current = phrases[phraseIndex];

  if (isDeleting) {
    el.textContent = current.slice(0, --charIndex);
  } else {
    el.textContent = current.slice(0, ++charIndex);
  }

  let speed = isDeleting ? 55 : 90;

  if (!isDeleting && charIndex === current.length) {
    speed      = 2000; // pause at end
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting  = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed       = 300;
  }

  typingTimeout = setTimeout(typeEffect, speed);
}

typeEffect();


// ─── Navbar Scroll Behaviour ─────────────────────────────────────────────────
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
  highlightActiveLink();
}, { passive: true });


// ─── Active Nav Link ──────────────────────────────────────────────────────────
function highlightActiveLink() {
  const sections  = ['about', 'skills', 'contact'];
  const navLinks  = document.querySelectorAll('.nav-link');
  const scrollY   = window.scrollY + 120;

  sections.forEach((id, i) => {
    const section = document.getElementById(id);
    if (!section) return;
    const top    = section.offsetTop;
    const bottom = top + section.offsetHeight;

    navLinks[i].classList.toggle('active', scrollY >= top && scrollY < bottom);
  });
}


// ─── Hamburger Menu ───────────────────────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});


// ─── Reveal on Scroll (IntersectionObserver) ──────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));


// ─── Skill Bar Animation ──────────────────────────────────────────────────────
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(fill => {
        const pct = fill.dataset.pct;
        fill.style.width = pct + '%';
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bars').forEach(el => barObserver.observe(el));


// ─── Contact Form ─────────────────────────────────────────────────────────────
const form       = document.getElementById('contactForm');
const sendBtn    = document.getElementById('sendBtn');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('nameInput').value.trim();
  const email   = document.getElementById('emailInput').value.trim();
  const message = document.getElementById('messageInput').value.trim();

  if (!name || !email || !message) {
    shakeFn(sendBtn);
    return;
  }

  // Simulate sending
  sendBtn.disabled    = true;
  sendBtn.textContent = 'Sending…';

  setTimeout(() => {
    sendBtn.textContent = 'Sent! ✅';
    formSuccess.classList.add('show');
    form.reset();

    setTimeout(() => {
      sendBtn.disabled    = false;
      sendBtn.textContent = 'Send Message ✈️';
      formSuccess.classList.remove('show');
    }, 4000);
  }, 1400);
});


function shakeFn(el) {
  el.style.animation = 'none';
  el.offsetHeight;   // reflow
  el.style.animation = 'shake 0.4s ease';
  el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
}

// Inject shake keyframes dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-8px); }
    40% { transform: translateX(8px); }
    60% { transform: translateX(-5px); }
    80% { transform: translateX(5px); }
  }
`;
document.head.appendChild(style);


// ─── Smooth parallax glow on mouse move ───────────────────────────────────────
const glow1 = document.querySelector('.glow-1');
const glow2 = document.querySelector('.glow-2');

document.addEventListener('mousemove', (e) => {
  const xFrac = e.clientX / window.innerWidth - 0.5;
  const yFrac = e.clientY / window.innerHeight - 0.5;

  glow1.style.transform = `translate(${xFrac * 40}px, ${yFrac * 30}px)`;
  glow2.style.transform = `translate(${-xFrac * 30}px, ${-yFrac * 20}px)`;
}, { passive: true });
