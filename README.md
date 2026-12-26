# Amul Productions — Interactive Animated Dairy Portfolio

> **"Bringing happiness through every scoop and every drop."**

A visually rich, animated, responsive single-page interactive portfolio website inspired by Amul dairy products — featuring a 3D creamy hero backdrop, a working interactive ice cream scoop & flavor switcher, an animated milk carton pouring simulator, a filterable 3D-tilt dairy product gallery with detail modals, a storytelling journey, an interactive mood matcher, and a validated enquiry form.

*Creative concept disclaimer: This project is an independent interactive portfolio showcase inspired by Amul dairy products. It does not claim official brand affiliation, certifications, production statistics, or partnerships.*

---

## 1. Project Overview

**Amul Productions** includes:

- **Cinematic Hero Section** — Full-screen studio composition with a lightweight Three.js floating milk-pearl & cream-orb backdrop, mouse-reactive parallax orbs, staggered entrance animations, and dual CTAs.
- **Interactive Ice Cream Experience (`#ice-cream`)** — Switch smoothly between **Vanilla, Chocolate, Strawberry, Butterscotch, and Mango** via circular selectors or the touch-friendly **Swiper.js** quick deck. Click **TAKE A SCOOP** to animate a sculpted metal spoon scooping the active flavor with a live creamy splash particle burst, playful message, and session scoop counter.
- **Amul Milk Experience (`#milk`)** — Switch between **Amul Taaza, Amul Gold, Amul Slim 'n' Trim, and Amul Lactose Free**. Click **POUR MILK** to tilt the 3D carton and watch an animated milk stream fill the transparent glass with rising waves and splash droplets.
- **Dairy Products Collection (`#products`)** — Filterable showcase covering **Butter, Cheese, Paneer, Ghee, Curd, Cream, Milk Powder, Chocolates, and Buttermilk** with 3D mouse-tilt cards and a split-layout detail modal (including **Serving View / Pack View** toggles where real packshots are included).
- **Story Behind the Taste (`#about`)** — Parallax dairy pasture collage and scroll-revealed journey timeline.
- **Why Choose Amul (`#why`)** — Four animated highlight cards with crisp icons (no fabricated statistics).
- **What's Your Amul Mood? (`#mood`)** — Dynamic theme and product pairing switcher for **Sweet, Breakfast, Healthy, and Refreshing** moods.
- **Contact / Enquiry Form (`#contact`)** — Frontend-validated form with inline error states and a clear confirmation preview.
- **Footer** — Deep navy footer with animated underline links, official Amul reference link, and designer credit for **Manushri Kale** with her LinkedIn profile.

---

## 2. Technologies Used

| Technology | Purpose |
| --- | --- |
| **HTML5** | Semantic, accessible single-page structure |
| **CSS3** | Custom properties, responsive layout, 3D carton/glass styling, reduced-motion support |
| **JavaScript (ES6+)** | Interactive state, scoop & pour choreography, 3D tilt, filtering, validation |
| **Bootstrap 5.3** | Responsive grid, mobile navbar drawer, accessible product detail modal |
| **GSAP 3.12 + ScrollTrigger** | Smooth entrances, scoop/pour timelines, parallax, scroll-triggered reveals |
| **Three.js** | Lightweight interactive 3D floating milk pearls & cream droplets in the hero |
| **Swiper.js 11** | Touch-friendly flavor selector carousel |
| **Lucide Icons** | Crisp, modern UI icons |
| **Google Fonts** | `Fraunces` (display), `Plus Jakarta Sans` (body), `Caveat` (script accents) |

---

## 3. Folder Structure

```text
amul-productions/
├── index.html              # Single-page website markup
├── vercel.json             # Vercel static hosting & cache config
├── .gitignore              # Git ignore rules
├── README.md               # This guide
├── css/
│   └── styles.css          # Complete design system, responsive styles & animations
├── js/
│   ├── products.js         # Editable data registry (flavors, milk, products, moods)
│   ├── scene3d.js          # Three.js hero particle backdrop
│   └── main.js             # GSAP animations, scoop/pour logic, filters, modal & form
└── assets/
    └── images/
        ├── real/           # Real Amul packaging photos, Amul logo SVG & Anand plant
        └── *.jpg           # Dairy serving-view companion photography
```

---

## 4. How to Run Locally

Because this is a pure static site with **no build step required**, you have several easy options:

### Option A — VS Code Live Server (Recommended)
1. Open the `amul-productions/` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and select **Open with Live Server**.

### Option B — Python HTTP Server
```bash
cd amul-productions
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

### Option C — Node `serve`
```bash
cd amul-productions
npx serve .
```

---

## 5. How to Edit the Website

- **Flavors, Milk Varieties, Products & Moods:** Open `js/products.js`. You can update titles, descriptions, theme colors, scoop messages, pairing chips, and image paths in one central place.
- **Colors & Typography:** Open `css/styles.css` and adjust the `:root` variables at the top of the file (`--amul-red`, `--amul-navy`, `--amul-blue`, `--amul-cream`, `--font-display`, etc.).
- **Headings, Navigation & Footer:** Edit `index.html` directly.
- **Animations:** Tune durations, particle counts, or easing curves in `js/main.js` and `js/scene3d.js`.

### Connecting the Contact Form to a Real Email Service
The enquiry form is intentionally **frontend-only** (no fake backend submission). To receive real emails in your inbox:

- **Formspree (Easiest):** Create a free form at https://formspree.io and add `action="https://formspree.io/f/YOUR_FORM_ID" method="POST"` on `#enquiry-form`, then `fetch()` that URL inside `initContactForm()` in `js/main.js`.
- **Web3Forms / EmailJS:** Paste your public access key inside a `fetch()` handler after validation succeeds in `initContactForm()`.
- **Vercel Serverless Function:** Add an `api/contact.js` endpoint inside the repo to send mail via Resend, SendGrid, or Nodemailer.

---

## 6. How to Replace Product Images

All images live in `assets/images/` using clean relative paths (no hardcoded local paths or fragile external hotlinks):

| Slot | File Path |
| --- | --- |
| Hero & Strawberry Ice Cream | `assets/images/flavor-strawberry.jpg` |
| Vanilla Ice Cream | `assets/images/flavor-vanilla.jpg` |
| Chocolate Ice Cream | `assets/images/flavor-chocolate.jpg` |
| Butterscotch Ice Cream | `assets/images/flavor-butterscotch.jpg` |
| Mango Ice Cream | `assets/images/flavor-mango.jpg` |
| Hero Floating Milk Pitcher | `assets/images/milk-pitcher.jpg` |
| Butter | `assets/images/prod-butter-alt.jpg` |
| Cheese | `assets/images/prod-cheese.jpg` |
| Paneer (+ optional pack view) | `assets/images/prod-paneer.jpg`, `assets/images/pack-paneer.jpg` |
| Ghee (+ optional pack view) | `assets/images/prod-ghee-alt.jpg`, `assets/images/pack-ghee.jpg` |
| Curd | `assets/images/prod-curd.jpg` |
| Cream | `assets/images/prod-cream.jpg` |
| Milk Powder | `assets/images/prod-milkpowder.jpg` |
| Chocolates | `assets/images/prod-chocolates.jpg` |
| Buttermilk (+ optional pack view) | `assets/images/prod-buttermilk.jpg`, `assets/images/pack-buttermilk.jpg` |
| Story Pasture Banner | `assets/images/about-dairy-alt.jpg` |
| Story Red Milk Splash Inset | `assets/images/milk-splash-red.jpg` |

To swap any image:
1. Drop your new high-resolution `.jpg`, `.png`, or `.webp` image into `assets/images/` (aim for ~800–1200px wide and under 250KB for fast loading).
2. Either keep the exact same filename, **or** update its path in `js/products.js` / `index.html`.
3. Refresh your browser to preview immediately.

---

## 7. How to Deploy Using GitHub & Vercel

1. **Initialize Git & Push to GitHub:**
   ```bash
   cd amul-productions
   git init
   git add .
   git commit -m "Initial commit: Amul Productions interactive website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/amul-productions.git
   git push -u origin main
   ```
2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub.
   - Click **Add New → Project** and import your `amul-productions` repository.
   - Keep **Framework Preset** set to **Other** (no build command or output directory needed — `index.html` is at the root).
   - Click **Deploy**.
   - Your site will be live on a global HTTPS URL within seconds, and every future push to `main` will auto-redeploy!

---

## Credits

**Designed by Manushri Kale**  
LinkedIn: [https://www.linkedin.com/in/manushri-kale-653404357/](https://www.linkedin.com/in/manushri-kale-653404357/)
