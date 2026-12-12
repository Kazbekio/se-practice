# AI Usage Disclosure — TSIS #01

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced. Every claim on your website is yours.

| Tool / platform | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | Opus 5.5 (claude-opus-5-5), my existing access, nothing bought | first version (Task 4) | site/ (all files, first output 9dd8ec5), then clean-up d09a9ce and fixes 3d1ec77 |
| Claude Code subagent (read-only) | Opus 5.5 (claude-opus-5-5) | agentic review (Task 7) | none (read-only); its findings were applied by the main agent in 3d1ec77 |
| Claude Code | Opus 5.5 (claude-opus-5-5) | translations (Task 5), if any | site/i18n/kk.js, ru.js, en.js |
| Claude Code | Opus 5.5 (claude-opus-5-5) | requirements, design, tests, report drafts, AI evidence, deploy notes | report.md, design/, ai-evidence.md, deploy/DEPLOY.md, AI_USAGE.md draft, submission.yml |
| Claude Code | Opus 5.5 (claude-opus-5-5) | redesign after submission (2026-12-12): themes, fonts, icons, layout, motion, new texts in kk/ru/en, tests T-18..T-25 | site/ (all files), report.md rows (2.5, 3, 4, 6, 7, 9), ai-evidence.md Exchange 7, README.md and AGENTS.md of site/ |
| Claude Code | Opus 5.5 (claude-opus-5-5) | redesign v2 (2026-12-12): diagnosis of the unstyled live site, single page, DevOps-only texts in kk/ru/en, light theme, Onest, animated SVG pipeline, ui.js, .htaccess redirect, tests T-26..T-36 | site/ (all files; projects.html, js/theme.js, js/motion.js removed), report.md rows (2, 2.5, 3, 4, 6, 7, 9.1), ai-evidence.md Exchange 8, deploy/DEPLOY.md, README.md and AGENTS.md of site/, evidence/redesign-v2-*.png |
| Claude Code | Opus 5.5 (claude-opus-5-5) | debugging after the v2 upload (2026-12-12): stale cached pages and the browser translator; tests T-37..T-39 | site/.htaccess, site/index.html, contact.html, 404.html, report.md rows (2.5, 4.4, 6.2, 7.2, 9.1), ai-evidence.md Exchange 9, deploy/DEPLOY.md, site/AGENTS.md |
| Claude Code | Opus 5.5 (claude-opus-5-5) | React projects board, language switch without reload, updated UML sources and SVG images, Architecture iframe, tests T-40..T-43 (2026-12-12) | site/ (index, contact, 404, design.html, js/, i18n/, css/, vendor/, img/diagrams/, README, AGENTS), design/, report.md rows (2, 3.1, 4, 6.2, 7, 9.1), ai-evidence.md Exchange 10, deploy/DEPLOY.md |

**I used only free plans and free tokens; I bought no subscription, host or domain:** yes

**Every fact about me on the website is true, and I checked every sentence the AI wrote about me:** yes: every fact comes from my own answers (Exchange 2); I re-read every sentence before the defence

**No student ID, home address, phone number, grades or documents are published:** yes (checker W3)

**I have permission for every photo or detail about another person on the site:** yes: there is no other person on the site

**I reviewed every translation myself; automated translation only assisted:** not fully yet: Claude Code wrote the kk and ru texts; I review the Kazakh lines marked in report §6.2 myself before the defence

**Every important finding of the agentic review was verified by me before I acted on it:** yes for the five in §8.3: each was reproduced or checked (T-10, the __test cookie, grep, WCAG 2.5.3, axe) before a change; the verification was run by Claude Code in my session

**The requirements, the privacy decisions, the design decisions, the test verdicts, the review
decisions and the reflection are my own judgement, written by me:** no, and I disclose it: because of the deadline I asked
Claude Code to draft the requirements, privacy classification, design decisions, test verdicts and review decisions from my
answers. I review and edit them and I must be able to defend each one. The reflection (§10) is mine only, written without the assistant.

**Every prompt and response in ai-evidence.md is pasted unedited, and every test result in report.md
was observed:** yes; tool calls inside Exchange 2 are cut with an "omitted" marker naming the commit; my student ID is masked in Exchange 2's prompt; tests not run are marked NOT RUN

**No credentials of any kind (hosting, e-mail, platform, test accounts) are anywhere in `tsis-01/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. You will be asked to explain your code at the defence. -->
To study before the defence: site/js/i18n.js (how the language is picked and applied, why the switch links are relative),
site/js/form.js (why the fields have no name attribute), site/.htaccess (ErrorDocument 404, the RewriteRule that redirects projects.html),
site/js/ui.js (IntersectionObserver for the active section and the reveal) and the inline theme script in the head of each page,
site/js/projects-react.js (useState, useEffect, createRoot, why this is not hydration) and the iframe sandbox in index.html.

Signed: Shynbulat Kazbek
Date: 2026-12-11
