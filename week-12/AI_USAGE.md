# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

**Student:** Shynbulat Kazbek

**Student ID:** 24B032123

**Date:** 2026-12-06

**Earlier weeks and this week.** I did Weeks 01–11 with OpenAI Codex. Each of those branches has its own
`AI_USAGE.md` (Week 11: Codex with `gpt-6.2-sol`). The Week 11 app that this week starts from (`week-11` at
`81e5999`) was written with Codex. Week 12 is my first practice with **Claude Code**. Claude Code did not redo or
change any earlier week. All the work listed below was done in one Claude Code session on 2026-12-06 while I
followed the process.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Claude Code (VS Code extension) | `claude-opus-5-5` (Claude Opus 5.5) | the code-based build, with the deck's implementation prompt (Task 3). It also did Part 0 and the baseline, the contract, the test runs, the screenshots, the timing, the security checks, the drafts of this report and this file, the declaration, the commits and the pull request. | `app/src/validation.ts`, `availability.ts`, `booking.ts`, `App.tsx`, `index.css`, `contract.test.ts`, `booking.test.ts` (R2 selectors), `explain-ui.test.ts` (V2 selector), `app/AGENTS.md`, `lab-report.md`, `AI_USAGE.md`, `submission.yml`, `evidence/` |
| none (Node-RED has no built-in AI here) | — | the low-code build: the builder's own AI, if you used it (Task 4) | Claude Code (above) configured the builder instead: it wrote the flow as JSON (`evidence/ai/lowcode-make_flow.py`) and deployed it through the Node-RED Admin API. Files: `lowcode/flows.json`, `settings.js`, `bookings.csv`, `README.md` |
| Claude subagent started from the same Claude Code session, with a fresh context and 0 tool calls | `claude-opus-5-5` (it reported `Model: claude-opus-5-5` in the last line of its answer) | the comparison, with the deck's comparison prompt (Part 8) | none — a chat. The full message sent is `evidence/ai/compare-sent.txt`, and the answer is `evidence/ai/compare-answer.txt`. Its claims led to real corrections in §6, §7 and §8 (see §9.3). |

Other tools, not AI: Node.js 22.16.0 (official archive, SHA-256 checked), Vitest 4.1.12, Playwright 1.59.0 with
Chromium (browser runs and screenshots), Node-RED 4.1.18 with Dashboard 2.0 1.38.0, `npm audit`, GitHub CLI.

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** no
<!-- Name anything you accepted without reading. -->
I did not review each diff line by line myself. Claude Code made the accept / modify / reject decisions in §4.4
after it ran the tests, the build and the browser checks. I followed that process and studied the result: the
three parts, the rule order and the T1–T8 results. The full diffs are in the commits `a281414` (code build) and
`db8dd67` (low-code build).

**The contract and T1–T8's expected results were committed before either build:** yes
Contract commit `7d2258a`, then the code build `a281414` and the low-code build `db8dd67`.

**No booking rule was changed to make one build pass:** yes
Both builds use README §3.3 in its order. The 19 Week 11 `canBook` tests passed unchanged.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes
Every observed value was read from the live page by a Playwright script (`evidence/code-ui-run.json`,
`evidence/lowcode-ui-run.json`).

**I tested only my own builds and my own account in §8:** yes
Only the two builds on 127.0.0.1. No third-party service was scanned.

**I labelled every claim in §9.3 after checking it myself:** no
Claude Code checked each claim against the files, logs and runs in this repository and chose the label. I
followed the evidence for each label. I did not do a separate check without the assistant.

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes
<!-- If "yes": which one, the exact model, and for which section. -->
A separate Claude subagent (`claude-opus-5-5`, fresh context, no tools) answered the comparison prompt (§9.2).
Claude Code then checked 13 of its claims with real runs (§9.3). Five of them showed mistakes or gaps in the report,
which were corrected: results shared between browsers, the repeated time values, the derived "Available" word in
§6, minutes instead of seconds, and "Vitest runs on every change". Claude Code (`claude-opus-5-5`) drafted all the text in `lab-report.md`, including
the recommendation (§9.4) and the reflection (§10). The reflection describes what I followed and understood. It
does not describe actions I did not take.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes
The logs in `evidence/` are the raw outputs. The last line `exit=N` in some logs was added by the shell
(`echo "exit=$?"`). The failed run of the old suite (2 failures) and the failed first low-code test run are
described in §4.3 and §7.1. The failed low-code run printed only a Playwright timeout, and no file was kept.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
The JSONata details in `lowcode/flows.json`, especially `$$` (the message root inside the bookings filter) and
`$formatInteger`. The Playwright scripts that drove both pages, especially how the low-code script counts WebSocket
messages. And why the Dashboard form did not show its start values. I understand what each rule decides, but not
every line of these.

Signed: Shynbulat Kazbek
Date: 2026-12-06
