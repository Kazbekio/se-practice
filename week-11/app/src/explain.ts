import type { AvailabilityReason } from './booking';

export type ExplanationInput = Readonly<{
  roomLabel: string;
  start: string;
  end: string;
  isAvailable: boolean;
  reasonCode: AvailabilityReason;
}>;

export type ExplanationAdapter = (input: ExplanationInput) => Promise<unknown>;
export type ExplanationResult = {
  source: 'generated' | 'fallback' | 'invalid_input';
  explanation: string;
};

export const EXPLANATION_TIMEOUT_MS = 1200;

const reasonSentence: Record<AvailabilityReason, string> = {
  available: 'The room is available for this request.',
  invalid_time: 'The requested time range is invalid.',
  past_time: 'The start must be after the current time.',
  too_long: 'The request is longer than 120 minutes.',
  room_blocked: 'The room is unavailable because it is blocked.',
  overlap: 'The room is unavailable because the request overlaps a booking.',
};

export const SYSTEM_INSTRUCTION = [
  'For each request return a JSON object with only the key "explanation". Use exactly the sentence for its reasonCode:',
  ...Object.entries(reasonSentence).map(([code, sentence]) => `${code}: ${sentence}`),
  'Read isAvailable as a fixed decision. Copy the matched sentence. Do not add other facts, times or words.',
].join('\n');

const clock = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isReason(value: unknown): value is AvailabilityReason {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(reasonSentence, value);
}

function isClock(value: unknown): value is string {
  return typeof value === 'string' && value.length === 5 && clock.test(value);
}

function readInput(input: unknown): ExplanationInput | null {
  if (!isRecord(input)) return null;
  const { roomLabel, start, end, isAvailable, reasonCode } = input;
  if (typeof roomLabel !== 'string' || !isClock(start) || !(isClock(end) || end === '24:00')) return null;
  const label = roomLabel.trim();
  if (!label || label.length > 60 || !isReason(reasonCode) || typeof isAvailable !== 'boolean') return null;
  if (isAvailable !== (reasonCode === 'available')) return null;
  return { roomLabel: label, start, end, isAvailable, reasonCode };
}

function withRequestedTime(input: ExplanationInput): string {
  return `${reasonSentence[input.reasonCode]} Requested time: ${input.start} to ${input.end}.`;
}

function readOutput(output: unknown, input: ExplanationInput): string | null {
  if (!isRecord(output) || typeof output.explanation !== 'string') return null;
  const text = output.explanation.trim();
  if (!text || text.length > 280) return null;
  if (text === reasonSentence[input.reasonCode] || text === withRequestedTime(input)) return text;
  return null;
}

function fallback(input: ExplanationInput): ExplanationResult {
  return { source: 'fallback', explanation: `The explanation service could not answer. ${reasonSentence[input.reasonCode]}` };
}

export const mockAdapter: ExplanationAdapter = async (input) => ({ explanation: withRequestedTime(input) });

export async function explainAvailability(
  input: unknown,
  adapter: ExplanationAdapter = mockAdapter,
  timeoutMs = EXPLANATION_TIMEOUT_MS,
): Promise<ExplanationResult> {
  const checked = readInput(input);
  if (!checked) return { source: 'invalid_input', explanation: 'Check the room and requested times.' };

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const deadline = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Explanation timed out')), timeoutMs);
    });
    // Keep the original facts for output validation and fallback.
    const output = await Promise.race([Promise.resolve().then(() => adapter({ ...checked })), deadline]);
    const explanation = readOutput(output, checked);
    if (explanation === null) return fallback(checked);
    return { source: 'generated', explanation };
  } catch {
    return fallback(checked);
  } finally {
    clearTimeout(timer);
  }
}
