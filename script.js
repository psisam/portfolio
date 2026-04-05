// ── Project Carousel ──
const projCards = document.querySelectorAll('.project-card');
let projIndex = 0;
const visibleCount = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;

function showProjects() {
  const count = visibleCount();
  projCards.forEach((card, i) => {
    card.classList.remove('active');
    if (i >= projIndex && i < projIndex + count) {
      card.classList.add('active');
    }
  });
}

document.getElementById('proj-next').addEventListener('click', () => {
  const count = visibleCount();
  if (projIndex + count < projCards.length) {
    projIndex++;
    showProjects();
  }
});

document.getElementById('proj-prev').addEventListener('click', () => {
  if (projIndex > 0) {
    projIndex--;
    showProjects();
  }
});

showProjects();
window.addEventListener('resize', showProjects);

// ── Testimonial Carousel ──
const testCards = document.querySelectorAll('.testimonial-card');
let testIndex = 0;

function showTestimonial() {
  testCards.forEach((card, i) => {
    card.classList.toggle('active', i === testIndex);
  });
}

document.getElementById('test-next').addEventListener('click', () => {
  testIndex = (testIndex + 1) % testCards.length;
  showTestimonial();
});

document.getElementById('test-prev').addEventListener('click', () => {
  testIndex = (testIndex - 1 + testCards.length) % testCards.length;
  showTestimonial();
});

// Auto-advance testimonials
setInterval(() => {
  testIndex = (testIndex + 1) % testCards.length;
  showTestimonial();
}, 5000);

// ── Active nav link on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// ── Mobile nav toggle ──
const navToggle = document.querySelector('.nav-toggle');
const navLinksList = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  const open = navLinksList.style.display === 'flex';
  navLinksList.style.display = open ? 'none' : 'flex';
  navLinksList.style.flexDirection = 'column';
  navLinksList.style.position = 'absolute';
  navLinksList.style.top = '70px';
  navLinksList.style.left = '0';
  navLinksList.style.right = '0';
  navLinksList.style.background = 'white';
  navLinksList.style.padding = '1rem 2rem';
  navLinksList.style.boxShadow = '0 8px 24px rgba(0,0,0,0.1)';
});

// ── Scroll-reveal animations ──
const revealEls = document.querySelectorAll('.service-card, .blog-card, .project-card, .work-item, .quote-card, .sticker');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = entry.target.style.transform.replace('translateY(30px)', 'translateY(0)');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = (el.style.transform || '') + ' translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObserver.observe(el);
});

// ── Contact form ──
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Message sent! ✓';
  btn.style.background = 'linear-gradient(135deg, #5DD9C1, #6B9FFF)';
  setTimeout(() => {
    btn.textContent = 'Send Message ✦';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}
