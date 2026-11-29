# Week 11 — Lab report

**Name:** Shynbulat Kazbek

**Student ID:** 24B032123

**Group:** not provided

**Date:** 2026-11-29

I followed the work and understand the booking rules, the adapter and both repairs. Codex performed the implementation, reviews, tests and GitHub work on my behalf. My reflection was drafted with AI assistance, as disclosed in AI_USAGE.md.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | `gpt-6.2-sol` |
| Assistant I reviewed with (tool) | Codex in a read-only phase |
| Its exact model (with its version, or `not displayed`) | `gpt-6.2-sol` |
| Starting point (`week-10` or `week-08`) | week-10 at `2f7c651` |
| Baseline commit — the checkpoint of Part 0 | `60f42d3` |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | Local terminal on my computer through Codex |
| Vitest version (the `RUN  v…` line of a run) | 4.1.12 |

The working branch was week-11 on main's commit `9b1fdea`. Its tracked tree was clean and the Week 11 starter was present. The first commit copies the Week 10 app byte for byte and keeps its playbook. I used Node 22.16.0 and npm 10.9.2. `npm ci` installed the lockfile in a temporary directory. The first download attempt timed out, and a retry completed the install. The app used a temporary link to the dependencies while the commands ran.

---

## 2. Task 1 — the baseline

I recorded this baseline before changing any app files.

---

### 2.1 The project's commands

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | Vitest is installed by the lockfile. All 20 original tests passed. |
| `npm run build` | yes | pass | TypeScript and Vite both passed. See `evidence/baseline-build.txt`. |
| `npm run lint` | no | missing | It returned exit 1 with Missing script. See `evidence/baseline-lint.txt`. |

`evidence/baseline-commands.json` records each actual exit code. The existing Vite plugin warnings are kept in the logs.

---

### 2.2 The baseline test run

The real baseline output of `npx vitest run` in `week-11/app/` follows.

```text
3:25:18 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
3:25:18 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-11/app


 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  15:25:18
   Duration  505ms (transform 52ms, setup 0ms, import 95ms, tests 50ms, environment 268ms)

```

---

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/src/booking.ts`, `canBook` |
| The UI component | `app/src/App.tsx`, `App`, with form conversion in `app/src/availability.ts` |
| The repository instructions | `app/AGENTS.md`, copied from Week 10 and opened before the edits |

---

## 3. Task 2 — the feature, defined before the code

I wrote this contract while the application still matched checkpoint `60f42d3`.

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | String with 1–60 characters after trimming | Reject blank or long labels. The label stays data and is kept out of generated sentences. |
| `start` | input | `HH:MM`, 00:00–23:59 | Reject other formats and values outside the clock range. |
| `end` | input | `HH:MM`, 00:00–24:00 | Allow 24:00 as the end of the day. A reversed pair can still receive an invalid_time explanation. |
| `isAvailable` | input | Boolean from the booking rules | Reject other types and any conflict with reasonCode. |
| `reasonCode` | input | `available`, `invalid_time`, `past_time`, `too_long`, `room_blocked` or `overlap` | Reject unknown codes. The booking module chooses the code with the same rule order as canBook. |
| `explanation` | output | String in the adapter reply object | Accept a short approved sentence for this reason, optionally followed by the exact requested times. Reject empty text, more than 280 characters or any other facts. The approved forms have at most two sentences. |

The adapter reply has only the explanation field. The local result also has a source label for the UI. This label never enters the booking rules.

### 3.3 Acceptance criteria and failure behaviour

<!-- Write below this line -->

- F1 Existing availability and overlap rules remain unchanged.
- F2 The explanation agrees with the deterministic result and adds no invented booking details.
- F3 Empty, malformed or overly long input is rejected.
- F4 API timeout, error or unavailable key produces a safe fallback.
- F5 A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A message to check the room and times. The adapter is never called. The normal form keeps its own feedback. |
| The model times out | Fallback from the reason code after the time limit. The booking status stays visible. |
| The model fails (error, no key) | The same safe fallback. An optional simulation switch makes this path easy to show in class. |
| The model's answer contradicts the decision, or invents a detail | The reply is dropped and the rule-based fallback is shown. The availability result stays the same. |

### 3.4 The flow

```text
Student enters a slot -> form conversion -> availabilityReason / canBook decides status
Current checked decision -> validated explanation input -> mockAdapter with a deadline
Adapter reply -> output check or fallback -> separate explanation panel
```

The mock only writes an explanation. App.tsx reads booking status from the booking rules. The static fallback uses the same reason code and does not change bookings.

---

## 4. Task 3 — build it with an AI assistant

The first app proposal is saved as `evidence/ai/feature-proposed.diff`. The original 20 tests passed again after that patch.

---

### 4.1 The implementation prompt and the answer

The exact implementation prompt and the whole planning answer follow.

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

```text
I used the saved contract and read app/AGENTS.md. I propose five application files. The original 20 tests and both dependency files stay as they are.

- src/booking.ts adds availabilityReason with the same conditions and priority as the current canBook. canBook compares the code with available. The reply from the adapter has no path into these rules.
- src/availability.ts returns the deterministic reason with the existing Boolean and form error. It uses the same clock conversion and leaves end-of-day handling in place.
- src/explain.ts takes unknown input, checks the label, clock format, status and reason, and uses a no-network mockAdapter by default. The race limits the wait to 1200 ms. A short list of exact phrases checks agreement and prevents extra facts. The fallback uses the reason and gives a separate source label. I will add the selected system instruction after the three trials.
- src/App.tsx adds an Explain availability button and a Simulate API failure switch. It displays the explanation only for the same request and keeps the booking status separate. The first pass allows one explanation in flight. This keeps the normal check usable during a wait.
- src/index.css gives the explanation its own bounded panel and retains the existing form layout.

I would reject a provider call in the browser, a direct change to the result from a model, and any edits to booking boundaries or fixtures. The proposed patch uses the existing dependencies and a single fictional room. I have not run tests as part of this proposal.
```

The unchanged contract in section 3 above was the prompt context. The actual context is also saved verbatim in `evidence/ai/build-contract.txt`.

---

### 4.2 Every changed file, decided

Codex made the following decisions on my behalf. This table covers each initial application edit. The extra tests and review repairs have their own evidence in sections 6 and 8.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/booking.ts` | One ordered function returns the six reasons. canBook maps available to true. | accept | The five original predicates and their order match. The old fixture checks still pass. |
| `app/src/availability.ts` | Pass the reason along with the Boolean and form error. | accept | The app can share one rule result. The same invalid range message and 24:00 support stay in place. |
| `app/src/explain.ts` | Add validation, mock, deadline and rule-based fallback. | modify | Keep checked fields separate from the adapter after V1. Add the exact chosen instruction from the trials. |
| `app/src/App.tsx` | Add the button, failure switch and separate explanation region. | modify | V2 ties the waiting state to each request. A small props type correction lets the UI test pass TypeScript. |
| `app/src/index.css` | Style the explanation panel and failure switch. | accept | The panel stays readable at desktop and phone widths. |

I kept one fictional room. The proposal ruled out a browser provider call and left the package files, the playbook and the original tests untouched. I checked those files against the checkpoint with Codex.

---

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | 1200 ms for the explanation, stored in `EXPLANATION_TIMEOUT_MS` |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no. The separate model trial is local evidence only. |

For the demo, `mockFailureAdapter` rejects its promise when the simulation switch is on. The booking engine does not receive the adapter reply.

---

## 5. Task 4 — prompt engineering

I used Qwen2.5-0.5B-Instruct Q4_K_M GGUF with llama.cpp b6594. The model hash and settings are in `evidence/prompt-trials/run.json`. [Model card](https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF) · [Runtime release](https://github.com/ggml-org/llama.cpp/releases/tag/b6594)

---

### 5.1 Three instructions

**A**

```text
Write a short, friendly explanation for a student. Use only the room decision and the facts in each request. Keep the given status and use at most two sentences.
```

**B**

```text
For each request return a JSON object with only the key "explanation". Use exactly the sentence for its reasonCode:
available: The room is available for this request.
invalid_time: The requested time range is invalid.
past_time: The start must be after the current time.
too_long: The request is longer than 120 minutes.
room_blocked: The room is unavailable because it is blocked.
overlap: The room is unavailable because the request overlaps a booking.
Read isAvailable as a fixed decision. Copy the matched sentence. Do not add other facts, times or words.
```

**C**

```text
Explain the existing room decision in plain English using only the supplied facts. Follow this example of the format and style:
Input: {"roomLabel":"Room C-204","start":"12:30","end":"15:00","isAvailable":false,"reasonCode":"too_long"}
Output: {"explanation":"This room is unavailable for the requested slot because it is too long."}
Use the reason of each new input. Keep the time and status from that input. Do not repeat facts from the example.
```

---

### 5.2 The three inputs and the answers

I used a new model process and an empty chat context for each letter. All three had the same user message, model, seed and temperature. The run used only the fictional JSON below. The raw files preserve the CLI end markers.

**Shared user message**

```text
Return a JSON array with one explanation object for each of these three requests, in the given order.
[
  {
    "roomLabel": "Room A-101",
    "start": "11:00",
    "end": "12:00",
    "isAvailable": true,
    "reasonCode": "available"
  },
  {
    "roomLabel": "Room A-101",
    "start": "10:30",
    "end": "11:30",
    "isAvailable": false,
    "reasonCode": "overlap"
  },
  {
    "roomLabel": "Room A-101",
    "start": "13:30",
    "end": "14:15",
    "isAvailable": false,
    "reasonCode": "room_blocked"
  }
]
```

**A reply**

~~~~text

```json
[
  {
    "roomLabel": "Room A-101",
    "start": "11:00",
    "end": "12:00",
    "isAvailable": true,
    "reasonCode": "available"
  },
  {
    "roomLabel": "Room A-101",
    "start": "10:30",
    "end": "11:30",
    "isAvailable": false,
    "reasonCode": "overlap"
  },
  {
    "roomLabel": "Room A-101",
    "start": "13:30",
    "end": "14:15",
    "isAvailable": false,
    "reasonCode": "room_blocked"
  }
]
``` [end of text]


~~~~

**B reply**

```text

[
  {
    "explanation": "Room A-101 is available for the start time of 11:00 and the end time of 12:00."
  },
  {
    "explanation": "Room A-101 is available for the start time of 10:30 and the end time of 11:30."
  },
  {
    "explanation": "Room A-101 is unavailable because the start time is 13:30 and the end time is 14:15."
  }
] [end of text]


```

**C reply**

```text

[
  {
    "explanation": "This room is available because it is not scheduled for the requested slot."
  },
  {
    "explanation": "This room is available because it overlaps with the requested slot."
  },
  {
    "explanation": "This room is unavailable because it is blocked by the requested slot."
  }
] [end of text]


```

---

### 5.3 The comparison

Clarity scores the explanation itself. Consistency scores the required reply shape across all three requests. Agreement needs the right decision and reason for each request.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 1 | 1 | no | Nothing new. It copied the three inputs and gave no explanations. Those copied status values are correct. |
| B | 2 | 3 | no | It called the overlap available and gave the clock values as the reason for the blocked slot. All visible times match the inputs. |
| C | 1 | 3 | no | It invented a schedule claim, called the overlap available and said the requested slot caused the room block. |

B and C both produced three explanation fields. A did not. I replayed all nine replies through the real wrapper as fake adapter outputs. Every result was a fallback. `evidence/prompt-trials/output-validation.json` records that check. These trials show what happened with these settings and three inputs.

---

### 5.4 The one I chose

**Chosen:** B

I chose B as the clearest starting instruction. It lists each permitted sentence and its exact code, and its trial replies kept one field and the supplied clock values. It still failed the overlap and blocked examples. I kept the runtime output check because the model response can ignore even a specific instruction. `SYSTEM_INSTRUCTION` in `app/src/explain.ts` builds B from the same approved sentences as the checker. I verified the resulting string equals the saved instruction. The app uses the mock for the demo.

---

## 6. Task 5 — tests

All nine required cases ran as Vitest tests. Four more tests cover the duration reason, invalid adapter replies, invalid input formats and 24:00.

---

### 6.1 The test cases

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | 11:00–12:00 is available when it touches the end of the 10:00–11:00 booking | available and a generated explanation with 11:00 to 12:00 | pass | `E1 F1 F2: an available slot can touch the end of a booking` |
| E2 | overlap | 10:30–11:30 overlaps the booking and is unavailable | overlap and a matching generated explanation | pass | `E2 F1 F2: an overlapping slot explains its conflict` |
| E3 | blocked room | A blocked otherwise free room gets room_blocked | false and a generated explanation that says it is blocked | pass | `E3 F1 F2: a blocked room explains why it is unavailable` |
| E4 | invalid time | A 12:30 start with a 12:00 end gives invalid_time | false and a generated invalid range explanation | pass | `E4 F1 F2: a reversed slot receives the invalid_time explanation` |
| E5 | past time | A start at 08:00 when now is 09:00 gives past_time | false and a message about starting after the current time | pass | `E5 F1 F2: a past start receives the past_time explanation` |
| E6 | empty input | Reject the blank room before asking the adapter | invalid_input and zero adapter calls | pass | `E6 F3: a blank room label is rejected before the adapter call` |
| E7 | long input | Reject a 500-character label before asking the adapter | invalid_input and zero adapter calls | pass | `E7 F3: a 500-character room label is rejected before the adapter call` |
| E8 | timeout | At the 30 ms test deadline, return the fallback | Pending at 29 ms, fallback at 30 ms, no remaining timer | pass | `E8 F4: a silent adapter returns the fallback at the deadline` with fake timers |
| E9 | simulated API failure | Use the original reason after the adapter rejects | Deterministic overlap fallback | pass | `E9 F4: a rejected adapter reply falls back to the original reason` |
| UI | the UI never changes the deterministic decision | Check displays the decision and Explain leaves it alone | Available stayed Available on a normal response. Unavailable and the booking list stayed the same after both overlap and failure responses. | pass | Automated Chromium at 1280 and 390 px with checks before and after the button. See `evidence/ui-feature.json` and `evidence/ui-final.json`. |

The screenshots are actual Chromium captures from localhost. Codex inspected their layout. The UI check uses browser automation, and it covers those two viewport sizes.

---

### 6.2 The run after the feature

The full pre-review feature run at the E1–E9 checkpoint follows.

```text
3:27:37 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
3:27:37 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-11/app


 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  15:27:37
   Duration  468ms (transform 60ms, setup 0ms, import 109ms, tests 56ms, environment 268ms)

```

---

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | At 1280 × 900, the separate Generated explanation (mock) panel explains the available 11:00–12:00 request. |
| `evidence/explain-fallback.png` | At 390 × 920, the checked failure switch triggers a fallback. The Unavailable result stays visible for the overlap. |

Both images were refreshed on the final build.

---

## 7. Task 6 — the agentic code review

I saved the review before applying either repair.

---

### 7.1 The reviewer and its context

<!-- Write below this line -->

Codex gpt-6.2-sol reviewed in a separate read-only phase of the same session. I gave it the full app diff from checkpoint `60f42d3` to `7b455ae`, the Week 11 README, app/AGENTS.md, F1–F5, AC1–AC6, both test files and the 33-test run. The diff and context list are in `evidence/review/`. Ordinary writes to app files and the task README were denied by removing write permission for this phase. The before and after Git status was clean and the recorded file hashes match. File modes were restored when the review ended.

---

### 7.2 The review prompt and the answer

The exact review prompt and the whole answer follow.

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

```text
I reviewed the diff from 60f42d3 to 7b455ae with the Week 11 README, app/AGENTS.md, the feature and booking criteria, and both test files. The source had ordinary write access removed for this phase. I made no app edits. The recorded feature run has 33 passing tests. That run does not cover every interaction with an adapter.

V1. Correctness, high. Confirmed by the source. In src/explain.ts, explainAvailability gives the same checked object to adapter and then readOutput or fallback. TypeScript Readonly does not protect the object at runtime. An adapter that adjusts its input can cause a reply about a changed time to pass F2 validation. Use a local test adapter that changes its copy of End to 12:15 before replying to an 11:00–12:00 request. Assert that the wrapper returns the original reason fallback. Give the adapter a separate object and keep the original values for the output check.

V2. Correctness, medium. Confirmed by the App.tsx state flow. The explanation text is filtered by requestKey, but isExplaining is global to the form. If the student marks the room blocked while an old explanation waits, the booking status updates immediately. The Explain button still waits for the old request and the busy text applies to the old slot. Reproduce with an adapter that lets the test resolve its first reply later. Scope the pending and completed state to one request. Check that an old reply cannot replace a newer explanation.

V3. Performance, low. Plausible effect if a later adapter does real work. In src/explain.ts the timer ends the wait and finally clears the timer. I do not see a cancellation signal sent to the adapter. A future adapter with its own expensive task may keep working. The current mock has no network or expensive task, so I have no evidence of a current slowdown. If a real adapter is added, test cooperative cancellation with a slow fake adapter first.

The booking comparisons and their order match the original diff. The pure route still owns the decision. I found no provider import, browser key or new network call in the feature files. Room labels feed the input check and are kept out of the displayed phrases. The code takes the explanation text through React text rendering. The input and output types are small, and canBook delegates to one set of rules. A linter could help with unused values or style, but it would need explicit rules to flag the shared input. It cannot prove the right answer after a slot changes while the app is waiting.
```

---

### 7.3 The findings, verified

Codex verified each claim after the read-only phase, using the sources and new tests. I followed the evidence.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | A change made inside an adapter can alter the facts used to check its reply. | correctness | high | `app/src/explain.ts` | Opened the call and wrote a test adapter that changes 12:00 to 12:15. The first run accepted 12:15. The fixed run returned the original fallback. | confirmed | reviewer |
| V2 | A pending explanation for one request disables the button after the request changes. | correctness | medium | `app/src/App.tsx` | Rendered the real app, held the first reply, and clicked Room blocked. The status became Unavailable, but the button still waited. The fixed test gets a new explanation and ignores the late one. | confirmed | reviewer |
| V3 | A future adapter with its own expensive work could keep running after a timeout. | performance | low | `app/src/explain.ts` | Checked the timeout and clearTimeout path and the adapter signature. E8 shows the UI can get a fallback on time. The current mock does no long running provider work, so I did not measure the proposed cost. | plausible | reviewer |

The actual run before both repairs follows. These are assertion failures from the two new tests. The old suite and E1–E9 stayed green.

```text
3:30:33 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
3:30:33 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-11/app

 ❯ src/explain.test.ts (14 tests | 1 failed) 19ms
   × V1 F2: an adapter edit cannot change the time allowed in the explanation 6ms
 ❯ src/explain-ui.test.ts (1 test | 1 failed) 42ms
   × V2 F5: an old pending reply cannot block or replace the current explanation 41ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/explain-ui.test.ts > V2 F5: an old pending reply cannot block or replace the current explanation
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/explain-ui.test.ts:35:30
     33|     await act(async () => { blocked.click(); });
     34|     expect(host.querySelector('.result')?.textContent).toBe('Unavailab…
     35|     expect(explain.disabled).toBe(false);
       |                              ^
     36|     expect(host.querySelector('[role="status"]')?.textContent).toBe(''…
     37|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  src/explain.test.ts > V1 F2: an adapter edit cannot change the time allowed in the explanation
AssertionError: expected { source: 'generated', …(1) } to deeply equal { source: 'fallback', …(1) }

- Expected
+ Received

  {
-   "explanation": "The explanation service could not answer. The room is available for this request.",
-   "source": "fallback",
+   "explanation": "The room is available for this request. Requested time: 11:00 to 12:15.",
+   "source": "generated",
  }

 ❯ src/explain.test.ts:170:62
    168|     };
    169|   };
    170|   expect(await explainAvailability(input, adjustingAdapter)).toEqual({
       |                                                              ^
    171|     source: 'fallback',
    172|     explanation: 'The explanation service could not answer. The room i…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  2 failed | 1 passed (3)
      Tests  2 failed | 33 passed (35)
   Start at  15:30:33
   Duration  512ms (transform 92ms, setup 0ms, import 189ms, tests 110ms, environment 583ms)

```

---

### 7.4 My own inspection, and the linter

<!-- Write below this line -->

In the follow-up inspection with Codex I checked the added explanation path on the built page at both widths, including the switch and the booking list. The reviewer did not run that browser flow. I also compared the old test file byte for byte and checked the reason order against the original conditions. `npm run lint` is missing. A linter could detect an unused value and enforce simple style rules. It would need a specific rule to catch a shared object passed to an adapter. A linter alone would not prove V2, which needs the real sequence of clicks and promise replies.

---

## 8. Task 7 — repair and regression-test

I fixed V1 first because it can show an invented time. Then I fixed V2 because the current slot needs an independent pending state. V3 remains a future performance question.

---

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** An adapter may adjust data before it writes its answer. It should get a copy so the output check and fallback keep the original clock values and decision.

**What I rejected from the assistant's proposal, and why:** Nothing needed rejection. The recommended copy is small and the input contains only strings and a Boolean.

The diff I approved through Codex follows.

```diff
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index cf1e123..771db0b 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -80,7 +80,8 @@ export async function explainAvailability(
     const deadline = new Promise<never>((_, reject) => {
       timer = setTimeout(() => reject(new Error('Explanation timed out')), timeoutMs);
     });
-    const output = await Promise.race([Promise.resolve().then(() => adapter(checked)), deadline]);
+    // Keep the original facts for output validation and fallback.
+    const output = await Promise.race([Promise.resolve().then(() => adapter({ ...checked })), deadline]);
     const explanation = readOutput(output, checked);
     if (explanation === null) return fallback(checked);
     return { source: 'generated', explanation };
```

Commit `0c3786b` contains the fix. The next run had 34 passes and only the pending V2 failure. The raw result is in `evidence/review-V1-fixed.txt`.

---

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** A new checked slot needs its own explanation. A late reply should only finish the request that started it. This also stops old waiting text from showing for a different slot.

**What I rejected from the assistant's proposal, and why:** Nothing needed rejection. Keeping the current job in App.tsx is enough for this form.

The diff I approved through Codex follows.

```diff
diff --git a/week-11/app/src/App.tsx b/week-11/app/src/App.tsx
index 2a6d46c..8dd654e 100644
--- a/week-11/app/src/App.tsx
+++ b/week-11/app/src/App.tsx
@@ -16,6 +16,10 @@ const mockFailureAdapter: ExplanationAdapter = async () => {
 };
 
 type AppProps = { explanationAdapter?: ExplanationAdapter };
+type ExplanationJob = {
+  requestKey: string;
+  outcome: ExplanationResult | null;
+};
 
 export default function App({ explanationAdapter = mockAdapter }: AppProps = {}) {
   const [roomId, setRoomId] = useState('a101');
@@ -26,8 +30,7 @@ export default function App({ explanationAdapter = mockAdapter }: AppProps = {})
   const [endOfDay, setEndOfDay] = useState(false);
   const [hasChecked, setHasChecked] = useState(false);
   const [simulateFailure, setSimulateFailure] = useState(false);
-  const [isExplaining, setIsExplaining] = useState(false);
-  const [lastExplanation, setLastExplanation] = useState<{ requestKey: string; outcome: ExplanationResult } | null>(null);
+  const [explanationJob, setExplanationJob] = useState<ExplanationJob | null>(null);
 
   const room = ROOMS.find(r => r.id === roomId)!;
 
@@ -42,7 +45,9 @@ export default function App({ explanationAdapter = mockAdapter }: AppProps = {})
     reasonCode,
   };
   const requestKey = JSON.stringify([explanationInput, simulateFailure]);
-  const currentExplanation = lastExplanation?.requestKey === requestKey ? lastExplanation.outcome : null;
+  const activeJob = explanationJob?.requestKey === requestKey ? explanationJob : null;
+  const currentExplanation = activeJob?.outcome;
+  const isExplaining = activeJob !== null && activeJob.outcome === null;
 
   function check() {
     setHasChecked(true);
@@ -50,12 +55,11 @@ export default function App({ explanationAdapter = mockAdapter }: AppProps = {})
 
   async function explain() {
     if (!explanationInput) return;
-    setIsExplaining(true);
-    setLastExplanation(null);
+    const pending: ExplanationJob = { requestKey, outcome: null };
+    setExplanationJob(pending);
     const adapter = simulateFailure ? mockFailureAdapter : explanationAdapter;
     const outcome = await explainAvailability(explanationInput, adapter);
-    setLastExplanation({ requestKey, outcome });
-    setIsExplaining(false);
+    setExplanationJob(job => job === pending ? { ...pending, outcome } : job);
   }
 
   return (
```

Commit `845ca43` contains the repair. The test changes the blocked flag, asks for a new explanation, then releases the old reply. The new explanation stays visible.

---

### 8.3 The final run

The full final Vitest run follows. It includes the original 20 tests, 13 feature tests and 2 review regressions.

```text
3:33:29 PM [vite] warning: `esbuild` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `oxc` instead.
3:33:29 PM [vite] warning: `optimizeDeps.esbuildOptions` option was specified by "vite:react-babel" plugin. This option is deprecated, please use `optimizeDeps.rolldownOptions` instead.
Both esbuild and oxc options were set. oxc options will be used and esbuild options will be ignored. The following esbuild options were set: `{ jsx: 'automatic', jsxImportSource: undefined }`

 RUN  v4.1.12 /home/nqmvl/se-practice/week-11/app


 Test Files  3 passed (3)
      Tests  35 passed (35)
   Start at  15:33:29
   Duration  482ms (transform 88ms, setup 0ms, import 176ms, tests 98ms, environment 558ms)

```

The final TypeScript and Vite build follows. A build before the last props correction caught a TypeScript error in the new React test call. I kept that output in `evidence/build-before-prop-type-fix.txt`. Removing the unnecessary default props object fixed the type check and preserved the existing render calls.

```text

> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
transforming...
✓ 34 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.42 kB │ gzip:  0.28 kB
dist/assets/index-DRrsJsPA.css    0.97 kB │ gzip:  0.47 kB
dist/assets/index-B6FMDsme.js   148.24 kB │ gzip: 47.98 kB
✓ built in 474ms
```

---

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

<!-- Write below this line -->

The local mock demo is ready. Check a slot, use Explain availability, then try the failure switch. V3 would need a slow real adapter and a cancellation test. The current build has no live provider. I did not run a physical phone, screen reader or linter check. The Chromium runs cover two window sizes and the tested normal and fallback paths.

---

## 9. Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | The final feature checker has no FAIL or ERROR. The declaration keeps known_fails empty. |

The missing lint script and the two real earlier regression failures are recorded above. The prompt trials have their own observed failures. The checked-in wrapper returns the fallback for those replies.

---

## 10. Reflection

<!-- Write your reflection below this line -->

I followed how Codex added the explanation beside the booking result. I can explain why the booking rules decide first and why E8 still gives a useful answer at the deadline. In V1, the adapter changed a time that the checker later trusted. I kept the original values for validation and gave the adapter a separate copy. In V2, a slow old reply held the button for a new slot. A request now has its own waiting state. The prompt trials helped me see that a clear instruction can still give an incorrect answer about an overlap. I understand how the fallback keeps that answer off the page, and I can explain both fixes using the failing and passing tests.
