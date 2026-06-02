/**
 * Simple photo slider with touch/swipe, arrow buttons, dots, and keyboard nav.
 */
export function initSlider(containerId) {
  const slider = document.getElementById(containerId);
  if (!slider) return;

  const track = slider.querySelector('.slider-track');
  const slides = slider.querySelectorAll('.slide');
  const prevBtn = slider.querySelector('.slider-prev');
  const nextBtn = slider.querySelector('.slider-next');
  const dotsContainer = slider.querySelector('.slider-dots');
  const total = slides.length;
  let current = 0;

  // ── Build dots ──────────────────────────────────────
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer.appendChild(dot);
  });
  const dots = dotsContainer.querySelectorAll('.slider-dot');

  // ── Navigate ────────────────────────────────────────
  function goTo(index) {
    current = ((index % total) + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  // ── Keyboard ────────────────────────────────────────
  slider.setAttribute('tabindex', '0');
  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  // ── Touch / swipe ──────────────────────────────────
  let startX = 0;
  let deltaX = 0;
  let dragging = false;

  slider.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    deltaX = 0;
    dragging = true;
    track.style.transition = 'none';
  }, { passive: true });

  slider.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    deltaX = e.touches[0].clientX - startX;
    const offset = -(current * 100) + (deltaX / slider.offsetWidth) * 100;
    track.style.transform = `translateX(${offset}%)`;
  }, { passive: true });

  slider.addEventListener('touchend', () => {
    if (!dragging) return;
    dragging = false;
    track.style.transition = '';
    const threshold = slider.offsetWidth * 0.2;
    if (deltaX > threshold) goTo(current - 1);
    else if (deltaX < -threshold) goTo(current + 1);
    else goTo(current); // snap back
  });
}
