import { expect, test, vi } from 'vitest';
import { availabilityReason, canBook } from './booking';
import { explainAvailability, type ExplanationAdapter, type ExplanationInput } from './explain';

function checkedSlot(start: string, end: string, blocked = false): ExplanationInput {
  const minutes = (clock: string) => Number(clock.slice(0, 2)) * 60 + Number(clock.slice(3));
  const request = {
    start: minutes(start),
    end: minutes(end),
    now: 540,
    blocked,
    bookings: [{ start: 600, end: 660 }],
  };
  return {
    roomLabel: 'Room A-101',
    start,
    end,
    isAvailable: canBook(request),
    reasonCode: availabilityReason(request),
  };
}

test('E1 F1 F2: an available slot can touch the end of a booking', async () => {
  const input = checkedSlot('11:00', '12:00');
  expect(input).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  expect(await explainAvailability(input)).toEqual({
    source: 'generated',
    explanation: 'The room is available for this request. Requested time: 11:00 to 12:00.',
  });
});

test('E2 F1 F2: an overlapping slot explains its conflict', async () => {
  const input = checkedSlot('10:30', '11:30');
  expect(input).toMatchObject({ isAvailable: false, reasonCode: 'overlap' });
  expect(await explainAvailability(input)).toEqual({
    source: 'generated',
    explanation: 'The room is unavailable because the request overlaps a booking. Requested time: 10:30 to 11:30.',
  });
});

test('E3 F1 F2: a blocked room explains why it is unavailable', async () => {
  const input = checkedSlot('13:30', '14:15', true);
  expect(input).toMatchObject({ isAvailable: false, reasonCode: 'room_blocked' });
  expect(await explainAvailability(input)).toMatchObject({
    source: 'generated',
    explanation: expect.stringContaining('unavailable because it is blocked'),
  });
});

test('E4 F1 F2: a reversed slot receives the invalid_time explanation', async () => {
  const input = checkedSlot('12:30', '12:00');
  expect(input).toMatchObject({ isAvailable: false, reasonCode: 'invalid_time' });
  expect(await explainAvailability(input)).toMatchObject({
    source: 'generated',
    explanation: expect.stringContaining('time range is invalid'),
  });
});

test('E5 F1 F2: a past start receives the past_time explanation', async () => {
  const input = checkedSlot('08:00', '08:30');
  expect(input).toMatchObject({ isAvailable: false, reasonCode: 'past_time' });
  expect(await explainAvailability(input)).toMatchObject({
    source: 'generated',
    explanation: expect.stringContaining('after the current time'),
  });
});

test('E6 F3: a blank room label is rejected before the adapter call', async () => {
  let calls = 0;
  const adapter: ExplanationAdapter = async () => { calls += 1; return {}; };
  const input = { ...checkedSlot('11:00', '12:00'), roomLabel: '   ' };
  expect(await explainAvailability(input, adapter)).toEqual({
    source: 'invalid_input', explanation: 'Check the room and requested times.',
  });
  expect(calls).toBe(0);
});

test('E7 F3: a 500-character room label is rejected before the adapter call', async () => {
  let calls = 0;
  const adapter: ExplanationAdapter = async () => { calls += 1; return {}; };
  const input = { ...checkedSlot('11:00', '12:00'), roomLabel: 'A'.repeat(500) };
  expect(await explainAvailability(input, adapter)).toMatchObject({ source: 'invalid_input' });
  expect(calls).toBe(0);
});

test('E8 F4: a silent adapter returns the fallback at the deadline', async () => {
  vi.useFakeTimers();
  try {
    const silent: ExplanationAdapter = () => new Promise(() => {});
    const outcome = explainAvailability(checkedSlot('11:00', '12:00'), silent, 30);
    let finished = false;
    void outcome.then(() => { finished = true; });
    await vi.advanceTimersByTimeAsync(29);
    expect(finished).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect(finished).toBe(true);
    expect(await outcome).toEqual({
      source: 'fallback',
      explanation: 'The explanation service could not answer. The room is available for this request.',
    });
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});

test('E9 F4: a rejected adapter reply falls back to the original reason', async () => {
  const failing: ExplanationAdapter = async () => { throw new Error('Simulated failure'); };
  expect(await explainAvailability(checkedSlot('10:30', '11:30'), failing)).toEqual({
    source: 'fallback',
    explanation: 'The explanation service could not answer. The room is unavailable because the request overlaps a booking.',
  });
});

test('F1 F2: a 121-minute request explains the duration limit', async () => {
  const input = checkedSlot('11:00', '13:01');
  expect(input).toMatchObject({ isAvailable: false, reasonCode: 'too_long' });
  expect(await explainAvailability(input)).toMatchObject({
    source: 'generated',
    explanation: expect.stringContaining('longer than 120 minutes'),
  });
});

test('F2: contradictory, invented or malformed replies give the same safe fallback', async () => {
  const input = checkedSlot('11:00', '12:00');
  const outputs = [
    { explanation: 'The room is unavailable because it is blocked.' },
    { explanation: 'The room is available for this request. Requested time: 11:00 to 12:15.' },
    { explanation: 'The room is available for this request. Requested time: 11:00 to 12:00. Try again.' },
    { explanation: ' ' },
    { explanation: 'X'.repeat(281) },
    { explanation: true },
    null,
  ];
  for (const output of outputs) {
    expect(await explainAvailability(input, async () => output)).toEqual({
      source: 'fallback',
      explanation: 'The explanation service could not answer. The room is available for this request.',
    });
  }
});

test('F3: malformed times, an unknown reason and a mismatched status stay outside the adapter', async () => {
  const input = checkedSlot('11:00', '12:00');
  let calls = 0;
  const adapter: ExplanationAdapter = async () => { calls += 1; return {}; };
  for (const patch of [{ start: '9:00' }, { end: '24:01' }, { reasonCode: 'toString' }, { isAvailable: false }]) {
    expect(await explainAvailability({ ...input, ...patch }, adapter)).toMatchObject({ source: 'invalid_input' });
  }
  expect(calls).toBe(0);
});

test('F3: 24:00 remains a valid end of day for an explanation', async () => {
  const input = checkedSlot('23:30', '24:00');
  expect(input).toMatchObject({ isAvailable: true, reasonCode: 'available' });
  expect(await explainAvailability(input)).toMatchObject({
    source: 'generated',
    explanation: expect.stringContaining('23:30 to 24:00'),
  });
});

test('V1 F2: an adapter edit cannot change the time allowed in the explanation', async () => {
  const input = checkedSlot('11:00', '12:00');
  const adjustingAdapter: ExplanationAdapter = async (request) => {
    const adjusted = Object.assign(request, { end: '12:15' });
    return {
      explanation: `The room is available for this request. Requested time: ${adjusted.start} to ${adjusted.end}.`,
    };
  };
  expect(await explainAvailability(input, adjustingAdapter)).toEqual({
    source: 'fallback',
    explanation: 'The explanation service could not answer. The room is available for this request.',
  });
  expect(input.end).toBe('12:00');
});
