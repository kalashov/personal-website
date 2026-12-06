# T8. Deployment, Launch Evidence and Reflection

Project: Personal website (TSIS #01, Software Engineering, KBTU)

---

## 1. Release record

| Item | Value |
|---|---|
| Public URL | https://ramazantrue.infinityfree.io |
| Hosting | InfinityFree free plan, account `if0_43628260`, free subdomain `ramazantrue.infinityfree.io` |
| Repository | https://github.com/kalashov/personal-website |
| Release tag | `v1.0.0` |
| Final commit | see `04_Demo.txt` (the commit the `v1.0.0` tag points to) |
| Launch date | 2026-12-06 |
| Uploaded files | contents of `dist/` (index.html, assets/, avatar.svg, favicon.svg, .htaccess) into `htdocs/` |

## 2. Deployment steps

1. `npm run build` — runs the translation check, then builds `dist/`.
2. `dist/` zipped (including the hidden `.htaccess`) and uploaded with **File Manager → Upload & Unzip** into `htdocs/`.
3. Default InfinityFree files (`index2.html`, placeholder file) deleted from `htdocs/`.
4. HTTPS: the `infinityfree.io` subdomain is covered by InfinityFree's wildcard certificate (ZeroSSL), so no separate certificate was needed.
5. Deployed-site tests run (T6 T-25 … T-27, §3).

## 3. Deployed-site checks

| Check | Result |
|---|---|
| Public DNS for the new subdomain | ✅ Resolves to 185.27.134.104 (local resolver, Cloudflare). Google DNS still returned an old parking IP a few hours after creation (DNS caching, up to 72 h) |
| HTTPS | ✅ Valid certificate; HSTS, CSP, nosniff and Referrer-Policy headers present (T6 T-25) |
| Every page in KZ / RU / EN, assets and fonts | ✅ 18/18 page × language checks; Kazakh fonts loaded; no broken images (T6 T-27) |
| Direct open / refresh of `/education`, unknown page | ✅ Correct page; translated 404 for unknown paths (T6 T-26) |

Screenshots of the live site: `docs/screenshots/live-home-kk.jpg`, `live-education-kk.jpg`, `live-projects-kk.jpg`, `live-404-kk.jpg`; mobile layout (local production build): `local-mobile-home-kk.jpg`.

## 4. Hosting limitations

- **DNS propagation:** a new InfinityFree subdomain can take up to 72 hours to resolve everywhere.
- **SSL:** covered by InfinityFree's wildcard certificate for `*.infinityfree.io`; a custom domain would need its own certificate.
- **Anti-bot check:** InfinityFree first serves a small JavaScript page that sets a `__test` cookie. Browsers pass it automatically, but command-line tools, link checkers and some crawlers see only that page. Search engines may index the site later.
- **No custom HTTP status for client routes:** unknown pages show the translated 404 page but return HTTP 200 (static single-page app on shared hosting).
- **`mod_headers`:** security headers in `.htaccess` are wrapped in `<IfModule>`; if the free plan disables the module, the site still works but without those headers.
- **Free plan limits:** daily hit and CPU limits; no SSH; deployment is manual through the File Manager.

---

## 5. Reflection

When I started, my first real implementation prompt was short and rude: "just build the site according to the requirements". It worked better than it should have, and the reason is everything that happened before it. The AI had already read the assignment PDF and helped me write the requirements with stable IDs: twelve functional requirements, nine non-functional ones and seventeen acceptance criteria. It also had the privacy rules for my content. The short prompt only pointed to that context. The biggest lesson of this project is that the quality of AI output depends much more on the documents it can see than on the wording of a single prompt. I saw the opposite too. When I gave only a few words about myself, the AI kept asking questions. When it was pointed to my old CV site and project folders, it found the facts itself.

A lot changed between the first prompt and the launch. The first version was a plain light design with system fonts. I then asked for a design made with the UI UX Pro Max skill, and later for a modern high-tech style. Each change brought a problem I would not have noticed by looking at screenshots alone. The fonts the skill suggested have no Kazakh letters. The futuristic style is marked by the skill itself as risky for accessibility. The security headers the review agent proposed would have blocked the very fonts that show Kazakh text. Every time, the fix came from checking the real output: the build files, the loaded fonts in the browser, measured contrast ratios.

I verified a lot. Automated browser checks covered navigation, all eighteen page and language combinations, language persistence, layouts at four widths, the mobile menu, focus visibility and behaviour when browser storage is blocked. A script fails the build if the three translation files do not match. A separate AI agent reviewed the code against my requirements, security, accessibility and maintainability. I did not accept everything it said. I accepted eleven findings, corrected one and rejected two with reasons. I also removed invented details from AI-written text, such as a city that was never confirmed, and I kept my phone number off the site even though my old CV showed it.

Some limitations remain. The site depends on JavaScript. Unknown pages return HTTP 200, not 404. On launch day the new subdomain was still spreading through DNS, so some visitors may have seen a parking page for a few hours. My e-mail address contains digits that look like a birth date, and I still need to replace it with a separate professional address. The Kazakh text was reviewed sentence by sentence, but a second native speaker should still read it on the live site.

The next improvement I would make is to remove the dependence on client-side rendering. I would pre-render each page in each language to static HTML, for example `/kk/education`, with the language in the URL. That would make the site readable without JavaScript, give search engines all three languages, return real 404 statuses and let people share a link in a specific language. I would also add a small automated end-to-end test suite that runs the T6 browser checks on every commit, instead of running them by hand from the console.
