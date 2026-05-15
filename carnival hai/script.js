// ===== POWERGYM SCRIPT =====

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;
const savedTheme = localStorage.getItem('pgTheme') || 'dark';
html.setAttribute('data-theme', savedTheme);
if (themeToggle) {
  themeToggle.textContent = savedTheme === 'dark' ? '☀' : '🌙';
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('pgTheme', next);
    themeToggle.textContent = next === 'dark' ? '☀' : '🌙';
  });
}

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
}

// Sticky header
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
reveals.forEach(el => revealObserver.observe(el));

// Counter animation
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = +el.getAttribute('data-target');
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statsObserver.disconnect(); } });
  }, { threshold: 0.5 });
  statsObserver.observe(heroStats);
}

// ===== TRAINERS DATA =====
const trainers = [
  { name: 'Alex Stone', specialty: 'Strength & Powerlifting', emoji: '🏋️', bio: '10+ years coaching elite athletes. Former national champion.', exp: '10+ yrs' },
  { name: 'Maria Cruz', specialty: 'HIIT & Cardio', emoji: '🏃‍♀️', bio: 'Certified endurance coach with a passion for transformative results.', exp: '7 yrs' },
  { name: 'James Wu', specialty: 'Yoga & Mobility', emoji: '🧘‍♂️', bio: 'Holistic wellness expert. RYT-500 certified yoga instructor.', exp: '8 yrs' },
  { name: 'Tanya Bell', specialty: 'Combat Sports', emoji: '🥊', bio: 'Former MMA competitor turned coach. Specializes in striking fundamentals.', exp: '9 yrs' },
];

const trainersGrid = document.getElementById('trainersGrid');
if (trainersGrid) {
  trainers.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = `trainer-card reveal delay-${i + 1}`;
    card.innerHTML = `
      <div class="trainer-avatar">${t.emoji}</div>
      <div class="trainer-info">
        <h3>${t.name}</h3>
        <p class="trainer-specialty">${t.specialty}</p>
        <p>${t.bio}</p>
      </div>`;
    trainersGrid.appendChild(card);
    revealObserver.observe(card);
  });
}

// ===== TESTIMONIALS DATA =====
const testimonials = [
  { text: 'PowerGym completely changed my life. I lost 30 pounds in 4 months and gained incredible strength. The coaches genuinely care about your progress.', name: 'Rachel M.', tag: 'Member since 2022', stars: 5, initials: 'R' },
  { text: 'The combat sports classes are elite. Coach Tanya pushed me beyond limits I thought I had. I compete now — something I never imagined.', name: 'David K.', tag: 'Member since 2021', stars: 5, initials: 'D' },
  { text: 'Best gym investment I have ever made. The nutrition plans alone were worth it. Down 20 lbs and feeling like a completely new person.', name: 'Sofia P.', tag: 'Member since 2023', stars: 5, initials: 'S' },
];

const testimonialsGrid = document.getElementById('testimonialsGrid');
if (testimonialsGrid) {
  testimonials.forEach((t, i) => {
    const card = document.createElement('div');
    card.className = `testimonial-card reveal delay-${i + 1}`;
    card.innerHTML = `
      <div class="stars">${'★'.repeat(t.stars)}</div>
      <p>${t.text}</p>
      <div class="testimonial-author">
        <div class="author-avatar">${t.initials}</div>
        <div>
          <div class="author-name">${t.name}</div>
          <div class="author-tag">${t.tag}</div>
        </div>
      </div>`;
    testimonialsGrid.appendChild(card);
    revealObserver.observe(card);
  });
}

// ===== FAQ =====
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

// ===== GALLERY FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    galleryItems.forEach(item => {
      const cat = item.getAttribute('data-cat');
      item.style.display = (filter === 'all' || cat === filter) ? '' : 'none';
    });
  });
});

// ===== CART =====
let cartCount = 0;
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    document.querySelectorAll('.cart-count').forEach(el => el.textContent = cartCount);
    showToast('Added to Cart', 'Item successfully added to your cart!');
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message Sent!', 'We\'ll get back to you within 24 hours.');
    contactForm.reset();
  });
}

// ===== TOAST =====
function showToast(title, msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<div class="toast-title">${title}</div><div class="toast-msg">${msg}</div>`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== SCHEDULE BOOKING =====
document.querySelectorAll('.schedule-class').forEach(cls => {
  cls.addEventListener('click', () => {
    const name = cls.querySelector('.class-name')?.textContent;
    showToast('Class Booked!', `You\'re registered for ${name}`);
  });
});