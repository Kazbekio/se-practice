# AI Usage Disclosure — Week 13

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | Opus 5.5 (claude-opus-5-5) | the change and the regression test (Parts 3–4), if an assistant wrote any of it: Claude Code wrote the new `too_long` message, the updated T5 expectation, the four Issue #20 tests (including the render test added after review comment 1), `app/README.md` and `app/.gitignore`, and ran every command (git, npm test, C1–C7 runs, gh) in one session on 11 December 2026 | week-13/app/src/availability.ts, week-13/app/src/contract.test.ts, week-13/app/README.md, week-13/app/.gitignore |
| Claude Code (the same session) | Opus 5.5 (claude-opus-5-5) | the simulated AI-agent review (Part 7) | none — a chat, read-only: it read evidence/fix.diff only and changed no file |
| Claude Code (the same session) | Opus 5.5 (claude-opus-5-5) | the background-agent task, with the deck's prompt (Part 8) | none — a chat |

Everything else in this folder was also drafted by the same Claude Code session, with my standing approval
for the steps: the text of issues #19 and #20, the PR #21 description, the three "[AI reviewer persona]"
comments and the sign-off, the three "[Author — Kazbekio]" answers, every section of `lab-report.md`
(including the §8.2 classifications, the §9.2 specification, the §9.3 gate answers and the first draft of the
§10 reflection), this file and `submission.yml`. I took the screenshots myself (issues.png, before.png,
after.png, pr-review.png) and built the project board by hand.

**Every line of the change and the test was read by me before I committed it:** no
<!-- Name anything you committed without reading. -->
Claude Code made the commits itself. I read the diff of af9e624 and c9cbf57 (the message and the first three
Issue #20 tests) and their `npm test` output before I approved pushing the branch. cbab225 (the render test in
week-13/app/src/contract.test.ts, after review comment 1) was committed and pushed under my standing approval
before I had read it.

**My pull request was approved by a classmate, never by me or by a second account of mine:** no — solo AI-pair mode per handout
I had no classmate this week. Following the Practice 13 handout's solo AI-pair mode, the review of PR #21 was
done by a clearly labelled "AI reviewer persona (Claude Code, Opus 5.5)": its comments and its sign-off
"Decision: approve" were posted from my own account as comments with that prefix. Nobody pressed Approve on
GitHub, I did not approve my own PR, and I did not use a second account. This is why checks L1, L7 and L8 stay
FAIL (lab-report §9.5).

**My reviewer never pushed, merged or committed a suggestion in my repository:** yes
The reviewer was an AI persona with no account; every push and the merge of PR #21 were done from my account.

**The review comments I wrote on my classmate's PR are my own, not an assistant's:** no
There was no classmate PR to review in solo AI-pair mode, so I wrote no review comments on another PR (§7.2 is
"not applicable").

**I classified every AI finding in §8.2 after checking it myself:** yes
Each classification in §8.2 is based on a check that was really run in this session (grep, reading file:line,
`npx vitest run --reporter=verbose`, a `checkAvailability` run for 22:30/22:00/21:59 + 121, and the run with
the old `availability.ts` put back). The checks and the classifications were done by Claude Code, and I read
them; the AI review answer and the checks came from the same model, which is a limit of this review.

**I used another assistant as well (to write the issues, the PR description, to explain an error …):** no
<!-- If "yes": which one, the exact model, and for which part. -->
Only Claude Code with Opus 5.5 (claude-opus-5-5), the same session, wrote the issues and the PR description.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
The outputs were saved to files by the commands themselves and inserted from those files. Two notes: in §7.1
the " | " inside answer 3 is shown as " — " because a Markdown table cell cannot hold a pipe; and the PR #21
description's one fenced code block was changed on GitHub to an indented block before it was pasted, so the
paste in §6 is the description as it now stands.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The C1–C7 runner script (a scratch file outside the repository that loads `src/availability.ts` through Vite's
`ssrLoadModule`): I understand what it prints, but not every detail of how Vite loads the module. The
reflection in §10 was first drafted by Claude Code; I will rewrite it in my own words before submitting.

Signed: Shynbulat Kazbek
Date: 11 December 2026
