# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Shynbulat Kazbek
**Group:** Monday 16:00–19:00
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Claude Code, free for me: my existing access, no purchase, no paid tokens |
| Assistant (tool) | Claude Code (VS Code extension), the same session for planning, code, tests and the review |
| Exact model (with its version, or `not displayed`) | Opus 5.5 (`claude-opus-5-5`) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Plain static HTML + CSS + vanilla JavaScript, no framework, no build step: InfinityFree serves the files as they are |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree free plan, subdomain kazbek-dev.infinityfreeapp.com, HTTPS through InfinityFree's shared certificate for free subdomains |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Recruiters and team leads looking for a DevOps / DevSecOps intern, classmates and teachers at KBTU |
| User goals | Find out in under a minute who I am, what I focus on, which tools I use, see real projects with links, and find a safe way to contact me, in Kazakh, Russian or English |
| Scope | A small static personal site: Home (about + skills), Projects, Contact (links + a validation-only form), a 404 page; three languages with a switch on every page |
| Constraints | Free tools only; InfinityFree static hosting (no build, no Node); deadline 2026-12-11 23:59; no private data; content only from my own answers |
| Risks | Oversharing, copyright of reused parts, false or inflated claims by the AI, biased generated text, a stolen hosting account; see 3.3 |
| Exclusions | No login, no database, no real e-mail sending, no photo, no school name, no grades or documents, no blog or CMS |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The Home page shows my name, a short bio (3rd-year Information Systems student at KBTU, Almaty, focus on DevOps and DevSecOps) |
| FR-02 | The Home page lists my skills in six groups (languages; containers and orchestration; IaC and secrets; CI/CD and quality; messaging and networking; databases) |
| FR-03 | The Projects page lists four real projects with a one-line description and, where public, a link to the repository |
| FR-04 | The Contact page links to my public GitHub, GitLab and LinkedIn profiles |
| FR-05 | The Contact page has a form (name, e-mail, message) that validates input, shows messages in the active language and sends nothing |
| FR-06 | Every page has a kk / ru / en switch; switching keeps the visitor on the same page |
| FR-07 | The chosen language is kept while moving between pages (URL parameter, then the saved choice) |
| FR-08 | Every page sets the html lang attribute, the title, the meta description and the alt texts in the active language |
| FR-09 | Every page has the same navigation (Home, Projects, Contact) with the current page marked |
| FR-10 | An unknown address shows a 404 page with a link back to Home |
| FR-11 | The footer of every page has a short privacy statement |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Every page is usable from 320 px to 1920 px wide: no horizontal scrolling at 360 px, navigation reachable without zoom |
| NFR-02 | Usability | Every page is reachable from every other page in one click; the language switch is visible at the top without scrolling |
| NFR-03 | Accessibility | Semantic landmarks, a skip link, a label for every form field, alt on every image, visible focus, text contrast at least 4.5:1; axe reports 0 violations |
| NFR-04 | Privacy | No student ID, phone, address, grades, documents or photo anywhere in site/ or the URL (checker W3 passes) |
| NFR-05 | Security | Served over HTTPS only; no secrets or credentials in the source; no third-party scripts; the form posts nowhere |
| NFR-06 | Performance, maintainability | Each page with its CSS and JS weighs under 100 KB and makes no external request; all texts live in one file per language (i18n/kk.js, ru.js, en.js) so a change is one edit per language |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a recruiter I want to see who Kazbek is and which tools he uses so that I can decide whether he fits a DevOps internship |
| US-02 | As a Kazakh- or Russian-speaking visitor I want the whole site in my language so that I understand every label and message |
| US-03 | As a visitor I want the language switch to keep me on the page I am reading so that I do not get lost |
| US-04 | As a phone user I want the pages to fit my screen so that I can read them without zooming or side-scrolling |
| US-05 | As a visitor who wants to get in touch I want a clear contact method and a form that tells me what is wrong so that I can reach Kazbek without exposing anything unnecessary |
| US-06 | As a keyboard or screen-reader user I want labelled controls and visible focus so that I can use the whole site |
| US-07 | As a visitor I want to open Kazbek's real projects so that I can check his work myself |
| US-08 | As a visitor who followed a broken link I want a helpful error page so that I can get back to the site |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the Home page | it has loaded | I see the name, the KBTU Information Systems bio, the DevOps / DevSecOps focus and six skill groups |
| AC-02 | US-02 | any page is open in English | I choose Қазақша (or Русский) | navigation, headings, buttons, the title, the meta description and the alt texts are in that language and html lang is kk (or ru) |
| AC-03 | US-03 | I am on the Projects page in Russian | I choose EN | the address is still projects.html and the content is English |
| AC-04 | US-04 | the viewport is 360 px wide | I open any page | there is no horizontal scroll and the navigation and the switch are usable |
| AC-05 | US-05 | I am on the Contact page | I submit with an empty name or an invalid e-mail | an error in the active language appears next to the field and nothing is sent; a valid form shows a notice that the form sends nothing and points to the links |
| AC-06 | US-06 | I use only the keyboard | I press Tab through a page | focus is visible, a skip link comes first, every form field has a label, and axe reports 0 violations |
| AC-07 | US-07 | I am on the Projects page | I open a project link | the public repository opens (HTTP 200) |
| AC-08 | US-08 | the site is deployed | I open an address that does not exist | a 404 page with a link to Home is shown |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Home page: bio and skills | US-01, FR-01, FR-02 | must | 1 | planned for CP3 |
| Projects page with real links | US-07, FR-03 | must | 1 | planned for CP3 |
| Three languages from one text file each, switch that keeps the page | US-02, US-03, FR-06–FR-08 | must | 1 | planned for CP3 |
| Responsive layout | US-04, NFR-01 | must | 1 | planned for CP3 |
| Contact links and a validation-only form | US-05, FR-04, FR-05 | must | 1 | planned for CP3 |
| Accessibility pass (skip link, labels, focus, axe) | US-06, NFR-03 | should | 2 | planned for CP4 |
| 404 page and .htaccess | US-08, FR-10 | should | 2 | planned for CP4 |
| Tests, review, deploy to InfinityFree | NFR-04, NFR-05 | must | 2 | planned for CP4–CP5 |
| Dark theme toggle | none | could | 3 | not planned before the deadline |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | 36def37 | none | Baseline, 11 FR, 6 NFR (seven qualities), 8 stories with AC, backlog in 2 iterations, content inventory, privacy classes, five risks, contact; PR #23 opened |
| CP2 Design | 2026-12-11 | e9fc59c | none | Sitemap, SVG wireframes (desktop, mobile), Mermaid sequence and class diagrams, architecture with the language switch, 3 decisions, reuse = none |
| CP3 Prototype | 2026-12-11 | bd22eb3, 9dd8ec5, d09a9ce | none | Prompt committed first (bd22eb3), first output unchanged (9dd8ec5), then README.md, AGENTS.md and .htaccess for the 404 page (d09a9ce) |
| CP4 Quality | 2026-12-11 | 3d1ec77, c818af1, 367c0e2 | none | Agentic review (15 findings): R-1, R-3, R-10 accepted, R-5 corrected, R-12 rejected (3d1ec77); §6 elements in kk/ru/en, §7 traceability and 17 tests, axe, W3C, link check; ai-evidence with 6 exchanges; AI_USAGE; deploy notes |
| CP5 Launch | 2026-12-11 | aa1b5bd and the final CP5 commit | none | I uploaded site/ to htdocs/ at 23:45; deployed checks T-15, T-16 and §9.2 run on the live site; screenshots in evidence/ (taken by headless Chromium, no address bar); submission.yml; tag tsis-01-release |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: name and bio | yes | yes | yes | My own answers; drafted into three languages with Claude Code; owner: me | My own content |
| Home: skills list | yes | yes | yes | My own answers; owner: me | My own content |
| Projects: four descriptions | yes | yes | yes | My own answers about my own GitLab repositories and course work; owner: me | My own content |
| Contact: GitHub, GitLab, LinkedIn links | yes | yes | yes | My own public profiles; owner: me | My own profiles, published by my choice |
| Contact form labels and validation messages | yes | yes | yes | Written by Claude Code, reviewed by me | My own content |
| Privacy statement and 404 text | yes | yes | yes | Written by Claude Code, reviewed by me | My own content |
| Logo (SK monogram, SVG) | n/a | n/a | n/a | Drawn as SVG code by Claude Code for this site | My own content, no third-party artwork |
| Font | n/a | n/a | n/a | The visitor's system font stack, nothing downloaded | No font file is shipped |
| Photographs | n/a | n/a | n/a | None used | Not applicable |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | A portfolio needs it; it is already on my public profiles |
| University, program, year of study | public | The core of who I am professionally right now |
| City (Almaty) | public | Helps with local internships; no street or district |
| Skills and projects | public | The reason the site exists; all of them are real |
| GitHub, GitLab, LinkedIn links | public | A safe professional contact method |
| School / lyceum | omitted | My choice: not needed for a DevOps portfolio |
| Student ID | omitted | A private identifier (course rule) |
| Phone number and home address | omitted | Private; never published |
| E-mail address | omitted | Avoids spam; the profiles are enough |
| Grades, transcripts, certificates as files | omitted | Private documents (course rule) |
| Photograph | omitted | My choice; nothing requires it |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | The AI or I could add a phone, e-mail, student ID or school name | I classified every detail in 3.2, published only public ones, and the checker W3 scans site/ for IDs and phones |
| Copyright | A copied template, photo, icon or font without a licence | No template, no photos, no icon set, no web font; the logo is SVG code made for this site (4.5) |
| False claims | The AI invents skills, employers, awards or project results | Every skill and project comes from my own list; I removed anything not in it during clean-up (5.2) |
| Bias in generated text | Generated text sounds boastful, or the Kazakh text is weaker than the English | Plain factual wording, the same structure in all three languages, and I review the Kazakh myself (6.2) |
| Account security | Someone takes over the InfinityFree or GitHub account and changes the site | Unique passwords and two-factor where available; no credentials in the repository; the source is backed up in git with a release tag |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact is through my public GitHub, GitLab and LinkedIn profiles, plus a form that only checks the input and sends nothing. No e-mail address, phone or address appears on the site, so nothing private can be scraped, and the form has no backend, so it collects and stores no visitor data.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html)        Home: name, bio, skills (six groups)
├── projects.html     Projects: four real projects, repository links
├── contact.html      Contact: GitHub, GitLab, LinkedIn, validation-only form
└── 404.html          Not found: link back to Home (ErrorDocument in .htaccess)
Every page: header (logo, navigation, kk / ru / en switch), main, footer (privacy statement)
Language: ?lang=kk | ru | en on the same page
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | design/use-case.mmd (a Mermaid sequence diagram: loading a page and switching its language) |
| Structure | component or class | design/component.mmd (a Mermaid class diagram of the pages, scripts, text files and styles) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Four HTML pages share one header, footer and stylesheet; texts are keys (data-i18n) filled from i18n/kk.js, ru.js, en.js by js/i18n.js; js/form.js validates the contact form |
| Navigation | The same header on every page: Home, Projects, Contact, the current page marked with aria-current; every page is one click from every other |
| Language switching | The switch links are relative (?lang=kk), so the browser reloads the same page in the new language; i18n.js picks the language from ?lang, then localStorage, then the browser language, then English, and sets html lang, title, meta description, alt texts and every text |
| Storage | No database and no backend: static files only; the chosen language is kept in the browser's localStorage, nothing is sent to a server |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Plain HTML + CSS + vanilla JS, no framework or build | React / Vite or Bootstrap | Nothing to build or break at upload and a tiny page weight; but I repeat the header in four HTML files by hand |
| 2 | One text file per language, applied by JavaScript on one set of pages | Three copies of every page (/kk/, /ru/, /en/) | A text changes in one place and pages cannot drift apart; but without JavaScript the visitor sees only the English fallback text, and search engines index mainly English |
| 3 | The form only validates and sends nothing | A PHP mail() handler on InfinityFree or a third-party form service | No secrets, no spam, no visitor data stored; but a visitor cannot actually send a message and has to use the profile links |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No template, CSS framework, icon set, web font or JS library: system fonts and my own code only | not applicable |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `9dd8ec5` (the prompt below was committed before it, in `bd22eb3`)

The exact initial prompt (Claude Code wrote it from my answers and from report §2–§4 in the same
session, committed it in the commit before the first output, then generated the site from it):

```text
Build the first version of my personal website into tsis-01/site/ from report.md §2 (FR-01..FR-11,
NFR-01..NFR-06, AC-01..AC-08) and §4 (sitemap, wireframes, architecture). Plain static HTML + CSS +
vanilla JS, no framework, no build, no external requests (InfinityFree static hosting).
Pages: index.html (name, bio, six skill groups), projects.html (four projects), contact.html
(GitHub, GitLab, LinkedIn links + a form name/e-mail/message that only validates and sends nothing),
404.html. Every page: header with logo, navigation (Home, Projects, Contact, aria-current on the
current one) and a kk / ru / en switch made of relative links ?lang=xx so the page is kept; main;
footer with a short privacy statement. Texts only in i18n/kk.js, i18n/ru.js, i18n/en.js
(window.I18N[lang] = {key: text}); HTML carries data-i18n keys with English fallback text;
js/i18n.js picks ?lang, then localStorage, then the browser language, then en, and sets html lang,
document.title, meta description, alt texts and all texts; js/form.js shows validation messages
in the active language. css/style.css mobile-first, readable at 320 px, visible focus, contrast
4.5:1, a skip link. <meta charset="utf-8"> and alt on every image; logo = own SVG monogram "SK".
Content, use exactly and invent nothing: Shynbulat Kazbek; 3rd-year Information Systems student at
KBTU (School of Information Technology and Engineering), Almaty; focused on DevOps and DevSecOps:
automating infrastructure, CI/CD and secure delivery. Skills: Languages: Python, C++, HTML, CSS,
JavaScript. Containers & orchestration: Docker, HashiCorp Nomad, systemd. Infrastructure as Code &
secrets: Terraform, HashiCorp Vault, Consul. CI/CD & quality: GitLab CI/CD, GitLab Runner,
SonarQube. Messaging & networking: Apache Kafka, Traefik. Databases: PostgreSQL. Projects:
postgresql-systemd (PostgreSQL in a container managed as a systemd service on Ubuntu Server,
https://gitlab.com/Kazbekio/postgresql-systemd); ApiCICD (blue-green deployment pipeline with GitLab
CI/CD, https://gitlab.com/Kazbekio/apicicd); GitLab Runner provisioned with Terraform (DevOps
course, no public link); this website (TSIS-01, trilingual static site built with Claude Code).
Links: https://github.com/Kazbekio, https://gitlab.com/Kazbekio,
https://www.linkedin.com/in/казбек-шынбулат-012531320/ (percent-encoded in href). No photo, no
e-mail, no phone, no school name, no student ID.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | A script compared the keys of i18n/kk.js, ru.js, en.js with every data-i18n key in the pages: 50 keys, identical in the three files, none missing, none unused. No unused CSS rule was found by reading style.css; nothing removed |
| Placeholder text | grep for Lorem, ipsum, John Doe, TODO, example: none in site/. The README and AGENTS.md were missing in the first output and were added in d09a9ce |
| Fabricated claims | Compared every sentence with my answers: no invented skill, project, employer or award. One false claim was found later by the review (R-3): the privacy text said "no cookies", but InfinityFree sets a __test cookie; reworded in 3d1ec77 |
| Exposed secrets | Checker W2 (key patterns) passes; no .env, no credentials, no API calls; the form has no endpoint |
| Unnecessary packages | None: no package.json, no npm, no CDN, no framework. Missing piece added instead: .htaccess with ErrorDocument 404 (d09a9ce) |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Menu: Home | navigation | Басты бет | Главная | Home |
| Menu: Projects | navigation | Жобалар | Проекты | Projects |
| Menu: Contact | navigation | Байланыс | Контакты | Contact |
| Skip link | navigation | Негізгі мазмұнға өту | Перейти к содержимому | Skip to content |
| Language switch | navigation | Қазақша | Русский | English |
| Form button | button | Тексеру | Проверить | Check |
| Home button to projects | button | Жобаларды көру | Смотреть проекты | See projects |
| Empty name | validation | Атыңызды енгізіңіз. | Введите имя. | Please enter your name. |
| Wrong e-mail | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Введите корректный адрес электронной почты. | Please enter a valid e-mail address. |
| Short message | validation | Хабарлама кемінде 10 таңбадан тұруы керек. | Сообщение должно содержать не менее 10 символов. | The message must be at least 10 characters long. |
| Title of Projects page | metadata | Жобалар — Shynbulat Kazbek | Проекты — Shynbulat Kazbek | Projects — Shynbulat Kazbek |
| Meta description of Contact | metadata | Shynbulat Kazbek-пен байланысу жолдары: GitHub, GitLab және LinkedIn. | Как связаться с Shynbulat Kazbek: GitHub, GitLab и LinkedIn. | How to contact Shynbulat Kazbek: GitHub, GitLab and LinkedIn. |
| Logo alt text | metadata | SK логотипі | Логотип SK | SK logo |
| Skills heading | content | Дағдылар | Навыки | Skills |
| 404 heading | content | Бет табылмады | Страница не найдена | Page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Claude Code (Opus 5.5) wrote all three files from my English answers. I must read every Kazakh line in i18n/kk.js myself before the defence (I write Kazakh less often than Russian): especially home.bio, skills.g3 "Инфрақұрылым код ретінде және құпиялар", p2.desc, form.note and footer.privacy. My name stays in Latin letters in all three languages, as I gave it |
| How the switch keeps the visitor on the same page | The switch links are relative (?lang=ru), so the browser reloads the current file; js/i18n.js also adds ?lang= to the menu links and saves the choice in localStorage. T-03 and T-04 |
| `lang` attribute per language | js/i18n.js sets html lang to kk, ru or en; each switch link has its own lang and hreflang; T-02 read html lang on 9 page and language pairs |
| UTF-8 and Kazakh letters checked on the deployed site | meta charset utf-8 in every page and AddDefaultCharset UTF-8 in .htaccess; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, і) checked locally in T-02; the deployed check is T-16 |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02 | T-01, T-02 | PASS |
| AC-02 | FR-06, FR-08 | T-02 | PASS |
| AC-03 | FR-06, FR-07 | T-03, T-04 | PASS |
| AC-04 | NFR-01 | T-05 | PASS |
| AC-05 | FR-05 | T-08, T-09, T-10 | PASS |
| AC-06 | NFR-03 | T-11 | PASS |
| AC-07 | FR-03 | T-07 | PASS |
| AC-08 | FR-10 | T-15 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | Navigation | Open index.html?lang=kk, ru, en; read the three menu links and count the skill groups | Menu Home, Projects, Contact with ?lang kept; 6 skill groups and the bio | Menu links index.html?lang=kk, projects.html?lang=kk, contact.html?lang=kk (same for ru, en); 6 groups in each language; bio text in each language | PASS | Local, python3 http.server, headless Chromium 158 driven by a CDP script |
| T-02 | Language switching | For index, projects, contact in kk, ru, en read html lang, title, meta description, h1, menu, logo alt | All in the requested language | 9 of 9 correct, for example projects.kk: lang kk, title "Жобалар — Shynbulat Kazbek", alt "SK логотипі" | PASS | Local, headless Chromium 158 |
| T-03 | Language switching | On projects.html?lang=en click the Russian switch link | Still the Projects page, in Russian | URL /projects.html?lang=ru, lang ru, h1 "Проекты" | PASS | Local, headless Chromium 158 |
| T-04 | Language switching | After T-03 open contact.html without ?lang | The saved Russian is used | lang ru, h1 "Контакты" | PASS | Local, headless Chromium 158 |
| T-05 | Responsive layout | Viewport 360x740 (mobile), index, projects, contact in kk; compare scrollWidth with clientWidth | No horizontal scroll | 360 = 360 on all three pages (after the longer switch names of R-5 too) | PASS | Local, headless Chromium 158, mobile emulation |
| T-06 | Links | A Python script lists every href and src in the four pages and checks the target file exists | No missing file | 37 internal links and assets, 0 missing | PASS | Local files |
| T-07 | Links | Request the two project repository links and the GitHub, GitLab profiles (urllib, browser User-Agent) | HTTP 200 | gitlab.com/Kazbekio/postgresql-systemd 200, gitlab.com/Kazbekio/apicicd 200, github.com/Kazbekio 200, gitlab.com/Kazbekio 200 | PASS | Local machine, internet |
| T-08 | Forms | contact.html?lang=ru, press Проверить with empty fields | Three Russian errors, focus on the first field, nothing sent | "Введите имя.", "Введите корректный адрес электронной почты.", "Сообщение должно содержать не менее 10 символов."; focus on name; aria-invalid true | PASS | Local, headless Chromium 158 |
| T-09 | Forms | Fill name, message, a wrong e-mail, submit; then a valid e-mail, submit | Only the e-mail error; then the notice that nothing is sent | E-mail error only; then "Форма заполнена верно, но она ничего не отправляет...", URL unchanged | PASS | Local, headless Chromium 158 |
| T-10 | Forms, error handling | Submit the filled form with JavaScript off (review R-1) | Nothing reaches the URL | Before 3d1ec77: contact.html?name=Ali&email=a%40b.kz&message=hello+world+123 (defect). After removing the name attributes: contact.html? with no data | PASS | Local, headless Chromium 158, scripts disabled |
| T-11 | Accessibility | axe-core 4.10.2, tags wcag2a, wcag2aa, wcag21a, wcag21aa, on 4 pages x 3 languages | 0 violations | 0 violations on all 12 (18 to 26 passed rules per page) | PASS | Local, headless Chromium 158 |
| T-12 | Browser compatibility | Open projects.html?lang=kk in Google Chrome 159 (--dump-dom) besides Chromium 158; Firefox headless screenshot | Kazakh page in both Chromium-based browsers (Firefox counted separately) | Chrome 159: html lang kk, h1 "Жобалар". Firefox: the headless screenshot produced no file (sandboxed snap), so Firefox is NOT RUN and not part of this PASS | PASS | Local; Chrome 159, Chromium 158 |
| T-13 | Error handling | Open index.html?lang=kk with JavaScript disabled | The page is still readable (English fallback) | lang en, h1 and bio in English, menu works | PASS | Local, headless Chromium 158, scripts disabled |
| T-14 | Accessibility, browser compatibility | W3C Nu HTML checker on the 4 pages, W3C CSS validator on style.css | No errors | 4 of 4 pages: "The document validates", CSS: "Congratulations! No Error Found." | PASS | validator.w3.org/nu and jigsaw.w3.org |
| T-15 | Error handling, deployed | Open https://kazbek-dev.infinityfreeapp.com/no-such-page.html?lang=kk | HTTP 404 and my own 404 page in Kazakh | Status 404; h1 "Бет табылмады", lang kk, styles loaded (ErrorDocument in .htaccess works) | PASS | Deployed site, headless Chromium 158 via CDP, 2026-12-11 23:46 |
| T-16 | Deployed-site | On the live site: index, projects, contact in kk, ru, en; click Русский on projects?lang=en; open contact.html without ?lang; submit the kk form empty, then valid; 360 px on 3 pages; record every response status; open http:// | Everything as locally, over HTTPS | 9 of 9 pages: right lang, title, h1, menu, buttons; switch kept /projects.html?lang=ru; saved ru used; Kazakh errors then the notice, URL unchanged; 360 = 360; 66 responses all 200 or 304; http:// ended on https:// | PASS | Deployed site, headless Chromium 158 via CDP, 2026-12-11 23:46 |
| T-17 | Links | Request the LinkedIn profile link (urllib, browser User-Agent) | HTTP 200 | HTTP 999: LinkedIn refuses automated requests; not yet opened by hand | FAIL | Local machine, internet |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| axe-core 4.10.2 (injected by a CDP script into headless Chromium 158) | WCAG 2.0/2.1 A and AA rules, 4 pages x 3 languages | 0 violations on 12 of 12 |
| W3C Nu HTML checker (validator.w3.org/nu) | index, projects, contact, 404 | valid, 0 errors and 0 warnings |
| W3C CSS validator (jigsaw) | css/style.css | No Error Found |
| Python link check (own script) | 37 internal links and assets, 5 external links | 0 missing; 4 external 200, LinkedIn 999 |
| Lighthouse | performance, best practices | NOT RUN: no npm on this machine (lighthouse needs it) |

```text
$ node tests.mjs  (axe part, after 3d1ec77)
axe all 0 violations, 12 pages
$ curl -s -H "Content-Type: text/html; charset=utf-8" --data-binary @contact.html "https://validator.w3.org/nu/?out=text"
The document validates according to the specified schema(s).
$ for f in index projects contact 404 (out=gnu): no output = no messages
$ curl -s -F "file=@css/style.css;type=text/css" "https://jigsaw.w3.org/css-validator/validator?output=text&profile=css3svg"
Congratulations! No Error Found.
$ python3 linkcheck
internal links/assets checked: 37 missing: 0
200 https://github.com/Kazbekio
200 https://gitlab.com/Kazbekio
200 https://gitlab.com/Kazbekio/apicicd
200 https://gitlab.com/Kazbekio/postgresql-systemd
999 https://www.linkedin.com/in/%D0%BA%D0%B0%D0%B7%D0%B1%D0%B5%D0%BA-%D1%88%D1%8B%D0%BD%D0%B1%D1%83%D0%BB%D0%B0%D1%82-012531320/
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

<!-- TODO(Kazbek): NOT RUN yet. Ask one person (role only, e.g. "a classmate") to: 1) open the public URL on
their phone, 2) switch Қазақша / Русский / English on the Projects page, 3) submit the contact form empty and
with a wrong e-mail, 4) say what was unclear. Write what they tried, what they found, and what you corrected
(or "nothing yet"). Until this row is filled, L11 stays FAIL and is listed in known_fails. -->

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Done | The live site loads over https:// with a verified certificate (curl: "SSL certificate verified via OpenSSL"); opening http://kazbek-dev.infinityfreeapp.com/index.html ended on https:// (T-16); evidence/ssl-panel.png shows the panel |
| Input validation | Done | js/form.js checks name, e-mail pattern and 10+ characters, messages in the active language (T-08, T-09); the fields have no name, so nothing is submitted even without JavaScript (T-10, review R-1) |
| Secret handling | Done | No secret exists: no API, no mail endpoint, no .env; checker W2 finds no key; hosting and GitHub passwords are only in my password manager, never in the repository |
| Authentication (`none`, or the threat model) | none | All content is public on purpose (3.2); private data is omitted, not hidden behind a login, so there is nothing to protect |
| Graceful failure | Done | JavaScript off: English fallback text (T-13); unknown address: 404.html through ErrorDocument in .htaccess (T-15); missing translation key: the English text in the HTML stays |
| Backup of source files | Done | The whole source is in git on GitHub (branch tsis-01, PR #23) and tagged tsis-01-release at launch; the host holds only a copy |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | The prompt in 5.1 quotes FR-01..FR-11, NFR-01..NFR-06, AC-01..AC-08 by ID; the review prompt points to report.md 2.2 and 2.3 |
| Repository map | The review prompt lists every file of site/ by path; site/README.md has a structure map; AGENTS.md tells an assistant where texts and scripts live |
| Constraints | Both prompts state: plain static HTML/CSS/JS, no build, no framework, no external requests, InfinityFree static hosting, invent nothing, no photo, e-mail, phone, school or student ID |
| Relevant files | The generation prompt gave my exact content; the review agent was pointed at the 14 files of site/ and the report sections, read-only |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

Sent by Claude Code to a separate read-only Claude Code subagent (general-purpose, Opus 5.5) on 2026-12-11
at commit d09a9ce; the complete answer (15 findings R-1..R-15) is Exchange 5 in ai-evidence.md.

```text
You are a read-only code reviewer. Do not edit, create or delete any file. Review the static personal
website in /home/nqmvl/se-practice/tsis-01/site/ (index.html, projects.html, contact.html, 404.html,
.htaccess, css/style.css, js/i18n.js, js/form.js, i18n/kk.js, i18n/ru.js, i18n/en.js, img/logo.svg,
README.md, AGENTS.md) against: (1) the requirements and acceptance criteria in
/home/nqmvl/se-practice/tsis-01/report.md sections 2.2 and 2.3 (FR-01..FR-11, NFR-01..NFR-06,
AC-01..AC-08); (2) security (HTTPS-only hosting on InfinityFree, no secrets, no third-party
scripts, the validation-only form, link rel attributes); (3) accessibility (WCAG 2.1 AA: landmarks,
headings, labels, focus, contrast, lang attributes, live regions); (4) maintainability (the
one-file-per-language i18n design, duplication, conventions in AGENTS.md). Constraints: plain static
HTML/CSS/JS, no build, no framework, hosted as static files on InfinityFree. List at least 8
concrete findings, most important first. For each: an ID (R-1, R-2, ...), the file and line or
element, the requirement or quality it affects, what is wrong, and the exact change you suggest.
Say which findings you are unsure about.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | R-1: without JavaScript the form puts name, e-mail and message into the URL | accepted | It breaks NFR-05 and AC-05 ("nothing is sent") | Reproduced first: contact.html?name=Ali&email=a%40b.kz&message=... (T-10); removed the name attributes and read fields by id in 3d1ec77; T-10 now gives contact.html? |
| 2 | R-3: the privacy text "no cookies" may be false on InfinityFree | accepted | A false claim on my own site (3.3) | Headless Chrome on kazbek-dev.infinityfreeapp.com showed document.cookie = __test=... from the host's aes.js check; reworded in kk, ru, en and the HTML fallback in 3d1ec77 |
| 3 | R-10: the first skill group is "Languages" in English but "Programming languages" in kk and ru | accepted | Inconsistent structure, and "Languages" next to the language switch is ambiguous | grep showed en.js "Languages" vs ru.js "Языки программирования"; changed en.js and the index.html fallback in 3d1ec77; T-01 shows "Programming languages" |
| 4 | R-5: add aria-label="Қазақша" etc. to the switch links ҚАЗ / РУС / ENG | corrected | The problem is real, but an aria-label that does not contain the visible text breaks WCAG 2.5.3 (label in name) | Instead I made the full names the visible text (Қазақша, Русский, English), which also matches AC-02; T-05 confirms no horizontal scroll at 360 px with the longer names; axe 0 violations (T-11) |
| 5 | R-12: give the logo alt="" and delete the logo.alt keys | rejected | FR-08 and AC-02 require translated alt texts, and the extra words "SK logo" are a minor redundancy, not a barrier | axe reports no issue with the current alt (T-11); T-02 shows the alt translated in all three languages |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://kazbek-dev.infinityfreeapp.com/ |
| Final commit | 3d1ec77 (the site/ files uploaded; later commits change only the report and evidence) |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: a JavaScript anti-bot check (aes.js, __test cookie) answers before my files, so curl gets exit 56 and link checkers or validators cannot fetch the live pages (Exchange 4); the first visit gets ?i=1 added; no custom SSL certificate on a free subdomain, the host's shared one is used; no HTTP to HTTPS redirect is configured by me |
| Known limitations | Without JavaScript only the English fallback shows (and the host check needs JavaScript anyway); the form sends nothing by design; header and footer are repeated in four pages (Exchange 6); Firefox not tested; LinkedIn link not checked automatically (T-17); Kazakh texts still to be reviewed by me |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en on index, projects, contact: html lang, title, h1, menu and buttons correct; Kazakh letters render (T-16, evidence/lang-kk.png) |
| Every navigation path | PASS | Menu and logo links keep ?lang; the switch kept /projects.html; 404 page links Home (T-15, T-16) |
| Every asset (images, fonts, styles) | PASS | 66 responses on 9 page loads, all 200 or 304: style.css, logo.svg, i18n/*.js, js/*.js; no web fonts used |
| Every form | PASS | Contact form in kk: three Kazakh errors on empty submit, then the "sends nothing" notice; URL unchanged (T-16) |
| Mobile layout | PASS | 360 px: scrollWidth 360 = clientWidth 360 on index, projects, contact in ru (T-16, evidence/launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L11 | The user test with another person (§7.4) is not done yet; I will do it myself, I do not invent it |
| L15 | The reflection (§10) is mine to write without the assistant; not written at the deadline |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

<!-- Left empty on purpose: the reflection is written by me (Shynbulat Kazbek) without the assistant. Until it is here, L15 stays FAIL and is in known_fails. -->
