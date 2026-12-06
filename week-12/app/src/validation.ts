// Validation: rule 1 of the Week 12 contract (README §3.3).
// It turns the form strings into minutes, or returns invalid_time with a sentence for the student.
// It never decides availability; that is booking.ts.

export type AvailabilityForm = Readonly<{
  start: string;
  durationMinutes: string;
  now: string;
  roomBlocked: boolean;
}>;

export type ValidRequest = Readonly<{
  start: number;
  end: number;
  now: number;
}>;

export type Validation =
  | { ok: true; request: ValidRequest }
  | { ok: false; reasonCode: 'invalid_time'; message: string };

export const END_OF_DAY = 24 * 60;

const CLOCK = /^([01][0-9]|2[0-3]):([0-5][0-9])$/;
const WHOLE_NUMBER = /^[0-9]+$/;

export function clockToMinutes(value: string): number | null {
  const match = CLOCK.exec(value.trim());
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function invalid(message: string): Validation {
  return { ok: false, reasonCode: 'invalid_time', message };
}

export function validateRequest(form: AvailabilityForm): Validation {
  const start = clockToMinutes(form.start);
  const now = clockToMinutes(form.now);
  if (start === null || now === null) {
    return invalid('Enter the start and the current time as HH:MM.');
  }

  const text = form.durationMinutes.trim();
  const duration = WHOLE_NUMBER.test(text) ? Number(text) : Number.NaN;
  if (!Number.isSafeInteger(duration) || duration <= 0) {
    return invalid('Enter the duration as a whole number of minutes, from 1 to 120.');
  }
  if (start + duration > END_OF_DAY) {
    return invalid('The booking must end by 24:00. Choose an earlier start or a shorter duration.');
  }
  return { ok: true, request: { start, end: start + duration, now } };
}
