# T3. Software Design and UML

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1 (draft for Checkpoint #02)
Date: 2026-12-02

Editable diagram sources (Mermaid) are in [`docs/diagrams/`](diagrams/): `sitemap.mmd`, `use-case.mmd`, `sequence-language-switch.mmd`, `components.mmd`. GitHub renders the blocks below directly.

---

## 1. Sitemap

```mermaid
flowchart TD
    Home["/ — Home<br/>intro, highlights, section links"]
    Edu["/education — Education<br/>KBTU, major, school, subjects"]
    Proj["/projects — Projects<br/>projects, experience"]
    Act["/activities — Activities<br/>achievements, extracurricular, hobbies"]
    Plans["/plans — Plans"]
    Contact["/contact — Contact<br/>links, privacy statement"]
    NotFound["/* — 404 Page not found"]

    Home --> Edu
    Home --> Proj
    Home --> Act
    Home --> Plans
    Home --> Contact
    NotFound -->|Back to home| Home

    subgraph Every page
        Header["Header: name, navigation, language switch KZ / RU / EN"]
        Footer["Footer"]
    end
```

Every page is reachable from every other page in one click through the header navigation (NFR-02). The home page additionally links to all sections.

---

## 2. Low-fidelity wireframes

### 2.1 Desktop (≥ 768 px)

```
+--------------------------------------------------------------------------+
| Ramazan Perdebay   Home Education Projects Activities Plans Contact  [KZ|RU|EN] |
+--------------------------------------------------------------------------+
|                                                                          |
|   ( RP )   RAMAZAN PERDEBAY                                              |
|            Software engineer and competitive programmer                  |
|            Almaty, Kazakhstan                                            |
|                                                                          |
|   Short introduction paragraph ...........................               |
|                                                                          |
|   Highlights                                                             |
|   +----------------+  +----------------+  +----------------+             |
|   | 3x             |  | Revolut        |  | Yandex         |             |
|   | ICPC champion  |  | intern 2026    |  | intern 2025    |             |
|   +----------------+  +----------------+  +----------------+             |
|                                                                          |
|   Explore                                                                |
|   Education ................................ KBTU, major, subjects       |
|   Projects ................................. built / worked              |
|   Activities ............................... olympiads, hobbies          |
|   Plans .................................... next steps                  |
|   Contact .................................. e-mail, profiles            |
|                                                                          |
+--------------------------------------------------------------------------+
| footer                                                                   |
+--------------------------------------------------------------------------+
```

Inner pages (Education, Activities, Plans) use the same header and a card grid:

```
+--------------------------------------------------------------------------+
| header (same on every page, active item highlighted)                     |
+--------------------------------------------------------------------------+
|   PAGE TITLE (h1)                                                        |
|   +--------------------------------------------------------------+       |
|   | UNIVERSITY  KBTU / School / Major / Year                     |       |
|   +--------------------------------------------------------------+       |
|   Section title (h2)                                                     |
|   +-------------------+ +-------------------+ +-------------------+      |
|   | card title        | | card title        | | card title        |      |
|   | description       | | description       | | description       |      |
|   +-------------------+ +-------------------+ +-------------------+      |
+--------------------------------------------------------------------------+
```

Projects and Activities show experience and achievements as a vertical timeline:

```
   o  Jun - Sep 2026 · Dubai
   |  Revolut - Java Software Engineer Intern
   |  short description
   o  Aug - Dec 2025 · Remote
   |  ...
```

### 2.2 Mobile (< 768 px)

```
+---------------------------+          +---------------------------+
| Ramazan P.  [KZ|RU|EN][Menu]|        | Ramazan P.  [KZ|RU|EN][Menu]|
+---------------------------+          +---------------------------+
| ( RP )                    |          | Home                      |
| RAMAZAN PERDEBAY          |  tap     | Education                 |
| Software engineer ...     | ------>  | Projects                  |
|                           |  Menu    | Activities                |
| Intro text ...            |          | Plans                     |
|                           |          | [Contact]  <- active      |
| +-----------------------+ |          +---------------------------+
| | 3x ICPC champion      | |          | page content ...          |
| +-----------------------+ |
| +-----------------------+ |          Menu closes after a link is
| | Revolut               | |          tapped (AC-14).
| +-----------------------+ |
| cards stack in 1 column   |
+---------------------------+
```

---

## 3. Use-case diagram

```mermaid
flowchart LR
    Visitor(["Visitor<br/>recruiter, teacher, peer"])
    Owner(["Site owner<br/>student"])

    subgraph Site["Personal website"]
        UC1(["View introduction and highlights"])
        UC2(["Read education and subjects"])
        UC3(["Browse projects and experience"])
        UC4(["Read achievements, activities, hobbies"])
        UC5(["Read future plans"])
        UC6(["Contact via e-mail or profiles"])
        UC7(["Switch language KZ / RU / EN"])
        UC8(["Navigate on mobile menu"])
        UC9(["Update content in locale files"])
        UC10(["Build and deploy to InfinityFree"])
    end

    Visitor --- UC1
    Visitor --- UC2
    Visitor --- UC3
    Visitor --- UC4
    Visitor --- UC5
    Visitor --- UC6
    Visitor --- UC7
    Visitor --- UC8
    Owner --- UC9
    Owner --- UC10
```

---

## 4. Sequence diagram: language detection and switching

```mermaid
sequenceDiagram
    actor V as Visitor
    participant B as Browser
    participant L as Layout (language switch)
    participant I as I18nProvider
    participant S as localStorage
    participant P as Current page

    V->>B: Opens https://<site>/education
    B->>B: Apache .htaccess serves index.html
    B->>I: Start app
    I->>S: getItem("lang")
    alt saved language exists
        S-->>I: "ru"
    else nothing saved or storage blocked
        I->>B: read navigator.languages
        B-->>I: "kk-KZ" → kk (fallback: en)
    end
    I->>B: document.documentElement.lang = lang
    Note over I,S: auto-detected language is not saved
    I->>P: t(key) returns text in lang
    L->>B: document.title, meta description = t("meta.education.*")

    V->>L: Clicks "KZ"
    L->>I: chooseLang("kk")
    I->>B: <html lang="kk">
    I->>S: setItem("lang", "kk")
    I->>P: re-render with kk.json
    L->>B: update title and description
    Note over V,P: URL stays /education — the visitor stays on the same page
```

---

## 5. Component diagram

```mermaid
flowchart TB
    subgraph Hosting["InfinityFree (Apache, HTTPS)"]
        HT[".htaccess<br/>HTTPS redirect + SPA fallback"]
        IDX["index.html"]
        ASSETS["assets/*.js, *.css<br/>avatar.svg, favicon.svg"]
    end

    subgraph App["React application (src/)"]
        MAIN["main.jsx"]
        I18N["i18n.jsx<br/>I18nProvider, useI18n, LANGS"]
        LOC[("locales/<br/>kk.json · ru.json · en.json")]
        APP["App.jsx<br/>PAGES + BrowserRouter"]
        LAYOUT["Layout.jsx<br/>header, nav, language switch,<br/>title/meta, footer"]
        subgraph Pages["pages/"]
            HOME["Home"]
            EDU["Education"]
            PROJ["Projects"]
            ACT["Activities"]
            PLANS["Plans"]
            CON["Contact"]
            NF["NotFound"]
        end
    end

    STORE[("Browser localStorage<br/>key: lang")]
    CHECK["scripts/check-locales.js<br/>(build time)"]

    HT --> IDX --> MAIN
    MAIN --> I18N
    MAIN --> APP
    I18N --> LOC
    I18N <--> STORE
    APP --> LAYOUT
    APP --> Pages
    LAYOUT -. useI18n .-> I18N
    Pages -. useI18n .-> I18N
    CHECK -. verifies identical keys .-> LOC
```

---

## 6. Architecture

**Type:** client-side single-page application compiled to static files. There is no server code and no database. Apache on InfinityFree only serves files.

**Build and deploy pipeline:** `npm run build` → `check-locales.js` verifies the translation files → Vite bundles React code into `dist/` (`index.html`, one JS file, one CSS file, SVGs, `.htaccess`) → the contents of `dist/` are uploaded to `htdocs/`.

### 6.1 Page and component structure

| File | Responsibility |
|---|---|
| `main.jsx` | Mounts the app inside `I18nProvider` |
| `App.jsx` | Single list `PAGES` (path, key, component). Used for both routes and navigation, so a page cannot be in the menu without a route or vice versa |
| `Layout.jsx` | Skip link, header, navigation (desktop and mobile menu), language switch, `<main>`, footer; sets `<title>` and meta description for the current page and language |
| `i18n.jsx` | Detects, stores and provides the current language; `t(key)` looks up text by dotted key |
| `locales/*.json` | All user-visible text, including lists (subjects, projects, achievements) |
| `pages/*.jsx` | One component per page; only layout markup, no text literals |
| `styles.css` | All styles, CSS variables for colors, one breakpoint at 768 px |

### 6.2 Navigation

- `BrowserRouter` with clean URLs: `/`, `/education`, `/projects`, `/activities`, `/plans`, `/contact`.
- Unknown paths render `NotFound` (FR-12).
- `.htaccess` rewrites every path that is not a real file to `index.html`, so a refresh or a direct link to `/education` works on Apache (AC-17, risk R-02).
- Active page is highlighted with `NavLink`. On mobile the menu is a toggle button with `aria-expanded`; it closes when a link is clicked.

### 6.3 Language switching mechanism

- Languages: `kk`, `ru`, `en`. The switch shows **KZ / RU / EN** (familiar label for Kazakh), while the code uses the ISO 639-1 code `kk` for `<html lang>`.
- First visit: language from `navigator.languages` (kk/kz → Kazakh, ru → Russian, en → English), otherwise English (FR-05).
- Switching changes React state only; the URL does not change, so the visitor stays on the same page (FR-04, AC-03).
- On every change: `<html lang>`, `<title>` and `<meta name="description">` are updated (AC-04).
- Lists are stored as arrays in the locale files, so each language can have properly translated content, not only labels.

### 6.4 Storage approach

| Data | Where | Why |
|---|---|---|
| Content in three languages | `src/locales/*.json`, bundled at build time | Content separated from presentation (NFR-07); no server needed |
| Chosen language | Browser `localStorage`, key `lang` — written only when the visitor clicks a language | Remembered between visits (AC-05); no cookie, nothing sent to a server (privacy statement) |
| Contact links | Constants in `Contact.jsx` | Same in all languages, used in one place |

If `localStorage` is blocked (private mode, disabled storage), the code catches the error: the site works and only the "remember language" feature is lost (graceful failure).

---

## 7. Design decisions and trade-offs

### DD-01. React SPA with own small i18n instead of static HTML pages per language

| | |
|---|---|
| Options | (a) Three folders of static HTML (`/kk/`, `/ru/`, `/en/`); (b) PHP with `?lang=`; (c) React SPA with JSON dictionaries |
| Chosen | (c) |
| Why | One component per page instead of 3 copies of each page; translation keys are checked automatically; switching is instant and keeps the current page |
| Trade-offs | Requires JavaScript (a `<noscript>` message in three languages is shown otherwise); search engines see content only after JS runs; bundle is ~95 KB gzip. For a personal site with no SEO requirement this is acceptable |
| Why not an i18n library (i18next) | Our needs are a key lookup and a saved language — about 40 lines. A library adds a dependency, config and features we do not use |

### DD-02. Clean URLs with `.htaccess` fallback instead of hash routing

| | |
|---|---|
| Options | (a) `HashRouter` (`/#/education`) — works on any static host without config; (b) `BrowserRouter` + server rewrite |
| Chosen | (b) |
| Why | Readable links (`/education`) that can be shared; unknown paths show our translated 404 page instead of the host's error page |
| Trade-offs | Depends on Apache `mod_rewrite` being enabled on InfinityFree; if `.htaccess` is not uploaded, refresh on inner pages returns 404. Mitigated by deployed-site tests T-16 and T-17 |

### DD-03. Language stored in `localStorage`, not in the URL

| | |
|---|---|
| Options | (a) Language in path (`/kk/education`); (b) language in `localStorage` |
| Chosen | (b) |
| Why | Simpler routing (one route per page), language persists between visits, no cookie needed |
| Trade-offs | A shared link opens in the receiver's own language, not the sender's; search engines index only one language. Accepted: the visitor can switch in one click from any page |

### DD-04. Visual design system from the UI UX Pro Max skill: "modern high-tech future" with accessibility guards

| | |
|---|---|
| Process | Iteration 1: the UI UX Pro Max skill proposed Brutalism (monochrome + blue). After review the owner asked for a "modern high tech future" look, so the skill was queried again with "modern high tech futuristic developer portfolio" |
| Options from the skill | (a) HUD / Sci-Fi FUI — dark, thin lines, neon cyan/blue, glow, scanning lines; (b) Cyberpunk UI — neon green/magenta, glitch; (c) Retro-futurism — synthwave, CRT |
| Chosen | (a) HUD / Sci-Fi FUI, combined with the skill's low-risk "Dark Mode (OLED)" rules |
| Why not (b), (c) | Glitch and neon-magenta effects hurt readability of long text and look less professional for recruiters |
| Accessibility guards | The skill rates HUD as accessibility risk: high. Mitigations: body text uses a proportional font (Onest) instead of the suggested monospace Fira Code; all text pairs measured ≥ 4.5:1 (lowest 5.16:1); every animation (scan line, blinking cursor, pulse, reveal) is off under `prefers-reduced-motion`; glow is decoration only, never the only state indicator (active language also uses `aria-pressed`) |
| Changed | Suggested fonts (Share Tech Mono, Fira Code) were replaced with Cyrillic-extended families from the skill's font database so Kazakh letters render: **Unbounded** (headings), **Onest** (body), **JetBrains Mono** (labels) |
| Trade-offs | ~70 KB of font files (only subsets used on a page are loaded thanks to `unicode-range`); `backdrop-filter` blur costs some GPU on old phones; dark-only theme |

### DD-05. Plain CSS without a CSS framework

| | |
|---|---|
| Chosen | One `styles.css` with CSS variables |
| Why | Small design, ~4.5 KB of CSS; no unused framework classes; easy to explain every rule |
| Trade-offs | Responsive grid and components are written by hand; no ready-made design system |

---

## 8. Reuse and licenses

| Reused component | Version | Used for | License |
|---|---|---|---|
| React, React DOM | 19.x | UI rendering | MIT |
| React Router (`react-router-dom`) | 7.x | Client-side routing, `NavLink` | MIT |
| Vite + `@vitejs/plugin-react` | 8.x / 6.x | Dev server and production build | MIT |
| oxlint | 1.x | Linting (dev only) | MIT |
| Vite React template | – | Initial project skeleton (template files were removed) | MIT |

| Fontsource `@fontsource-variable/unbounded`, `onest`, `jetbrains-mono` | 5.x | Self-hosted web fonts | Package MIT, fonts SIL OFL 1.1 |
| UI UX Pro Max skill | – | Design system generation (palette, style, font search); not shipped in the site | MIT |

Not reused: no CSS framework, no icon set, no images from other sources. Avatar and favicon are original SVG files.
