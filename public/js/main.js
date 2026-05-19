/* =====================================================
   MAHAVEER INVESTMENT — main.js
   ===================================================== */

// ── Navbar scroll effect ──────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 70);
  highlightActiveNav();
});

// ── Mobile hamburger ──────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
});

// Close menu when a link is tapped
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
  });
});

// ── Active nav highlight on scroll ───────────────────
const sections = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-link');

function highlightActiveNav() {
  let active = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 160) active = sec.id;
  });
  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${active}`);
  });
}
highlightActiveNav();

// ── Animated counters ─────────────────────────────────
function animateCounter(el, target, duration = 1800) {
  const startTime = performance.now();
  function tick(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el     = entry.target;
      const target = parseInt(el.dataset.target, 10);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.6 });

document.querySelectorAll('.counter[data-target]').forEach(el => {
  counterObserver.observe(el);
});

// ── Scroll reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
  '.svc-card, .why-card, .contact-card, .about-check, ' +
  '.contact-form-wrapper, .about-content, .stat-item'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// Stagger services and why grids
document.querySelectorAll('.services-grid, .why-grid').forEach(grid => {
  grid.classList.add('reveal-stagger');
  revealObserver.observe(grid);
});

// ── Contact form → WhatsApp ───────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('cf-name').value.trim();
    const phone   = document.getElementById('cf-phone').value.trim();
    const service = document.getElementById('cf-service').value;
    const msg     = document.getElementById('cf-msg').value.trim();

    if (!name || !phone) {
      showFormError('Please fill in your name and phone number.');
      return;
    }

    const parts = [
      `Hello, I'm *${name}*.`,
      `Phone: ${phone}`,
      service ? `Interested in: *${service}*` : '',
      msg ? `Message: ${msg}` : '',
    ].filter(Boolean).join('\n');

    // NOTE: Replace 91XXXXXXXXXX with actual WhatsApp number (no spaces/dashes)
    const waUrl = `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(parts)}`;
    window.open(waUrl, '_blank', 'noopener');

    const btn = document.getElementById('cfSubmit');
    btn.innerHTML = '<i class="fas fa-check"></i> Opening WhatsApp…';
    btn.style.background = '#25d366';
    btn.disabled = true;

    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send via WhatsApp';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 3500);
  });
}

function showFormError(msg) {
  const existing = form.querySelector('.form-error');
  if (existing) existing.remove();
  const el = document.createElement('p');
  el.className = 'form-error';
  el.style.cssText = 'color:#e11d48;font-size:13px;margin-top:-10px;margin-bottom:10px;';
  el.textContent = msg;
  form.querySelector('.form-row').before(el);
  setTimeout(() => el.remove(), 4000);
}
