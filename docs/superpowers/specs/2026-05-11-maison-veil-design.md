# MAISON VEIL — Landing Page Design Spec

## Overview
Single-page luxury fashion landing site for MAISON VEIL. Scroll-driven video frame animation as the centerpiece. Vanilla HTML/CSS/JS only — no frameworks. The aesthetic targets Celine/The Row campaign sites: cold, architectural, editorial restraint.

## Assets
- **Video**: video.mp4 (8.06s, 1920x1080, 24fps)
- **Frames**: 193 JPGs extracted at 1280w in `frames/` directory
- **Images**: fashion1.png, fashion2.png (product shots)

## Brand Identity
- **Name**: MAISON VEIL
- **Tagline**: "Silence is the new luxury."
- **Hero piece**: LE MANTEAU NOIR — Double-faced cashmere overcoat

## Design Tokens
```
--offwhite: #F5F2EE
--charcoal: #1A1A1A
--warmblack: #0D0D0D
--gold: #B8975A
--stone: #9E9689
--white: #FFFFFF
--ease-luxury: cubic-bezier(0.16, 1, 0.3, 1)
--ease-drift: cubic-bezier(0.25, 0.46, 0.45, 0.94)
```

## Typography
- **Display**: Cormorant Garamond 300/300i — editorial headlines
- **Body/UI**: DM Sans 300/400 — functional, small sizes
- **Labels**: DM Sans uppercase, 0.25–0.35em tracking, 10–11px, stone

## Page Sections (7 total)
1. **Hero** — Typography-only 100vh, warmblack bg, LE MANTEAU NOIR at 11vw
2. **Scroll Animation** — Sticky canvas in 500vh track, 193 frames scrubbed by scroll
3. **Product Reveal** — Asymmetric 58/42 split, offwhite bg, product details
4. **Brand Manifesto** — Centered quote with word-by-word clip-path reveal
5. **Atelier Strip** — 3 counting stats with giant background text
6. **CTA** — Appointment-only inquiry, warmblack bg
7. **Footer** — Minimal single row

## Key Technical Decisions
- requestAnimationFrame render loop (never render in scroll handler)
- Canvas sized to devicePixelRatio for retina
- Preloader: first 20 frames priority, rest in batches of 20
- Mobile < 768px: autoplay video, no scroll-scrubbing
- Custom cursor on desktop only
- IntersectionObserver for all section animations
- Passive scroll listeners throughout

## Output Files
- index.html
- style.css
- main.js
- README.md
