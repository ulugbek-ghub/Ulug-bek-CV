# Ulug'bek Safarboyev — Portfolio

Personal portfolio and CV of **Ulug'bek Safarboyev**, a full stack developer from Urgench, Uzbekistan.

**Live site:** [ulugbek-cv.vercel.app](https://ulugbek-cv.vercel.app)

## Features

- Dark and light themes with system-preference support and persisted choice
- Responsive layout for desktop, tablet, and mobile
- Animated page transitions, scroll reveals, and accessible typewriter headings
- Lightweight CSS metallic hero heading with a pointer-reactive sheen and a subtle ambient drift
- Glass portrait card with a lift, image zoom, rim highlight, one-pass light sweep, and soft glow on hover
- Accessible mobile navigation with focus trapping, Escape-to-close, body scroll locking, and browser-history handling
- Project showcase with repository and live-demo links
- Skills grid with accessible progress-bar semantics
- Per-route titles, descriptions, canonical URLs, Open Graph, and Twitter metadata
- Static `robots.txt`, sitemap, web manifest, favicon, and branded 404 page
- Reduced-motion support across page transitions, scroll reveals, the typewriter, the metallic heading, and portrait hover feedback
- Touch-friendly hover guards so pointer-only effects stay off on touch devices
- Security and long-term cache headers configured for Vercel

## Tech stack

- **React 19**
- **Vite 8**
- **Tailwind CSS v4**
- **React Router v7**
- **Framer Motion 15**
- **ESLint 10**
- **Node's built-in test runner**

## Getting started

Requires Node.js 20.19+ or 22.12+ (developed on Node 24).

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |
| `npm test` | Run unit checks with Node's test runner |
| `npm run check` | Run lint and unit tests |

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/projects` | Selected projects |
| `/about` | About and skills |
| `/contact` | Contact details |
| `*` | In-app 404 page |

## Project structure

```text
public/                 Static assets, icons, manifest, SEO files, static 404
src/
  assets/               Portrait and project screenshots
  components/           Navbar, BrushedMetalText, Typewriter, ScrollReveal, SkillCard, transitions
  data/site.js          Contact details and skills content
  hooks/                Shared React hooks
  lib/                  Navigation, SEO metadata, theme helpers
  pages/                Home, About, Projects, Contact, Error
  App.jsx               Route definitions and metadata updates
  index.css             Tailwind import, design tokens, base styles, components
  main.jsx              Application entry point
tests/                  Node test suite
vercel.json             SPA rewrites, security headers, cache headers
```

## Editing content

- **Contact details, social URLs, and skills:** edit `src/data/site.js`.
- **Projects:** edit the `projects` array in `src/pages/Projects/index.jsx`.
- **Page titles and descriptions:** edit `src/lib/seo.js` (and the default tags in `index.html`).
- **Colors, typography, and motion tokens:** edit `src/index.css`.
- **Hero heading or portrait hover behavior:** edit `src/components/BrushedMetalText.jsx` and the portrait section in `src/pages/Home/index.jsx` / `src/index.css`.

## Deployment

The project is configured for Vercel. `vercel.json` rewrites only the known client-side routes (`/about`, `/projects`, `/contact`) to `index.html`; unknown paths return the branded `public/404.html` with a real 404 status. Hashed files under `/assets/` receive immutable long-term caching. Security headers include CSP, `nosniff`, frame denial, referrer policy, and a restrictive permissions policy.

The Google Fonts stylesheet is loaded from `fonts.googleapis.com`; the CSP allows that origin and `fonts.gstatic.com` for font files.

## Notes

- The site has no backend, environment variables, analytics, or external data APIs.
- Contact is handled through `mailto:`, `tel:`, GitHub, and Instagram links.
