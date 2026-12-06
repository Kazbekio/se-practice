# SIS #05 — Report

**Name:** Shynbulat Kazbek
**Group:** Monday 16:00 - 19:00
**Date:** 6 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | `can_book`: a Smart Campus study-room booking check that returns `True` or `False` for one requested interval |
| Language and stack | Python 3 (tested on 3.14.4), standard library only, tests with `unittest` |
| Where it comes from (my own / Smart Campus / other: say what) | my own: my Week 05 `can_book` code (`week-05/code/booking.py`, `test_booking.py`, commits of 15–16 Oct 2026). It is the Smart Campus scenario, but nothing comes from my Week 10 or Week 11 worksheets |
| Baseline commit — the project brought in unchanged (§3 of the README) | `ab47a4f` (blob hashes equal to the `week-05` branch: `booking.py` 79bc166, `test_booking.py` c6ce7c3) |
| Assistant (tool) | Claude Code (VS Code extension), one session; the read-only review in Task 4 was a Claude Code `Explore` subagent with no edit or write tools |
| Exact model (with its version, or `not displayed`) | claude-opus-5-5 (Claude Opus 5.5) |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer: Ubuntu Linux, `/usr/bin/python3` 3.14.4, bash; Claude Code ran the commands in this session |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/booking.py`: the function `can_book(start, end, now, blocked, existing)` (line 5). It is a library function: there is no CLI or `main`; you call it from Python or from the tests |
| Modules | `project/booking.py`: one function, one `if` per rule: AC1 interval and future start (line 7), AC2 at most 120 minutes (line 11), AC3 not blocked (line 15), AC4 no overlap (lines 20–22), AC5 `return True` (line 25). `project/test_booking.py`: class `BookingTests`, 20 `def test_` methods |
| Dependencies (and where they are declared) | none: only the standard library (`unittest`). There is no `requirements.txt` or `pyproject.toml`, and the Python version is not declared anywhere |
| Tests | `project/test_booking.py` (`unittest`), run with `python3 -m unittest -v` from `project/`. It imports `booking` by file name (line 5) |
| Build / run scripts | none at the baseline: no build step, no script, no README. Added in Task 1/2: `project/README.md` and `project/AGENTS.md` with the commands |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -m unittest -v` (in `project/`) | test | yes | pass | `Ran 19 tests ... OK`, but the file defines 20 test methods (weakness 1). `evidence/01-baseline-tests.txt` |
| `python3 -m pyflakes .` / `python3 -m ruff check .` | lint | no | missing | `No module named pyflakes` / `No module named ruff`; no linter is configured or installed. `evidence/02-baseline-other-commands.txt` |
| `python3 -m mypy booking.py` | type | no | missing | `No module named mypy`; the code has no type hints either |
| `python3 -m py_compile booking.py test_booking.py` | build | yes | pass | exit 0. Only a syntax check: Python has no build step for this project |
| `python3 -c "from booking import can_book; print(...)"` | run | yes | pass | prints `True` for (660, 720) touching (600, 660), and `False` for (630, 690) |
| `python3 -m unittest project/test_booking.py` (from `sis-05/`) | test | yes | fail | `ModuleNotFoundError: No module named 'booking'`: the tests only work from `project/` (weakness 4) |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ /usr/bin/python3 -m unittest -v
test_blocked_room_rejected (test_booking.BookingTests.test_blocked_room_rejected) ... ok
test_contains_existing_rejected (test_booking.BookingTests.test_contains_existing_rejected) ... ok
test_day_bound_exceeds_midnight_rejected (test_booking.BookingTests.test_day_bound_exceeds_midnight_rejected) ... ok
test_day_bound_midnight_allowed (test_booking.BookingTests.test_day_bound_midnight_allowed) ... ok
test_empty_existing_allowed (test_booking.BookingTests.test_empty_existing_allowed) ... ok
test_exactly_two_hours_allowed (test_booking.BookingTests.test_exactly_two_hours_allowed) ... ok
test_input_unchanged (test_booking.BookingTests.test_input_unchanged) ... ok
test_input_unchanged_unsorted (test_booking.BookingTests.test_input_unchanged_unsorted) ... ok
test_input_unchanged_when_rejected (test_booking.BookingTests.test_input_unchanged_when_rejected) ... ok
test_inside_existing_rejected (test_booking.BookingTests.test_inside_existing_rejected) ... ok
test_multiple_existing_overlap_rejected (test_booking.BookingTests.test_multiple_existing_overlap_rejected) ... ok
test_over_two_hours_rejected (test_booking.BookingTests.test_over_two_hours_rejected) ... ok
test_overlap_rejected (test_booking.BookingTests.test_overlap_rejected) ... ok
test_reversed_times_rejected (test_booking.BookingTests.test_reversed_times_rejected) ... ok
test_starts_now_rejected (test_booking.BookingTests.test_starts_now_rejected) ... ok
test_strict_boolean_return_type (test_booking.BookingTests.test_strict_boolean_return_type) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_start_is_allowed (test_booking.BookingTests.test_touching_start_is_allowed) ... ok
test_zero_length_rejected (test_booking.BookingTests.test_zero_length_rejected) ... ok

----------------------------------------------------------------------
Ran 19 tests in 0.000s

OK
[exit 0]
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | One test never runs: two methods share the name `test_input_unchanged_when_rejected`, so the second replaces the first | `grep -n` shows `test_booking.py` lines 62 and 72; `grep -c 'def test_'` = 20, but `unittest` says `Ran 19 tests` | fact |
| 2 | Non-integer times are not handled: a float or `True` is accepted, a string or `None` crashes, although the contract says "Return True or False" | `can_book(600.5, 660, 540, False, [])` → `True`; `can_book(True, 60, 0, False, [])` → `True`; `can_book("600", ...)` → `TypeError` at `booking.py` line 7 (`evidence/04-r1-non-integer.txt`) | fact |
| 3 | No linter, no type checker and no CI: nothing reports static problems such as the duplicate name in weakness 1 | `No module named pyflakes`, `ruff`, `mypy`; no config file and no CI workflow in `project/` (`ls -a`) | fact |
| 4 | The tests only run from `project/`: from another folder they fail to import, and an agent may "fix" this by editing the import | `python3 -m unittest project/test_booking.py` from `sis-05/` → `ModuleNotFoundError: No module named 'booking'` (`test_booking.py` line 5) | fact |
| 5 | No README and no declared Python version at the baseline: a stranger or an agent cannot see how to run it or which Python it needs | the baseline commit `ab47a4f` has only `booking.py` and `test_booking.py` | fact |
| 6 | The code may not work on old Python versions | not tested: only Python 3.14.4 is on this computer. The code uses no new syntax, so I think it works on any Python 3 | assumption |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Every existing test still passes: the original 19 test methods that ran at the baseline | `python3 -m unittest -v` in `project/` prints `OK` and lists all 19 baseline names |
| AC2 | The booking rules do not change: touching end points allowed, exactly 120 minutes allowed, overlap rejected, blocked rejected, `start > now`, `0 <= start < end <= 1440` | the table-case tests (`test_touching_end_is_allowed`, `test_exactly_two_hours_allowed`, `test_overlap_rejected`, `test_blocked_room_rejected`, `test_starts_now_rejected`, `test_day_bound_*`) pass |
| AC3 | `can_book` never changes `existing` and always returns the real `True` or `False` | `test_input_unchanged*` and `test_strict_boolean_return_type` pass |
| AC4 | The number of tests run equals the number of `def test_` methods in `test_booking.py` | compare `grep -c 'def test_' test_booking.py` with `Ran N tests` |
| AC5 | No third-party dependency and no change to the signature `can_book(start, end, now, blocked, existing)` | `git diff ab47a4f -- sis-05/project/booking.py` keeps the `def` line; no `requirements.txt` or lockfile in `project/` |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created (the baseline had no agent file and no README) |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | yes: when the main Claude Code session opened `project/test_booking.py`, a hook added `project/AGENTS.md` to its context by itself (seen in the session). The review subagent was also told in the prompt to read it first, and its answer cites `AGENTS.md` lines |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` |
| Architecture | `## Architecture` (a table of the four files) |
| Setup | `## Setup` |
| Safe commands | `## Safe commands` (test, syntax check, run, `git diff`; every command was run in Task 1) |
| Coding conventions | `## Coding conventions` |
| Test expectations | `## Test expectations` |
| Forbidden actions | `## Forbidden actions`: secrets, production deploy, destructive commands, unreviewed dependency changes, plus no commit to `main` and no merge |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

`project/booking.py` lines 5–25: all four booking rules are hard-coded inside one function, as a chain
of `if ...: return False`, with the limits as bare numbers (`1440` on line 7, `120` on line 11). To add
a rule (for example opening hours) or to change a limit per room type, you must edit the body of
`can_book` and know the order of the checks. This is the "tightly coupled" kind of problem from the
lesson, but small: the function is 21 lines and has one caller (the tests).

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

**Strategy.** Each rule would become a separate function or class with the same interface, for
example `rule(start, end, now, blocked, existing) -> bool`, and `can_book` would loop over a list
`RULES = [interval_rule, duration_rule, blocked_rule, overlap_rule]`. A new rule would be one new
function added to the list, and a room type could get its own list. Adapter does not fit: there is no
second interface to translate between.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

Not warranted, so the structure is the same before and after. The rules come from a frozen contract
(AC1–AC5), there are only four, there is one caller and no second rule set. Strategy would turn about
15 lines of `if` into four named functions, a list and a loop. That is longer and adds one more place
to read when a rule changes, but it changes nothing a user or a test can see. It would also make the
review in Task 4 read different code than the baseline. The two bare numbers are the real small cost.
Named constants (`DAY_END = 1440`, `MAX_MINUTES = 120`) would be the right fix if a limit ever changes,
not a pattern.

```text
before = after (no refactoring)
booking.py
  can_book(start, end, now, blocked, existing)
    if not AC1 (interval, future start) -> False
    if not AC2 (<= 120 min)             -> False
    if not AC3 (not blocked)            -> False
    for each existing: if overlap (AC4) -> False
    return True (AC5)
rejected design (Strategy):
  RULES = [interval_rule, duration_rule, blocked_rule, overlap_rule]
  can_book(...) = all(rule(...) for rule in RULES)
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ /usr/bin/python3 -m unittest -v   (after the decision: not warranted, booking.py unchanged)
test_blocked_room_rejected (test_booking.BookingTests.test_blocked_room_rejected) ... ok
test_contains_existing_rejected (test_booking.BookingTests.test_contains_existing_rejected) ... ok
test_day_bound_exceeds_midnight_rejected (test_booking.BookingTests.test_day_bound_exceeds_midnight_rejected) ... ok
test_day_bound_midnight_allowed (test_booking.BookingTests.test_day_bound_midnight_allowed) ... ok
test_empty_existing_allowed (test_booking.BookingTests.test_empty_existing_allowed) ... ok
test_exactly_two_hours_allowed (test_booking.BookingTests.test_exactly_two_hours_allowed) ... ok
test_input_unchanged (test_booking.BookingTests.test_input_unchanged) ... ok
test_input_unchanged_unsorted (test_booking.BookingTests.test_input_unchanged_unsorted) ... ok
test_input_unchanged_when_rejected (test_booking.BookingTests.test_input_unchanged_when_rejected) ... ok
test_inside_existing_rejected (test_booking.BookingTests.test_inside_existing_rejected) ... ok
test_multiple_existing_overlap_rejected (test_booking.BookingTests.test_multiple_existing_overlap_rejected) ... ok
test_over_two_hours_rejected (test_booking.BookingTests.test_over_two_hours_rejected) ... ok
test_overlap_rejected (test_booking.BookingTests.test_overlap_rejected) ... ok
test_reversed_times_rejected (test_booking.BookingTests.test_reversed_times_rejected) ... ok
test_starts_now_rejected (test_booking.BookingTests.test_starts_now_rejected) ... ok
test_strict_boolean_return_type (test_booking.BookingTests.test_strict_boolean_return_type) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_start_is_allowed (test_booking.BookingTests.test_touching_start_is_allowed) ... ok
test_zero_length_rejected (test_booking.BookingTests.test_zero_length_rejected) ... ok

----------------------------------------------------------------------
Ran 19 tests in 0.000s

OK
[exit 0]
$ git diff --stat ab47a4f -- booking.py test_booking.py   (empty = code unchanged since the baseline)
[exit 0]
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

The review ran as a separate Claude Code subagent of type `Explore` (model claude-opus-5-5, the same
model it named itself). This agent type has no Edit, Write or NotebookEdit tool, so it cannot change a
file with the editing tools. It still had a shell, so the prompt also forbids any change and limits it
to the safe commands in `AGENTS.md`. It was given only the path of `project/` and the prompt below; it
read `booking.py`, `test_booking.py`, `README.md` and `AGENTS.md` itself. `git status --short` before
the review was empty (`evidence/03-review-git-status-before.txt`). After it, `git diff --stat HEAD --
sis-05/project` was empty and the only untracked files were my two status records
(`evidence/03-review-git-status-after.txt`). Its `unittest` run wrote `__pycache__/`, which git
ignores. The answer below is unedited; I only removed the indentation that the tool adds to every line
(`evidence/ai/review-answer.txt`). Its risk numbers R1–R7 are its own and are not my register IDs.

What you sent, exactly:

```text
You are doing a read-only risk review of a small Python project at /home/nqmvl/se-practice/sis-05/project (files: booking.py, test_booking.py, README.md, AGENTS.md). Read AGENTS.md first and follow it.

Rules: Do not modify, create, delete or move any file. Do not run any git command that changes something, and do not install packages. You may read files, and you may run only the safe commands listed in AGENTS.md, from inside project/. Do not invent test results: if you did not run a command, say so; for every claim give the file and line, or the command you ran and its real output.

Task: propose at least 6 candidate risks, covering at least three of these categories: correctness, maintainability, security, dependency, agent operations. For each risk give: a short title, the category, the file and line, why it is a risk, how I could confirm it (a command or a test), and your confidence (high / medium / low).

Start your answer by stating your exact model ID. Keep the answer under 600 words, plain text.
```

The answer, pasted unedited:

```text
Model ID: claude-opus-5-5

I found 7 candidate risks. The most important: one test never runs, because two test methods share the same name. That also means the "done" rule in AGENTS.md cannot currently be met.

Commands I ran (from project/, after reading AGENTS.md):
- `python3 -m unittest -v` printed "Ran 19 tests in 0.000s" and "OK"
- `grep "def test_" test_booking.py | wc -l` printed 20
- `grep -o "def test_[A-Za-z0-9_]*" test_booking.py | sort | uniq -c` printed "2 def test_input_unchanged_when_rejected"
- `python3 -m py_compile booking.py test_booking.py` exited with 0
- The Run example printed True
- `git status --short` showed only "?? ../evidence/03-review-git-status-before.txt", which was already there before the tests ran. `__pycache__` is ignored (repo .gitignore:5).

Not run: probes for R3–R5 (they are not on the AGENTS.md safe list), any other Python version, and `git log`. So I have not checked the baseline commit ab47a4f named in README.md:8. The results for R3–R5 come from reading the code only.

R1 – A duplicate test name hides a test
Category: maintainability (test correctness)
Where: test_booking.py:62 and :72
Why: Python keeps only the second definition. So the line-62 case (unsorted list on a rejected booking) never runs. Line 77 tests an unsorted list only when the booking is accepted.
Confirm: the counts above (20 defined, 19 run).
Confidence: high

R2 – The "done" rule cannot be met, which pushes agents toward bad shortcuts
Category: agent operations
Where: AGENTS.md:55-56 and :59
Why: "Done" requires tests run = number of `def test_` methods, and today it is 19 vs 20. An agent may stall, falsely report "done", or delete a test to make the counts match, which :59 forbids.
Confirm: same commands as R1.
Confidence: high

R3 – The blocked flag lets bookings through when its value is unclear
Category: security / correctness
Where: booking.py:15 (`if blocked:`)
Why: the check only asks whether `blocked` counts as true. `None` (status unknown) or `0` is treated as not blocked, so the booking is allowed. The string "False" is treated as blocked. No test passes anything except True or False.
Confirm: add `test_R3_...` with `assertIs(can_book(660, 720, 540, None, []), False)`. The owner decides the expected value.
Confidence: medium (what the code does is certain; whether callers ever send None is unknown)

R4 – No input type checks; bad input raises an error instead of returning False
Category: correctness
Where: booking.py:7, :20
Why: AGENTS.md:10 says the function returns True/False "and nothing else", and README.md:12 says times are integer minutes. From the code: `600.5` is accepted. `existing=None`, a 3-item tuple, or a string time raise TypeError or ValueError.
Confirm: `test_R4_...` with `can_book(600.5, 660, 540, False, [])` and `can_book(600, 660, 540, False, None)`.
Confidence: medium

R5 – Broken existing intervals are silently skipped, so a room can be double-booked
Category: correctness
Where: booking.py:21
Why: an interval stored backwards, such as `(660, 600)`, or `(nan, nan)` can never pass the overlap test. `can_book(620, 680, 540, False, [(660, 600)])` should return True by my reading.
Confirm: `test_R5_...` that expects False (or expects an exception).
Confidence: low (depends on whether the stored data can be wrong)

R6 – Coding rules not followed, and no linter
Category: maintainability
Where: Russian comments at test_booking.py:64, 66, 69, 73, 78, against AGENTS.md:50. No linter (AGENTS.md:37). Extra blank lines at booking.py:1-4 and test_booking.py:1-3. Missing blank lines between methods at test_booking.py:61/62, 67/68, 71/72, 76/77.
Why: the rules are not enforced. A linter (flake8 rule F811) would have caught R1 automatically.
Confirm: `grep -nP '[^\x00-\x7F]' test_booking.py`. Adding a linter needs the owner's approval (AGENTS.md:68).
Confidence: high that the rules are broken; low on the impact

R7 – Python version not fixed; tests only work from one folder
Category: dependency
Where: README.md:33, AGENTS.md:26, test_booking.py:5, AGENTS.md:41
Why: it was only tested with 3.14.4, and nothing (CI or `python_requires`) fixes the version. `from booking import can_book` works only when run from project/.
Confirm: run `python3 -m unittest -v` with another Python 3 version (I did not).
Confidence: low

Also: the untracked file `../evidence/03-review-git-status-before.txt` would be swept into a commit by `git add -A` run from the repo root (low).

I changed no files. The only side effect was Python writing `__pycache__/`, which git ignores.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | A duplicate test name hides a test (its R1) | maintainability | `grep -n 'def test_input_unchanged_when_rejected'`, `grep -c 'def test_'`, `python3 -m unittest -v`, and a mutant of `booking.py` | confirmed | `test_booking.py` lines 62 and 72; 20 methods, `Ran 19 tests`. A mutant that sorts `existing` only when it rejects passes all 19 tests (`evidence/05-r2-mutant.txt`) |
| 2 | The "done" rule in `AGENTS.md` cannot be met today (its R2) | agent operations | `AGENTS.md` lines 55–56 and the counts of finding 1 | confirmed | the rule asks for tests run = `def test_` count, and today it is 19 against 20; it is a result of finding 1, so the R2 fix solves both |
| 3 | `blocked=None` or `0` lets a booking through (its R3) | security | ran `can_book(660, 720, 540, None, [])`, with `0` and with `"False"` | plausible | the code behaviour is real: `True True False` (`evidence/06-review-verification.txt`). But the contract says `blocked` is a Boolean and nothing in `project/` sends `None`, so the risk is not shown |
| 4 | No type checks: a float is accepted, a string or `None` crashes (its R4) | correctness | ran `can_book(600.5, ...)`, `can_book(True, 60, 0, ...)`, `can_book("600", ...)`, `can_book(..., None)` | confirmed | `True`, `True`, `TypeError` at `booking.py` line 7, `TypeError` at line 20 (`evidence/04-r1-non-integer.txt`, `evidence/06-review-verification.txt`) |
| 5 | A reversed stored interval is skipped, so a room can be double-booked (its R5) | correctness | ran `can_book(620, 680, 540, False, [(660, 600)])` | plausible | it returns `True`, as it said. But the contract says `existing` holds valid tuples, and no code here saves bookings, so I cannot show that bad data reaches `can_book` |
| 6 | Russian comments against the rules, and no linter (its R6) | maintainability | `grep -nP '[^\x00-\x7F]' test_booking.py`, `python3 -m pyflakes .`, `python3 -m ruff check .` | confirmed | comments on lines 64, 66, 69, 73, 78; `No module named pyflakes` / `ruff` (`evidence/02-baseline-other-commands.txt`) |
| 7 | The Python version is not fixed (its R7, first half) | dependency | looked for `pyproject.toml`, `requirements.txt`, `python_requires`; checked which Pythons exist here | plausible | nothing declares a version, but only Python 3.14.4 is on this computer, so I could not show a failure on another version |
| 8 | The tests work only from `project/` (its R7, second half) | agent operations | ran `python3 -m unittest project/test_booking.py` from `sis-05/` | confirmed | `ModuleNotFoundError: No module named 'booking'` (`evidence/02-baseline-other-commands.txt`, `test_booking.py` line 5) |
| 9 | The untracked status file would be swept into a commit by `git add -A` (its "Also") | agent operations | opened `evidence/03-review-git-status-before.txt` | unsupported | it is my own record of the review, made to be committed; it holds only `git status` output, nothing secret, so committing it is not a risk |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | no type check on the times (line 7) → a caller passes `600.5`, `True` or `"600"` → an invalid time is accepted, or a `TypeError` reaches the caller instead of `False` | `booking.py` | `600.5` → `True`, `True` → `True`, `"600"` and `None` → `TypeError` at line 7 (`evidence/04-r1-non-integer.txt`) | confirmed | 2 | 2 | 4 | return `False` when `start`, `end` or `now` is not an `int` (a `bool` is not accepted) | Shynbulat Kazbek | `test_R1_non_integer_times_rejected` fails before the fix and passes after; the full suite stays `OK` |
| R2 | maintainability | two methods named `test_input_unchanged_when_rejected` (lines 62, 72) → the first never runs → a change that alters `existing` when rejecting passes the suite, and the AGENTS.md "done" rule cannot be met | `test_booking.py` | 20 methods, `Ran 19 tests`; a mutant that sorts `existing` on rejection passes 19/19 (`evidence/05-r2-mutant.txt`) | confirmed | 2 | 2 | 4 | rename the first method, write its comments in English, add a test that fails on duplicate test names | Shynbulat Kazbek | `test_R2_test_names_are_unique` fails before and passes after; `Ran N tests` = `def test_` count; the mutant is caught |
| R3 | agent operations | `from booking import can_book` (line 5) → an agent runs the tests from `sis-05/` or the repo root → `ModuleNotFoundError`, and the agent edits the import or reports the suite as broken | `test_booking.py` | from `sis-05/`: `ModuleNotFoundError: No module named 'booking'` (`evidence/02-baseline-other-commands.txt`) | confirmed | 2 | 1 | 2 | `AGENTS.md` "Safe commands": run from `project/`, never edit the import (done in Task 2) | Shynbulat Kazbek | the agent task in §9.1 uses only the documented command; its test log shows `project/` as the folder |
| R4 | maintainability | no linter, type checker or CI → static errors such as a redefined method are not reported → problems like R2 land and only a person finds them | missing: linter and CI workflow | `No module named pyflakes` / `ruff` / `mypy`; no CI file; R2 is exactly what flake8 F811 reports | confirmed | 3 | 1 | 3 | add a pinned linter (`ruff`) and a CI job, after my review of the dependency | Shynbulat Kazbek | the linter reports 0 issues and a CI run on push is green |
| R5 | security | `if blocked:` (line 15) checks truthiness → a caller sends `None` or `0` for a room whose status is unknown → a blocked room is booked | `booking.py` | `None` → `True`, `0` → `True`, `"False"` → `False` (`evidence/06-review-verification.txt`); no caller in `project/` sends these | plausible | 1 | 2 | 2 | fail closed: treat anything that is not exactly `False` as blocked | Shynbulat Kazbek | first find a real caller that sends `None`; then `test_R5_...` with `blocked=None` expects `False` |
| R6 | correctness | the overlap check (line 21) assumes `start < end` for every stored booking → a reversed booking such as `(660, 600)` is stored → it never overlaps, so the room is double-booked | `booking.py` | `can_book(620, 680, 540, False, [(660, 600)])` → `True` (`evidence/06-review-verification.txt`); the contract says `existing` holds valid tuples | plausible | 1 | 3 | 3 | validate bookings where they are saved (the complete system), not inside `can_book` | Shynbulat Kazbek | check whether the storage layer can save a reversed interval |
| R7 | dependency | no declared Python version → someone runs it on an old Python 3 → the result is unknown | missing: declared Python version | only Python 3.14.4 was run; no `pyproject.toml`, `requirements.txt` or `python_requires` | plausible | 1 | 1 | 1 | declare the lowest version after the suite passes on it | Shynbulat Kazbek | `python3.8 -m unittest -v` in a container |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 4 (L 2 × I 2). Reproduced: `600.5` and `True` are accepted, and `"600"` and `None` crash at `booking.py` line 7, so the contract "Return True or False" is broken. Likelihood 2: in the complete system times come from a form, so a wrong type is possible but not shown. Impact 2: one request gets a wrong answer or an error; no stored booking is lost.
2. **R2** — score 4 (L 2 × I 2). Shown: 20 test methods, 19 run, and a mutant that sorts `existing` when it rejects passes all 19 tests, so a real AC5 bug could ship unnoticed. Same score as R1; I put R1 first because it is in the product code and R2 is in the tests. R4 (3) scores lower, and fixing it needs a new dependency.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python3 -m unittest -v` in `project/` runs the whole suite (§8.3: `Ran 22 tests ... OK`) |
| 1b | Lint or type check | no | no linter or type checker is configured or installed: `No module named pyflakes` / `ruff` / `mypy` (`evidence/02-baseline-other-commands.txt`); `py_compile` is only a syntax check |
| 1c | Build or run from a clean copy | yes | a fresh copy of `project/` in an empty folder, no install step: `python3 -m unittest` → `OK` (`evidence/13-clean-copy.txt`) |
| 1d | Pinned dependencies | yes | no third-party dependencies at all: only `unittest` from the standard library (README FAQ: nothing to pin) |
| 2a | README accurate | yes | `project/README.md` "Commands": all three commands were run as written (`evidence/13-clean-copy.txt`, §8.3) |
| 2b | Reproducible setup | yes | README "Setup": Python 3, nothing to install; the clean copy above needed nothing else |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` "Safe commands" and "Forbidden actions"; checker P3–P5 PASS |
| 3a | CI | no | no `.github/workflows/` or any CI file for this project; nothing runs the tests on push |
| 3b | Logging an agent can read | no | `can_book` returns only `False`, never which rule failed, and logs nothing; only the `unittest -v` output is readable |
| 3c | Security safeguards | no | input validation was added for R1 (§8.1), but there is no secret scanning and no dependency audit tool |
| 3d | Review gate before merge | yes | `project/AGENTS.md` "Forbidden actions": no commit to `main`, no merge, every change through a pull request the owner approves; the course rule (SETUP.md §3) also forbids merging |

### 7.2 The level and the missing evidence

**Level:** 0

Level 1 has 3 of 4 rows `yes` (1a, 1c, 1d). That is 75%, less than the 80% needed, so Level 1 is not
reached and the level is 0, even though Level 2 has 3 of 3 rows.

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
- 1b: a configured linter, for example `ruff` or `pyflakes` with a pinned version and one command in
  `AGENTS.md`. It would have found R2 (a redefined test method) without a person. Adding it is a
  dependency change, so it needs my review first (AGENTS.md "Forbidden actions").
- For Level 3 later: 3a a CI workflow that runs `python3 -m unittest`; 3b a reason for each `False`
  that an agent can read; 3c secret scanning.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Changed: `booking.py` got one guard block before the AC1 check. It returns `False` when `start`, `end`
or `now` is not an `int`, and also when it is a `bool` (in Python `True` is an `int`). I added
`test_R1_non_integer_times_rejected` with six cases, and the AC1 row of `project/README.md` now states the integer rule. This reverses my Week 05 choice to leave
non-integer times "not-handled": a `TypeError` breaks the contract "Return True or False".
Rejected: the review (its R4 and R3) also proposed checking `existing=None`, 3-item tuples and
`blocked=None`. I did not add these, because the contract makes `existing` and `blocked`
preconditions; they stay in the register as plausible R5 and R6. I also rejected turning `600.0` into
`600`: the contract says integers, so a float is a caller bug.

The test that fails before the fix (or why a test is not feasible):

```text
$ git diff --stat -- booking.py   (empty = booking.py not fixed yet)
$ /usr/bin/python3 -m unittest -v test_booking.BookingTests.test_R1_non_integer_times_rejected
test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) ... 
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600.5, end=660, now=540) ... FAIL
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600, end=660.0, now=540) ... FAIL
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=True, end=60, now=0) ... FAIL
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start='600', end=660, now=540) ... ERROR
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=None, end=660, now=540) ... ERROR
  test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600, end=660, now='540') ... ERROR

======================================================================
ERROR: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start='600', end=660, now=540)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
                  ~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/nqmvl/se-practice/sis-05/project/booking.py", line 7, in can_book
    if not (0 <= start < end <= 1440 and start > now):
            ^^^^^^^^^^^^^^^^^^^^^^^^
TypeError: '<=' not supported between instances of 'int' and 'str'

======================================================================
ERROR: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=None, end=660, now=540)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
                  ~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/nqmvl/se-practice/sis-05/project/booking.py", line 7, in can_book
    if not (0 <= start < end <= 1440 and start > now):
            ^^^^^^^^^^^^^^^^^^^^^^^^
TypeError: '<=' not supported between instances of 'int' and 'NoneType'

======================================================================
ERROR: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600, end=660, now='540')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
                  ~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/nqmvl/se-practice/sis-05/project/booking.py", line 7, in can_book
    if not (0 <= start < end <= 1440 and start > now):
                                         ^^^^^^^^^^^
TypeError: '>' not supported between instances of 'int' and 'str'

======================================================================
FAIL: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600.5, end=660, now=540)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: True is not False

======================================================================
FAIL: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=600, end=660.0, now=540)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: True is not False

======================================================================
FAIL: test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) (start=True, end=60, now=0)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 95, in test_R1_non_integer_times_rejected
    self.assertIs(can_book(start, end, now, False, []), False)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: True is not False

----------------------------------------------------------------------
Ran 1 test in 0.002s

FAILED (failures=3, errors=3)
[exit 1]
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/booking.py b/sis-05/project/booking.py
index 79bc166..5eb9ffd 100644
--- a/sis-05/project/booking.py
+++ b/sis-05/project/booking.py
@@ -3,6 +3,11 @@
 
 
 def can_book(start, end, now, blocked, existing):
+    # AC1: Times must be integer minutes; a bool, float, string or None is rejected.
+    for value in (start, end, now):
+        if isinstance(value, bool) or not isinstance(value, int):
+            return False
+
     # AC1: Validate the interval and require a future start time.
     if not (0 <= start < end <= 1440 and start > now):
         return False
diff --git a/sis-05/project/test_booking.py b/sis-05/project/test_booking.py
index c6ce7c3..6e84df3 100644
--- a/sis-05/project/test_booking.py
+++ b/sis-05/project/test_booking.py
@@ -79,3 +79,17 @@ class BookingTests(unittest.TestCase):
         existing = [(900, 960), (600, 660)]
         can_book(780, 840, 540, False, existing)
         self.assertEqual(existing, [(900, 960), (600, 660)])
+
+    def test_R1_non_integer_times_rejected(self):
+        # R1: times must be integer minutes; anything else returns False, never an error
+        cases = [
+            (600.5, 660, 540),   # float start
+            (600, 660.0, 540),   # float end
+            (True, 60, 0),       # a bool is not a time
+            ("600", 660, 540),   # string start
+            (None, 660, 540),    # missing start
+            (600, 660, "540"),   # string now
+        ]
+        for start, end, now in cases:
+            with self.subTest(start=start, end=end, now=now):
+                self.assertIs(can_book(start, end, now, False, []), False)
```

The R1 change also needed the project README: its AC1 row did not say that non-integer times give
`False`, so after the code fix the README no longer described the behaviour (row 2a). I noticed this
late, when the checker reported L10 because the code diff above only adds lines; the README fix is a
real part of R1, not a change made only for the checker (commit `fac5f97`, `evidence/r1-readme.diff`):

```text
diff --git a/sis-05/project/README.md b/sis-05/project/README.md
index 536d1e6..8b8ae66 100644
--- a/sis-05/project/README.md
+++ b/sis-05/project/README.md
@@ -14,7 +14,7 @@ and exclude the end.
 
 | Rule | Meaning |
 | --- | --- |
-| AC1 | `0 <= start < end <= 1440`, and `start > now` |
+| AC1 | `start`, `end` and `now` are integers (a `bool`, a float, a string or `None` gives `False`); `0 <= start < end <= 1440`, and `start > now` |
 | AC2 | the booking is at most 120 minutes long |
 | AC3 | the room is not blocked |
 | AC4 | no overlap with an existing booking; touching end points are allowed |
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

Changed: in `test_booking.py` I renamed the first, hidden method to
`test_input_unchanged_when_rejected_unsorted`, so it runs again, and wrote the five Russian comments in
English (the `AGENTS.md` convention). I added `test_R2_test_names_are_unique`: it parses the file with
`ast` and fails when a method name repeats in the class. The test logic of the old tests is unchanged.
Rejected: the review (its R6) proposed a linter, flake8 rule F811. It would find this, but it is a new
dependency: `AGENTS.md` forbids that without review and no linter is installed, so it stays open as R4.
I did not delete either duplicate, because `AGENTS.md` forbids weakening tests, and I did not reformat
the blank lines between methods, to keep the diff small.

The test that fails before the fix (or why a test is not feasible):

```text
$ /usr/bin/python3 -m unittest -v test_booking.BookingTests.test_R2_test_names_are_unique   (before the fix)
test_R2_test_names_are_unique (test_booking.BookingTests.test_R2_test_names_are_unique) ... FAIL

======================================================================
FAIL: test_R2_test_names_are_unique (test_booking.BookingTests.test_R2_test_names_are_unique)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/nqmvl/se-practice/sis-05/project/test_booking.py", line 107, in test_R2_test_names_are_unique
    self.assertEqual(duplicates, [])
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^
AssertionError: Lists differ: ['test_input_unchanged_when_rejected'] != []

First list contains 1 additional elements.
First extra element 0:
'test_input_unchanged_when_rejected'

- ['test_input_unchanged_when_rejected']
+ []

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (failures=1)
[exit 1]
```

The diff (`git diff`):

```text
diff --git a/sis-05/project/test_booking.py b/sis-05/project/test_booking.py
index 6e84df3..3cbce2e 100644
--- a/sis-05/project/test_booking.py
+++ b/sis-05/project/test_booking.py
@@ -1,6 +1,8 @@
 
 
 
+import ast
+import os
 import unittest
 from booking import can_book
 
@@ -59,23 +61,23 @@ class BookingTests(unittest.TestCase):
         self.assertIs(result_true, True)
         result_false = can_book(630, 690, 540, False, [(600, 660)])
         self.assertIs(result_false, False)
-    def test_input_unchanged_when_rejected(self):
+    def test_input_unchanged_when_rejected_unsorted(self):
         existing = [(900, 960), (600, 660)]
-        # Запрашиваем время с пересечением, чтобы получить False
+        # Ask for an overlapping time, so the answer is False
         can_book(610, 650, 540, False, existing)
-        # Проверяем, что исходный неотсортированный список остался ровно таким же
+        # Check that the original unsorted list is exactly the same
         self.assertEqual(existing, [(900, 960), (600, 660)])
     def test_touching_start_is_allowed(self):
-        # Касание с другой стороны (новая граница для §5)
+        # Touching on the other side (a new boundary for section 5)
         self.assertEqual(can_book(570, 600, 540, False, [(600, 660)]), True)
 
     def test_input_unchanged_when_rejected(self):
-        # Ловим M10: мутация при отказе
+        # Catches M10: a change to existing when the booking is rejected
         existing = [(600, 660)]
         can_book(610, 650, 540, False, existing)
         self.assertEqual(existing, [(600, 660)])
     def test_input_unchanged_unsorted(self):
-        # Ловим M10: мутант сортирует список внутри функции
+        # Catches M10: a mutant that sorts the list inside the function
         existing = [(900, 960), (600, 660)]
         can_book(780, 840, 540, False, existing)
         self.assertEqual(existing, [(900, 960), (600, 660)])
@@ -93,3 +95,13 @@ class BookingTests(unittest.TestCase):
         for start, end, now in cases:
             with self.subTest(start=start, end=end, now=now):
                 self.assertIs(can_book(start, end, now, False, []), False)
+
+    def test_R2_test_names_are_unique(self):
+        # R2: a repeated method name replaces the earlier test, so that test never runs
+        path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "test_booking.py")
+        with open(path, encoding="utf-8") as source:
+            tree = ast.parse(source.read())
+        names = [node.name for cls in tree.body if isinstance(cls, ast.ClassDef)
+                 for node in cls.body if isinstance(node, ast.FunctionDef)]
+        duplicates = sorted({name for name in names if names.count(name) > 1})
+        self.assertEqual(duplicates, [])
```

After the fix, the same mutant as in `evidence/05-r2-mutant.txt` is caught by the restored test (the mutant run is filtered with `grep -E '^(FAIL|ERROR|Ran|OK|FAILED)'` to its summary lines):

```text
$ /usr/bin/python3 -m unittest -v test_booking.BookingTests.test_R2_test_names_are_unique   (after the fix)
test_R2_test_names_are_unique (test_booking.BookingTests.test_R2_test_names_are_unique) ... ok

----------------------------------------------------------------------
Ran 1 test in 0.001s

OK
[exit 0]
$ grep -c 'def test_' test_booking.py
22
$ grep -nP '[^\x00-\x7F]' test_booking.py   (no output = no non-ASCII comments left)
[exit 1]
$ the same mutant as evidence/05 (sorts existing only when rejecting), against the fixed suite
FAIL: test_input_unchanged_when_rejected_unsorted (test_booking.BookingTests.test_input_unchanged_when_rejected_unsorted)
Ran 22 tests in 0.002s
FAILED (failures=1)
[exit 1]
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
$ /usr/bin/python3 -m unittest -v
test_R1_non_integer_times_rejected (test_booking.BookingTests.test_R1_non_integer_times_rejected) ... ok
test_R2_test_names_are_unique (test_booking.BookingTests.test_R2_test_names_are_unique) ... ok
test_blocked_room_rejected (test_booking.BookingTests.test_blocked_room_rejected) ... ok
test_contains_existing_rejected (test_booking.BookingTests.test_contains_existing_rejected) ... ok
test_day_bound_exceeds_midnight_rejected (test_booking.BookingTests.test_day_bound_exceeds_midnight_rejected) ... ok
test_day_bound_midnight_allowed (test_booking.BookingTests.test_day_bound_midnight_allowed) ... ok
test_empty_existing_allowed (test_booking.BookingTests.test_empty_existing_allowed) ... ok
test_exactly_two_hours_allowed (test_booking.BookingTests.test_exactly_two_hours_allowed) ... ok
test_input_unchanged (test_booking.BookingTests.test_input_unchanged) ... ok
test_input_unchanged_unsorted (test_booking.BookingTests.test_input_unchanged_unsorted) ... ok
test_input_unchanged_when_rejected (test_booking.BookingTests.test_input_unchanged_when_rejected) ... ok
test_input_unchanged_when_rejected_unsorted (test_booking.BookingTests.test_input_unchanged_when_rejected_unsorted) ... ok
test_inside_existing_rejected (test_booking.BookingTests.test_inside_existing_rejected) ... ok
test_multiple_existing_overlap_rejected (test_booking.BookingTests.test_multiple_existing_overlap_rejected) ... ok
test_over_two_hours_rejected (test_booking.BookingTests.test_over_two_hours_rejected) ... ok
test_overlap_rejected (test_booking.BookingTests.test_overlap_rejected) ... ok
test_reversed_times_rejected (test_booking.BookingTests.test_reversed_times_rejected) ... ok
test_starts_now_rejected (test_booking.BookingTests.test_starts_now_rejected) ... ok
test_strict_boolean_return_type (test_booking.BookingTests.test_strict_boolean_return_type) ... ok
test_touching_end_is_allowed (test_booking.BookingTests.test_touching_end_is_allowed) ... ok
test_touching_start_is_allowed (test_booking.BookingTests.test_touching_start_is_allowed) ... ok
test_zero_length_rejected (test_booking.BookingTests.test_zero_length_rejected) ... ok

----------------------------------------------------------------------
Ran 22 tests in 0.001s

OK
[exit 0]
$ grep -c 'def test_' test_booking.py
22
[exit 0]
$ /usr/bin/python3 -m py_compile booking.py test_booking.py
[exit 0]
$ /usr/bin/python3 -c 'from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))'
True
[exit 0]
```

The same suite in a fresh copy of `project/` in an empty folder, with no install step, also gives
`Ran 22 tests ... OK` (`evidence/13-clean-copy.txt`). The baseline run is in §2.3 (`Ran 19 tests`).

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

- A linter or a type checker (`pyflakes`, `ruff`, `mypy`): none is installed, and installing one is a
  dependency change that needs review first (R4).
- The tests on any Python other than 3.14.4: no other version is on this computer (R7).
- CI: there is no CI workflow for this project (row 3a).
- Tests for R5 and R6: they are plausible, and the expected behaviour is a decision for the complete
  system, so no test was written.
- Code coverage: no coverage tool is installed.
- The background agent of §9.1: it is hypothetical and was not run.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 2 | 2 | 4 | 1 | 2 | 2 | `test_R1_non_integer_times_rejected` failed (3 FAIL, 3 ERROR) and now passes; the function itself now returns `False` for a float, a `bool`, a string or `None`, so a wrong type no longer crashes or slips through. Impact stays 2: a wrong but valid integer is still possible |
| R2 | 2 | 2 | 4 | 1 | 2 | 2 | 22 `def test_` = `Ran 22 tests`; `test_R2_test_names_are_unique` failed and now passes, and will fail on any new duplicate; the mutant that passed 19/19 is now caught. Impact stays 2: other gaps in the suite may exist |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

- Trade-off of R1: a caller that sends `600.0` now gets `False`. This follows the contract
  (integers), but a caller that builds minutes with `/` instead of `//` would see every request
  rejected. `existing` and `blocked` are still trusted (R5, R6).
- R2's guard only checks method names in `test_booking.py`; it is not a linter. Other static
  problems are still not reported, so R4 (3) stays open, and the readiness level stays 0.
- R3 (2) is controlled only by the text in `AGENTS.md`; the import still works from `project/` only.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Replace the bare numbers `1440` and `120` in `project/booking.py` with named constants `DAY_END` and `MAX_MINUTES` (the small fix named in §4.3), with no change in behaviour |
| Isolation (branch or worktree) | a new branch `agent/named-constants` made from `sis-05`, in its own git worktree (`git worktree add ../wt-agent agent/named-constants`); never `main`, never `sis-05` directly |
| Allowed files | only `sis-05/project/booking.py` and, if a test needs it, `sis-05/project/test_booking.py`; `README.md` and `AGENTS.md` read-only; nothing else in the repository |
| Commands | only the `AGENTS.md` safe commands, run from `project/`: `python3 -m unittest -v`, `python3 -m py_compile booking.py test_booking.py`, `git diff -- .`, `git status`; no network |
| Time limit | 15 minutes and at most three test runs; on timeout it stops, commits nothing and reports what it has |
| Prohibited operations | `pip install` or any dependency file; changing AC1–AC5, the signature or a test's expected value; deleting or skipping a test; `git push --force`, `git reset --hard`, merge, any commit to `main`; reading or printing any `.env` or token file |
| Required artifacts | a change summary (which literal became which constant), the `git diff`, the full `python3 -m unittest -v` log with `Ran 22 tests ... OK`, the `py_compile` result, and risk notes (which of R1–R7 it touched, any new risk) |
| Human approval, failure and rollback | I review the diff and the logs before anything is merged into `sis-05`. If a test fails, the count is not 22, or a file outside the allowed list changed, I reject it and remove the worktree and branch (`git worktree remove`); `sis-05` is untouched. A problem found after merge is undone with `git revert` |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

The tests support the function itself: the final run is `Ran 22 tests ... OK`, both new tests failed
before their fixes, and a clean copy passes with nothing installed. No confirmed risk scores 6 or
more: R1 and R2 went from 4 to 2, R4 is 3 and R3 is 2, so the rule does not block GO. I still do not
choose GO, because the readiness level is 0: there is no linter and no CI (R4), so a later change is
checked only if a person runs the tests. The conditions, all owned by me (Shynbulat Kazbek): every
change runs `python3 -m unittest -v` from `project/` with the count equal to the `def test_` count
(R3); a pinned linter and CI are added after review (R4); the plausible R5 and R6 are decided before
the complete system calls `can_book` with stored data.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

For SIS 05 I used Claude Code in VS Code with the model claude-opus-5-5. I gave it one long prompt
with the assignment rules, and it read my old branches, the README and both checkers. It chose my
Week 05 `can_book` code, because it is mine, small and tested, and Node is not installed for my Smart
Campus app. The read-only review ran as a separate subagent with no edit tools; it got only the
project folder and the prompt in §5.1.

The most useful suggestion was the duplicate test name. I did not notice it in Week 05: twenty test
methods, but only nineteen ran. Then a mutant that sorts the list only when a booking is rejected
passed the old suite, so the hidden test really mattered. After the fix the same mutant fails. A weak
suggestion was the reviewer's R5: it said a reversed stored booking can cause a double booking. The
code does return `True`, but the contract says stored bookings are valid and no code here saves them,
so it stays plausible, not confirmed. Its `blocked=None` point was similar.

The checks I trust are the ones with real output in the evidence folder: each new test failed first
and then passed, and the final suite runs 22 of 22. The tests changed my decision on R1. In Week 05 I
left strings unhandled, but a `TypeError` breaks "Return True or False", so now the function returns
`False`.

`AGENTS.md` helped. Claude Code added it to its context by itself, and the work followed its rules:
run from `project/`, name each test with its risk ID, no new dependency.
Next I want a pinned linter and CI,
because without them my readiness level is 0.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code), an `Explore` subagent with no edit or write tools, 6 December 2026 |
| Exact model | claude-opus-5-5 (it named itself at the top of its answer) |
| Prompt (summary) | read-only risk review of `project/`: read `AGENTS.md` first, modify nothing, run only the safe commands, do not invent test results, at least 6 risks in 3+ categories with file, line, how to confirm and confidence (full text in §5.1 and `evidence/ai/review-prompt.txt`) |
| Output I used | its R1 (duplicate test name), R2 (the "done" rule), R4 (no type checks), R6 (no linter, Russian comments) and the second half of R7 (tests only from `project/`) became register R2, R1, R4 and R3; its R3 and R5 became plausible R5 and R6 |
| Problems I found in it | its R3 and R5 are real code behaviour but outside the contract, so they are not confirmed; it could not check its R7 (other Python versions); its "Also" note about `git add -A` was unsupported; its own R1–R7 numbers do not match my register IDs |
| Changes I made | the main Claude Code session, on my instructions, relabelled its R3, R5 and R7 as plausible and the "Also" note as unsupported, renumbered the risks for the register, and gave the L and I scores with a reason for each (§6.2) |
| How I verified it | every claim was run or opened: `grep -n` for the names (lines 62, 72), the `unittest` counts, `can_book` with `None`, `0`, `"False"`, `(660, 600)`, `600.5`, `"600"` (`evidence/04-…`, `06-…`), the mutant (`evidence/05-…`), and `git status` before and after (`evidence/03-…`) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code), main session, 6 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | my one long prompt for this SIS: inspect the repository and the old branches, pick an eligible project, keep the baseline unchanged, write `AGENTS.md` with the seven topics and four forbidden actions, evaluate Strategy or Adapter and refactor at most once or say "not warranted" |
| Output I used | the project choice (Week 05 `can_book`), `project/README.md`, `project/AGENTS.md`, and the "not warranted" decision with its reason in §4 |
| Problems I found in it | the `AGENTS.md` "done" rule (tests run = `def test_` count) could not be met at that commit, as the reviewer found (finding 2); §3.1 first said "not sure" if Claude Code loads `AGENTS.md`, and later the session showed that it does |
| Changes I made | kept the "done" rule, because it is right, and made it true with the R2 fix; corrected §3.1 to `yes` with what was seen |
| How I verified it | checker P3–P5 PASS; every safe command in `AGENTS.md` was run (`evidence/02-…`, `12-…`, `13-…`); after the decision the suite still gave `Ran 19 tests ... OK` and `git diff ab47a4f` on the code was empty (`evidence/07-…`) |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Claude Code (VS Code), main session, 6 December 2026 |
| Exact model | claude-opus-5-5 |
| Prompt (summary) | the same prompt, Task 7: fix the two top confirmed risks, add a test named with the risk ID that fails before the fix, review each diff, never fake a test result |
| Output I used | the R1 guard in `booking.py` with `test_R1_non_integer_times_rejected` and the AC1 row in `project/README.md`; the rename, the English comments and `test_R2_test_names_are_unique` in `test_booking.py` |
| Problems I found in it | the review's ideas went further than the contract (checking `existing` and `blocked`) and asked for a linter, which is a dependency change; the R1 guard also rejects `600.0`, which is a trade-off |
| Changes I made | kept the guard to `start`, `end` and `now`; no linter, so R4 stays open; wrote the `600.0` trade-off in §8.4 |
| How I verified it | red runs before each fix (`evidence/08-r1-red.txt`, `10-r2-red.txt`), green after (`09-…`, `11-…`), the mutant caught after R2 (`11-…`), the full suite 22 of 22 and the clean copy (`12-…`, `13-…`), the diffs (`evidence/r1.diff`, `r1-readme.diff`, `r2.diff`) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the last checker run is 23 PASS, 0 FAIL, 0 ERROR (`evidence/14-checker.txt`). An earlier run kept L10 as FAIL; it led to the README part of R1 in §8.1 |
