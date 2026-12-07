// Input validation (report.md §2.3, Inputs; rules R2 and R3).
// It turns the raw text from the form into clean values, or names the input that is wrong.
// It knows nothing about the event or its bookings: that is the core logic's job (logic.js).

export const NAME_MIN = 2;
export const NAME_MAX = 40;
export const SEATS_MIN = 1;
export const SEATS_MAX = 4;

// Space rules: spaces at both ends are removed and a run of spaces inside becomes one space.
export function normalizeName(raw) {
  return String(raw ?? '')
    .split(' ')
    .filter((part) => part !== '')
    .join(' ');
}

// R2: 2-40 characters after the space rules. Any characters are allowed.
export function validateName(raw) {
  const name = normalizeName(raw);
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    return { ok: false, reason: 'name' };
  }
  return { ok: true, name };
}

// R3: after removing spaces at both ends, digits only (0-9), with a value from 1 to 4.
export function validateSeats(raw) {
  const text = String(raw ?? '').replace(/^ +| +$/g, '');
  if (!/^[0-9]+$/.test(text)) {
    return { ok: false, reason: 'seats' };
  }
  const seats = Number(text);
  if (seats < SEATS_MIN || seats > SEATS_MAX) {
    return { ok: false, reason: 'seats' };
  }
  return { ok: true, seats };
}
