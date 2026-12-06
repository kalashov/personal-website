# Personal Website — Ramazan Perdebay

Personal website built for TSIS #01, Software Engineering course, KBTU.
Three languages (Kazakh, Russian, English), responsive layout, static hosting on InfinityFree.

- Live site: https://ramazantrue.infinityfree.io
- Documents for the assignment: `docs/` (T1 requirements … T8 launch and reflection)

## Stack

- React 19 + Vite (build to static files)
- React Router (client-side routing)
- Plain CSS, no UI framework; design system generated with the UI UX Pro Max skill (see `docs/T3_design.md`)
- Self-hosted fonts via Fontsource: Unbounded, Onest, JetBrains Mono
- No backend, no database, no cookies, no analytics

## Commands

```bash
npm install        # install dependencies
npm run dev        # local dev server at http://localhost:5173
npm run check      # check that kk/ru/en translation files have the same keys
npm run build      # locale check + production build into dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

## Project structure

```
index.html              HTML shell, default <title> and meta description
public/
  .htaccess             HTTPS redirect + SPA fallback to index.html (Apache / InfinityFree)
  avatar.svg, favicon.svg
src/
  main.jsx              entry point
  App.jsx               list of pages and routes
  Layout.jsx            header, navigation, language switcher, footer, page title
  i18n.jsx              language detection, saving and t() lookup
  locales/{kk,ru,en}.json   all user-visible text, identical keys
  pages/*.jsx           one component per page
  styles.css            all styles
scripts/check-locales.js    translation key consistency check
docs/                   requirements, privacy, design and testing documents
```

## How languages work

- All text lives in `src/locales/*.json`. Components never contain user-visible text.
- On the first visit the language is taken from the browser (`kk`/`ru`/`en`, otherwise English).
- The chosen language is saved in `localStorage` and applied to `<html lang>`, `<title>` and the meta description.
- Switching the language keeps the current page.

## Deployment (InfinityFree)

1. `npm run build`
2. Upload the **contents** of `dist/` (including the hidden `.htaccess`) into `htdocs/` via File Manager or FTP.
3. Open the site over `https://` and run the deployed-site checks from `docs/`.

## Licenses

- Source code: MIT.
- Dependencies: React, React DOM, React Router (MIT), Vite (MIT).
- Fonts: Unbounded, Onest, JetBrains Mono — SIL Open Font License 1.1, self-hosted from `@fontsource-variable/*` packages (no requests to Google).
- No third-party images or icons. Avatar and favicon are original SVGs.
