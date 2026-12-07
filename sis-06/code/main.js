// Wiring: connects the page to validation, logic and output. No rules and no texts live here.

import { createEvent, requestSeats, seatsLeft, setBookingOpen } from './logic.js';
import { showEvent, showResult } from './render.js';

const CAPACITY = 20;

const view = {
  form: document.getElementById('booking-form'),
  name: document.getElementById('name'),
  seats: document.getElementById('seats'),
  open: document.getElementById('booking-open'),
  status: document.getElementById('status'),
  message: document.getElementById('message'),
  counter: document.getElementById('counter'),
  list: document.getElementById('bookings'),
};

let current = createEvent(CAPACITY, view.open.checked);
showEvent(view, current, seatsLeft(current));

view.form.addEventListener('submit', (submitEvent) => {
  submitEvent.preventDefault();
  const outcome = requestSeats(current, view.name.value, view.seats.value);
  current = outcome.event;
  showResult(view, outcome.result);
  showEvent(view, current, seatsLeft(current));
});

view.open.addEventListener('change', () => {
  current = setBookingOpen(current, view.open.checked);
  showEvent(view, current, seatsLeft(current));
});
