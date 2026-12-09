// User-facing output (report.md §2.3, Outputs and Error feedback): every text the user reads,
// and the page updates. Text is always set with textContent, never innerHTML, so a name such as
// <script>alert(1)</script> is shown as plain text. The text functions do not touch the page, so
// run-cases.mjs can use them in Node.

const ERRORS = {
  closed: () => 'Booking is closed.',
  name: () => 'Enter a name of 2 to 40 characters.',
  seats: () => 'Choose 1 to 4 seats.',
  duplicate: () => 'This name already has a booking.',
  capacity: (result) => `Not enough seats: ${result.seatsLeft} left.`,
};

function seatWord(count) {
  return count === 1 ? 'seat' : 'seats';
}

export function messageFor(result) {
  if (result.status === 'Booked') {
    return `Booked ${result.seats} ${seatWord(result.seats)} for ${result.name}. Seats left: ${result.seatsLeft}.`;
  }
  return ERRORS[result.reason](result);
}

export function counterText(left, capacity) {
  return `Seats left: ${left} of ${capacity}`;
}

export function showResult(view, result) {
  view.status.textContent = result.status;
  view.status.dataset.status = result.status.toLowerCase();
  view.message.textContent = messageFor(result);
}

export function showEvent(view, event, left) {
  view.counter.textContent = counterText(left, event.capacity);
  view.open.checked = event.open;
  const items = event.bookings.map((booking) => {
    const item = document.createElement('li');
    item.textContent = `${booking.name}: ${booking.seats} ${seatWord(booking.seats)}`;
    return item;
  });
  view.list.replaceChildren(...items);
}
