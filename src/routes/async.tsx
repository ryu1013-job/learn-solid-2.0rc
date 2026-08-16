import { Title } from '@solidjs/meta';
import { Errored, For, Loading, Show, createMemo, createSignal, isPending, latest } from 'solid-js';

import Note from '../components/Note';
import { PROFILES, fetchProfile } from '../lib/profiles';

const profileIds = [...PROFILES.map((profile) => profile.id), 0];

export default function AsyncPage() {
  const [id, setId] = createSignal(1);
  const user = createMemo(() => fetchProfile(id()));

  return (
    <main class="page">
      <Title>Async - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">createResource の代わり</p>
      <h1>Async lives in the graph</h1>
      <Note apis="createMemo · Loading · isPending · Errored · latest">
        memo が Promise を返す。初回は <code>Loading</code>、再取得中は古い値を残して{' '}
        <code>isPending</code> が立つ。失敗は <code>Errored</code> へ流れる。
      </Note>

      <div class="toolbar">
        <For each={profileIds}>
          {(nextId) => (
            <button
              type="button"
              class={{ active: id() === nextId }}
              onClick={() => setId(nextId)}
            >
              {nextId === 0 ? 'Error' : `User ${nextId}`}
            </button>
          )}
        </For>
      </div>

      <Errored
        fallback={(error, reset) => (
          <section class="panel danger">
            <p>{String(error())}</p>
            <button type="button" onClick={() => { setId(1); reset(); }}>
              Reset
            </button>
          </section>
        )}
      >
        <Loading fallback={<section class="panel skeleton">Loading profile…</section>}>
          <article
            class={{ panel: true, updating: isPending(user) }}
            aria-busy={isPending(user) ? 'true' : 'false'}
          >
            <Show when={isPending(user)}>
              <p class="badge">isPending — 次の答えが飛行中。古い表示は残っている。</p>
            </Show>
            <h2>{user().name}</h2>
            <p class="muted">{user().role}</p>
            <p>{user().bio}</p>
            <p class="muted">
              latest(): {latest(user).name}（コミット前の値を覗く。autocomplete 向き）
            </p>
          </article>
        </Loading>
      </Errored>
    </main>
  );
}
