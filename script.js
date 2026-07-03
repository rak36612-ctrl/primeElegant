const body = document.body;
const revealItems = document.querySelectorAll('.reveal');
const intro = document.getElementById('intro');
const carousel = document.getElementById('reviewCarousel');
const prevButton = document.querySelector('.carousel-nav--prev');
const nextButton = document.querySelector('.carousel-nav--next');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('load', () => {
  const transitionDelay = window.matchMedia('(max-width: 760px)').matches ? 1700 : 1900;
  window.setTimeout(() => {
    body.classList.add('loaded');
    window.setTimeout(() => {
      intro.setAttribute('aria-hidden', 'true');
    }, 900);
  }, transitionDelay);
});

const scrollCarousel = (direction) => {
  const cardWidth = carousel.querySelector('.review-card')?.getBoundingClientRect().width ?? 320;
  const gap = 18;
  carousel.scrollBy({ left: direction * (cardWidth + gap), behavior: 'smooth' });
};

prevButton.addEventListener('click', () => scrollCarousel(-1));
nextButton.addEventListener('click', () => scrollCarousel(1));

let autoScrollTimer = window.setInterval(() => scrollCarousel(1), 4800);

carousel.addEventListener('mouseenter', () => window.clearInterval(autoScrollTimer));
carousel.addEventListener('mouseleave', () => {
  autoScrollTimer = window.setInterval(() => scrollCarousel(1), 4800);
});
