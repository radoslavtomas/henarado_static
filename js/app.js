import { locales } from './locales.js';
import { initCountdown } from './countdown.js';
import { initScene } from './three-scene.js';
import { initSlider } from './slider.js';

// ── State ──────────────────────────────────────────────
let currentLocale = localStorage.getItem('locale') || 'en';
let currentTheme = localStorage.getItem('theme') || 'light';

// ── Theme ──────────────────────────────────────────────
function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

function toggleTheme() {
  applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
}

// ── Language ───────────────────────────────────────────
function applyLocale(locale) {
  currentLocale = locale;
  localStorage.setItem('locale', locale);

  const t = locales[locale];

  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = key.split('.').reduce((obj, k) => obj?.[k], t);
    if (val !== undefined) el.textContent = val;
  });

  // Update flag image
  const flagBtn = document.getElementById('lang-toggle');
  if (flagBtn) {
    const nextLang = locale === 'en' ? 'sk' : 'uk';
    const altText = locale === 'en' ? 'Prepnúť na slovenčinu' : 'Switch to English';
    flagBtn.querySelector('img').src = `assets/flag_${nextLang}.png`;
    flagBtn.querySelector('img').alt = altText;
  }
}

function toggleLocale() {
  applyLocale(currentLocale === 'en' ? 'sk' : 'en');
}

// ── Scroll Reveal ──────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── SVG Icons ──────────────────────────────────────────
const moonIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const sunIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;

// ── Init ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Theme
  applyTheme(currentTheme);
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // Language
  applyLocale(currentLocale);
  document.getElementById('lang-toggle')?.addEventListener('click', toggleLocale);

  // Countdown
  initCountdown();

  // Three.js scene
  initScene('model-container');

  // Photo slider
  initSlider('photo-slider');

  // Scroll reveal
  initScrollReveal();

  // Navbar background on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  });
});
