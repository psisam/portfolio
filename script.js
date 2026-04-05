// ── Config ──
const GITHUB_USER = 'psisam';
const GITHUB_REPO = 'portfolio';
const BLOGS_PATH = 'blogs';

// ── Project Carousel ──
const projCards = document.querySelectorAll('.project-card');
let projIndex = 0;
const visibleCount = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;

function showProjects() {
  const count = visibleCount();
  projCards.forEach((card, i) => {
    card.classList.remove('active');
    if (i >= projIndex && i < projIndex + count) card.classList.add('active');
  });
}

document.getElementById('proj-next').addEventListener('click', () => {
  if (projIndex + visibleCount() < projCards.length) { projIndex++; showProjects(); }
});
document.getElementById('proj-prev').addEventListener('click', () => {
  if (projIndex > 0) { projIndex--; showProjects(); }
});
showProjects();
window.addEventListener('resize', showProjects);

// ── Testimonial Carousel ──
const testCards = document.querySelectorAll('.testimonial-card');
let testIndex = 0;

function showTestimonial() {
  testCards.forEach((card, i) => card.classList.toggle('active', i === testIndex));
}
document.getElementById('test-next').addEventListener('click', () => {
  testIndex = (testIndex + 1) % testCards.length; showTestimonial();
});
document.getElementById('test-prev').addEventListener('click', () => {
  testIndex = (testIndex - 1 + testCards.length) % testCards.length; showTestimonial();
});
setInterval(() => { testIndex = (testIndex + 1) % testCards.length; showTestimonial(); }, 5000);

// ── Active nav on scroll ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => observer.observe(s));

// ── Mobile nav ──
const navToggle = document.querySelector('.nav-toggle');
const navLinksList = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  const open = navLinksList.style.display === 'flex';
  Object.assign(navLinksList.style, {
    display: open ? 'none' : 'flex', flexDirection: 'column',
    position: 'absolute', top: '70px', left: '0', right: '0',
    background: 'white', padding: '1rem 2rem', boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
  });
});

// ── Scroll-reveal ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// ── Contact form ──
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  btn.textContent = 'Message sent! ✓';
  btn.style.background = 'linear-gradient(135deg, #5DD9C1, #6B9FFF)';
  setTimeout(() => { btn.textContent = 'Send Message ✦'; btn.style.background = ''; e.target.reset(); }, 3000);
}

// ── Simple Markdown Renderer ──
function renderMarkdown(md) {
  return md
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/^## (.+)$/gm, '<h2>$2</h2>'.replace('$2','$1'))
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/^---$/gm, '<hr>')
    .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hul]|<hr|<li|<\/)(.*\S.*)$/gm, '$1')
    .replace(/(<\/h[123]>|<hr>|<\/ul>)\s*<\/p>/g, '$1')
    .replace(/<p><\/p>/g, '')
    .trim();
}

// ── Blog System ──
const BLOG_BASE = `https://raw.githubusercontent.com/${GITHUB_USER}/${GITHUB_REPO}/main/${BLOGS_PATH}`;

async function loadBlogs() {
  const grid = document.getElementById('blog-grid');
  try {
    const res = await fetch(`${BLOG_BASE}/index.json`);
    if (!res.ok) throw new Error('Could not load blog index');
    const posts = await res.json();

    grid.innerHTML = posts.map(post => `
      <div class="blog-card" onclick="openBlog('${post.slug}')">
        ${post.featured ? '<div class="blog-featured-badge">⭐ Featured</div>' : ''}
        <div class="blog-tag">${post.tags[0]}</div>
        <h3>${post.title}</h3>
        <p>${post.summary}</p>
        <div class="blog-meta">
          <span class="blog-date">${formatDate(post.date)}</span>
          <span class="blog-tags-list">${post.tags.map(t => `<span>${t}</span>`).join('')}</span>
        </div>
        <span class="blog-read-more">Read more →</span>
      </div>
    `).join('');

    // apply reveal animation to new cards
    grid.querySelectorAll('.blog-card').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      revealObserver.observe(el);
    });

  } catch (e) {
    grid.innerHTML = `
      <div class="blog-card">
        <div class="blog-tag">Design</div>
        <h3>Why Kathmandu Inspires My Best Work</h3>
        <p>The chaos, the color, the culture — how this city fuels my creative process every day.</p>
        <span class="blog-read-more">Coming soon →</span>
      </div>
      <div class="blog-card">
        <div class="blog-tag">Storytelling</div>
        <h3>Design is a Conversation</h3>
        <p>How I approach every project as a dialogue between the brand and its audience.</p>
        <span class="blog-read-more">Coming soon →</span>
      </div>
    `;
  }
}

async function openBlog(slug) {
  const modal = document.getElementById('blog-modal');
  const body = document.getElementById('modal-body');
  body.innerHTML = '<div class="blog-loading-spinner">Loading...</div>';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  try {
    const res = await fetch(`${BLOG_BASE}/${slug}.md`);
    if (!res.ok) throw new Error('Post not found');
    const md = await res.text();
    body.innerHTML = `<div class="blog-post-content">${renderMarkdown(md)}</div>`;
  } catch (e) {
    body.innerHTML = '<p>Could not load this post. Please try again.</p>';
  }
}

function closeBlog() {
  document.getElementById('blog-modal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('modal-close').addEventListener('click', closeBlog);
document.getElementById('modal-backdrop').addEventListener('click', closeBlog);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBlog(); });

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Init
loadBlogs();
