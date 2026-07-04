/* =========================================
   PRANIT KOKARE — PREMIUM PORTFOLIO
   Main JavaScript — v1.0
   ========================================= */

// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if (loader) {
      loader.classList.add('fade-out');
      setTimeout(() => { loader.style.display = 'none'; }, 600);
    }
  }, 2200);
});

// ===== CURRENT YEAR IN FOOTER =====
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ===== THEME TOGGLE =====
const body = document.getElementById('body');
const themeBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

let isDark = localStorage.getItem('theme') !== 'light';

function applyTheme(dark) {
  if (dark) {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    if (themeIcon) { themeIcon.className = 'fas fa-sun'; }
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    if (themeIcon) { themeIcon.className = 'fas fa-moon'; }
    localStorage.setItem('theme', 'light');
  }
}

applyTheme(isDark);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme(isDark);
  });
}

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
  updateBackToTop();
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const mobileOverlay = document.getElementById('mobile-overlay');

function toggleMenu(open) {
  if (open) {
    hamburger.classList.add('active');
    navLinks.classList.add('open');
    mobileOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
    mobileOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.contains('open');
    toggleMenu(!isOpen);
  });
}

if (mobileOverlay) {
  mobileOverlay.addEventListener('click', () => toggleMenu(false));
}

// Close menu on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const targetPos = target.offsetTop - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  });
});

// ===== TYPING ANIMATION =====
const typedEl = document.getElementById('typed-text');
const typingWords = [
  'Software Developer',
  'Machine Learning Enthusiast',
  'AI Learner',
  'Web Developer',
  'Problem Solver'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 120;
let deletingDelay = 60;
let pauseDelay = 1800;

function typeEffect() {
  if (!typedEl) return;

  const currentWord = typingWords[wordIndex];

  if (!isDeleting) {
    typedEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, pauseDelay);
      return;
    }
    setTimeout(typeEffect, typingDelay);
  } else {
    typedEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      setTimeout(typeEffect, 400);
      return;
    }
    setTimeout(typeEffect, deletingDelay);
  }
}

setTimeout(typeEffect, 1200);

// ===== PARTICLE CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const isDarkMode = () => document.body.classList.contains('dark-mode');

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.pulse = Math.random() * Math.PI * 2;
      this.pulseSpeed = 0.02 + Math.random() * 0.02;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.pulse += this.pulseSpeed;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      const alpha = this.opacity * (0.7 + 0.3 * Math.sin(this.pulse));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = isDarkMode()
        ? `rgba(56, 189, 248, ${alpha})`
        : `rgba(37, 99, 235, ${alpha * 0.5})`;
      ctx.fill();
    }
  }

  function createParticles() {
    const count = Math.floor(W / 14);
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(new Particle());
    }
  }

  createParticles();
  window.addEventListener('resize', createParticles);

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.15;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDarkMode()
            ? `rgba(56, 189, 248, ${alpha})`
            : `rgba(37, 99, 235, ${alpha * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ===== ANIMATED COUNTERS =====
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = Math.floor(current);
    }, 16);
  });
}

// ===== SKILL BARS =====
function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const width = bar.getAttribute('data-width');
    bar.style.width = width + '%';
  });
}

// ===== INTERSECTION OBSERVER =====
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      if (id === 'about') animateCounters();
      if (id === 'skills') animateSkillBars();
      sectionObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

['about', 'skills'].forEach(id => {
  const el = document.getElementById(id);
  if (el) sectionObserver.observe(el);
});

// ===== BACK TO TOP =====
const backToTop = document.getElementById('back-to-top');

function updateBackToTop() {
  if (!backToTop) return;
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}

if (backToTop) {
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== CONTACT FORM VALIDATION =====
const form = document.getElementById('contact-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name');
    const email = document.getElementById('contact-email');
    const subject = document.getElementById('contact-subject');
    const message = document.getElementById('contact-message');
    const submitBtn = document.getElementById('submit-btn');
    const btnLoader = document.getElementById('btn-loader');
    const formSuccess = document.getElementById('form-success');

    let valid = true;

    function setError(fieldId, errorId, msg) {
      const el = document.getElementById(errorId);
      const field = document.getElementById(fieldId);
      if (msg) {
        if (el) el.textContent = msg;
        if (field) field.style.borderColor = '#f87171';
        valid = false;
      } else {
        if (el) el.textContent = '';
        if (field) field.style.borderColor = '';
      }
    }

    // Clear errors
    ['name-error', 'email-error', 'subject-error', 'message-error'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '';
    });

    // Validate
    if (!name.value.trim()) setError('contact-name', 'name-error', 'Name is required.');
    else if (name.value.trim().length < 2) setError('contact-name', 'name-error', 'Name must be at least 2 characters.');
    else setError('contact-name', 'name-error', '');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) setError('contact-email', 'email-error', 'Email is required.');
    else if (!emailRegex.test(email.value.trim())) setError('contact-email', 'email-error', 'Enter a valid email address.');
    else setError('contact-email', 'email-error', '');

    if (!subject.value.trim()) setError('contact-subject', 'subject-error', 'Subject is required.');
    else setError('contact-subject', 'subject-error', '');

    if (!message.value.trim()) setError('contact-message', 'message-error', 'Message is required.');
    else if (message.value.trim().length < 10) setError('contact-message', 'message-error', 'Message must be at least 10 characters.');
    else setError('contact-message', 'message-error', '');

    if (valid) {
      // Show loading
      submitBtn.disabled = true;
      const btnText = submitBtn.querySelector('span');
      const btnIcon = submitBtn.querySelector('i');
      if (btnText) btnText.textContent = 'Sending...';
      if (btnIcon) btnIcon.style.display = 'none';
      if (btnLoader) btnLoader.style.display = 'block';

      // Open Google Forms after brief success flash
      setTimeout(() => {
        submitBtn.disabled = false;
        if (btnText) btnText.textContent = 'Send Message';
        if (btnIcon) btnIcon.style.display = 'block';
        if (btnLoader) btnLoader.style.display = 'none';
        if (formSuccess) {
          formSuccess.style.display = 'flex';
        }
        // Redirect to Google Form after 1 second
        setTimeout(() => {
          window.open('https://docs.google.com/forms/d/e/1FAIpQLSf5qheAEcMXEAGqD1y1ItiBGHGLKj-kzkT6d3WZqc8wXQ14cQ/viewform', '_blank');
          form.reset();
          if (formSuccess) {
            setTimeout(() => { formSuccess.style.display = 'none'; }, 3000);
          }
        }, 1000);
      }, 1200);
    }
  });

  // Real-time validation feedback
  ['contact-name', 'contact-email', 'contact-subject', 'contact-message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        el.style.borderColor = '';
      });
    }
  });
}

// ===== PROJECT CARD TILT EFFECT =====
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 30;
    const rotateY = (centerX - x) / 30;
    card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'all 0.5s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

// ===== INIT AOS =====
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      delay: 0,
    });
  }
});

// ===== GLOWING NAV UNDERLINE EFFECT =====
const navLinkEls = document.querySelectorAll('.nav-link');
navLinkEls.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.textShadow = '0 0 20px rgba(56, 189, 248, 0.4)';
  });
  link.addEventListener('mouseleave', () => {
    link.style.textShadow = '';
  });
});

// ===== TECH BADGE RIPPLE EFFECT =====
document.querySelectorAll('.tech-badge').forEach(badge => {
  badge.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: scale(0);
      animation: ripple-anim 0.5s linear;
      pointer-events: none;
      width: 60px;
      height: 60px;
      left: ${e.offsetX - 30}px;
      top: ${e.offsetY - 30}px;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Add ripple animation keyframes
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes ripple-anim {
    to { transform: scale(4); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

// ===== CONSOLE EASTER EGG =====
console.log('%c👋 Hi there! I\'m Pranit Kokare.', 'font-size:20px; font-family:Poppins,sans-serif; color:#38BDF8; font-weight:bold;');
console.log('%c💻 Computer Engineering Student | ML Enthusiast | Software Developer', 'font-size:14px; color:#94A3B8; font-family:Inter,sans-serif;');
console.log('%c📧 pranitkokare219@gmail.com', 'font-size:13px; color:#2563EB; font-family:Inter,sans-serif;');
