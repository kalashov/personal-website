# T2. Content, Privacy and Ethics

Project: Personal website (TSIS #01, Software Engineering, KBTU)
Version: 0.1 (draft for Checkpoint #01)
Date: 2026-12-02

Status legend for languages: ✅ written and reviewed · ✍️ drafted, needs review · ⬜ not started

---

## 1. Content inventory

### 1.1 Text content

| ID | Page | Item | Source of facts | EN | RU | KK | Linked FR |
|---|---|---|---|---|---|---|---|
| C-01 | Home | Name: Ramazan Perdebay | Self | ⬜ | ⬜ | ⬜ | FR-01 |
| C-02 | Home | Short introduction: Information Systems student at KBTU, software engineer and competitive programmer | Self, previous CV site | ⬜ | ⬜ | ⬜ | FR-01 |
| C-03 | Home | Highlights: 3× ICPC Northern Eurasia Regionals champion (2024–2026), ex-Yandex, ex-Revolut | Self, ICPC standings, internship offers | ⬜ | ⬜ | ⬜ | FR-01 |
| C-04 | Education | KBTU, School of Information Technology and Engineering, Information Systems, 3rd year | Self | ⬜ | ⬜ | ⬜ | FR-06 |
| C-05 | Education | Previous school: Specialized Lyceum-Boarding School named after N. Nurmakov | Self | ⬜ | ⬜ | ⬜ | FR-06 |
| C-06 | Education | Completed subjects (8) with short descriptions, see 1.2 | Self, course materials | ⬜ | ⬜ | ⬜ | FR-07 |
| C-07 | Projects | aichatrix.com: no-code platform for building AI managers and connecting them to messaging channels | Own project repository | ⬜ | ⬜ | ⬜ | FR-08 |
| C-08 | Projects | Symptom-to-drug retrieval: NLP search for medicines by everyday symptom descriptions | Own project repository | ⬜ | ⬜ | ⬜ | FR-08 |
| C-09 | Projects | Dari-Al: full-stack online pharmacy | Own project repository | ⬜ | ⬜ | ⬜ | FR-08 |
| C-10 | Projects | Experience (role, period and stack only): Revolut (Java SWE intern, Dubai, Jun–Sep 2026), Yandex Pro (backend intern, C++ userver and Python, Jan–May 2025), Medprice.kz (PHP backend, Aug–Dec 2025), Master Assistant (founding engineer, Aug–Dec 2024) | Self, previous CV site | ⬜ | ⬜ | ⬜ | FR-08 |
| C-11 | Activities | Achievements: ICPC Northern Eurasia Regionals three-time champion (2024, 2025, 2026); ICPC NERC Finals 2025 (36th of 317, II degree), 2024 (61st of 306, III degree); Eurasian Olympiad in Informatics 2022 gold; IZhO 2021–2023 silver and two bronze; Republican Olympiad 2020–2023 2× gold, 2× silver; EJOI 2020 bronze | Owner's previous CV site (places and years), confirmed by the owner; ICPC NERC official standings (nerc.itmo.ru) for places | ⬜ | ⬜ | ⬜ | FR-09 |
| C-12 | Activities | Extracurricular: KBTU ICPC club; IOI training coach; problemsetter (NOI, KBO, KBTU OPEN, Uzdik IT Ustaz) | Self | ⬜ | ⬜ | ⬜ | FR-09 |
| C-13 | Activities | Hobbies: chess, snowboarding, Counter-Strike 2 | Self | ⬜ | ⬜ | ⬜ | FR-09 |
| C-14 | Plans | Future plans: grow as a backend engineer at a product technology company, develop aichatrix, and keep preparing school students for informatics olympiads | Self | ⬜ | ⬜ | ⬜ | FR-10 |
| C-15 | Contact | Contact links: e-mail, GitHub, LinkedIn, Codeforces | Self | ⬜ | ⬜ | ⬜ | FR-11 |
| C-16 | Contact | Privacy statement | Written for this site | ⬜ | ⬜ | ⬜ | FR-11 |
| C-17 | All | Navigation labels, buttons, language names, 404 message | Written for this site | ⬜ | ⬜ | ⬜ | FR-02, FR-12 |
| C-18 | All | Page titles and meta descriptions | Written for this site | ⬜ | ⬜ | ⬜ | FR-04 |

### 1.2 Completed subjects

| Subject | Short description (what was actually done) |
|---|---|
| Algorithms and Data Structures | Core algorithms and data structures; supported by competitive programming practice |
| Object-Oriented Programming | Labs, midterm and team project applying OOP design |
| Web Development | Team project DateApp: Angular frontend, Django REST backend, JWT; implemented likes and matches |
| Deep Learning | Labs on perceptrons and recurrent neural networks |
| Information Security | 13 practical assignments on security topics |
| Business Information Systems | Qoyma ERP: Django-based inventory and POS system for a small grocery store, role-based access |
| Natural Language Processing / Information Retrieval | Symptom-to-drug search: BM25, word2vec, then a neural pipeline |
| Software Engineering | This project: requirements, design, testing and deployment of a personal website |

No grades are shown for any subject (C-06, NFR-04).

### 1.3 Media and external items

| ID | Item | Used on | Source / owner | License / permission | Decision |
|---|---|---|---|---|---|
| M-01 | Portrait photo of the student | Home | Student (photographer to be recorded) | Own photo; photographer's consent if taken by someone else | Use; strip EXIF metadata (GPS, device) before upload |
| M-02 | Icons | – | – | – | Not used: arrows are Unicode text characters, no icon library |
| M-03 | Web fonts: Unbounded, Onest, JetBrains Mono | All | Google Fonts, via Fontsource npm packages | SIL Open Font License 1.1 | Used; self-hosted in the build, no requests to Google |
| M-04 | Company names (Revolut, Yandex, Medprice.kz) | Projects | Trademark owners | Text mention only (factual, nominative use) | Text only, no logos |
| M-05 | ICPC name and results | Activities | ICPC Foundation; public standings | Factual mention, link to official standings | Text only, no logos |
| M-06 | Project screenshots (aichatrix, symptom search) | Projects | Student (own software) | Own work | Use; check that no real client data or API keys are visible |
| M-07 | Certificates and diplomas | – | Issuing organisations | – | Omitted: assignment forbids publishing documents |
| M-08 | Photos of other people (team, students) | – | Other people | Would need written permission | Omitted in this release |

---

## 2. Personal data classification

| Data item | Class | Reason |
|---|---|---|
| Full name | Public | Required to identify the site owner |
| Portrait photo | Public | Owner's choice; EXIF removed |
| City (Almaty, Kazakhstan) | Public | General location only, useful for recruiters |
| University, major, year of study | Public | Required content |
| Previous school name | Public | Required content; no class, years or address |
| Completed subjects | Public | Required content, without grades |
| Work experience: company, role, dates, technologies | Public | Already public on LinkedIn |
| Internal details of work at Revolut / Yandex | Omitted | Possible confidentiality obligations; only role and stack are shown |
| Competition results | Public | Already public in official standings |
| Hobbies | Public | Owner's choice |
| E-mail address | Public (professional address only) | Needed for contact; see risk P-01 |
| GitHub, LinkedIn, Codeforces profiles | Public | Professional profiles |
| Phone number | Omitted | Forbidden by assignment; risk of spam and scams |
| Home address, dormitory | Omitted | Forbidden by assignment; physical safety |
| Date of birth, age | Omitted | Not needed; identity theft risk |
| IIN, student ID, passport data | Omitted | Forbidden by assignment |
| Grades, GPA, transcripts | Omitted | Forbidden by assignment |
| Certificates, diplomas, documents | Omitted | Forbidden by assignment; often contain ID numbers |
| Telegram / Instagram personal accounts | Private | Personal, not professional; not published |
| Information about other people | Omitted | No permission collected for this release |

---

## 3. Privacy and ethical risk assessment

| ID | Risk | Example in this project | Likelihood | Impact | Mitigation |
|---|---|---|---|---|---|
| P-01 | Oversharing | The phone number from my previous CV site would be copied; the personal e-mail address contains digits that may reveal personal details | Medium | High | Phone excluded (NFR-04); contact page reviewed against section 2; consider a separate professional e-mail |
| P-02 | Oversharing through metadata | Photo EXIF contains GPS coordinates of home | Medium | High | Strip EXIF before upload; check the file after export |
| P-03 | Copyright | Using company or ICPC logos, stock photos or icons without a license | Medium | Medium | Text-only mentions of companies; only licensed icons and fonts (section 1.3); licenses listed in README |
| P-04 | False or inflated claims | AI tools rewrite "champion of the regional stage" as "world champion" or invent numbers | High | High | Every achievement is checked against official standings or offer letters; exact wording, years and places; AI output is never published unreviewed |
| P-05 | Confidential information from employers | Describing internal systems or metrics from internships | Low | High | Only public information: role, period, technology stack |
| P-06 | Bias in generated text | AI translation or text uses gendered or culturally inappropriate wording, or Kazakh text is weaker than English | Medium | Medium | Manual review of all three languages; neutral professional tone; native-speaker check during user testing |
| P-07 | Account security | Hosting, GitHub or e-mail account taken over, site defaced | Low | High | Unique passwords and 2FA on GitHub and e-mail; InfinityFree password not stored in the repository; no secrets in code (NFR-05) |
| P-08 | Information about other people | Team members' names in project descriptions | Low | Medium | Team members are not named without permission; only "team project" is stated |
| P-09 | Tracking visitors | Third-party analytics or embeds that set cookies | Low | Medium | No analytics, no tracking cookies; fonts self-hosted |

---

## 4. Contact method

Contact is provided by links only (no contact form):

- E-mail: a `mailto:` link to a professional address
- GitHub, LinkedIn, Codeforces: links that open in a new tab with `rel="noopener noreferrer"`

Why this approach:
- No phone number, address or messenger account is exposed.
- No form means no visitor personal data is collected or stored on the site, so the privacy statement can honestly say that the site collects nothing.
- No server-side code is needed on InfinityFree.

### Privacy statement (draft, EN)

> This website does not use cookies, analytics or contact forms and does not collect any data about visitors. Your language choice is saved only in your own browser. Information about me on this site is published by me and limited to what I am comfortable sharing publicly. To contact me, please use e-mail or the professional profiles above.
