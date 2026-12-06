import { useState, type FormEvent } from 'react';
import { checkAvailability, FIXED_BOOKINGS, formatClock, ROOM_NAME } from './availability';
import { explainAvailability, mockAdapter, type ExplanationAdapter, type ExplanationInput, type ExplanationResult } from './explain';

const mockFailureAdapter: ExplanationAdapter = async () => {
  throw new Error('Simulated adapter failure');
};

type AppProps = { explanationAdapter?: ExplanationAdapter };
type ExplanationJob = {
  requestKey: string;
  outcome: ExplanationResult | null;
};

// UI display only: the form state, the three outputs and the bookings. The decision comes from checkAvailability.
export default function App({ explanationAdapter = mockAdapter }: AppProps) {
  const [now, setNow] = useState('09:00');
  const [start, setStart] = useState('11:30');
  const [durationMinutes, setDurationMinutes] = useState('60');
  const [roomBlocked, setRoomBlocked] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanationJob, setExplanationJob] = useState<ExplanationJob | null>(null);

  const result = hasChecked ? checkAvailability({ start, durationMinutes, now, roomBlocked }) : null;
  const explanationInput: ExplanationInput | null = result?.requested ? {
    roomLabel: ROOM_NAME,
    start: result.requested.start,
    end: result.requested.end,
    isAvailable: result.isAvailable,
    reasonCode: result.reasonCode,
  } : null;
  const requestKey = JSON.stringify([explanationInput, simulateFailure]);
  const activeJob = explanationJob?.requestKey === requestKey ? explanationJob : null;
  const currentExplanation = activeJob?.outcome;
  const isExplaining = activeJob !== null && activeJob.outcome === null;

  function check(event: FormEvent) {
    event.preventDefault();
    setHasChecked(true);
  }

  async function explain() {
    if (!explanationInput) return;
    const pending: ExplanationJob = { requestKey, outcome: null };
    setExplanationJob(pending);
    const adapter = simulateFailure ? mockFailureAdapter : explanationAdapter;
    const outcome = await explainAvailability(explanationInput, adapter);
    setExplanationJob(job => job === pending ? { ...pending, outcome } : job);
  }

  return (
    <main className="page">
      <h1>Smart Campus Room Availability</h1>
      <p className="room">{ROOM_NAME} <span>(fictional room and bookings)</span></p>
      <form className="fields" onSubmit={check}>
        <label>Current time<input type="time" name="now" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" name="start" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>Duration (minutes)
          <input type="text" inputMode="numeric" name="durationMinutes" value={durationMinutes}
            onChange={e => setDurationMinutes(e.target.value)} />
        </label>
        <label className="inline">
          <input type="checkbox" name="roomBlocked" checked={roomBlocked} onChange={e => setRoomBlocked(e.target.checked)} /> Room blocked
        </label>
        <button type="submit">Check availability</button>
      </form>
      <section className="decision" aria-label="Decision" aria-live="polite">
        {result && (
          <>
            <p className={`result ${result.isAvailable ? 'available' : 'unavailable'}`}>
              {result.isAvailable ? 'Available' : 'Unavailable'}
            </p>
            <dl className="outputs">
              <div><dt>isAvailable</dt><dd data-field="isAvailable">{String(result.isAvailable)}</dd></div>
              <div><dt>reasonCode</dt><dd data-field="reasonCode"><code>{result.reasonCode}</code></dd></div>
              <div><dt>message</dt><dd data-field="message">{result.message}</dd></div>
            </dl>
          </>
        )}
      </section>
      <section className="explain-panel" aria-label="Availability explanation">
        <button type="button" disabled={!explanationInput || isExplaining} onClick={explain}>Explain availability</button>
        <label className="simulate-failure">
          <input type="checkbox" checked={simulateFailure} onChange={e => setSimulateFailure(e.target.checked)} />
          Simulate API failure
        </label>
        <div role="status">
          {isExplaining && <p>Preparing explanation…</p>}
          {currentExplanation && (
            <div className="explanation">
              <strong>{currentExplanation.source === 'generated' ? 'Generated explanation (mock)' :
                currentExplanation.source === 'fallback' ? 'Fallback from booking rules' : 'Explanation unavailable'}</strong>
              <p>{currentExplanation.explanation}</p>
            </div>
          )}
        </div>
      </section>
      <h2>Existing bookings</h2>
      <ul className="bookings">
        {FIXED_BOOKINGS.map(b => <li key={b.id}>{b.id} {formatClock(b.start)}–{formatClock(b.end)}</li>)}
      </ul>
    </main>
  );
}
