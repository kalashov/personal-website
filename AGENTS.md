# AGENTS.md — instructions for AI coding agents

## Scope

Static personal website of Ramazan Perdebay (TSIS #01, Software Engineering, KBTU).
Requirements: `docs/T1_requirements.md` (FR-xx, NFR-xx, US-xx, AC-xx). Content and privacy rules: `docs/T2_content_privacy.md`.

In scope: pages Home, Education, Projects, Activities, Plans, Contact, 404; Kazakh, Russian, English.
Out of scope: login, contact forms, backend, database, analytics, cookies.

## Commands

- `npm run dev` — dev server
- `npm run check` — translation key check (must pass)
- `npm run build` — must pass before every commit
- `npm run lint` — oxlint

## Conventions

- Keep it simple: plain React components, plain CSS in `src/styles.css`, no new dependencies without a reason.
- Every user-visible string goes into **all three** files `src/locales/kk.json`, `ru.json`, `en.json` with the same key. Never hard-code text in components.
- Kazakh text must use proper Kazakh letters (Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І).
- New page: add a component in `src/pages/`, add it to `PAGES` in `src/App.jsx`, add `nav.<key>` and `meta.<key>` to all locales.
- External links: `target="_blank" rel="noopener noreferrer"` plus a visually hidden "opens in a new tab" text.
- Accessibility: semantic elements, one `<h1>` per page, visible focus, alt text for meaningful images.

## Content rules (do not break)

- Never publish: phone number, home address, date of birth, ID numbers, grades, documents, photos of other people.
- Do not invent achievements, numbers or job details. Every claim must match `docs/T2_content_privacy.md`.
- No secrets or API keys in the repository.

## Acceptance criteria

A change is done when `npm run build` passes, the page works in all three languages at 360 px and 1280 px width, and the related AC-xx from `docs/T1_requirements.md` still holds.
