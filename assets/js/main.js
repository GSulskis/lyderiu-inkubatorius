// LYDERIŲ INKUBATORIUS — bendras puslapio JS

// Sticky header
const header = document.querySelector('.site-header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 30);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobilus meniu
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      links.classList.remove('open');
    })
  );
}

// Scroll reveal
const observer = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Countdown — data-target="YYYY-MM-DDTHH:mm:ss"
document.querySelectorAll('[data-countdown]').forEach(box => {
  const target = new Date(box.dataset.countdown).getTime();
  const cells = {
    d: box.querySelector('[data-d]'),
    h: box.querySelector('[data-h]'),
    m: box.querySelector('[data-m]'),
    s: box.querySelector('[data-s]'),
  };
  const pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const diff = Math.max(0, target - Date.now());
    cells.d.textContent = pad(Math.floor(diff / 86400000));
    cells.h.textContent = pad(Math.floor(diff / 3600000) % 24);
    cells.m.textContent = pad(Math.floor(diff / 60000) % 60);
    cells.s.textContent = pad(Math.floor(diff / 1000) % 60);
  };
  tick();
  setInterval(tick, 1000);
});
