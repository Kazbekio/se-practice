// Runs the test cases T1-T10 of report.md section 5 through the real validate.js, logic.js and
// render.js, and prints what happens. It prints observed results only: the verdicts are written in
// report.md by comparing each line with the "Expected" column.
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

const CASES = [
  ['T1', 'S0', 'Aigerim', '2'],
  ['T2', 'S0', 'Daniyar', '1'],
  ['T3', 'S16', 'Madina', '4'],
  ['T4', 'S0', 'Madina', '0'],
  ['T5', 'S0', 'Madina', '5'],
  ['T6', 'S0', 'Madina', '2.5'],
  ['T7', 'S0', '   ', '2'],
  ['T8', 'S1', '  aigerim  ', '1'],
  ['T9', 'S17', 'Daniyar', '4'],
  ['T10', 'SC', 'Madina', '2'],
];

console.log(`EventSeats test cases - Node ${process.version}`);
for (const [id, stateName, name, seats] of CASES) {
  const before = STATES[stateName]();
  const outcome = requestSeats(before, name, seats);
  const after = outcome.event;
  console.log(
    `${id.padEnd(3)} ${stateName.padEnd(3)} name=${JSON.stringify(name)} seats=${JSON.stringify(seats)}` +
      ` -> ${outcome.result.status} | ${messageFor(outcome.result)}` +
      ` | seats left ${seatsLeft(before)} -> ${seatsLeft(after)} of ${after.capacity}` +
      ` | bookings ${before.bookings.length} -> ${after.bookings.length}`,
  );
}
