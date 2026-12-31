# Sri Sumangali Events

Static website for Sri Sumangali Events (Thiruvannamalai), refactored for maintainability, accessibility, performance, and Vercel deployment while preserving the original visual design.

## Project Structure

```text
.
├── index.html          # Main semantic HTML5 entry point
├── css/
│   ├── reset.css       # Eric Meyer CSS reset v2.0
│   └── styles.css      # Site styles, design tokens, and responsive rules
├── js/
│   ├── audio.js        # Singleton background music controller (no UI)
│   └── main.js         # Navbar toggle, smooth scrolling, contact form validation
├── images/             # Image assets and background audio (carnatic-music.mp3)
├── vercel.json         # Vercel routing, security headers, and cache configuration
└── .gitignore
```

## Background Music & Autoplay Behavior

- Uses the existing `/images/carnatic-music.mp3` audio track without displaying any music button or controls.
- Managed as a single shared `HTMLAudioElement` (`window.__ssEventsBgAudio`) with `loop = true` and `preload = "auto"` to prevent duplicate instances or overlapping playback.
- Attempts autoplay on page load. Because modern browsers (Chrome, Safari, Firefox, Edge) restrict unmuted autoplay before user interaction, any blocked playback promise is handled silently without console errors and automatically retries on the first valid user activation gesture (`pointerdown`, `click`, `keydown`, or `touchstart`).

## Local Preview

This is a static site with no build step required. Run any static HTTP server from the repository root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploying to GitHub and Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Refactor site for production and Vercel deployment"
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import `inboxarunganesh/SSEvents`.
2. Leave **Framework Preset** as `Other`, **Build Command** empty, and **Output Directory** as `.` (or blank).
3. Click **Deploy**. Vercel automatically applies `vercel.json` for headers, asset caching, and route rewrites.
