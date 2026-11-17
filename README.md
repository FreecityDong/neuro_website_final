# NeuroX website

NeuroX product website built with React, Vite, Motion, and Phosphor icons.

## Run locally

Requires Node.js 20.19+ or 22.12+ (Vite 8 requirements).

```sh
npm ci
npm run dev
```

Development URL: http://127.0.0.1:5181/

This working copy currently uses a local `node_modules` symlink. It is excluded from Git; `npm ci` installs dependencies on a fresh checkout.

## Production build

```sh
npm run build
npm run preview
```

The build creates `dist/` with direct-entry pages for Product, Use Cases, How It Works, About, Experience, and Privacy. Configure the hosting service to serve these routes or fall back to `index.html`.

## GitHub Pages deployment

Live URL: https://freecitydong.github.io/neuro_website_final/

The `Build and deploy Pages` GitHub Actions workflow runs `npm ci`, builds, and verifies route/asset paths. Pull requests run checks only. Pushes to `main` and manual runs deploy the build to GitHub Pages through the `github-pages` environment.

`PAGES_BASE_PATH` sets Vite asset paths and the React Router basename. The workflow derives it from the repository name. Local development defaults to `/`.

To reproduce the Pages build locally:

```sh
PAGES_BASE_PATH=/neuro_website_final/ npm run build
PAGES_BASE_PATH=/neuro_website_final/ npm run check:build
PAGES_BASE_PATH=/neuro_website_final/ npm run preview
```

Open the preview at `/neuro_website_final/`. Static route entry files support direct navigation and refresh; `404.html` renders the application for unknown routes.

## Local resources

- Images: `public/images/`, all WebP. App screenshots and brand images were converted losslessly, including transparency.
- Fonts: `public/fonts/`, self-hosted WOFF2 files. Retain the included license files.
- Brain geometry: `public/models/brain-particles.bin`; attribution and license details in `public/models/CREDITS.txt`.
- JavaScript and CSS: bundled into `dist/assets/` by Vite. No CDN scripts, remote fonts, or remote image requests are required at runtime.
- Model preparation: `scripts/sample-brain.py`; model source files in `docs/brain-source/`.
- Build route generation: `scripts/static-pages.mjs`.

The app interface images are previews. Team portraits use the five supplied individual photos, optimized as WebP; the export report uses a temporary report screenshot. The enquiry form downloads a local draft and does not submit it to a server.

## GitHub repository

Use this directory (`neurox-muse-site`) as the repository root. Commit source files, `public/`, scripts, `package.json`, `package-lock.json`, and configuration files.

`.gitignore` excludes dependencies, production output, environment secrets, logs, caches, test output, and generated working images. Production images, local fonts, the brain model, and license files remain included.

## Verification

```sh
npm run build
```

All seven production routes were checked after WebP/WOFF2 conversion for image loading, runtime errors, and external network requests.
