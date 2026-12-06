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

Two details differ from the plan written in §3.3 before the build. The result panel uses `aria-live="polite"`
instead of `role="status"`, because the Week 11 V2 test reads the first `role="status"` element (the explanation).
The page has no room select any more, because the contract has one room.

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
| T1 | 11:30, 60 min | Available · `available` | Available · `isAvailable true` · `available` · "Room A-101 is available 11:30-12:30." | PASS | `isAvailable true` · `available` · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `isAvailable false` · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS | `isAvailable false` · `overlap` · "Overlaps the booking B1 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · `isAvailable false` · `room_blocked` · "Room A-101 is blocked." | PASS | `isAvailable false` · `room_blocked` · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · `isAvailable false` · `invalid_time` · "Enter the duration as a whole number of minutes, from 1 to 120." | PASS | `isAvailable false` · `invalid_time` · "Enter the duration as a whole number of minutes, from 1 to 120." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · `isAvailable false` · `too_long` · "A booking can last at most 120 minutes." | PASS | `isAvailable false` · `too_long` · "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · `isAvailable false` · `past_time` · "Choose a start time later than the current time (09:00)." | PASS | `isAvailable false` · `past_time` · "Choose a start time later than the current time (09:00)." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · `isAvailable true` · `available` · "Room A-101 is available 13:00-14:00." | PASS | `isAvailable true` · `available` · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | **Existing bookings** before T1: B1 10:00–11:00, B2 14:00–15:00; after T7: the same two rows · `unchanged`. The Vitest case T8 also passed: `FIXED_BOOKINGS` is frozen and equal to B1, B2 after T1–T7. | PASS | **Existing bookings** table before T1 and after T7: B1 10:00 11:00, B2 14:00 15:00. Flow context `bookings` read through the Admin API after T7: the same two objects, `array[2]` · `unchanged`. No request rows. | PASS |

Correction after §9.3 (claim C8): the low-code page has no Available / Unavailable text, so its cells now show
only the three widget values. The code page does show the word (`.result`, field `shown` in `code-ui-run.json`).
§9.3 also has 13 extra edge and mixed-rule cases, run on both builds.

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
| Unresolved defects (a number) | 0 | 2 |

The low-code defects: (1) the form start values: the fields open empty in a new browser (§5.3); (2) every open
dashboard shows the last result of any user. A browser that never submitted showed another browser's T7 and T2
results, and a newly opened browser showed the last result on load. This was found while checking claim C6 in
§9.3 (`evidence/claims-run.json`, `evidence/claims-run-browserB.png`). Dashboard 2.0 has client-constraint settings
that may fix this; they were not tried. The security findings
of §8 (dev-server advisories, the open Node-RED editor, the `innerHTML` widget) are counted there, not here.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | `git diff` of small TypeScript files in the pull request: a rule change is one line in `booking.ts`, and Vitest (64 tests) runs when it is started (`npx vitest run`); the repository has no CI or Git hook (claim M3) | Only through the export: the deployed flow is one 27-node `flows.json`. Each rule is a JSONata string inside JSON, next to node ids and x/y positions, so a diff is noisy. The editor shows only the nodes changed since the last deploy. |
| How it is exported | It is the source itself; `npm run build` makes a static `dist/` that any web server can serve | Editor menu → Export → All flows (or `GET /flows`) gives `flows.json`. It imports only into Node-RED with a compatible `@flowfuse/node-red-dashboard`. |
| How it is version-controlled | Git: every change is a commit on `week-12` (`app/`) | Not by the builder in this setup: Node-RED Projects (Git inside the editor) is off by default. The export was committed to Git by hand (`lowcode/flows.json`), so a change made after the last export would be lost from history. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Build and repair time (implementation + debugging) was 212 s for the code build and 223 s for the low-code build, an 11 s difference. Rounded per phase, §7.1 shows it as 3 against 4 minutes (claim K1). | measured |
| Testing took 1 minute on the code build and 2 minutes on the low-code build; the dashboard needed a script change to wait for each server reply. | measured |
| `npm audit` found 2 advisories in the code build, both in development packages (0 in production), and 48 in the builder install (27 moderate, 20 high, 1 critical). | measured |
| The visual flow shows the rule order more clearly than the code: the five switch nodes form a staircase in README order. | impression |
| The code build is easier to review: a rule is one readable line in `booking.ts`, but in `flows.json` it is a long JSON string. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Typed `abc`, `-5` and `<img src=x onerror=alert(1)>` as the duration on both live pages. Searched `app/src` for `innerHTML`, `dangerouslySetInnerHTML` and `eval(`. Read how the Dashboard `ui-text` widget renders its value. | ok | issue | Both builds returned `invalid_time` with the duration sentence for all three (`evidence/code-ui-run.json`, `evidence/lowcode-ui-run.json` → `hostile`). Code: React renders the message as text and there are no matches in `app/src`; the Vitest case "no element is injected" passed. Low-code: the input is rejected too, but `ui-text` writes its value with `innerHTML` (`evidence/security-checks.txt`) and has no plain-text option. The messages repeat the start and the current time the student typed (corrected after claim S3 in §9.3), but only after the anchored `HH:MM` check of rule 1. With the time picker removed, `<img src=x onerror=alert(1)>` as start and `09:00<img …>` as now gave `invalid_time` on both builds, with no `<img>` and no dialog (`evidence/claims-run.json`). A later change that echoes an unchecked value, for example the duration, would make an XSS hole. Neither server sends a CSP header. |
| Permissions and public sharing | Who can open or change each build: listening addresses (`ss -ltn`), and Admin API calls with no credentials. | ok | issue | Code: the dev server listens on 127.0.0.1:5173 only. Nothing is deployed and there is no share link. The source is in my public GitHub repo with fictional data only. This `ok` holds only while the dev server stays local: its known advisories (SCA row) let a website read dev-server responses while it runs. Low-code: the editor and Admin API have **no login**. `GET /flows` and `GET /settings` return HTTP 200 with no token, and `/auth/login` returns `{}` (no `adminAuth`). Anyone who reaches port 1880 can read and replace the flow. Because the `exec` node is enabled and Node-RED runs as my user, that person could also deploy an `exec` node and run commands as me (each step shown except the last; not executed). The server does not check the Host header (`Host: attacker.example` gets HTTP 200), so a web page might reach it through DNS rebinding. Only `uiHost: 127.0.0.1` limits this, and there is no share link. Also, every open dashboard shows the last result of any user (claim C6). Evidence: `evidence/security-checks.txt`, `evidence/claims-checks.txt`, `evidence/claims-run.json`. |
| Secrets | Searched `app/` and `lowcode/` for key-like strings; checked the flow for credentials; looked at every screenshot. | ok | ok | No matches (`evidence/security-checks.txt`, checker A2). The code build has no API key: the Week 11 explanation uses a local mock adapter. The flow has no credential nodes and no `flows_cred.json`. `credentialSecret` is `false` because there is nothing to encrypt. The screenshots show only fictional data. |
| Connector access | Listed what each build connects to. | n/a | ok | Code: n/a because there is no connector. B1 and B2 are a frozen constant in `availability.ts`, and the page makes no network request for a check. Low-code: the flow uses only inject, change, switch and Dashboard nodes (`evidence/security-checks.txt`). It has no HTTP, database or MQTT node. The data is flow context in memory, and the page talks only to the same Node-RED server over its WebSocket. |
| Dependency and platform updates (SCA) | `npm audit` on `app/` (all and `--omit=dev`) and on the Node-RED install; checked the latest versions with `npm view`. | issue | issue | Code: 2 advisories, esbuild (moderate) and vite (high), both in the dev server only; production dependencies have 0 (`evidence/code-npm-audit.txt`, `code-npm-audit-prod.txt`). The vite group includes path traversal in `.map` handling and files outside `server.fs.allow` being served (`evidence/claims-checks.txt`), and the T1–T8 run used this dev server. The fix needs vite 8, a breaking change, so it was not applied without approval (`AGENTS.md`). Patching it through `package.json` is my job, and it is **not done yet**. Low-code: 48 advisories (27 moderate, 20 high, 1 critical in `cross-spawn`), all under `node-red` 4.1.18 (`evidence/lowcode-npm-audit.txt`); 5.0.10 is the latest release. Because I self-host it, I patch the builder; on a cloud plan the vendor would. |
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
| Functional tests | 8/8 | 8/8 | §6: the same eight cases on both live pages (`evidence/code-ui-run.json`, `evidence/lowcode-ui-run.json`). The code build also runs T1–T8 in Vitest (64/64 passed). |
| Build and repair time | 3 min (212 s) | 4 min (223 s) | §7.1: implementation + debugging, 2 + 1 for code and 3 + 1 for low-code, from timestamps. In seconds the gap is only 11 s. These are AI-agent minutes, and the code build reused Week 11's rules. |
| Customization | Full: any layout, text and behaviour. The `reasonCode` font was fixed with one CSS rule, and the output is plain React text. | Limited to the widget options: the form start values could not be made to appear, and `ui-text` has no plain-text mode. | §4.4 (`index.css` modify), §5.3 (two rows), `evidence/security-checks.txt` |
| Security controls | 1 `issue` of 6 rows: dev-server advisories (production 0) | 3 `issue` of 6 rows: `innerHTML` text widget; no editor/Admin API login (with `exec` enabled); results shown to every open browser; 48 builder advisories | §8, `evidence/security-checks.txt`, `evidence/code-npm-audit*.txt`, `evidence/lowcode-npm-audit.txt` |
| Versioning / portability | Git line-by-line history of small files; `npm run build` gives static files for any web server | One 27-node JSON export, committed by hand (Projects off); it runs only in Node-RED with Dashboard 2.0 | §7.3, `lowcode/flows.json`, `lowcode/README.md` |
| Ongoing cost | 0 licence cost; static hosting; upkeep = dependency updates in `package.json` (vite 8 is waiting) | 0 licence cost (Apache-2.0, self-hosted), but a Node.js server must run all the time, and I must patch it (node-red 4.1.18 → 5.0.10 is waiting). A hosted Node-RED plan was not used or priced. | §5.1, §8 SCA row, `npm view` results in §8 |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
You are acting as a plain AI chat for a student's lab. Do not use any tools and do not read any files; answer only from the message below. After your answer, add one last line: `Model: <the exact model ID from your system prompt>`.

----- USER MESSAGE START -----
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

[Attached: lab-report.md sections 3, 6, 7 and 8, as they were at 22:00 - full text in evidence/ai/compare-attachments.md]
----- USER MESSAGE END -----
```

Where it was sent: a new Claude subagent started from this Claude Code session, with a fresh context (no history
of this session). The first line (the frame) was added by Claude Code, so that the agent answers like a chat and
names its model. The deck's prompt is unchanged. The whole message, attachments included, is
`evidence/ai/compare-sent.txt`. The agent made 0 tool calls and reported `Model: claude-opus-5-5`.

The answer, unedited. Every line is indented by two spaces only so that its own `## 1.`, `## 2.` headings are
not read as headings of this report. The raw file is `evidence/ai/compare-answer.txt`.

```text
  ## Overall

  On the eight shared cases (T1–T8) the two builds behave the same, and the evidence for that is strong. The expected values were fixed before either build, both ran the same script logic, the runs were saved as JSON, and the observed outputs match the expected ones. Outside those eight cases the evidence is uneven. In several places the report concludes more than its evidence shows:

  - **Correctness:** the builds are equal on T1–T8, but only the code build has evidence beyond them (64 Vitest cases). Neither build is tested at the edges of its rules. The low-code build was tested with only one browser open at a time, and with several users its results may be shown to all of them.
  - **Maintainability:** the code build is better here, and what the two artifacts look like supports this. The claim that "Vitest runs on every change" is not backed by any evidence.
  - **Portability:** the code build is more portable on paper (a static `dist/`), but it was only ever tested on the Vite dev server. The low-code flow runs only on Node-RED with a compatible dashboard, and the report doesn't show those versions pinned anywhere.
  - **Cost:** mostly not measured. Agent minutes are not cost, and the minute differences are within rounding.
  - **Security:** the low-code build has the larger and more serious exposure. Its admin API has no login, which means anyone who can reach it can run code on the computer. Its output widget renders HTML, and the messages already repeat times the user typed. The code build's `ok` ratings depend on a dev server with two open advisories, and that dev server is currently the only way the build runs.

  ## 1. Correctness

  | ID | Risk (build) | Observable evidence that would verify it |
  | --- | --- | --- |
  | C1 | Rule edges untested (both) | Run on both live pages: start 09:00 with now 09:00 (expect `past_time`, because the test is strict `>`); 11:30 with 1 and with 120 min (`available`); 23:00/60 (`available`, message ends 24:00); 23:30/31 (`invalid_time`, 24:00 sentence); 09:30/30 ending at B1's start and 11:00/30 starting at B1's end (`available`); 09:30/120, which covers all of B1 (`overlap`). Any difference between the builds, or from README §3.3, is a defect. |
  | C2 | Inputs that break two rules at once untested (both) | 08:00/30 blocked gives `past_time`. 10:00/121 gives `too_long`, not `overlap`. 10:30/60 blocked gives `room_blocked`, not `overlap`. 23:30/121 gives `invalid_time`, because rule 1 checks the 24:00 limit before rule 3. Confirm with the README that this last one is intended: a student who types 121 late in the day gets the 24:00 sentence, not "too long". |
  | C3 | The two builds may read the duration differently | The code's "whole number" check is not shown. The flow uses the regex `^[0-9]+$`. If the code uses `Number()` plus `isInteger`, it accepts `60.0`, `+60`, ` 60`, `6e1` and `0x3C`, and the flow rejects them. Evidence: send those inputs, plus `060`, full-width `６０` and a 25-digit number, to both builds and compare the reason codes. Quote the code's check line. |
  | C4 | Messages may contain fixed text instead of the inputs (both) | Every test used now = 09:00, so "(09:00)" might be typed into the message rather than taken from the input. Evidence: now 10:00 and start 09:30 must say "(10:00)". Also check that 23:00/60 shows "23:00-24:00". |
  | C5 | "Validation error" is shown as "Unavailable" (both) | T4–T6 expect a validation error. Both pages show "Unavailable · isAvailable false" and were marked PASS on the reason code alone. Evidence: the README §3.5 wording, or the instructor's answer, on what a validation error should look like. If it should look different from "room not available", T4–T6 only partly pass on both builds. This also affects SC6 (understandable feedback). |
  | C6 | Low-code results may be shown to other users | Open two Playwright browser contexts on the dashboard. Run T2 in A and check whether B's widgets change to `overlap`. Then open a fresh third context and see whether it shows A's last result. In `flows.json`, look at the `ui-base` node's `acceptsClientConfig` (is `ui-text` listed?) and `includeClientData`. As far as I know, Dashboard 2 sends a widget update to every connected client unless these are set. Also log the WebSocket frames for one case: if the three widgets get three separate messages, they can briefly disagree with each other. |
  | C7 | The known defect (empty start values) may hide more | Open a fresh browser profile and screenshot the page on load. Click **Check availability** without typing anything. Then fill in only start and duration, leaving the switch untouched. This shows what a student actually sees first, and whether an untouched switch counts as "not blocked". |
  | C8 | The saved test runs may not match what was committed | Code: `code-ui-run.json` (21:47:46) falls inside the font-fix window (21:47:10–21:47:59). Rerun the tests on commit `a281414` and compare. Low-code: the run was at 21:53, the export at 21:54:11–21:54:32, with editor work in between. Compare a sorted `GET /flows` (or its v2 `rev`) with `lowcode/flows.json`, then import the committed file and rerun T1–T8. Also check the raw JSON to see whether the low-code observed column's "Available" word came from the page or was added by the script: §3.2 describes only three widgets. |
  | C9 | T8 proves little (both) | Neither build can write bookings at all, so "unchanged" is guaranteed by design. Code: `Object.freeze` only freezes the top level; check `Object.isFrozen(FIXED_BOOKINGS[0])`. Low-code: search `flows.json` for any other node that writes `flow.bookings`. Also see S1: anyone with editor access can change the bookings. |

  ## 2. Maintainability

  What the artifacts look like supports the report's view that the code build is easier to maintain. The low-code weaknesses (noisy JSON diffs, a manual export, no unit tests) are real and come from how the builder works, not from opinion. The "visual staircase" point is correctly labelled an impression.

  | ID | Risk | Evidence |
  | --- | --- | --- |
  | M1 | The committed low-code flow can drift from the deployed one (manual export, Projects off) | The C8 comparison now, plus a repeatable check later: a hook or CI step that compares `GET /flows` with the repo, or Projects turned on. |
  | M2 | "One line vs noisy JSON" is only an impression | Make the same change in both builds (for example, max 120 to 90). Record the `git diff --stat` for each, the time to review it, and whether a test fails without updating the tests. Also confirm the low-code Playwright script is committed and runs with one command. |
  | M3 | "Vitest runs on every change" may not be automatic | A CI workflow file and a run linked to the PR, or a pre-commit hook. If neither exists, reword it to "runs when invoked". |

  ## 3. Portability

  | ID | Risk | Evidence |
  | --- | --- | --- |
  | P1 | The code build was tested only on the dev server | Run `npm run build`, serve `dist/` with a different static server, and rerun T1–T8 and the hostile inputs. Save a HAR file showing no requests to other servers. |
  | P2 | The low-code flow depends on Node-RED and dashboard versions that aren't shown pinned | A committed `package.json` and lockfile for Node-RED and for the userDir that holds `@flowfuse/node-red-dashboard`. Import `lowcode/flows.json` into clean installs of 4.1.18 and 5.0.10 and rerun T1–T8. Check whether `settings.js` (with `uiHost`) is committed (see S2). Moving the rules to another platform would mean rewriting the JSONata, while the TypeScript rules could be reused on a server. |
  | P3 | Only Chromium was tested (both) | Run the same script in Playwright's Firefox and WebKit, paying attention to the `type="time"` fields. |

  ## 4. Cost

  Cost is the weakest part of the report. The only data is agent minutes:

  - In seconds, build plus repair was 212 s for the code build and 223 s for the low-code build, an 11 s difference.
  - The totals are 418 s and 469 s.
  - The "3 vs 4 minutes" in §7.4 comes from rounding each phase separately.

  The effort comparison is also uneven in other ways:

  - It is one run, by an AI agent, working on both builds at once.
  - The code build started from Week 11's rules, and its setup time includes writing report §1–§2.
  - The low-code flow was probably written as JSON (70 s for 27 nodes), not built by hand in the visual editor.

  | ID | Risk | Evidence |
  | --- | --- | --- |
  | K1 | The effort claim is overstated | Report the seconds, not minutes rounded per phase. Add the agent log showing how the flow was made (`POST /flows` or a file write, versus the editor). If it was written as JSON, the low-code minutes don't measure a visual builder. |
  | K2 | Running cost is not measured | Memory (RSS) of the Node-RED process when idle, against no server at all for a static site. `du -sh` of `dist/`, `app/node_modules` and the Node-RED install. What it takes to host each: a static host versus an always-on Node process with login and TLS. The licence fields of `node-red` and the dashboard package. |
  | K3 | Patching cost is not measured | In a branch, upgrade to vite 8 and to Node-RED 5. Record the time to get T1–T8 green again and the advisory counts afterwards. |

  ## 5. Security

  The report does not treat the low-code build as secure just because it is low-code, which is right. But it understates how serious the low-code findings are. It also gives the code build `ok` on conditions it hasn't verified.

  | ID | Risk | Evidence |
  | --- | --- | --- |
  | S1 | The admin API with no login lets anyone run code on the computer (low-code), not only "replace the flow" | You already have the HTTP 200 responses with no token. Add: which OS user runs Node-RED (`ps -o user= -p <pid>`), and `GET /nodes` showing exec and function nodes are available. Whoever can call `POST /flows` can run commands as that user, including reaching its SSH keys and GitHub tokens. To show it fixed: after setting `adminAuth`, `GET /flows` with no token must return 401. |
  | S2 | Listening only on 127.0.0.1 is not full protection (low-code) | `ss -ltnp \| grep 1880` must show only 127.0.0.1 (no 0.0.0.0 and no `[::]`). Run `curl -H 'Host: attacker.example:1880' http://127.0.0.1:1880/flows`: a 200 means Node-RED doesn't check the Host header, so a web page could reach the editor through DNS rebinding. Check whether other accounts exist on the machine. Check whether `settings.js` is in the repo: Node-RED listens on all interfaces by default. |
  | S3 | The HTML-rendering widget already shows user input (low-code) | The report says "no raw input reaches a message". The messages themselves contradict this: "available 11:30-12:30" and "(09:00)" repeat **start** and **now**. Evidence: (a) the render line in the installed dashboard package, with file and version; (b) the expressions that build those two messages (raw strings, or rebuilt from minutes?) and whether the HH:MM check is anchored; (c) on your own instance, skip the time picker (remove `type` in devtools, or replay a changed WebSocket frame) and send now = `09:00<img src=x onerror=alert(1)>` and start = `<img src=x onerror=alert(1)>`, watching for a dialog or an injected `<img>`. Also run `curl -sI` to see whether any CSP header is sent. If C6 is also true, an injection reaches every connected viewer. |
  | S4 | "Dev only" advisories are a live exposure (code) | The advisory IDs in `code-npm-audit.txt` and what each needs to be exploited, `npm ls vite esbuild`, and the `server.host` and `server.fs` settings in the vite config. The well-known esbuild moderate advisory lets any website read dev-server responses (confirm the ID). If the vite advisory is a file-access bypass, a page visited while the dev server runs could read local files. "0 in production" only matters once `dist/` is what gets served. |
  | S5 | The low-code dependency audit may be incomplete | Run `npm ls @flowfuse/node-red-dashboard` to find where it is installed, then run `npm audit` there (the userDir). Find the advisory ID behind the cross-spawn "critical" and check whether untrusted input can reach it. |
  | S6 | "On a cloud plan the vendor would patch" | The provider's shared-responsibility documentation. Usually only the runtime moves to the vendor. The flow logic, the choice of widget (S3), the login settings (S1) and any added nodes stay with you. |
  | S7 | Secrets kept safe only by a public-repo habit (low-code) | `git ls-files lowcode/` shows no `flows_cred.json`, `.config.*.json` or `.sessions.json`. If a credential node is ever added, `credentialSecret: false` stores the credentials unencrypted. |

  ## Unsupported assumptions

  1. 8/8 on both builds means equally correct. This ignores the edge cases (C1–C3) and that only the code build has unit tests.
  2. A "validation error" is the same as "Unavailable" plus a reason code (C5).
  3. The low-code build has one user at a time (C6).
  4. No raw input reaches a message. The messages repeat start and now (S3).
  5. Listening only on 127.0.0.1 means nobody else can reach the editor (S2).
  6. "Dev-only" advisories mean no exposure, even though the dev server is the only way the build runs (S4, P1).
  7. The committed artifacts are the ones that were tested (C8).
  8. A one-minute difference means a difference in effort, and minutes measure cost (K1, K2).
  9. "Frozen" means immutable, and "unchanged" means a lot when there is no way to write (C9).
  10. Vitest runs automatically (M3).
  11. Auditing the Node-RED install covers the dashboard too (S5).
  12. A cloud plan moves security work to the vendor (S6).
  13. It is acceptable for **now** and **Room blocked** to come from the user. That is fine for the lab, but SC1 and SC4 then only hold as display logic: anyone can untick **Room blocked**. Evidence for real use: where these values would come from on a server.

  ## Changes I'd make to the report

  - **§7.4:** replace "3 vs 4 minutes" with the seconds (212 s vs 223 s) and state the head start and the interleaved work.
  - **§7.2:** show the open security findings next to the defects: code 0 defects + 1 open dependency finding; low-code 1 defect + 3 security findings.
  - **§8, low-code permissions:** state the impact as running code as the Node-RED user.
  - **§8, low-code input handling:** correct the reasoning to cover the repeated time values, and add the hostile test on the time fields (S3).
  - **§8, code permissions:** add a condition to `ok`: it holds only while the dev server is local and the advisories can't be exploited in this setup.
  - **Add a cost row** (K2, K3).
  - **§8, dependency row:** reword "I patch it through `package.json`" so it doesn't read as if the fix was applied.

  Model: claude-opus-5-5
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| C6: "with several users its results may be shown to all of them" (low-code) | Two separate browser contexts on the dashboard. Browser B never submitted but showed A's T7 result and then A's T2 result; a newly opened browser C showed A's last result on load. In the code build, B and C showed nothing (`evidence/claims-run.json` → `multiUser`, `evidence/claims-run-browserB.png`). Now counted as low-code defect 2 (§7.2). | confirmed |
| S3: "the messages already repeat times the user typed" (my §8 said no raw input reaches a message) | The available and past_time messages use `payload.start` and `payload.now` (§5.2), so my sentence was wrong; §8 is corrected. These values reach a message only after the anchored `HH:MM` check of rule 1. With the time picker removed, hostile `start` and `now` text gave `invalid_time`, no `<img>` and no dialog on both builds. Neither server sends a CSP header (`evidence/claims-checks.txt`). | confirmed |
| C8: whether the low-code observed column's "Available" word "came from the page or was added by the script" | The low-code page has no Available / Unavailable text. The word came from the formatter that filled §6 from `isAvailable`. §6 now shows only the three widget values for low-code. | confirmed |
| K1: "build plus repair was 212 s for the code build and 223 s for the low-code build, an 11 s difference" | Recomputed from §7.1: 148 + 64 = 212 s and 150 + 73 = 223 s. The 3 against 4 minutes comes from rounding each phase. §7.4 and §9.4 now give the seconds. | confirmed |
| M3: "Vitest runs on every change" is not backed by evidence | The repository has no `.github` workflow, no `.husky` and no pre-commit hook (`evidence/claims-checks.txt`). Vitest runs only when started. §7.3 is reworded. | confirmed |
| S4: the "dev only" advisories are a live exposure (code) | `npm audit --json`: esbuild GHSA-67mh-4wv8-2f99 (any website can read dev-server responses) and vite advisories, including path traversal in `.map` handling and files outside `server.fs.allow` being served. The T1–T8 run used this dev server, and `vite.config.ts` sets no `server` options. §8 now gives the code `ok` only on that condition. | confirmed |
| The low-code build was not tested beyond T1–T8 (C1, C2) | True: only the code build had boundary tests (Vitest). I ran 13 edge and mixed-rule cases on both live pages: start = now, 1 and 120 min, end at 24:00 and 24:01, touching B1 on both sides, covering B1, past + blocked, 121 over B1, overlap + blocked, 121 late, now 10:00 (C4). 13/13 matched README §3.3 on both builds (`evidence/claims-run.json` → `edges`). | confirmed |
| S1: the open Admin API "lets anyone run code on the computer" | `POST /flows` without a token was accepted (every deploy in this lab, HTTP 204). `GET /nodes` shows `node-red/exec` and `node-red/function` enabled, and Node-RED runs as my user. I did not deploy an `exec` node to prove the last step. | plausible |
| S2: Node-RED may not check the Host header, so DNS rebinding could reach the editor | `curl -H "Host: attacker.example:1880" http://127.0.0.1:1880/flows` returned HTTP 200, and `ss` shows only 127.0.0.1. A rebinding attack itself was not tried. | plausible |
| C3: "the two builds may read the duration differently" | The code uses the same `^[0-9]+$` test after trim (`validation.ts` line 25), not `Number()` + `isInteger`. Eight inputs (`60.0`, `+60`, ` 60`, `6e1`, `0x3C`, `060`, `６０`, 25 digits) gave the same reason codes on both builds. Only the 25-digit message differs (duration sentence against the 24:00 sentence), because the code also rejects unsafe integers. | unsupported |
| C9: "`Object.freeze` only freezes the top level" | Each booking object is frozen too (`availability.ts` lines 13–14), and the Vitest T8 case checks `every(Object.isFrozen)`. In the flow, only "bookings B1, B2 (fixed data)" writes `flow.bookings` (`evidence/claims-checks.txt`). | unsupported |
| C8: "the saved test runs may not match what was committed" | Code: the browser run at 21:47:46 came after the CSS fix (no logic change), and that code is in `a281414`. Low-code: the run at 21:53:31 used the flow deployed at 21:53:24; the Node-RED log has no later deploy, and the export equals that JSON (sorted diff before the commit). | unsupported |
| S5: "the low-code dependency audit may be incomplete" | `npm ls` shows `@flowfuse/node-red-dashboard` 1.38.0 in the same install folder as `node-red`, where `npm audit` ran (`evidence/claims-checks.txt`). | unsupported |

All checks above ran on 127.0.0.1 on my computer, at 22:09–22:12. The other risks in the answer (C5, C7, P1–P3, K2,
K3, S6, S7) were not tested, so they stay open. They are not counted in this table.

### 9.4 My recommendation

**Recommended:** code-based

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

Both builds passed 8/8 cases (§6) and the 13 extra edge cases in §9.3, so correctness on one screen does not
decide. Build and repair time was almost the same: 212 s against 223 s (§7.1), measured on an AI agent, so I give
it no weight. The differences are in upkeep and security. The code build has 0 unresolved defects against 2, and
1 security `issue` row against 3 (§8). In the code build a rule is one reviewable line in `booking.ts`, and 64
Vitest tests run with one command. The low-code flow is a JSON export committed by hand. It shows one student's
result to every open browser, its text widget renders HTML, and its editor has no login while the `exec` node is
enabled. For this fixed contract, the code build is cheaper to keep correct and secure. Low-code could suit a
one-person demo on one computer, after those issues are fixed.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The last run of `python tests/check_comparison.py` gave 18 PASS, 0 FAIL, 0 ERROR. Before that run, the ignored local folders `app/node_modules` and `app/dist` were deleted, so the checker saw the same files as a clean checkout. With `node_modules` present, A2 had failed locally. `known_fails` in `submission.yml` is `[]`. |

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

I followed how Claude Code built the same contract twice, and I studied both results. I now understand why
deterministic rules matter: the same eight inputs gave the same reason codes in both builds, so any difference
would be a real defect, not luck. T7 is the case I understand best. 13:00 for 60 minutes ends exactly when B2
starts, and the strict `<` and `>` comparison keeps it available. The AI was not perfect. Its first low-code test
script read the page too early and failed, and the form start values it configured never appeared, so that stays
as one defect. The comparison answer helped too: it said the dashboard may show one student's result to everyone, and a test
with two browsers confirmed it. Low-code does not remove security work. I can explain my recommendation with
these numbers.
