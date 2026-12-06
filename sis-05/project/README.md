# can_book — Smart Campus study-room booking check

A small Python module with one function, `can_book(start, end, now, blocked, existing)`. It decides if
a student can book one study room for a time interval. It returns `True` or `False`. It does not save
bookings or send confirmations; the complete system does that.

I wrote it in Week 05 of the AI-Driven Software Engineering course (KBTU, Fall 2026) and brought it
into SIS #05 unchanged (baseline commit `ab47a4f`).

## The rules

Times are integer minutes after midnight on one date (`600` means 10:00). Intervals include the start
and exclude the end.

| Rule | Meaning |
| --- | --- |
| AC1 | `start`, `end` and `now` are integers (a `bool`, a float, a string or `None` gives `False`); `0 <= start < end <= 1440`, and `start > now` |
| AC2 | the booking is at most 120 minutes long |
| AC3 | the room is not blocked |
| AC4 | no overlap with an existing booking; touching end points are allowed |
| AC5 | `True` only when AC1–AC4 hold; `False` otherwise; `existing` is never changed |

## Files

| File | What it does |
| --- | --- |
| `booking.py` | the `can_book` function |
| `test_booking.py` | the `unittest` test suite |
| `AGENTS.md` | instructions for coding agents |

## Setup

You need Python 3 (tested with Python 3.14.4). There are no third-party dependencies, so there is
nothing to install.

## Commands

Run every command from this folder (`project/`). The tests import `booking` by its file name, so they
fail with `ModuleNotFoundError` when you run them from another folder.

```bash
python3 -m unittest -v                         # run the tests
python3 -m py_compile booking.py test_booking.py   # syntax check (there is no linter yet)
python3 -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"   # prints True
```

## Example

```python
from booking import can_book

can_book(660, 720, 540, False, [(600, 660)])   # True: 11:00-12:00 touches 10:00-11:00
can_book(630, 690, 540, False, [(600, 660)])   # False: overlaps 10:00-11:00
```
