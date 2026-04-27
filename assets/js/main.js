/* ============================================================
   main.js — Navigation, Animations, Back-to-Top, Toast
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Navbar scroll behaviour ---------- */
  const navbar  = document.getElementById('navbar');
  const backTop = document.getElementById('back-to-top');

  const handleScroll = () => {
    const y = window.scrollY;

    if (navbar) {
      navbar.classList.toggle('scrolled', y > 60);

      /* Make logo/links dark after scroll on transparent hero */
      const logoEl = navbar.querySelector('.nav-logo');
      const links  = navbar.querySelectorAll('.nav-link');
      if (y > 60) {
        if (logoEl) logoEl.style.color = '';
        links.forEach(l => l.style.color = '');
      }
    }

    if (backTop) {
      backTop.classList.toggle('visible', y > 500);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backTop) {
    backTop.addEventListener('click', () =>
      window.scrollTo({ top: 0, behavior: 'smooth' })
    );
  }

  /* ---------- Mobile menu ---------- */
  const menuBtn    = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon   = document.getElementById('menu-icon');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('hidden') === false;
      menuBtn.setAttribute('aria-expanded', String(!mobileMenu.classList.contains('hidden')));
      if (menuIcon) {
        menuIcon.innerHTML = mobileMenu.classList.contains('hidden')
          ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/>'
          : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/>';
      }
    });

    /* Close on link click */
    mobileMenu.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      })
    );
  }

  /* ---------- Active nav link ---------- */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- Intersection Observer — fade-up / fade-in ---------- */
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.fade-up, .fade-in').forEach(el => observer.observe(el));

  /* ---------- Lazy image loading ---------- */
  const lazyObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.onload = () => img.classList.add('loaded');
          }
          lazyObserver.unobserve(img);
        }
      });
    },
    { rootMargin: '200px' }
  );

  document.querySelectorAll('img.lazy').forEach(img => lazyObserver.observe(img));

  /* ---------- Smooth anchor scroll ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar ? navbar.offsetHeight + 24 : 80;
        const y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  });

  /* ---------- Testimonials auto-scroll ---------- */
  initTestimonialCarousel();

});

/* ============================================================
   Testimonial Carousel
   ============================================================ */
function initTestimonialCarousel() {
  const track    = document.getElementById('testimonial-track');
  const dots     = document.querySelectorAll('.testimonial-dot');
  if (!track) return;

  const cards    = track.querySelectorAll('.testimonial-card-wrap');
  let current    = 0;
  let autoTimer  = null;

  const goTo = idx => {
    current = (idx + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active-dot', i === current));
  };

  const next = () => goTo(current + 1);
  const start = () => { autoTimer = setInterval(next, 5000); };
  const stop  = () => clearInterval(autoTimer);

  dots.forEach((d, i) => d.addEventListener('click', () => { stop(); goTo(i); start(); }));

  document.getElementById('testimonial-prev')?.addEventListener('click', () => { stop(); goTo(current - 1); start(); });
  document.getElementById('testimonial-next')?.addEventListener('click', () => { stop(); goTo(current + 1); start(); });

  track.parentElement?.addEventListener('mouseenter', stop);
  track.parentElement?.addEventListener('mouseleave', start);

  start();
}

/* ============================================================
   Toast notification (global helper)
   ============================================================ */
window.showToast = (message, type = 'info', duration = 4000) => {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `show ${type}`;
  setTimeout(() => { toast.className = ''; }, duration);
};
