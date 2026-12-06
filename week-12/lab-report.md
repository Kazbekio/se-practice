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
| Baseline commit — Part 1, step 5 | recorded after the commit (see the next commit) |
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

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | | |
| SC2 | Duration must be greater than zero and at most 120 minutes. | | |
| SC3 | Overlapping bookings are unavailable. | | |
| SC4 | Blocked room is unavailable. | | |
| SC5 | Display a clear decision without changing existing bookings. | | |
| SC6 | Invalid input receives understandable feedback. | | |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | | | |
| `durationMinutes` | | | |
| `roomBlocked` | | | |
| `now` | | | |
| `bookings` | | | |
| `isAvailable` | | | |
| `reasonCode` | | | |
| `message` | | | |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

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
