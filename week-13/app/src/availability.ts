// The Week 12 contract (README §3): validation, then the booking rules, then the three outputs.
// The fixed data lives here too. Nothing in this file changes the bookings.
import { availabilityReason, firstOverlap, type AvailabilityReason, type Booking } from './booking';
import { validateRequest, type AvailabilityForm } from './validation';

export type { AvailabilityForm } from './validation';

export const ROOM_NAME = 'Room A-101';

export type NamedBooking = Readonly<Booking & { id: string }>;

export const FIXED_BOOKINGS: readonly NamedBooking[] = Object.freeze([
  Object.freeze({ id: 'B1', start: 600, end: 660 }),
  Object.freeze({ id: 'B2', start: 840, end: 900 }),
]);

export type AvailabilityResult = Readonly<{
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
  message: string;
  // The checked interval as HH:MM, or null when validation failed (used by the Explain panel).
  requested: Readonly<{ start: string; end: string }> | null;
}>;

export const formatClock = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

export function checkAvailability(
  form: AvailabilityForm,
  bookings: readonly NamedBooking[] = FIXED_BOOKINGS,
): AvailabilityResult {
  const checked = validateRequest(form);
  if (!checked.ok) {
    return { isAvailable: false, reasonCode: checked.reasonCode, message: checked.message, requested: null };
  }

  const { start, end, now } = checked.request;
  const reasonCode = availabilityReason({ start, end, now, blocked: form.roomBlocked, bookings });
  const requested = { start: formatClock(start), end: formatClock(end) };
  return { isAvailable: reasonCode === 'available', reasonCode, message: messageFor(), requested };

  function messageFor(): string {
    switch (reasonCode) {
      case 'invalid_time':
        return 'Enter a duration from 1 to 120 minutes.';
      case 'past_time':
        return `Choose a start time later than the current time (${formatClock(now)}).`;
      case 'too_long':
        return `${end - start} minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.`;
      case 'room_blocked':
        return `${ROOM_NAME} is blocked.`;
      case 'overlap': {
        const booking = firstOverlap(start, end, bookings)!;
        return `Overlaps the booking ${booking.id} ${formatClock(booking.start)}-${formatClock(booking.end)}.`;
      }
      case 'available':
        return `${ROOM_NAME} is available ${requested.start}-${requested.end}.`;
    }
  }
}
