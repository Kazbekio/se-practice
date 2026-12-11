// @vitest-environment jsdom
// Week 12 contract (README §3): T1-T8, the rule order and the hostile inputs of the security review.
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, test } from 'vitest';
import App from './App';
import { checkAvailability, FIXED_BOOKINGS, type AvailabilityForm } from './availability';

const form = (start: string, durationMinutes: string, roomBlocked = false): AvailabilityForm =>
  ({ start, durationMinutes, now: '09:00', roomBlocked });

const CASES = [
  ['T1', form('11:30', '60'), true, 'available', 'Room A-101 is available 11:30-12:30.'],
  ['T2', form('10:30', '60'), false, 'overlap', 'Overlaps the booking B1 10:00-11:00.'],
  ['T3', form('11:30', '60', true), false, 'room_blocked', 'Room A-101 is blocked.'],
  ['T4', form('11:30', '0'), false, 'invalid_time', 'Enter the duration as a whole number of minutes, from 1 to 120.'],
  ['T5', form('11:30', '121'), false, 'too_long',
    '121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.'],
  ['T6', form('08:00', '30'), false, 'past_time', 'Choose a start time later than the current time (09:00).'],
  ['T7', form('13:00', '60'), true, 'available', 'Room A-101 is available 13:00-14:00.'],
] as const;

describe('T1-T8 from README 3.5', () => {
  test.each(CASES)('%s', (_id, input, isAvailable, reasonCode, message) => {
    expect(checkAvailability(input)).toMatchObject({ isAvailable, reasonCode, message });
  });

  test('T8: after T1-T7 the bookings are still exactly B1 and B2', () => {
    const before = structuredClone(FIXED_BOOKINGS);
    for (const [, input] of CASES) checkAvailability(input);
    expect(FIXED_BOOKINGS).toEqual(before);
    expect(FIXED_BOOKINGS).toEqual([{ id: 'B1', start: 600, end: 660 }, { id: 'B2', start: 840, end: 900 }]);
    expect(Object.isFrozen(FIXED_BOOKINGS) && FIXED_BOOKINGS.every(Object.isFrozen)).toBe(true);
  });
});

describe('rule order and boundaries (README 3.3)', () => {
  test('rule 1 before rule 2: a past start with duration 0 is invalid_time', () => {
    expect(checkAvailability(form('08:00', '0')).reasonCode).toBe('invalid_time');
  });

  test('rule 2 before rule 3: a past start with 121 minutes is past_time', () => {
    expect(checkAvailability(form('08:00', '121')).reasonCode).toBe('past_time');
  });

  test('rule 3 before rule 4: 121 minutes in a blocked room is too_long', () => {
    expect(checkAvailability(form('11:30', '121', true)).reasonCode).toBe('too_long');
  });

  test('rule 4 before rule 5: an overlap in a blocked room is room_blocked', () => {
    expect(checkAvailability(form('10:30', '60', true)).reasonCode).toBe('room_blocked');
  });

  test('the start equal to now is past_time', () => {
    expect(checkAvailability(form('09:00', '30')).reasonCode).toBe('past_time');
  });

  test('exactly 120 minutes is allowed, and touching B1 at 11:00 is not an overlap', () => {
    expect(checkAvailability(form('11:00', '120'))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });

  test('an overlap with B2 names B2', () => {
    expect(checkAvailability(form('13:30', '60')).message).toBe('Overlaps the booking B2 14:00-15:00.');
  });

  test('an end exactly at 24:00 is allowed; one minute later is invalid_time', () => {
    expect(checkAvailability(form('23:00', '60'))).toMatchObject({ reasonCode: 'available', requested: { end: '24:00' } });
    expect(checkAvailability(form('23:00', '61'))).toMatchObject({
      reasonCode: 'invalid_time',
      message: 'The booking must end by 24:00. Choose an earlier start or a shorter duration.',
    });
  });
});

describe('Issue #20: the 121-minute message (Week 13, README 3.3)', () => {
  test('C3: 121 minutes is too_long and says the limit', () => {
    const result = checkAvailability(form('11:30', '121'));
    expect(result.reasonCode).toBe('too_long');
    expect(result.isAvailable).toBe(false);
    expect(result.message).toContain('121 minutes');
    expect(result.message).toContain('at most 120 minutes');
    expect(result.message).toContain('Choose 120 or less');
  });

  test('C3: the message names the duration that was entered, not a fixed 121', () => {
    expect(checkAvailability(form('11:30', '150'))).toMatchObject({
      reasonCode: 'too_long',
      message: expect.stringMatching(/^150 minutes is too long/),
    });
  });

  test('C2: 120 minutes, the limit, is still available', () => {
    expect(checkAvailability(form('11:30', '120'))).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  });

  test('C3: the page shows too_long and the new message for 11:30 + 121 minutes', async () => {
    const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
    const previous = flags.IS_REACT_ACT_ENVIRONMENT;
    flags.IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    try {
      await act(async () => { root.render(createElement(App)); });
      const duration = host.querySelector<HTMLInputElement>('input[name="durationMinutes"]')!;
      await act(async () => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(duration, '121');
        duration.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await act(async () => { host.querySelector<HTMLButtonElement>('button[type="submit"]')!.click(); });
      expect(host.querySelector('[data-field="reasonCode"]')?.textContent).toBe('too_long');
      expect(host.querySelector('[data-field="message"]')?.textContent)
        .toBe('121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less.');
      expect(host.querySelectorAll('.bookings li')).toHaveLength(2);
    } finally {
      await act(async () => { root.unmount(); });
      host.remove();
      flags.IS_REACT_ACT_ENVIRONMENT = previous;
    }
  });
});

describe('hostile and malformed input (security review, Part 7)', () => {
  test.each(['abc', '-5', '<img src=x onerror=alert(1)>', '1.5', '', '   ', '1e2', '99999999999999999999'])(
    'duration %j is invalid_time with the duration sentence',
    duration => {
      expect(checkAvailability(form('11:30', duration))).toEqual({
        isAvailable: false,
        reasonCode: 'invalid_time',
        message: 'Enter the duration as a whole number of minutes, from 1 to 120.',
        requested: null,
      });
    },
  );

  test.each(['', '9:00', '24:00', '<b>11:30</b>'])('start %j is invalid_time with the time sentence', start => {
    expect(checkAvailability(form(start, '60'))).toMatchObject({
      reasonCode: 'invalid_time',
      message: 'Enter the start and the current time as HH:MM.',
    });
  });

  test('the page shows a hostile duration as plain text feedback, and no element is injected', async () => {
    const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
    const previous = flags.IS_REACT_ACT_ENVIRONMENT;
    flags.IS_REACT_ACT_ENVIRONMENT = true;
    const host = document.createElement('div');
    document.body.append(host);
    const root = createRoot(host);
    try {
      await act(async () => { root.render(createElement(App)); });
      const duration = host.querySelector<HTMLInputElement>('input[name="durationMinutes"]')!;
      await act(async () => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(duration, '<img src=x onerror=alert(1)>');
        duration.dispatchEvent(new Event('input', { bubbles: true }));
      });
      await act(async () => { host.querySelector<HTMLButtonElement>('button[type="submit"]')!.click(); });
      expect(host.querySelector('[data-field="reasonCode"]')?.textContent).toBe('invalid_time');
      expect(host.querySelector('[data-field="isAvailable"]')?.textContent).toBe('false');
      expect(host.querySelector('img')).toBeNull();
      expect(host.querySelectorAll('.bookings li')).toHaveLength(2);
    } finally {
      await act(async () => { root.unmount(); });
      host.remove();
      flags.IS_REACT_ACT_ENVIRONMENT = previous;
    }
  });
});
