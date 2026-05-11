# MAISON VEIL Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a scroll-driven luxury fashion landing page for MAISON VEIL with a frame-by-frame video animation as the centerpiece.

**Architecture:** Single-page vanilla HTML/CSS/JS site. A sticky `<canvas>` renders pre-extracted video frames scrubbed by scroll position via `requestAnimationFrame`. All section animations use `IntersectionObserver`. A preloader gates scroll until all 193 frames are loaded. Mobile falls back to autoplay `<video>`.

**Tech Stack:** Vanilla HTML5, CSS3 (custom properties, `position: sticky`, `clip-path`), JavaScript (Canvas API, IntersectionObserver, requestAnimationFrame). Google Fonts: Cormorant Garamond 300/300i, DM Sans 300/400. No frameworks or libraries.

**Assets:**
- `frames/frame_0001.jpg` through `frames/frame_0193.jpg` (193 frames, 1280×720)
- `fashion2.png` — editorial product shot for Section 3
- `video.mp4` — mobile autoplay fallback

---

## File Structure

| File | Responsibility |
|------|---------------|
| `index.html` | Semantic markup for all 7 sections + preloader + nav |
| `style.css` | All styles via CSS custom properties. Sections, typography, animations, responsive, custom cursor |
| `main.js` | Preloader, scroll engine (canvas frame rendering), section animations (IntersectionObserver), custom cursor, counter animations |
| `README.md` | Setup instructions, ffmpeg command, customization guide |

---

## Task 1: HTML Foundation — Preloader + Nav + Section Scaffolding

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create index.html with full semantic structure**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MAISON VEIL — Silence is the new luxury</title>
  <meta name="description" content="MAISON VEIL. Double-faced cashmere overcoat. 200 pieces per collection. Paris.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;1,300&family=DM+Sans:wght@300;400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- PRELOADER -->
  <div id="preloader" aria-live="polite">
    <div class="preloader__wordmark" aria-label="MAISON VEIL">
      <span>M</span><span>A</span><span>I</span><span>S</span><span>O</span><span>N</span><span>&nbsp;</span><span>&nbsp;</span><span>V</span><span>E</span><span>I</span><span>L</span>
    </div>
    <div class="preloader__track">
      <div class="preloader__bar"></div>
    </div>
    <div class="preloader__pct">00%</div>
  </div>

  <!-- FLOATING NAV -->
  <nav id="nav" aria-label="Main navigation">
    <div class="nav__left">
      <a href="#collection" class="nav__link">Collection</a>
      <a href="#atelier" class="nav__link">Atelier</a>
    </div>
    <a href="#" class="nav__logo">MAISON VEIL</a>
    <div class="nav__right">
      <a href="#journal" class="nav__link">Journal</a>
      <a href="#contact" class="nav__link">Contact</a>
    </div>
  </nav>

  <!-- SECTION 1: HERO -->
  <section id="hero" class="section section--hero">
    <div class="hero__text">
      <h1 class="hero__line1">LE MANTEAU</h1>
      <h1 class="hero__line2">NOIR</h1>
      <p class="hero__sub">SS 2026 — PARIS</p>
    </div>
    <div class="hero__scroll-label">SCROLL TO DISCOVER</div>
    <div class="hero__gold-line" aria-hidden="true"></div>
    <div class="hero__scroll-indicator" aria-hidden="true"></div>
    <!-- Film grain SVG filter -->
    <svg class="hero__grain" aria-hidden="true">
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)"/>
    </svg>
  </section>

  <!-- SECTION 2: SCROLL ANIMATION -->
  <section id="scroll-stage" class="section section--scroll">
    <div class="scroll__sticky">
      <canvas id="scroll-canvas" aria-label="LE MANTEAU NOIR crafting process"></canvas>
      <div class="scroll__vignette" aria-hidden="true"></div>
      <div class="scroll__overlay scroll__overlay--studio" data-start="0" data-end="0.20">THE STUDIO</div>
      <div class="scroll__overlay scroll__overlay--crafted" data-start="0.35" data-end="0.55">CRAFTED IN PARIS</div>
      <div class="scroll__overlay scroll__overlay--belongs" data-start="0.70" data-end="0.85">WHERE IT BELONGS</div>
      <div class="scroll__overlay scroll__overlay--title" data-start="0.90" data-end="1.0">LE MANTEAU NOIR</div>
      <div class="scroll__progress" aria-hidden="true"></div>
    </div>
  </section>

  <!-- SECTION 3: PRODUCT REVEAL -->
  <section id="collection" class="section section--product">
    <div class="product__image">
      <img src="fashion2.png" alt="LE MANTEAU NOIR — Double-faced cashmere overcoat" loading="lazy">
    </div>
    <div class="product__info">
      <p class="product__eyebrow">N° 001 — SS 2026</p>
      <h2 class="product__name">LE MANTEAU NOIR</h2>
      <p class="product__sub">Double-faced cashmere overcoat</p>
      <div class="product__divider" aria-hidden="true"></div>
      <p class="product__desc">Cut from double-faced cashmere sourced exclusively from the Aragon region of Spain. Each coat requires 14 hours of hand-finishing in our Paris atelier. Structured shoulders. Hand-stitched buttonholes. A coat that outlasts trends because it was never part of one.</p>
      <p class="product__price">€ 4,200</p>
      <a href="#contact" class="product__cta">REQUEST TO PURCHASE</a>
    </div>
  </section>

  <!-- SECTION 4: MANIFESTO -->
  <section class="section section--manifesto">
    <div class="manifesto__inner">
      <blockquote class="manifesto__quote">
        <span class="manifesto__word">We</span>
        <span class="manifesto__word">do</span>
        <span class="manifesto__word">not</span>
        <span class="manifesto__word">follow</span>
        <span class="manifesto__word">seasons.</span>
        <br>
        <span class="manifesto__word">We</span>
        <span class="manifesto__word">follow</span>
        <span class="manifesto__word">conviction.</span>
      </blockquote>
      <div class="manifesto__line" aria-hidden="true"></div>
      <p class="manifesto__credit">MAISON VEIL — EST. PARIS 2019</p>
      <p class="manifesto__credit">200 PIECES PER COLLECTION. NO REPRINTS.</p>
    </div>
  </section>

  <!-- SECTION 5: ATELIER STRIP -->
  <section id="atelier" class="section section--atelier">
    <div class="atelier__bg-text" aria-hidden="true">ATELIER</div>
    <div class="atelier__stats">
      <div class="atelier__block">
        <span class="atelier__number" data-target="14">0</span>
        <span class="atelier__label">Hours of hand-finishing per coat</span>
      </div>
      <div class="atelier__divider" aria-hidden="true"></div>
      <div class="atelier__block">
        <span class="atelier__number" data-target="200">0</span>
        <span class="atelier__label">Pieces per collection, worldwide</span>
      </div>
      <div class="atelier__divider" aria-hidden="true"></div>
      <div class="atelier__block">
        <span class="atelier__number" data-target="2019">0</span>
        <span class="atelier__label">Founded in the 14th arrondissement</span>
      </div>
    </div>
  </section>

  <!-- SECTION 6: CTA -->
  <section id="contact" class="section section--cta">
    <div class="cta__inner">
      <p class="cta__eyebrow">PRIVATE APPOINTMENTS AVAILABLE</p>
      <h2 class="cta__headline">Worn by few.</h2>
      <h2 class="cta__headline cta__headline--gold">Forgotten by none.</h2>
      <p class="cta__body">MAISON VEIL accepts inquiries by appointment only. Each client is received personally in our Paris atelier.</p>
      <a href="mailto:maison-veil@paris.fr" class="cta__button">INQUIRE NOW</a>
      <p class="cta__email">maison-veil@paris.fr</p>
    </div>
  </section>

  <!-- SECTION 7: FOOTER -->
  <footer class="section section--footer">
    <div class="footer__inner">
      <a href="#" class="footer__logo">MAISON VEIL</a>
      <p class="footer__copy">© 2026 MAISON VEIL. PARIS.</p>
      <div class="footer__social">
        <a href="#" aria-label="Instagram" class="footer__icon">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
            <rect x="2" y="2" width="20" height="20" rx="5"/>
            <circle cx="12" cy="12" r="5"/>
            <circle cx="17.5" cy="6.5" r="1.5"/>
          </svg>
        </a>
        <a href="#" aria-label="Pinterest" class="footer__icon">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.97 9.12-.08-.74-.16-1.88.03-2.69.17-.73 1.09-4.63 1.09-4.63s-.28-.56-.28-1.38c0-1.29.75-2.26 1.68-2.26.79 0 1.18.6 1.18 1.31 0 .8-.51 1.99-.77 3.1-.22.92.46 1.67 1.37 1.67 1.64 0 2.9-1.73 2.9-4.23 0-2.21-1.59-3.76-3.86-3.76-2.63 0-4.17 1.97-4.17 4.01 0 .79.31 1.64.69 2.1.08.09.09.17.07.27l-.26 1.04c-.04.17-.14.2-.32.12-1.2-.56-1.95-2.31-1.95-3.72 0-3.03 2.2-5.81 6.35-5.81 3.33 0 5.92 2.38 5.92 5.55 0 3.31-2.09 5.98-4.99 5.98-.97 0-1.89-.51-2.2-1.11l-.6 2.28c-.22.84-.81 1.89-1.2 2.53.9.28 1.86.43 2.85.43 5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
          </svg>
        </a>
        <a href="#" aria-label="TikTok" class="footer__icon">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>
          </svg>
        </a>
      </div>
    </div>
  </footer>

  <div id="cursor" aria-hidden="true">
    <span class="cursor__text"></span>
  </div>

  <script src="main.js"></script>
</body>
</html>
```

- [ ] **Step 2: Open in browser and verify structure renders**

Open `index.html` in browser. Should see raw unstyled HTML content for all sections. Confirm no console errors, fonts loading from Google.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add semantic HTML structure for all 7 sections + preloader + nav"
```

---

## Task 2: CSS Foundation — Custom Properties, Reset, Typography

**Files:**
- Create: `style.css`

- [ ] **Step 1: Create style.css with custom properties, reset, and base typography**

```css
/* ========================================
   MAISON VEIL — style.css
   ======================================== */

/* --- Custom Properties --- */
:root {
  --offwhite: #F5F2EE;
  --charcoal: #1A1A1A;
  --warmblack: #0D0D0D;
  --gold: #B8975A;
  --stone: #9E9689;
  --white: #FFFFFF;
  --ease-luxury: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-drift: cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* --- Reset --- */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  overflow: hidden;
  scroll-behavior: auto;
}

html.loaded {
  overflow: auto;
}

body {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  background: var(--warmblack);
  color: var(--offwhite);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  color: inherit;
  text-decoration: none;
}

img {
  display: block;
  max-width: 100%;
  height: auto;
}

/* --- Label utility --- */
.label {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--stone);
}
```

- [ ] **Step 2: Verify in browser**

Page should show warmblack background, offwhite text, DM Sans font on all body text, Cormorant Garamond not yet applied to headlines.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add CSS custom properties, reset, and base typography"
```

---

## Task 3: CSS — Preloader Styles

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add preloader styles to style.css**

Append to `style.css`:

```css
/* ========================================
   PRELOADER
   ======================================== */

#preloader {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--warmblack);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: opacity 0.8s var(--ease-drift);
}

#preloader.done {
  opacity: 0;
  pointer-events: none;
}

.preloader__wordmark {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 18px;
  letter-spacing: 0.4em;
  color: var(--offwhite);
  display: flex;
}

.preloader__wordmark span {
  opacity: 0;
  animation: letterIn 0.4s var(--ease-luxury) forwards;
}

@keyframes letterIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.preloader__track {
  width: 120px;
  height: 1px;
  background: rgba(184, 151, 90, 0.15);
  margin-top: 32px;
  overflow: hidden;
}

.preloader__bar {
  width: 0%;
  height: 100%;
  background: var(--gold);
  transition: width 0.3s var(--ease-drift);
}

.preloader__pct {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  color: var(--stone);
  letter-spacing: 0.2em;
  margin-top: 16px;
}
```

- [ ] **Step 2: Verify preloader appears full-screen on page load**

Should see "MAISON VEIL" wordmark centered with gold progress bar below and "00%" text. Letters should stagger in.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add preloader styles with letter stagger animation"
```

---

## Task 4: CSS — Floating Nav

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add nav styles to style.css**

Append to `style.css`:

```css
/* ========================================
   FLOATING NAV
   ======================================== */

#nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 48px;
  transition: border-color 0.6s var(--ease-drift);
  border-bottom: 1px solid transparent;
}

#nav.scrolled {
  border-bottom-color: rgba(184, 151, 90, 0.08);
}

#nav.scrolled .nav__link {
  opacity: 0.4;
}

.nav__left,
.nav__right {
  display: flex;
  gap: 32px;
  flex: 1;
}

.nav__right {
  justify-content: flex-end;
}

.nav__logo {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 13px;
  letter-spacing: 0.4em;
  color: var(--offwhite);
  text-transform: uppercase;
  flex-shrink: 0;
  padding: 0 48px;
}

.nav__link {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--stone);
  transition: opacity 0.6s var(--ease-drift);
}

.nav__link:hover {
  color: var(--offwhite);
}
```

- [ ] **Step 2: Verify nav renders over hero content**

Nav should be transparent, centered logo, links left and right, stone colored.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add floating nav styles with scroll state"
```

---

## Task 5: CSS — Hero Section

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add hero section styles to style.css**

Append to `style.css`:

```css
/* ========================================
   SECTION 1: HERO
   ======================================== */

.section--hero {
  position: relative;
  height: 100vh;
  background: var(--warmblack);
  overflow: hidden;
}

.hero__text {
  position: absolute;
  bottom: 10vh;
  left: 8vw;
  opacity: 0;
}

.hero__text.animate .hero__line1,
.hero__text.animate .hero__line2,
.hero__text.animate .hero__sub {
  opacity: 1;
  transform: translateY(0);
}

.hero__line1 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 11vw;
  color: var(--offwhite);
  letter-spacing: 0.05em;
  line-height: 0.95;
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 1s var(--ease-luxury), transform 1s var(--ease-luxury);
}

.hero__line2 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-style: italic;
  font-size: 11vw;
  color: var(--gold);
  letter-spacing: 0.08em;
  line-height: 0.95;
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 1s var(--ease-luxury) 0.2s, transform 1s var(--ease-luxury) 0.2s;
}

.hero__sub {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: var(--stone);
  margin-top: 24px;
  opacity: 0;
  transform: translateY(60px);
  transition: opacity 1s var(--ease-luxury) 0.4s, transform 1s var(--ease-luxury) 0.4s;
}

.hero__scroll-label {
  position: absolute;
  top: 50%;
  right: 32px;
  transform: rotate(-90deg) translateX(50%);
  transform-origin: right center;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 9px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--stone);
}

.hero__gold-line {
  position: absolute;
  bottom: 60px;
  left: 60px;
  width: 80px;
  height: 1px;
  background: var(--gold);
}

.hero__scroll-indicator {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  width: 1px;
  height: 40px;
  background: var(--stone);
  opacity: 0.4;
  animation: scrollPulse 2s var(--ease-drift) infinite;
}

@keyframes scrollPulse {
  0%, 100% { transform: translateX(-50%) scaleY(1); opacity: 0.4; }
  50% { transform: translateX(-50%) scaleY(0.5); opacity: 0.15; }
}

/* Film grain overlay */
.hero__grain {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.03;
  pointer-events: none;
}
```

- [ ] **Step 2: Verify hero layout**

Should show LE MANTEAU / NOIR typography at bottom-left, "SCROLL TO DISCOVER" rotated at right, gold line and scroll indicator at bottom. Text won't animate until JS triggers the `.animate` class.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add hero section styles with entrance animation classes"
```

---

## Task 6: CSS — Scroll Animation Stage

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add scroll stage styles to style.css**

Append to `style.css`:

```css
/* ========================================
   SECTION 2: SCROLL ANIMATION
   ======================================== */

.section--scroll {
  height: 500vh;
  position: relative;
}

.scroll__sticky {
  position: sticky;
  top: 0;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  will-change: transform;
}

#scroll-canvas {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scroll__vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 50%, rgba(13,13,13,0.6) 100%);
  pointer-events: none;
}

.scroll__overlay {
  position: absolute;
  opacity: 0;
  transition: opacity 0.3s var(--ease-drift);
  pointer-events: none;
}

.scroll__overlay--studio {
  top: 12vh;
  left: 8vw;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--stone);
}

.scroll__overlay--crafted {
  bottom: 10vh;
  left: 50%;
  transform: translateX(-50%);
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-style: italic;
  font-size: 2.5vw;
  color: var(--offwhite);
}

.scroll__overlay--belongs {
  top: 50%;
  right: 8vw;
  transform: translateY(-50%);
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--stone);
}

.scroll__overlay--title {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 6vw;
  color: var(--offwhite);
  letter-spacing: 0.1em;
  text-align: center;
}

.scroll__progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 1px;
  width: 0%;
  background: var(--gold);
  opacity: 0.6;
  transition: width 0.1s linear;
}
```

- [ ] **Step 2: Verify sticky canvas area renders**

Canvas area should be sticky and occupy full viewport. Overlays invisible until JS controls opacity.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add scroll animation stage styles with overlays and vignette"
```

---

## Task 7: CSS — Product Reveal Section

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add product reveal styles to style.css**

Append to `style.css`:

```css
/* ========================================
   SECTION 3: PRODUCT REVEAL
   ======================================== */

.section--product {
  background: var(--offwhite);
  display: grid;
  grid-template-columns: 58fr 42fr;
  min-height: 100vh;
}

.product__image {
  position: relative;
  overflow: hidden;
}

.product__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product__info {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 8vh 7vw 8vh 5vw;
  opacity: 0;
  transform: translateX(40px);
  transition: opacity 1s var(--ease-luxury), transform 1s var(--ease-luxury);
}

.product__info.reveal {
  opacity: 1;
  transform: translateX(0);
}

.product__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--stone);
}

.product__name {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 3.5vw;
  color: var(--charcoal);
  letter-spacing: 0.06em;
  margin-top: 16px;
  line-height: 1.1;
}

.product__sub {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  color: var(--stone);
  margin-top: 8px;
}

.product__divider {
  width: 40px;
  height: 1px;
  background: var(--gold);
  margin: 40px 0;
}

.product__desc {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 14px;
  color: var(--charcoal);
  line-height: 1.9;
  max-width: 420px;
}

.product__price {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 1.8vw;
  color: var(--charcoal);
  margin-top: 40px;
}

.product__cta {
  display: inline-block;
  margin-top: 32px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.3em;
  color: var(--charcoal);
  border: 1px solid var(--charcoal);
  padding: 16px 32px;
  transition: background 0.6s var(--ease-luxury), color 0.6s var(--ease-luxury);
  align-self: flex-start;
}

.product__cta:hover {
  background: var(--charcoal);
  color: var(--offwhite);
}
```

- [ ] **Step 2: Verify product section layout**

Should see asymmetric 58/42 grid with editorial photo left, product info right on offwhite background.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add product reveal section with asymmetric grid layout"
```

---

## Task 8: CSS — Manifesto, Atelier, CTA, Footer

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add manifesto section styles**

Append to `style.css`:

```css
/* ========================================
   SECTION 4: MANIFESTO
   ======================================== */

.section--manifesto {
  background: var(--charcoal);
  padding: 15vh 0;
  display: flex;
  justify-content: center;
}

.manifesto__inner {
  max-width: 700px;
  text-align: center;
  padding: 0 32px;
}

.manifesto__quote {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-style: italic;
  font-size: 3.5vw;
  color: var(--offwhite);
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.manifesto__word {
  display: inline-block;
  clip-path: inset(0 100% 0 0);
  transition: clip-path 0.6s var(--ease-luxury);
}

.manifesto__word.reveal {
  clip-path: inset(0 0% 0 0);
}

.manifesto__line {
  width: 60px;
  height: 1px;
  background: var(--gold);
  margin: 48px auto;
}

.manifesto__credit {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 12px;
  color: var(--stone);
  letter-spacing: 0.2em;
  text-transform: uppercase;
  line-height: 2;
}

/* ========================================
   SECTION 5: ATELIER STRIP
   ======================================== */

.section--atelier {
  background: var(--offwhite);
  position: relative;
  height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.atelier__bg-text {
  position: absolute;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 20vw;
  color: var(--stone);
  opacity: 0.08;
  white-space: nowrap;
  user-select: none;
  pointer-events: none;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.atelier__stats {
  display: flex;
  align-items: center;
  gap: 6vw;
  position: relative;
  z-index: 1;
}

.atelier__block {
  text-align: center;
}

.atelier__number {
  display: block;
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: 6vw;
  color: var(--gold);
  line-height: 1;
}

.atelier__label {
  display: block;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--stone);
  margin-top: 16px;
  max-width: 200px;
}

.atelier__divider {
  width: 1px;
  height: 40px;
  background: var(--charcoal);
  opacity: 0.15;
}

/* ========================================
   SECTION 6: CTA
   ======================================== */

.section--cta {
  background: var(--warmblack);
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  background-image: radial-gradient(ellipse at center, rgba(184,151,90,0.06) 0%, transparent 70%);
}

.cta__inner {
  max-width: 500px;
  padding: 0 32px;
}

.cta__eyebrow {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: var(--stone);
  margin-bottom: 32px;
}

.cta__headline {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-style: italic;
  font-size: 7vw;
  color: var(--offwhite);
  line-height: 1.15;
}

.cta__headline--gold {
  color: var(--gold);
}

.cta__body {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 13px;
  color: var(--stone);
  line-height: 1.8;
  margin-top: 32px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.cta__button {
  display: inline-block;
  margin-top: 40px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: var(--gold);
  border: 1px solid var(--gold);
  padding: 18px 48px;
  transition: background 0.7s var(--ease-luxury), color 0.7s var(--ease-luxury);
}

.cta__button:hover {
  background: var(--gold);
  color: var(--warmblack);
}

.cta__email {
  font-family: 'DM Sans', sans-serif;
  font-weight: 300;
  font-size: 11px;
  color: var(--stone);
  letter-spacing: 0.2em;
  margin-top: 24px;
}

/* ========================================
   SECTION 7: FOOTER
   ======================================== */

.section--footer {
  background: #0a0a0a;
  border-top: 1px solid rgba(184, 151, 90, 0.04);
  padding: 48px 0;
}

.footer__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 48px;
}

.footer__logo {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--stone);
}

.footer__copy {
  font-family: 'DM Sans', sans-serif;
  font-weight: 400;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: var(--stone);
}

.footer__social {
  display: flex;
  gap: 20px;
}

.footer__icon {
  color: var(--stone);
  transition: color 0.4s var(--ease-drift);
}

.footer__icon:hover {
  color: var(--offwhite);
}
```

- [ ] **Step 2: Verify all sections render correctly**

Scroll through page. Manifesto should show charcoal bg with quote. Atelier should show offwhite bg with giant "ATELIER" behind stats. CTA should be warmblack with subtle gold glow. Footer should be minimal single row.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add manifesto, atelier, CTA, and footer section styles"
```

---

## Task 9: CSS — Custom Cursor + Mobile Responsive

**Files:**
- Modify: `style.css`

- [ ] **Step 1: Add custom cursor and responsive styles**

Append to `style.css`:

```css
/* ========================================
   CUSTOM CURSOR (desktop only)
   ======================================== */

@media (pointer: fine) {
  body.cursor-active {
    cursor: none;
  }

  body.cursor-active a,
  body.cursor-active button {
    cursor: none;
  }

  #cursor {
    position: fixed;
    top: 0;
    left: 0;
    width: 8px;
    height: 8px;
    background: var(--offwhite);
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    transform: translate(-50%, -50%);
    transition: width 0.3s var(--ease-luxury),
                height 0.3s var(--ease-luxury),
                background 0.3s var(--ease-luxury),
                border-color 0.3s var(--ease-luxury);
    will-change: transform;
  }

  #cursor.hovering {
    width: 32px;
    height: 32px;
    background: transparent;
    border: 1px solid var(--gold);
  }

  #cursor.scrolling {
    width: 48px;
    height: 48px;
    background: transparent;
    border: 1px solid var(--stone);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cursor__text {
    font-family: 'DM Sans', sans-serif;
    font-size: 8px;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    color: var(--stone);
    opacity: 0;
    transition: opacity 0.3s var(--ease-drift);
    white-space: nowrap;
  }

  #cursor.scrolling .cursor__text {
    opacity: 1;
  }
}

@media (pointer: coarse) {
  #cursor {
    display: none;
  }
}

/* ========================================
   MOBILE RESPONSIVE (< 768px)
   ======================================== */

@media (max-width: 767px) {
  /* Nav */
  .nav__left,
  .nav__right {
    display: none;
  }

  #nav {
    padding: 20px 24px;
  }

  /* Hero */
  .hero__line1,
  .hero__line2 {
    font-size: 16vw;
  }

  .hero__text {
    left: 6vw;
    bottom: 12vh;
  }

  .hero__scroll-label {
    display: none;
  }

  .hero__gold-line {
    left: 24px;
    bottom: 40px;
    width: 50px;
  }

  /* Scroll section — video fallback */
  .section--scroll {
    height: auto;
  }

  .scroll__sticky {
    position: relative;
    height: auto;
  }

  #scroll-canvas {
    display: none;
  }

  .scroll__vignette,
  .scroll__overlay,
  .scroll__progress {
    display: none;
  }

  .section--scroll video {
    display: block;
    width: 100%;
    height: auto;
  }

  /* Product */
  .section--product {
    grid-template-columns: 1fr;
  }

  .product__image {
    aspect-ratio: 3/4;
  }

  .product__info {
    padding: 8vh 6vw;
  }

  .product__name {
    font-size: 8vw;
  }

  .product__price {
    font-size: 5vw;
  }

  /* Manifesto */
  .manifesto__quote {
    font-size: 7vw;
  }

  /* Atelier */
  .section--atelier {
    height: auto;
    padding: 10vh 0;
  }

  .atelier__stats {
    flex-direction: column;
    gap: 6vh;
  }

  .atelier__divider {
    width: 40px;
    height: 1px;
  }

  .atelier__number {
    font-size: 12vw;
  }

  .atelier__bg-text {
    font-size: 30vw;
  }

  /* CTA */
  .cta__headline {
    font-size: 12vw;
  }

  /* Footer */
  .footer__inner {
    flex-direction: column;
    gap: 20px;
    text-align: center;
    padding: 0 24px;
  }
}
```

- [ ] **Step 2: Verify responsive layout at 375px and 768px widths**

At 375px: nav should show only logo, hero text should be larger vw, product should stack, atelier stats vertical.

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add custom cursor styles and mobile responsive breakpoints"
```

---

## Task 10: JavaScript — Preloader + Frame Loading

**Files:**
- Create: `main.js`

- [ ] **Step 1: Create main.js with preloader and frame loading system**

```javascript
/* ========================================
   MAISON VEIL — main.js
   Preloader, scroll engine, animations
   ======================================== */

(function () {
  'use strict';

  // --- Constants ---
  const TOTAL_FRAMES = 193;
  const FRAME_PATH = 'frames/frame_';
  const PRIORITY_COUNT = 20;
  const BATCH_SIZE = 20;

  // --- State ---
  const frames = new Array(TOTAL_FRAMES);
  let loadedCount = 0;
  let currentFrame = -1;
  let scrollUnlocked = false;

  // --- DOM refs ---
  const preloader = document.getElementById('preloader');
  const preloaderBar = preloader.querySelector('.preloader__bar');
  const preloaderPct = preloader.querySelector('.preloader__pct');
  const preloaderLetters = preloader.querySelectorAll('.preloader__wordmark span');

  // Stagger preloader letter animations
  preloaderLetters.forEach(function (span, i) {
    span.style.animationDelay = (i * 0.08) + 's';
  });

  // --- Frame path helper ---
  function frameSrc(index) {
    var num = String(index + 1).padStart(4, '0');
    return FRAME_PATH + num + '.jpg';
  }

  // --- Load a single frame, returns Promise ---
  function loadFrame(index) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        frames[index] = img;
        loadedCount++;
        updatePreloader();
        resolve();
      };
      img.onerror = function () {
        loadedCount++;
        updatePreloader();
        resolve();
      };
      img.src = frameSrc(index);
    });
  }

  // --- Update preloader UI ---
  function updatePreloader() {
    var pct = Math.floor((loadedCount / TOTAL_FRAMES) * 100);
    preloaderBar.style.width = pct + '%';
    preloaderPct.textContent = String(pct).padStart(2, '0') + '%';

    if (loadedCount >= TOTAL_FRAMES) {
      finishPreloader();
    }
  }

  // --- Complete preloader and unlock scroll ---
  function finishPreloader() {
    if (scrollUnlocked) return;
    scrollUnlocked = true;

    setTimeout(function () {
      preloader.classList.add('done');
      document.documentElement.classList.add('loaded');

      // Trigger hero entrance
      setTimeout(function () {
        var heroText = document.querySelector('.hero__text');
        if (heroText) heroText.classList.add('animate');
      }, 300);

      // Remove preloader from DOM after transition
      setTimeout(function () {
        preloader.remove();
      }, 1000);
    }, 400);
  }

  // --- Load frames: priority first, then batched ---
  async function loadAllFrames() {
    // Priority: first 20 frames
    var priorityPromises = [];
    for (var i = 0; i < Math.min(PRIORITY_COUNT, TOTAL_FRAMES); i++) {
      priorityPromises.push(loadFrame(i));
    }
    await Promise.all(priorityPromises);

    // Remaining frames in batches
    var remaining = [];
    for (var j = PRIORITY_COUNT; j < TOTAL_FRAMES; j++) {
      remaining.push(j);
    }

    for (var b = 0; b < remaining.length; b += BATCH_SIZE) {
      var batch = remaining.slice(b, b + BATCH_SIZE);
      var batchPromises = batch.map(function (idx) {
        return loadFrame(idx);
      });
      await Promise.all(batchPromises);
    }
  }

  // Start loading
  loadAllFrames();
```

- [ ] **Step 2: Open in browser, verify preloader shows percentage counting up and gold bar filling**

Should see letters stagger in, percentage go from 00% to 100%, gold bar fill left to right. Page stays locked (no scroll) until complete. After 100%, preloader fades out and hero text animates in.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: add preloader with prioritized frame loading system"
```

---

## Task 11: JavaScript — Scroll Engine (Canvas Frame Rendering)

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add canvas scroll engine after the preloader code**

Append to `main.js` (inside the IIFE, after `loadAllFrames()` call):

```javascript
  // --- Canvas setup ---
  var canvas = document.getElementById('scroll-canvas');
  var ctx = canvas.getContext('2d');
  var scrollSection = document.getElementById('scroll-stage');
  var progressBar = document.querySelector('.scroll__progress');
  var overlays = document.querySelectorAll('.scroll__overlay');

  function resizeCanvas() {
    var dpr = window.devicePixelRatio || 1;
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
    ctx.scale(dpr, dpr);
    drawFrame(currentFrame);
  }

  // --- Draw frame cover-fit ---
  function drawFrame(index) {
    if (index < 0 || index >= TOTAL_FRAMES || !frames[index]) return;

    var img = frames[index];
    var cw = canvas.offsetWidth;
    var ch = canvas.offsetHeight;
    var iw = img.naturalWidth;
    var ih = img.naturalHeight;

    // Cover fit calculation
    var scale = Math.max(cw / iw, ch / ih);
    var dw = iw * scale;
    var dh = ih * scale;
    var dx = (cw - dw) / 2;
    var dy = (ch - dh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
  }

  // --- Overlay opacity based on scroll progress ---
  function updateOverlays(progress) {
    overlays.forEach(function (el) {
      var start = parseFloat(el.dataset.start);
      var end = parseFloat(el.dataset.end);
      var fadeIn = 0.08;
      var fadeOut = 0.08;
      var opacity = 0;

      if (progress >= start && progress <= end) {
        // Fade in
        if (progress < start + fadeIn) {
          opacity = (progress - start) / fadeIn;
        }
        // Hold
        else if (progress <= end - fadeOut) {
          opacity = 1;
        }
        // Fade out
        else {
          opacity = (end - progress) / fadeOut;
        }
      }

      el.style.opacity = Math.max(0, Math.min(1, opacity));
    });
  }

  // --- Scroll handler via rAF ---
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(renderScroll);
      ticking = true;
    }
  }

  function renderScroll() {
    ticking = false;

    if (!scrollSection) return;

    var rect = scrollSection.getBoundingClientRect();
    var sectionTop = -rect.top;
    var sectionHeight = scrollSection.offsetHeight - window.innerHeight;

    if (sectionHeight <= 0) return;

    var progress = Math.max(0, Math.min(1, sectionTop / sectionHeight));
    var frameIndex = Math.floor(progress * (TOTAL_FRAMES - 1));
    frameIndex = Math.max(0, Math.min(TOTAL_FRAMES - 1, frameIndex));

    // Only redraw if frame changed
    if (frameIndex !== currentFrame) {
      currentFrame = frameIndex;
      drawFrame(frameIndex);
    }

    // Update overlays
    updateOverlays(progress);

    // Update progress bar
    if (progressBar) {
      progressBar.style.width = (progress * 100) + '%';
    }
  }

  // --- Nav scroll state ---
  var nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  // --- Resize handler (debounced) ---
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 200);
  });

  // --- Init scroll listeners ---
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scroll', updateNav, { passive: true });

  // Initial sizing
  resizeCanvas();

  // Draw first frame when available
  var firstFrameCheck = setInterval(function () {
    if (frames[0]) {
      drawFrame(0);
      currentFrame = 0;
      clearInterval(firstFrameCheck);
    }
  }, 50);
```

- [ ] **Step 2: Verify scroll scrubbing works**

Scroll through the page. Canvas should display video frames scrubbing forward/backward. Overlay text should fade in/out at specified scroll ranges. Gold progress bar at bottom should fill left to right.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: add canvas scroll engine with cover-fit rendering and overlay system"
```

---

## Task 12: JavaScript — Section Animations (IntersectionObserver)

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add IntersectionObserver animations and counter**

Append to `main.js` (still inside the IIFE):

```javascript
  // --- IntersectionObserver for section reveals ---

  // Product info slide-in
  var productInfo = document.querySelector('.product__info');
  if (productInfo) {
    var productObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          productInfo.classList.add('reveal');
          productObs.disconnect();
        }
      });
    }, { threshold: 0.2 });
    productObs.observe(productInfo);
  }

  // Manifesto word-by-word reveal
  var manifestoWords = document.querySelectorAll('.manifesto__word');
  if (manifestoWords.length) {
    var manifestoSection = document.querySelector('.section--manifesto');
    var manifestoObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          manifestoWords.forEach(function (word, i) {
            setTimeout(function () {
              word.classList.add('reveal');
            }, i * 120);
          });
          manifestoObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    manifestoObs.observe(manifestoSection);
  }

  // Atelier number count-up
  var atelierNumbers = document.querySelectorAll('.atelier__number');
  if (atelierNumbers.length) {
    var atelierSection = document.querySelector('.section--atelier');
    var atelierObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          atelierNumbers.forEach(function (el) {
            animateCounter(el);
          });
          atelierObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    atelierObs.observe(atelierSection);
  }

  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    var duration = 2000;
    var start = performance.now();

    function step(now) {
      var elapsed = now - start;
      var progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }
```

- [ ] **Step 2: Verify section animations fire on scroll**

Product info should slide in from right when section enters viewport. Manifesto words should clip-reveal one by one. Atelier numbers should count from 0 to target values.

- [ ] **Step 3: Commit**

```bash
git add main.js
git commit -m "feat: add IntersectionObserver animations for product, manifesto, and atelier"
```

---

## Task 13: JavaScript — Custom Cursor + Mobile Fallback

**Files:**
- Modify: `main.js`

- [ ] **Step 1: Add custom cursor and mobile video fallback**

Append to `main.js` (still inside the IIFE):

```javascript
  // --- Custom cursor (desktop only) ---
  var cursor = document.getElementById('cursor');
  var cursorText = cursor ? cursor.querySelector('.cursor__text') : null;

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    document.body.classList.add('cursor-active');

    var mouseX = 0, mouseY = 0;
    var cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function updateCursor() {
      // Smooth follow with lag
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;
      cursor.style.transform = 'translate(' + cursorX + 'px, ' + cursorY + 'px) translate(-50%, -50%)';
      requestAnimationFrame(updateCursor);
    }
    requestAnimationFrame(updateCursor);

    // Interactive element hover
    var interactives = document.querySelectorAll('a, button');
    interactives.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursor.classList.add('hovering');
        cursor.classList.remove('scrolling');
      });
      el.addEventListener('mouseleave', function () {
        cursor.classList.remove('hovering');
      });
    });

    // Canvas section hover — show SCROLL text
    var stickyArea = document.querySelector('.scroll__sticky');
    if (stickyArea) {
      stickyArea.addEventListener('mouseenter', function () {
        cursor.classList.add('scrolling');
        cursor.classList.remove('hovering');
        if (cursorText) cursorText.textContent = 'SCROLL';
      });
      stickyArea.addEventListener('mouseleave', function () {
        cursor.classList.remove('scrolling');
        if (cursorText) cursorText.textContent = '';
      });
    }
  } else if (cursor) {
    cursor.style.display = 'none';
  }

  // --- Mobile fallback: autoplay video instead of canvas ---
  if (window.innerWidth < 768) {
    var scrollSticky = document.querySelector('.scroll__sticky');
    if (scrollSticky && canvas) {
      canvas.style.display = 'none';

      var video = document.createElement('video');
      video.src = 'video.mp4';
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', '');
      video.style.width = '100%';
      video.style.height = 'auto';
      scrollSticky.prepend(video);
    }
  }

  // Close IIFE
})();
```

- [ ] **Step 2: Verify custom cursor on desktop**

Mouse should show small offwhite circle following with slight lag. Hovering links: circle expands to 32px gold outline. Hovering canvas section: 48px circle with "SCROLL" text.

- [ ] **Step 3: Test at 375px width — video should autoplay, no canvas**

- [ ] **Step 4: Commit**

```bash
git add main.js
git commit -m "feat: add custom cursor and mobile video fallback"
```

---

## Task 14: README

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create README.md**

```markdown
# MAISON VEIL — Landing Page

Scroll-driven luxury fashion landing page. Vanilla HTML/CSS/JS. No frameworks.

## Setup

### Extract video frames

```bash
ffmpeg -i video.mp4 -vf "fps=24,scale=1280:-1" -q:v 3 frames/frame_%04d.jpg
```

Total frames at 24fps for ~8s video: **193**

If your video exceeds 10 seconds, trim first:

```bash
ffmpeg -t 9 -i video.mp4 -vf "fps=24,scale=1280:-1" -q:v 3 frames/frame_%04d.jpg
```

### Run locally

Open `index.html` in a browser, or use a local server:

```bash
npx serve .
```

A local server is recommended to avoid CORS issues with frame loading.

## Swap the video

1. Replace `video.mp4` with your new video
2. Delete all files in `frames/`
3. Run the ffmpeg command above
4. Count the frames: `ls frames/ | wc -l`
5. Update `TOTAL_FRAMES` in `main.js` (line 10) to match

## Customize brand

### Colors
Edit CSS custom properties in `style.css` `:root` block:
- `--offwhite`, `--charcoal`, `--warmblack`, `--gold`, `--stone`, `--white`

### Typography
Fonts loaded from Google Fonts in `index.html` `<head>`. Replace the `<link>` tag to change fonts. Update font-family references in `style.css`.

### Copy
All text content is in `index.html`. Edit directly.

## Mobile

On screens < 768px, scroll-scrubbing is disabled. `video.mp4` autoplays on loop instead. All multi-column layouts stack vertically.
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add README with setup, customization, and video swap instructions"
```

---

## Task 15: Final QA Pass

- [ ] **Step 1: Open page and verify every section visually**

Walk through the page section by section:
- Preloader: letters stagger, bar fills, percentage counts, fades out
- Hero: typography slides up staggered, grain overlay visible, gold line, scroll indicator
- Scroll: canvas scrubs frames smoothly, overlays fade at correct ranges, progress bar
- Product: asymmetric layout, image left, info slides in from right
- Manifesto: words clip-reveal, gold line, credits
- Atelier: numbers count up, giant background text, dividers
- CTA: gold glow, headlines, button hover works
- Footer: single row, icons hover state
- Nav: fades links on scroll, gold border appears

- [ ] **Step 2: Check for scroll jank — open DevTools Performance tab**

Record a scroll through the animation section. Verify:
- No long frames (> 16ms)
- Canvas only redraws when frameIndex changes
- No layout thrashing

- [ ] **Step 3: Resize to 375px — verify mobile fallback**

Canvas hidden, video autoplaying, stacked layouts, no horizontal overflow.

- [ ] **Step 4: Fix any issues found**

- [ ] **Step 5: Final commit if changes were made**

```bash
git add -A
git commit -m "fix: final QA adjustments"
```
