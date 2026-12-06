# AGENTS.md — instructions for coding agents

Read this file before you change anything in this folder. If a rule here is not clear, stop and ask
the owner (Shynbulat Kazbek). Do not guess.

## Purpose

This project is one Python function, `can_book(start, end, now, blocked, existing)` in `booking.py`.
It decides if a student can book one Smart Campus study room for an interval. It returns `True` or
`False` and nothing else. It never saves a booking. The rules AC1–AC5 are in `README.md`; they are the
contract and you must not change them.

## Architecture

| File | Role |
| --- | --- |
| `booking.py` | the whole program: the `can_book` function, one `if` per rule (AC1–AC4) |
| `test_booking.py` | `unittest` suite, class `BookingTests`; imports `booking` by file name |
| `README.md` | the rules and the commands for people |
| `AGENTS.md` | this file |

There is no UI, no database, no network and no configuration file.

## Setup

- Python 3 (tested with Python 3.14.4). Standard library only.
- There is nothing to install. Do not create a virtual environment inside this folder.

## Safe commands

Run them from this folder (`project/`). They only read files, except that Python may write
`__pycache__/`, which git ignores.

| Purpose | Command |
| --- | --- |
| Test | `python3 -m unittest -v` |
| Syntax check (no linter is configured yet) | `python3 -m py_compile booking.py test_booking.py` |
| Run | `python3 -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"` (prints `True`) |
| See your change | `git diff -- .` and `git status` |

Running the tests from another folder fails with `ModuleNotFoundError: No module named 'booking'`.
That is a working-directory problem: change to `project/`. Do not edit the import to "fix" it.

## Coding conventions

- Keep `can_book` a pure function: no input, output, logging, globals or saving.
- Never change the `existing` list or its tuples (AC5). Do not sort it in place.
- Return the real booleans `True` / `False`, never `None` or a truthy value.
- Keep one rule per `if` block with an `# ACn:` comment above it.
- Comments and test names in English. Test method names must be unique in the class.
- Keep the function signature and the order of its five parameters.

## Test expectations

- A change is done only when `python3 -m unittest -v` prints `OK` and the number of tests run is
  equal to the number of `def test_` methods in `test_booking.py`.
- A fix for a risk gets a test whose name starts with the risk ID (`test_R1_...`). Run it before the
  fix and show that it fails, then show that it passes after the fix.
- Never delete, skip or weaken an existing test to make the suite pass.
- Never report a test result you did not run. Paste the real output.

## Forbidden actions

- **Never** commit secrets: no API key, token, password or `.env` file, and never print one.
- **Never** deploy, publish or release this code to production or to any package index.
- **Never** run destructive commands: no `rm -rf`, no `git reset --hard`, no `git push --force`, no
  `git clean`, no deleting branches or files you did not create in this task.
- **Never** add, remove or upgrade a dependency (`pip install`, a `requirements.txt`, a lockfile)
  without the owner's review and approval first.
- Do not commit to `main` and do not merge a pull request: every change goes through a pull request
  that the owner reviews and approves.
