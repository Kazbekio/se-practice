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
| Target audience | Recruiters and team leads looking for a DevOps intern, classmates and teachers at KBTU |
| User goals | Find out in under a minute who I am, what I focus on, which tools I use, see real projects with links, and find a safe way to contact me, in Kazakh, Russian or English |
| Scope | A small static personal site, three languages with a switch on every page. Since 2026-12-12 (redesign v2): one long Home page (hero, about, skills, projects, contact links), a Contact page with a validation-only form, a 404 page; until then Home, Projects and Contact were separate pages |
| Constraints | Free tools only; InfinityFree static hosting (no build, no Node); deadline 2026-12-11 23:59; no private data; content only from my own answers |
| Risks | Oversharing, copyright of reused parts, false or inflated claims by the AI, biased generated text, a stolen hosting account; see 3.3 |
| Exclusions | No login, no database, no real e-mail sending, no photo, no school name, no grades or documents, no blog or CMS |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The Home page shows my name, a short bio (3rd-year Information Systems student at KBTU, Almaty, focus on DevOps) |
| FR-02 | The Home page lists my skills in six groups (languages; containers and orchestration; IaC and secrets; CI/CD and quality; messaging and networking; databases) |
| FR-03 | The Projects section of the Home page (the Projects page until 2026-12-12) lists four real projects with a one-line description and, where public, a link to the repository |
| FR-04 | The Contact section of the Home page and the Contact page link to my public GitHub, GitLab, LinkedIn and Telegram profiles |
| FR-05 | The Contact page has a form (name, e-mail, message) that validates input, shows messages in the active language and sends nothing |
| FR-06 | Every page has a kk / ru / en switch; switching keeps the visitor on the same page and, on the Home page, the same section |
| FR-07 | The chosen language is kept while moving between pages (URL parameter, then the saved choice) |
| FR-08 | Every page sets the html lang attribute, the title, the meta description and the alt texts in the active language |
| FR-09 | Every page has the same navigation (About, Skills, Projects, Contact; on the Home page in-page anchors with the current section marked) |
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
| NFR-06 | Performance, maintainability | No page makes a request to another site; contact.html and 404.html with their CSS and JS weigh under 100 KB uncompressed; index.html about 210 KB since 2026-12-12, of which React is about 142 KB (before React the limit was 100 KB for every page); the texts live in one file per language (i18n/kk.js, ru.js, en.js) |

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
| AC-01 | US-01 | I open the Home page | it has loaded | I see the name, the KBTU Information Systems bio, the DevOps focus and six skill groups |
| AC-02 | US-02 | any page is open in English | I choose Қазақша (or Русский) | navigation, headings, buttons, the title, the meta description and the alt texts are in that language and html lang is kk (or ru) |
| AC-03 | US-03 | I am reading the Projects section in Russian (until 2026-12-12: the Projects page) | I choose English | I stay at the same section (index.html?lang=en#projects; before: projects.html) and the content is English |
| AC-04 | US-04 | the viewport is 360 px wide | I open any page | there is no horizontal scroll and the navigation and the switch are usable |
| AC-05 | US-05 | I am on the Contact page | I submit with an empty name or an invalid e-mail | an error in the active language appears next to the field and nothing is sent; a valid form shows a notice that the form sends nothing and points to the links |
| AC-06 | US-06 | I use only the keyboard | I press Tab through a page | focus is visible, a skip link comes first, every form field has a label, and axe reports 0 violations |
| AC-07 | US-07 | I am at the Projects section | I open a project link | the public repository opens (HTTP 200) |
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
| Dark theme toggle | none | could | 3 | done after the deadline: 2026-12-12 (redesign v1), working button with aria-pressed in redesign v2 |
| Redesign v2: single page, DevOps focus, light theme, animated pipeline | US-01, US-03, US-04, FR-01, FR-03, FR-06, FR-09 | could | 4 | done 2026-12-12, after the deadline |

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
| After submission: redesign | 2026-12-12 | the commit "tsis-01: redesign + contacts" | none | Telegram added to the public contacts; T-17 and the user test (7.4) recorded; redesign of site/ (dark/light themes, Tektur + IBM Plex Mono, Tabler Icons, terminal hero, pipeline strip, infrastructure map, deployment cards, contact cards, scroll reveal); tests T-18..T-25. Pushed after the deadline; the tag tsis-01-release still marks the submitted state |
| After submission: redesign v2 | 2026-12-12 | the commit "tsis-01: redesign v2 — single page, DevOps focus" | none | The live site showed the v1 redesign unstyled: css/, fonts/ and i18n/ were missing on the host (404 for style.css, the font and i18n/*.js; js/ and img/ were there). Redesign v2: positioned as DevOps only (the second, security focus removed from every text, title and meta description of the site); Home and Projects merged into one long page with anchors and an active-section highlight; projects.html redirected by .htaccess; terminal block removed; light theme by default, Onest font, animated SVG pipeline in the hero, dark theme fixed (button with aria-pressed, applied before paint); language names in their own language with translate="no"; ?v= on CSS and JS links against the host's 30-day cache; tests T-26..T-36. The tag tsis-01-release still marks the submitted state |
| After submission: cache and translation fix | 2026-12-12 | the commit "tsis-01: fix stale cached pages and browser translation" | none | After I uploaded v2, "Write to me" opened the old contact page and Қазақша seemed to do nothing. Cause 1: the host sends pages with Cache-Control max-age=2592000, so my browser kept the contact page of 3d1ec77 (T-38). Cause 2: my browser's built-in translator was on and turned every page, Kazakh included, into Russian. Fix: .htaccess sends Cache-Control no-cache for .html; every page has translate="no" (and the notranslate class and meta). Tests T-37..T-39 |
| After submission: React and architecture | 2026-12-12 | the commit "tsis-01: React projects board, rendering notes, UML images, architecture iframe" | none | Projects section rendered by React 18.3.1 (filter, count) over the static cards; language switch without a reload; UML sources updated to the current structure and rendered to SVG; design.html shown in a sandboxed iframe in the new Architecture section; "RENDERING:" comments and README section. Tests T-40..T-43 |
| After submission: Architecture section removed | 2026-12-12 | the commit "tsis-01: remove the Architecture section, UML stays in design/" | none | I decided the section was unnecessary: the UML diagrams in design/ on GitHub are enough. Removed the menu item, the section with the iframe, design.html and site/img/diagrams/; components.svg updated to match. Test T-44 |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home: name and bio | yes | yes | yes | My own answers; drafted into three languages with Claude Code; owner: me | My own content |
| Home: skills list | yes | yes | yes | My own answers; owner: me | My own content |
| Home: hero headline, sub-text, "Currently" card, about stats (redesign v2) | yes | yes | yes | Drafted by Claude Code from my answers and the wording I gave in my request ("DevOps · Almaty", "Building pipelines and infrastructure that just work.", "Currently: DevOps course @ KBTU"); owner: me | My own content |
| Projects: four descriptions (a section of Home since 2026-12-12) | yes | yes | yes | My own answers about my own GitLab repositories and course work; owner: me | My own content |
| Contact: GitHub, GitLab, LinkedIn, Telegram links | yes | yes | yes | My own public profiles and my Telegram @Ow_ek; owner: me | My own profiles, published by my choice |
| Contact form labels and validation messages | yes | yes | yes | Written by Claude Code, reviewed by me | My own content |
| Privacy statement and 404 text | yes | yes | yes | Written by Claude Code, reviewed by me | My own content |
| Logo (SK monogram, SVG; recoloured deep green in redesign v2) | n/a | n/a | n/a | Drawn as SVG code by Claude Code for this site | My own content, no third-party artwork |
| Font: Onest 400, 600, 800 (since redesign v2; Tektur and IBM Plex Mono before) | n/a | n/a | n/a | The Onest Project Authors; fontsource woff2 builds (latin, cyrillic, cyrillic-ext), self-hosted in site/fonts/ | SIL Open Font License 1.1 (site/fonts/OFL-Onest.txt) |
| Icons: GitHub, GitLab, LinkedIn, Telegram, sun, moon, menu, close, arrows, code, box, stack, git-merge, network, database (16) | n/a | n/a | n/a | Tabler Icons 3.57.0 by Paweł Kuna, self-hosted in site/img/icons/ | MIT (site/img/icons/LICENSE-tabler-icons.txt) |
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
| Telegram username (@Ow_ek) | public | My choice (2026-12-12): a direct, professional way to reach me that shows no phone number |
| Grades, transcripts, certificates as files | omitted | Private documents (course rule) |
| Photograph | omitted | My choice; nothing requires it |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | The AI or I could add a phone, e-mail, student ID or school name | I classified every detail in 3.2, published only public ones, and the checker W3 scans site/ for IDs and phones |
| Copyright | A copied template, photo, icon or font without a licence | No template and no photos; the logo and the hero diagram are SVG code made for this site; the only reused parts are the Onest font (OFL 1.1) and Tabler Icons (MIT), with their licence files shipped in site/ (4.5) |
| False claims | The AI invents skills, employers, awards or project results | Every skill and project comes from my own list; I removed anything not in it during clean-up (5.2) |
| Bias in generated text | Generated text sounds boastful, or the Kazakh text is weaker than the English | Plain factual wording, the same structure in all three languages, and I review the Kazakh myself (6.2) |
| Account security | Someone takes over the InfinityFree or GitHub account and changes the site | Unique passwords and two-factor where available; no credentials in the repository; the source is backed up in git with a release tag |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

Contact is through my public GitHub, GitLab, LinkedIn and Telegram (@Ow_ek) profiles, plus a form that only checks the input and sends nothing. No e-mail address, phone or address appears on the site (the Telegram username shows no phone number), so nothing private can be scraped, and the form has no backend, so it collects and stores no visitor data.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html)        One long page (since redesign v2, 2026-12-12):
│   #top                hero: headline, sub-text, animated pipeline diagram, "Currently" card
│   #about              about me + stat chips
│   #skills             six skill groups as cards
│   #projects           four real projects, repository links
│   #contact            GitHub, GitLab, LinkedIn, Telegram + link to the form
├── contact.html      Contact page: the same links + the validation-only form
├── 404.html          Not found: link back to Home (ErrorDocument in .htaccess)
└── projects.html     removed; .htaccess answers 301 to /index.html#projects (keeps ?lang)
Every page: header (logo, menu, kk / ru / en switch, theme button, "Write to me"), main, footer (privacy statement)
Language: ?lang=kk | ru | en on the same page and section
```

The wireframes below are from CP2 (three pages); redesign v2 merged Home and Projects as in the sitemap above. The diagrams in 4.2 were updated on 2026-12-12.

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.svg |
| Mobile | design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | use-case or sequence | design/use-case.mmd, image design/use-case.svg (a Mermaid sequence diagram: loading a page, React rendering the projects, switching the language) |
| Structure | component or class | design/component.mmd, image design/components.svg (Mermaid class notation used for the components: pages, scripts, text files, the React part) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Since redesign v2: index.html is one page of sections (hero, about, skills, projects, contact); contact.html holds the form; 404.html. The three pages share one header and footer; texts are keys (data-i18n) filled from i18n/kk.js, ru.js, en.js by js/i18n.js. A small inline script in head applies the saved theme before the first paint; js/ui.js runs the theme button, mobile menu, sticky header, active-section highlight and scroll reveal; js/form.js validates the form. js/projects-react.js is a React 18 island: it replaces the static project cards in #projects with the ProjectsBoard component (filter and language state); without JavaScript or vendor/ the static cards stay. If ui.js does not load, the page drops the js class and shows everything |
| Navigation | The same header on every page: About, Skills, Projects, Contact. On index.html they are in-page anchors with smooth scrolling and the section being read marked (class active, aria-current); on the other pages they point to index.html?lang=..#section. On screens under 64rem the menu and the language switch fold behind a menu button (aria-expanded, Esc closes) |
| Language switching | The switch links are relative (?lang=kk), so they work as normal links; since 2026-12-12 i18n.js handles the click without a reload: it changes the address, applies the texts and fires i18n:change, on which React updates; on the Home page ui.js adds the section being read (#projects), so the visitor stays there. i18n.js picks the language from ?lang, then localStorage, then the browser language, then English, and sets html lang, title, meta description, alt texts and every text. The switch shows each language in its own name and has translate="no", so browser auto-translation does not rename it |
| Storage | No database and no backend: static files only; the chosen language and theme are kept in the browser's localStorage, nothing is sent to a server |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Plain HTML + CSS + vanilla JS, no framework or build | React / Vite or Bootstrap | Nothing to build or break at upload and a tiny page weight; but I repeat the header in every HTML file by hand. Since 2026-12-12 one section uses React, see 9 |
| 2 | One text file per language, applied by JavaScript on one set of pages | Three copies of every page (/kk/, /ru/, /en/) | A text changes in one place and pages cannot drift apart; but without JavaScript the visitor sees only the English fallback text, and search engines index mainly English |
| 3 | The form only validates and sends nothing | A PHP mail() handler on InfinityFree or a third-party form service | No secrets, no spam, no visitor data stored; but a visitor cannot actually send a message and has to use the profile links |
| 4 | One self-hosted OFL font, Onest 400/600/800, latin + cyrillic + cyrillic-ext subsets (redesign v2; Tektur + IBM Plex Mono in v1) | Google Fonts CDN, or Manrope | No external request; Onest draws ә ғ қ ң ө ұ ү һ і in all three weights (T-30), Manrope lacks ә ғ қ ң ұ; costs about 87 KB of fonts, of which a page loads only the subsets it uses |
| 5 | Light theme by default (redesign v2), a remembered dark theme applied by an inline head script before the first paint; motion only without prefers-reduced-motion | Dark by default (v1), or a single theme | Matches the clean light style I asked for and avoids a theme flash; two colour sets to keep readable (axe on both, T-31) |
| 6 | One long Home page with anchors instead of separate Home and Projects pages; contact.html kept as its own page for the form | Fold the form into the Home page as a last section | The Home page reads top to bottom and the contact banner stays short; the form, which sends nothing, does not lengthen it. Old projects.html links get a 301 to #projects |
| 7 | ?v=20261212v2 on every CSS and JS link | No version, or renamed files | The host sends JS with a 30-day cache; a new version number makes browsers fetch the new files after an upload |
| 8 | Pages are sent with Cache-Control no-cache and marked translate="no" | Leave the host's 30-day page cache; let browsers machine-translate | After an upload every visitor gets the current page (one extra 304 request per page), and the browser translator cannot override the language switch or turn my name into Cyrillic; but a visitor who reads none of kk / ru / en cannot machine-translate the site |
| 9 | React 18 only for the projects board, vendored UMD files, React.createElement, static cards kept as fallback | Vanilla JS filter; a Vite + JSX app for the whole site | Shows components and state without a build step, and the page still works without JavaScript; but about 142 KB more JavaScript for four cards, and the cards exist twice (HTML and data array) |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| Onest 400, 600, 800 (font, since redesign v2) | All text | SIL Open Font License 1.1, site/fonts/OFL-Onest.txt |
| Tabler Icons 3.57.0 (16 SVG icons) | Contact pills, theme and menu buttons, skill cards, arrows | MIT, site/img/icons/LICENSE-tabler-icons.txt |
| React 18.3.1 and ReactDOM 18.3.1 (production UMD builds) | Projects board (js/projects-react.js) | MIT, site/vendor/LICENSE-react.txt |
| Tektur 600, IBM Plex Mono 400 (fonts) | Redesign v1 only, removed in v2 | SIL Open Font License 1.1 (removed with the fonts) |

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
| Menu: About | navigation | Мен туралы | Обо мне | About |
| Menu: Skills | navigation | Дағдылар | Навыки | Skills |
| Menu: Projects | navigation | Жобалар | Проекты | Projects |
| Menu: Contact | navigation | Байланыс | Контакты | Contact |
| Skip link | navigation | Негізгі мазмұнға өту | Перейти к содержимому | Skip to content |
| Language switch | navigation | Қазақша | Русский | English |
| Form button | button | Тексеру | Проверить | Check |
| Home button to projects | button | Жобаларды көру | Смотреть проекты | View projects |
| Header button to the form | button | Маған жазу | Написать мне | Write to me |
| Empty name | validation | Атыңызды енгізіңіз. | Введите имя. | Please enter your name. |
| Wrong e-mail | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Введите корректный адрес электронной почты. | Please enter a valid e-mail address. |
| Short message | validation | Хабарлама кемінде 10 таңбадан тұруы керек. | Сообщение должно содержать не менее 10 символов. | The message must be at least 10 characters long. |
| Title of Home page | metadata | Shynbulat Kazbek — DevOps | Shynbulat Kazbek — DevOps | Shynbulat Kazbek — DevOps |
| Meta description of Contact | metadata | Shynbulat Kazbek-пен байланысу жолдары: GitHub, GitLab, LinkedIn және Telegram. | Как связаться с Shynbulat Kazbek: GitHub, GitLab, LinkedIn и Telegram. | How to contact Shynbulat Kazbek: GitHub, GitLab, LinkedIn and Telegram. |
| Logo alt text | metadata | SK логотипі | Логотип SK | SK logo |
| Theme button (accessible name, aria-pressed) | button | Қараңғы тақырып | Тёмная тема | Dark theme |
| Menu button (accessible name, under 64rem) | button | Мәзір | Меню | Menu |
| Hero headline | content | Ақаусыз жұмыс істейтін пайплайндар мен инфрақұрылым құрамын. | Строю пайплайны и инфраструктуру, которые просто работают. | Building pipelines and infrastructure that just work. |
| Skills heading | content | Мен жұмыс істейтін құралдар | Инструменты, с которыми я работаю | Tools I work with |
| 404 heading | content | Бет табылмады | Страница не найдена | Page not found |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Claude Code (Opus 5.5) wrote all three files from my English answers. I must read every Kazakh line in i18n/kk.js myself before the defence (I write Kazakh less often than Russian): especially home.bio, skills.g3 "Инфрақұрылым код ретінде және құпиялар", p2.desc, form.note and footer.privacy. My name stays in Latin letters in all three languages, as I gave it. New Kazakh lines from the 2026-12-12 redesign that I must confirm: hero.role, pipe.build "құрастыру", pipe.secure "қорғау", pipe.deploy "орналастыру", about.p2, about.p3, skills.h2, skills.hint, use.course, use.devops, badge.repo, badge.live "іске қосылған", p1.learn..p4.learn, link.github, theme.toLight, theme.toDark, the new footer.privacy. Redesign v2 (2026-12-12) replaced most Home keys; new Kazakh lines I must confirm: hero.eyebrow, hero.h1 "Ақаусыз жұмыс істейтін пайплайндар мен инфрақұрылым құрамын.", hero.sub, hero.diagram, hero.node4 "Деплой", hero.nowTitle, hero.nowText, about.p1, about.p2, about.p3 ("бақылау (observability)"), about.stat1, skills.h2, skills.intro, projects.h2, contact.h2 "Сөйлесейік", contact.text, contact.formLink, cta.header "Маған жазу", theme.dark, nav.menu, desc.home; added with React: board.*. The v1 keys hero.role, pipe.*, use.*, skills.hint, theme.toLight, theme.toDark, home.bio, title.projects and desc.projects are gone |
| How the switch keeps the visitor on the same page | The switch links are relative (?lang=ru), so they always point to the current file; since 2026-12-12 js/i18n.js applies the language without a reload; on the Home page js/ui.js adds the section being read (?lang=ru#projects); js/i18n.js adds ?lang= to links to other pages (index.html?lang=ru#about) and saves the choice in localStorage. T-03, T-04 (v1), T-29 (v2), T-41 |
| `lang` attribute per language | js/i18n.js sets html lang to kk, ru or en; each switch link has its own lang and hreflang; T-02 read html lang on 9 page and language pairs. Since 2026-12-12 html also has translate="no", so browser auto-translation does not replace the chosen language |
| UTF-8 and Kazakh letters checked on the deployed site | meta charset utf-8 in every page and AddDefaultCharset UTF-8 in .htaccess; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, і) checked locally in T-02; the deployed check is T-16 |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-02 | T-01, T-02, T-26 | PASS |
| AC-02 | FR-06, FR-08 | T-02 | PASS |
| AC-03 | FR-06, FR-07 | T-03, T-04 (v1), T-29 (v2), T-41 | PASS |
| AC-04 | NFR-01 | T-05, T-26, T-28 | PASS |
| AC-05 | FR-05 | T-08, T-09, T-10 | PASS |
| AC-06 | NFR-03 | T-11, T-31, T-32 | PASS |
| AC-07 | FR-03 | T-07 | PASS |
| AC-08 | FR-10 | T-15, T-34 | PASS |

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
| T-17 | Links | Open the LinkedIn profile link | The profile opens | Manual browser check by me; automated request got HTTP 999 (LinkedIn blocks bots) | PASS | My browser; urllib for the automated request |
| T-18 | Responsive layout | Redesign: 4 pages x 3 languages x 2 themes at 1280 px and 360 px, scroll the whole page, compare scrollWidth with clientWidth and count .reveal blocks not shown | No horizontal scroll, every block revealed | 48 of 48: scrollWidth = clientWidth, 0 hidden blocks | PASS | Local, headless Chromium 158 via CDP, 2026-12-12 |
| T-19 | Accessibility | Redesign: axe-core 4.10.2 (wcag2a, wcag2aa, wcag21a, wcag21aa) on 4 pages x 3 languages x dark and light | 0 violations | 0 violations in 24 of 24 runs | PASS | Local, headless Chromium 158 |
| T-20 | Accessibility | Emulate prefers-reduced-motion: reduce; open index | No animation, no typing, all content visible | pipeline animation-name none, no typed span, role line printed at once, 0 hidden blocks, About opacity 1 | PASS | Local, headless Chromium 158 |
| T-21 | Navigation | Dark index?lang=ru: press the theme button, then open projects?lang=kk | Light theme kept across pages; button name in the page language | dark, "Включить светлую тему" → light, "Включить тёмную тему", saved light → on projects: light, "Қараңғы тақырыпқа ауысу" | PASS | Local, headless Chromium 158 |
| T-22 | Language switching | Check ә ғ қ ң ө ұ ү һ і Ж я in each heading and mono font (canvas width with two different fallbacks) | Every letter drawn by the site fonts | First pair Unbounded + JetBrains Mono: ә ғ қ ң ө ұ ү һ missing (defect, fonts replaced); Tektur + IBM Plex Mono: all letters present | PASS | Local, headless Chromium 158 |
| T-23 | Error handling | Redesign: open index?lang=kk with JavaScript disabled | Content visible, theme button hidden, dark theme | lang en fallback, About opacity 1, theme button display none, dark theme, role line in English | PASS | Local, headless Chromium 158, scripts disabled |
| T-24 | Responsive layout | 360 px, kk: focus the chips JavaScript, systemd, PostgreSQL | The "where I used it" line appears inside the screen | "Осы сайт", "postgresql-systemd жобасы": tooltip from x=61 to x=327 of 360, scrollWidth 360 | PASS | Local, headless Chromium 158 with focus emulation |
| T-25 | Browser compatibility | Redesign: W3C Nu checker on 4 pages, W3C CSS validator on style.css | No errors | HTML: 4 of 4 "The document validates". CSS: 1 error, line 116 "Property mask doesn't exist" (the CSS Masking mask shorthand, used for the icons, is unknown to this validator) | FAIL | validator.w3.org/nu, jigsaw.w3.org |
| T-26 | Responsive layout | Redesign v2: index, contact, 404 x kk, ru, en x light, dark at 1280 px and 360 px; scroll the whole page; record console errors, failed or 4xx requests, scrollWidth vs clientWidth, hidden .reveal blocks, html lang, theme, the removed security-focus label in the DOM | Language and theme applied, no horizontal scroll, every block shown, 0 errors, 0 failed requests, no security-focus label | 36 of 36 page loads as expected; 849 responses, 0 failed, 0 console errors | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-27 | Navigation | index.html?lang=ru with no saved theme: click the theme button with a real mouse event; open contact.html?lang=kk; click it again | Light → dark with aria-pressed true and the choice saved; kept on the next page with a Kazakh name; back to light | light, aria-pressed false, name "Тёмная тема", background rgb(246,248,246) → dark, aria-pressed true, rgb(11,19,16), saved dark → contact kk: dark, pressed true, "Қараңғы тақырып" → light, saved light. The inline head script comes before body, so the theme is set before the first paint | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-28 | Navigation | Click About, Skills, Projects, Contact in the menu: 1280 px en; 360 px kk through the menu button; then Esc with the menu open | Each click scrolls to its section under the sticky header, the link is marked active, the mobile menu opens (aria-expanded true) and closes after the click; Esc closes it and returns focus | All 8 clicks scrolled, section top 96 px (scroll-padding) and link active; Contact at 1280 px ends at the page bottom; menu aria-expanded true and nav shown before each click, false after; Esc: closed, focus on the menu button. First run found a defect: the header shrank by 14 px when scrolled, so a section stopped at 82 px; fixed (constant header height), rerun PASS | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-29 | Language switching | index.html?lang=en, scroll to Projects, click Қазақша; on contact.html?lang=ru read the menu links, click English | ?lang=kk#projects, Kazakh, still at Projects; menu links to index.html?lang=ru#section; contact stays contact | URL ?lang=kk#projects, lang kk, Projects top 96 px, h2 "Менің жобаларым"; switch names Қазақша / Русский / English with translate="no"; contact links index.html?lang=ru#about … #contact; after English: /contact.html?lang=en | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-30 | Language switching | Canvas width test of ә ғ қ ң ө ұ ү һ і and their capitals in Onest 400, 600, 800 (serif vs monospace fallback) | Every letter drawn by Onest | 400, 600, 800: none missing | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-31 | Accessibility | axe-core 4.10.2 (wcag2a, wcag2aa, wcag21a, wcag21aa) on index, contact, 404 x 3 languages x light, dark at 1280 px and 360 px, after scrolling | 0 violations | 36 of 36 runs, 0 violations | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-32 | Accessibility | Tab through the header with focus emulation; then emulate prefers-reduced-motion: reduce on index | Visible focus ring; no animation, all content visible, no smooth scroll | skip link, logo, menu links: outline solid 3px; reduced motion: pipeline and card animation none, h1 opacity 1, 0 hidden blocks, scroll-behavior auto | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-33 | Error handling | index.html?lang=kk with JavaScript disabled at 1280 and 360 px; then with js/ui.js blocked (the failure seen on the live site) | Content visible without JavaScript and without ui.js; menu and switch reachable | No JS: no js class, 0 hidden blocks, menu and language switch shown, menu and theme buttons hidden, no horizontal scroll (English fallback text, as designed). ui.js blocked: js class removed at load, 0 hidden blocks, menu shown, lang ru applied | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-34 | Error handling | Apache httpd 2.4 (Docker, AllowOverride All, mod_rewrite) serving site/: request projects.html, projects.html?lang=kk, a missing nested path, and the assets; open them in Chromium | 301 to /index.html(?lang=kk)#projects; the styled 404 page with no failed asset | projects.html → 301 /index.html#projects; ?lang=kk → 301 /index.html?lang=kk#projects (landed at Projects, lang kk); /deep/folder/no-such-page.html?lang=ru → 404 page in Russian with Onest and styles, 0 failed sub-resources; style.css text/css, woff2 font/woff2, i18n js text/javascript, svg image/svg+xml | PASS | Local, httpd:2.4-alpine in Docker, headless Chromium 158 |
| T-35 | Browser compatibility | Redesign v2: W3C Nu checker on index, contact, 404; W3C CSS validator (css3svg) on style.css | No errors | HTML: 0 messages on 3 of 3. CSS: valid, 0 errors, 23 warnings (CSS variables not checked, vendor prefixes, deprecated clip in .sr-only) | PASS | validator.w3.org/nu, jigsaw.w3.org, 2026-12-12 |
| T-36 | Forms | contact.html?lang=kk: submit empty, then a valid form; record network requests after submit | Three Kazakh errors, focus on the first field; then the "sends nothing" notice; no request | Errors "Атыңызды енгізіңіз.", "Дұрыс электрондық пошта мекенжайын енгізіңіз.", "Хабарлама кемінде 10 таңбадан тұруы керек.", focus on name; notice shown; URL unchanged; 0 requests | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-37 | Deployed-site | Live site after my upload of the v2 files (commit efcaf51), fresh Chromium profile: open index?lang=en, index?lang=kk, contact?lang=en, contact?lang=kk, projects.html?lang=ru, /no-such-page.html; record every response | Current v2 pages in each language, redirect and 404 work, no 404 on css, js, fonts | index?lang=kk: lang kk, h1 "Ақаусыз жұмыс істейтін пайплайндар мен инфрақұрылым құрамын.", switch on Қазақша; contact en and kk: v2 page with ui.js; projects.html?lang=ru → /index.html?lang=ru#projects, h1 in Russian; /no-such-page.html → 404 page in Russian; every css, js, i18n, font and icon 200 or 304 | PASS | https://kazbek-dev.infinityfreeapp.com/, headless Chromium 158, 2026-12-12 |
| T-38 | Deployed-site | Read the cache headers of the live pages; compare with my report that "Write to me" opened the old contact page in my browser | Pages are revalidated after an upload | Every page: Cache-Control max-age=2592000, public, proxy-revalidate, Expires Sun, 10 Jan 2027, so a browser that opened contact.html?lang=.. before keeps the 3d1ec77 copy (and its old style.css) without asking the server. Defect; fixed in .htaccess (T-39), to be re-checked on the live site | FAIL | https://kazbek-dev.infinityfreeapp.com/, headless Chromium 158, 2026-12-12 |
| T-39 | Error handling | Apache httpd 2.4 in Docker with the new .htaccess: headers of /, index.html?lang=kk, contact.html?lang=en, 404.html, a missing page, projects.html, style.css, ui.js | Pages and the 404 answer Cache-Control no-cache; CSS and JS keep their caching; redirect unchanged | /, index, contact, 404.html and the 404 answer: Cache-Control no-cache; style.css and ui.js: no header added; projects.html?lang=ru → 301 /index.html?lang=ru#projects. Rerun of v2test.mjs after adding translate="no": 15 of 15 PASS; W3C Nu: 0 messages on 3 pages | PASS | Local, httpd:2.4-alpine in Docker, headless Chromium 158 |
| T-40 | Responsive layout | index, contact, 404, design x kk, ru, en x light, dark x 1280, 360 px: scroll, record console errors, failed requests, scrollWidth; axe-core 4.10.2 on each; header at 1024 to 1920 px | React board and both diagrams shown, no errors, no horizontal scroll, 0 axe violations | First run 40 of 48: the iframe also showed the English block for kk and ru, and the menu wrapped to two lines; both fixed in style.css. Rerun: 48 of 48 loads, axe 0 violations in 48 of 48, header on one line; W3C Nu: 0 messages on 4 pages | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-41 | Language switching | Filter CI/CD, click Қазақша; in Architecture change theme and language; press Back | The board re-renders in Kazakh without a reload and keeps the filter; the iframe follows language and theme | Same page instance, ?lang=kk#projects, 2 cards, "Көрсетілген: 2 / 4", section stayed at 96 px; iframe kk, then dark, then ru; Back returned to kk | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-42 | Navigation | Click every filter; click the five menu anchors at 1280 px and through the mobile menu at 360 px | CI/CD 2, IaC 1, Containers 1, Web 1, All 4 cards with a matching count; each anchor scrolls and is marked | As expected, count and cards match for all five filters; 10 of 10 anchors | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-43 | Error handling | index with JavaScript disabled (1280, 360 px); index with vendor/ blocked | Static project cards stay visible | 4 cards visible in both cases, in Russian with vendor/ blocked (?lang=ru), no horizontal scroll | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |
| T-44 | Responsive layout | After removing the Architecture section: index, contact, 404 x kk, ru, en x light, dark x 1280, 360 px with axe-core 4.10.2; rerun of the filter, language switch, Back, anchor, form, no-JS and blocked vendor/ checks | No trace of the section, no errors, no horizontal scroll, 0 axe violations, everything else works as before | 36 of 36 loads, axe 0 violations in 36 of 36; all reruns passed, 8 of 8 anchors, header on one line from 1024 to 1920 px; W3C Nu: 0 messages on 3 pages | PASS | Local, python3 http.server, headless Chromium 158 via CDP, 2026-12-12 |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| axe-core 4.10.2 (injected by a CDP script into headless Chromium 158) | WCAG 2.0/2.1 A and AA rules, 4 pages x 3 languages | 0 violations on 12 of 12 |
| W3C Nu HTML checker (validator.w3.org/nu) | index, projects, contact, 404 | valid, 0 errors and 0 warnings |
| W3C CSS validator (jigsaw) | css/style.css | No Error Found |
| Python link check (own script) | 37 internal links and assets, 5 external links | 0 missing; 4 external 200, LinkedIn 999 |
| Lighthouse | performance, best practices | NOT RUN: no npm on this machine (lighthouse needs it) |
| axe-core 4.10.2, redesign (2026-12-12) | 4 pages x 3 languages x dark, light | 0 violations in 24 of 24 runs (T-19) |
| W3C Nu + CSS validator, redesign | 4 pages, style.css | HTML valid; CSS 1 error: mask property unknown to the validator (T-25) |
| axe-core 4.10.2, redesign v2 | 3 pages x 3 languages x light, dark x 1280, 360 px | 0 violations in 36 of 36 runs (T-31) |
| W3C Nu + CSS validator, redesign v2 | index, contact, 404, style.css | HTML 0 messages; CSS valid, 0 errors, 23 warnings (T-35) |
| Own CDP script v2test.mjs (raw output kept in the session scratchpad) | matrix, theme, anchors, language, glyphs, axe, focus, reduced motion, no-JS, ui.js blocked | 15 of 15 checks PASS on the second run (T-26..T-33) |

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
| A friend | On their own device, on the live site: clicked through the buttons, the pages and the language switch | Everything worked, no problems | Nothing: no problem was reported |

The friend tested the live site before the 2026-12-12 redesigns were uploaded, so neither redesign v1 nor v2 has had a user test yet.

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
| Final commit | 3d1ec77 (the site/ files uploaded at launch; tag tsis-01-release = c1710b4). After the deadline: redesign v1 in "tsis-01: redesign + contacts" (its upload was incomplete: css/, fonts/, i18n/ missing on the host), redesign v2 in "tsis-01: redesign v2 — single page, DevOps focus" (uploaded 2026-12-12, T-37), the cache and translation fix in "tsis-01: fix stale cached pages and browser translation", then React and the Architecture section in "tsis-01: React projects board, rendering notes, UML images, architecture iframe"; the Architecture section was removed in "tsis-01: remove the Architecture section, UML stays in design/", live once I upload it |
| Release tag | tsis-01-release |
| Launch date | 2026-12-11 |
| Hosting limitations | InfinityFree free plan: a JavaScript anti-bot check (aes.js, __test cookie) answers before my files, so curl gets exit 56 and link checkers or validators cannot fetch the live pages (Exchange 4); the first visit gets ?i=1 added; no custom SSL certificate on a free subdomain, the host's shared one is used; no HTTP to HTTPS redirect is configured by me |
| Known limitations | Without JavaScript only the English fallback shows (and the host check needs JavaScript anyway); the form sends nothing by design; header and footer are repeated in three pages (Exchange 6); Firefox not tested; LinkedIn link not checked automatically (T-17); Kazakh texts still to be reviewed by me (6.2); redesigns v1 and v2 were made after the deadline and have had no user test; §9.2 is for 3d1ec77 until I re-run it on v2; a browser that opened the site before the no-cache fix keeps its old copy of a page until the visitor reloads it or until 2027-01-10 (T-38); translate="no" is checked in the HTML, not in Yandex Browser itself |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | kk, ru, en on index, projects, contact: html lang, title, h1, menu and buttons correct; Kazakh letters render (T-16, evidence/lang-kk.png) |
| Every navigation path | PASS | Menu and logo links keep ?lang; the switch kept /projects.html; 404 page links Home (T-15, T-16) |
| Every asset (images, fonts, styles) | PASS | 66 responses on 9 page loads, all 200 or 304: style.css, logo.svg, i18n/*.js, js/*.js; no web fonts in that version (all five rows: version 3d1ec77, 2026-12-11 23:46; the redesign is not deployed yet) |
| Every form | PASS | Contact form in kk: three Kazakh errors on empty submit, then the "sends nothing" notice; URL unchanged (T-16) |
| Mobile layout | PASS | 360 px: scrollWidth 360 = clientWidth 360 on index, projects, contact in ru (T-16, evidence/launch-mobile.png) |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The run is clean (26 PASS) since 2026-12-12; at the deadline L11 and L15 were kept as FAIL (user test and reflection not done yet) |

---

## 10. Reflection

From the initial prompt (bd22eb3) to the deployed release (tsis-01-release), the site stayed a plain static HTML, CSS, and vanilla JavaScript project, but several concrete defects surfaced only after generation. The first usable output (9dd8ec5) met the core layout and trilingual structure, yet it omitted README.md, AGENTS.md, and .htaccess for custom 404 routing; I added those in d09a9ce. The biggest improvements came from the read-only agentic review at d09a9ce, which flagged 15 findings. Most critically, R-1 exposed a real privacy and requirement breach: with JavaScript disabled, submitting the contact form appended the visitor's name, e-mail, and message directly to the URL (contact.html?name=...), violating NFR-05 and AC-05. Removing the name attributes and reading inputs by id in 3d1ec77 fixed that completely. R-3 caught a factual error in my own privacy footer: claiming "no cookies" was false because InfinityFree's aes.js anti-bot script sets a __test cookie, so I reworded the notice in all three languages. I also accepted R-10 to rename "Languages" to "Programming languages" in en.js for consistency with kk.js and ru.js, corrected R-5 by switching ҚАЗ / РУС / ENG to full visible names (Қазақша, Русский, English) instead of mismatched aria-label values that would break WCAG 2.5.3, and rejected R-12 so the logo alt text remains translated as required by FR-08 and AC-02.

Before and after uploading site/ to InfinityFree, I verified functionality, accessibility, and deployment behavior rather than trusting visual inspection alone. Locally, a headless Chromium 158 CDP script confirmed all nine page-and-language combinations set the right html lang, title, meta description, headings, and alt texts (T-02), kept the visitor on projects.html when switching languages (T-03), and preserved the chosen language via localStorage (T-04). I validated all four HTML files with the W3C Nu checker, css/style.css with Jigsaw, and ran axe-core 4.10.2 across all 12 page-language pairs with zero WCAG 2.0/2.1 A/AA violations (T-11, T-14). On the live URL ([https://kazbek-dev.infinityfreeapp.com/](https://kazbek-dev.infinityfreeapp.com/)), T-15 confirmed .htaccess serves my custom Kazakh 404 page with HTTP 404, and T-16 verified 66 asset responses (all 200 or 304), Kazakh UTF-8 rendering, form validation in Kazakh without URL changes, and zero horizontal overflow at 360 px (scrollWidth equal to clientWidth).

Several honest limitations remain. InfinityFree's aes.js challenge blocks curl and external validators, appends ?i=1 on first load, and leaves HTTP-to-HTTPS redirection outside my control. By design, disabling JavaScript falls back to English only, the contact form sends nothing, and the header and footer are duplicated across four HTML files. Testing gaps also remain: Firefox headless snap produced no output, Lighthouse was skipped because npm is not installed, LinkedIn returned HTTP 999 to automated checks (T-17), the Kazakh phrasing in i18n/kk.js still needs my full manual review, and the external user test (L11) is not yet done. My immediate next step is to finish those checks: have a classmate test the live site on a phone, manually verify the LinkedIn link, and edit i18n/kk.js line by line. After that, the highest-value technical improvement is migrating to GitHub Pages or Cloudflare Pages to eliminate the aes.js barrier, enforce HTTPS cleanly, and allow automated CI link and Lighthouse checks on every push, followed by a lightweight build script to remove HTML header duplication.