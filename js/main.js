/* ============================================================
   GLAM AND GLOW BY KRISH — Main JavaScript
   ============================================================ */

(function () {
  'use strict';

  // ── DOM refs ────────────────────────────────────────────────
  const navbar     = document.getElementById('navbar');
  const hamburger  = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');
  const backToTop  = document.getElementById('backToTop');

  // ── Navbar: scroll effect ────────────────────────────────────
  function handleScroll() {
    const scrollY = window.scrollY;

    // Sticky navbar style
    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back-to-top button
    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link based on section in view
    highlightNavLink();
  }

  // ── Active nav link ──────────────────────────────────────────
  function highlightNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const links    = navLinks.querySelectorAll('a[href^="#"]');
    let current    = '';

    sections.forEach(section => {
      const top = section.offsetTop - 100;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  // ── Hamburger menu ───────────────────────────────────────────
  function toggleMenu() {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleMenu);

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu on ESC key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });

  // ── Hamburger animation ──────────────────────────────────────
  function updateHamburgerIcon() {
    const spans = hamburger.querySelectorAll('span');
    if (hamburger.classList.contains('open')) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  }

  hamburger.addEventListener('click', updateHamburgerIcon);

  // ── Back to top ──────────────────────────────────────────────
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Scroll reveal animation ──────────────────────────────────
  function setupReveal() {
    const targets = document.querySelectorAll(
      '.service-card, .why-card, .review-card, .info-card, ' +
      '.about-text, .stat, .section-header, .contact-grid > *'
    );

    targets.forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger delay based on position within parent
      const delay = (i % 4) * 100;
      el.style.transitionDelay = delay + 'ms';
    });

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach(el => observer.observe(el));
  }

  // ── Smooth scroll for anchor links ──────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── Rating bar animation (for future use) ───────────────────
  function animateRatingBars() {
    document.querySelectorAll('.rating-bar').forEach(bar => {
      const value = bar.dataset.value || '0';
      bar.style.setProperty('--bar-width', value + '%');
    });
  }

  // ── Service card hover: number reveal ───────────────────────
  document.querySelectorAll('.service-card').forEach((card, i) => {
    const num = document.createElement('div');
    num.className = 'card-number';
    num.textContent = String(i + 1).padStart(2, '0');
    num.style.cssText = `
      position: absolute;
      top: 16px; left: 20px;
      font-family: var(--font-head);
      font-size: 3.5rem;
      font-weight: 300;
      color: rgba(201,168,76,0.08);
      line-height: 1;
      pointer-events: none;
      transition: color 0.35s;
      user-select: none;
    `;
    card.appendChild(num);

    card.addEventListener('mouseenter', () => {
      num.style.color = 'rgba(201,168,76,0.14)';
    });
    card.addEventListener('mouseleave', () => {
      num.style.color = 'rgba(201,168,76,0.08)';
    });
  });

  // ── Init ─────────────────────────────────────────────────────
  window.addEventListener('scroll', handleScroll, { passive: true });
  document.addEventListener('DOMContentLoaded', () => {
    handleScroll();
    setupReveal();
    animateRatingBars();
  });

  // Run immediately if DOM already loaded
  if (document.readyState !== 'loading') {
    handleScroll();
    setupReveal();
    animateRatingBars();
  }

})();
