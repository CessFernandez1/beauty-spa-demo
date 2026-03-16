/**
 * Beauty Salon Template - Main JavaScript
 * Vanilla JS: navbar, hero carousel, testimonials, booking form, scroll reveal
 */

// ========== CONFIG (replace with your data) ==========
const CONFIG = {
  // WhatsApp number with country code, no + or spaces (e.g. 34600123456)
  whatsappNumber: '34600123456',
};

// ========== NAVBAR ==========
const navbar = document.getElementById('navbar');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function updateNavbarScroll() {
  if (window.scrollY > 30) {
    navbar?.classList.add('scrolled');
  } else {
    navbar?.classList.remove('scrolled');
  }
}

function openMobileMenu() {
  mobileMenu?.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu?.classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleMobileMenu() {
  if (mobileMenu?.classList.contains('hidden')) {
    openMobileMenu();
  } else {
    closeMobileMenu();
  }
}

menuToggle?.addEventListener('click', toggleMobileMenu);

document.addEventListener('click', (e) => {
  if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
    const isNav = navbar?.contains(e.target);
    if (!isNav) {
      closeMobileMenu();
    }
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeMobileMenu();
});

window.addEventListener('scroll', updateNavbarScroll, { passive: true });
updateNavbarScroll();

// Close mobile menu when a link is clicked (in-page nav)
mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMobileMenu);
});

// ========== HERO CAROUSEL ==========
const heroSlides = document.querySelectorAll('.hero-slide');
const heroPrev = document.getElementById('hero-prev');
const heroNext = document.getElementById('hero-next');
const heroDotsContainer = document.getElementById('hero-dots');

const HERO_AUTOPLAY_MS = 5000;
let heroCurrentIndex = 0;
let heroAutoplayTimer = null;

function setHeroSlide(index) {
  const total = heroSlides.length;
  heroCurrentIndex = ((index % total) + total) % total;

  heroSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === heroCurrentIndex);
  });

  heroDotsContainer?.querySelectorAll('.hero-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === heroCurrentIndex);
  });

  resetHeroAutoplay();
}

function nextHeroSlide() {
  setHeroSlide(heroCurrentIndex + 1);
}

function prevHeroSlide() {
  setHeroSlide(heroCurrentIndex - 1);
}

function resetHeroAutoplay() {
  if (heroAutoplayTimer) clearInterval(heroAutoplayTimer);
  heroAutoplayTimer = setInterval(nextHeroSlide, HERO_AUTOPLAY_MS);
}

if (heroSlides.length) {
  heroSlides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Diapositiva ${i + 1}`);
    dot.addEventListener('click', () => setHeroSlide(i));
    heroDotsContainer?.appendChild(dot);
  });

  heroPrev?.addEventListener('click', prevHeroSlide);
  heroNext?.addEventListener('click', nextHeroSlide);

  resetHeroAutoplay();
}

// ========== TESTIMONIALS SLIDER ==========
const testimonialsTrack = document.getElementById('testimonials-track');
const testimonialPrev = document.getElementById('testimonial-prev');
const testimonialNext = document.getElementById('testimonial-next');

if (testimonialsTrack) {
  const slides = testimonialsTrack.querySelectorAll('.testimonial-slide');
  const total = slides.length;
  let testimonialIndex = 0;

  function updateTestimonialPosition() {
    const offset = -testimonialIndex * 100;
    testimonialsTrack.style.transform = `translateX(${offset}%)`;
  }

  testimonialPrev?.addEventListener('click', () => {
    testimonialIndex = testimonialIndex <= 0 ? total - 1 : testimonialIndex - 1;
    updateTestimonialPosition();
  });

  testimonialNext?.addEventListener('click', () => {
    testimonialIndex = testimonialIndex >= total - 1 ? 0 : testimonialIndex + 1;
    updateTestimonialPosition();
  });

  updateTestimonialPosition();
}

// ========== BOOKING FORM -> WHATSAPP ==========
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(bookingForm);
    const name = formData.get('name') || '';
    const phone = formData.get('phone') || '';
    const email = formData.get('email') || '';
    const service = formData.get('service') || '';
    const specialist = formData.get('specialist') || '';
    const date = formData.get('date') || '';
    const time = formData.get('time') || '';
    const message = formData.get('message') || '';

    const text = [
      'Hola, me gustaría reservar una cita de belleza.',
      '',
      'Nombre: ' + name,
      'Teléfono: ' + phone,
      'Email: ' + email,
      'Servicio: ' + service,
      'Especialista: ' + (specialist || 'Cualquiera disponible'),
      'Fecha: ' + date,
      'Hora: ' + time,
      message ? 'Mensaje: ' + message : '',
    ]
      .filter(Boolean)
      .join('\n');

    const encoded = encodeURIComponent(text);
    const number = CONFIG.whatsappNumber.replace(/\D/g, '');
    const url = `https://wa.me/${number}?text=${encoded}`;
    window.open(url, '_blank');
  });
}

// ========== SCROLL REVEAL ==========
const revealEls = document.querySelectorAll('.scroll-reveal');
const revealOptions = { rootMargin: '0px 0px -60px 0px', threshold: 0.1 };

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, revealOptions);

revealEls.forEach((el) => revealObserver.observe(el));

// ========== FOOTER YEAR ==========
const footerYear = document.getElementById('footer-year');
if (footerYear) {
  footerYear.textContent = new Date().getFullYear();
}
