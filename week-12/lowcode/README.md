# Low-code build: Node-RED + Dashboard 2.0

The Week 12 low-code build of the Smart Campus checker. It is the same contract as `../app/` (README §3).

| | |
| --- | --- |
| Builder | Node-RED 4.1.18 (v4 maintenance line) with Dashboard 2.0, `@flowfuse/node-red-dashboard` 1.38.0 |
| Plan | free: open-source software (Apache-2.0), self-hosted on my computer. There is no account and no subscription. |
| Where it ran | `http://127.0.0.1:1880/` (editor and Admin API) and `http://127.0.0.1:1880/dashboard/availability` (the page), this machine only |
| Built-in AI | none used |

## Files

| File | What it is |
| --- | --- |
| `flows.json` | The builder's export: all 27 nodes of the flow and the Dashboard config nodes, taken from the Admin API `GET /flows` (the same JSON as editor menu → Export → All flows). |
| `settings.js` | The Node-RED settings used: listen on 127.0.0.1 only, no telemetry, palette installs disabled. |
| `bookings.csv` | The fixed data B1 and B2. The flow holds it as JSON in a change node. |

## How to run it again

```text
npm install node-red@4.1.18 @flowfuse/node-red-dashboard@1.38.0      # in an empty folder outside the repo
mkdir userdir && cp settings.js userdir/ && cp flows.json userdir/flows.json
node node_modules/node-red/red.js --userDir ./userdir --settings ./userdir/settings.js
# open http://127.0.0.1:1880/dashboard/availability
```

## How it was built

Claude Code (`claude-opus-5-5`) wrote the flow as Node-RED flow JSON (generator kept as
`../evidence/ai/lowcode-make_flow.py`) and deployed it with `POST /flows`. It used only standard nodes
(inject, change, switch) and Dashboard widgets (form, text, table). Every rule is one switch node with one
JSONata expression. The nodes were not placed by drag and drop. The editor screenshots
(`../evidence/lowcode-flow-editor.png`, `../evidence/lowcode-rule5-overlap.png`) show the deployed flow in the
visual editor. The expressions are listed in `../lab-report.md` §5.2.

## Limits

- The editor and the Admin API have **no login** (no `adminAuth`). Anyone who can reach port 1880 can change the
  flow, and with the `exec` node enabled they could run commands as the user who runs Node-RED. The Host header
  is not checked. Here it listens on 127.0.0.1 only. A shared or deployed copy needs `adminAuth` and HTTPS first.
- Every open dashboard shows the last result of any user. A second browser that never submitted showed the
  first browser's results (`../evidence/claims-run.json`). Dashboard 2.0 client constraints may fix this; not tried.
- The Dashboard text widget renders its value as HTML (`innerHTML`). The messages are fixed sentences plus the
  start and current time the student typed, and those reach a message only after the anchored `HH:MM` check of
  rule 1. Hostile text in those fields gave `invalid_time` (`../evidence/claims-run.json`).
- The form's start values (09:00, 11:30, 60) do not appear when a new browser opens the page. The tester types the
  four fields for each case.
