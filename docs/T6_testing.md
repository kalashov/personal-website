# T6. Testing, Security and Quality

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1 (draft for Checkpoint #04)
Date: 2026-12-02

Result legend: ✅ Pass · ⏳ Pending (needs deployed site or another person) · ➖ Not applicable

---

## 1. Test environment

| Item | Value |
|---|---|
| Build under test | Production build (`npm run build`), served locally with `vite preview` on `http://localhost:4173` |
| Browser | Chromium-based browser (Claude desktop app browser pane), macOS |
| Viewports | 360×780, 375×812 (mobile), 768×1024 (tablet), 1280×900, 1920×1080 (desktop) |
| Tools | Browser DevTools JavaScript checks, `npm run check` (locale keys), `npm run lint` (oxlint), `npm audit`, `curl`, WCAG contrast calculation script |
| Deployed site | InfinityFree — tests marked ⏳ will be executed after deployment (Checkpoint #05) |

How automated browser checks were run: a script in the page clicked real navigation links and language buttons, then read `location.pathname`, `<html lang>`, `document.title`, the `<h1>` text, and `scrollWidth` vs `clientWidth`. The exact outputs are kept in the AI evidence log.

---

## 2. Test cases and results

| ID | Area | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-01 | Navigation | Click each of the 6 header links | Correct page opens, one `<h1>`, active link highlighted | 6/6 pages opened, exactly one `<h1>` each, `NavLink.active` on the right item | ✅ |
| T-02 | Language switching | On each of 6 pages click KZ, RU, EN | Text changes, URL stays the same, no untranslated keys | 18/18 combinations: same path, heading translated, no raw keys like `nav.home` in page text | ✅ |
| T-03 | Language metadata | After each switch read `<html lang>` and `<title>` | `lang` = kk/ru/en; title in that language | All 18 combinations correct, e.g. `kk` → "Білім — Рамазан Пердебай" | ✅ |
| T-04 | Language persistence | Choose RU on /education, reload page | Page reopens in Russian on /education | `lang=ru`, h1 "Образование", path /education | ✅ |
| T-05 | First-visit language | Clear saved language, reload | Language taken from browser preferences; only an explicit click is saved | Browser list `en-US, en-KZ, ru-KZ, kk-KZ` → English chosen. After review finding R-12 the auto-detected language is no longer saved; a click on KZ/RU/EN is | ✅ |
| T-06 | Home content | Open `/` | Name, avatar, role, intro, highlights, links to all sections | All present in 3 languages | ✅ |
| T-07 | Responsive layout | Open all 6 pages at 360, 768, 1280, 1920 px | No horizontal scrolling, readable layout | `scrollWidth ≤ clientWidth` on all 24 page/width combinations; screenshots reviewed at 375 and 1280 | ✅ |
| T-08 | Mobile menu | At 360 px tap "Menu", then tap "Plans" | Menu opens (`aria-expanded=true`), page changes, menu closes | Opened, navigated to /plans, closed, `aria-expanded=false` | ✅ |
| T-09 | Touch targets | Measure visible header controls at 360 px | Each control ≥ 44×44 px | Brand 46×44, Menu 69×44, KZ/RU/EN 44×44 (after fix D-02) | ✅ |
| T-10 | Education content | Open /education in each language | KBTU, major, school, 8 subjects with descriptions, no grades | Present; no grades shown | ✅ |
| T-11 | Projects and links | Open /projects, check project link | Title, description, stack; link opens in new tab and works | 3 projects, 4 experience items; aichatrix.com link has `target=_blank rel="noopener noreferrer"`, returns HTTP 200 | ✅ |
| T-12 | Activities and plans | Open /activities and /plans | Achievements, extracurricular, hobbies, plans | All sections present in 3 languages | ✅ |
| T-13 | Contact and privacy | Open /contact | ≥ 2 professional links, privacy statement, no phone/address | E-mail, GitHub (HTTP 200), LinkedIn, Codeforces, privacy statement; no phone | ✅ |
| T-13b | Contact links in a real browser | Click LinkedIn and Codeforces links | Profiles open | `curl` gets 999 (LinkedIn) and 403 (Codeforces): both sites block automated clients, so a manual check is needed | ⏳ |
| T-14 | Error handling: unknown page | Open `/does-not-exist` | Translated 404 page with link home | "Страница не найдена", title updated, link to `/` present | ✅ |
| T-15b | Focus after navigation | Load page, then click a nav link (production build) | Focus stays on body on first load; after navigation focus moves to `<main>` | `BODY` on load, `main` after navigation (fix R-3) | ✅ |
| T-15 | Keyboard accessibility | Focus skip link, nav link, language button, section link | Visible focus outline; skip link appears | All show `2px solid` cyan outline under `:focus-visible`; skip link moves into view (top 12px). Manual Tab-through still to be done by tester | ✅ |
| T-16 | Color contrast | Compute WCAG ratio for 10 text/background pairs | ≥ 4.5:1 | Lowest 5.16:1 (button text on blue), body text 18.26:1, muted text 7.65:1 | ✅ |
| T-17 | Semantics | Check images, landmarks, charset | All `img` have `alt`; header/nav/main/footer; UTF-8 | All true; decorative avatar uses `alt=""`; `document.characterSet = UTF-8` | ✅ |
| T-18 | Kazakh characters | Load fonts with "ӘҒҚҢӨҰҮҺІ" | Letters rendered by site fonts, not fallback | Cyrillic-extended subsets (U+0460–052F) of Unbounded, Onest, JetBrains Mono loaded | ✅ |
| T-19 | Graceful failure: storage blocked | Make `localStorage.setItem` throw, switch language | Site keeps working | Language switched to kk, no uncaught errors | ✅ |
| T-20 | Translation consistency (automated) | `npm run check` (also runs before every build) | Same keys in kk/ru/en, no empty values | "OK: 173 keys match in kk, ru, en" | ✅ |
| T-21 | Dependency and secret check | `npm audit`; search sources for keys/passwords | 0 vulnerabilities; no secrets | 0 vulnerabilities; no secrets (only the word "password" inside a project description) | ✅ |
| T-22 | Privacy scan of build | Search `dist/` for phone patterns, IIN, 12-digit IDs, street names | No matches | 0 matches | ✅ |
| T-23 | Browser compatibility | Open site in Chrome, Firefox, Safari, Edge, Android, iOS | Same layout and behaviour | Chromium: pass. Others: to be checked on deployed site | ⏳ |
| T-24 | Performance | Lighthouse on deployed home page (mobile) | Performance ≥ 80, Accessibility ≥ 90 | Bundle measured: JS 94 KB gzip, CSS 27 KB (fonts inlined subsets), total `dist` 800 KB incl. all font subsets; Lighthouse to be run on public URL | ⏳ |
| T-25 | Deployed: HTTPS and headers | Open the `https://` URL; read response headers in the browser | Valid certificate; HSTS, CSP, nosniff, Referrer-Policy present | Valid ZeroSSL certificate for `*.infinityfree.io`; all four headers present on HTML; JS served as `application/javascript` with `nosniff` (2026-12-06) | ✅ |
| T-26 | Deployed: refresh on inner page | Open `/education` directly on InfinityFree | Page loads (no server 404) | Direct open of `/education` and `/projects` loads the right page; `/no-such-page` shows the translated 404 page; a missing `/assets/` file is not answered with HTML | ✅ |
| T-27 | Deployed: pages, languages, assets | All 6 pages × 3 languages on the public URL | Same page after switching, correct `lang`/title, fonts with Kazakh letters, no broken images | 18/18 combinations correct; Cyrillic-extended subsets of all 3 fonts loaded; 0 broken images; no horizontal scroll at 1440 px. Screenshots: `docs/screenshots/live-*.jpg`. Mobile layout verified locally (T-07) | ✅ |
| T-28 | Forms | – | – | The site has no forms by design (T1, Exclusions); contact is by links only | ➖ |

Summary: 30 test cases — 26 executed and passed, 0 failed, 3 pending (other browsers, Lighthouse, manual clicks / user test), 1 not applicable.

---

## 3. Requirements traceability

| Acceptance criterion | Requirement | Test(s) | Result |
|---|---|---|---|
| AC-01 Home shows name, photo/avatar, intro, section links | FR-01, US-01 | T-06 | ✅ |
| AC-02 Home readable at 360 px without horizontal scroll | NFR-01, US-01 | T-07 | ✅ |
| AC-03 Switching language translates the page and keeps it | FR-03, FR-04, US-02 | T-02 | ✅ |
| AC-04 `<title>` and `<html lang>` follow the language | FR-04, US-02 | T-03 | ✅ |
| AC-05 Chosen language remembered after reopening | FR-05, US-02 | T-04, T-05, T-19 | ✅ |
| AC-06 Education shows KBTU, major, high school | FR-06, US-03 | T-10 | ✅ |
| AC-07 Subjects have descriptions, no grades | FR-07, NFR-04, US-03 | T-10, T-22 | ✅ |
| AC-08 Projects show title, description, technologies | FR-08, US-04 | T-11 | ✅ |
| AC-09 Project links open in new tab and are not broken | FR-08, US-04 | T-11, T-27 | ✅ local / ⏳ deployed |
| AC-10 Activities: hobbies, achievements, extracurricular | FR-09, US-05 | T-12 | ✅ |
| AC-11 Plans page shows future plans | FR-10, US-05 | T-12 | ✅ |
| AC-12 ≥ 2 professional contact links, no phone/address | FR-11, NFR-04, US-06 | T-13, T-13b, T-22 | ✅ / ⏳ manual click |
| AC-13 Privacy statement in current language | FR-11, US-06 | T-13, T-02 | ✅ |
| AC-14 Mobile menu opens, navigates and closes | FR-02, US-07 | T-08, T-09 | ✅ |
| AC-15 Keyboard: visible focus in logical order | NFR-03, US-07 | T-15, T-17 | ✅ / ⏳ manual Tab walk |
| AC-16 Unknown path shows translated 404 with link home | FR-12, US-08 | T-14 | ✅ |
| AC-17 Refresh on any page reloads the same page | US-08, R-02 | T-26 | ✅ local / ⏳ deployed |

| Non-functional requirement | Test(s) | Result |
|---|---|---|
| NFR-01 Responsiveness | T-07, T-08 | ✅ |
| NFR-02 Usability (≤ 2 clicks, 1-click language) | T-01, T-02, T-09 | ✅ |
| NFR-03 Accessibility | T-15, T-16, T-17, T-24 | ✅ / ⏳ Lighthouse |
| NFR-04 Privacy | T-13, T-22 | ✅ |
| NFR-05 Security | T-21, T-25 | ✅ / ⏳ HTTPS |
| NFR-06 Performance | T-24 | ⏳ |
| NFR-07 Maintainability | T-20 | ✅ |
| NFR-08 Compatibility | T-23 | ⏳ |
| NFR-09 Encoding and Kazakh letters | T-17, T-18, T-27 | ✅ / ⏳ deployed |

---

## 4. Defects found and corrected

| ID | Found by | Defect | Fix | Verified by |
|---|---|---|---|---|
| D-01 | Visual check (Kazakh, Projects page) | "Open website" button stretched across the whole project card | `justify-self: start` on `.button-link` | Screenshot after fix |
| D-02 | Touch-target measurement | Language buttons were 40 px high on mobile (guideline 44 px) | `min-height: 44px` in the mobile media query | T-09 |
| D-03 | Mobile screenshot | Header wrapped into two rows (~150 px) and covered content | Short "RP" brand under 520 px, language switch and menu on one row | Screenshot at 375 px |
| D-04 | Code review | Home page contained hard-coded "KBTU · IS · 3" text that was not translated | Replaced with translated `education.major` | T-02 (no raw text in KZ) |
| D-05 | Design review of skill output | Suggested font (Space Grotesk, later Share Tech Mono / Fira Code) has no Kazakh letters | Replaced with Cyrillic-extended Unbounded / Onest / JetBrains Mono | T-18 |
| D-06 | Linter | Menu was closed with `setState` inside an effect; effect missing dependency | Close menu in link `onClick`; effect depends on computed title/description | `npm run lint` |
| D-07 | Content review | Draft text contained unverified details (Yandex office city, "mountains near Almaty") | Removed; only confirmed facts kept | Review against T2 inventory |

---

## 5. Manual user testing (with another person)

Status: ⏳ to be done before Checkpoint #04. Tester: a classmate (name recorded with permission, or "Tester A").

Tasks given to the tester (on their own phone, then on a laptop):

1. "Find which university and major I study." (expected: Education page, < 30 s)
2. "Switch the site to Kazakh and find my hobbies." (expected: one click on KZ, Activities page)
3. "Find how to contact me professionally." (expected: Contact page, e-mail or LinkedIn)
4. "Open one of my projects' websites." (expected: aichatrix link opens in new tab)
5. "Is anything confusing, unreadable or untranslated?" (open feedback, especially about Kazakh text)

| Task | Completed? | Time | Problems observed | Correction |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 6. Security and dependability review

| Topic | Status |
|---|---|
| HTTPS | `.htaccess` redirects every HTTP request to HTTPS (`X-Forwarded-Proto` aware for InfinityFree). Verified on deployment (T-25) |
| Input validation | The site accepts no user input: no forms, no query parameters are read. Language value from `localStorage` is validated against the allowed list (`Object.hasOwn(LANGS, saved)`) before use |
| Injection / XSS | All text is rendered by React (escaped); no `dangerouslySetInnerHTML`, no `eval` |
| Secret handling | No API keys, tokens or passwords in the repository or build (T-21). Hosting credentials are never committed |
| Authentication | Not used (out of scope), so there is no login to attack |
| External links | `rel="noopener noreferrer"` prevents the opened page from controlling this tab |
| Dependencies | 4 runtime/build packages + 3 font packages; `npm audit`: 0 vulnerabilities |
| Graceful failure | Blocked storage does not break the site (T-19); unknown URLs show a 404 page (T-14); `<noscript>` message in 3 languages if JavaScript is disabled |
| Third-party requests | None at runtime: fonts are self-hosted, no analytics, no CDNs |
| Backup of source files | Git repository with full history; to be pushed to a remote repository (GitHub) as an off-machine backup, with a release tag for the submitted version (T8) |
