/* ============================================================
   gallery.js — Portfolio filters, masonry, lightbox
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initLightbox();
});

/* ============================================================
   Gallery data
   ============================================================ */
const galleryItems = [
  { id: 1,  src: 'assets/images/gallery/g1.jpg',  alt: 'Crimson evening gown with beaded neckline',   category: 'bridal',      title: 'Crimson Elegance',    desc: 'Custom bridal collection, 2024' },
  { id: 2,  src: 'assets/images/gallery/g2.jpg',  alt: 'Gold embroidered Ankara suit',                category: 'ready-to-wear', title: 'Golden Ankara',      desc: 'Ready-to-wear, Autumn 2024' },
  { id: 3,  src: 'assets/images/gallery/g3.jpg',  alt: 'White lace bridal gown with cathedral veil', category: 'bridal',      title: 'White Grace',         desc: 'Bridal Collection 2024' },
  { id: 4,  src: 'assets/images/gallery/g4.jpg',  alt: 'Teal Iro and buba with gele',                 category: 'traditional', title: 'Aso-Ebi Royale',      desc: 'Traditional Collection' },
  { id: 5,  src: 'assets/images/gallery/g5.jpg',  alt: 'Navy blue structured blazer dress',           category: 'custom',      title: 'Power Silhouette',    desc: 'Custom Design, 2024' },
  { id: 6,  src: 'assets/images/gallery/g6.jpg',  alt: 'Floral print maxi dress',                     category: 'ready-to-wear', title: 'Garden Bloom',       desc: 'Ready-to-wear, Summer 2024' },
  { id: 7,  src: 'assets/images/gallery/g7.jpg',  alt: 'Red carpet sequin gown',                      category: 'custom',      title: 'Red Carpet Dream',    desc: 'Custom Evening Wear' },
  { id: 8,  src: 'assets/images/gallery/g8.jpg',  alt: 'Purple aso-oke bridal outfit',                category: 'traditional', title: 'Aso-Oke Royale',      desc: 'Traditional Bridal' },
  { id: 9,  src: 'assets/images/gallery/g9.jpg',  alt: 'Off-shoulder lace co-ord set',                category: 'ready-to-wear', title: 'Lace Co-ord',        desc: 'Ready-to-wear, 2024' },
  { id: 10, src: 'assets/images/gallery/g10.jpg', alt: 'Champagne wedding guest dress',               category: 'custom',      title: 'Champagne Toast',     desc: 'Custom Guest Outfit' },
  { id: 11, src: 'assets/images/gallery/g11.jpg', alt: 'Emerald green mermaid gown',                  category: 'bridal',      title: 'Emerald Mermaid',     desc: 'Bridal Party Collection' },
  { id: 12, src: 'assets/images/gallery/g12.jpg', alt: 'Burgundy traditional attire with headwrap',  category: 'traditional', title: 'Queen\'s Adire',      desc: 'Traditional Collection' },
];

/* ============================================================
   Render gallery grid
   ============================================================ */
function renderGallery(items) {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  grid.innerHTML = items.map((item, i) => `
    <div class="gallery-item fade-up delay-${(i % 4) * 100}"
         data-index="${i}"
         data-category="${item.category}"
         role="button"
         tabindex="0"
         aria-label="View ${item.title}">
      <img
        src="assets/images/placeholder.svg"
        data-src="${item.src}"
        alt="${item.alt}"
        class="lazy"
        loading="lazy"
        width="400"
        height="500"
      />
      <div class="gallery-item-overlay" aria-hidden="true">
        <div class="gallery-zoom-icon">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1116.65 16.65zM12 9v3m0 0v3m0-3h3m-3 0H9"/>
          </svg>
        </div>
        <div style="position:absolute;bottom:1rem;left:1rem;right:1rem;text-align:left;">
          <p style="font-size:.6rem;letter-spacing:.15em;text-transform:uppercase;color:rgba(255,255,255,.7);">${item.desc}</p>
          <p style="font-family:'Playfair Display',serif;color:#fff;font-size:1rem;">${item.title}</p>
        </div>
      </div>
    </div>
  `).join('');

  /* Re-observe new elements */
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); }
    });
  }, { threshold: 0.1 });

  grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  /* Lazy load re-observe */
  const lazyObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const img = e.target;
        if (img.dataset.src) { img.src = img.dataset.src; img.onload = () => img.classList.add('loaded'); }
        lazyObs.unobserve(img);
      }
    });
  }, { rootMargin: '200px' });

  grid.querySelectorAll('img.lazy').forEach(img => lazyObs.observe(img));

  /* Click / keyboard open lightbox */
  grid.querySelectorAll('.gallery-item').forEach(el => {
    const open = () => openLightbox(parseInt(el.dataset.index), items);
    el.addEventListener('click', open);
    el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  });
}

/* ============================================================
   Filter buttons
   ============================================================ */
function initFilters() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  /* Initial render */
  renderGallery(galleryItems);

  const btns = document.querySelectorAll('.filter-btn');
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      const filtered = cat === 'all' ? galleryItems : galleryItems.filter(i => i.category === cat);
      grid.style.opacity = '0';
      setTimeout(() => {
        renderGallery(filtered);
        grid.style.opacity = '1';
        grid.style.transition = 'opacity 0.35s ease';
      }, 250);
    });
  });
}

/* ============================================================
   Lightbox
   ============================================================ */
let lightboxItems = galleryItems;
let lightboxIdx   = 0;

function openLightbox(idx, items) {
  lightboxItems = items;
  lightboxIdx   = idx;
  updateLightbox();
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
    lb.focus();
  }
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateLightbox() {
  const item   = lightboxItems[lightboxIdx];
  const imgEl  = document.getElementById('lightbox-img');
  const capEl  = document.getElementById('lightbox-caption');
  const cntEl  = document.getElementById('lightbox-count');

  if (imgEl) {
    imgEl.style.opacity = '0';
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    imgEl.onload = () => {
      imgEl.style.transition = 'opacity 0.3s';
      imgEl.style.opacity    = '1';
    };
  }
  if (capEl) {
    capEl.innerHTML = `
      <p style="font-size:.6rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(255,255,255,.55);">${item.desc}</p>
      <p style="font-family:'Playfair Display',serif;color:#fff;font-size:1.1rem;margin-top:.2rem;">${item.title}</p>`;
  }
  if (cntEl) cntEl.textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
}

function initLightbox() {
  const lb   = document.getElementById('lightbox');
  if (!lb) return;

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => {
    lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
    updateLightbox();
  });
  document.getElementById('lightbox-next')?.addEventListener('click', () => {
    lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
    updateLightbox();
  });

  /* Click backdrop to close */
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });

  /* Keyboard navigation */
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowRight') { lightboxIdx = (lightboxIdx + 1) % lightboxItems.length; updateLightbox(); }
    if (e.key === 'ArrowLeft')  { lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length; updateLightbox(); }
  });

  /* Touch swipe */
  let touchStart = 0;
  lb.addEventListener('touchstart', e => { touchStart = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend',   e => {
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) { lightboxIdx = (lightboxIdx + 1) % lightboxItems.length; }
      else          { lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length; }
      updateLightbox();
    }
  });
}

/* Export for use in index.html preview gallery */
window.openLightbox = openLightbox;
window.galleryItems = galleryItems;
