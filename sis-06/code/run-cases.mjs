// Runs the test cases T1-T10 of report.md section 5 through the real validate.js, logic.js and
// render.js, prints what happens, and compares it with the "Expected" column of section 5 (status,
// message, seats left after). It exits with 1 when any case or starting state differs.
//
//   cd sis-06/code && node run-cases.mjs

import { createEvent, requestSeats, seatsLeft, setBookingOpen } from './logic.js';
import { messageFor } from './render.js';

const CAPACITY = 20;

// The starting states of report.md section 5, built through the same logic.
function withBookings(list) {
  let event = createEvent(CAPACITY, true);
  for (const [name, seats] of list) {
    event = requestSeats(event, name, seats).event;
  }
  return event;
}

const sixteen = [['Guest 1', '4'], ['Guest 2', '4'], ['Guest 3', '4'], ['Guest 4', '4']];
const STATES = {
  S0: () => createEvent(CAPACITY, true),
  S1: () => withBookings([['Aigerim', '2']]),
  S16: () => withBookings(sixteen),
  S17: () => withBookings([...sixteen, ['Guest 5', '1']]),
  SC: () => setBookingOpen(createEvent(CAPACITY, true), false),
};

// The seats left that each starting state must have, as section 5 defines them.
const STATE_SEATS_LEFT = { S0: 20, S1: 18, S16: 4, S17: 3, SC: 20 };

// id, starting state, name, seats, then the expected status, message and seats left after.
const CASES = [
  ['T1', 'S0', 'Aigerim', '2', 'Booked', 'Booked 2 seats for Aigerim. Seats left: 18.', 18],
  ['T2', 'S0', 'Daniyar', '1', 'Booked', 'Booked 1 seat for Daniyar. Seats left: 19.', 19],
  ['T3', 'S16', 'Madina', '4', 'Booked', 'Booked 4 seats for Madina. Seats left: 0.', 0],
  ['T4', 'S0', 'Madina', '0', 'Rejected', 'Choose 1 to 4 seats.', 20],
  ['T5', 'S0', 'Madina', '5', 'Rejected', 'Choose 1 to 4 seats.', 20],
  ['T6', 'S0', 'Madina', '2.5', 'Rejected', 'Choose 1 to 4 seats.', 20],
  ['T7', 'S0', '   ', '2', 'Rejected', 'Enter a name of 2 to 40 characters.', 20],
  ['T8', 'S1', '  aigerim  ', '1', 'Rejected', 'This name already has a booking.', 18],
  ['T9', 'S17', 'Daniyar', '4', 'Rejected', 'Not enough seats: 3 left.', 3],
  ['T10', 'SC', 'Madina', '2', 'Rejected', 'Booking is closed.', 20],
];

console.log(`EventSeats test cases - Node ${process.version}`);
let stateDifferences = 0;
let caseDifferences = 0;
for (const [stateName, wanted] of Object.entries(STATE_SEATS_LEFT)) {
  const got = seatsLeft(STATES[stateName]());
  if (got !== wanted) {
    stateDifferences += 1;
    console.log(`state ${stateName}: seats left ${got}, expected ${wanted} - DIFFERENT`);
  }
}
for (const [id, stateName, name, seats, wantStatus, wantMessage, wantLeft] of CASES) {
  const before = STATES[stateName]();
  const outcome = requestSeats(before, name, seats);
  const after = outcome.event;
  const message = messageFor(outcome.result);
  const problems = [];
  if (outcome.result.status !== wantStatus) problems.push(`status, expected ${wantStatus}`);
  if (message !== wantMessage) problems.push(`message, expected "${wantMessage}"`);
  if (seatsLeft(after) !== wantLeft) problems.push(`seats left, expected ${wantLeft}`);
  if (wantStatus === 'Rejected' && after !== before) problems.push('a rejected request changed the state');
  if (problems.length > 0) caseDifferences += 1;
  console.log(
    `${id.padEnd(3)} ${stateName.padEnd(3)} name=${JSON.stringify(name)} seats=${JSON.stringify(seats)}` +
      ` -> ${outcome.result.status} | ${message}` +
      ` | seats left ${seatsLeft(before)} -> ${seatsLeft(after)} of ${after.capacity}` +
      ` | bookings ${before.bookings.length} -> ${after.bookings.length}` +
      ` | ${problems.length === 0 ? 'matches expected' : 'DIFFERENT: ' + problems.join('; ')}`,
  );
}
console.log(`${CASES.length - caseDifferences} of ${CASES.length} cases match the expected result`);
process.exitCode = caseDifferences + stateDifferences === 0 ? 0 : 1;
