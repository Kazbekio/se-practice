# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension), `Explore` subagent | claude-opus-5-5 | read-only risk review (Task 4) | none — "do not modify files"; it ran only the `AGENTS.md` safe commands, and the `__pycache__/` they write is ignored by git |
| Claude Code (VS Code extension), main session | claude-opus-5-5 | inspected the repository and chose the project; ran every command; wrote `project/README.md`, `project/AGENTS.md`, the R1 and R2 fixes and tests; drafted `report.md`, this file and `submission.yml`; made the commits and the pull request | `sis-05/project/README.md`, `AGENTS.md`, `booking.py`, `test_booking.py`; `sis-05/report.md`, `AI_USAGE.md`, `submission.yml`, `evidence/` |
| Gemini (in Week 05, not in this SIS) | Gemini Pro | the first version of `can_book` in Week 05, as declared in `week-05/AI_USAGE.md`; the baseline `booking.py` comes from that week | none in SIS 05 |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes
<!-- The subagent had no Edit/Write tools; git diff on project/ was empty after it; the only untracked
files were my two status records (evidence/03-review-git-status-before.txt, -after.txt). -->

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no
<!-- The main Claude Code session opened the files and ran the commands in this session, and every label rests on the
output saved in evidence/ (04, 05, 06). I did not repeat the runs by hand. -->

**Every change to `project/` was reviewed by me as a diff before I accepted it:** no
<!-- Claude Code made and committed the changes in one session. The diffs are pasted in report §8.1–8.2 and saved as
evidence/r1.diff and evidence/r2.diff, so that I can review them in the pull request. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
the assistant loaded it by itself. In the main session a hook added `project/AGENTS.md` to the
context when Claude Code opened a file in `project/`. The review subagent was also told in its prompt
to read it first.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no
<!-- Claude Code drafted them in this session, following my prompt and the rules I set. The README asks for these to be
my own, so I disclose it here. -->

**Every output in report.md was pasted from a real run, unedited:** yes
<!-- Three notes: the review answer had the tool's indentation removed; the mutant run in evidence/11-r2-green.txt is
filtered with grep to its summary lines (said in §8.2); in evidence/05 and 13 (not pasted in the report) long scratch
folder paths were shortened. -->

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
Claude Code did this SIS in one session on 6 December 2026, shortly before the deadline. The parts I
still have to read closely are `test_R2_test_names_are_unique` in `project/test_booking.py` (it uses
`ast`), the R1 guard in `project/booking.py`, and the L × I scores in report §6.

Signed: Shynbulat Kazbek
Date: 6 December 2026
