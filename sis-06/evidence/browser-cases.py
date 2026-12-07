"""Run T1-T10 in a real browser against the EventSeats page and save screenshots.

usage: python browser_cases.py <code_dir> <evidence_dir> <browser_executable>
The page is served by python3 -m http.server on 127.0.0.1:8765 for the run only.
"""
import json
import subprocess
import sys
import time
import urllib.request

from playwright.sync_api import sync_playwright

code_dir, evidence_dir, browser_exe = sys.argv[1], sys.argv[2], sys.argv[3]
URL = "http://127.0.0.1:8765/"

SIXTEEN = [("Guest 1", "4"), ("Guest 2", "4"), ("Guest 3", "4"), ("Guest 4", "4")]
STATES = {
    "S0": [],
    "S1": [("Aigerim", "2")],
    "S16": SIXTEEN,
    "S17": SIXTEEN + [("Guest 5", "1")],
    "SC": "closed",
}
CASES = [
    ("T1", "S0", "Aigerim", "2"),
    ("T2", "S0", "Daniyar", "1"),
    ("T3", "S16", "Madina", "4"),
    ("T4", "S0", "Madina", "0"),
    ("T5", "S0", "Madina", "5"),
    ("T6", "S0", "Madina", "2.5"),
    ("T7", "S0", "   ", "2"),
    ("T8", "S1", "  aigerim  ", "1"),
    ("T9", "S17", "Daniyar", "4"),
    ("T10", "SC", "Madina", "2"),
]


def book(page, name, seats):
    page.fill("#name", name)
    page.fill("#seats", seats)
    page.click("button[type=submit]")


def read(page):
    return {
        "status": page.text_content("#status"),
        "message": page.text_content("#message"),
        "counter": page.text_content("#counter"),
        "bookings": page.locator("#bookings li").count(),
    }


server = subprocess.Popen([sys.executable, "-m", "http.server", "8765", "--bind", "127.0.0.1"],
                          cwd=code_dir, stdout=subprocess.DEVNULL, stderr=open("server.log", "w"))  # the run that found /favicon.ico 404 wrote this log
try:
    for _ in range(50):
        try:
            urllib.request.urlopen(URL, timeout=1)
            break
        except OSError:
            time.sleep(0.1)
    results = []
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=browser_exe, headless=True)
        page = browser.new_page(viewport={"width": 900, "height": 1000})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append("HTTP %d %s" % (r.status, r.url)) if r.status >= 400 else None)
        page.on("console", lambda m: errors.append("console %s: %s" % (m.type, m.text)) if m.type in ("error", "warning") else None)
        for cid, state, name, seats in CASES:
            page.goto(URL)  # a reload starts from 20 free seats
            if STATES[state] == "closed":
                page.uncheck("#booking-open")
            else:
                for n, s in STATES[state]:
                    book(page, n, s)
            before = read(page)
            book(page, name, seats)
            after = read(page)
            results.append({"id": cid, "state": state, "name": name, "seats": seats,
                             "counter_before": before["counter"], "bookings_before": before["bookings"], **after})
            print("%-3s %-3s name=%s seats=%s -> %s | %s | %s -> %s | bookings %d -> %d" % (
                cid, state, json.dumps(name), json.dumps(seats), after["status"], after["message"],
                before["counter"], after["counter"], before["bookings"], after["bookings"]))

        # Screenshot 1: three bookings, then a second booking for Aigerim is rejected (T8's rule).
        page.goto(URL)
        book(page, "Aigerim", "2")
        book(page, "Daniyar", "1")
        book(page, "Madina", "4")
        book(page, "  aigerim  ", "1")
        page.screenshot(path=evidence_dir + "/code-demo-rejected-duplicate.png", full_page=True)
        # Screenshot 2: the normal path, T1.
        page.goto(URL)
        book(page, "Aigerim", "2")
        page.screenshot(path=evidence_dir + "/code-demo-booked.png", full_page=True)

        info = {"browser": browser.version, "user_agent": page.evaluate("navigator.userAgent"),
                "page_errors_and_console_warnings": errors, "cases": results}
        browser.close()
    with open(evidence_dir + "/code-browser-run.json", "w", encoding="utf-8") as f:
        json.dump(info, f, ensure_ascii=False, indent=2)
    print("browser:", info["browser"], "| page errors / console warnings:", errors or "none")
finally:
    server.terminate()
    server.wait()
