"""DAST for the code-based EventSeats page: hostile input in a real browser, on my own machine only.

usage: python dast-browser.py <code_dir> <evidence_dir> <browser_executable>
Serves code/ on 127.0.0.1:8767 for the run only. Every request starts from a fresh page (20 seats).
For each input it records the status, the message, the counter, the last list item's text, whether
a JavaScript dialog opened, and whether any element (script, img, ...) appeared inside the result
area or the list. It also records every host the page contacted.
"""
import json
import subprocess
import sys
import time
import urllib.parse
import urllib.request

from playwright.sync_api import sync_playwright

code_dir, evidence_dir, browser_exe = sys.argv[1], sys.argv[2], sys.argv[3]
URL = "http://127.0.0.1:8767/"
INPUTS = [
    ("<script>alert(1)</script>", "1"),
    ("<img src=x onerror=alert(1)>", "1"),
    ("A" * 10000, "1"),
    ("Dana", "-1"),
    ("Dana", "2.5"),
    ("Dana", ""),
    ("Dana", "4abc"),
    ("Dana", "99999999999999999999"),
    ("=1+1", "1"),
    ("Dana", " 2 "),
]

server = subprocess.Popen([sys.executable, "-m", "http.server", "8767", "--bind", "127.0.0.1"],
                          cwd=code_dir, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
try:
    for _ in range(50):
        try:
            urllib.request.urlopen(URL, timeout=1)
            break
        except OSError:
            time.sleep(0.1)
    rows, dialogs, hosts = [], [], set()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=browser_exe, headless=True)
        page = browser.new_page(viewport={"width": 900, "height": 1000})
        page.on("dialog", lambda d: (dialogs.append(d.message), d.dismiss()))
        page.on("request", lambda r: hosts.add(urllib.parse.urlsplit(r.url).netloc))
        for name, seats in INPUTS:
            page.goto(URL)
            page.fill("#name", name)
            page.fill("#seats", seats)
            page.click("button[type=submit]")
            page.wait_for_timeout(200)
            last = page.locator("#bookings li").last
            row = {
                "name": name if len(name) <= 40 else "A x %d" % len(name),
                "seats": seats,
                "status": page.text_content("#status"),
                "message": page.text_content("#message") if len(name) <= 40 else page.text_content("#message")[:80],
                "counter": page.text_content("#counter"),
                "last_list_item": last.text_content() if page.locator("#bookings li").count() else None,
                "elements_inside_result_and_list": page.evaluate(
                    "document.querySelectorAll('.result *:not(p):not(strong), #bookings li *').length"),
                "dialogs_so_far": len(dialogs),
            }
            rows.append(row)
            print("name=%s seats=%s -> %s | %s | %s | last item: %s | elements: %d | dialogs: %d" % (
                json.dumps(row["name"]), json.dumps(seats), row["status"], row["message"], row["counter"],
                json.dumps(row["last_list_item"]), row["elements_inside_result_and_list"], len(dialogs)))
            if name.startswith("<script>"):
                page.screenshot(path=evidence_dir + "/code-dast-script-name.png", full_page=True)
        browser.close()
    print("hosts contacted:", sorted(hosts))
    print("JavaScript dialogs opened:", len(dialogs))
    with open(evidence_dir + "/code-dast-run.json", "w", encoding="utf-8") as f:
        json.dump({"rows": rows, "hosts": sorted(hosts), "dialogs": dialogs}, f, ensure_ascii=False, indent=2)
finally:
    server.terminate()
    server.wait()
