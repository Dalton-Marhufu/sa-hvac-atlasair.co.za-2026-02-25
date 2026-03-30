const nav = document.getElementById('navMenu');
const hamburger = document.getElementById('hamburger');

hamburger?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Scroll reveal via IntersectionObserver
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });
reveals.forEach(el => io.observe(el));

// Animated counters via requestAnimationFrame
const counters = document.querySelectorAll('[data-counter]');
let countersPlayed = false;

function animateCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const duration = 1500;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(target * eased).toLocaleString();
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersPlayed) {
      counters.forEach(animateCounter);
      countersPlayed = true;
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.45 });

const statsBlock = document.querySelector('.stats');
if (statsBlock) counterObserver.observe(statsBlock);

// Simulated async form submit
const form = document.getElementById('quoteForm');
const statusEl = document.getElementById('formStatus');

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  statusEl.textContent = 'Submitting your enquiry...';

  await new Promise(resolve => setTimeout(resolve, 1200));

  form.reset();
  statusEl.textContent = 'Thanks! Your enquiry has been received. A consultant will contact you shortly.';

  setTimeout(() => { statusEl.textContent = ''; }, 5000);
});
