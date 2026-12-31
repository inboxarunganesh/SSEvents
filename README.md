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
│   └── main.js         # Navbar toggle, smooth scrolling, contact form validation
├── images/             # Image assets
├── vercel.json         # Vercel routing, security headers, and cache configuration
└── .gitignore
```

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
