'use strict';

document.addEventListener('DOMContentLoaded', () => {

  /** Mobile menu: toggle open/close and close after a link is tapped. */
  function initMenu() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /** Show initials if the avatar image is missing or fails to load. */
  function initAvatar() {
    const img = document.getElementById('avatarImg');
    if (!img) return;
    const wrap = img.parentElement;
    const fail = () => wrap.classList.add('no-img');
    img.addEventListener('error', fail);
    if (img.complete && img.naturalWidth === 0) fail();
  }

  /** Reveal elements as they scroll into view. */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((el) => io.observe(el));
  }

  /** Animate stat numbers from 0 to their data-count value. */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    const run = (el) => {
      const target = Number(el.dataset.count) || 0;
      const start = performance.now();
      const duration = 1200;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * p);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    if (!('IntersectionObserver' in window)) {
      counters.forEach((el) => (el.textContent = el.dataset.count));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => io.observe(el));
  }

  /** Highlight the nav link for the section currently in view. */
  function initActiveLink() {
    const links = document.querySelectorAll('.nav__links a');
    const sections = [...links]
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id)
          );
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => io.observe(s));
  }

  try {
    initMenu();
    initAvatar();
    initReveal();
    initCounters();
    initActiveLink();
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Portfolio init failed:', err);
  }
});
