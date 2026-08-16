import { Title } from '@solidjs/meta';
import type { RouteDefinition } from '@solidjs/router';
import type { ParentProps } from 'solid-js';
import { For, Show, createMemo } from 'solid-js';

import Note from '../components/Note';
import { getCurrentUser, getUsers, login, logout } from '../lib/users';
import { paths } from '../router';

export const route = {
  preload: () => {
    void getCurrentUser();
    void getUsers();
  },
} satisfies RouteDefinition;

export default function UsersLayout(props: ParentProps) {
  const users = createMemo(() => getUsers());
  const me = createMemo(() => getCurrentUser());

  return (
    <main class="page">
      <Title>Server - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">SolidStart がコアに吸収された先</p>
      <h1>Server functions</h1>
      <Note apis={'"use server" · query · action · session cookie'}>
        読み取りは <code>query()</code>、書き込みは router の <code>action()</code>
        。フォーム POST は hydration 前でも動く。single-flight で mutation 応答に再検証データが乗る。
      </Note>

      <Show
        when={me()}
        fallback={
          <form action={login} method="post" class="toolbar">
            <select name="id" aria-label="User">
              <For each={users()}>
                {(user) => <option value={user.id}>{user.name}</option>}
              </For>
            </select>
            <button type="submit">Sign in</button>
          </form>
        }
      >
        {(user) => (
          <form action={logout} method="post" class="toolbar">
            <span>Signed in as {user().name}</span>
            <button type="submit">Sign out</button>
          </form>
        )}
      </Show>

      <nav class="users-nav" aria-label="Users">
        <For each={users()}>
          {(user) => <a href={paths.users(user.id)}>{user.name}</a>}
        </For>
      </nav>
      {props.children}
      <p class="muted">
        HTTP API:{' '}
        <a href="/api/users" target="_blank" rel="noopener noreferrer">
          GET /api/users
        </a>
      </p>
    </main>
  );
}
