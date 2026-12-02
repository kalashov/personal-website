# T1. Requirements Baseline and Agile Plan

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1 (draft for Checkpoint #01)
Date: 2026-12-02

---

## 1. Context

### 1.1 Target audience

| Audience | What they want from the site |
|---|---|
| Course teacher / examiner | Check required content, three languages, quality and engineering evidence |
| Potential employers, internship recruiters | Quickly understand education, skills and projects; find a professional contact |
| University staff, scholarship / exchange committees | See academic path, achievements and future plans |
| Classmates, peers, community | Learn about interests and activities, find GitHub / social links |

Visitors read Kazakh, Russian or English and use both desktop and mobile devices.

### 1.2 User goals

- G-01: Understand who the student is within 10 seconds of opening the home page.
- G-02: Find education details (KBTU, major, previous high school) and completed subjects.
- G-03: See evidence of skills: projects, achievements, extracurricular activities.
- G-04: Read the site in their preferred language (KZ / RU / EN) and switch at any time.
- G-05: Contact the student through a professional channel without the student exposing private data.

### 1.3 Scope

In scope:
- A static multi-page personal website built with React + Vite, compiled to static files.
- Pages: Home, Education, Projects, Activities (hobbies, achievements, extracurricular), Plans, Contact (with privacy statement).
- Full Kazakh, Russian and English versions of all content, navigation, buttons, messages and page metadata.
- Responsive layout for desktop and mobile; light animations.
- Deployment to InfinityFree with a free subdomain over HTTPS.

### 1.4 Constraints

- C-01: Hosting is InfinityFree only (free plan, free subdomain). No paid hosting, domain or subscriptions.
- C-02: Static hosting (Apache). No Node.js server at runtime; the build output (`dist/`) is uploaded via File Manager or FTP.
- C-03: Deadline: 2026-12-06 23:59:59.
- C-04: Individual work; all content must be truthful and the student must be able to explain every line of code.
- C-05: Free tiers only for AI / vibe-coding tools.
- C-06: No private identifiers, home address, phone number, grades or documents may be published.

### 1.5 Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Poor or wrong Kazakh translation | Medium | High | Manual review of every string; native-speaker check during user testing |
| R-02 | Client-side routes return 404 on InfinityFree after page refresh | High | High | Use hash-based routing or an `.htaccess` fallback to `index.html`; test on the deployed site |
| R-03 | AI-generated code contains unused code, placeholders or fabricated claims | High | Medium | Line-by-line review of generated files; checklist before each commit |
| R-04 | InfinityFree downtime or slow SSL activation | Medium | Medium | Deploy early (prototype at Checkpoint #03); keep source backup in Git |
| R-05 | Accidental exposure of personal data (photos, metadata, contacts) | Low | High | Content classification in T2; strip EXIF from photos; privacy review before launch |
| R-06 | Not enough time before deadline | Medium | High | Prioritised backlog; Must-have items first |

### 1.6 Exclusions (out of scope)

- Authentication, user accounts and private/restricted areas.
- Contact form and server-side processing (contact is via links only).
- Database, CMS or admin panel.
- Blog with comments, analytics with tracking cookies.
- Paid custom domain.
- Languages beyond Kazakh, Russian and English.

---

## 2. Functional requirements

| ID | Requirement | Priority |
|---|---|---|
| FR-01 | The home page shall show the student's name, photo (or avatar), a short introduction and links to the main sections. | Must |
| FR-02 | Every page shall have a navigation menu with links to Home, Education, Projects, Activities, Plans and Contact. | Must |
| FR-03 | Every page shall have a visible language selector with Kazakh (KZ), Russian (RU) and English (EN). | Must |
| FR-04 | Switching the language shall translate all page content, navigation labels, buttons, messages and page metadata (`<title>`, description, `lang` attribute) without changing the current page. | Must |
| FR-05 | The site shall remember the chosen language between visits; on the first visit it shall use the browser language if it is KZ, RU or EN, otherwise English. | Should |
| FR-06 | The Education page shall show KBTU, the major and the previous high school. | Must |
| FR-07 | The Education page shall list completed subjects with a short, accurate description of each. | Must |
| FR-08 | The Projects page shall show projects with title, description, technologies used and a link only when safe to publish. | Must |
| FR-09 | The Activities page shall show hobbies, achievements and extracurricular activities. | Must |
| FR-10 | The Plans page shall describe future study or career plans. | Must |
| FR-11 | The Contact page shall provide professional links (e-mail, GitHub, LinkedIn or Telegram) and a short privacy statement. | Must |
| FR-12 | Opening a non-existent address shall show a translated "page not found" message with a link back to Home. | Should |

---

## 3. Non-functional requirements

| ID | Category | Requirement | How it is measured |
|---|---|---|---|
| NFR-01 | Responsiveness | The layout shall be usable without horizontal scrolling at widths from 320 px to 1920 px. | Manual check in DevTools at 360, 768, 1280, 1920 px and on a real phone |
| NFR-02 | Usability | A visitor shall reach any section from any page in at most 2 clicks, and switch language in 1 click. | Navigation test, user testing with another person |
| NFR-03 | Accessibility | The site shall meet core WCAG 2.1 AA checks: alt text for all images, text contrast >= 4.5:1, keyboard navigation with visible focus, semantic landmarks, correct `lang` attribute. | Lighthouse Accessibility score >= 90; manual keyboard test |
| NFR-04 | Privacy | The site shall not publish phone number, home address, ID numbers, grades or documents, and shall not use tracking cookies. | Privacy checklist from T2; source review |
| NFR-05 | Security | The site shall be served only over HTTPS; no secrets or API keys in the repository or build; dependencies shall have no known high/critical vulnerabilities. | Browser padlock check; `npm audit`; repository secret scan |
| NFR-06 | Performance | The home page shall load in under 3 s on a mobile 4G connection; total page weight under 1.5 MB; images optimised (WebP/compressed). | Lighthouse Performance score >= 80 on the deployed site |
| NFR-07 | Maintainability | All translatable text shall be stored in separate translation files (one per language) with identical keys; components shall not contain hard-coded user-visible text. | Code review; script/check that all three files have the same keys |
| NFR-08 | Compatibility | The site shall work in the latest versions of Chrome, Firefox, Safari and Edge, and on Android and iOS mobile browsers. | Browser compatibility tests |
| NFR-09 | Character encoding | All pages shall use UTF-8 and correctly display Kazakh-specific letters (Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І). | Visual check on the deployed site |

---

## 4. User stories and acceptance criteria

### US-01. First impression
As a recruiter, I want to see who the student is on the home page, so that I can decide quickly whether to read further.

- AC-01: Given I open the site root URL, when the page loads, then I see the student's name, a photo or avatar, a short introduction and links to the main sections.
- AC-02: Given I am on the home page on a 360 px wide screen, when the page loads, then all of this content is readable without horizontal scrolling.

### US-02. Language switching
As a Kazakh-speaking visitor, I want to switch the site to Kazakh from any page, so that I can read everything in my language.

- AC-03: Given I am on any main page in English, when I select "KZ" in the language selector, then all text, navigation labels and buttons on that page are shown in Kazakh and I stay on the same page.
- AC-04: Given I switched the language to Kazakh, when I open the browser tab title and inspect the page, then the `<title>` is in Kazakh and the `<html lang>` attribute is `kk`.
- AC-05: Given I chose Russian earlier, when I close and reopen the site, then the site opens in Russian.

### US-03. Education
As an examiner, I want to see the student's education and completed subjects, so that I can verify the required content is present.

- AC-06: Given I open the Education page, when it loads, then I see KBTU, the major and the previous high school.
- AC-07: Given I open the Education page, when I look at the subjects list, then each completed subject has a name and a short description in the current language, and no grades are shown.

### US-04. Projects and skills
As a recruiter, I want to see the student's projects and skills, so that I can assess practical experience.

- AC-08: Given I open the Projects page, when it loads, then each project shows a title, a description and the technologies used.
- AC-09: Given a project has a public link, when I click it, then it opens in a new tab and the link is not broken.

### US-05. Activities and plans
As a scholarship committee member, I want to read about achievements, extracurricular activities and future plans, so that I can understand the student's motivation.

- AC-10: Given I open the Activities page, when it loads, then I see separate sections for hobbies, achievements and extracurricular activities.
- AC-11: Given I open the Plans page, when it loads, then I see the student's future study or career plans.

### US-06. Contact with privacy
As a potential employer, I want a professional way to contact the student, so that I can reach them without the student exposing private data.

- AC-12: Given I open the Contact page, when it loads, then I see at least two professional contact links (for example e-mail and LinkedIn/GitHub) and no phone number or address.
- AC-13: Given I open the Contact page, when I read below the links, then I see a short privacy statement in the current language.

### US-07. Mobile navigation
As a mobile user, I want a compact menu, so that I can navigate easily on a small screen.

- AC-14: Given I open any page on a screen narrower than 768 px, when I tap the menu button, then the navigation menu opens, and when I tap a link, then the page changes and the menu closes.
- AC-15: Given I use only the keyboard, when I press Tab through the page, then every link and button receives a visible focus outline in a logical order.

### US-08. Broken links and errors
As any visitor, I want a helpful message when I open a wrong address, so that I don't get lost.

- AC-16: Given I open a non-existent path on the deployed site, when the page loads, then I see a translated "page not found" message and a link back to Home.
- AC-17: Given I am on any page of the deployed site, when I refresh the browser, then the same page loads again (no server 404).

---

## 5. Product backlog

Prioritisation: MoSCoW. Estimate in story points (1 = about 1 hour).

| ID | Backlog item | Linked to | Priority | Estimate | Iteration |
|---|---|---|---|---|---|
| PB-01 | Project setup: Vite + React, Git repository, README.md, AGENTS.md | NFR-07 | Must | 1 | 1 |
| PB-02 | Layout: header, navigation, footer, responsive mobile menu | FR-02, US-07 | Must | 3 | 1 |
| PB-03 | i18n mechanism: translation files KZ/RU/EN, language selector, saving choice, `lang` and `<title>` update | FR-03, FR-04, FR-05, US-02 | Must | 3 | 1 |
| PB-04 | Home page | FR-01, US-01 | Must | 2 | 1 |
| PB-05 | Education page with subjects | FR-06, FR-07, US-03 | Must | 2 | 1 |
| PB-06 | First deployment to InfinityFree (prototype), routing check | C-02, R-02, US-08 | Must | 2 | 1 |
| PB-07 | Projects page | FR-08, US-04 | Must | 2 | 2 |
| PB-08 | Activities and Plans pages | FR-09, FR-10, US-05 | Must | 2 | 2 |
| PB-09 | Contact page with privacy statement | FR-11, US-06 | Must | 1 | 2 |
| PB-10 | Full translation review of all three languages | FR-04, R-01 | Must | 3 | 2 |
| PB-11 | 404 page and refresh handling | FR-12, US-08 | Should | 1 | 2 |
| PB-12 | Accessibility and performance pass (alt text, contrast, focus, image optimisation) | NFR-03, NFR-06 | Must | 2 | 2 |
| PB-13 | Animations (subtle, respects `prefers-reduced-motion`) | Enhancement | Could | 1 | 2 |
| PB-14 | Final deployment, release tag, launch evidence | T8 | Must | 1 | 2 |
| PB-15 | Dark mode | Enhancement | Won't (this release) | - | - |

---

## 6. Iteration plan

| Iteration | Dates | Goal | Items | Ends with |
|---|---|---|---|---|
| Iteration 1 | 2026-12-02 – 12-04 | Working skeleton in three languages, deployed prototype | PB-01 – PB-06 | Checkpoint #02 (design) and #03 (prototype review) |
| Iteration 2 | 2026-12-04 – 12-06 | Complete content, quality, testing, launch | PB-07 – PB-14 | Checkpoint #04 (quality) and #05 (launch) |

---

## 7. Checkpoint change log

To be filled in after each teacher supervision checkpoint.

| Checkpoint | Date | Feedback received | What changed (IDs affected) |
|---|---|---|---|
| #01 Requirements approval | | | |
| #02 Design approval | | | |
| #03 Prototype review | | | |
| #04 Quality review | | | |
| #05 Launch review | | | |
