// Header scroll effect
const header = document.getElementById('header');
const onScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile navigation
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

function setMenuOpen(open) {
  navLinks.classList.toggle('open', open);
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
  document.body.classList.toggle('menu-open', open);
}

navToggle.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('open'));
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// Scroll reveal
const revealElements = document.querySelectorAll(
  '.section-header, .bento-card, .solution-card, .process-step, .about-grid > *, .cta-card'
);

revealElements.forEach((el) => el.classList.add('reveal'));

const isMobile = window.matchMedia('(max-width: 768px)').matches;

if (isMobile) {
  revealElements.forEach((el) => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 0.08}s`;
    revealObserver.observe(el);
  });
}

// Testimonial carousel
const testimonials = document.querySelectorAll('.testimonial');
const dotsContainer = document.getElementById('testimonialDots');
let currentTestimonial = 0;
let testimonialInterval;

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.toggle('active', i === index);
  });
  dotsContainer.querySelectorAll('button').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
  currentTestimonial = index;
}

testimonials.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.setAttribute('aria-label', `Testimonial ${i + 1}`);
  if (i === 0) btn.classList.add('active');
  btn.addEventListener('click', () => {
    showTestimonial(i);
    resetTestimonialInterval();
  });
  dotsContainer.appendChild(btn);
});

function nextTestimonial() {
  showTestimonial((currentTestimonial + 1) % testimonials.length);
}

function resetTestimonialInterval() {
  clearInterval(testimonialInterval);
  testimonialInterval = setInterval(nextTestimonial, 6000);
}

resetTestimonialInterval();

// Smooth anchor offset handled via CSS scroll-padding-top
