const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Navbar shadow once the page scrolls
const navbar = document.querySelector('.navbar');
if (navbar) {
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Count-up numbers in the hero stats
const countUp = (el) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion || !target) return;
  const duration = 1400;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
document.querySelectorAll('[data-count]').forEach((el) => {
  setTimeout(() => countUp(el), 700);
});

// Reveal elements as they scroll into view
const revealTargets = document.querySelectorAll('.reveal, .timeline');
if ('IntersectionObserver' in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach((el) => observer.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

// Image slider (only present on project pages)
const slider = document.querySelector('.image-slider');
if (slider) {
  const sliderWrapper = slider.querySelector('.slider-wrapper');
  const slides = slider.querySelectorAll('.slide');
  const prevButton = slider.querySelector('.slider-btn.prev');
  const nextButton = slider.querySelector('.slider-btn.next');
  let currentIndex = 0;
  const slideInterval = 5000;

  const updateSliderPosition = () => {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
  };
  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSliderPosition();
  };
  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSliderPosition();
  };

  // Automatic sliding, paused on hover
  let autoSlide = reduceMotion ? null : setInterval(nextSlide, slideInterval);
  slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
  slider.addEventListener('mouseleave', () => {
    if (!reduceMotion) autoSlide = setInterval(nextSlide, slideInterval);
  });

  if (nextButton) nextButton.addEventListener('click', nextSlide);
  if (prevButton) prevButton.addEventListener('click', prevSlide);
}
