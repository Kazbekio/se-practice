import { useState } from 'react';
import { evaluateAvailability } from './availability';
import { explainAvailability, mockAdapter, type ExplanationAdapter, type ExplanationInput, type ExplanationResult } from './explain';

type Interval = { start: number; end: number };
type Room = { id: string; name: string; blocked: boolean; bookings: Interval[] };

const ROOMS: Room[] = [
  { id: 'a101', name: 'Room A-101', blocked: false, bookings: [{ start: 600, end: 660 }] },
];

const fmt = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;

const mockFailureAdapter: ExplanationAdapter = async () => {
  throw new Error('Simulated adapter failure');
};

type AppProps = { explanationAdapter?: ExplanationAdapter };
type ExplanationJob = {
  requestKey: string;
  outcome: ExplanationResult | null;
};

export default function App({ explanationAdapter = mockAdapter }: AppProps = {}) {
  const [roomId, setRoomId] = useState('a101');
  const [now, setNow] = useState('09:00');
  const [blocked, setBlocked] = useState(false);
  const [start, setStart] = useState('11:00');
  const [end, setEnd] = useState('12:00');
  const [endOfDay, setEndOfDay] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [explanationJob, setExplanationJob] = useState<ExplanationJob | null>(null);

  const room = ROOMS.find(r => r.id === roomId)!;

  const { available: result, error, reasonCode } = hasChecked
    ? evaluateAvailability({ start, end, now, endOfDay, blocked, bookings: room.bookings })
    : { available: null, error: '', reasonCode: null };
  const explanationInput: ExplanationInput | null = result === null ? null : {
    roomLabel: room.name,
    start,
    end: endOfDay ? '24:00' : end,
    isAvailable: result,
    reasonCode,
  };
  const requestKey = JSON.stringify([explanationInput, simulateFailure]);
  const activeJob = explanationJob?.requestKey === requestKey ? explanationJob : null;
  const currentExplanation = activeJob?.outcome;
  const isExplaining = activeJob !== null && activeJob.outcome === null;

  function check() {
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
      <div className="row">
        <label>Room
          <select value={roomId} onChange={e => setRoomId(e.target.value)}>
            {ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label>Current time<input type="time" value={now} onChange={e => setNow(e.target.value)} /></label>
        <label>Start<input type="time" value={start} onChange={e => setStart(e.target.value)} /></label>
        <label>End<input type="time" value={end} disabled={endOfDay} onChange={e => setEnd(e.target.value)} /></label>
        <label className="inline"><input type="checkbox" checked={endOfDay} onChange={e => setEndOfDay(e.target.checked)} /> Ends at 24:00</label>
        <label className="inline"><input type="checkbox" checked={blocked} onChange={e => setBlocked(e.target.checked)} /> Room blocked</label>
      </div>
      <button onClick={check}>Check availability</button>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <p className={`result ${result ? 'available' : 'unavailable'}`}>{result ? 'Available' : 'Unavailable'}</p>
      )}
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
      <ul>{room.bookings.length ? room.bookings.map((b, i) => <li key={i}>{fmt(b.start)}–{fmt(b.end)}</li>) : <li>none</li>}</ul>
    </main>
  );
}
