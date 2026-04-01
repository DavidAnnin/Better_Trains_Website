/* ============================================
   Better Trains GmbH — Navigation & Utilities
   ============================================ */

(function () {
  'use strict';

  /* ── Active Page Detection ──────────────── */
  function setActiveLinks() {
    var path = window.location.pathname;
    var filename = path.split('/').pop() || 'index.html';
    if (filename === '') filename = 'index.html';

    var links = document.querySelectorAll(
      '.nav__link, .nav__mobile-link, .footer__nav-link'
    );

    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      var hrefFile = href.split('/').pop().split('#')[0] || 'index.html';
      if (hrefFile === filename) {
        link.classList.add('active');
      }
    });
  }

  /* ── Scroll Nav ─────────────────────────── */
  function initScrollNav() {
    var nav = document.querySelector('.nav');
    if (!nav) return;

    function update() {
      if (window.scrollY > 24) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ── Mobile Menu ────────────────────────── */
  function initMobileMenu() {
    var btn  = document.querySelector('.nav__hamburger');
    var menu = document.querySelector('.nav__mobile');
    if (!btn || !menu) return;

    function close() {
      btn.classList.remove('open');
      menu.classList.remove('open');
      document.body.style.overflow = '';
      btn.setAttribute('aria-expanded', 'false');
    }

    btn.addEventListener('click', function () {
      var isOpen = btn.classList.contains('open');
      if (isOpen) {
        close();
      } else {
        btn.classList.add('open');
        menu.classList.add('open');
        document.body.style.overflow = 'hidden';
        btn.setAttribute('aria-expanded', 'true');
      }
    });

    menu.querySelectorAll('.nav__mobile-link').forEach(function (link) {
      link.addEventListener('click', close);
    });

    document.addEventListener('click', function (e) {
      if (!btn.contains(e.target) && !menu.contains(e.target)) {
        close();
      }
    });
  }

  /* ── Read-more Toggles ──────────────────── */
  function initReadMore() {
    document.querySelectorAll('.read-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-target');
        var target   = document.getElementById(targetId);
        if (!target) return;

        var isOpen = btn.classList.contains('open');
        var textEl = btn.querySelector('.btn-text');

        if (isOpen) {
          btn.classList.remove('open');
          target.classList.remove('open');
          if (textEl) textEl.textContent = 'Read more';
        } else {
          btn.classList.add('open');
          target.classList.add('open');
          if (textEl) textEl.textContent = 'Read less';

          /* Smooth scroll to the card on expand */
          var card = btn.closest('.press-card, .blog-card');
          if (card) {
            var navH = parseInt(
              getComputedStyle(document.documentElement)
                .getPropertyValue('--nav-height')
            ) || 72;
            var top = card.getBoundingClientRect().top + window.scrollY - navH - 16;
            window.scrollTo({ top: top, behavior: 'smooth' });
          }
        }
      });
    });
  }

  /* ── Scroll-triggered Fade Animations ──── */
  function initAnimations() {
    if (!('IntersectionObserver' in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });

    document.querySelectorAll('.aos').forEach(function (el, i) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition =
        'opacity 0.55s ease ' + (el.dataset.delay || '0ms') + ', ' +
        'transform 0.55s ease ' + (el.dataset.delay || '0ms');
      observer.observe(el);
    });
  }

  /* ── Init ───────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    setActiveLinks();
    initScrollNav();
    initMobileMenu();
    initReadMore();
    initAnimations();
  });

}());
