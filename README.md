# 🦷 KRISHNA DENTAL HOSPITAL — Premium Website

A production-ready, fully responsive dental hospital website built with pure HTML, CSS, and Vanilla JavaScript. No frameworks, no dependencies — just clean, deploy-ready code.

---

## 📁 File Structure

```
dental-website/
├── index.html      ← Main website file
├── style.css       ← All styles (design system, responsive)
├── script.js       ← All interactions & WhatsApp integration
├── images/         ← (Create this folder and add your images here)
└── README.md       ← This guide
```

---

## 🚀 How to Deploy

### Option 1 — Simple Hosting (Recommended for beginners)
1. Upload all files to any web host (Hostinger, Bluehost, GoDaddy, etc.)
2. Make sure `index.html`, `style.css`, and `script.js` are in the **root** folder
3. Done! Your website is live.

### Option 2 — Free Hosting (No cost)
- **Netlify**: Drag and drop the entire folder at [netlify.com/drop](https://netlify.com/drop)
- **Vercel**: Push to GitHub, connect at [vercel.com](https://vercel.com)
- **GitHub Pages**: Push to a GitHub repo → Settings → Pages → Enable

### Option 3 — cPanel / FTP
1. Open File Manager in cPanel
2. Navigate to `public_html`
3. Upload all files
4. Visit your domain — done!

---

## ✏️ Customization Guide

### Step 1 — Update Clinic Details

Open `script.js` and change the top configuration:

```js
const WHATSAPP_NUMBER = "919828257321"; // ← Your WhatsApp number (country code + number, no + or spaces)
const CLINIC_NAME     = "KRISHNA DENTAL HOSPITAL"; // ← Your clinic name
```

### Step 2 — Update Contact Info in HTML

Search for `EDIT:` comments in `index.html` — they mark every spot you need to update:

| What to change | Where in index.html |
|---|---|
| Clinic phone (call button) | Navbar `<a href="tel:...">` |
| WhatsApp links | Hero, Contact, Footer, Floating button |
| Clinic address | Appointment section, Contact section, Footer |
| Clinic email | Contact section, Footer |
| Doctor names / bios | Doctors section |
| Clinic hours | Multiple sections |

### Step 3 — Replace Placeholder Images

Create an `images/` folder and add your photos. Then replace placeholder `<div>` elements with `<img>` tags:

**Hero image:**
```html
<!-- Find the hero-img-placeholder div and replace with: -->
<img src="images/hero-doctor.jpg" alt="Doctor at KRISHNA DENTAL HOSPITAL" />
```

**Clinic / About image:**
```html
<!-- Find the about-img-wrapper div and replace with: -->
<img src="images/clinic.jpg" alt="KRISHNA DENTAL HOSPITAL Clinic" />
```

**Doctor photos:**
```html
<!-- Find each doctor-img div and replace inner content with: -->
<img src="images/dr-priya.jpg" alt="Dr. Priya Sharma" />
```

**Gallery images:**
```html
<!-- Find each gallery-placeholder div and replace with: -->
<img src="images/gallery-reception.jpg" alt="Reception Area" />
```

**Recommended image sizes:**
- Hero doctor: `600×700px`
- About/clinic: `540×600px`
- Doctor photos: `400×450px`
- Gallery (large): `800×500px`
- Gallery (small): `400×320px`

### Step 4 — Add Google Maps

In the Contact section, find the `<!-- MAP PLACEHOLDER -->` comment and replace the map placeholder `<div>` with your actual Google Maps embed:

1. Go to [maps.google.com](https://maps.google.com)
2. Search your clinic address
3. Click **Share** → **Embed a map** → **Copy HTML**
4. Paste the `<iframe>` code inside `.map-wrapper` in place of `.map-placeholder`

---

## 🎨 Changing Colors

All colors are CSS variables in `style.css` — change them in ONE place and they update everywhere:

```css
:root {
  --primary:      #1a6b6b;   /* Main teal-green color */
  --accent:       #2ab5b5;   /* Lighter teal accent */
  --primary-dark: #134f4f;   /* Hover states */
  /* ... */
}
```

**Example — Blue theme:**
```css
--primary:      #1a4f8b;
--accent:       #2a80d6;
--primary-dark: #133a6b;
--accent-light: #dceeff;
--primary-light:#e8f2ff;
```

---

## 📞 WhatsApp Integration

When a patient submits the appointment form, the website automatically:
1. Validates all fields
2. Builds a formatted WhatsApp message with all patient details
3. Redirects to `wa.me/YOUR_NUMBER?text=...` with the pre-filled message

The message includes:
- Patient name, phone, email
- Appointment date (human-readable) and time
- Treatment type
- Additional notes

**To change the WhatsApp number**, update `script.js`:
```js
const WHATSAPP_NUMBER = "919999999999"; // Country code + number, no spaces
```

---

## 🔧 Sections Overview

| Section | ID | Notes |
|---|---|---|
| Sticky Navbar | — | Fixed, blurs on scroll |
| Hero | `#home` | With floating stat cards |
| Trust Strip | — | Auto-visible below hero |
| About | `#about` | Two-column layout |
| Services | `#services` | 8-card grid |
| Why Choose Us | `#why-us` | Dark background section |
| Doctors | `#doctors` | 4-column cards |
| Gallery | `#gallery` | Bento-style grid |
| Testimonials | `#testimonials` | Auto-sliding carousel |
| Appointment | `#appointment` | Form with WhatsApp submit |
| FAQ | `#faq` | Accordion |
| Contact | `#contact` | Map + contact cards |
| Footer | — | 4-column |

---

## 📱 Responsive Breakpoints

| Device | Breakpoint |
|---|---|
| Large screens | `> 1024px` |
| Tablets | `≤ 1024px` |
| Small tablets | `≤ 900px` |
| Mobile | `≤ 768px` |
| Small phones | `≤ 480px` |

---

## 🔍 SEO Checklist

Before going live, update in `index.html`:

```html
  <title>KRISHNA DENTAL HOSPITAL | Premium Dental Care</title>
<meta name="description" content="YOUR CLINIC DESCRIPTION HERE" />
```

Also consider:
- Adding a `favicon.ico` to the root folder
- Adding `<meta property="og:...">` tags for social sharing
- Submitting sitemap to Google Search Console

---

## 📋 Pre-Launch Checklist

- [ ] WhatsApp number updated in `script.js`
- [ ] Clinic name, address, phone, email updated in `index.html`
- [ ] All placeholder images replaced with real photos
- [ ] Google Maps embed added
- [ ] Meta title and description updated
- [ ] Tested on mobile phone (real device, not just browser resize)
- [ ] All links and buttons working
- [ ] Form submission tested (opens WhatsApp with correct details)

---

## 💬 Support

For customization help or issues, refer to the inline `// EDIT:` and `<!-- EDIT: -->` comments throughout the code — they mark every location that typically needs to be updated for a new client.

---

*Built with ♥ BY RAHUL MISHRA 8287034496 — Pure HTML, CSS & Vanilla JS. No frameworks, no dependencies.*
