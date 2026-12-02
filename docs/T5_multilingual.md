# T5. Three-Language Experience

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1
Date: 2026-12-02

Languages: Kazakh (`kk`, shown as **KZ**), Russian (`ru`, **RU**), English (`en`, **EN**).

---

## 1. Coverage

All user-visible text lives in `src/locales/kk.json`, `ru.json`, `en.json` with identical keys (173 keys each, checked automatically before every build by `scripts/check-locales.js`; the check also fails on empty values).

| Content type | Where | KZ | RU | EN |
|---|---|---|---|---|
| Page content (intro, education, subjects, projects, experience, achievements, activities, hobbies, plans, privacy statement) | `home.*`, `education.*`, `projects.*`, `activities.*`, `plans.*`, `contact.*` | ✅ | ✅ | ✅ |
| Navigation labels | `nav.*` | ✅ | ✅ | ✅ |
| Buttons and controls (Menu, Open website, Back to home, language names) | `nav.menu`, `projects.visit`, `notFound.back`, `LANGS` in `i18n.jsx` | ✅ | ✅ | ✅ |
| Accessibility text (skip link, nav label, language group label, "opens in a new tab") | `skip`, `nav.main`, `nav.language`, `newTab` | ✅ | ✅ | ✅ |
| Error messages (404 page) | `notFound.*` | ✅ | ✅ | ✅ |
| Validation messages | – | ➖ | ➖ | ➖ |
| Page metadata: `<title>` and `<meta name="description">` for all 7 pages | `meta.*` | ✅ | ✅ | ✅ |
| `<html lang>` attribute | set from current language in `i18n.jsx` | `kk` | `ru` | `en` |
| No-JavaScript message | `<noscript>` in `index.html` (all three languages in one line) | ✅ | ✅ | ✅ |

Validation messages: the site has no forms (contact is by links only, see T1 Exclusions), so there is no input to validate. If a form is added later, its messages must be added to all three locale files.

Not translated on purpose: proper names and brands (ICPC Northern Eurasia Regionals, Revolut, Yandex Pro, aichatrix, Dari-Al, KBTU OPEN), technology names in tags (React, PostgreSQL…), e-mail and profile URLs.

---

## 2. Switching languages

- A language switch **KZ | RU | EN** is in the header of every page, including the 404 page, on desktop and mobile (it stays visible next to the Menu button, not hidden inside the menu).
- One click changes the language. The URL does not change, so the visitor stays on the same page and scroll context (tested on all 6 pages × 3 languages, T6 T-02).
- The active language is shown visually (filled button) and to screen readers (`aria-pressed="true"`). Each button has the language's own name as its accessible name (Қазақша, Русский, English) and its own `lang` attribute, so screen readers pronounce it correctly.
- The choice is remembered in `localStorage`; on the first visit the browser language is used (kk/kz → Kazakh, ru → Russian, en → English, otherwise English).

---

## 3. Consistent structure and terminology

All three locale files have the same structure: the same number of subjects (8), projects (3), experience entries (4), achievements (7), activities (3), hobbies (3) and plans (3), in the same order. This is enforced by the key check (array items are compared by index).

### Glossary

| Concept | EN | RU | KZ |
|---|---|---|---|
| Home | Home | Главная | Басты бет |
| Education | Education | Образование | Білім |
| Projects | Projects | Проекты | Жобалар |
| Activities | Activities | Деятельность | Белсенділік |
| Plans | Plans | Планы | Жоспарлар |
| Contact | Contact | Контакты | Байланыс |
| Menu | Menu | Меню | Мәзір |
| Highlights | Highlights | Главное | Ең бастысы |
| Completed subjects | Completed subjects | Пройденные предметы | Оқылған пәндер |
| Experience | Experience | Опыт работы | Жұмыс тәжірибесі |
| Achievements | Achievements | Достижения | Жетістіктер |
| Extracurricular | Extracurricular | Внеучебная деятельность | Сабақтан тыс іс-әрекет |
| Intern | intern | стажёр | тағылымдамашы |
| Software engineering | software engineering | программная инженерия | бағдарламалық жасақтама инженериясы |
| Information Systems (major) | Information Systems | Информационные системы | Ақпараттық жүйелер |
| AI | AI | ИИ | ЖИ (жасанды интеллект) |
| Privacy | Privacy | Конфиденциальность | Құпиялылық |
| Page not found | Page not found | Страница не найдена | Бет табылмады |
| Opens in a new tab | opens in a new tab | откроется в новой вкладке | жаңа қойындыда ашылады |

---

## 4. Encoding and language declaration

- `index.html` declares `<meta charset="UTF-8">`; `.htaccess` adds `AddDefaultCharset UTF-8` so Apache sends `Content-Type: text/html; charset=UTF-8`.
- `<html lang>` is updated on every switch (`kk`, `ru`, `en`) — T6 T-03.
- Kazakh-specific letters **Ә Ғ Қ Ң Ө Ұ Ү Һ І** are used in the content (e.g. "Қазақстан", "Жәутіков", "Нұрмақов", "үшінші", "құпиялылық").
- Fonts: the fonts first suggested by the design skill (Space Grotesk, Share Tech Mono, Fira Code) have no Kazakh letters, so they were replaced with Unbounded, Onest and JetBrains Mono, which include the Cyrillic-extended range U+0460–052F. Locally verified that these subsets are loaded (T6 T-18).
- Deployed check: open every page in KZ on the public HTTPS URL and confirm the letters above are shown in the site font, not as boxes or a fallback font — T6 T-27 (pending deployment).

---

## 5. Translation process and review

1. English text was written first from the content inventory (T2), using only confirmed facts.
2. Russian and Kazakh versions were drafted with an AI assistant (Claude, model Opus 5.5 in Claude Code), with the instruction to keep the same meaning, structure and terminology.
3. Review pass 1 (AI-assisted, 2026-12-02): the Kazakh and Russian files were re-read sentence by sentence against English. Problems found and fixed:

| # | Lang | Before | Problem | After |
|---|---|---|---|---|
| 1 | KZ | «…лайктар мен мэтчтерді мен жасадым» | "мен" used twice in a row ("and" + "I"), hard to read | «…лайк және мэтч функцияларын мен іске асырдым» |
| 2 | KZ | «…олимпиадалық бағдарламалаумен бекітілген» | "бекітілген" means "approved/fixed", not "strengthened" | «…олимпиадалық бағдарламалау тәжірибесімен нығайтылған» |
| 3 | KZ | «…Docker-ге оралған» | literal calque of "wrapped in Docker" | «…Docker контейнерлерінде іске қосылады» |
| 4 | KZ | «…және өзара байланыс» (about CS2) | "өзара байланыс" = technical connection; "communication between people" is "қарым-қатынас" | «…және қарым-қатынас» |
| 5 | KZ | «Маған поштаға жазғаныңыз дұрыс» | "пошта" alone can mean the postal service | «Маған электрондық поштаға жазғаныңыз жөн» |
| 6 | KZ | Highlights title «Басты жетістіктер» ("main achievements") | did not match EN "Highlights" / RU "Главное"; internships are not achievements | «Ең бастысы» |
| 7 | RU | «Активности» (menu, title, heading) | calque from English "activities", unnatural in Russian | «Деятельность» |

4. Review pass 2 (human, by the student — native Kazakh/Russian speaker): ⏳ read every page in KZ and RU on the deployed site, mark anything unnatural, and record corrections in the table below.

| # | Lang | Page | Before | After | Reason |
|---|---|---|---|---|---|
| | | | | | |

5. User testing (T6 section 5) includes a task in Kazakh, so a second person also checks the Kazakh text.
