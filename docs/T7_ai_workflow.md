# T7. Repository, AI Workflow and Agentic Code Review

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1
Date: 2026-12-02

---

## 1. Tools and models

| Tool | Model / version | Used for |
|---|---|---|
| Claude Code (Claude desktop app, Code tab) — the vibe-coding platform | Claude Opus 5.5 (`claude-opus-5-5`) | Planning, requirements, implementation, testing, debugging, refactoring, documentation |
| Claude Code sub-agent (`general-purpose`) | Claude Opus 5.5 | Independent agentic code review (section 4) |
| UI UX Pro Max skill (`nextlevelbuilder/ui-ux-pro-max-skill`, MIT) | local Python search over its design database | Design system: style, palette, fonts, UX rules |
| Built-in browser of the Claude app (Chromium) | – | Visual checks and automated browser tests |
| Mermaid 11 | – | Rendering check of UML diagrams |

No paid subscriptions were bought (assignment rule). The complete conversation, including exact prompts and full responses, is exported from Claude Code and submitted as `03_AI_Evidence.pdf`.

---

## 2. Context engineering

Instead of short vague prompts, the AI worked with explicit context:

| Context given | How |
|---|---|
| Assignment | The TSIS #01 PDF (54 slides) was read in full before any planning |
| Requirements with stable IDs | `docs/T1_requirements.md` (FR, NFR, US, AC) — every later step references these IDs |
| Content and privacy rules | `docs/T2_content_privacy.md` — what may and may not be published |
| Repository map, commands, conventions, acceptance criteria | `README.md` and `AGENTS.md` (read by agents before changing code) |
| Real facts about the owner | The AI was pointed to existing local files (previous CV site, project READMEs) instead of inventing text |
| Constraints | InfinityFree static hosting, no paid services, deadline, no forms/login, Kazakh letters |
| Relevant files for review | The reviewer agent received the exact list of files and documents to read (section 4.1) |

Lesson learned: at first the AI asked the owner many questions about facts that were already on disk (old CV site, project folders). After the owner pointed this out, the AI searched the local projects and found the information itself. Giving the AI the right files is more reliable than retyping facts into prompts.

---

## 3. Meaningful AI exchanges

Prompts were written in Russian; summaries below are in English. Exact prompts and complete responses: `03_AI_Evidence.pdf` (exported transcript).

### E-01. Planning — understand the assignment (2026-12-02)

| | |
|---|---|
| Prompt (summary) | Attach the TSIS #01 PDF: "study it" |
| Output used | Structured summary: 8 tasks, minimum counts (8 FR, 6 NFR, 6 user stories, 12 tests, 6 AI exchanges…), submission files 01–05, checkpoints, deadline 2026-12-06 |
| Problems found | The PDF could not be opened from Downloads (macOS privacy protection); copied to the home folder first |
| Changes made | – |
| Verification | Summary compared slide by slide with the PDF |

### E-02. Planning — requirements and decisions

| | |
|---|---|
| Prompt (summary) | "Yes, let's start" (with T1) |
| Output used | Three decisions asked as multiple choice: stack (chose React/Vite → static), login (none), contact (links only). Then `docs/T1_requirements.md`: 12 FR, 9 NFR, 8 user stories, 17 AC, risks, backlog, 2 iterations |
| Problems found | Risk R-02 identified early: SPA routes return 404 on Apache after refresh |
| Changes made | Exclusions added explicitly (no login, no forms) |
| Verification | Counts checked against assignment minimums |

### E-03. Planning — content gathering (context engineering)

| | |
|---|---|
| Prompt (summary) | Owner gave short facts (KBTU IS 3rd year, ICPC, Yandex/Revolut, two projects); then complained that the AI should already know the details |
| Output used | AI searched the owner's machine: found the previous CV site, aichatrix repository and symptom-to-drug project README; extracted experience, awards, links |
| Problems found | (1) The old CV published a **phone number** — forbidden by the assignment → excluded; (2) the old CV said "2× ICPC champion" while the owner said 3× → asked and confirmed 2024–2026; (3) e-mail contains digits that may look like a birth date → recorded as privacy risk P-01 |
| Changes made | `docs/T2_content_privacy.md` with content inventory and data classification |
| Verification | Every achievement checked with the owner |

### E-04. Implementation — first version

| | |
|---|---|
| Prompt (summary) | "Make the site according to the requirements" |
| Output used | React + Vite project, own 40-line i18n (`i18n.jsx`), three locale files, 6 pages + 404, `.htaccess` (HTTPS + SPA fallback), locale key check script, README, AGENTS.md |
| Problems found | AI draft text contained unverified details (Yandex office city, "mountains near Almaty") |
| Changes made | Unverified details removed before the first commit (defect D-07) |
| Verification | Build, locale check, manual browser check in 3 languages |

### E-05. Implementation — design with a skill (two iterations)

| | |
|---|---|
| Prompt (summary) | "Download the UI UX Pro Max skill and make a proper design with it"; later: "I want a modern high-tech future style" |
| Output used | The AI found the skill on GitHub; the owner installed it; the AI reviewed its Python scripts for network/process calls before running them; generated design systems (Brutalism, then HUD/Sci-Fi) |
| Problems found | (1) Skill-suggested fonts have no Kazakh letters; (2) HUD style marked by the skill as accessibility risk: high |
| Changes made | Fonts replaced with Cyrillic-extended ones; body text kept in a readable font; contrast measured; reduced-motion support |
| Verification | Screenshots at 375 px and 1280 px in KZ; contrast calculation (all ≥ 4.5:1) |

### E-06. Testing

| | |
|---|---|
| Prompt (summary) | "Do T3 and T6" |
| Output used | Automated in-browser tests on the production build: 6 pages × 3 languages, persistence, first-visit language, 4 viewport widths, mobile menu, focus, storage failure; command-line checks (audit, privacy scan, link status) |
| Problems found | Defects D-01 (stretched button), D-02 (40 px touch targets), D-03 (two-row mobile header) |
| Changes made | All three fixed and re-tested |
| Verification | `docs/T6_testing.md`: 22 passed, 0 failed, 6 pending deployment |

### E-07. Debugging

| | |
|---|---|
| Problem 1 | After the build, no Cyrillic-extended font file for Unbounded / JetBrains Mono appeared in `dist/assets` — Kazakh letters might fall back to a system font |
| Investigation | Checked the font package's `unicode.json` and `index.css`: the subset exists; Vite inlines files < 4 KB into CSS as base64 |
| Verification | `document.fonts` in the browser showed the U+0460–052F subsets loaded for all three fonts |
| Problem 2 | Keyboard test: Tab presses sent by the automation tool did not move focus |
| Investigation | The automation tool's key events did not reach the page; not a site bug |
| Resolution | Programmatic `focus({focusVisible: true})` check of outlines; real Tab walk left as manual test |

### E-08. Refactoring

| | |
|---|---|
| Trigger | `oxlint` warnings and code review |
| Changes | Mobile menu closed in link `onClick` instead of `setState` inside an effect; title/description effect depends on computed strings; language list became an object with native names (`LANGS`) instead of a `langName` key in each file; `Object.hasOwn` instead of `in` for the saved-language check; hard-coded "KBTU · IS · 3" text replaced by a translated key |
| Verification | Lint warnings reduced from 4 to 2 (the remaining 2 are rejected, see R-REJ below) |

### E-09. Translation review

| | |
|---|---|
| Prompt (summary) | "Do T5" |
| Output used | Sentence-by-sentence review of Kazakh and Russian files: 7 corrections (see `docs/T5_multilingual.md` §5) |
| Verification | Human review by the owner pending on the deployed site |

---

## 4. Agentic code review

### 4.1 Request

A separate Claude Code sub-agent (read-only, no edit permissions) was asked to review the code against **requirements (AC-01…AC-17), security, accessibility (WCAG 2.1 AA) and maintainability**. Context given: `AGENTS.md`, `docs/T1_requirements.md`, `docs/T2_content_privacy.md`, `README.md`, and the list of source files. Output format: numbered findings with ID, dimension, severity, file:line, scenario and suggested fix.

### 4.2 Findings and decisions

The reviewer returned 15 findings (R-1 … R-15). Every important finding was checked by reading the code and, where possible, by a test in the browser before deciding.

| ID | Dimension / severity | Finding (short) | Verified? | Decision | What was done / reason |
|---|---|---|---|---|---|
| R-3 | Accessibility, medium | After navigation focus is lost (menu link becomes `display:none`), new page not announced; `#main` not focusable for skip link | Yes — focus fell back to `<body>` after a mobile-menu click | **Accepted** | `main` gets `tabIndex={-1}` and receives focus after every route change (not on first load); `main:focus { outline: none }`. Test T-15b: `BODY` on load, `main` after navigation |
| R-4 | Accessibility, medium | Language buttons: `aria-label="English"` hides visible "EN" → fails WCAG 2.5.3 Label in Name | Yes — accessible name was "English" while the button shows "EN" | **Accepted** | Removed `aria-label`; visible code + visually hidden native name → accessible name "EN English", "KZ Қазақша" |
| R-5 | Accessibility, medium | CSS `content: '//'` and `'▸'`, and arrows ↗ ← are read aloud by screen readers | Yes — computed `content` was plain text | **Accepted** | CSS alternative text `content: '//' / ''`; arrows wrapped in `aria-hidden="true"` in Contact and NotFound |
| R-8 | Accessibility, medium | Pulse, scan line and blinking cursor run forever → WCAG 2.2.2 Pause, Stop, Hide | Yes — `animation-iteration-count: infinite` | **Accepted** | Finite runs: cursor blinks 4 times, pulse 3 times, scan line once; all still off with reduced motion |
| R-12 | Requirements, low | Auto-detected language is saved on first visit, so it is not the visitor's choice (FR-05) | Yes — `localStorage.lang` was set without a click | **Accepted** | Saving moved from the effect to `chooseLang()`, called only by the buttons |
| R-15 | Usability, low | Mobile menu cannot be closed with Escape | Yes | **Accepted** | `onKeyDown` on the header closes the menu on Escape (tested: `aria-expanded` true → false) |
| R-2 | Content, high | Yandex entry shows feature details beyond "role and stack" (T2); NERC places and year ranges not documented in T2 | Partly — places and years come from the owner's own CV, not invented; Yandex text did go beyond T2's rule | **Accepted** (part) | Yandex description reduced to role and stack in 3 languages; places/years added to T2 C-11 with their sources |
| R-11, R-13, R-14 | Maintainability / a11y, low | Counters read as content, list semantics lost in Safari; duplicated page list; Home reused `education.major` | Yes | **Accepted** | Counters `aria-hidden`, `role="list"` on styled lists; sync comments in `App.jsx` and `Home.jsx`; new key `home.major`; unused `plans` class removed |
| R-7 | Security, medium | No HSTS / hardening headers; suggested CSP `default-src 'self'` | Yes for HSTS. **The suggested CSP is wrong for this build**: Vite inlines small font files (the Cyrillic-extended subsets with Kazakh letters) as `data:` URLs inside the CSS. `default-src 'self'` blocks `data:` fonts, so Kazakh letters would silently fall back to a system font | **Corrected** | Added HSTS, `nosniff`, `Referrer-Policy`, `frame-ancestors 'none'`, and a CSP with `font-src 'self' data:` and `img-src 'self' data:`; all inside `<IfModule mod_headers.c>` so the site does not break if the module is off on free hosting |
| R-6 | Deployment, medium | SPA fallback returns `index.html` for missing `/assets/*.js` after a redeploy; `index.html` cached | Yes — rule matched every missing file | **Accepted** | `/assets/` excluded from the fallback; `Cache-Control: no-cache` for `index.html`. The "soft 404" part (unknown pages return HTTP 200) is accepted as a known limitation of a static SPA host |
| R-9 | Maintainability, medium | Links and tech names duplicated in 3 locale files; a link changed in one file only would pass the check | Yes — demonstrated | **Accepted** (reviewer's second option) | `check-locales.js` now fails if `.link` or `.stack.*` differ between files. Negative test: changing the aichatrix link only in `ru.json` → "ru.json differs from en.json at projects.items.0.link", build stops |
| R-10 | Requirements, low | GitHub handle `kalashov` and Codeforces `MagnusCarlsen321_alt` "don't match the owner's name", maybe wrong accounts | Checked — both links are taken from the owner's own previous CV site and confirmed as his accounts; GitHub returns 200 | **Rejected** | Usernames do not have to match a real name. Replacing them would break real, working profile links. Manual click test T-13b remains for Codeforces |
| R-1 | Privacy, high | E-mail contains digits that look like a date of birth | Yes — same as T2 risk P-01 | **Deferred (owner decision)** | The owner will create a separate professional e-mail before launch; the change is one constant in `Contact.jsx`. Recorded as open risk in T2 P-01 |
| Lint | Maintainability, low | `only-export-components` warnings in `i18n.jsx` | Yes | **Rejected** | The warning only affects hot-reload speed in development. Splitting a 50-line file into two files for that would add complexity with no benefit to users (project rule: simplest code) |

**Summary:** 11 accepted (≥ 3 required), 1 corrected (R-7 CSP), 2 rejected (R-10, lint), 1 deferred to the owner (R-1).

### 4.3 What the review taught

- The agent found real accessibility issues that manual testing missed (label-in-name, focus after navigation, endless animations).
- One security suggestion was correct in general but would have broken this specific build; checking the build output (`data:` fonts) before applying it was necessary.
- Some findings were based on missing context (account names); the owner's own sources settled them.
