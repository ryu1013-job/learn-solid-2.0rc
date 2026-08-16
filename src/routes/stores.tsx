import { Title } from '@solidjs/meta';
import { Repeat, createProjection, createStore } from 'solid-js';

import Note from '../components/Note';

type Task = {
  id: string;
  title: string;
  done: boolean;
  lane: 'now' | 'later';
};

export default function StoresPage() {
  const [state, setState] = createStore({
    query: '',
    tasks: [
      { id: '1', title: 'Draft-first setter', done: true, lane: 'now' },
      { id: '2', title: 'Projection by id', done: false, lane: 'now' },
      { id: '3', title: 'Repeat without diffing', done: false, lane: 'later' },
    ] as Task[],
  });

  const visible = createProjection(
    () => {
      const q = state.query.trim().toLowerCase();
      return state.tasks.filter((task) => task.title.toLowerCase().includes(q));
    },
    [] as Task[],
    { key: 'id' },
  );

  return (
    <main class="page">
      <Title>Stores - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">produce / Index の代わり</p>
      <h1>Draft-first stores</h1>
      <Note apis="createStore · createProjection · Repeat">
        setter は mutable な draft を渡す。派生リストは projection（既定で <code>id</code>{' '}
        キー）。<code>Repeat</code> は件数だけで描画し、index は安定した数値。
      </Note>

      <div class="toolbar">
        <input
          value={state.query}
          onInput={(event) =>
            setState((draft) => {
              draft.query = event.currentTarget.value;
            })
          }
          placeholder="Filter"
          aria-label="Filter"
        />
        <button
          type="button"
          onClick={() =>
            setState((draft) => {
              draft.tasks.push({
                id: crypto.randomUUID(),
                title: `Task ${draft.tasks.length + 1}`,
                done: false,
                lane: 'now',
              });
            })
          }
        >
          Add
        </button>
      </div>

      <ul class="todo-list">
        <Repeat count={visible.length} fallback={<li class="muted">No matches</li>}>
          {(i) => (
            <li class={{ done: visible[i].done }}>
              <label>
                <input
                  type="checkbox"
                  checked={visible[i].done}
                  onInput={(event) => {
                    const id = visible[i].id;
                    const done = event.currentTarget.checked;
                    setState((draft) => {
                      const task = draft.tasks.find((item) => item.id === id);
                      if (task) task.done = done;
                    });
                  }}
                />
                {visible[i].title}
              </label>
              <span class="badge">{visible[i].lane}</span>
            </li>
          )}
        </Repeat>
      </ul>
    </main>
  );
}
