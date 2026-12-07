// Core logic (report.md §2.3, Rules R1-R5): the event state and the booking decision.
// Pure functions only: no page, no text for the user. A request returns the next state and a
// result; a rejected request returns the SAME state object, so nothing changes.

import { validateName, validateSeats } from './validate.js';

// The organizer settings must have the right type: a text such as 'no' would count as open
// (R1 switched off), and a missing capacity would make the seats left NaN (R5 switched off).
function checkOpen(open) {
  if (typeof open !== 'boolean') {
    throw new TypeError(`booking open must be true or false, got ${typeof open} ${String(open)}`);
  }
}

export function createEvent(capacity, open) {
  if (!Number.isInteger(capacity) || capacity < 0) {
    throw new TypeError(`capacity must be a whole number of 0 or more, got ${String(capacity)}`);
  }
  checkOpen(open);
  return { capacity, open, bookings: [] };
}

export function seatsLeft(event) {
  const taken = event.bookings.reduce((sum, booking) => sum + booking.seats, 0);
  return event.capacity - taken;
}

export function setBookingOpen(event, open) {
  checkOpen(open);
  return { ...event, open };
}

function sameName(a, b) {
  return a.toLowerCase() === b.toLowerCase();
}

function reject(event, reason) {
  return { event, result: { status: 'Rejected', reason, seatsLeft: seatsLeft(event) } };
}

// The rules in the contract's order; the first rule that fails decides the result.
export function requestSeats(event, rawName, rawSeats) {
  if (!event.open) return reject(event, 'closed'); // R1

  const name = validateName(rawName); // R2
  if (!name.ok) return reject(event, name.reason);

  const seats = validateSeats(rawSeats); // R3
  if (!seats.ok) return reject(event, seats.reason);

  if (event.bookings.some((booking) => sameName(booking.name, name.name))) {
    return reject(event, 'duplicate'); // R4
  }

  if (seats.seats > seatsLeft(event)) return reject(event, 'capacity'); // R5

  const booking = { name: name.name, seats: seats.seats };
  const next = { ...event, bookings: [...event.bookings, booking] };
  return {
    event: next,
    result: { status: 'Booked', name: booking.name, seats: booking.seats, seatsLeft: seatsLeft(next) },
  };
}
