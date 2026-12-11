# Week 13 — Lab report

**Name:** Shynbulat Kazbek
**Group:** Monday 16:00–19:00
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | a8d317d |
| Stack (language, framework, test runner) | TypeScript, React 18 + Vite 5, Vitest 4.1.12 with jsdom (Node 22.16.0, npm 10.9.2) |
| Test command | `npm test` (runs `vitest run`), from `week-13/app` |
| My GitHub username | Kazbekio |
| My reviewer's GitHub username (reviews my PR) | AI reviewer persona (Claude Code, Opus 5.5 — claude-opus-5-5) |
| The classmate whose PR I review (GitHub username) | none — solo AI-pair mode (handout §AI Execution Policy) |
| AI chat for Parts 7–8 (tool) | Claude Code (VS Code extension), the same session that helped with the change |
| Its exact model (with its version, or `not displayed`) | Opus 5.5 (claude-opus-5-5) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` (Node.js 20 or newer; no `.env`, database or key needed) |
| Test command in `app/README.md` | `npm test` (runs `vitest run` over every `src/*.test.ts`) |
| What `app/.gitignore` excludes | `.env` and `.env.*` (except `.env.example`), `node_modules/`, `dist/`, `coverage/`, `*.tsbuildinfo`, `*.log` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
$ git check-ignore -v week-13/app/.env week-13/app/node_modules
week-13/app/.gitignore:2:.env	week-13/app/.env
week-13/app/.gitignore:7:node_modules/	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test      # at a8d317d

> smart-campus-availability@0.0.0 test
> vitest run

8:57:56 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
8:57:56 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-13/app


 Test Files  4 passed (4)
      Tests  64 passed (64)
   Start at  20:57:56
   Duration  595ms (transform 249ms, setup 0ms, import 436ms, tests 187ms, environment 937ms)

```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #19 | #20 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | For 11:30 + 121 min (now 09:00) the page shows Unavailable, `too_long` and only "A booking can last at most 120 minutes." It does not say what was entered or what to do. | No test pins the new 121-minute message; T5 checks only the old sentence. |
| Expected behaviour | Still `too_long`; the message names the entered duration (not hardcoded), the limit 120 and what to do, e.g. "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less." | A test named with C3 fails if the code is no longer `too_long` or the message stops naming 120 and 121. |
| Acceptance criteria | AC2 duration is > 0 and <= 120 minutes (121 stays `too_long`, C2 stays `available`); AC6 invalid inputs show understandable feedback (the message names 120, the entered value and what to do); C1-C7 reason codes unchanged. | C3: 11:30 + 121 is `too_long` and the message contains "120" and "121"; C2: 11:30 + 120 is still `available`; the whole suite passes with `npm test`. |
| Owner (assignee) | Kazbekio | Kazbekio |
| Labels | enhancement | test |
| Status (board column or open / closed) | Closed (completed) with a comment naming PR #21. In issues.png: Todo column of the board "Week 13 — duration feedback". | Closed (completed) with a comment naming PR #21. In issues.png: Todo column of the board "Week 13 — duration feedback". |
| Linked to | #20 (Issue #2 says "Related to #19"); PR #21 | #19 ("Related to #19" in its first line); PR #21 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
`evidence/issues.png` shows my GitHub project board "Week 13 — duration feedback" (Kazbekio / Projects) with
three columns, Todo, In Progress and Done. Both issues, #20 "Add a regression test for 121 minutes" and #19
"Improve feedback for invalid duration > 120", are in the Todo column; In Progress and Done are empty. The
cards do not show the labels; the labels (`enhancement` on #19, `test` on #20) are in `gh issue list` and on
the issue pages. An honest note: the issue icons on the cards are already the "closed" icon. The issue events
show that both issues were closed at 16:05 UTC (21:05 Almaty) while I was setting up the board, before any
fix existed. After PR #21 was merged I reopened both, with a comment saying why, and closed them again with
a comment naming PR #21.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13, at the baseline commit a8d317d |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| af9e624 | Explain the 120-minute limit and the entered duration for long requests (#19) | #19 |
| c9cbf57 | Add the C3 regression test for 121 minutes (#20) | #20 |
| cbab225 | Check the 121-minute message on the rendered page (#20) | #20 (review comment 1 on PR #21) |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/availability.ts | line 49: the `too_long` message is now `${end - start} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` (1 line; the rules are not touched) | #19 |
| src/contract.test.ts | T5 expects the new sentence (#19); new block "Issue #20" with the C3 test, a 150-minute check that the duration is not hardcoded, the C2 boundary test and a render test of the page's message field (#20) | #19, #20 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | invalid_time — Enter the duration as a whole number of minutes, from 1 to 120. | invalid_time — Enter the duration as a whole number of minutes, from 1 to 120. | PASS |
| C2 | 11:30, 120 min (ends 13:30) | `available` | available — Room A-101 is available 11:30-13:30. | available — Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long`, with the new message | too_long — A booking can last at most 120 minutes. | too_long — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | overlap — Overlaps the booking B1 10:00-11:00. | overlap — Overlaps the booking B1 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | room_blocked — Room A-101 is blocked. | room_blocked — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min (ends when B2 starts) | `available` | available — Room A-101 is available 13:00-14:00. | available — Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1-C6, then look at the bookings | `unchanged`: still exactly B1 and B2 | unchanged — B1 600-660 (10:00-11:00) and B2 840-900 (14:00-15:00) | unchanged — B1 600-660 (10:00-11:00) and B2 840-900 (14:00-15:00) | PASS |

How they were run: a script loads `src/availability.ts` through Vite and calls `checkAvailability` with now =
09:00 for each case, then compares `FIXED_BOOKINGS` with B1/B2 (C7). Run on the baseline a8d317d, on the branch
at c9cbf57 and again at cbab225 (same result). C3 was also checked on the page: before.png and after.png.

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
`app/src/contract.test.ts`, block "Issue #20: the 121-minute message (Week 13, README 3.3)":
"C3: 121 minutes is too_long and says the limit", "C3: the message names the duration that was entered, not a
fixed 121", "C2: 120 minutes, the limit, is still available" and "C3: the page shows too_long and the new
message for 11:30 + 121 minutes". With the old `availability.ts` put back, T5 and all three C3 tests fail
(`Tests  4 failed | 64 passed (68)`).

The test command and its **real** output on the branch:

```text
$ cd week-13/app && npm test      # fix/duration-feedback at cbab225

> smart-campus-availability@0.0.0 test
> vitest run

9:26:42 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
9:26:42 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-13/app


 Test Files  4 passed (4)
      Tests  68 passed (68)
   Start at  21:26:42
   Duration  809ms (transform 231ms, setup 0ms, import 453ms, tests 278ms, environment 1.37s)

```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`evidence/before.png` is the page on the baseline a8d317d: current time 09:00, start 11:30, duration 121,
Room blocked unchecked, after Check availability. It shows Unavailable, isAvailable false, reasonCode
`too_long` and the message "A booking can last at most 120 minutes.", with B1 10:00–11:00 and B2 14:00–15:00
listed. `evidence/after.png` is the same request on fix/duration-feedback: Unavailable, isAvailable false,
`too_long`, and the message "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or
less.", wrapped onto two lines; B1 and B2 are unchanged. after.png is cropped tighter than before.png.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Kazbekio/se-practice/pull/21 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit and the entered duration for too_long requests |
| Issues linked | #19, #20 |

The description as it stands on GitHub, pasted:

```text
## Problem

Closes the work of #19 and #20 (they are closed by hand after the merge, because this PR goes into `week-13`, not `main`).

- #19 Improve feedback for invalid duration > 120: for 11:30 + 121 minutes (current time 09:00) the page said only "A booking can last at most 120 minutes." It did not say what was entered or what to do (AC6).
- #20 Add a regression test for 121 minutes: no test pinned the new message.

The reason code stays `too_long`; the rules, their order and the bookings B1 and B2 do not change (AC2, AC5).

## Changed files

| File | Change | Issue |
| --- | --- | --- |
| `week-13/app/src/availability.ts` | the `too_long` message: `${end - start} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.` (1 line) | #19 |
| `week-13/app/src/contract.test.ts` | T5 expects the new sentence (#19); new block "Issue #20" with `C3: 121 minutes is too_long and says the limit`, a 150-minute check that the duration is not hardcoded, C2 (120 minutes still `available`), and a render test of the page's message field added after review comment 1 (#20) | #19, #20 |

2 files, +51 / -2. Nothing outside `week-13/app/`.

## Test evidence

`npm test` on this branch (cbab225, after the review fix):

     Test Files  4 passed (4)
          Tests  68 passed (68)

The baseline (a8d317d) had 64 passed (64); c9cbf57 had 67 passed (67). With the old `availability.ts` put back on c9cbf57 the suite gave `Tests  3 failed | 64 passed (67)`, and on cbab225 `Tests  4 failed | 64 passed (68)`: T5 and every new C3 test fail, so the tests really pin the message.

C1-C7 (README 3.4), run with `checkAvailability` on the baseline a8d317d and on this branch (c9cbf57, and again on cbab225 with the same result):

| ID | Input | Expected | Before | After |
| --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time | invalid_time |
| C2 | 11:30, 120 min | available | available | available |
| C3 | 11:30, 121 min | too_long, new message | too_long: "A booking can last at most 120 minutes." | too_long: "121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less." |
| C4 | 10:30, 60 min | overlap | overlap | overlap |
| C5 | 11:30, 60 min, blocked | room_blocked | room_blocked | room_blocked |
| C6 | 13:00, 60 min | available | available | available |
| C7 | after C1-C6 | unchanged | unchanged (B1, B2) | unchanged (B1, B2) |

Every reason code is the same before and after; only C3's message changed.

Before (baseline):

![before](https://github.com/Kazbekio/se-practice/blob/week-13/week-13/evidence/before.png?raw=true)

After (this branch):

![after](https://github.com/Kazbekio/se-practice/blob/week-13/week-13/evidence/after.png?raw=true)

## Risks

- `src/explain.ts` is untouched: the Explain panel still says "The request is longer than 120 minutes." for `too_long`. It is a separate sentence, out of scope for #19.
- The message is longer (84 characters for 121): on a narrow screen it wraps to two lines (visible in after.png); nothing is cut.
- The sentence is English only and built with a template string; the app has no i18n, so a translation would need a message key later.
- The limit 120 appears both in `booking.ts` (the rule) and in the message text; if the limit ever changes, both must change.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | AI reviewer persona (Claude Code, Opus 5.5 — claude-opus-5-5) |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | [AI reviewer persona — Claude Code, Opus 5.5] **Test strength.** The new C3 tests (`contract.test.ts`, the "Issue #20" block) call `checkAvailability` directly. Nothing checks that the page itself shows the new sentence in the `message` field, which is what the student actually sees: `after.png` is a manual check only. #20 asks for a test that fails if the message changes. Could you add one render test: type 121 into the form, press **Check availability**, and assert that `reasonCode` is `too_long` and that `[data-field="message"]` names 121 and 120? | [Author — Kazbekio] Reply to comment 1 (test strength): agreed, fixed in cbab225 "Check the 121-minute message on the rendered page (#20)". The new test `C3: the page shows too_long and the new message for 11:30 + 121 minutes` renders the page, enters 121, presses Check availability and checks `reasonCode` = `too_long`, the exact text of `[data-field="message"]` and that B1 and B2 are still listed. `npm test`: `Tests  68 passed (68)`. With the old `availability.ts` put back it fails together with T5 and the two other C3 tests (`Tests  4 failed — 64 passed (68)`). `evidence/fix.diff` is regenerated on week-13 (7709b95). | yes — cbab225 "Check the 121-minute message on the rendered page (#20)": a render test of the message field; npm test 68 passed (68); fix.diff regenerated (7709b95) |
| 2 | [AI reviewer persona — Claude Code, Opus 5.5] **Hardcoded vs dynamic.** The entered duration is now dynamic (`${end - start}`), and the 150-minute test proves it is not a fixed 121. But the limit `120` is still a literal inside the message, and the rule in `booking.ts` has its own `120`. If someone changes the limit later, the message would state the wrong limit. Should the limit come from one shared constant used by both the rule and the message? | [Author — Kazbekio] Reply to comment 2 (hardcoded limit): a real risk, but no change in this PR. One shared constant means editing `booking.ts`, and #19 and the lab scope say the booking rules stay exactly as they are; this PR changes only the message. The duplicated 120 is listed under Risks in the description, and T5 and the C3 tests pin "at most 120 minutes", so a change of the limit without a change of the message would fail the suite. | no — a shared constant needs an edit of booking.ts, which #19 and the lab keep unchanged; listed under Risks in PR #21 |
| 3 | [AI reviewer persona — Claude Code, Opus 5.5] **C2 boundary and rule order.** The message now starts with the computed duration. Please confirm, with evidence, that 120 minutes (C2, 11:30-13:30) is still `available`, and that the rule order invalid_time → past_time → too_long is unchanged: a past start with 121 minutes (08:00 + 121) must still be `past_time` and must not show the new too_long sentence. The diff does not touch `booking.ts`, but the PR should say so explicitly. | [Author — Kazbekio] Reply to comment 3 (C2 boundary and rule order): confirmed, no change needed. `git diff --stat a8d317d fix/duration-feedback -- week-13/app` lists only `availability.ts` (1 line) and `contract.test.ts`; `booking.ts` is not in the diff. Run on cbab225: `11:30 120 available — Room A-101 is available 11:30-13:30.` and `08:00 121 past_time — Choose a start time later than the current time (09:00).`, so a past 121-minute request does not show the new sentence. C2 is pinned by the new test `C2: 120 minutes, the limit, is still available`, and the existing test `rule 2 before rule 3: a past start with 121 minutes is past_time` still passes. C1-C7 give the same reason codes before and after. | no — checked and confirmed: booking.ts not in the diff, 120 min available, 08:00 + 121 still past_time |

Links: comments [1](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626957529),
[2](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626958129),
[3](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626958807); answers
[1](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626976273),
[2](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626976784),
[3](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626977466); sign-off
[link](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626984474). Solo AI-pair mode: all seven
comments were posted from my own account (Kazbekio) with the prefixes shown; nobody pressed Approve on GitHub.

**Decision:** approve

<!-- The reviewer's justification, as written on the PR. Write below this line -->
[AI reviewer persona — Claude Code, Opus 5.5]

Decision: approve — the diff changes only the too_long message and its tests in week-13/app, every comment is answered (comment 1 fixed in cbab225 with a render test, comments 2 and 3 answered with evidence), 68/68 tests pass and C1-C7 keep their reason codes.

Note: this is a documented AI-persona sign-off in solo AI-pair mode (Practice 13 handout); it is a comment, not a GitHub approval, and no account approved this PR.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | not applicable — solo AI-pair mode, no classmate PR to review |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** not applicable — no classmate PR was reviewed

<!-- My justification, as I wrote it on the PR. Write below this line -->
Not applicable — solo AI-pair mode, no classmate PR to review: I had no classmate partner this week, so there
was no other student's PR for me to review (explained in section 9.5, checks L1, L7 and L8).

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Attached: week-13/evidence/fix.diff (git diff a8d317d fix/duration-feedback -- week-13/app, 2 files, +51 / -2), pasted below.

diff --git a/week-13/app/src/availability.ts b/week-13/app/src/availability.ts
index 0a1822d..5d10ef5 100644
--- a/week-13/app/src/availability.ts
+++ b/week-13/app/src/availability.ts
@@ -46,7 +46,7 @@ export function checkAvailability(
       case 'past_time':
         return `Choose a start time later than the current time (${formatClock(now)}).`;
       case 'too_long':
-        return 'A booking can last at most 120 minutes.';
+        return `${end - start} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`;
       case 'room_blocked':
         return `${ROOM_NAME} is blocked.`;
       case 'overlap': {
diff --git a/week-13/app/src/contract.test.ts b/week-13/app/src/contract.test.ts
index e9f1cde..9961278 100644
--- a/week-13/app/src/contract.test.ts
+++ b/week-13/app/src/contract.test.ts
@@ -14,7 +14,8 @@ const CASES = [
   ['T2', form('10:30', '60'), false, 'overlap', 'Overlaps the booking B1 10:00-11:00.'],
   ['T3', form('11:30', '60', true), false, 'room_blocked', 'Room A-101 is blocked.'],
   ['T4', form('11:30', '0'), false, 'invalid_time', 'Enter the duration as a whole number of minutes, from 1 to 120.'],
-  ['T5', form('11:30', '121'), false, 'too_long', 'A booking can last at most 120 minutes.'],
+  ['T5', form('11:30', '121'), false, 'too_long',
+    '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.'],
   ['T6', form('08:00', '30'), false, 'past_time', 'Choose a start time later than the current time (09:00).'],
   ['T7', form('13:00', '60'), true, 'available', 'Room A-101 is available 13:00-14:00.'],
 ] as const;
@@ -71,6 +72,54 @@ describe('rule order and boundaries (README 3.3)', () => {
   });
 });
 
+describe('Issue #20: the 121-minute message (Week 13, README 3.3)', () => {
+  test('C3: 121 minutes is too_long and says the limit', () => {
+    const result = checkAvailability(form('11:30', '121'));
+    expect(result.reasonCode).toBe('too_long');
+    expect(result.isAvailable).toBe(false);
+    expect(result.message).toContain('121 minutes');
+    expect(result.message).toContain('at most 120 minutes');
+    expect(result.message).toContain('Choose 120 or less');
+  });
+
+  test('C3: the message names the duration that was entered, not a fixed 121', () => {
+    expect(checkAvailability(form('11:30', '150'))).toMatchObject({
+      reasonCode: 'too_long',
+      message: expect.stringMatching(/^150 minutes is too long/),
+    });
+  });
+
+  test('C2: 120 minutes, the limit, is still available', () => {
+    expect(checkAvailability(form('11:30', '120'))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
+  });
+
+  test('C3: the page shows too_long and the new message for 11:30 + 121 minutes', async () => {
+    const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
+    const previous = flags.IS_REACT_ACT_ENVIRONMENT;
+    flags.IS_REACT_ACT_ENVIRONMENT = true;
+    const host = document.createElement('div');
+    document.body.append(host);
+    const root = createRoot(host);
+    try {
+      await act(async () => { root.render(createElement(App)); });
+      const duration = host.querySelector<HTMLInputElement>('input[name="durationMinutes"]')!;
+      await act(async () => {
+        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(duration, '121');
+        duration.dispatchEvent(new Event('input', { bubbles: true }));
+      });
+      await act(async () => { host.querySelector<HTMLButtonElement>('button[type="submit"]')!.click(); });
+      expect(host.querySelector('[data-field="reasonCode"]')?.textContent).toBe('too_long');
+      expect(host.querySelector('[data-field="message"]')?.textContent)
+        .toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
+      expect(host.querySelectorAll('.bookings li')).toHaveLength(2);
+    } finally {
+      await act(async () => { root.unmount(); });
+      host.remove();
+      flags.IS_REACT_ACT_ENVIRONMENT = previous;
+    }
+  });
+});
+
 describe('hostile and malformed input (security review, Part 7)', () => {
   test.each(['abc', '-5', '<img src=x onerror=alert(1)>', '1.5', '', '   ', '1e2', '99999999999999999999'])(
     'duration %j is invalid_time with the duration sentence',
```

The answer, unedited:

```text
Read-only review of fix.diff (2 files: week-13/app/src/availability.ts, week-13/app/src/contract.test.ts). No file was changed.

SECURITY REVIEWER (permissions, secrets, input risks)
S1 - availability.ts:49 - low. The new message interpolates a value derived from the student's input (`${end - start}`) into text shown on the page. If the duration ever reached this line unvalidated, user-controlled text could be echoed back. Evidence: the diff shows only the template string; the validation that produces `start` and `end` is not in the diff, so the reviewer cannot see from the diff alone that the value is always a number.
S2 - whole diff - info, no finding. No secrets, tokens, keys, URLs, network calls, permissions or new dependencies are added; package.json and package-lock.json are not in the diff.

PERFORMANCE REVIEWER (unnecessary work, regressions)
P1 - contract.test.ts:96 - low. The new test "C3: the page shows too_long and the new message for 11:30 + 121 minutes" mounts the whole App with React in jsdom and runs three act() rounds. That is much heavier than the direct checkAvailability calls of the other C3 tests and adds time to every test run. Evidence: lines 96-120 of the new file create a root, render App, dispatch an input event and click submit.
P2 - availability.ts:49 - low. `end - start` is computed again inside messageFor although the rules in booking.ts already computed the duration. Evidence: the subtraction is on the changed line; this is a constant-time operation, so the practical cost is negligible and there is no regression in the decision path.

TEST REVIEWER (missing cases, weak assertions)
T1 - contract.test.ts:80-82 - medium. The first C3 test checks the message only with three toContain fragments ("121 minutes", "at most 120 minutes", "Choose 120 or less"). A message that kept these fragments but changed or reordered the rest would still pass this test. Evidence: lines 80-82 use toContain, not toBe.
T2 - contract.test.ts:75 (the Issue #20 block) - medium. Missing case: a too-long request near the end of the day, for example 22:30 + 121 minutes, which would end after 24:00. The diff does not show whether such a request gets the new too_long sentence or a different reason, and no test in the diff covers it. Evidence: every new test uses start 11:30.
T3 - contract.test.ts:85-89 - low. The "not a fixed 121" test uses one other value (150) and checks only the start of the message with a regular expression; it does not check that the limit 120 is still named for that value. Evidence: line 88, `expect.stringMatching(/^150 minutes is too long/)`.

Summary: no high-severity finding. One low input-risk question (S1), two low performance notes (P1, P2), and two medium test gaps (T1, T2) plus one low (T3).
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | S1: the message echoes a value derived from the student's input | app/src/availability.ts:49 | low | unsupported | `grep` in validation.ts: line 44 accepts only `/^[0-9]+$/` and makes a Number, line 51 sets end = start + duration, so `end - start` is always a whole number; App.tsx:77 renders `{result.message}` as React text and `grep -r dangerouslySetInnerHTML src` finds nothing; the hostile-input tests (`<img src=x onerror=alert(1)>`) still pass in the 68/68 run |
| performance | P1: the render test mounts the whole App in jsdom and adds time to every run | app/src/contract.test.ts:96 | low | confirmed | `npx vitest run --reporter=verbose`: the render test took 61ms, the direct C3 and C2 tests 0ms each; the whole suite still ran in 830ms, so the cost is real but small and I keep the test |
| tests | T1: the first C3 test uses three toContain fragments, so a reworded message could pass it | app/src/contract.test.ts:80 | medium | unsupported | read contract.test.ts:17-18 (T5) and 111-113 (render test): both assert the whole sentence with an exact match, and with the old availability.ts put back 4 tests failed, so the suite does pin the full message |
| tests | T2: no test for a too-long request near the end of the day (e.g. 22:30 + 121) | app/src/contract.test.ts:75 | medium | confirmed | ran checkAvailability: 22:30 + 121 and 22:00 + 121 give invalid_time "The booking must end by 24:00…", 21:59 + 121 gives too_long with the new message; `grep` finds no test with a late start and more than 120 minutes. It is Week 12's rule order (validation first), not changed by this PR; a follow-up test |
| tests | T3: the "not a fixed 121" test checks only the start of the message for 150, not the limit | app/src/contract.test.ts:88 | low | confirmed | read line 88: `expect.stringMatching(/^150 minutes is too long/)` only; the limit 120 for 150 minutes is not asserted, so a message that dropped the limit for other values would pass this test (T5 and C3 still check it for 121) |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files (git ls-files week-13/app):
  week-13/app/.gitignore
  week-13/app/AGENTS.md
  week-13/app/README.md
  week-13/app/index.html
  week-13/app/package-lock.json
  week-13/app/package.json
  week-13/app/src/App.tsx
  week-13/app/src/availability.ts
  week-13/app/src/booking.test.ts
  week-13/app/src/booking.ts
  week-13/app/src/contract.test.ts
  week-13/app/src/explain-ui.test.ts
  week-13/app/src/explain.test.ts
  week-13/app/src/explain.ts
  week-13/app/src/index.css
  week-13/app/src/main.tsx
  week-13/app/src/validation.ts
  week-13/app/tsconfig.json
  week-13/app/vite.config.ts
Test command (from week-13/app): npm test   (runs vitest run)
```

The answer, unedited:

```text
Background-agent task: regression test for a 121-minute request

Goal
Add (or confirm) a regression test that sends 11:30 + 121 minutes, with the current time 09:00 and the fixed bookings B1 10:00-11:00 and B2 14:00-15:00, and checks that the result is reasonCode "too_long" and that the message names the 120-minute limit. Keep 11:30 + 120 minutes "available" as the boundary check.

Branch and sandbox
- Work on a new, isolated feature branch created from the integration branch, e.g. agent/121-minute-test. Never commit to main or to the integration branch.
- Run in a disposable container or worktree with a copy of the repository, no production data, no deployment credentials and no access to secrets. Network only for `npm ci` from the lockfile; nothing else.
- Use fictional test data only: Room A-101, B1 and B2 as above. No real names, timetables or accounts.

Allowed actions
- Repository inspection: read any file under week-13/app/ (git ls-files, grep, reading src/*.ts).
- Focused edits: only week-13/app/src/contract.test.ts (or a new week-13/app/src/*.test.ts file). Production code such as src/availability.ts, src/booking.ts and src/validation.ts is read-only for this task.
- Local tests: `npm ci` once, then `npm test` (vitest run) from week-13/app. Optionally `npm run build` to type-check.

Forbidden
- Reading, printing or committing secrets, tokens, .env files or keys.
- Changing booking rules, their order or the bookings B1/B2.
- Adding or upgrading dependencies, editing package.json or package-lock.json.
- Pushing to or merging into main or the integration branch, force-pushing, deleting branches.
- Deploying, publishing, or calling external services.

Limits
- Runtime: at most 20 minutes in total; stop and report if `npm test` has not passed after 3 attempts.
- Diff: at most 2 files and about 60 changed lines.

Must return
1. The branch name and its commits (each referencing the issue number).
2. The diff: git diff <base>..<branch> -- week-13/app.
3. The full `npm test` output before and after the change, unedited.
4. A reviewable PR description: Problem (with the issue numbers), Changed files, Test evidence (the new test name and the suite count), Risks.

Approval and merge
- The agent opens the pull request but never merges it. A human reviewer reads the diff and the test log, answers or requests changes, and only a human merges after the review gate is met. No deployment at any point.

Rollback
- If the result is rejected: close the PR and delete the agent branch; nothing reached the integration branch. If a merged change must be undone: git revert the merge commit on the integration branch and re-run npm test.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | #20: add a regression test that sends 11:30 + 121 minutes (now 09:00, B1 and B2 fixed) and checks `too_long` and a message naming 120 and 121; 11:30 + 120 stays `available` |
| Allowed files | edit only app/src/contract.test.ts (or a new app/src/*.test.ts); read-only: app/src/availability.ts, app/src/booking.ts, app/src/validation.ts, app/src/App.tsx, app/README.md, app/AGENTS.md |
| Allowed commands | `git ls-files`, `grep`, `cat`; `npm ci` (lockfile only) and `npm test` in week-13/app; `npm run build` to type-check; `git checkout -b agent/121-minute-test`, `git add`, `git commit`, `git push -u origin agent/121-minute-test`; `gh pr create --base week-13 --draft` |
| Runtime limit | 20 minutes in total; stop and report after 3 failed `npm test` runs |
| Sandbox | a disposable container or git worktree with a fresh clone, Node 22, no secrets and no deploy credentials in the environment; network only to the npm registry for `npm ci`; fictional data only (Room A-101, B1, B2) |
| Forbidden | reading or printing secrets, tokens, keys or `.env` files; any production system or real data; deploying or publishing; pushing to or merging into main or week-13, force-push, deleting branches; editing booking.ts, validation.ts, availability.ts, package.json or package-lock.json; adding dependencies |
| Must return | the branch name and its commits (each with #20), the diff `git diff week-13..agent/121-minute-test -- week-13/app`, the full `npm test` logs before and after, and a draft pull request into week-13 with Problem, Changed files, Test evidence and Risks |
| Human approval | I (Kazbekio) review the diff and the test log on the draft PR and answer or request changes; only I merge, after every gate of 9.3 is yes; the agent never merges |
| Rollback | close the draft PR and delete the agent branch, so nothing reaches week-13; if a merged change is wrong, `git revert -m 1 <merge commit>` on week-13, push, and run `npm test` again |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | #19 and #20 have current and expected behaviour, acceptance criteria (AC2, AC6, C3, C2), an assignee and a label; #20 says "Related to #19"; PR #21's Problem section names #19 and #20 and every branch commit references one of them |
| Diff is focused; no secrets or unrelated changes | yes | the PR's files API and `git diff --stat a8d317d fix/duration-feedback -- week-13/app`: 2 files (src/availability.ts, src/contract.test.ts), +51 / -2, nothing outside week-13/app; `grep` for key-like strings in the added lines finds none; booking.ts, validation.ts and package files untouched |
| Required tests pass and evidence is visible | yes | `npm test` at cbab225: Test Files 4 passed (4), Tests 68 passed (68) (section 5.2); C1-C7 7/7 PASS with unchanged reason codes (5.1); both are in the PR description with before.png and after.png |
| Reviewer questions are answered | yes | 3 persona comments, 3 answers on PR #21 ([1](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626976273), [2](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626976784), [3](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626977466)); comment 1 fixed in cbab225, comments 2 and 3 answered with evidence |
| Human reviewer approves before merge | yes | met as the handout's gate 5 allows ("classmate or documented AI-assisted review workflow"): the AI reviewer persona's sign-off "Decision: approve" ([link](https://github.com/Kazbekio/se-practice/pull/21#issuecomment-7626984474)) was posted at 16:20:17 UTC, before the merge at 16:25:46 UTC. It is a comment from my account, not a GitHub approval, and no human classmate reviewed (solo AI-pair mode) |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | 07f5808 (Merge pull request #21 from Kazbekio/fix/duration-feedback, 2026-12-11 16:25:46 UTC) |
| Blocker and next step (if NO MERGE) | not applicable: merged |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   07f5808 Merge pull request #21 from Kazbekio/fix/duration-feedback
|\  
| * cbab225 Check the 121-minute message on the rendered page (#20)
| * c9cbf57 Add the C3 regression test for 121 minutes (#20)
| * af9e624 Explain the 120-minute limit and the entered duration for long requests (#19)
* | dd5dcaa week-13: evidence - PR #21 review conversation (pr-review.png)
* | 7709b95 week-13: regenerate fix.diff after the review fix on fix/duration-feedback
* | 9173978 week-13: evidence - issues board, before/after screenshots, fix.diff
|/  
* a8d317d week-13: baseline with README and .gitignore
* 9b1fdea Update README.md
* cfab46d Update group time format in README
* d7d7ed4 setup repository
* 837dc4d Initial commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #19 (the message), #20 (the regression test) |
| Branch | fix/duration-feedback (from week-13 at a8d317d) |
| Commit IDs | af9e624 (#19), c9cbf57 (#20), cbab225 (#20, review fix); merge 07f5808 |
| Pull request | #21 https://github.com/Kazbekio/se-practice/pull/21 (fix/duration-feedback → week-13) |
| Reviewer | AI reviewer persona (Claude Code, Opus 5.5 — claude-opus-5-5), solo AI-pair mode; 3 comments answered, sign-off "Decision: approve"; no GitHub approval |
| Test result | `npm test` 68 passed (68) at cbab225 and on week-13 after the merge; baseline 64 passed (64); C1-C7 7/7 PASS, reason codes unchanged |
| Final merge status | MERGED into week-13 as 07f5808; #19 and #20 closed with a comment naming PR #21 |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | Solo AI-pair mode, allowed by the Practice 13 handout: I had no classmate, so "My reviewer" is the AI reviewer persona (Claude Code, Opus 5.5 — claude-opus-5-5) and "The classmate whose PR I review" is none. The checker requires a classmate's GitHub username in both rows; I did not invent one or use a second account. |
| L7 | Same reason: the review I received is by the documented AI reviewer persona, not a classmate's GitHub account, so the reviewer cell is not a GitHub username. The two-plus comments, my answers and the justified decision are on PR #21 and in 7.1. |
| L8 | Same reason: solo AI-pair mode, there was no classmate PR to review, so 7.2 has no PR URL, no comments and no decision. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->
The workflow turned a one-line change into something I could prove. Issue #19 kept the scope to the too_long
message, so C1-C7 showed that every reason code stayed the same and only C3's message changed. The first review
comment on PR #21 was the most useful: my C3 tests called checkAvailability directly and never looked at the
page the student sees. I added a render test in cbab225, and it fails on the old message together with T5. The
second comment, about 120 written both in booking.ts and in the message, I did not fix, because the booking
rules were out of scope; it is now a written risk instead of a hidden one. The AI security finding about echoing
input was unsupported: validation lets only whole numbers through. Closing the issues on the board too early
showed me how easily the trace breaks.
