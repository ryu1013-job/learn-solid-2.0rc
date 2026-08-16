import { Title } from '@solidjs/meta';
import { For, createEffect, createSignal, createStore, flush, onSettled, untrack } from 'solid-js';

import Note from '../components/Note';
import Counter from '../components/Counter';

export default function EffectsPage() {
  const [count, setCount] = createSignal(0);
  const [logs, setLogs] = createStore<string[]>([]);
  const [flushDemo, setFlushDemo] = createStore({
    queued: 0,
    before: 0,
    after: 0,
  });
  const [settledAt, setSettledAt] = createSignal('—');

  createEffect(
    () => count(),
    (value, prev) => {
      setLogs((draft) => {
        draft.unshift(`${String(prev)} → ${value}`);
        draft.splice(8);
      });
    },
  );

  onSettled(() => {
    const stamp = new Date().toISOString().slice(11, 19);
    untrack(() => {
      if (settledAt() === '—') setSettledAt(stamp);
    });
  });

  return (
    <main class="page">
      <Title>Effects - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">on / batch / onMount の代わり</p>
      <h1>Split effects and microtask batching</h1>
      <Note apis="createEffect(compute, apply) · onSettled · flush">
        compute だけが購読する。apply で副作用。書き込みは次の microtask まで見えず、同期が必要なら{' '}
        <code>flush()</code>。<code>onSettled</code> が <code>onMount</code> の後継。
      </Note>

      <section class="panel">
        <h2>createEffect(compute, apply)</h2>
        <div class="toolbar">
          <button type="button" onClick={() => setCount((n) => n + 1)}>
            count is {count()}
          </button>
        </div>
        <ol class="log">
          <For each={logs} fallback={<li class="muted">まだ変化なし</li>}>
            {(line) => <li>{line}</li>}
          </For>
        </ol>
      </section>

      <section class="panel">
        <h2>flush()</h2>
        <p class="muted">
          queued write の直後に読んでも古い値。flush 後に新しい値が見える。
        </p>
        <div class="toolbar">
          <button
            type="button"
            onClick={() => {
              setFlushDemo((draft) => {
                draft.queued += 1;
              });
              const before = flushDemo.queued;
              flush();
              const after = flushDemo.queued;
              setFlushDemo((draft) => {
                draft.before = before;
                draft.after = after;
              });
            }}
          >
            Queue +1 and flush
          </button>
        </div>
        <p>
          before flush: <strong>{flushDemo.before}</strong>
          {' · '}
          after flush: <strong>{flushDemo.after}</strong>
          {' · '}
          committed: <strong>{flushDemo.queued}</strong>
        </p>
      </section>

      <section class="panel">
        <h2>onSettled</h2>
        <p>
          このページの最初の reactive settle 時刻: <strong>{settledAt()}</strong>
        </p>
        <p class="muted">下の Counter は公式テンプレートのまま。テストでは click のあと flush() する。</p>
        <Counter />
      </section>
    </main>
  );
}
