export type Booking = {
  start: number;
  end: number;
};

export type BookingRequest = {
  start: number;
  end: number;
  now: number;
  blocked: boolean;
  bookings: readonly Booking[];
};

export type AvailabilityReason =
  | 'invalid_time'
  | 'past_time'
  | 'too_long'
  | 'room_blocked'
  | 'overlap'
  | 'available';

// The first booking the interval overlaps. Touching (end === b.start or start === b.end) is not an overlap.
export function firstOverlap<T extends Booking>(start: number, end: number, bookings: readonly T[]): T | undefined {
  return bookings.find(b => start < b.end && end > b.start);
}

export function availabilityReason({ start, end, now, blocked, bookings }: BookingRequest): AvailabilityReason {
  if (!(0 <= start && start < end && end <= 1440)) return 'invalid_time';
  if (!(start > now)) return 'past_time';
  if (end - start > 120) return 'too_long';
  if (blocked) return 'room_blocked';
  if (firstOverlap(start, end, bookings)) return 'overlap';
  return 'available';
}

export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}
