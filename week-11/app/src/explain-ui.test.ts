// @vitest-environment jsdom
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { expect, test } from 'vitest';
import App from './App';
import { mockAdapter, type ExplanationAdapter } from './explain';

test('V2 F5: an old pending reply cannot block or replace the current explanation', async () => {
  const flags = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean };
  const previous = flags.IS_REACT_ACT_ENVIRONMENT;
  flags.IS_REACT_ACT_ENVIRONMENT = true;
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  const pending: { finish?: (reply: unknown) => void } = {};
  const adapter: ExplanationAdapter = (input) => input.isAvailable
    ? new Promise(resolve => { pending.finish = resolve; })
    : mockAdapter(input);
  const finishOldRequest = () => pending.finish?.({
    explanation: 'The room is available for this request. Requested time: 11:00 to 12:00.',
  });

  try {
    await act(async () => { root.render(createElement(App, { explanationAdapter: adapter })); });
    const [check, explain] = host.querySelectorAll('button');
    await act(async () => { check.click(); });
    expect(host.querySelector('.result')?.textContent).toBe('Available');
    await act(async () => { explain.click(); });
    expect(explain.disabled).toBe(true);
    expect(pending.finish).toBeTypeOf('function');

    const blocked = host.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')[1];
    await act(async () => { blocked.click(); });
    expect(host.querySelector('.result')?.textContent).toBe('Unavailable');
    expect(explain.disabled).toBe(false);
    expect(host.querySelector('[role="status"]')?.textContent).toBe('');

    await act(async () => { explain.click(); });
    expect(host.querySelector('.explanation')?.textContent).toContain('because it is blocked');
    await act(async () => { finishOldRequest(); });
    expect(host.querySelector('.explanation')?.textContent).toContain('because it is blocked');
    expect(host.querySelector('.result')?.textContent).toBe('Unavailable');
  } finally {
    await act(async () => { finishOldRequest(); root.unmount(); });
    host.remove();
    flags.IS_REACT_ACT_ENVIRONMENT = previous;
  }
});
