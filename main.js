/**
 * main.js
 * Interactions for the portfolio:
 *  - Light / dark theme toggle
 *  - Mobile navigation menu
 *  - Scroll-reveal animations
 *  - Active link highlight in the navigation
 *  - Footer year
 */
(function () {
  'use strict';

  var THEME_KEY = 'theme';
  var SECTION_IDS = ['about', 'skills', 'projects', 'contact'];
  var supportsObserver = 'IntersectionObserver' in window;

  /* ---------- Theme toggle ---------- */
  function initThemeToggle() {
    var root = document.documentElement;
    var button = document.getElementById('themeBtn');
    if (!button) return;

    button.addEventListener('click', function () {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', nextTheme);

      try {
        localStorage.setItem(THEME_KEY, nextTheme);
      } catch (error) {
        /* storage blocked: the theme still changes for this visit */
      }
    });
  }

  /* ---------- Mobile menu ---------- */
  function initMobileMenu() {
    var button = document.getElementById('menuBtn');
    var menu = document.getElementById('navList');
    if (!button || !menu) return;

    function setOpen(isOpen) {
      menu.classList.toggle('open', isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
    }

    button.addEventListener('click', function () {
      setOpen(!menu.classList.contains('open'));
    });

    // Close the menu after choosing a link
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal');

    // Older browsers: show everything immediately
    if (!supportsObserver) {
      elements.forEach(function (el) { el.classList.add('in'); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target); // animate only once
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Highlight the current section in the nav ---------- */
  function initNavHighlight() {
    if (!supportsObserver) return;

    var links = document.querySelectorAll('#navList a');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' }); // fires near the middle of the screen

    SECTION_IDS.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  /* ---------- Footer year ---------- */
  function setFooterYear() {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  }

  /* ---------- Start ---------- */
  initThemeToggle();
  initMobileMenu();
  initScrollReveal();
  initNavHighlight();
  setFooterYear();
})();