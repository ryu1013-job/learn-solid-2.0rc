import { Title } from '@solidjs/meta';
import { type RouteDefinition, type RouteProps } from '@solidjs/router';
import { Show, createMemo } from 'solid-js';

import { getCurrentUser, getUser, renameUser } from '../../lib/users';

export const route = {
  preload: ({ params }) => {
    void getUser(params.id!);
    void getCurrentUser();
  },
} satisfies RouteDefinition;

export default function User(props: RouteProps<'/users/:id'>) {
  const user = createMemo(() => getUser(props.params.id));
  const me = createMemo(() => getCurrentUser());

  return (
    <section class="panel">
      <Title>{`User ${props.params.id} - Solid 2.0 RC Lab`}</Title>
      <h2>{user().name}</h2>
      <p class="muted">{user().title}</p>
      <Show
        when={me()}
        fallback={<p class="muted">Sign in to rename. The server function is the real gate.</p>}
      >
        <form action={renameUser.with(props.params.id!)} method="post">
          <input name="name" value={user().name} required />
          <button type="submit">Rename</button>
        </form>
      </Show>
    </section>
  );
}
