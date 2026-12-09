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
showed no change afterwards:** yes / no

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes / no

**The eight test cases in report.md §5 were written before I built either version:** yes / no

**No simulated or mocked result is counted as PASS:** yes / no

**I tested only my own application, on my own machine or my own free account:** yes / no

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes / no

**Every output in report.md was pasted from a real run, unedited:** yes / no

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
