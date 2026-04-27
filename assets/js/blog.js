/* ============================================================
   blog.js — Blog data, rendering, and modal view
   ============================================================ */

const blogPosts = [
  {
    id: 1,
    slug:     'nigerian-fashion-trends-2024',
    category: 'Trends',
    date:     'November 12, 2024',
    readTime: '5 min read',
    title:    'Nigerian Fashion Trends Defining 2024',
    excerpt:  'From Afro-fusion silhouettes to bold Adire prints, here are the trends reshaping Nigerian fashion — and how to wear them with intention.',
    image:    'assets/images/blog/blog1.jpg',
    author:   'Adaeze Okoye',
    content:  `
      <p>Nigerian fashion in 2024 is experiencing a beautiful renaissance — one that marries deep cultural roots with a forward-looking, global perspective. Designers across Lagos, Abuja, and Port Harcourt are pushing boundaries in ways we haven't seen before.</p>
      <h2>Afro-Fusion Silhouettes</h2>
      <p>The biggest story of 2024 is undoubtedly the Afro-fusion silhouette: Western-cut garments constructed entirely from indigenous fabrics — Adire, Aso-oke, Kente, and Ankara. Think crisp blazers in blue-resist Adire, or structured trousers in gold-threaded Aso-oke.</p>
      <blockquote>Fashion is how we tell our story to the world. When we dress in our heritage, we bring our ancestors along.</blockquote>
      <h2>The Return of the Corset</h2>
      <p>The corseted waist is back, but the Nigerian interpretation is distinctly its own. We're seeing hand-beaded waist cinchers worn over flowing boubous and loose linen shirts — equal parts drama and ease.</p>
      <h2>Elevated Monochrome</h2>
      <p>Head-to-toe monochrome in deep earth tones — terracotta, burnt sienna, deep burgundy — is having a major moment. The key is layering textures within a single colour family: matte linen, glossy satin, nubby bouclé.</p>
      <h3>How to Wear It</h3>
      <ul>
        <li>Choose a hero fabric with texture and build around it.</li>
        <li>Keep accessories minimal — let the fabric speak.</li>
        <li>One metallic accent (gold jewellery, a satin belt) is all you need.</li>
      </ul>
      <p>These are exciting times to be dressing in Nigeria. The world is watching, and our designers are more than ready.</p>
    `,
  },
  {
    id: 2,
    slug:     'how-to-dress-for-nigerian-wedding',
    category: 'Style Guide',
    date:     'October 3, 2024',
    readTime: '7 min read',
    title:    'The Complete Guide to Dressing for a Nigerian Wedding',
    excerpt:  'Navigating dress codes from Introduction to White Wedding? We break it down — what to wear, what to avoid, and how to stand out beautifully.',
    image:    'assets/images/blog/blog2.jpg',
    author:   'Adaeze Okoye',
    content:  `
      <p>A Nigerian wedding is not one event — it's a series of events, each with its own unspoken dress code, cultural expectations, and level of occasion. Getting it right matters, not just for photographs, but for showing respect to the families involved.</p>
      <h2>The Introduction (Knocking Ceremony)</h2>
      <p>This is a family affair. Think conservative elegance: native attire, wraps and geles for women, agbadas for men. Avoid anything too bold or revealing — this day belongs to the families, not the guests.</p>
      <h2>The Traditional Wedding</h2>
      <p>This is where you can truly express yourself. Aso-ebi fabrics (if you're buying the family's designated fabric) should be tailored to a silhouette that flatters you — don't just let the tailor do whatever. If you're not in Aso-ebi, bold Ankara prints or rich Aso-oke outfits are entirely appropriate.</p>
      <blockquote>Your gele is your crown. Never skip it at a traditional ceremony — it signals that you came to honour the celebration.</blockquote>
      <h2>The White Wedding / Registry</h2>
      <p>Formality levels vary. Some white weddings are black-tie affairs in cathedral venues; others are garden parties. Always check the invitation for dress code cues.</p>
      <ul>
        <li>Guests: avoid white (obviously), blush, champagne, or anything that could photograph like the bride's dress.</li>
        <li>A cocktail dress, sleek jumpsuit, or formal two-piece all work beautifully.</li>
        <li>Opt for heels you can dance in — there will always be dancing.</li>
      </ul>
      <h2>The After-Party</h2>
      <p>Finally — your moment to be a little more relaxed. A stylish mini dress, chic co-ord, or statement jumpsuit hits just right.</p>
    `,
  },
  {
    id: 3,
    slug:     'custom-vs-ready-to-wear',
    category: 'Fashion Advice',
    date:     'September 18, 2024',
    readTime: '4 min read',
    title:    'Custom Design vs Ready-to-Wear: Which Is Right for You?',
    excerpt:  'Both have their place in a well-curated wardrobe. Here's how to decide when to invest in bespoke and when off-the-rack (beautifully) works perfectly.',
    image:    'assets/images/blog/blog3.jpg',
    author:   'Adaeze Okoye',
    content:  `
      <p>One of the most common questions I receive from clients is simple: "When should I go custom, and when is ready-to-wear enough?" The honest answer is that it depends — on the occasion, your budget, your timeline, and honestly, how the garment will make you feel.</p>
      <h2>The Case for Custom Design</h2>
      <p>Custom clothing is an investment in yourself. A well-made bespoke garment is cut specifically for your body — your posture, your proportions, your way of moving. Nothing off the rack can replicate that.</p>
      <p>Choose custom when:</p>
      <ul>
        <li>The occasion is significant: your wedding, a major milestone event, a professional photoshoot.</li>
        <li>You've consistently struggled to find off-the-rack pieces that fit your body well.</li>
        <li>You want something truly one-of-a-kind.</li>
      </ul>
      <h2>The Case for Ready-to-Wear</h2>
      <p>Not every occasion demands bespoke. A well-curated ready-to-wear wardrobe — with a few simple tailoring adjustments — can serve you beautifully for most of your daily life.</p>
      <blockquote>The secret isn't always in the origin of the garment — it's in how intentionally you wear it.</blockquote>
      <h2>The Hybrid Approach</h2>
      <p>My personal recommendation for most clients: invest in two or three landmark custom pieces per year. Let those be the anchors of your wardrobe. Fill in the rest with quality ready-to-wear pieces that you alter as needed. This gives you both individuality and practicality.</p>
    `,
  },
  {
    id: 4,
    slug:     'caring-for-your-ankara',
    category: 'Care & Maintenance',
    date:     'August 5, 2024',
    readTime: '3 min read',
    title:    'How to Care for Your Ankara and Aso-oke Fabrics',
    excerpt:  'Your traditional fabrics deserve proper care. A few simple habits will keep them vibrant, structured, and beautiful for years — even decades.',
    image:    'assets/images/blog/blog4.jpg',
    author:    'Adaeze Okoye',
    content:  `
      <p>Your Ankara blouse, your grandmother's Aso-oke, your beloved Adire co-ord — these are not just garments. They are heirlooms in progress, and they deserve care that matches their value.</p>
      <h2>Washing Ankara</h2>
      <p>Always wash Ankara inside out in cool water. Hot water causes the dyes to run and the wax coating that gives Ankara its characteristic crispness to wash out. Hand-washing is ideal; if you must machine-wash, use the delicate cycle with a mesh laundry bag.</p>
      <ul>
        <li>Use mild liquid detergent — never bleach or harsh powder.</li>
        <li>Do not wring or twist the fabric. Press water out gently.</li>
        <li>Line dry in shade, never direct sunlight.</li>
      </ul>
      <h2>Storing Aso-oke</h2>
      <p>Aso-oke is a prestige fabric — woven with metallic threads that can snag on rough surfaces. Fold (don't hang) and store in a clean cotton pillowcase or fabric bag. Plastic bags trap moisture and can cause mildew.</p>
      <blockquote>A well-stored Aso-oke outfit can outlast three generations. Treat it accordingly.</blockquote>
      <h2>Ironing Tips</h2>
      <p>Always iron Ankara on medium heat on the reverse side. Use a pressing cloth between the iron and fabric. Never iron Aso-oke directly — steam from a distance only, and only to remove major creases.</p>
    `,
  },
  {
    id: 5,
    slug:     'building-a-capsule-wardrobe',
    category: 'Style Guide',
    date:     'July 20, 2024',
    readTime: '6 min read',
    title:    'Building a Capsule Wardrobe as a Nigerian Woman',
    excerpt:  'A thoughtfully curated capsule wardrobe means always having something to wear — without a closet full of clothes you never reach for.',
    image:    'assets/images/blog/blog5.jpg',
    author:   'Adaeze Okoye',
    content:  `
      <p>The idea of a capsule wardrobe is deceptively simple: a small collection of versatile, high-quality pieces that work together effortlessly. For Nigerian women navigating both corporate boardrooms and traditional ceremonies, this requires some intentional curation.</p>
      <h2>Your Foundation Pieces</h2>
      <p>Start with neutral-toned basics that carry you through the work week: two tailored blazers (one black, one camel), three quality blouses in cream, white, and a muted print, two well-cut trousers, and one knee-length skirt. These should be investment-quality pieces, not fast fashion.</p>
      <h2>The Nigerian Additions</h2>
      <p>A true capsule wardrobe for a Nigerian woman must include:</p>
      <ul>
        <li>One beautifully tailored Ankara set that can be mixed and matched.</li>
        <li>A classic Iro and Buba set in a neutral Aso-oke that works for most family occasions.</li>
        <li>One formal evening gown or jumpsuit for events.</li>
        <li>One quality traditional attire that photographs well.</li>
      </ul>
      <blockquote>You don't need more clothes. You need the right clothes, in the right fabrics, cut to actually fit your body.</blockquote>
      <h2>The Golden Rule</h2>
      <p>Before adding any piece to your wardrobe, ask: does this work with at least three things I already own? If not, it doesn't earn its space. Quality over quantity, always.</p>
    `,
  },
];

/* ============================================================
   Render blog listing page
   ============================================================ */
function renderBlogListing() {
  const grid = document.getElementById('blog-grid');
  if (!grid) return;

  grid.innerHTML = blogPosts.map((post, i) => `
    <article class="blog-card fade-up delay-${(i % 3) * 100}" data-id="${post.id}">
      <div class="blog-card-img-wrap">
        <img
          src="assets/images/placeholder.svg"
          data-src="${post.image}"
          alt="${post.title}"
          class="lazy"
          loading="lazy"
          width="600" height="375"
        />
      </div>
      <div class="p-6">
        <div class="flex items-center gap-3 mb-3">
          <span class="blog-category">${post.category}</span>
          <span style="color:rgba(92,86,80,.4);font-size:.75rem;">·</span>
          <span style="font-size:.72rem;color:var(--warm-gray);">${post.readTime}</span>
        </div>
        <h3 class="mb-3">${post.title}</h3>
        <p style="font-size:.88rem;color:var(--warm-gray);line-height:1.7;margin-bottom:1.25rem;">${post.excerpt}</p>
        <div class="flex items-center justify-between">
          <span style="font-size:.72rem;color:var(--warm-gray);">${post.date}</span>
          <button
            class="read-post-btn btn-outline-dark"
            style="padding:.55rem 1.25rem;font-size:.65rem;"
            data-id="${post.id}"
            aria-label="Read ${post.title}"
          >Read More</button>
        </div>
      </div>
    </article>
  `).join('');

  /* Lazy load */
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

  /* Fade observer */
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); } });
  }, { threshold: 0.1 });

  grid.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));

  /* Open modal */
  grid.querySelectorAll('.read-post-btn').forEach(btn => {
    btn.addEventListener('click', () => openBlogModal(parseInt(btn.dataset.id)));
  });

  /* Card click */
  grid.querySelectorAll('.blog-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', e => {
      if (!e.target.closest('.read-post-btn')) return;
    });
  });
}

/* ============================================================
   Blog Modal
   ============================================================ */
function openBlogModal(id) {
  const post  = blogPosts.find(p => p.id === id);
  if (!post)  return;

  const modal = document.getElementById('blog-modal');
  const inner = document.getElementById('blog-modal-inner');

  if (!modal || !inner) return;

  inner.innerHTML = `
    <div style="max-width:720px;margin:0 auto;padding:2rem 1.5rem 4rem;">
      <button id="close-blog-modal" class="lightbox-close" style="position:static;width:36px;height:36px;margin-bottom:1.5rem;" aria-label="Close">
        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
      <span class="blog-category" style="display:block;margin-bottom:.75rem;">${post.category}</span>
      <h1 style="font-family:'Playfair Display',serif;font-size:clamp(1.8rem,4vw,2.6rem);color:var(--charcoal);line-height:1.15;margin-bottom:1rem;">${post.title}</h1>
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:2rem;padding-bottom:1.5rem;border-bottom:1px solid var(--border);">
        <div style="width:36px;height:36px;border-radius:50%;background:var(--gold);display:flex;align-items:center;justify-content:center;color:#fff;font-size:.8rem;font-weight:600;">A</div>
        <div>
          <p style="font-size:.8rem;font-weight:600;color:var(--charcoal);">${post.author}</p>
          <p style="font-size:.72rem;color:var(--warm-gray);">${post.date} · ${post.readTime}</p>
        </div>
      </div>
      <img src="${post.image}" alt="${post.title}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:2px;margin-bottom:2rem;" loading="lazy" onerror="this.style.display='none'"/>
      <div class="prose">${post.content}</div>
    </div>
  `;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';

  document.getElementById('close-blog-modal')?.addEventListener('click', closeBlogModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeBlogModal(); });
}

function closeBlogModal() {
  const modal = document.getElementById('blog-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeBlogModal();
});

document.addEventListener('DOMContentLoaded', renderBlogListing);
