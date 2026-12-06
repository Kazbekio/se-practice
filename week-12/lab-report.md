# Week 12 — Lab report

**Name:** Shynbulat Kazbek

**Student ID:** 24B032123

**Group:** Monday 16:00 - 19:00

**Date:** 2026-12-06

This is my first practice with Claude Code. I did Weeks 01–11 with OpenAI Codex, and those branches
say so in their own `AI_USAGE.md`. In this practice, Claude Code carried out the implementation,
the builder configuration, the test runs, the screenshots and the Git work while I followed the
process. `AI_USAGE.md` lists exactly what it did.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `1517263` (`week-12: baseline frozen`) |
| Code-based stack (language, framework, test runner) | TypeScript 5, React 18, Vite 5, Vitest 4.1.12 (Node 22.16.0, npm 10.9.2) |
| Low-code builder | Node-RED 4.1.18 with Dashboard 2.0 (`@flowfuse/node-red-dashboard` 1.38.0), self-hosted |
| Assistant (tool) | Claude Code (VS Code extension) |
| Its exact model (with its version, or `not displayed`) | `claude-opus-5-5` (Claude Opus 5.5) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Ubuntu Linux, local terminal through Claude Code) |

Part 0 was done as the README says: `git checkout week-11 -- week-11/app` and
`git mv week-11/app week-12/app`, on branch `week-12` created from `main` (`9b1fdea`). The Week 12
starter files were already in `week-12/` and were byte-identical to `Week_12.zip` (checked with
`diff -r` against a fresh extraction), so nothing was unzipped over them. Node.js was not installed
on the machine, so Claude Code downloaded the official Node 22.16.0 archive, checked its SHA-256
against `SHASUMS256.txt`, and used it from a temporary folder. `npm ci` installed the lockfile.

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `81e5999` (tip of `week-11`, copied unchanged; `HEAD` before the baseline commit was `9b1fdea` on `main`) |
| The availability function (file and name) | `app/src/booking.ts`, `availabilityReason` (six reason codes) and `canBook`; form conversion in `app/src/availability.ts`, `evaluateAvailability` |
| The booking data the page holds now | One room, Room A-101, with one booking B1 10:00–11:00 (`{ start: 600, end: 660 }` in `app/src/App.tsx`). B2 is not there yet. Current time field 09:00, not blocked. |
| The behaviour I expect, in one sentence | The page takes a start and an **end** (not a duration), and the default request 11:00–12:00 at 09:00 shows "Available" because it only touches B1. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

Command, run in `week-12/app/` before any change: `npx vitest run` (log: `evidence/baseline-vitest.txt`;
the build log is `evidence/baseline-build.txt`, `npm run build` exit 0). The last line `exit=0` was added by
the shell (`echo "exit=$?"`), not by Vitest.

```text
$ npx vitest run
9:39:16 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
9:39:16 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-12/app


 Test Files  3 passed (3)
      Tests  35 passed (35)
   Start at  21:39:16
   Duration  522ms (transform 89ms, setup 0ms, import 190ms, tests 124ms, environment 583ms)

exit=0
```

All 35 Week 11 tests passed: 19 `canBook` tests and the R2 UI test in `booking.test.ts`, 14 tests in
`explain.test.ts` and the V2 UI test in `explain-ui.test.ts`. The Vite plugin warnings were already there in Week 11.

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png` is the unchanged Week 11 page at 1280 px, served by `npx vite` on 127.0.0.1:5173, and
captured by Chromium (Playwright) after a click on **Check availability** with the default values: current time
09:00, start 11:00, end 12:00, not blocked. It shows **Available**, the Week 11 *Explain availability* panel and
one existing booking, 10:00–11:00. There is no duration field, no reason code and no message on the page yet.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

As a student, I want to enter a future start time and a duration for Room A-101, so that I see at once
whether the room is available and, if it is not, the exact reason.

Both builds use the fixed data of README §3.1 (B1 10:00–11:00, B2 14:00–15:00, current time 09:00 as an
input, not blocked unless a case says so), the six reason codes and the rule order of README §3.3.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Rule 2 in `booking.ts` (`start > now`, both in minutes from the **Start** and **Current time** fields). Otherwise `past_time` and "Choose a start time later than the current time (09:00)." | Rule 2 switch node with the JSONata test `startMin > nowMin`, values from the form fields `start` and `now`. Otherwise a change node sets `past_time` and the same message. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Rule 1 in the validation module: not a whole number, 0 or less, or end after 24:00 gives `invalid_time` and "Enter the duration as a whole number of minutes, from 1 to 120." (or the 24:00 message). Rule 3: more than 120 gives `too_long` and "A booking can last at most 120 minutes." | Rule 1 switch node (JSONata: duration matches `^[0-9]+$`, is more than 0, end ≤ 1440) gives `invalid_time`; rule 3 switch node (`durationMinutes > 120`) gives `too_long`, with the same messages. |
| SC3 | Overlapping bookings are unavailable. | Rule 5 in `booking.ts`: `start < booking.end && end > booking.start` for B1 and B2. Gives `overlap` and "Overlaps the booking B1 10:00-11:00." Touching (end = 14:00 = B2 start) is not an overlap. | Rule 5 switch node: JSONata filter over the bookings in flow context with the same strict `<` / `>` test. Gives `overlap` and the same message with the booking's id and times. |
| SC4 | Blocked room is unavailable. | Rule 4: the **Room blocked** checkbox (`roomBlocked`) gives `room_blocked` and "Room A-101 is blocked." after rules 1–3. | Rule 4 switch node on the form's `roomBlocked` switch field gives `room_blocked` and the same message. |
| SC5 | Display a clear decision without changing existing bookings. | The result panel shows `isAvailable` (with Available / Unavailable), `reasonCode` and `message`. B1 and B2 are a frozen constant; the rules only read them. The **Existing bookings** list stays on the page for T8. | Three text widgets show `isAvailable`, `reasonCode` and `message`. B1 and B2 live in flow context, written once at deploy; the check only reads them, and requests are never stored as rows. An **Existing bookings** table reads them back for T8. |
| SC6 | Invalid input receives understandable feedback. | Every code has one plain sentence (README §3.3 style), rendered as React text, never as HTML. Empty or malformed times also give `invalid_time` with "Enter the start and the current time as HH:MM." | The same sentences, set by change nodes and shown in a text widget. Empty or malformed times give `invalid_time` with the same sentence. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | a time `HH:MM`, the same day | `<input type="time" name="start">` labelled **Start**, default 11:30 | form field `start`, type *time*, label **Start**, start value 11:30 |
| `durationMinutes` | a whole number of minutes (rule 1: more than 0, end ≤ 24:00) | `<input type="text" inputmode="numeric" name="durationMinutes">` labelled **Duration (minutes)**, default 60; text, so `abc` or `-5` reach validation | form field `durationMinutes`, type *text*, label **Duration (minutes)**, start value 60 |
| `roomBlocked` | yes / no | checkbox `name="roomBlocked"` labelled **Room blocked**, default off | form field `roomBlocked`, type *switch*, label **Room blocked**, start value off |
| `now` | a time `HH:MM` (09:00 in the tests) | `<input type="time" name="now">` labelled **Current time**, default 09:00 | form field `now`, type *time*, label **Current time**, start value 09:00 |
| `bookings` | the fixed list B1 10:00–11:00, B2 14:00–15:00; never changed by a check | `FIXED_BOOKINGS`, a frozen constant, shown in the **Existing bookings** list | flow context `bookings`, set by an inject + change node at deploy, shown in a table widget **Existing bookings** |
| `isAvailable` | true / false | text `isAvailable: true` / `false` next to Available / Unavailable in the result panel | text widget **isAvailable** showing `true` / `false` |
| `reasonCode` | one of `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | text `reasonCode: …` in the result panel | text widget **reasonCode** |
| `message` | the sentence the student sees | text paragraph in the result panel (`role="status"`) | text widget **message** |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validation.ts` (`validateRequest`, `clockToMinutes`) | Rule 1 only. Parses `start` and `now` as `HH:MM`, accepts `durationMinutes` only as digits, and returns `invalid_time` with a sentence when the duration is not a whole number, is 0 or less, or the end is after 24:00 (also for an empty or malformed time). Returns minutes, never a decision. |
| Availability calculation | `app/src/booking.ts` (`availabilityReason`, `firstOverlap`, `canBook`) and `app/src/availability.ts` (`checkAvailability`) | `availabilityReason` applies rules 1–6 in README order on minutes (`start > now`, `end - start > 120`, blocked, `start < b.end && end > b.start`). `checkAvailability` runs validation, then the rules, and returns `isAvailable`, `reasonCode` and `message`. It also holds Room A-101 and the frozen `FIXED_BOOKINGS` B1 and B2. |
| UI display | `app/src/App.tsx` (`App`) and `app/src/index.css` | Form state and display only: the four inputs, the result panel with the three outputs as React text, the Week 11 Explain panel and the **Existing bookings** list. No rule is in this file. |

### 4.2 How to run it

```text
cd week-12/app
npm ci                      # installs the lockfile (Node 22.16.0, npm 10.9.2 used here)
npx vitest run              # 4 test files, 64 tests (evidence/code-vitest.txt)
npm run build               # tsc + vite build (evidence/code-build.txt)
npx vite --host 127.0.0.1 --port 5173 --strictPort   # then open http://127.0.0.1:5173/
```

The browser run of T1–T8 and of the hostile inputs used Playwright 1.59.0 with Chromium from a temporary
folder outside the repository. Its raw output is `evidence/code-ui-run.json`.

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local Smart Campus project (React 18 + TypeScript, Vite 5, Vitest) in week-12/app. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

[Attached: README.md section 3 "The common contract" (3.1-3.5), unchanged - saved as evidence/ai/build-contract.txt]
```

The prompt was the task instruction to Claude Code in this session, with README §3 attached. It is saved as
`evidence/ai/build-prompt.txt`. Only `[environment]` was replaced.

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Claude Code (claude-opus-5-5) answer to build-prompt.txt, with build-contract.txt (README section 3) as the
attached contract. Written in the same session at 21:44 +05:00, after reading week-12/app and before any
source file was changed.

I read the project first. booking.ts already returns the six Week 11 reason codes in the order of README 3.3,
but it works on a start and an end in minutes. availability.ts converts a start/end form, App.tsx holds one
booking (B1) and the Week 11 Explain panel. I will keep the rules and change the input to a start and a
duration. Plan, file by file:

- src/validation.ts (new): validateRequest(form) is rule 1 only. It parses start and now as HH:MM, accepts the
  duration only as a whole number written with digits, and returns invalid_time with a sentence when the
  duration is 0 or less, not a whole number, or the end is after 24:00. A malformed or empty time also gives
  invalid_time. It returns minutes, never a decision.
- src/booking.ts: keep availabilityReason and canBook with the same predicates and order. Change only the
  bookings parameter to a readonly array, so the rules cannot change the data, and move the strict overlap
  test (start < b.end && end > b.start) into firstOverlap so that the message can name the booking.
- src/availability.ts: replace evaluateAvailability with checkAvailability(form, bookings). It runs
  validation, then availabilityReason, and returns the three contract outputs: isAvailable, reasonCode,
  message. It also owns the fixed data: Room A-101 and the frozen FIXED_BOOKINGS B1 10:00-11:00 and
  B2 14:00-15:00.
- src/App.tsx: UI display only. Fields Current time, Start, Duration (minutes) as a text field, Room blocked,
  a Check availability button, a result panel with isAvailable, reasonCode and message as React text, and the
  Existing bookings list for T8. The Explain panel stays and uses the checked start and end.
- src/index.css: a field grid that becomes one column at phone width; the result as a small table.
- Tests: a new src/contract.test.ts with T1-T8, the rule order and the hostile duration inputs abc, -5 and
  <img src=x onerror=alert(1)>. Two existing UI tests (R2 and V2) find controls by the old start/end layout,
  so they need new selectors; their assertions stay the same in meaning. The 19 canBook tests and the 14
  explain tests stay unchanged.

Limitations: the current time is a page input, not the clock, by design; the data is one fictional room held
in memory, so nothing is saved and there is no booking action; messages are English only; I will run the
tests and the build, but the phone-width check is a Chromium viewport, not a real phone. I have not run any
test yet; I will report the real output after the change.
```

The real results after the change are below and in `evidence/`. The first run with the unchanged old tests had
2 failures (R2 and V2), because those tests find controls by their position in the old start/end form
(`evidence/code-old-suite-before-test-update.txt`). After the selectors were updated, the run passed: 4 files,
64 tests (`evidence/code-vitest.txt`, `evidence/code-vitest-verbose.txt`). `npm run build` passed
(`evidence/code-build.txt`).

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/validation.ts` | New: rule 1 (`invalid_time`) for a start and a duration, with three sentences. | accept | It matches README §3.3 rule 1 exactly: not a whole number, 0 or less, or end after 24:00. T4 and the hostile inputs `abc`, `-5` and `<img …>` give `invalid_time`. |
| `app/src/booking.ts` | `bookings` became `readonly`; the overlap test moved into `firstOverlap`. | accept | The six predicates and their order did not change. All 19 Week 11 `canBook` tests pass unchanged, and T7 (touching B2) is still available. |
| `app/src/availability.ts` | `evaluateAvailability` (start/end) replaced by `checkAvailability` (start/duration); B1 and B2 frozen here; the messages. | accept | It returns the three outputs with the exact codes. Only `App.tsx` used the old function. T8 checks that the data is frozen and unchanged. |
| `app/src/App.tsx` | Start + duration form, room select removed (one room), result panel with the three outputs, B2 in the list. | accept | No rule is in the component. Text is rendered by React and never as HTML. The Explain panel still works with the checked start and end. |
| `app/src/index.css` | Grid form that becomes one column at ≤480 px; the outputs as a small table. | modify | In the first desktop screenshot the `reasonCode` value was smaller than the other outputs (the default `<code>` size). One rule (`.outputs dd code`) makes it 1rem and bold. The screenshots were taken again. |
| `app/src/booking.test.ts` | R2 test only: controls found by `name`, and the invalid edit is now duration `0`, not a reversed end. | accept | The old End field no longer exists, so the old line could not run (failure saved). The test still proves R2: feedback follows edits after the first check. |
| `app/src/explain-ui.test.ts` | V2 test only: the blocked checkbox found by `name="roomBlocked"`. | accept | Without the End-of-day checkbox, index `[1]` became *Simulate API failure*. The assertions did not change. |
| `app/src/contract.test.ts` | New: T1–T8, the rule order, the boundaries, the hostile inputs, a UI test that no `<img>` is injected. | accept | Each expected value is copied from README §3.5. Every test ran in the real suite (64 passed). |
| `app/AGENTS.md` | Three lines about the Week 12 files. | accept | It keeps the project instructions true for the next agent. No rule in it changed. |

No booking rule outside README §3.3 was proposed, so there was no `reject`. `package.json` and
`package-lock.json` are unchanged: no dependency was added. The same Claude Code session wrote and reviewed
these changes. There was no separate reviewer, and I did not read every line before acceptance (see
`AI_USAGE.md`).

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

`evidence/code-desktop.png` is the page at 1280 × 900 after T7 (13:00, 60 min): **Available**, `isAvailable
true`, `reasonCode available`, "Room A-101 is available 13:00-14:00.", and the list B1 10:00–11:00,
B2 14:00–15:00. `evidence/code-narrow.png` is the same page at 390 × 844 (Chromium viewport, like a phone)
after T3: **Unavailable**, `room_blocked`, "Room A-101 is blocked." For phone width, the form is a CSS grid
that becomes one column at ≤480 px, the button fills the width, and each output label sits above its value.
The script measured no horizontal scrolling (`horizontalOverflow: false` in `evidence/code-ui-run.json`). I did
not test on a physical phone.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Node-RED 4.1.18 (v4 maintenance line) with Dashboard 2.0 (`@flowfuse/node-red-dashboard` 1.38.0), self-hosted on my computer: editor at `http://127.0.0.1:1880/`, page at `/dashboard/availability` |
| Plan (must be a free one: say so) | free: open-source software under Apache-2.0, self-hosted. There is no account, no subscription and no paid tier involved. |
| Built-in AI used (`no`, or `yes` and for what) | no. Node-RED has no assistant in this install. Claude Code configured the flow (see §5.4 and `AI_USAGE.md`). |
| Export (what is in `lowcode/`) | `flows.json`: the builder's export of all 27 nodes (Admin API `GET /flows`, the same JSON as menu → Export → All flows); `settings.js`; `bookings.csv` with B1 and B2; `README.md` on how to run it |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | `ui-form` "request form", field key `start`, type *time*, label **Start** |
| Duration control | the same form, field key `durationMinutes`, type *text*, label **Duration (minutes)**; text so that `abc` or `-5` reach rule 1 |
| Room-status control | the same form, field key `roomBlocked`, type *switch*, label **Room blocked** |
| Current-time control | the same form, field key `now`, type *time*, label **Current time** (09:00 in every test) |
| Bookings data (where B1 and B2 live) | flow context `bookings`, written once at deploy by inject "on deploy" → change "bookings B1, B2 (fixed data)". Rule 5 and the change node "read bookings for the table" only read it. The `ui-table` **Existing bookings** shows it. Requests are not stored anywhere: there is no table of requests. |
| Availability workflow (the rules, in order) | request form → change "parse request (minutes)" → switch **1 invalid_time?** → **2 past_time?** → **3 too_long?** → **4 room_blocked?** → **5 overlap?** → otherwise **6 available**. Each switch's "is true" output goes to one change node that sets `isAvailable`, `reasonCode` and `message`. Every result goes to the three `ui-text` widgets (**isAvailable**, **reasonCode**, **message**) and to the table refresh. |
| Expressions or scripts (paste each one) | eight JSONata expressions in switch and change nodes, no function (JavaScript) node. They are pasted unchanged from `lowcode/flows.json` in the block below. |

The expressions, exactly as they are in the exported flow:

```text
# change node "parse request (minutes)" (JSONata, applied in this order)
msg.startMin = ( $m := function($t){ $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) }; $type(payload.start) = "string" and $contains(payload.start, /^([01][0-9]|2[0-3]):[0-5][0-9]$/) ? $m(payload.start) : -1 )
msg.nowMin = ( $m := function($t){ $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) }; $type(payload.now) = "string" and $contains(payload.now, /^([01][0-9]|2[0-3]):[0-5][0-9]$/) ? $m(payload.now) : -1 )
msg.duration = ( $d := $trim($string(payload.durationMinutes)); $contains($d, /^[0-9]+$/) ? $number($d) : -1 )
msg.endMin = startMin + duration

# switch node "1 invalid_time?": property (JSONata); "is true" -> output 1, "otherwise" -> output 2
startMin < 0 or nowMin < 0 or duration <= 0 or endMin > 1440

# switch node "2 past_time?": property (JSONata); "is true" -> output 1, "otherwise" -> output 2
startMin <= nowMin

# switch node "3 too_long?": property (JSONata); "is true" -> output 1, "otherwise" -> output 2
duration > 120

# switch node "4 room_blocked?": property (JSONata); "is true" -> output 1, "otherwise" -> output 2
payload.roomBlocked = true

# switch node "5 overlap?": property (JSONata); "is true" -> output 1, "otherwise" -> output 2
( $m := function($t){ $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) }; $count($flowContext("bookings")[$$.startMin < $m(end) and $$.endMin > $m(start)]) > 0 )

# change node "invalid_time": msg.isAvailable = false, msg.reasonCode = "invalid_time", msg.message =
startMin < 0 or nowMin < 0 ? "Enter the start and the current time as HH:MM." : (duration <= 0 ? "Enter the duration as a whole number of minutes, from 1 to 120." : "The booking must end by 24:00. Choose an earlier start or a shorter duration.")

# change node "past_time": msg.isAvailable = false, msg.reasonCode = "past_time", msg.message =
"Choose a start time later than the current time (" & payload.now & ")."

# change node "too_long": msg.isAvailable = false, msg.reasonCode = "too_long", msg.message =
"A booking can last at most 120 minutes."

# change node "room_blocked": msg.isAvailable = false, msg.reasonCode = "room_blocked", msg.message =
"Room A-101 is blocked."

# change node "overlap": msg.isAvailable = false, msg.reasonCode = "overlap", msg.message =
( $m := function($t){ $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) }; $b := $flowContext("bookings")[$$.startMin < $m(end) and $$.endMin > $m(start)][0]; "Overlaps the booking " & $b.id & " " & $b.start & "-" & $b.end & "." )

# change node "6 available": msg.isAvailable = true, msg.reasonCode = "available", msg.message =
"Room A-101 is available " & payload.start & "-" & $formatInteger($floor(endMin / 60), "00") & ":" & $formatInteger(endMin % 60, "00") & "."

# change node "bookings B1, B2 (fixed data)": flow.bookings = (JSON)
[{"id":"B1","start":"10:00","end":"11:00"},{"id":"B2","start":"14:00","end":"15:00"}]
```

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Start values on the form (current time 09:00 as in the code build) | The form's `formValue` and an inject node that sends values to the form were tried. In a newly opened browser the fields stayed empty. I removed both from the flow, and the tester types all four fields in every case (T1–T8 did so). |
| Plain-text output (SC6 without an XSS risk) | The Dashboard 2.0 `ui-text` widget writes its value with `innerHTML` (seen in the dashboard bundle) and has no plain-text option. The messages are therefore fixed sentences. The only values in them are times that passed the `HH:MM` check in rule 1. Security result in §8. |
| Automated tests inside the builder | The free Node-RED install has no runner for flow tests. T1–T8 were run from outside, through the real dashboard page, by a Playwright script (`evidence/lowcode-ui-run.json`). |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

No test result is mocked or typed in: every observed value in §6 came from the deployed flow, read from the
dashboard page in Chromium. What is not real or not complete:

- The flow was not built by drag and drop. Claude Code wrote it as flow JSON
  (`evidence/ai/lowcode-make_flow.py`) and deployed it through the Admin API. The visual editor shows the
  result (`evidence/lowcode-flow-editor.png`), and the export equals the deployed JSON.
- Room A-101, B1 and B2 are fictional fixed data, and the current time is an input, as the contract says.
- It is a local build: no login, no sharing, no HTTPS, no real booking action. Nothing is saved after a check.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `isAvailable true` · `available` · "Room A-101 is available 11:30-12:30." | PASS | Available · `isAvailable true` · `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `isAvailable false` · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS | Unavailable · `isAvailable false` · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `isAvailable false` · `room_blocked` · "Room A-101 is blocked." | PASS | Unavailable · `isAvailable false` · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `isAvailable false` · `invalid_time` · "Enter the duration as a whole number of minutes, from 1 to 120." | PASS | Unavailable · `isAvailable false` · `invalid_time` · "Enter the duration as a whole number of minutes, from 1 to 120." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `isAvailable false` · `too_long` · "A booking can last at most 120 minutes." | PASS | Unavailable · `isAvailable false` · `too_long` · "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `isAvailable false` · `past_time` · "Choose a start time later than the current time (09:00)." | PASS | Unavailable · `isAvailable false` · `past_time` · "Choose a start time later than the current time (09:00)." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `isAvailable true` · `available` · "Room A-101 is available 13:00-14:00." | PASS | Available · `isAvailable true` · `available` · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | **Existing bookings** before T1: B1 10:00–11:00, B2 14:00–15:00; after T7: the same two rows · `unchanged`. The Vitest case T8 also passed: `FIXED_BOOKINGS` is frozen and equal to B1, B2 after T1–T7. | PASS | **Existing bookings** table before T1 and after T7: B1 10:00 11:00, B2 14:00 15:00. Flow context `bookings` read through the Admin API after T7: the same two objects, `array[2]` · `unchanged`. No request rows. | PASS |

How the cases were run: the same Playwright 1.59.0 script logic on both builds. It typed the four inputs into
the live page in Chromium (1280 × 900), clicked **Check availability**, and read the three outputs from the page.
Code build: `http://127.0.0.1:5173/`, run at 21:47:46 (`evidence/code-ui-run.json`). Low-code build:
`http://127.0.0.1:1880/dashboard/availability`, run at 21:53 (`evidence/lowcode-ui-run.json`). The low-code
script waited for each case's own server message on the dashboard WebSocket before reading, so a value from the
case before could not be read by mistake. No case was typed by a person. Screenshots: `evidence/code-desktop.png`
(T7), `evidence/code-narrow.png` (T3), `evidence/lowcode-t3-blocked.png`, `evidence/lowcode-t7-adjacent.png`,
`evidence/lowcode-t8-bookings.png` and `evidence/lowcode-narrow.png` (T1 at 390 px). In the code build, T1–T8 are also Vitest tests in
`app/src/contract.test.ts` (64 of 64 tests passed, `evidence/code-vitest.txt`).

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 3 | 2 |
| Implementation | 2 | 3 |
| Debugging | 1 | 1 |
| Testing | 1 | 2 |

How these were measured: Claude Code wrote a timestamp line at each phase boundary (`date`), and the exact
moments come from file times, commit times and the Node-RED log. The minutes are rounded to the nearest
whole minute. The seconds behind them:

| Measured span | Code-based (from → to, +05:00) | Low-code (from → to, +05:00) |
| --- | --- | --- |
| Detail: setup | Node 22.16.0 ready 21:38:27 → baseline commit 21:42:45, minus the Node-RED install inside it (21:40:12–21:41:52): 2 min 38 s. This covers Part 0, `npm ci`, the baseline run, the screenshot and §1–§2. | Node-RED and Dashboard install 21:40:12–21:41:52, settings and first start up to 21:49:52: about 1 min 52 s |
| Detail: implementation | contract commit 21:43:30 → green build 21:46:13, minus the debugging below: 2 min 28 s | reading the widget fields 21:48:41–21:49:40, writing and deploying the flow 21:49:52–21:51:02, the export 21:54:11–21:54:32: 2 min 30 s (rounded up) |
| Detail: debugging | R2/V2 selector failures 21:45:30–21:45:45, screenshot review and the `reasonCode` font fix 21:47:10–21:47:59: about 64 s | the form start values (inject and `formValue`) and the `ui-text` check 21:51:02–21:52:15: 73 s |
| Detail: testing | test script and browser run of T1–T8, screenshots, `npm audit` 21:46:22–21:47:10: about 48 s | T1–T8 run, including one failed run of my own test script (it read the page too early) and its fix, 21:52:15–21:53:31; editor screenshots to 21:54:11; `npm audit` 21:54:32–21:54:50: 134 s |

These are the minutes of an AI agent (Claude Code), not of a student working by hand. The time Claude Code spent
reading the repository before Part 0 (21:33:55–21:38:27) is in neither column. The code build started from
Week 11's working rules; the low-code build started from an empty builder.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 1 |

The low-code defect is the form start values: the fields open empty in a new browser (§5.3). The security findings
of §8 (dev-server advisories, the open Node-RED editor, the `innerHTML` widget) are counted there, not here.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | `git diff` of small TypeScript files in the pull request: a rule change is one line in `booking.ts`, and Vitest (64 tests) runs on every change | Only through the export: the deployed flow is one 27-node `flows.json`. Each rule is a JSONata string inside JSON, next to node ids and x/y positions, so a diff is noisy. The editor shows only the nodes changed since the last deploy. |
| How it is exported | It is the source itself; `npm run build` makes a static `dist/` that any web server can serve | Editor menu → Export → All flows (or `GET /flows`) gives `flows.json`. It imports only into Node-RED with a compatible `@flowfuse/node-red-dashboard`. |
| How it is version-controlled | Git: every change is a commit on `week-12` (`app/`) | Not by the builder in this setup: Node-RED Projects (Git inside the editor) is off by default. The export was committed to Git by hand (`lowcode/flows.json`), so a change made after the last export would be lost from history. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Build and repair time (implementation + debugging) was 3 minutes for the code build and 4 minutes for the low-code build (§7.1). | measured |
| Testing took 1 minute on the code build and 2 minutes on the low-code build; the dashboard needed a script change to wait for each server reply. | measured |
| `npm audit` found 2 advisories in the code build, both in development packages (0 in production), and 48 in the builder install (27 moderate, 20 high, 1 critical). | measured |
| The visual flow shows the rule order more clearly than the code: the five switch nodes form a staircase in README order. | impression |
| The code build is easier to review: a rule is one readable line in `booking.ts`, but in `flows.json` it is a long JSON string. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration on both live pages. Searched `app/src` for `innerHTML`, `dangerouslySetInnerHTML` and `eval(`. Read how the Dashboard `ui-text` widget renders its value. | ok | issue | Both builds returned `invalid_time` with the duration sentence for all three (`evidence/code-ui-run.json`, `evidence/lowcode-ui-run.json` → `hostile`). Code: React renders the message as text and there are no matches in `app/src`; the Vitest case "no element is injected" passed. Low-code: the input is rejected too, but `ui-text` writes its value with `innerHTML` (`evidence/security-checks.txt`) and has no plain-text option. It is safe now only because no raw input reaches a message. One later change to a message, for example echoing the duration, would make an XSS hole. |
| Permissions and public sharing | Who can open or change each build: listening addresses (`ss -ltn`), and Admin API calls with no credentials. | ok | issue | Code: the dev server listens on 127.0.0.1:5173 only. Nothing is deployed and there is no share link. The source is in my public GitHub repo with fictional data only. Low-code: the editor and Admin API have **no login**. `GET /flows` and `GET /settings` return HTTP 200 with no token, and `/auth/login` returns `{}` (no `adminAuth`). Anyone who reaches port 1880 can read and replace the flow. Only `uiHost: 127.0.0.1` limits this, and there is no share link (`evidence/security-checks.txt`). |
| Secrets | Searched `app/` and `lowcode/` for key-like strings; checked the flow for credentials; looked at every screenshot. | ok | ok | No matches (`evidence/security-checks.txt`, checker A2). The code build has no API key: the Week 11 explanation uses a local mock adapter. The flow has no credential nodes and no `flows_cred.json`. `credentialSecret` is `false` because there is nothing to encrypt. The screenshots show only fictional data. |
| Connector access | Listed what each build connects to. | n/a | ok | Code: n/a because there is no connector. B1 and B2 are a frozen constant in `availability.ts`, and the page makes no network request for a check. Low-code: the flow uses only inject, change, switch and Dashboard nodes (`evidence/security-checks.txt`). It has no HTTP, database or MQTT node. The data is flow context in memory, and the page talks only to the same Node-RED server over its WebSocket. |
| Dependency and platform updates (SCA) | `npm audit` on `app/` (all and `--omit=dev`) and on the Node-RED install; checked the latest versions with `npm view`. | issue | issue | Code: 2 advisories, esbuild (moderate) and vite (high), both in the dev server only; production dependencies have 0 (`evidence/code-npm-audit.txt`, `code-npm-audit-prod.txt`). The fix needs vite 8, a breaking change, so it was not applied without approval (`AGENTS.md`). I patch it through `package.json`. Low-code: 48 advisories (27 moderate, 20 high, 1 critical in `cross-spawn`), all under `node-red` 4.1.18 (`evidence/lowcode-npm-audit.txt`); 5.0.10 is the latest release. Because I self-host it, I patch the builder; on a cloud plan the vendor would. |
| Safe manual runtime checks (DAST) | The three hostile durations above, typed into **my own** running builds on 127.0.0.1 with Playwright, watching for a browser dialog and for an injected `<img>`. | ok | ok | Code: no dialog, 0 `<img>` elements, `invalid_time` each time. Low-code: no dialog, 0 `<img>` in the text widgets, `invalid_time` each time (`evidence/lowcode-hostile-input.png`). No third-party server was scanned: not nodejs.org, not npm, not GitHub, not FlowFuse. |

**Only my own builds and my own account were tested:** yes

Both builds ran only on 127.0.0.1 on my computer. The only outside services used were downloads (Node.js, npm
packages) and my own GitHub repository, and none of them was scanned or tested.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
