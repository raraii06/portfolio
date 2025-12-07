// Hide loader after page loads
window.addEventListener('load', () => {
  document.getElementById('loader').style.display = 'none';
});

// Mobile menu toggle
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('-translate-y-full');
});

// Reveal elements on scroll
const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
  });
}, { threshold: 0.15 });

revealElements.forEach(el => observer.observe(el));
