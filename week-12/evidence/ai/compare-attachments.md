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
