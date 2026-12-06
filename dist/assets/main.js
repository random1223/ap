/* ============================================================
   APPLICATION PRODUCTION — MAIN JS
   ============================================================ */

'use strict';

/* ---- Dynamic copyright year ---- */
(function setCopyrightYear() {
  const year = new Date().getFullYear();
  const text = `\u00A9 ${year} Application Production. All rights reserved.`;
  document.querySelectorAll('.footer-bottom p').forEach(el => {
    el.textContent = text;
  });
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

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    }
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
    .reveal { opacity: 0; transform: translateY(20px); transition: opacity .45s ease, transform .45s ease; }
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
