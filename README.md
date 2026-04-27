# Adaeze Couture — Website

A complete, production-ready website for a Nigerian fashion designer. Built with HTML5, Tailwind CSS (CDN), and vanilla JavaScript. No build step required.

---

## Project Structure

```
client1_website/
├── index.html            Homepage
├── portfolio.html        Gallery with masonry layout and lightbox
├── about.html            Designer story, timeline, philosophy
├── services.html         Service packages, process, FAQ
├── contact.html          Contact form (Formspree), WhatsApp, map
├── blog.html             Journal listing with in-page modal reader
│
├── assets/
│   ├── css/
│   │   └── style.css     All custom styles (design tokens, components)
│   ├── js/
│   │   ├── main.js       Navigation, scroll animations, toast, carousel
│   │   ├── gallery.js    Portfolio filters, lightbox, lazy loading
│   │   ├── contact.js    Form validation and Formspree submission
│   │   └── blog.js       Blog data, render, and modal reader
│   └── images/
│       ├── favicon.svg
│       ├── placeholder.svg
│       ├── hero-main.jpg         ← Replace with your photo
│       ├── designer-main.jpg     ← Replace with your photo
│       ├── designer-accent.jpg   ← Replace with your photo
│       ├── collection1–6.jpg     ← Replace with your photos
│       ├── gallery/
│       │   └── g1–g12.jpg        ← Replace with your portfolio photos
│       ├── blog/
│       │   └── blog1–5.jpg       ← Replace with your blog cover images
│       └── insta/
│           └── i1–i6.jpg         ← Replace with your Instagram previews
│
└── README.md
```

---

## Customising Content

All client-facing content lives directly in the HTML files. No CMS — just open the file in any text editor.

### Changing the Designer's Name / Brand
Search-and-replace `Adaeze Couture` and `Adaeze Okoye` across all files.

### Changing Contact Details
In every HTML file, update:
- Phone: `+234 800 000 0000`
- Email: `hello@adaezecouture.com`
- Address: `14 Victoria Island Boulevard, Lagos`
- WhatsApp link: `https://wa.me/2348000000000` → replace `2348000000000` with the full international number (no `+`, no spaces)

### Updating the Instagram Handle
Replace `adaezecouture` (and the `@adaezecouture` display text) throughout the files.

### Adding / Changing Portfolio Photos
1. Add your `.jpg` or `.webp` images to `assets/images/gallery/`
2. Open `assets/js/gallery.js`
3. Edit the `galleryItems` array at the top — update `src`, `alt`, `title`, `desc`, and `category` for each piece
4. Available categories: `bridal`, `custom`, `ready-to-wear`, `traditional`

### Adding / Editing Blog Posts
Open `assets/js/blog.js` and edit the `blogPosts` array. Each post object has:
```js
{
  id:       1,               // unique number
  slug:     'url-friendly-title',
  category: 'Trends',
  date:     'November 12, 2024',
  readTime: '5 min read',
  title:    'Post Title Here',
  excerpt:  'Short summary for the card.',
  image:    'assets/images/blog/blog1.jpg',
  author:   'Adaeze Okoye',
  content:  `<p>Full HTML content...</p>`,
}
```

### Updating Services / Pricing
Open `services.html` and find each `<article class="service-card">` block. Edit the heading, price paragraph, and bullet list items directly.

### Changing Testimonials
Open `index.html` and find the section marked `TESTIMONIALS`. Each `.testimonial-card-wrap` contains a quote, name, and location — edit the text directly.

---

## Setting Up the Contact Form

The form uses [Formspree](https://formspree.io) — a free service that handles email delivery without a backend.

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form — you'll receive a form ID like `xpzvwkab`
3. Open `assets/js/contact.js` and replace `YOUR_FORM_ID`:
   ```js
   const res = await fetch('https://formspree.io/f/xpzvwkab', {
   ```
4. Also update the `action` attribute in `contact.html`:
   ```html
   <form action="https://formspree.io/f/xpzvwkab" ...>
   ```
5. Test by submitting the form — you should receive an email at your Formspree-registered address

**Free tier:** 50 submissions/month. Upgrade on Formspree for unlimited.

---

## Adding Google Analytics

In every HTML file, find the commented-out block near the `<head>` and uncomment it, replacing `G-XXXXXXXXXX` with your real GA4 Measurement ID:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Get your Measurement ID from [Google Analytics](https://analytics.google.com) → Admin → Data Streams.

---

## Image Guidelines

| Location | Recommended Size | Format |
|---|---|---|
| `hero-main.jpg` | 960 × 1280 px | WebP or JPEG |
| `designer-main.jpg` | 840 × 1120 px | WebP or JPEG |
| `designer-accent.jpg` | 480 × 480 px | WebP or JPEG |
| `collection1–6.jpg` | 800 × 1000 px | WebP or JPEG |
| `gallery/g1–g12.jpg` | 800 × 1000 px | WebP or JPEG |
| `blog/blog1–5.jpg` | 1200 × 750 px | WebP or JPEG |
| `insta/i1–i6.jpg` | 600 × 600 px | WebP or JPEG |

**Performance tip:** Convert all images to WebP using [Squoosh](https://squoosh.app) (free, browser-based). Target under 200 KB per image.

---

## Deployment

### Option 1 — Netlify (Recommended, Free)

1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag and drop the entire `client1_website` folder onto the Netlify dashboard
3. Your site is live instantly with a `.netlify.app` URL
4. To connect a custom domain: Site Settings → Domain Management → Add custom domain

**Continuous deployment (optional):**
- Push the project to a GitHub repository
- In Netlify: New Site → Import from Git → select your repo
- Every `git push` automatically redeploys

### Option 2 — Vercel (Free)

1. Install the Vercel CLI: `npm i -g vercel`
2. In the project folder, run: `vercel`
3. Follow the prompts — site goes live at a `.vercel.app` URL
4. Custom domain: Vercel dashboard → Domains

### Option 3 — Shared Hosting (cPanel / Cpanel)

1. Log into your hosting control panel
2. Open **File Manager** → navigate to `public_html`
3. Upload all files from `client1_website/` into `public_html/`
4. The site is live at your domain immediately

> **Important:** Upload the _contents_ of the folder (all `.html` files, `assets/`, etc.) — not the folder itself. `index.html` must be at the root of `public_html`.

### Option 4 — GitHub Pages (Free)

1. Push the project to a GitHub repository
2. Go to Settings → Pages → Source: `main` branch, root folder
3. GitHub publishes the site at `https://yourusername.github.io/repo-name`

---

## Going Live Checklist

- [ ] Replace all placeholder images with real photos
- [ ] Update name, phone, email, and address in all HTML files
- [ ] Set up Formspree and add your real form ID
- [ ] Add Google Analytics Measurement ID (optional)
- [ ] Submit your URL to [Google Search Console](https://search.google.com/search-console)
- [ ] Test on mobile (iPhone and Android)
- [ ] Test the contact form end-to-end
- [ ] Verify all social media links point to real profiles
- [ ] Replace the WhatsApp link with your real number

---

## Browser Support

Chrome, Firefox, Safari, Edge — all modern versions. Internet Explorer is not supported.

---

## Editing Help

If you need help editing the content after launch, a competent web developer can make any change in under an hour — all the code is clean, well-commented, and modular. You can also reach out to the developer who built this site.
