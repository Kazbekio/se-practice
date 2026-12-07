"""Writes lowcode/eventseats-import.xlsx: the EventSeats workbook to upload to Google Sheets.

    python3 evidence/lowcode-make-xlsx.py      # from inside sis-06/

Standard library only (no openpyxl on this machine). Claude Code wrote this generator; the rules are
the Google Sheets formulas below, one row of formulas per request row. Google Sheets calculates them
after the upload: this file holds no calculated values, only inputs and formulas.

Every tab has the same layout:
    B1 capacity, B2 booking open (yes/no), B3 seats left, B4 the counter text
    row 5 headers; rows 6-45 one booking request each
    A name, B seats (both Plain text), C status, D message
    E clean name, F booked seats, G seats left before the row, H the rule that decided, I seats valid
"""
import os
import zipfile
from xml.sax.saxutils import escape

FIRST, LAST = 6, 45
CAPACITY = 20
OUT = os.path.join("lowcode", "eventseats-import.xlsx")

SIXTEEN = [("Guest 1", "4"), ("Guest 2", "4"), ("Guest 3", "4"), ("Guest 4", "4")]
STATES = {"S0": ("yes", []), "S1": ("yes", [("Aigerim", "2")]), "S16": ("yes", SIXTEEN),
          "S17": ("yes", SIXTEEN + [("Guest 5", "1")]), "SC": ("no", [])}
CASES = [("T1", "S0", "Aigerim", "2"), ("T2", "S0", "Daniyar", "1"), ("T3", "S16", "Madina", "4"),
         ("T4", "S0", "Madina", "0"), ("T5", "S0", "Madina", "5"), ("T6", "S0", "Madina", "2.5"),
         ("T7", "S0", "   ", "2"), ("T8", "S1", "  aigerim  ", "1"), ("T9", "S17", "Daniyar", "4"),
         ("T10", "SC", "Madina", "2")]
# The Requests tab, the app itself: the same requests as evidence/code-demo-rejected-duplicate.png.
SAMPLE = [("Aigerim", "2"), ("Daniyar", "1"), ("Madina", "4"), ("  aigerim  ", "1")]
# The DAST tab (report section 7.3): hostile input, from state S0, one row after another.
HOSTILE = [("<script>alert(1)</script>", "1"), ("A" * 10000, "1"), ("Dana", "-1"), ("Dana", "4abc"),
           ("Dana", ""), ("=1+1", "1"), ("Dana", " 2 ")]


def row_formulas(r):
    """The formulas of request row r (columns C-I)."""
    prev = r - 1
    seats = "VALUE(TRIM(B%d))" % r
    left_before = "$B$1" if r == FIRST else "$B$1-SUM(F$%d:F%d)" % (FIRST, prev)
    duplicate = "FALSE" if r == FIRST else \
        "SUMPRODUCT((F$%d:F%d>0)*(LOWER(E$%d:E%d)=LOWER(E%d)))>0" % (FIRST, prev, FIRST, prev, r)
    return {
        "E": "TRIM(A%d&\"\")" % r,
        "I": "IF(REGEXMATCH(TRIM(B%d)&\"\",\"^[0-9]+$\"),AND(%s>=1,%s<=4),FALSE)" % (r, seats, seats),
        "G": left_before,
        "H": ("IF(AND(A{r}=\"\",B{r}=\"\"),\"\",IF($B$2<>\"yes\",\"R1\",IF(OR(LEN(E{r})<2,LEN(E{r})>40),\"R2\","
              "IF(NOT(I{r}),\"R3\",IF({dup},\"R4\",IF({seats}>G{r},\"R5\",\"OK\"))))))").format(r=r, dup=duplicate, seats=seats),
        "F": "IF(H%d=\"OK\",%s,0)" % (r, seats),
        "C": "IF(H{r}=\"\",\"\",IF(H{r}=\"OK\",\"Booked\",\"Rejected\"))".format(r=r),
        "D": ("IF(H{r}=\"\",\"\",IF(H{r}=\"R1\",\"Booking is closed.\",IF(H{r}=\"R2\",\"Enter a name of 2 to 40 characters.\","
              "IF(H{r}=\"R3\",\"Choose 1 to 4 seats.\",IF(H{r}=\"R4\",\"This name already has a booking.\","
              "IF(H{r}=\"R5\",\"Not enough seats: \"&G{r}&\" left.\","
              "\"Booked \"&F{r}&IF(F{r}=1,\" seat\",\" seats\")&\" for \"&E{r}&\". Seats left: \"&(G{r}-F{r})&\".\"))))))").format(r=r),
    }


class Book:
    def __init__(self):
        self.strings, self.index = [], {}

    def s(self, text):
        if text not in self.index:
            self.index[text] = len(self.strings)
            self.strings.append(text)
        return self.index[text]


def cell(book, ref, value=None, formula=None, style=0):
    st = ' s="%d"' % style if style else ""
    if formula is not None:
        return '<c r="%s"%s><f>%s</f></c>' % (ref, st, escape(formula))
    if isinstance(value, (int, float)):
        return '<c r="%s"%s><v>%s</v></c>' % (ref, st, value)
    return '<c r="%s"%s t="s"><v>%d</v></c>' % (ref, st, book.s(value))


def request_sheet(book, open_value, requests, note):
    rows = {
        1: [cell(book, "A1", "Capacity", style=2), cell(book, "B1", CAPACITY), cell(book, "D1", note)],
        2: [cell(book, "A2", "Booking open", style=2), cell(book, "B2", open_value),
            cell(book, "D2", "Organizer settings: B1 capacity, B2 yes or no. Columns E-I are helper formulas.")],
        3: [cell(book, "A3", "Seats left", style=2), cell(book, "B3", formula="B1-SUM(F%d:F%d)" % (FIRST, LAST))],
        4: [cell(book, "A4", "Counter", style=2), cell(book, "B4", formula="\"Seats left: \"&B3&\" of \"&B1")],
        5: [cell(book, c + "5", h, style=2) for c, h in zip("ABCDEFGHI", (
            "Name", "Seats", "Status", "Message", "Clean name", "Booked seats", "Seats left before", "Rule", "Seats valid"))],
    }
    for r in range(FIRST, LAST + 1):
        cells = []
        if r - FIRST < len(requests):
            name, seats = requests[r - FIRST]
            cells += [cell(book, "A%d" % r, name, style=1), cell(book, "B%d" % r, seats, style=1)]
        else:
            cells += ['<c r="A%d" s="1"/>' % r, '<c r="B%d" s="1"/>' % r]
        f = row_formulas(r)
        cells += [cell(book, "%s%d" % (c, r), formula=f[c]) for c in "CDEFGHI"]
        rows[r] = cells
    return sheet_xml(rows, widths=(16, 10, 11, 46, 16, 12, 16, 7, 11), validation="B2")


def results_sheet(book, tabs):
    head = ("Case", "Starting state", "Name as typed", "Seats as typed", "Status", "Message",
            "Seats left before", "Seats left after", "Bookings before", "Bookings after")
    rows = {1: [cell(book, c + "1", h, style=2) for c, h in zip("ABCDEFGHIJ", head)]}
    for i, (cid, state, _, _) in enumerate(CASES):
        r, tab, row = i + 2, "'%s'" % tabs[cid], FIRST + len(STATES[state][1])
        before = "0" if row == FIRST else "COUNTIF(%s!F%d:F%d,\">0\")" % (tab, FIRST, row - 1)
        rows[r] = [cell(book, "A%d" % r, cid), cell(book, "B%d" % r, state),
                   cell(book, "C%d" % r, formula="%s!A%d" % (tab, row)), cell(book, "D%d" % r, formula="%s!B%d" % (tab, row)),
                   cell(book, "E%d" % r, formula="%s!C%d" % (tab, row)), cell(book, "F%d" % r, formula="%s!D%d" % (tab, row)),
                   cell(book, "G%d" % r, formula="%s!G%d" % (tab, row)), cell(book, "H%d" % r, formula="%s!B3" % tab),
                   cell(book, "I%d" % r, formula=before),
                   cell(book, "J%d" % r, formula="COUNTIF(%s!F%d:F%d,\">0\")" % (tab, FIRST, LAST))]
    return sheet_xml(rows, widths=(7, 13, 15, 13, 10, 40, 15, 15, 14, 13))


def sheet_xml(rows, widths, validation=None):
    cols = "".join('<col min="%d" max="%d" width="%d" customWidth="1"/>' % (i, i, w) for i, w in enumerate(widths, 1))
    data = "".join('<row r="%d">%s</row>' % (r, "".join(cells)) for r, cells in sorted(rows.items()))
    dv = ('<dataValidations count="1"><dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="%s">'
          '<formula1>"yes,no"</formula1></dataValidation></dataValidations>' % validation) if validation else ""
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            '<cols>%s</cols><sheetData>%s</sheetData>%s</worksheet>' % (cols, data, dv))


def main():
    book = Book()
    tabs = {cid: "Case " + cid for cid, *_ in CASES}
    sheets = [("Requests", request_sheet(book, "yes", SAMPLE,
                                         "Type a name in A and seats in B in the next empty row; C and D show the result."))]
    for cid, state, name, seats in CASES:
        open_value, before = STATES[state]
        sheets.append((tabs[cid], request_sheet(book, open_value, before + [(name, seats)],
                                                "%s from state %s: the last filled row is the case." % (cid, state))))
    sheets.append(("Results", results_sheet(book, tabs)))
    sheets.append(("DAST", request_sheet(book, "yes", HOSTILE,
                                         "Hostile input for report section 7.3, from state S0; row 7 is a 10,000-character name.")))

    ns = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"'
    rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
    workbook = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook %s xmlns:r="%s"><sheets>%s</sheets>'
                '<calcPr fullCalcOnLoad="1"/></workbook>' % (ns, rel, "".join(
                    '<sheet name="%s" sheetId="%d" r:id="rId%d"/>' % (escape(n), i, i) for i, (n, _) in enumerate(sheets, 1))))
    wb_rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
               '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">%s'
               '<Relationship Id="rIdS" Type="%s/styles" Target="styles.xml"/>'
               '<Relationship Id="rIdT" Type="%s/sharedStrings" Target="sharedStrings.xml"/></Relationships>' % ("".join(
                   '<Relationship Id="rId%d" Type="%s/worksheet" Target="worksheets/sheet%d.xml"/>' % (i, rel, i)
                   for i in range(1, len(sheets) + 1)), rel, rel))
    styles = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet %s>'
              '<fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><name val="Arial"/></font></fonts>'
              '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>'
              '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs>'
              '<cellXfs count="3"><xf numFmtId="0" fontId="0"/>'
              '<xf numFmtId="49" fontId="0" applyNumberFormat="1"/>'
              '<xf numFmtId="0" fontId="1" applyFont="1"/></cellXfs></styleSheet>' % ns)
    shared = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><sst %s count="%d" uniqueCount="%d">%s</sst>'
              % (ns, len(book.strings), len(book.strings),
                 "".join('<si><t xml:space="preserve">%s</t></si>' % escape(s) for s in book.strings)))
    types = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
             '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
             '<Default Extension="xml" ContentType="application/xml"/>'
             '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'
             '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>'
             '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>'
             '%s</Types>' % "".join(
                 '<Override PartName="/xl/worksheets/sheet%d.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' % i
                 for i in range(1, len(sheets) + 1)))
    root_rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                 '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                 '<Relationship Id="rId1" Type="%s/officeDocument" Target="xl/workbook.xml"/></Relationships>' % rel)

    with zipfile.ZipFile(OUT, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", types)
        z.writestr("_rels/.rels", root_rels)
        z.writestr("xl/workbook.xml", workbook)
        z.writestr("xl/_rels/workbook.xml.rels", wb_rels)
        z.writestr("xl/styles.xml", styles)
        z.writestr("xl/sharedStrings.xml", shared)
        for i, (_, xml) in enumerate(sheets, 1):
            z.writestr("xl/worksheets/sheet%d.xml" % i, xml)
    print("wrote %s: %d tabs (%s)" % (OUT, len(sheets), ", ".join(n for n, _ in sheets)))
    print("row 7 formulas:")
    for c, f in sorted(row_formulas(7).items()):
        print("  %s7 = %s" % (c, f))


if __name__ == "__main__":
    main()
