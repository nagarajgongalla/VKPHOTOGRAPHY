// 1. Count-up animation for Stats Section
function animateCount(el, target, duration = 2000) {
  let start = 0;
  let startTime = null;

  const step = timestamp => {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    const current = Math.min(Math.floor((progress / duration) * target), target);
    el.textContent = current.toLocaleString();
    if (current < target) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

function handleScrollTrigger() {
  const statsSection = document.getElementById('stats');
  const numbers = document.querySelectorAll('.number');
  const sectionTop = statsSection.getBoundingClientRect().top;
  const triggered = statsSection.classList.contains('counted');

  if (sectionTop < window.innerHeight - 100 && !triggered) {
    statsSection.classList.add('counted');
    numbers.forEach(num => {
      const target = +num.getAttribute('data-target');
      animateCount(num, target);
    });
  }
}
window.addEventListener('scroll', handleScrollTrigger);


// 2. Auto-scrolling Testimonials Carousel
const carousel = document.getElementById("testimonialCarousel");
let index = 0;
const cardCount = carousel.children.length;
const visibleCards = 3;

for (let i = 0; i < visibleCards; i++) {
  const clone = carousel.children[i].cloneNode(true);
  carousel.appendChild(clone);
}

function scrollCarousel() {
  index++;
  const cardWidth = carousel.children[0].offsetWidth + 20; // + margin
  carousel.style.transform = `translateX(-${index * cardWidth}px)`;

  if (index >= cardCount) {
    setTimeout(() => {
      carousel.style.transition = "none";
      carousel.style.transform = `translateX(0px)`;
      index = 0;
      setTimeout(() => {
        carousel.style.transition = "transform 0.8s ease-in-out";
      }, 50);
    }, 800);
  }
}
setInterval(scrollCarousel, 4000);


// 3. FAQ Accordion Toggle
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });
    item.classList.toggle('active');
  });
});
