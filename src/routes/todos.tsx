import { Title } from '@solidjs/meta';
import {
  Errored,
  For,
  Loading,
  Show,
  action,
  createOptimisticStore,
  createSignal,
  refresh,
} from 'solid-js';

import Note from '../components/Note';
import { addTodo, listTodos, toggleTodo, type Todo } from '../lib/todos';

function createTodos() {
  const [todos, setTodos] = createOptimisticStore<Todo[]>(async () => listTodos(), []);

  const create = action(function* (title: string) {
    const optimistic: Todo = {
      id: `tmp-${Date.now()}`,
      title,
      completed: false,
      pending: true,
    };
    setTodos((draft) => {
      draft.push(optimistic);
    });
    yield addTodo(title);
    refresh(todos);
  });

  const toggle = action(function* (id: string, completed: boolean) {
    setTodos((draft) => {
      const todo = draft.find((item) => item.id === id);
      if (!todo) return;
      todo.completed = completed;
      todo.pending = true;
    });
    yield toggleTodo(id, completed);
    refresh(todos);
  });

  return [todos, { create, toggle }] as const;
}

export default function TodosPage() {
  const [todos, { create, toggle }] = createTodos();
  const [title, setTitle] = createSignal('');

  return (
    <main class="page">
      <Title>Optimistic - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">startTransition の代わり</p>
      <h1>action + optimistic store</h1>
      <Note apis="action · createOptimisticStore · refresh">
        <code>yield</code> がサーバー待ち。その前の draft 書き込みはすぐ見える。settle すると overlay
        が外れ、<code>refresh</code> が正本と突き合わせる。タイトルに <code>fail</code>{' '}
        を含む行は toggle が失敗する。
      </Note>

      <form
        class="toolbar"
        onSubmit={(event) => {
          event.preventDefault();
          const next = title().trim();
          if (!next) return;
          void create(next);
          setTitle('');
        }}
      >
        <input
          value={title()}
          onInput={(event) => setTitle(event.currentTarget.value)}
          placeholder="New todo"
          aria-label="New todo"
        />
        <button type="submit">Add</button>
      </form>

      <Errored fallback={(error) => <p class="danger">{String(error())}</p>}>
        <Loading fallback={<p class="panel skeleton">Loading todos…</p>}>
          <ul class="todo-list">
            <For each={todos} fallback={<li class="muted">No todos</li>}>
              {(todo) => (
                <li class={{ pending: !!todo.pending, done: todo.completed }}>
                  <label>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onInput={(event) =>
                        void toggle(todo.id, event.currentTarget.checked)
                      }
                    />
                    {todo.title}
                  </label>
                  <Show when={todo.pending}>
                    <span class="badge">pending</span>
                  </Show>
                </li>
              )}
            </For>
          </ul>
        </Loading>
      </Errored>
    </main>
  );
}
