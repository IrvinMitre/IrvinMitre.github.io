const myWorkLink = document.getElementById('my-work-link');
if (myWorkLink) {
  myWorkLink.addEventListener('click', () => {
    document.getElementById('my-work-section').scrollIntoView({ behavior: "smooth" });
  });
}

// Image slider (only present on project pages)
const slider = document.querySelector('.image-slider');
if (slider) {
  const sliderWrapper = slider.querySelector('.slider-wrapper');
  const slides = slider.querySelectorAll('.slide');
  const prevButton = slider.querySelector('.slider-btn.prev');
  const nextButton = slider.querySelector('.slider-btn.next');

  let currentIndex = 0;
  const slideInterval = 5000; // Intervalo en milisegundos

  // Update the slider's position
  const updateSliderPosition = () => {
    sliderWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;
  };

  // Move to the next slide
  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSliderPosition();
  };

  // Move to the previous slide
  const prevSlide = () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSliderPosition();
  };

  // Automatic sliding, paused on hover
  let autoSlide = setInterval(nextSlide, slideInterval);
  slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
  slider.addEventListener('mouseleave', () => {
    autoSlide = setInterval(nextSlide, slideInterval);
  });

  if (nextButton) nextButton.addEventListener('click', nextSlide);
  if (prevButton) prevButton.addEventListener('click', prevSlide);
}
