/* ============================================================
   APPLICATION PRODUCTION — MAIN JS
   ============================================================ */

'use strict';

/* ---- Dynamic copyright year ---- */
(function setCopyrightYear() {
  const year = new Date().getFullYear();
  const text = `\u00A9 ${year} Application Production. All rights reserved.`;

  // Footer bottom paragraph — covers index, services, about, contact
  document.querySelectorAll('.footer-bottom p, #footer-year-privacy, #footer-year-terms')
    .forEach(el => { el.textContent = text; });
})();


/* ---- Navbar scroll shadow ---- */
(function navScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const toggle = () => navbar.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', toggle, { passive: true });
  toggle();
})();


/* ---- Mobile hamburger menu ---- */
(function mobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  if (!hamburger || !navLinks) return;

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    }
  });
})();


/* ---- Contact form submit (client-side demo handler) ---- */
(function contactForm() {
  const form    = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Basic validation
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      field.style.borderColor = '';
      if (!field.value.trim() || (field.type === 'checkbox' && !field.checked)) {
        field.style.borderColor = 'var(--red)';
        valid = false;
      }
    });
    if (!valid) {
      const first = form.querySelector('[required]:invalid, [style*="red"]');
      if (first) first.focus();
      return;
    }

    // Simulate submission
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 900);
  });

  // Clear error state on input
  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('input', () => { field.style.borderColor = ''; });
  });
})();


/* ---- Smooth scroll for anchor links ---- */
(function anchorScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();


/* ---- Scroll-reveal animation ---- */
(function scrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  const style = document.createElement('style');
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(24px); transition: opacity .5s ease, transform .5s ease; }
    .reveal.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.card, .process-step, .about-value-card, .principle-card, .vertical-card, .service-section .two-col-text, .service-section .two-col-visual'
  );
  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
})();
