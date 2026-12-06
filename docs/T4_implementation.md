# T4. Vibe-Coded Implementation

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Repository: https://github.com/kalashov/personal-website
Date: 2026-12-02 – 2026-12-06

---

## 1. Initial prompt and first usable output

**Tool:** Claude Code (Claude desktop app), model Claude Opus 5.5.

**Context the AI already had when the prompt was given:** the TSIS #01 PDF, `docs/T1_requirements.md` (FR/NFR/US/AC), `docs/T2_content_privacy.md` (content and privacy rules), and three decisions taken earlier in the same session: React + Vite compiled to static files, no login, contact by links only.

**Initial implementation prompt** (Russian, exact wording; offensive words masked with `*`):

> п***й же б***ь на почту напиши что угодно. сайт н***й по требованием сделай с***

English meaning: "Never mind the e-mail, put anything there. Just build the site according to the requirements."

The prompt itself is short; the real specification was the requirements documents already in the AI's context (context engineering, see T7 §2).

**First usable output** (commits on 2026-12-02):

| Commit | Content |
|---|---|
| `2220a92` | React + Vite project; `index.html`; `public/.htaccess` (HTTPS redirect + SPA fallback); avatar and favicon SVG |
| `745acc7` | `src/i18n.jsx` (language detection, saving, `t()` lookup) and `src/locales/{kk,ru,en}.json`; `scripts/check-locales.js` |
| `22ee9d8` | `App.jsx`, `Layout.jsx`, 7 page components, `styles.css` |
| `f69be00` | `README.md`, `AGENTS.md` |

The first version already built without errors, worked in three languages, and had all 6 pages and the 404 page. The complete AI response is in `03_AI_Evidence.pdf`.

---

## 2. Code structure

| Requirement | How it is met |
|---|---|
| Semantic HTML | `header`, `nav` (with `aria-label`), `main`, `footer`, `section`, real lists (`ul`/`ol`) for every list, one `h1` per page, headings in order, `button` for actions and `a` for navigation |
| Maintainable CSS | One file `src/styles.css`; design tokens as CSS variables (colors, fonts, spacing); sections commented; two breakpoints (899 px, 600 px) |
| Appropriate JavaScript | React components with no state management library; one context for language; about 40 lines of own i18n code instead of a library |
| Content separated from presentation | All user-visible text is in `src/locales/*.json`; components contain only markup and keys. Changing a text never touches a component |

Repository map, commands and conventions: `README.md`. Instructions for AI agents (scope, commands, conventions, content rules, acceptance criteria): `AGENTS.md`.

---

## 3. Repository and commits

Repository: GitHub, public: https://github.com/kalashov/personal-website. Each commit is one logical step with a conventional prefix (`docs:`, `chore:`, `feat:`, `fix:`):

| Commit | Message |
|---|---|
| `9bfe0f5` | docs: requirements baseline and agile plan (T1) |
| `7a07a4a` | docs: content inventory, privacy and ethics review (T2) |
| `2220a92` | chore: React + Vite setup, HTTPS and SPA fallback for InfinityFree |
| `745acc7` | feat: three-language support (kk/ru/en) with locale key check |
| `22ee9d8` | feat: layout, navigation and all pages with responsive styles |
| `f69be00` | docs: README and AGENTS.md |
| `86134a5` | docs: sitemap, wireframes, UML diagrams and design decisions (T3) |
| `70f41d3` | feat: redesign with UI UX Pro Max design system and self-hosted Cyrillic fonts |
| `d5c584f` | feat: switch to modern high-tech futuristic design (HUD style from UI UX Pro Max) |
| `c9e3ea8` | docs: test plan, results, traceability and security review (T6) |
| `bec5c67` | fix: apply agentic review findings |

(later commits: T4, T5, T7, T8 documents and the release tag — see `git log`)

---

## 4. Inspection of generated files and dependencies

| Check | What was found | Action |
|---|---|---|
| Unused template code | The Vite React template created `App.css`, `index.css`, `src/assets/react.svg`, `public/icons.svg`, a counter demo in `App.jsx` and a generic README | All deleted before the first commit; README rewritten for this project |
| Unused code later | An unused `plans` CSS class; `langName` key duplicated in each locale file | Removed (review R-14 and refactoring) |
| Placeholder text | Template title `site`; package name `site` | Real title and meta description in `index.html`; package renamed `personal-website` |
| Fabricated claims | Draft text said the Yandex internship was in "Almaty" and that snowboarding happens "in the mountains near Almaty" — not confirmed by the owner | Removed. Every fact checked against the owner's previous CV and the T2 inventory (defect D-07) |
| Exposed secrets | – | None: no API keys, tokens or passwords; scan in T6 T-21. Hosting password never stored in the repository |
| Personal data | The owner's previous CV site published a phone number | Not copied to this site (T2) |
| Unnecessary packages | Template added `oxlint` and type packages (`@types/react`) | `oxlint` kept (used: `npm run lint`); type packages are dev-only and harmless. No UI framework, no i18n library, no icon library added |

### Final dependency list

| Package | Type | Why it is needed |
|---|---|---|
| `react`, `react-dom` | runtime | UI |
| `react-router-dom` | runtime | Clean URLs for 6 pages + 404 |
| `@fontsource-variable/unbounded`, `onest`, `jetbrains-mono` | runtime (font files) | Self-hosted fonts with Kazakh letters |
| `vite`, `@vitejs/plugin-react` | dev | Dev server and build |
| `oxlint` | dev | Linting |
| `@types/react`, `@types/react-dom` | dev | Editor hints from the template |

`npm audit`: 0 vulnerabilities.
