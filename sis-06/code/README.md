# EventSeats — code-based version

One feature, from `report.md` §2.3: reserve 1–4 seats under one name for a fictional event with 20 seats.
One booking per name; a clear message and no change when a rule fails.

Plain HTML and JavaScript (ES modules). No framework, no third-party dependencies, nothing to install.
You need Python 3 to serve the folder, a current browser, and Node.js 18 or newer for the test cases.
The page must be served over HTTP: browsers do not load ES modules from a `file://` address.

## Run it

```text
# 1. serve the page (from the root of the repository)
cd sis-06/code
python3 -m http.server 8000 --bind 127.0.0.1

# 2. open http://127.0.0.1:8000/ in a browser; Ctrl+C in the terminal stops the server

# 3. in a second terminal: run the test cases T1-T10 of report.md section 5
cd sis-06/code
node run-cases.mjs
```

`run-cases.mjs` prints the observed result of every case (status, message, seats left before and after) and
compares it with the expected result of `report.md` §5. It ends with `N of 10 cases match the expected result`
and exits with 1 when any case differs. The verdicts for the report are still written in `report.md` §5.

## Files

| File | Part | What it does |
| --- | --- | --- |
| `validate.js` | input validation | cleans the name (space rules) and checks the name length and the seats value; knows nothing about the event |
| `logic.js` | core logic | the event state and rules R1–R5 in the contract's order; returns a new state only when a request is booked |
| `render.js` | user-facing output | every text the user reads, and the page updates, always through `textContent` |
| `main.js` | wiring | connects the form and the organizer checkbox to the three parts above |
| `index.html`, `style.css` | page | the form, the result area, the counter and the bookings list |
| `run-cases.mjs` | test cases | runs T1–T10 through `validate.js`, `logic.js` and `render.js` in Node |

The bookings live in the page's memory only: a reload starts again with 20 free seats (out of scope, report §2.1).
