# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.
Week 12: the form takes a start and a duration. Rule 1 (invalid_time) is `src/validation.ts`
(`validateRequest`); `src/availability.ts` (`checkAvailability`) returns isAvailable, reasonCode and
message and holds the frozen bookings B1 and B2; `src/contract.test.ts` runs T1–T8 of README §3.5.

Use one fictional room and fictional bookings; never use real names or timetables.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps; allow bookings that only touch at endpoints.
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Preserve clear UI feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm test`
- Build: `npm run build`

## You may

- Edit only files covered by the approved task; preserve AC1–AC6 and show the diff.
- Do not add packages without approval; keep production dependencies unchanged.
- Do not add a login, database or persistence.
- Never read, store or transmit secrets, passwords, API keys or personal data.

## Before you finish

- Run `npm test` and `npm run build`; both must pass before acceptance, and their real output must be attached.
- Never deploy or publish externally; do not run deployment commands.
