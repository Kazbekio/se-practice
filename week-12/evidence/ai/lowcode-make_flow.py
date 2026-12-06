"""Builds the Node-RED flow for the Week 12 low-code build and prints it as JSON.
Standard nodes only (inject, change, switch) plus Dashboard 2.0 widgets (ui-form, ui-text, ui-table).
The rules are six switch nodes in README 3.3 order; each JSONata expression is one rule."""
import json

TAB = "w12tab"
M = '$m := function($t){ $number($substring($t, 0, 2)) * 60 + $number($substring($t, 3, 2)) };'
CLOCK = '/^([01][0-9]|2[0-3]):[0-5][0-9]$/'

nodes = [
    {"id": TAB, "type": "tab", "label": "Room A-101 availability", "disabled": False,
     "info": "Week 12 low-code build. Rules in README 3.3 order, one switch node per rule. "
             "B1 and B2 live in flow context and are only read by a check."},
    {"id": "w12base", "type": "ui-base", "name": "Smart Campus (low-code)", "path": "/dashboard",
     "includeClientData": False, "acceptsClientConfig": [], "showPathInSidebar": False,
     "navigationStyle": "default", "titleBarStyle": "default"},
    {"id": "w12theme", "type": "ui-theme", "name": "Default Theme",
     "colors": {"surface": "#16233a", "primary": "#16233a", "bgPage": "#f5f7fa", "groupBg": "#ffffff",
                "groupOutline": "#dbe2ec"},
     "sizes": {"density": "default", "pagePadding": "12px", "groupGap": "12px", "groupBorderRadius": "8px",
               "widgetGap": "12px"}},
    {"id": "w12page", "type": "ui-page", "name": "Room A-101 availability", "ui": "w12base",
     "path": "/availability", "icon": "home", "layout": "grid", "theme": "w12theme",
     "breakpoints": [{"name": "Default", "px": "0", "cols": "3"}, {"name": "Tablet", "px": "576", "cols": "6"},
                     {"name": "Small Desktop", "px": "768", "cols": "9"}, {"name": "Desktop", "px": "1024", "cols": "12"}],
     "order": 1, "className": "", "visible": "true", "disabled": "false"},
    {"id": "w12gform", "type": "ui-group", "name": "Request (Room A-101, fictional)", "page": "w12page",
     "width": "6", "height": "1", "order": 1, "showTitle": True, "className": "", "visible": "true",
     "disabled": "false", "groupType": "default"},
    {"id": "w12gout", "type": "ui-group", "name": "Decision", "page": "w12page", "width": "6", "height": "1",
     "order": 2, "showTitle": True, "className": "", "visible": "true", "disabled": "false", "groupType": "default"},
    {"id": "w12gbook", "type": "ui-group", "name": "Existing bookings", "page": "w12page", "width": "6",
     "height": "1", "order": 3, "showTitle": True, "className": "", "visible": "true", "disabled": "false",
     "groupType": "default"},
]


def change(nid, name, rules, x, y, wires):
    return {"id": nid, "type": "change", "z": TAB, "name": name, "rules": rules, "action": "", "property": "",
            "from": "", "to": "", "reg": False, "x": x, "y": y, "wires": wires}


def setj(prop, expr, pt="msg"):
    return {"t": "set", "p": prop, "pt": pt, "to": expr, "tot": "jsonata"}


def result(nid, name, code, available, message_expr, x, y):
    return change(nid, name, [
        {"t": "set", "p": "isAvailable", "pt": "msg", "to": "true" if available else "false", "tot": "bool"},
        {"t": "set", "p": "reasonCode", "pt": "msg", "to": code, "tot": "str"},
        setj("message", message_expr),
    ], x, y, [["w12txt1", "w12txt2", "w12txt3", "w12showb"]])


def rule(nid, name, expr, x, y, hit, miss):
    return {"id": nid, "type": "switch", "z": TAB, "name": name, "property": expr, "propertyType": "jsonata",
            "rules": [{"t": "true"}, {"t": "else"}], "checkall": "false", "repair": False, "outputs": 2,
            "x": x, "y": y, "wires": [[hit], [miss]]}


nodes += [
    # Fixed data, written once at deploy. A check never writes it.
    {"id": "w12inject", "type": "inject", "z": TAB, "name": "on deploy", "props": [], "repeat": "", "crontab": "",
     "once": True, "onceDelay": "0.1", "topic": "", "x": 150, "y": 60, "wires": [["w12setb"]]},
    change("w12setb", "bookings B1, B2 (fixed data)", [
        {"t": "set", "p": "bookings", "pt": "flow",
         "to": '[{"id":"B1","start":"10:00","end":"11:00"},{"id":"B2","start":"14:00","end":"15:00"}]', "tot": "json"},
    ], 380, 60, [["w12showb"]]),
    change("w12showb", "read bookings for the table", [
        {"t": "set", "p": "payload", "pt": "msg", "to": "bookings", "tot": "flow"},
    ], 1180, 60, [["w12table"]]),
    {"id": "w12table", "type": "ui-table", "z": TAB, "group": "w12gbook", "name": "Existing bookings",
     "label": "Existing bookings", "order": 1, "width": 0, "height": 0, "maxrows": 0, "passthru": False,
     "autocols": True, "showSearch": False, "deselect": True, "selectionType": "none", "columns": [],
     "mobileBreakpoint": "sm", "mobileBreakpointType": "defaults", "action": "replace", "x": 1420, "y": 60,
     "wires": [[]]},

    # The four inputs.
    {"id": "w12form", "type": "ui-form", "z": TAB, "name": "request form", "group": "w12gform", "label": "",
     "order": 1, "width": 0, "height": 0,
     "options": [
         {"label": "Current time", "key": "now", "type": "time", "required": False, "rows": None},
         {"label": "Start", "key": "start", "type": "time", "required": False, "rows": None},
         {"label": "Duration (minutes)", "key": "durationMinutes", "type": "text", "required": False, "rows": None},
         {"label": "Room blocked", "key": "roomBlocked", "type": "switch", "required": False, "rows": None},
     ],
     "formValue": {},
     "payload": "", "submit": "Check availability", "cancel": "", "resetOnSubmit": False, "topic": "topic",
     "topicType": "msg", "splitLayout": "", "className": "", "passthru": False, "dropdownOptions": [],
     "x": 150, "y": 200, "wires": [["w12parse"]]},

    # Turn the form strings into minutes; -1 marks a value that is not valid.
    change("w12parse", "parse request (minutes)", [
        setj("startMin", '( %s $type(payload.start) = "string" and $contains(payload.start, %s) ? $m(payload.start) : -1 )' % (M, CLOCK)),
        setj("nowMin", '( %s $type(payload.now) = "string" and $contains(payload.now, %s) ? $m(payload.now) : -1 )' % (M, CLOCK)),
        setj("duration", '( $d := $trim($string(payload.durationMinutes)); $contains($d, /^[0-9]+$/) ? $number($d) : -1 )'),
        setj("endMin", 'startMin + duration'),
    ], 380, 200, [["w12r1"]]),

    rule("w12r1", "1 invalid_time?", 'startMin < 0 or nowMin < 0 or duration <= 0 or endMin > 1440', 160, 300, "w12x1", "w12r2"),
    rule("w12r2", "2 past_time?", 'startMin <= nowMin', 360, 360, "w12x2", "w12r3"),
    rule("w12r3", "3 too_long?", 'duration > 120', 560, 420, "w12x3", "w12r4"),
    rule("w12r4", "4 room_blocked?", 'payload.roomBlocked = true', 760, 480, "w12x4", "w12r5"),
    rule("w12r5", "5 overlap?", '( %s $count($flowContext("bookings")[$$.startMin < $m(end) and $$.endMin > $m(start)]) > 0 )' % M,
         960, 540, "w12x5", "w12x6"),

    result("w12x1", "invalid_time", "invalid_time", False,
           'startMin < 0 or nowMin < 0 ? "Enter the start and the current time as HH:MM." : '
           '(duration <= 0 ? "Enter the duration as a whole number of minutes, from 1 to 120." : '
           '"The booking must end by 24:00. Choose an earlier start or a shorter duration.")', 400, 300),
    result("w12x2", "past_time", "past_time", False,
           '"Choose a start time later than the current time (" & payload.now & ")."', 600, 360),
    result("w12x3", "too_long", "too_long", False, '"A booking can last at most 120 minutes."', 800, 420),
    result("w12x4", "room_blocked", "room_blocked", False, '"Room A-101 is blocked."', 1000, 480),
    result("w12x5", "overlap", "overlap", False,
           '( %s $b := $flowContext("bookings")[$$.startMin < $m(end) and $$.endMin > $m(start)][0]; '
           '"Overlaps the booking " & $b.id & " " & $b.start & "-" & $b.end & "." )' % M, 1200, 540),
    result("w12x6", "6 available", "available", True,
           '"Room A-101 is available " & payload.start & "-" & $formatInteger($floor(endMin / 60), "00") & ":" & '
           '$formatInteger(endMin % 60, "00") & "."', 1200, 600),

    # The three outputs.
    {"id": "w12txt1", "type": "ui-text", "z": TAB, "group": "w12gout", "order": 1, "width": 0, "height": 0,
     "name": "isAvailable", "label": "isAvailable", "format": "{{msg.isAvailable}}", "layout": "row-left",
     "style": False, "font": "", "fontSize": 16, "color": "#16233a", "wrapText": True, "className": "",
     "value": "isAvailable", "valueType": "msg", "x": 1440, "y": 300, "wires": []},
    {"id": "w12txt2", "type": "ui-text", "z": TAB, "group": "w12gout", "order": 2, "width": 0, "height": 0,
     "name": "reasonCode", "label": "reasonCode", "format": "{{msg.reasonCode}}", "layout": "row-left",
     "style": False, "font": "", "fontSize": 16, "color": "#16233a", "wrapText": True, "className": "",
     "value": "reasonCode", "valueType": "msg", "x": 1440, "y": 360, "wires": []},
    {"id": "w12txt3", "type": "ui-text", "z": TAB, "group": "w12gout", "order": 3, "width": 0, "height": 0,
     "name": "message", "label": "message", "format": "{{msg.message}}", "layout": "row-left",
     "style": False, "font": "", "fontSize": 16, "color": "#16233a", "wrapText": True, "className": "",
     "value": "message", "valueType": "msg", "x": 1440, "y": 420, "wires": []},
]

print(json.dumps(nodes, indent=2))
