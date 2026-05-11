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
