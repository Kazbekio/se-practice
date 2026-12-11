# Smart Campus Room Availability Checker

A small React + TypeScript page (built with Vite) that tells a student whether the fictional
room **Room A-101** is free for a requested start time and duration. The bookings B1 (10:00-11:00)
and B2 (14:00-15:00) are fixed, fictional data. Tests use Vitest.

## Requirements

- Node.js 20 or newer, with npm (tested with Node 22.16.0 and npm 10.9.2).

## Setup

From this folder (`week-13/app/`):

```text
npm install
```

That installs the packages listed in `package.json` (React, Vite, Vitest, TypeScript, jsdom) into
`node_modules/`. There is no database, no login, no API key and no `.env` file to create.

## Run the tests

```text
npm test
```

`npm test` runs `vitest run` once over every `src/*.test.ts` file and prints the number of passed
tests. All tests must pass.

## Run the page

```text
npm run dev
```

Open the address Vite prints (normally http://localhost:5173/), fill in **Start**, **Duration
(minutes)** and **Current time**, and press **Check availability**. The page shows `isAvailable`,
`reasonCode` and `message`.

## Build

```text
npm run build
```

Type-checks with `tsc` and writes the production bundle to `dist/` (ignored by git).

## Where things are

| File | What it does |
| --- | --- |
| `src/booking.ts` | the booking rules and their order (`availabilityReason`, `canBook`) |
| `src/validation.ts` | turns the form strings into minutes, or returns `invalid_time` |
| `src/availability.ts` | the fixed bookings B1 and B2, the reason code and the message for the student |
| `src/App.tsx` | the page |
| `src/*.test.ts` | the tests |
