"""Reads lowcode/eventseats-google-export.xlsx (downloaded from Google Sheets) with the standard library.

Prints, for every sheet, the inputs (columns A-B), the cached results Google Sheets computed (C, D, rule H)
and whether each result cell holds a formula. Run from sis-06/: python3 -I evidence/lowcode-read-export.py
Claude Code wrote this reader; it only reads the file.
"""
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

PATH = sys.argv[1] if len(sys.argv) > 1 else "lowcode/eventseats-google-export.xlsx"
NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def load(zf):
    shared = []
    if "xl/sharedStrings.xml" in zf.namelist():
        root = ET.fromstring(zf.read("xl/sharedStrings.xml"))
        for si in root.findall("m:si", NS):
            shared.append("".join(t.text or "" for t in si.iter("{%s}t" % NS["m"])))
    rels = ET.fromstring(zf.read("xl/_rels/workbook.xml.rels"))
    target = {r.get("Id"): r.get("Target") for r in rels}
    book = ET.fromstring(zf.read("xl/workbook.xml"))
    sheets = []
    for s in book.find("m:sheets", NS):
        path = "xl/" + target[s.get(REL)].lstrip("/").replace("xl/", "")
        cells = {}
        for c in ET.fromstring(zf.read(path)).iter("{%s}c" % NS["m"]):
            f = c.find("m:f", NS)
            v = c.find("m:v", NS)
            isv = c.find("m:is", NS)
            value = None
            if v is not None:
                value = shared[int(v.text)] if c.get("t") == "s" else v.text
            elif isv is not None:
                value = "".join(t.text or "" for t in isv.iter("{%s}t" % NS["m"]))
            # A shared formula is written once; the other cells carry an empty <f t="shared" si="N"/>.
            formula = None
            if f is not None:
                formula = f.text or "(shared formula %s)" % f.get("si")
            cells[c.get("r")] = (value, formula)
        sheets.append((s.get("name"), cells))
    return sheets


def short(text):
    if text is None:
        return ""
    return text if len(text) <= 40 else "%s...(%d characters)" % (text[:12], len(text))


def main():
    with zipfile.ZipFile(PATH) as zf:
        sheets = load(zf)
    for name, cells in sheets:
        print("==", name)
        if name == "Results":
            for r in range(1, 12):
                row = [short(cells.get("%s%d" % (col, r), (None, None))[0]) for col in "ABCDEFGHIJ"]
                print(" | ".join(row))
            formulas = sum(1 for r in range(2, 12) for col in "CDEFGHIJ"
                           if cells.get("%s%d" % (col, r), (None, None))[1])
            print("formula cells in Results C2:J11:", formulas, "of 80")
            continue
        print("B1 capacity=%s  B2 open=%s  B3 seats left=%s  B4=%s" % tuple(
            cells.get(a, (None, None))[0] for a in ("B1", "B2", "B3", "B4")))
        for r in range(6, 46):
            a, b = (cells.get("A%d" % r, (None, None)), cells.get("B%d" % r, (None, None)))
            if a[0] is None and b[0] is None and a[1] is None:
                continue
            c = cells.get("C%d" % r, (None, None))
            d = cells.get("D%d" % r, (None, None))
            h = cells.get("H%d" % r, (None, None))
            print("row %d: A=%r%s B=%r -> %s | %s | rule %s" % (
                r, short(a[0]), " (A is a formula: =%s)" % a[1] if a[1] else "", b[0], c[0], d[0], h[0]))
        missing = [col + str(r) for r in range(6, 46) for col in "CDEFGHI"
                   if not cells.get(col + str(r), (None, None))[1]]
        print("result/helper cells C6:I45 without a formula:", len(missing), missing[:5])


if __name__ == "__main__":
    main()
