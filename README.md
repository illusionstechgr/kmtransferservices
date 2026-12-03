# KM Transfer Services — Mykonos

A fast, single-page marketing site for **KM Transfer Services**, private chauffeur transfers in
Mykonos. The page is a React + Vite app that builds into one self-contained `index.html`, so it can
be opened by double-clicking, hosted on GitHub Pages, or dropped on any static host.

## Quick start

### Just view the site

Open `index.html` in the browser. It is the built site: all CSS and JavaScript are inlined and the
images are in `images/`, so it works offline straight from your file manager.

### Edit the site

```bash
npm install
npm run dev      # http://localhost:5173 with hot reload
```

The source lives in `app/`. Edit the components in `app/src/`, then rebuild:

```bash
npm run build
```

`npm run build` creates `dist/` and copies the finished site back to the repository root
(`index.html` + `images/` + manifest + robots + sitemap), so the file you double-click is always the
latest version.

## Set your live URL (important for SEO)

Canonical URLs, Open Graph tags, `robots.txt` and `sitemap.xml` are generated from one file:
**`app/site.config.json`**.

```json
{
  "url": "https://your-domain.com"
}
```

Replace the placeholder, then rebuild:

```bash
npm run set-url -- https://your-domain.com
npm run build
```

For a GitHub Pages project site the URL is usually:

```
https://YOUR-USERNAME.github.io/YOUR-REPO/
```

Do not add a trailing slash — the build adds it where needed.

## Deploy to GitHub Pages

1. Create a new repository on GitHub and push this project to the `main` branch.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`) builds the site and publishes `dist/` on
   every push to `main`.

If you prefer the simpler branch deployment, choose **Deploy from a branch → `main` / `root`**.
The repository root already contains the built site, so it will work without a build step.

## Project structure

```
.
├── index.html                 # built site (double-click this)
├── images/                    # optimised images used by the built site
├── manifest.webmanifest       # PWA / Add to Home Screen metadata
├── robots.txt                 # generated from site.config.json
├── sitemap.xml                # generated from site.config.json
├── .nojekyll                  # tells GitHub Pages not to run Jekyll
├── app/
│   ├── index.html             # HTML source (SEO tags + JSON-LD live here)
│   ├── site.config.json       # your live URL
│   ├── public/                # images, manifest, 404 page
│   │   ├── images/
│   │   └── 404.html
│   ├── src/
│   │   ├── components/site/   # page sections
│   │   ├── lib/translations.js# EN / IT / DE / EL copy
│   │   └── index.css          # Tailwind + theme
│   └── vite.config.js         # build, SEO file generation, single-file output
├── scripts/
│   ├── copy-preview.mjs       # copies dist/ to the repository root
│   └── set-url.mjs            # updates app/site.config.json
└── .github/workflows/deploy.yml
```

## Editing content

| What | Where |
| --- | --- |
| English / Italian / German / Greek copy | `app/src/lib/translations.js` |
| Phone, WhatsApp number, email | `app/src/lib/whatsapp.js`, `app/src/components/site/SiteFooter.jsx` |
| Page sections | `app/src/components/site/` |
| Colours, fonts | `app/tailwind.config.js`, `app/src/index.css` |
| Page title, meta description, structured data | `app/index.html` |
| Images | `app/public/images/` (then `npm run build`) |

## SEO included

- Descriptive title, meta description, canonical URL, robots directives
- Open Graph + Twitter Card tags with a 1200×630 social image
- `TaxiService`, `WebSite` and `FAQPage` JSON-LD structured data
- Local `robots.txt` and `sitemap.xml` generated from `site.config.json`
- Semantic headings, descriptive image alt text, explicit image dimensions
- Compressed local images, lazy loading below the fold, hero preload / `fetchpriority`
- Accessible colour contrast (Lighthouse accessibility: 100)
- Offline-friendly `<noscript>` content with the business phone number

## Checks

```bash
npm run build       # production build
npm run preview     # serve the production build locally
```

Lighthouse (on the built site served over HTTP) scores **100** for SEO, accessibility and best
practices.
