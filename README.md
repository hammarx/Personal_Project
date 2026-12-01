# Swiss Editorial Portfolio & Studio (Vue 3 + Vite)

A modern, high-contrast creative studio & developer portfolio inspired by the Swiss digital editorial aesthetic of [sbwebdesign.ch/contact](https://sbwebdesign.ch/contact).

Built with **Vue 3 (Composition API)**, **Vite**, **Bricolage Grotesque**, **JetBrains Mono**, **HTML5 Canvas**, **GSAP ScrollTrigger**, and **Lenis**.

---

## ✨ Features & Architecture

1. **Conversational "Mad-Libs" Contact Form:**
   - Replaces boxed generic inputs with a flowing editorial paragraph (`clamp(1.45rem, 3.1vw, 2.75rem)`).
   - **CSS Grid Mirror Input Pattern:** Uses `.slot` with `.slot__mirror` and `.slot__input` so inputs dynamically resize to the exact width of typed text with zero layout shifts.
   - **Pill Selectors:** Instant reactive selection for project scope and budget with electric blue accent states.
   - **Real-Time Validation:** Emerald green indicator for valid email (`#14b87a`), neon coral shake animation for missing required fields (`#ff5b2e`).
   - **Bilingual Switcher:** Instant one-click toggle between English and German (DE/EN) honoring the Swiss roots.
   - **Celebratory Confetti & Summary Modal:** Fires confetti on submission and generates a project summary card with a "Copy to Clipboard" utility.

2. **Visual Contrast & Swiss Design System:**
   - **Warm paper canvas:** Tactile linen background (`#f3f0e7`) with a matching minimal footer.
   - **Palette:** Electric cobalt blue (`#3a1fff`), carbon ink (`#121212`), warm gray dividers, and neon accents.
   - **Typography Hierarchy:** Editorial grotesque (`Bricolage Grotesque`) paired with technical monospace metadata (`JetBrains Mono`).

3. **Page Elements:**
   - **Fast Typographic Preloader:** Snappy monospace loader (`01%` to `100%`) before fading smoothly into the main canvas.

4. **Complete Portfolio Structure:**
   - **Dual Floating Pill Header:** Brand badge, availability status indicator, and smooth-scrolling navigation.
   - **Selected Work / Case Studies:** Categorized showcase cards with tags, statistics, and demo links.
   - **Ethos & Capabilities:** Architectural philosophy and technical capability breakdowns.

---

## 🎬 Motion System (basic portfolio)

The site is now a straightforward portfolio: header, hero, about, selected work, and contact. Motion is limited to smooth scrolling and quiet reveals.

1. **Inertial scrolling** — `src/motion.js` runs Lenis on its own rAF loop and keeps `ScrollTrigger.update()` in sync. Nav, buttons, and anchor links all share one easing.
2. **Reveal primitives** — the global `v-reveal` directive (`src/directives/reveal.js`) uses `IntersectionObserver` for simple entrances. Shared easing lives in `--ease-out` / `--ease-in-out`.
3. **Accessibility** — `prefers-reduced-motion: reduce` disables Lenis and reveal transforms, falling back to static content.

No video, slider, canvas reel, or decorative hero graphics remain.

---

## 🚀 Quick Start

Open your terminal in this directory:

```bash
cd "C:\Users\BeAGGtiv_II\Desktop\portfolio project"
```

### Start Local Development Server
```bash
npm run dev
```
> The development server will launch at `http://localhost:3000` with hot-module replacement (HMR).

### Production Build
```bash
npm run build
```
> Compiles and minifies assets into the `dist/` folder, ready for deployment to Vercel, Netlify, or Cloudflare Pages.

### Preview Production Build
```bash
npm run preview
```

---

## 📁 Project Structure

```text
portfolio project/
├── index.html                   # Fonts (Bricolage Grotesque + JetBrains Mono) & HTML mount
├── package.json                 # Vue 3, Vite, Lucide, Canvas Confetti
├── vite.config.js               # Vite configuration (port 3000)
├── src/
│   ├── main.js                  # App bootstrap + global v-reveal directive
│   ├── motion.js                # Lenis + GSAP ScrollTrigger integration
│   ├── App.vue                  # Root layout
│   ├── style.css                # Swiss design tokens, motion tokens, reveal primitives
│   ├── directives/
│   │   └── reveal.js            # IntersectionObserver-based v-reveal directive
│   ├── data/
│   │   └── projects.js          # Single source of truth for portfolio projects
│   └── components/
│       ├── Preloader.vue        # Fast 0%-100% monospace typographic preloader
│       ├── Navbar.vue           # Dual floating pill header with availability badge
│       ├── HeroSection.vue      # Left-aligned hero: headline, intro, two links
│       ├── ProjectsShowcase.vue # Filterable case studies & selected works
│       ├── AboutSection.vue     # Ethos, philosophies, and core capabilities
│       └── ConversationalForm.vue # Signature Mad-Libs contact form with EN/DE switcher
└── dist/                        # Production build output
```

---

## 🎨 Customization

- **Change Email / Socials:** Edit the links in `src/components/ConversationalForm.vue` and the header in `src/components/Navbar.vue`.
- **Add / Edit Projects:** Modify the `projects` array in `src/components/ProjectsShowcase.vue`.
- **Adjust Color Tokens:** Modify the CSS variables (`--brand`, `--paper`, `--ink`, `--hot`) at the top of `src/style.css`.
