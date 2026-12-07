# SIS #06 — Report

**Name:** Shynbulat Kazbek
**Group:** Monday 16:00 - 19:00
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | `EventSeats`: books seats for a fictional student event that has a limited number of seats (sample data only) |
| The feature (one line) | Reserve 1–4 seats under one name for an event with limited capacity; one booking per name; a clear error and no change when there are not enough seats or booking is closed |
| Starting version (`new`, or the commit hash of the unchanged starting version) | `new` |
| Code-based stack (language, framework) | HTML and JavaScript (ES modules), no framework and no third-party dependencies; the page is served with Python `http.server`, the test cases run with Node.js |
| Low-code platform and plan | Google Sheets with formulas only (a `Requests` sheet is the input screen; no Google Forms, no Apps Script), free Google account |
| Assistant (tool) | Claude Code (VS Code extension) |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Environment (OS, browser, editor, runtime versions) | Ubuntu 26.04.1 LTS; Yandex Browser 26.10.0.1860; VS Code 1.149.0; Node.js v22.22.1 (Ubuntu package `nodejs`); Python 3.14.4 (`python3`) |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

EventSeats is for students of a university club who want to come to a club event, for example a
board games evening with 20 seats. The organizer is the club leader, who opens and closes booking.
Today people book in a group chat: they write "+2", and the organizer counts the seats by hand. This
often goes wrong. More people come than there are seats, the same person books twice with a slightly
different spelling, and nobody can see how many seats are still free.

The feature is one booking form. A student types a name and asks for 1 to 4 seats, for themselves
and a few friends. The app checks five rules in a fixed order: booking is open, the name has 2 to 40
characters, the seats value is a whole number from 1 to 4, the name has no booking yet, and there are
enough seats left. If all rules pass, the student sees "Booked" and the seats left. If one rule
fails, the student sees one clear message, and nothing changes.

In scope: one event with a fixed capacity, the five rules, their five messages, the seats-left
counter, and the same rules in a code version and in a Google Sheets version. Out of scope: login and
accounts, payments, cancelling or changing a booking, several events, a waiting list, e-mails, and
keeping the code version's bookings after a page reload. All names are fictional sample data.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | On an open event with 20 seats left, the name `Aigerim` and `2` seats show status `Booked`, the message `Booked 2 seats for Aigerim. Seats left: 18.` and the counter `Seats left: 18 of 20`; the booking appears in the list. One seat is written `1 seat` | normal | T1, T2, T3 on both versions: read the status, the message and the counter |
| AC2 | A seats value that is not digits only or is outside 1–4 (`0`, `5`, `2.5`) shows `Choose 1 to 4 seats.`; the counter stays the same and no booking is added | invalid input | T4, T5, T6: the message, the counter before and after, the booking list |
| AC3 | A name with fewer than 2 or more than 40 characters after the space rules (for example only spaces) shows `Enter a name of 2 to 40 characters.`; the counter stays the same and no booking is added | invalid input | T7: the message, the counter before and after |
| AC4 | A second request for a name that already has a booking, even in other letter case and with extra spaces, shows `This name already has a booking.`; the counter stays the same | failure | T8: `aigerim` with spaces after `Aigerim` booked 2 seats; the counter stays 18 |
| AC5 | A request for more seats than are left shows `Not enough seats: N left.` with the real N; the counter stays the same and no booking is added | failure | T9: 4 seats asked when 3 are left; the counter stays 3 |
| AC6 | When the organizer has set booking open to `no`, every request shows `Booking is closed.` and nothing changes | failure | T10: the message and the counter before and after |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | **Name**: text. Spaces at both ends are removed and a run of spaces inside becomes one space; after that it has 2–40 characters (any characters). <br>**Seats**: text the user types. After removing spaces at both ends it is digits only (0–9) with a value from 1 to 4; `2.5`, `-1`, `+2`, `4abc` and an empty value are not allowed. <br>**Event settings**, set by the organizer and not by the person booking: **capacity**, a whole number (20 in the sample data), and **booking open**, `yes` or `no`. |
| Outputs | After every request the user sees a **status** (`Booked` or `Rejected`), one **message**, and **Seats left: N of 20**. A booked request is added to the list of bookings (name and seats). The success message is `Booked 2 seats for Aigerim. Seats left: 18.` (`1 seat` for one seat); the name is shown after the space rules, with its letters as typed. The state is the list of bookings and the seats left. A rejected request changes neither: in the low-code version it stays in the `Requests` sheet as a row with status `Rejected`, but it adds 0 seats and is not a booking. |
| Rules | Checked in this order; the first rule that fails decides the message. **R1** booking is open. **R2** the name is valid (2–40 characters after the space rules). **R3** the seats value is valid (digits only, 1 to 4). **R4** the name has no booking yet: names are compared without case, after the space rules, and only booked requests count. **R5** the seats asked for are not more than the seats left (seats left = capacity minus the seats of all bookings). If all five pass, the request is booked. |
| Error feedback | Status `Rejected`, exactly one message, and the seats left do not change. R1: `Booking is closed.` R2: `Enter a name of 2 to 40 characters.` R3: `Choose 1 to 4 seats.` R4: `This name already has a booking.` R5: `Not enough seats: N left.` (N = the seats left now). Both versions show the same texts. |

Example data, at least three rows (capacity 20 and booking open, unless the row says otherwise):

| # | Input | Expected result |
| --- | --- | --- |
| 1 | No bookings yet; name `Aigerim`, seats `2` | `Booked` — `Booked 2 seats for Aigerim. Seats left: 18.` |
| 2 | Aigerim already has 2 seats (18 left); name `aigerim` with spaces at both ends, seats `1` | `Rejected` — `This name already has a booking.` Seats left stay 18 |
| 3 | Bookings already take 17 seats (3 left); name `Daniyar`, seats `4` | `Rejected` — `Not enough seats: 3 left.` Seats left stay 3 |
| 4 | No bookings yet; name `Madina`, seats `2.5` | `Rejected` — `Choose 1 to 4 seats.` Seats left stay 20 |
| 5 | Booking open is `no`; name `Madina`, seats `2` | `Rejected` — `Booking is closed.` Seats left do not change |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js`: `normalizeName`, `validateName`, `validateSeats` | applies the space rules to the name and checks R2 (2–40 characters) and R3 (digits only, 1–4); returns clean values or the reason (`name`, `seats`); knows nothing about the event |
| Core logic | `code/logic.js`: `requestSeats`, `seatsLeft`, `createEvent`, `setBookingOpen` | holds the event state (capacity, open, bookings) and applies R1–R5 in the contract's order; pure functions; a rejected request returns the same state object, a booked one a new state |
| User-facing output | `code/render.js`: `messageFor`, `counterText`, `showResult`, `showEvent` | every text the user reads (the five error messages, `1 seat` / `N seats`, the counter) and the page updates, only through `textContent`; `code/main.js` only wires the form to the three parts |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
# 1. serve the page (from the root of the repository)
cd sis-06/code
python3 -m http.server 8000 --bind 127.0.0.1

# 2. open http://127.0.0.1:8000/ in a browser; Ctrl+C in the terminal stops the server

# 3. in a second terminal: run the test cases T1-T10 of report.md section 5
cd sis-06/code
node run-cases.mjs
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

- `evidence/code-demo-booked.png`: the normal path (T1). `Aigerim` and `2` give status `Booked`, the
  message `Booked 2 seats for Aigerim. Seats left: 18.`, the counter `Seats left: 18 of 20` and one line
  in the bookings list.
- `evidence/code-demo-rejected-duplicate.png`: three bookings (Aigerim 2, Daniyar 1, Madina 4, counter
  13 of 20), then `aigerim` with spaces at both ends is `Rejected` with `This name already has a
  booking.`, and the counter stays 13.

Both were taken on my machine in Yandex Browser 26.10 (headless), driven by Playwright 1.59.0 from
`evidence/browser-cases.py`; Claude Code ran the script. The same script ran T1–T10 in the browser
(`evidence/code-browser-run.json`) with the same results as `node run-cases.mjs`
(`evidence/01-run-cases-first.txt`). The only console error was a 404 for `/favicon.ico`, which the
page does not have (`evidence/code-browser-server.log`); it does not affect the feature.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | decision | Plain HTML and JavaScript with no third-party dependencies; Node.js only for the case runner (my choice in my first prompt, before any code) | nothing to install, and the dependency review (SCA) is honest: there is no third-party code |
| 2 | decision | Google Sheets with a `Requests` sheet as the input screen and no Google Forms, after Claude Code showed that Forms cannot show the rule result to the person who sends the form | the same messages, word for word, in both versions, and every case can be observed |
| 3 | decision | The case runner prints observed results only; it does not decide PASS or FAIL | the program should not grade itself; the verdicts in §5 come from comparing its output with Expected |
| 4 | prompt | (in Russian, summarized) Build the feature in `code/` as plain HTML and JavaScript ES modules with no dependencies: `validate.js` for input validation, `logic.js` for the core logic (pure functions, state in memory), `render.js` for the output through `textContent` and never `innerHTML`, plus `index.html`, `main.js`, a `run-cases.mjs` that runs the cases through validation and logic and prints the real result, and `code/README.md` with the run commands in a code block | to keep the three parts apart and to get observed results from the real code |
| 5 | prompt | (in Russian) "Do it strictly without my participation; continue the work yourself (but I am watching the process and understand what you do)", sent during Task 1 | from this point Claude Code wrote the parts I had planned to write myself; see `AI_USAGE.md` |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | |
| Plan (`free` and its name) | |
| Built-in AI used? (`no` / `yes`: what it generated) | |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | |
| Rules | |
| Outputs | |
| Sample data | |
| Expressions | |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| | |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

Starting states, the same in both versions (capacity 20): **S0** booking open, no bookings (20 left).
**S1** booking open, `Aigerim` has 2 seats (18 left). **S16** booking open, `Guest 1` to `Guest 4` have
4 seats each (4 left). **S17** S16 plus `Guest 5` with 1 seat (3 left). **SC** booking open is `no`, no
bookings (20 left). Every case starts from its own state, so one result cannot change another.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | S0; name `Aigerim`, seats `2` | `Booked`, `Booked 2 seats for Aigerim. Seats left: 18.`, counter 18 of 20 | `Booked`, `Booked 2 seats for Aigerim. Seats left: 18.`, counter 20 → 18, bookings 0 → 1 (Node and browser) | PASS | | |
| T2 | boundary | S0; name `Daniyar`, seats `1` (the first allowed value) | `Booked`, `Booked 1 seat for Daniyar. Seats left: 19.`, counter 19 of 20 | `Booked`, `Booked 1 seat for Daniyar. Seats left: 19.`, counter 20 → 19, bookings 0 → 1 (Node and browser) | PASS | | |
| T3 | boundary | S16; name `Madina`, seats `4` (the last allowed value, and the last 4 seats) | `Booked`, `Booked 4 seats for Madina. Seats left: 0.`, counter 0 of 20 | `Booked`, `Booked 4 seats for Madina. Seats left: 0.`, counter 4 → 0, bookings 4 → 5 (Node and browser) | PASS | | |
| T4 | boundary | S0; name `Madina`, seats `0` (one below the first allowed value) | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | | |
| T5 | boundary | S0; name `Madina`, seats `5` (one above the last allowed value) | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | | |
| T6 | invalid | S0; name `Madina`, seats `2.5` | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | | |
| T7 | invalid | S0; name of three spaces only, seats `2` | `Rejected`, `Enter a name of 2 to 40 characters.`, counter stays 20 | `Rejected`, `Enter a name of 2 to 40 characters.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | | |
| T8 | repeated | S1; name `aigerim` with two spaces at each end, seats `1` (a second booking by the same person) | `Rejected`, `This name already has a booking.`, counter stays 18 | `Rejected`, `This name already has a booking.`, counter 18 → 18, bookings 1 → 1 (Node and browser) | PASS | | |
| T9 | error | S17; name `Daniyar`, seats `4` | `Rejected`, `Not enough seats: 3 left.`, counter stays 3 | `Rejected`, `Not enough seats: 3 left.`, counter 3 → 3, bookings 5 → 5 (Node and browser) | PASS | | |
| T10 | error | SC; name `Madina`, seats `2` | `Rejected`, `Booking is closed.`, counter stays 20 | `Rejected`, `Booking is closed.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | | |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
