# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension), main session | claude-opus-5-5 (Claude Opus 5.5); Claude subscription | code-based implementation (Task 2); after my message during Task 1 ("do it strictly without my participation") also §2.1–2.3, the cases T1–T10, the two fixes, the security checks and the facts in report.md | everything in `code/`; `report.md`; `evidence/` (scripts, outputs, screenshots); `lowcode/eventseats-import.xlsx`; `submission.yml` |
| Claude Code, `Plan` subagent (no Edit or Write tool) | claude-opus-5-5 | read-only code review (Task 5) | none — "do not modify files" (file hashes before and after are identical: `evidence/03-review-before.txt`, `evidence/03-review-after.txt`) |
| Claude Code with the Claude in Chrome extension, in my signed-in Chrome | claude-opus-5-5 | building the low-code version in Google Sheets on docs.google.com (Task 3), downloading its exports, the low-code security checks and screenshots | the Google spreadsheet `EventSeats`; `lowcode/eventseats-google-export.xlsx`, `lowcode/results.csv`; `evidence/lowcode-*.png`, `evidence/lowcode-read-export.py`, `evidence/11-lowcode-export-check.txt` |

**The low-code platform's built-in AI:** not used (the Gemini panel in Google Sheets was closed and its suggestions were dismissed; every formula came from Claude Code)
<!-- Say what it generated, and what you changed afterwards. -->

**The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards:** yes — a `Plan` subagent with no Edit or Write tool; the SHA-256 hashes of `code/` before and after are identical (`evidence/03-review-before.txt`, `evidence/03-review-after.txt`)

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** no — Claude Code ran every check and saved the real output in `evidence/04-review-verification.txt`; I chose each label myself after reading that output, one evidence line per finding

**The eight test cases in report.md §5 were written before I built either version:** yes — commit `2257a89` (the cases) comes before `d7bc415` (code setup) and `04ab6a7` (low-code workbook); Claude Code drafted them

**No simulated or mocked result is counted as PASS:** yes — every low-code result is a Google Sheets formula (`evidence/11-lowcode-export-check.txt`), every code result comes from `node run-cases.mjs` and the browser run

**I tested only my own application, on my own machine or my own free account:** yes — 127.0.0.1 and my own spreadsheet `EventSeats`, not shared

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** no, not all of them:
- the acceptance criteria (§2.2) and the threat model (§7.1) were drafted by Claude Code; I checked them;
- the verdicts (§5) and the labels (§6.2) are mine: Claude Code showed me the observed results and the evidence lines, I named each verdict and label, and it wrote them in unchanged;
- the selection (§8.3) and the decision (§9.2) are my arguments: I wrote them in English myself, Claude Code checked the numbers against the report and pasted my text unchanged;
- the reflection (§10) was written by me without the assistant; Claude Code only counted its words.

**Every output in report.md was pasted from a real run, unedited:** yes — from the files in `evidence/`; two notes are added next to outputs, never inside them (F6b in `evidence/04-review-verification.txt`, and §6.3 uses `git diff -U1` instead of the full diff)

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes — sample first names only (`evidence/10-secrets.txt`); the `.xlsx` export contains no name or e-mail, and the e-mail is blacked out in `evidence/lowcode-sharing.png`


**Anything I accepted from the AI without fully understanding it:** Nothing in the core booking logic, rule order, or fixes (`770c5da`, `8b9f1d0`) was accepted without understanding. While the AI generated the initial scaffolding and the 3,360 low-code spreadsheet formulas, I reviewed the acceptance criteria, threat model, and verification logs (`evidence/04-review-verification.txt`) so that every finding label and release decision was based on behavior I understood.

Signed: Shynbulat Kazbek
Date: 10 December 2026
