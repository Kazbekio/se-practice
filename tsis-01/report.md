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
| CP1 Requirements | | | | |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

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

**First usable output, committed unchanged:** (the commit hash)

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
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
