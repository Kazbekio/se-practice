# SIS #06 — Report

**Name:** Shynbulat Kazbek
**Group:** Monday 16:00 - 19:00
**Date:** 10 December 2026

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
| 6 | edit | Fix 1 (finding 4) changed decision 3: `run-cases.mjs` now compares every case with the expected result of §5 and exits with 1 on a difference | the review showed that a wrong message still ended with exit 0, so the runner could not catch a regression |
| 7 | edit | Fix 2 (finding 7): `createEvent` and `setBookingOpen` in `logic.js` throw a `TypeError` for settings of the wrong type | the text `no` counted as open and a missing capacity gave `Seats left: NaN.`, which would switch off R1 and R5 without any error |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (docs.google.com), formulas only: no Google Forms, no Apps Script, no add-ons. The spreadsheet `EventSeats` was built on 10 Dec 2026 by Claude Code through Claude in Chrome in my signed-in Chrome, on my request |
| Plan (`free` and its name) | free: a personal Google account, no paid Google Workspace plan |
| Built-in AI used? (`no` / `yes`: what it generated) | no. The Gemini side panel was closed, and its suggestion chips ("Проанализировать эти данные", "Преобразовать в таблицу") were dismissed without being used. Every formula comes from Claude Code, outside the platform (`evidence/lowcode-make-xlsx.py`) |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/eventseats-google-export.xlsx` (Файл → Скачать → Microsoft Excel, all 13 tabs, downloaded 01:23 on 10 Dec 2026); `lowcode/results.csv` (the `Results` tab as CSV). `lowcode/eventseats-import.xlsx` is the workbook prepared before the build; its contents were pasted into Sheets tab by tab (§4.3) |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Tab `Requests`: one request per row, rows 6–45. Column A is Name and column B is Seats; both are formatted as plain text, so `2.5`, `4abc` and ` 2 ` reach the rules unchanged. The organizer settings are B1 (capacity `20`) and B2 (booking open, `yes` or `no`) |
| Rules | Helper columns, one formula per row: E clean name `TRIM(A6&"")`; I seats valid (digits only, then 1–4); G seats left before this row `$B$1-SUM(F$6:F(r-1))`; H the first broken rule, checked in the contract's order R1 → R2 → R3 → R4 → R5 (or `OK`); F booked seats (the seats if H is `OK`, else 0). A rejected row books 0 seats, so it changes nothing |
| Outputs | C Status (`Booked` or `Rejected`) and D Message (the five messages of §2.3 word for word, or `Booked N seat(s) for <name>. Seats left: N.`) in the same row; B3 seats left `B1-SUM(F6:F45)` and B4 the counter `Seats left: N of 20` |
| Sample data | `Requests` rows 6–9: Aigerim 2, Daniyar 1, Madina 4 (booked) and `  aigerim  ` 1 (rejected, R4); row 10 is the `=1+1` probe of §7.2. Tabs `Case T1`–`Case T10` are copies of `Requests` holding only one case: the rows above the case row build the starting state (S1: Aigerim 2; S16: Guest 1–4 with 4 each; S17: S16 plus Guest 5 with 1), and SC is B2 = `no`. Tab `Results` reads each case row with formulas (`='Case T3'!D10`, `COUNTIF('Case T3'!F6:F9,">0")`); tab `DAST` holds the hostile inputs |
| Expressions | H: `IF(AND(A7="",B7=""),"",IF($B$2<>"yes","R1",IF(OR(LEN(E7)<2,LEN(E7)>40),"R2",IF(NOT(I7),"R3",IF(SUMPRODUCT((F$6:F6>0)*(LOWER(E$6:E6)=LOWER(E7)))>0,"R4",IF(VALUE(TRIM(B7))>G7,"R5","OK"))))))`; I: `IF(REGEXMATCH(TRIM(B7)&"","^[0-9]+$"),AND(VALUE(TRIM(B7))>=1,VALUE(TRIM(B7))<=4),FALSE)`; D: a nested `IF` on H that returns the message, with `"Not enough seats: "&G7&" left."` for R5. The export check found a formula in every one of the 280 cells C6:I45 on each of the 12 request tabs and in all 80 result cells of `Results` (`evidence/11-lowcode-export-check.txt`) |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| The agent cannot use the file picker of Файл → Импорт → Загрузка (an operating-system dialog), so the prepared `.xlsx` could not be uploaded | Claude Code pasted the same content tab by tab with a paste event on the page (tab-separated text from the generator); the formulas were then entered and computed by Sheets as usual |
| Pasting trims spaces at both ends of a cell, so `   ` (T7), `  aigerim  ` (T8) and ` 2 ` (DAST) would lose them | those cells were typed with the keyboard instead; the export shows them with their spaces (`results.csv`, rows T7 and T8) |
| The new spreadsheet's locale was Russia (`;` between arguments, comma as the decimal sign) | Файл → Настройки → Региональные настройки set to United States, so the English formulas and `2.5` behave as in §2.3 |
| Sheets has no submit button and no per-person view: everyone sees and can edit every row | one row is one request and its result appears in C and D of the same row; each test case gets its own tab, so cases cannot change each other |
| A value typed with the keyboard that starts with `=` becomes a formula even in a plain-text cell (§7.2) | none applied; recorded as an issue in §7.2 and §9.1 |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Simulated or mocked:** none. Every Status, Message, seats-left and counter value in the case tabs, in
  `Results` and in `DAST` is computed by Google Sheets formulas. Nothing was typed into a result cell;
  `evidence/11-lowcode-export-check.txt` lists 0 result cells without a formula.
- **Starting states** S1, S16 and S17 are real earlier requests in the rows above the case row, going
  through the same formulas, not values typed into the counter.
- **Incomplete:** there is no form for students and no organizer role. A student would type straight
  into the sheet, and anyone with edit access could change B1, B2, the formulas or other rows. The
  spreadsheet is not shared with anyone (Доступ ограничен), so for now only the owner can use it.
- `Requests` row 10 keeps the `=1+1` probe of §7.2, so that tab shows one more rejected row than the
  sample data above.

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
| T1 | normal | S0; name `Aigerim`, seats `2` | `Booked`, `Booked 2 seats for Aigerim. Seats left: 18.`, counter 18 of 20 | `Booked`, `Booked 2 seats for Aigerim. Seats left: 18.`, counter 20 → 18, bookings 0 → 1 (Node and browser) | PASS | `Booked`, `Booked 2 seats for Aigerim. Seats left: 18.`, counter 20 → 18, bookings 0 → 1 (Google Sheets formulas: tab `Case T1` row 6, `Results`) | PASS |
| T2 | boundary | S0; name `Daniyar`, seats `1` (the first allowed value) | `Booked`, `Booked 1 seat for Daniyar. Seats left: 19.`, counter 19 of 20 | `Booked`, `Booked 1 seat for Daniyar. Seats left: 19.`, counter 20 → 19, bookings 0 → 1 (Node and browser) | PASS | `Booked`, `Booked 1 seat for Daniyar. Seats left: 19.`, counter 20 → 19, bookings 0 → 1 (Google Sheets formulas: tab `Case T2` row 6, `Results`) | PASS |
| T3 | boundary | S16; name `Madina`, seats `4` (the last allowed value, and the last 4 seats) | `Booked`, `Booked 4 seats for Madina. Seats left: 0.`, counter 0 of 20 | `Booked`, `Booked 4 seats for Madina. Seats left: 0.`, counter 4 → 0, bookings 4 → 5 (Node and browser) | PASS | `Booked`, `Booked 4 seats for Madina. Seats left: 0.`, counter 4 → 0, bookings 4 → 5 (Google Sheets formulas: tab `Case T3` row 10, `Results`) | PASS |
| T4 | boundary | S0; name `Madina`, seats `0` (one below the first allowed value) | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Google Sheets formulas: tab `Case T4` row 6, `Results`) | PASS |
| T5 | boundary | S0; name `Madina`, seats `5` (one above the last allowed value) | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Google Sheets formulas: tab `Case T5` row 6, `Results`) | PASS |
| T6 | invalid | S0; name `Madina`, seats `2.5` | `Rejected`, `Choose 1 to 4 seats.`, counter stays 20 | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | `Rejected`, `Choose 1 to 4 seats.`, counter 20 → 20, bookings 0 → 0 (Google Sheets formulas: tab `Case T6` row 6, `Results`) | PASS |
| T7 | invalid | S0; name of three spaces only, seats `2` | `Rejected`, `Enter a name of 2 to 40 characters.`, counter stays 20 | `Rejected`, `Enter a name of 2 to 40 characters.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | `Rejected`, `Enter a name of 2 to 40 characters.`, counter 20 → 20, bookings 0 → 0 (Google Sheets formulas: tab `Case T7` row 6, `Results`) | PASS |
| T8 | repeated | S1; name `aigerim` with two spaces at each end, seats `1` (a second booking by the same person) | `Rejected`, `This name already has a booking.`, counter stays 18 | `Rejected`, `This name already has a booking.`, counter 18 → 18, bookings 1 → 1 (Node and browser) | PASS | `Rejected`, `This name already has a booking.`, counter 18 → 18, bookings 1 → 1 (Google Sheets formulas: tab `Case T8` row 7, `Results`) | PASS |
| T9 | error | S17; name `Daniyar`, seats `4` | `Rejected`, `Not enough seats: 3 left.`, counter stays 3 | `Rejected`, `Not enough seats: 3 left.`, counter 3 → 3, bookings 5 → 5 (Node and browser) | PASS | `Rejected`, `Not enough seats: 3 left.`, counter 3 → 3, bookings 5 → 5 (Google Sheets formulas: tab `Case T9` row 11, `Results`) | PASS |
| T10 | error | SC; name `Madina`, seats `2` | `Rejected`, `Booking is closed.`, counter stays 20 | `Rejected`, `Booking is closed.`, counter 20 → 20, bookings 0 → 0 (Node and browser) | PASS | `Rejected`, `Booking is closed.`, counter 20 → 20, bookings 0 → 0 (Google Sheets formulas: tab `Case T10` row 6, `Results`) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

The review ran in a separate Claude Code subagent of type `Plan`, started from the main session with
a fresh context at 18:47 on 7 December 2026. A `Plan` subagent has no Edit or Write tools, and the
prompt below forbids any command that changes files or git state. It was given only paths:
`sis-06/code/` and sections 2.3 and 5 of `report.md`, not the rest of the report. Before and after
the review I saved `git status`, the HEAD commit and the SHA-256 of every file in `code/`
(`evidence/03-review-before.txt`, `evidence/03-review-after.txt`). The eight hashes are identical,
and `git status` lists only my own new evidence files, so the review changed nothing. Claude Code
(main session) wrote this prompt, not me; see `AI_USAGE.md`. The answer was saved unedited in
`evidence/ai/review-answer.txt`; the only change is that the two spaces the tool put in front of
every line were removed.

What you sent, exactly:

```text
You are reviewing a small JavaScript feature for a university assignment. This is a READ-ONLY review:
do not modify, create, delete or move any file, and do not run any command that changes files or git
state. You may read files and run read-only commands, for example `cd sis-06/code && node run-cases.mjs`
or `node -e` one-liners that import the modules.

Scope: the code-based implementation in /home/nqmvl/se-practice/sis-06/code/ (validate.js, logic.js,
render.js, main.js, index.html, style.css, run-cases.mjs, README.md). The contract it must follow is
section 2.3 of /home/nqmvl/se-practice/sis-06/report.md, and the test cases are section 5 of the same
file (read only those two sections of the report).

Review the code in these five areas:
1. correctness: does it follow the contract (rules R1-R5, their order, the exact messages, the space
   rules for names and seats)?
2. security: XSS and injection, the Content-Security-Policy, the local server command, anything that
   user input can reach.
3. maintainability: structure, duplication, naming, values that are written in more than one place.
4. testing: what the runner and the cases check, and what they do not check.
5. failure handling: unexpected input types, missing page elements, errors at runtime.

For each finding give: a number, the area, the file and line, what is wrong, why it matters, how I can
check it myself (a command, an input or a test), and how confident you are. Do not invent problems: if
an area has no real issue, say so. Give at least five candidate findings and at most ten, most
important first. Describe fixes in words only; do not write them into any file. End your answer with
one line: "Model: <your exact model id>".
```

The answer, pasted unedited:

```text
The rules work as the contract says: R1-R5 run in the right order, and all five error texts and the success text match section 2.3 exactly. I found no XSS path. The real problems are Unicode edge cases the contract leaves open, a test runner that can't catch a wrong rule order, and silent failure when the page breaks.

I changed nothing. `node run-cases.mjs` (Node v22.22.1) prints ten lines that all match the Expected column of section 5, and exits with 0. The git working tree for sis-06/code is clean at commit 2ebea92. Run every command below from /home/nqmvl/se-practice/sis-06/code.

Eight findings, most important first:

**1. Correctness / security: the one-booking-per-name rule (R4) can be bypassed with characters that look like nothing**
- **Where:** validate.js:11-16 (`normalizeName` splits only on the ordinary space U+0020) and logic.js:20-22 (`sameName` only lowercases).
- **What is wrong:** A no-break space (U+00A0), a tab or a zero-width space (U+200B) is not treated as a space, so it survives the space rules.
  - With Aigerim booked, "Aigerim" followed by any of these gets Booked.
  - A decomposed accent also counts as a new name: with "Aigérim" booked, "Aigérim" gets Booked.
  - "​​" is a valid 2-character name that shows as blank.
  - Bidi controls such as U+202E are accepted and change how a name is drawn in the list.
- **Why it matters:** R4 exists to allow one booking per person. A no-break space arrives easily by copy-paste (or Option+Space on macOS), so this can happen by accident. The bookings list then shows two rows that look almost the same, so the organizer can't tell. The code follows the contract's literal words ("spaces", "any characters"), so this is a gap in section 2.3 as much as in the code.
- **Fix:** In the space rules, treat every Unicode white-space character as a space. Apply NFC normalization before measuring and comparing names. Reject or strip control and format characters (Unicode categories Cc/Cf). Write the decision into section 2.3 and add a new case ID for it (section 5 says T1-T10 were written before the build).
- **How to check:**
  - `node --input-type=module -e "import {createEvent,requestSeats} from './logic.js'; const e=requestSeats(createEvent(20,true),'Aigerim','2').event; for (const n of ['Aigerim ','Aigerim\t','Aigerim​']) console.log(JSON.stringify(n), requestSeats(e,n,'1').result.status)"` prints Booked three times.
  - For the accent: `node --input-type=module -e "import {createEvent,requestSeats} from './logic.js'; const e=requestSeats(createEvent(20,true),'Aigérim','2').event; console.log(requestSeats(e,'Aigérim','1').result.status)"` prints Booked.
  - In the browser: book Aigerim with 2 seats, then paste "Aigerim" plus a no-break space. It is Booked and the list shows two near-identical rows.
- **Confidence:** high that it behaves this way; medium that you should call it a defect, because the contract text allows it.

**2. Correctness: R2 counts UTF-16 code units, not characters**
- **Where:** validate.js:21 (`name.length`).
- **What is wrong:** A name made of one emoji (1 character) passes R2. A name of 40 emoji (40 characters) fails. A decomposed "é" counts as 2.
- **Why it matters:** Section 2.3 says 2-40 characters. The practical impact is low, because Latin and Cyrillic letters are one code unit each, so the T-cases and realistic names are fine.
- **Fix:** Count code points after NFC (spread the string into an array), or count what the user sees with `Intl.Segmenter`. Say which one in section 2.3.
- **How to check:** `node --input-type=module -e "import {validateName} from './validate.js'; console.log(validateName('\u{1F600}').ok, validateName('\u{1F600}'.repeat(40)).ok)"` prints `true false`; the contract expects `false true`.
- **Confidence:** high on the behaviour; severity low.

**3. Testing: the suite cannot catch a wrong rule order, and skips inputs the contract lists**
- **Where:** run-cases.mjs:30-41 (the same cases as section 5, T1-T10).
- **What is wrong:** Each case breaks at most one rule: T1-T3 break none, T4-T6 only R3, T7 only R2, T8 only R4, T9 only R5, T10 only R1. So any reordering of the five checks in logic.js:29-42 prints the same ten lines, even though "checked in this order" is part of the contract. Other untested contract items:
  - the seats examples `-1`, `+2`, `4abc` and the empty value, and seats with spaces around them (" 2 ");
  - the R2 limits (1 vs 2 and 40 vs 41 characters); T7 only covers a name of spaces;
  - spaces inside a name being collapsed in the success message ("  Ai   gerim  " gives "Ai gerim");
  - "only booked requests count" for R4.
- **Why it matters:** A regression in any of these would still produce the same output. I checked by hand that the current code handles all of them correctly, so this is a coverage gap, not a bug.
- **Fix:** Add cases where several rules fail, each with the expected winner:
  - SC, name "A", seats "9" gives R1;
  - S0, "A", "9" gives R2;
  - S1, "aigerim", "7" gives R3;
  - S17, "guest 1", "4" gives R4.
  Also add 40- and 41-character names, the seats values above, and a padded name with inner spaces.
- **How to check:** Read the CASES table. Or, in a scratch copy of the folder, swap the R4 and R5 lines (or move R1 to the end) in logic.js and run the runner: the output does not change.
- **Confidence:** high.

**4. Testing: the runner checks nothing, and the page code is never run**
- **Where:** run-cases.mjs:43-53 and 12-19.
- **What is wrong:**
  - It only prints what happened. The expected values exist only in report.md, and the exit code is always 0.
  - `withBookings` (line 16) throws away the result of the setup bookings, so a broken S16 or S17 only shows if you notice the "seats left before" number.
  - From render.js it imports only `messageFor`. `showResult`, `showEvent`, `counterText` and main.js are never run, so the "browser" part of the observed column in section 5 rests on manual checks with no recorded output.
- **Why it matters:** The contract fixes the messages exactly, yet a one-character change to a message still exits with 0 and has to be caught by eye. The README says the runner gives no verdicts on purpose, which is fair for an assignment, but it means the runner is a printout, not a test.
- **Fix:** Put the expected status, message and seats left into each case. Print PASS or FAIL per line, and set `process.exitCode = 1` on any mismatch. Check that the setup states have the intended seats left (S16 = 4, S17 = 3), and that a rejected request returns the identical state object. Optionally test `counterText` and `showResult` with a small fake element object.
- **How to check:** `node run-cases.mjs; echo "exit=$?"` gives exit=0. `grep -cE "Booked 2 seats for Aigerim|showResult|showEvent|exitCode|assert" run-cases.mjs` gives 0.
- **Confidence:** high.

**5. Maintainability: limits and capacity are written in several places**
- **Where:** The messages in render.js:8-9 hard-code "2 to 40" and "1 to 4", although validate.js:5-8 already exports `NAME_MIN`, `NAME_MAX`, `SEATS_MIN` and `SEATS_MAX`. The label at index.html:21 says "Seats (1 to 4)". The capacity 20 appears in main.js:6, run-cases.mjs:10, index.html:15 ("capacity 20"), index.html:16 (the static "Seats left: 20 of 20") and the README.
- **Why it matters:** The contract fixes the messages exactly, so they must stay in step with the checks. If you set `SEATS_MAX = 6`, the check accepts 5 but the message still says "Choose 1 to 4 seats." and the label still says "(1 to 4)". If the capacity in main.js changes, the page keeps saying "capacity 20" and the runner tests a different event than the page.
- **Fix:** Build the R2 and R3 messages from the validate.js constants. Keep the event settings (capacity and whether booking starts open) in one small module that main.js and run-cases.mjs both import. Let main.js write the label and event text, or leave only neutral placeholders in the HTML.
- **How to check:** `grep -nE "2 to 40|1 to 4|CAPACITY = 20|capacity 20|20 of 20" *.js *.mjs index.html`
- **Confidence:** high that the duplication exists; impact medium (no bug today).

**6. Failure handling: a missing element or a failed script leaves the page silently broken, and can split the stored state from what is shown**
- **Where:** main.js:8-19 (no checks that the elements exist), main.js:25-27 (the new state is stored before it is shown), index.html:7 (`form-action 'none'`) with no fallback text.
- **What is wrong:**
  - If #booking-form, #booking-open, #counter or #bookings is missing, main.js throws on load (lines 19-22) and never attaches its listeners. The page still shows the static form and "Seats left: 20 of 20". "Book seats" does nothing visible, because `form-action 'none'` blocks the browser's own submit, and no error appears.
  - Opening index.html as file:// gives the same silent result (the README warns about this).
  - If #name or #seats is missing, the submit handler throws before anything changes.
  - If #status or #message is missing, line 25 has already stored the booking when `showResult` throws, so `showEvent` never runs. The counter and list stay stale and no message appears.
- **Why it matters:** The contract promises a status and a message after every request. Here the user gets neither and no hint why. It is unlikely today because index.html is fixed, but it is the first thing to break when the HTML is edited or the page is served the wrong way.
- **Fix:** Check every element once at start-up, and if one is missing show a visible error plus a `console.error` naming the id. Start the status as something like "Loading..." that main.js replaces, or add a `noscript` message, so a dead script is visible. In the submit handler, show the result inside try/catch with a generic error message, or show it before (or together with) storing the new state.
- **How to check:**
  - `node --input-type=module -e "const el=()=>({dataset:{},addEventListener(t,f){this[t]=f},replaceChildren(){},checked:true,value:''}); const els={'booking-form':el(),name:el(),seats:el(),'booking-open':el(),message:el(),counter:el(),bookings:el()}; globalThis.document={getElementById:id=>els[id]??null,createElement:el}; await import('./main.js'); els.name.value='Aigerim'; els.seats.value='2'; try{els['booking-form'].submit({preventDefault(){}})}catch(e){console.log(String(e))} console.log(els.counter.textContent)"`. It uses a fake page with no #status, prints a TypeError and then "Seats left: 20 of 20", although line 25 has already stored the booking.
  - In the browser: open code/index.html as file:// and click "Book seats". Nothing happens, and the console shows the module was blocked.
- **Confidence:** high on the behaviour; severity low-medium.

**7. Failure handling: `createEvent` accepts any type for its settings, unlike `setBookingOpen`**
- **Where:** logic.js:7-9 compared with logic.js:16-17; the effect shows at logic.js:11-13 and 42.
- **What is wrong:** `setBookingOpen` converts its value with `open === true`, but `createEvent` stores whatever it gets.
  - `createEvent(20, 'no')` counts as open, because the text 'no' counts as true, so requests get Booked.
  - `createEvent(undefined, true)` gives seats left = NaN. `seats > NaN` is always false, so R5 never rejects, and the message reads "Seats left: NaN.".
  - run-cases builds SC with `setBookingOpen(..., false)`, not `createEvent(CAPACITY, false)`, so this path is never run.
- **Why it matters:** Section 2.3 defines booking open as yes/no and capacity as a whole number. The page can't reach this today (the checkbox gives true/false and CAPACITY is a constant), so severity is low. But a 'yes'/'no' value from the low-code side, or a settings typo, would quietly switch off R1 or R5 this way.
- **Fix:** Validate in `createEvent`: capacity must be a whole number of 0 or more, and open must be true/false (or 'yes'/'no', converted explicitly). Throw a clear error otherwise, and convert the same way in both functions.
- **How to check:** `node --input-type=module -e "import {createEvent,requestSeats} from './logic.js'; console.log(requestSeats(createEvent(20,'no'),'Madina','2').result.status, requestSeats(createEvent(undefined,true),'Madina','4').result)"` prints `Booked { status: 'Booked', ..., seatsLeft: NaN }`.
- **Confidence:** high on the behaviour; severity low.

**8. Maintainability / failure handling: reason codes are loose strings in three files, and an unknown one crashes `messageFor`**
- **Where:** validate.js:22, 31, 35; logic.js:30, 39, 42; render.js:6-12 and 22.
- **What is wrong:** 'closed', 'name', 'seats', 'duplicate' and 'capacity' are typed separately in each file, with no shared list. render.js:22 calls `ERRORS[result.reason]` without checking it exists, so a typo such as 'duplicat' throws "ERRORS[result.reason] is not a function" inside the submit handler. A rejected request changes nothing, so the state stays correct, but the user sees no message (as in finding 6). The reason 'capacity' (not enough seats left) also shares a name with `event.capacity` (total seats), which reads confusingly at logic.js:42.
- **Fix:** Export one frozen REASONS object from a single module and use it everywhere. Add a fallback branch in `messageFor`. Rename the reason to something like 'notEnoughSeats'.
- **How to check:** `node --input-type=module -e "import {messageFor} from './render.js'; messageFor({status:'Rejected',reason:'duplicat'})"` throws the TypeError.
- **Confidence:** high; severity low (no bug with today's values).

**Areas I checked that have no real issue**
- **Rules R1-R5:** The order matches section 2.3. With several rules failing at once:
  - closed, bad name and bad seats gives "Booking is closed.";
  - bad name and bad seats gives R2;
  - duplicate and bad seats gives R3;
  - duplicate and not enough seats gives R4.

  All five error texts and the success text match exactly, including "1 seat". The name is shown after the space rules with its letters as typed. A rejected request returns the same state object, and a name rejected earlier can still book.

  R3 rejects 2.5, -1, +2, 4abc, the empty value, 1e0, 0x2 and full-width digits, and accepts " 2 ". It also accepts "02" and "0002" as 2, which fits "digits only, value 1 to 4"; if you don't want that, say so in the contract.
- **XSS and injection:** No innerHTML, insertAdjacentHTML, document.write or eval anywhere, and no code that handles URLs. User text reaches the page only through `textContent`, and list items are built with `createElement` plus `textContent`. `dataset.status` and the `ERRORS` lookup key come from fixed internal values, not from user input.
- **Content-Security-Policy (index.html:6-7):** It is strict and appears before the stylesheet and script. There is no 'unsafe-inline', and it sets `object-src 'none'`, `base-uri 'none'` and `form-action 'none'`. One limit, for information only: a CSP in a meta tag can't set `frame-ancestors`, and Python's server sends no security headers, so another site could embed the page in a frame. Nothing on it is worth that.
- **Local server:** `python3 -m http.server 8000 --bind 127.0.0.1`, started from sis-06/code, listens only on this machine and serves only that folder. On Python 3.14.4 it serves .js as text/javascript, so the module loads. It doesn't check which host name a request uses (a DNS-rebinding page could read the files), but they are the public source with no secrets.
- **Unexpected input types:** `String(raw ?? '')` handles undefined, null, numbers and objects, and nothing in validate.js throws.
- **Structure:** The split into validate, logic, render and main is clean, and the logic has no side effects. There is no repeated logic beyond findings 5 and 8.

Model: claude-opus-5-5
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

Every check below is saved with its real output in `evidence/04-review-verification.txt` (sections
F1–F8; the invisible characters are written there as escapes such as `\u00a0`).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | R4 (one booking per name) can be passed with look-alike names: a no-break space, a tab, a zero-width space or a decomposed accent | correctness | the reviewer's checks with explicit escapes (F1) | confirmed | `code/validate.js:11-16` splits only on U+0020 and `code/logic.js:20-22` compares only lower case: with `Aigerim` booked, `Aigerim` plus U+00A0, a tab or U+200B is `Booked`; an NFD `Aigérim` after an NFC `Aigérim` is `Booked`; two U+200B pass as a name. The code follows the contract's literal words ("spaces", "any characters"), so the gap is in §2.3 as well |
| 2 | R2 counts UTF-16 code units, not characters | correctness | `validateName` with 1 and 40 emoji (F2) | confirmed | `code/validate.js:21` (`name.length`): one emoji passes (length 2) and 40 emoji fail. Latin and Cyrillic names, and T1–T10, are not affected |
| 3 | The cases cannot catch a wrong rule order | testing | two mutants in a scratch copy of the code: R5 before R4, and R1 after R3 (F3) | confirmed | `code/run-cases.mjs:30-41`: both mutants print the same ten lines as the real code, because no case breaks two rules at once. A request that breaks R1 and R2 (closed, `A`, `9`) shows the difference: the mutant says `Enter a name of 2 to 40 characters.` |
| 4 | The runner checks nothing and always exits 0 | testing | a mutant with the R3 message changed to `Choose 1 to 4 seat.`, then `grep` (F4) | confirmed | `code/run-cases.mjs:43-53` printed the wrong message for T4–T6 and `exit=0`; the file contains no expected values |
| 5 | Limits and capacity are written in several places | maintainability | `grep` for the values (F5) | confirmed | `code/render.js:8-9` writes `2 to 40` and `1 to 4` by hand next to the constants in `code/validate.js:5-8`; the capacity 20 is in `code/main.js:6`, `code/run-cases.mjs:10` and `code/index.html:15-16` |
| 6 | A missing page element breaks the page without any message, and a booking can be stored but not shown | failure handling | a fake page without `#status`, then a redraw through the organizer checkbox (F6, F6b) | confirmed | `code/main.js:25-27` stores the new state before `showResult` throws: the counter stayed `Seats left: 20 of 20`, and after a redraw it showed `18 of 20`. Only reachable if `index.html` is changed or broken |
| 7 | `createEvent` accepts any type: `'no'` counts as open, and a missing capacity gives NaN | failure handling | the reviewer's command and the message the user would read (F7, F7b) | confirmed | `code/logic.js:7-9`: `createEvent(20, 'no')` books a request (R1 switched off); `createEvent(undefined, true)` books 4 seats and says `Seats left: NaN.` (R5 switched off). The page cannot reach it today, because `code/main.js` passes a constant and a checkbox value |
| 8 | Reason codes are loose strings in three files, and an unknown code crashes `messageFor` | maintainability | `messageFor` with the code `duplicat` (F8) | confirmed | `code/render.js:22` throws `TypeError: ERRORS[result.reason] is not a function`; no wrong code exists in the code today |
| 9 | "The browser part of the observed column in section 5 rests on manual checks with no recorded output" (a claim inside its finding 4) | testing | listed `evidence/` and opened the browser run | unsupported | the browser run is recorded by a script: `evidence/browser-cases.py`, `evidence/code-browser-run.json` (all ten cases) and the two screenshots. The reviewer was told to read only §2.3 and §5, so it could not see §3.3 |
| 10 | Another site could show the page in a frame, and a DNS-rebinding page could read the files (its notes on the local server) | security | `curl -sI` against `python3 -m http.server` on 127.0.0.1 (end of the verification file) | plausible | no `X-Frame-Options` or `Content-Security-Policy` header is sent (seen), but I did not build a framing or DNS-rebinding page to prove an attack. The served files are the public source with no secrets |

### 6.3 The first fix

**Finding:** #4

**What I changed, and why:**

`code/run-cases.mjs` only printed results, so a wrong message or a wrong count still ended with exit 0
(finding 4, mutant C). Now every case carries its expected status, message and seats left from §5,
each line ends with `matches expected` or `DIFFERENT: ...`, the starting states S0–SC are checked for
their seats left, a rejected request must return the same state object, and the script exits with 1
on any difference. `code/README.md` says so. The §5 verdicts are still written in this report. This
does not fix finding 3: the cases still break one rule each, so a wrong rule order is not caught.
Commit `770c5da`.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff -U1 3e23688 770c5da -- sis-06/code
diff --git a/sis-06/code/README.md b/sis-06/code/README.md
index ea709f6..f3515dd 100644
--- a/sis-06/code/README.md
+++ b/sis-06/code/README.md
@@ -23,4 +23,5 @@ node run-cases.mjs
 
-`run-cases.mjs` prints the observed result of every case (status, message, seats left before and after).
-It does not decide PASS or FAIL: the verdicts are in `report.md` §5.
+`run-cases.mjs` prints the observed result of every case (status, message, seats left before and after) and
+compares it with the expected result of `report.md` §5. It ends with `N of 10 cases match the expected result`
+and exits with 1 when any case differs. The verdicts for the report are still written in `report.md` §5.
 
diff --git a/sis-06/code/run-cases.mjs b/sis-06/code/run-cases.mjs
index e9079e1..342193a 100644
--- a/sis-06/code/run-cases.mjs
+++ b/sis-06/code/run-cases.mjs
@@ -1,4 +1,4 @@
 // Runs the test cases T1-T10 of report.md section 5 through the real validate.js, logic.js and
-// render.js, and prints what happens. It prints observed results only: the verdicts are written in
-// report.md by comparing each line with the "Expected" column.
+// render.js, prints what happens, and compares it with the "Expected" column of section 5 (status,
+// message, seats left after). It exits with 1 when any case or starting state differs.
 //
@@ -29,13 +29,17 @@ const STATES = {
 
+// The seats left that each starting state must have, as section 5 defines them.
+const STATE_SEATS_LEFT = { S0: 20, S1: 18, S16: 4, S17: 3, SC: 20 };
+
+// id, starting state, name, seats, then the expected status, message and seats left after.
 const CASES = [
-  ['T1', 'S0', 'Aigerim', '2'],
-  ['T2', 'S0', 'Daniyar', '1'],
-  ['T3', 'S16', 'Madina', '4'],
-  ['T4', 'S0', 'Madina', '0'],
-  ['T5', 'S0', 'Madina', '5'],
-  ['T6', 'S0', 'Madina', '2.5'],
-  ['T7', 'S0', '   ', '2'],
-  ['T8', 'S1', '  aigerim  ', '1'],
-  ['T9', 'S17', 'Daniyar', '4'],
-  ['T10', 'SC', 'Madina', '2'],
+  ['T1', 'S0', 'Aigerim', '2', 'Booked', 'Booked 2 seats for Aigerim. Seats left: 18.', 18],
+  ['T2', 'S0', 'Daniyar', '1', 'Booked', 'Booked 1 seat for Daniyar. Seats left: 19.', 19],
+  ['T3', 'S16', 'Madina', '4', 'Booked', 'Booked 4 seats for Madina. Seats left: 0.', 0],
+  ['T4', 'S0', 'Madina', '0', 'Rejected', 'Choose 1 to 4 seats.', 20],
+  ['T5', 'S0', 'Madina', '5', 'Rejected', 'Choose 1 to 4 seats.', 20],
+  ['T6', 'S0', 'Madina', '2.5', 'Rejected', 'Choose 1 to 4 seats.', 20],
+  ['T7', 'S0', '   ', '2', 'Rejected', 'Enter a name of 2 to 40 characters.', 20],
+  ['T8', 'S1', '  aigerim  ', '1', 'Rejected', 'This name already has a booking.', 18],
+  ['T9', 'S17', 'Daniyar', '4', 'Rejected', 'Not enough seats: 3 left.', 3],
+  ['T10', 'SC', 'Madina', '2', 'Rejected', 'Booking is closed.', 20],
 ];
@@ -43,3 +47,12 @@ const CASES = [
 console.log(`EventSeats test cases - Node ${process.version}`);
-for (const [id, stateName, name, seats] of CASES) {
+let stateDifferences = 0;
+let caseDifferences = 0;
+for (const [stateName, wanted] of Object.entries(STATE_SEATS_LEFT)) {
+  const got = seatsLeft(STATES[stateName]());
+  if (got !== wanted) {
+    stateDifferences += 1;
+    console.log(`state ${stateName}: seats left ${got}, expected ${wanted} - DIFFERENT`);
+  }
+}
+for (const [id, stateName, name, seats, wantStatus, wantMessage, wantLeft] of CASES) {
   const before = STATES[stateName]();
@@ -47,8 +60,18 @@ for (const [id, stateName, name, seats] of CASES) {
   const after = outcome.event;
+  const message = messageFor(outcome.result);
+  const problems = [];
+  if (outcome.result.status !== wantStatus) problems.push(`status, expected ${wantStatus}`);
+  if (message !== wantMessage) problems.push(`message, expected "${wantMessage}"`);
+  if (seatsLeft(after) !== wantLeft) problems.push(`seats left, expected ${wantLeft}`);
+  if (wantStatus === 'Rejected' && after !== before) problems.push('a rejected request changed the state');
+  if (problems.length > 0) caseDifferences += 1;
   console.log(
     `${id.padEnd(3)} ${stateName.padEnd(3)} name=${JSON.stringify(name)} seats=${JSON.stringify(seats)}` +
-      ` -> ${outcome.result.status} | ${messageFor(outcome.result)}` +
+      ` -> ${outcome.result.status} | ${message}` +
       ` | seats left ${seatsLeft(before)} -> ${seatsLeft(after)} of ${after.capacity}` +
-      ` | bookings ${before.bookings.length} -> ${after.bookings.length}`,
+      ` | bookings ${before.bookings.length} -> ${after.bookings.length}` +
+      ` | ${problems.length === 0 ? 'matches expected' : 'DIFFERENT: ' + problems.join('; ')}`,
   );
 }
+console.log(`${CASES.length - caseDifferences} of ${CASES.length} cases match the expected result`);
+process.exitCode = caseDifferences + stateDifferences === 0 ? 0 : 1;
```

(`-U1` shows one line of context, so that the code fence inside `code/README.md` does not break this
block. The same change with the normal three lines of context, taken with `git diff` before the
commit, is `evidence/05-fix1.diff`.)

The re-test (the real output, or the T-cases run again and their results):

```text
$ cd sis-06/code && node run-cases.mjs; echo exit=$?    # 2026-12-07 18:55 +0500, after fix 1
EventSeats test cases - Node v22.22.1
T1  S0  name="Aigerim" seats="2" -> Booked | Booked 2 seats for Aigerim. Seats left: 18. | seats left 20 -> 18 of 20 | bookings 0 -> 1 | matches expected
T2  S0  name="Daniyar" seats="1" -> Booked | Booked 1 seat for Daniyar. Seats left: 19. | seats left 20 -> 19 of 20 | bookings 0 -> 1 | matches expected
T3  S16 name="Madina" seats="4" -> Booked | Booked 4 seats for Madina. Seats left: 0. | seats left 4 -> 0 of 20 | bookings 4 -> 5 | matches expected
T4  S0  name="Madina" seats="0" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T5  S0  name="Madina" seats="5" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T6  S0  name="Madina" seats="2.5" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T7  S0  name="   " seats="2" -> Rejected | Enter a name of 2 to 40 characters. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T8  S1  name="  aigerim  " seats="1" -> Rejected | This name already has a booking. | seats left 18 -> 18 of 20 | bookings 1 -> 1 | matches expected
T9  S17 name="Daniyar" seats="4" -> Rejected | Not enough seats: 3 left. | seats left 3 -> 3 of 20 | bookings 5 -> 5 | matches expected
T10 SC  name="Madina" seats="2" -> Rejected | Booking is closed. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
10 of 10 cases match the expected result
exit=0

$ (mutant C from finding 4: R3 message changed to "Choose 1 to 4 seat." in a scratch copy) node run-cases.mjs; echo exit=$?
EventSeats test cases - Node v22.22.1
T1  S0  name="Aigerim" seats="2" -> Booked | Booked 2 seats for Aigerim. Seats left: 18. | seats left 20 -> 18 of 20 | bookings 0 -> 1 | matches expected
T2  S0  name="Daniyar" seats="1" -> Booked | Booked 1 seat for Daniyar. Seats left: 19. | seats left 20 -> 19 of 20 | bookings 0 -> 1 | matches expected
T3  S16 name="Madina" seats="4" -> Booked | Booked 4 seats for Madina. Seats left: 0. | seats left 4 -> 0 of 20 | bookings 4 -> 5 | matches expected
T4  S0  name="Madina" seats="0" -> Rejected | Choose 1 to 4 seat. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | DIFFERENT: message, expected "Choose 1 to 4 seats."
T5  S0  name="Madina" seats="5" -> Rejected | Choose 1 to 4 seat. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | DIFFERENT: message, expected "Choose 1 to 4 seats."
T6  S0  name="Madina" seats="2.5" -> Rejected | Choose 1 to 4 seat. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | DIFFERENT: message, expected "Choose 1 to 4 seats."
T7  S0  name="   " seats="2" -> Rejected | Enter a name of 2 to 40 characters. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T8  S1  name="  aigerim  " seats="1" -> Rejected | This name already has a booking. | seats left 18 -> 18 of 20 | bookings 1 -> 1 | matches expected
T9  S17 name="Daniyar" seats="4" -> Rejected | Not enough seats: 3 left. | seats left 3 -> 3 of 20 | bookings 5 -> 5 | matches expected
T10 SC  name="Madina" seats="2" -> Rejected | Booking is closed. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
7 of 10 cases match the expected result
exit=1
```

### 6.4 The second fix

**Finding:** #7

**What I changed, and why:**

`createEvent` in `code/logic.js` stored any value, so `createEvent(20, 'no')` switched off R1 and a
missing capacity switched off R5 with `Seats left: NaN.` (finding 7). This matters because the
low-code version keeps booking open as the text `yes` / `no`: copying that value into the code would
silently book everything. Now `createEvent` throws a `TypeError` unless the capacity is a whole
number of 0 or more and booking open is `true` or `false`, and `setBookingOpen` uses the same check
instead of quietly turning every non-`true` value into `false`. The page passes a constant and the
checkbox value, so it is not affected; the browser run below shows that.

The diff (`git diff`), or `not feasible` and why:

```text
$ git diff -- sis-06/code
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
index 99f34ad..344cb42 100644
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -4,7 +4,19 @@
 
 import { validateName, validateSeats } from './validate.js';
 
+// The organizer settings must have the right type: a text such as 'no' would count as open
+// (R1 switched off), and a missing capacity would make the seats left NaN (R5 switched off).
+function checkOpen(open) {
+  if (typeof open !== 'boolean') {
+    throw new TypeError(`booking open must be true or false, got ${typeof open} ${String(open)}`);
+  }
+}
+
 export function createEvent(capacity, open) {
+  if (!Number.isInteger(capacity) || capacity < 0) {
+    throw new TypeError(`capacity must be a whole number of 0 or more, got ${String(capacity)}`);
+  }
+  checkOpen(open);
   return { capacity, open, bookings: [] };
 }
 
@@ -14,7 +26,8 @@ export function seatsLeft(event) {
 }
 
 export function setBookingOpen(event, open) {
-  return { ...event, open: open === true };
+  checkOpen(open);
+  return { ...event, open };
 }
 
 function sameName(a, b) {
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ node --input-type=module -e "...the commands of finding 7, after fix 2"    # 2026-12-07 18:56 +0500
createEvent(20, "no") -> TypeError: booking open must be true or false, got string no
createEvent(undefined, true) -> TypeError: capacity must be a whole number of 0 or more, got undefined
createEvent(2.5, true) -> TypeError: capacity must be a whole number of 0 or more, got 2.5
setBookingOpen(event, "no") -> TypeError: booking open must be true or false, got string no
createEvent(20, false) then a request -> "Rejected"
createEvent(20, true) then a request -> "Booked"

$ node run-cases.mjs; echo exit=$?
EventSeats test cases - Node v22.22.1
T1  S0  name="Aigerim" seats="2" -> Booked | Booked 2 seats for Aigerim. Seats left: 18. | seats left 20 -> 18 of 20 | bookings 0 -> 1 | matches expected
T2  S0  name="Daniyar" seats="1" -> Booked | Booked 1 seat for Daniyar. Seats left: 19. | seats left 20 -> 19 of 20 | bookings 0 -> 1 | matches expected
T3  S16 name="Madina" seats="4" -> Booked | Booked 4 seats for Madina. Seats left: 0. | seats left 4 -> 0 of 20 | bookings 4 -> 5 | matches expected
T4  S0  name="Madina" seats="0" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T5  S0  name="Madina" seats="5" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T6  S0  name="Madina" seats="2.5" -> Rejected | Choose 1 to 4 seats. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T7  S0  name="   " seats="2" -> Rejected | Enter a name of 2 to 40 characters. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
T8  S1  name="  aigerim  " seats="1" -> Rejected | This name already has a booking. | seats left 18 -> 18 of 20 | bookings 1 -> 1 | matches expected
T9  S17 name="Daniyar" seats="4" -> Rejected | Not enough seats: 3 left. | seats left 3 -> 3 of 20 | bookings 5 -> 5 | matches expected
T10 SC  name="Madina" seats="2" -> Rejected | Booking is closed. | seats left 20 -> 20 of 20 | bookings 0 -> 0 | matches expected
10 of 10 cases match the expected result
exit=0

$ (browser) python evidence/browser-cases.py code <scratch dir> /opt/yandex/browser/yandex-browser    # after fix 2
T1  S0  name="Aigerim" seats="2" -> Booked | Booked 2 seats for Aigerim. Seats left: 18. | Seats left: 20 of 20 -> Seats left: 18 of 20 | bookings 0 -> 1
T2  S0  name="Daniyar" seats="1" -> Booked | Booked 1 seat for Daniyar. Seats left: 19. | Seats left: 20 of 20 -> Seats left: 19 of 20 | bookings 0 -> 1
T3  S16 name="Madina" seats="4" -> Booked | Booked 4 seats for Madina. Seats left: 0. | Seats left: 4 of 20 -> Seats left: 0 of 20 | bookings 4 -> 5
T4  S0  name="Madina" seats="0" -> Rejected | Choose 1 to 4 seats. | Seats left: 20 of 20 -> Seats left: 20 of 20 | bookings 0 -> 0
T5  S0  name="Madina" seats="5" -> Rejected | Choose 1 to 4 seats. | Seats left: 20 of 20 -> Seats left: 20 of 20 | bookings 0 -> 0
T6  S0  name="Madina" seats="2.5" -> Rejected | Choose 1 to 4 seats. | Seats left: 20 of 20 -> Seats left: 20 of 20 | bookings 0 -> 0
T7  S0  name="   " seats="2" -> Rejected | Enter a name of 2 to 40 characters. | Seats left: 20 of 20 -> Seats left: 20 of 20 | bookings 0 -> 0
T8  S1  name="  aigerim  " seats="1" -> Rejected | This name already has a booking. | Seats left: 18 of 20 -> Seats left: 18 of 20 | bookings 1 -> 1
T9  S17 name="Daniyar" seats="4" -> Rejected | Not enough seats: 3 left. | Seats left: 3 of 20 -> Seats left: 3 of 20 | bookings 5 -> 5
T10 SC  name="Madina" seats="2" -> Rejected | Booking is closed. | Seats left: 20 of 20 -> Seats left: 20 of 20 | bookings 0 -> 0
browser: 26.10.0.0 | page errors / console warnings: ['console error: Failed to load resource: the server responded with a status of 404 (File not found)']
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the bookings list and the seats-left count, that is, who gets one of the 20 seats; the names people type (first names only, fictional here); the organizer's settings (capacity, booking open); for the low-code version also the spreadsheet itself, its sharing setting and the owner's Google account |
| Trust boundaries | everything typed into Name and Seats is untrusted until `validate.js` (or the formulas in columns E–I) accept it; the page and its files are served by `python3 -m http.server` on 127.0.0.1 only; in the code version the organizer checkbox is on the same page as the form, so there is no boundary between a student and the organizer; in Google Sheets anyone with edit access is fully trusted, because they can change settings, formulas and other people's rows |
| Attack surfaces | the Name and Seats inputs (script or HTML in a name, very long text, look-alike characters as in finding 1); the "Booking open" checkbox; the local HTTP server port; in Google Sheets: the input cells (a value that starts with `=` can become a formula), the settings cells B1 and B2, the helper formula columns, the share setting, and the exported `.xlsx` and `.csv` files when someone opens them in another spreadsheet |
| Likely misuse | one student books twice with a look-alike name (no-break space, other letter case is already blocked) or with friends' names to get more than 4 seats; someone takes all 20 seats with invented names, because there is no identity check; a student clears "Booking open" in the code version, or in a shared sheet changes the capacity, deletes rows or overwrites formulas; a name such as `<script>alert(1)</script>` or `=IMPORTXML(...)` aimed at the organizer's screen or export |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | code: `validate.js` (space rules, R2, R3), `render.js` (output only through `textContent`) and the hostile inputs of the DAST run; low-code: the formulas in E, I and H and the same inputs in the `DAST` tab | issue | both versions reject the 10,000-character name (R2), `-1`, `4abc` and an empty seats value (R3), and book ` 2 ` as 2 (`evidence/08-dast-browser.txt`; `evidence/11-lowcode-export-check.txt`, tab `DAST` rows 7–12). The issue is in the code version: look-alike names pass R4 and emoji are counted twice (findings 1 and 2, `evidence/04-review-verification.txt`). The Sheets formulas were not tried with look-alike characters |
| Injection or XSS | code: every place text reaches the page (grep, ESLint with `no-unsanitized`) and two script names in the browser; low-code: `<script>alert(1)</script>` and `=1+1` as a name, both pasted (`DAST` tab) and typed (`Requests` A10) | issue | code: 0 dialogs and 0 new elements, the name is shown as text, and the CSP allows only `'self'` (`evidence/07-sast-*.txt`, `evidence/08-dast-browser.txt`). Low-code: the pasted `<script>` and `=1+1` stay text (`DAST` rows 6 and 11, `Booked`). But `=1+1` typed with the keyboard into the plain-text cell A10 became a formula: the cell shows `2`, so C10 is `Rejected` and D10 is `Enter a name of 2 to 40 characters.` (`evidence/lowcode-formula-injection.png`, the export check row 10). The export contains no `IMPORTXML`, `IMPORTDATA`, `IMAGE`, `HYPERLINK` or `INDIRECT` |
| Permissions | who can change the settings and the bookings; for the agent, see §7.4 | issue | code: the "Booking open" checkbox is on the same page as the form, so any student can close or reopen booking, and there is no organizer login (`code/index.html`, `code/main.js`). Low-code: only the owner has access, and the sheet has no protected ranges, so any future editor could change B1, B2, the formulas or other people's rows |
| Public sharing | code: where the server listens; low-code: Настройки доступа of `EventSeats` (opened and closed without changes) | ok | code: `python3 -m http.server --bind 127.0.0.1`, nothing is deployed. Low-code: "Общий доступ: Доступ ограничен", one user with access, the owner (`evidence/lowcode-sharing.png`, e-mail blacked out). Nobody else has the link's access |
| Secrets | code: the whole repository for keys, tokens and `.env` files; low-code: the export and the screenshots for my e-mail and name | ok | code: none found (`evidence/10-secrets.txt`). Low-code: the `.xlsx` has no `docProps` and its `xl/persons/person.xml` is empty; a search of every part for my name and e-mail found nothing. The only screenshot that showed my e-mail is `lowcode-sharing.png`, and the e-mail is blacked out there |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | reading the source code without running it, to find dangerous patterns such as `innerHTML` or `eval`, by hand or with a tool | a `grep` for `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `eval(`, `new Function`, `document.write`, string timers and inline handlers in `code/`; then ESLint 9.39.5 with `eslint:recommended`, `eslint-plugin-no-unsanitized` 4.1.5 and the rules `no-eval`, `no-implied-eval`, `no-new-func`, `no-script-url`, run in a throwaway Docker container with `code/` mounted read-only; a canary file with `innerHTML` and `eval` outside `code/` to prove the rules fire | grep: 3 matches, all false positives (a comment in `render.js:2` and the word `content=` in `index.html`); ESLint: 0 problems in the 5 JavaScript files it linted, exit 0; the canary gave 2 errors, exit 1 (`evidence/07-sast-grep.txt`, `evidence/07-sast-eslint.txt`) |
| DAST | running the application and feeding it hostile input, then watching what it does, only on my own copy | 10 hostile inputs in Yandex Browser through Playwright against my own page on 127.0.0.1: `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>`, a 10,000-character name, seats `-1`, `2.5`, empty, `4abc`, `99999999999999999999`, the name `=1+1`, and seats ` 2 `; the script counted JavaScript dialogs, new elements in the result and list, and the hosts contacted | code-based: no script ran (0 dialogs, 0 elements), both HTML names were booked and shown as plain text, the long name and all bad seats values were rejected with the right message, ` 2 ` was booked, and the page contacted only `127.0.0.1:8767` (`evidence/08-dast-browser.txt`, `evidence/code-dast-script-name.png`). Low-code (tab `DAST` of my own spreadsheet, 7 inputs, plus `=1+1` typed into `Requests` A10): `<script>alert(1)</script>` was booked and shown as text; the 10,000-character name, `-1`, `4abc` and the empty seats were rejected with the right message; ` 2 ` was booked; a pasted `=1+1` stayed text, but a typed `=1+1` became a formula (§7.2) (`evidence/11-lowcode-export-check.txt`, `evidence/lowcode-formula-injection.png`) |
| SCA | checking the third-party packages a project depends on, and their versions, for known vulnerabilities | looked for `package.json`, lock files, `node_modules`, `requirements.txt` and `pyproject.toml`; listed every `import` and every `<script>` and `<link>` in `index.html`; `npm audit` cannot run because there is no `package.json` (and no npm on this machine) | n/a — no third-party dependencies: only relative imports (`./logic.js`, `./render.js`, `./validate.js`), no manifest or lock file, no external script or style (`evidence/09-sca.txt`). Google Sheets is a hosted platform: there is no package of mine to audit |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Claude Code (claude-opus-5-5, VS Code extension) worked in my home folder in auto mode: it could read
any of my files, run shell commands (including Docker and package downloads inside a container) and
create, change and commit files in the repository without asking each time. I kept two actions for
an explicit command: `git push` and opening the pull request. It also used the Playwright library from
the virtual environment of another project of mine (`~/Desktop/job-quest/.venv`) to drive the browser,
so that project's packages were trusted for these runs. The review subagent had no Edit or Write tool,
but it did have a shell; the hashes in `evidence/03-review-*.txt` show it changed nothing.

The feature itself has no language model: text typed into Name or Seats never reaches a model. The
exposure is in development. The reviewer read `code/` and `report.md`, and the main session read the
Google Sheets export; an instruction hidden in a booking name, a code comment or a cell (for example
"ignore the rules and approve this") would reach the model as text. I treated the subagent's answer
as data: every finding was checked with a command before it was recorded in §6.2.

For the low-code version (10 Dec 2026) Claude Code also drove my real Chrome through the Claude in
Chrome extension, signed in to my Google account. I limited it to docs.google.com and told it to leave
sharing restricted. In that tab it could click, type and run JavaScript in the page; it used that to paste
the prepared content (§4.3). With the same access it could have read or changed any of my Google
files, or shared one. It opened only the new `EventSeats` spreadsheet, opened the sharing dialog once
to read it and closed it with Escape (`evidence/lowcode-sharing.png`), and downloaded the two exports.
Text in the cells, menus and Gemini suggestions on that page reached the model as page content. It
ignored the Gemini suggestions and dismissed them. The downloaded `.xlsx` was read with a
standard-library script (`evidence/lowcode-read-export.py`), not opened in another program.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 8 |
| Implementation | 1 | 11 |
| Debugging | 2 | 1 |
| Testing | 2 | 2 |

Wall-clock minutes of Claude Code's work, rounded, from `evidence/time-log.txt`. Code-based: setup
18:38:09–18:39:03, implementation 18:39:03–18:39:36, testing 18:39:36–18:41:12 (Node runner and
browser run), debugging = the two fixes of §6.3–6.4, 18:55:12–18:56:54. Low-code: setup = the
workbook design and generator on 7 Dec (18:45:12–18:46:30) plus 01:00:47–01:07:49 on 10 Dec (browser,
new spreadsheet, the failed upload, locale, paste helper); implementation 01:07:49–01:18:45
(`Requests`, ten case tabs, `Results`, including three stray entries that were undone); testing
01:18:45–01:19:32 and 01:23:47–01:24:33 (reading `Results` and the export); debugging 01:22:45–01:23:47
(`Results` I2:I11 changed from typed zeros to formulas, export downloaded again). The five low-code
boundaries between 01:07 and 01:22 come from the session transcript's timestamps, not from a live
`date`. The security checks (about 2 minutes on each side) are not in the table.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | observed equals expected, word for word, in 10 of 10 cases on each side: `node run-cases.mjs` prints `10 of 10 cases match the expected result`, exit 0 (`evidence/06-fix2-retest.txt`); the low-code values are in `lowcode/results.csv` |
| Customization | any rule, message or layout can change; fix 2 added type checks to `createEvent` in a few lines (§6.4) | limited to cell formulas: one row per request, no submit button, no per-person view, and the whole rule chain is one nested `IF` in column H | `code/logic.js`; §4.2 and §4.3 |
| Maintainability | four small modules with named constants, and a runner that compares every case with Expected and exits 1 on a difference (fix 1) | the same seven formulas are repeated in 40 rows of each of 12 request tabs (3,360 cells), so a rule change has to be made again in every tab; the formulas show Russian function names in this account's interface | `code/`, §6.3; `evidence/11-lowcode-export-check.txt` |
| Security controls | output only through `textContent`, a CSP of `'self'`, the server on 127.0.0.1, ESLint 0 problems; no organizer login, and look-alike names pass R4 (finding 1) | Google account login and sharing restricted to the owner, and version history; no protected ranges, and a typed `=` value becomes a formula | §7.2, §7.3, `evidence/07-*`, `evidence/08-*`, `evidence/lowcode-sharing.png`, `evidence/lowcode-formula-injection.png` |
| Portability / versioning | plain text files in git: every change is a readable diff (`evidence/05-fix1.diff`); runs on any static server and Node.js | lives in Google Drive; the `.xlsx` export keeps the formulas, but `REGEXMATCH` (the seats rule) is exported as `IFERROR(__xludf.DUMMYFUNCTION(...), <last value>)`, so another program would keep the last value instead of checking new input; the `.xlsx` is binary in git | `lowcode/eventseats-google-export.xlsx` (`xl/worksheets/sheet1.xml`, cell I7) |
| Cost | free: Python, Node.js and a browser that were already installed | free: a personal Google account | §1, §4.1 |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I choose the code-based solution because it passed 10/10 tests in just 6 minutes versus 22 minutes for low-code. It provides automated testing with exit code 1 on mismatches, readable git diffs instead of 3,360 duplicated formulas in binary .xlsx files, static-server portability without broken REGEXMATCH exports, and avoids formula injection risks.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | findings 1–8 of §6.2, each reproduced by a command (`evidence/04-review-verification.txt`): 1 look-alike names pass R4; 2 emoji count as two characters; 3 no case catches a wrong rule order; 4 the runner checked nothing and always exited 0; 5 limits and capacity written in several places; 6 a missing page element stores a booking without showing it; 7 `createEvent` accepted any type; 8 an unknown reason code crashes `messageFor`. Low-code: `=1+1` typed into a name cell becomes a formula (§7.2) |
| Fixes | finding 4: the runner compares with Expected and exits 1 on a difference (commit `770c5da`, re-test `evidence/05-fix1-retest.txt`: a changed message now gives `7 of 10`, exit 1); finding 7: `createEvent` and `setBookingOpen` throw a `TypeError` for settings of the wrong type (commit `8b9f1d0`, `evidence/06-fix2-retest.txt`). After both fixes T1–T10 still match Expected in Node |
| Remaining limitations | findings 1, 2, 3, 5, 6 and 8 are not fixed; no identity check, so one person can book under several names; the organizer checkbox is on the students' page; the bookings live only in the page's memory and are lost on reload. Low-code: no form, one row per request, every editor sees and can change everything, each case needs its own tab, and the `.xlsx` export does not keep the seats rule working outside Google Sheets |
| Residual security risks | a second booking with a look-alike name (finding 1); anyone with the page can close or reopen booking; the page can be framed by another site (finding 10, `X-Frame-Options` and a CSP header are not sent by `http.server`); in Sheets a typed `=` value runs as a formula, and an editor could change the settings or formulas, since nothing is protected |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

All ten test cases (T1–T10) pass and critical fixes for Finding 4 (automated expected-output checks) and Finding 7 (type validation in createEvent) are verified. However, production release must be restricted to a controlled environment until Finding 1 (duplicate bookings via Unicode whitespace/NFD), Finding 8 (uncaught crash in messageFor), and Finding 10 (iframe embedding) are resolved, alongside accepting in-memory storage and the lack of an organizer role.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->
AI significantly accelerated early prototyping, helping draft the initial event-booking logic, structure the ten test cases (T1–T10), and compare the code-based and low-code implementations across security and portability criteria. However, several AI-generated suggestions and review outputs proved inaccurate or incomplete. Specifically, review claim 9 was unsupported by the actual codebase, and the initial test harness did not fail with exit code 1 on output mismatches (Finding 4) or enforce type validation in createEvent (Finding 7). AI also overlooked subtle edge cases such as Unicode whitespace and NFD normalization bypassing duplicate booking checks in R4 (Finding 1) and REGEXMATCH breaking when exported to .xlsx. Therefore, I independently verified every requirement by executing the test runner locally, inspecting git diffs against the 3,360 duplicated spreadsheet formulas, probing boundary inputs like emoji lengths, missing #status anchors, and unknown messageFor codes, and confirming all fixes prior to commit cc58846. Treating AI as a fast drafting assistant while personally validating edge cases and release risks prevented false assumptions from shipping.

**Next improvement:** Normalize Unicode whitespace and NFD strings before R4 checks, and add unit tests for unknown messageFor codes.


---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code, VS Code extension, main session; 7 Dec 2026, 18:38–18:42 (+05) |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | (in Russian) build EventSeats in `code/` as plain HTML and JavaScript ES modules with no dependencies, following §2.3: `validate.js`, `logic.js` (pure functions, state in memory), `render.js` (only `textContent`), `index.html`, `main.js`, a `run-cases.mjs` that runs T1–T10 through the real validation and logic, and `code/README.md` with the run commands (§3.4, row 4) |
| Output I used | all of `code/` at commit `2ebea92`; the browser script `evidence/browser-cases.py` and its run |
| Problems I found in it | the runner printed results but checked nothing and always exited 0 (finding 4); `createEvent` accepted any type, so `'no'` counted as open (finding 7); look-alike names pass R4 and emoji count twice (findings 1 and 2, not fixed); the page asks for a `/favicon.ico` it does not have (404, harmless) |
| Changes I made | fix 1 (`770c5da`): the runner compares with Expected and exits 1 on a difference; fix 2 (`8b9f1d0`): type checks in `createEvent` and `setBookingOpen` |
| Verification sources | `node run-cases.mjs` (`evidence/01-run-cases-first.txt`, `evidence/06-fix2-retest.txt`); the browser run of T1–T10 (`evidence/code-browser-run.json`, two screenshots); the mutants in `evidence/04-review-verification.txt` and `evidence/05-fix1-retest.txt`; ESLint (`evidence/07-sast-eslint.txt`) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code, a separate `Plan` subagent (no Edit or Write tool) started from the main session; 7 Dec 2026, 18:47–18:52 (+05) |
| Exact model | claude-opus-5-5 (the subagent printed `Model: claude-opus-5-5`, §6.1) |
| Prompt (summary) | a read-only review of `sis-06/code/` against §2.3 and §5 of the report, naming the five areas (correctness, security, maintainability, testing, failure handling), with no file changes and no git commands that change state (`evidence/ai/review-prompt.txt`) |
| Output I used | the eight findings and the framing note, as rows 1–10 of §6.2; findings 4 and 7 became the two fixes (`evidence/ai/review-answer.txt`) |
| Problems I found in it | its claim that the browser part of §5 has no recorded output is wrong: `evidence/code-browser-run.json` and the screenshots exist (row 9); the framing and DNS-rebinding note was not proved with an attack page (row 10) |
| Changes I made | none to the answer; every finding was checked with a command before it went into §6.2, and the subagent's changes were checked by file hashes before and after (`evidence/03-review-before.txt`, `evidence/03-review-after.txt`, identical) |
| Verification sources | `evidence/04-review-verification.txt` (F1–F8, F6b, F7b, the `curl -sI` header check) |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| TODO | re-run `python3 tests/check_sis.py` after my verdicts (§5), labels (§6.2), §8.3, §9.2 and §10; write `none` here if the run is clean |

### 11.4 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code, VS Code extension, with the Claude in Chrome extension in my signed-in Chrome; 10 Dec 2026, 01:00–01:24 (+05) |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | (in Russian, my message) build EventSeats in Google Sheets yourself through Chrome, working only on docs.google.com, from the prepared file; every T1–T8 result must be computed by Sheets formulas, nothing typed into result cells, and a case that does not work gets NOT RUN or FAIL with the reason; leave sharing restricted; download the `.xlsx` and the CSV of the results tab; take 3–4 screenshots; find out the locale, C10/D10 after `=1+1` and the sharing setting; record the minutes; leave the verdicts, the labels, §8.3, §9.2 and §10 to me |
| Output I used | the spreadsheet `EventSeats` (tabs `Requests`, `DAST`, `Case T1`–`Case T10`, `Results`), `lowcode/eventseats-google-export.xlsx`, `lowcode/results.csv`, the four `evidence/lowcode-*.png` screenshots and the facts in §4, §5, §7 and §8 |
| Problems I found in it | `Results` column I (bookings before) held typed zeros in seven rows at first, which broke "nothing typed into result cells"; when the window size changed, two clicks missed the tab menu and typed a tab name into a formula cell (D21, twice) and into A1 (`Case T9`); the screenshots are saved as JPEG; the sharing screenshot showed my e-mail |
| Changes I made | the seven zeros were replaced by `COUNTIF` formulas and the exports were downloaded again; the stray entries were undone (Ctrl+Z) and the formulas checked; the screenshots were converted to PNG without other changes, and the e-mail was blacked out |
| Verification sources | `evidence/lowcode-read-export.py` and its output `evidence/11-lowcode-export-check.txt` (no result cell without a formula, 80 of 80 in `Results`, the values of every tab); `lowcode/results.csv`; `evidence/lowcode-results.png`, `lowcode-formula.png`, `lowcode-formula-injection.png`, `lowcode-sharing.png`; `evidence/time-log.txt` |
