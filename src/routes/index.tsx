import { Title } from '@solidjs/meta';
import { For } from 'solid-js';

const demos = [
  {
    href: '/async',
    title: 'Async in the graph',
    apis: 'createMemo · Loading · isPending · Errored · latest',
    body: 'Promise を返すのは普通の memo。createResource はもうない。',
  },
  {
    href: '/reveal',
    title: 'Reveal order',
    apis: 'Reveal · Loading',
    body: '兄弟 Loading の表示順を sequential / together / natural で調整する。',
  },
  {
    href: '/todos',
    title: 'Optimistic mutations',
    apis: 'action · createOptimisticStore · refresh',
    body: 'yield で待つ generator action。飛行中の書き込みはすぐ見える。',
  },
  {
    href: '/stores',
    title: 'Draft-first stores',
    apis: 'createStore · createProjection · Repeat',
    body: 'setter が draft を渡す。produce は標準動作になった。',
  },
  {
    href: '/effects',
    title: 'Effects & batching',
    apis: 'createEffect(compute, apply) · onSettled · flush',
    body: 'effect は追跡と副作用を分離。書き込みはマイクロタスクでまとまる。',
  },
  {
    href: '/users',
    title: 'Server functions',
    apis: '"use server" · query · action · session',
    body: 'typed RPC がコアに入った。フォーム POST は hydration 前でも動く。',
  },
];

export default function Home() {
  return (
    <main class="page">
      <Title>Overview - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">Solid 2.0 RC · The Big Reveal</p>
      <h1>Async はグラフの性質</h1>
      <p class="lede">
        2.0 は非同期を特別な primitive にしない。計算が Promise を返せば、下流はそれを値として読む。
        このラボは公式 fullstack テンプレート（start mode + SSR）の上に、RC の新 API をページ単位で置いている。
      </p>
      <ul class="cards">
        <For each={demos}>
          {(demo) => (
            <li>
              <a class="card" href={demo.href}>
                <h2>{demo.title}</h2>
                <p class="card-apis">{demo.apis}</p>
                <p>{demo.body}</p>
              </a>
            </li>
          )}
        </For>
      </ul>
      <p class="muted">
        ドキュメント:{' '}
        <a href="https://v2.solidjs.com" target="_blank" rel="noopener noreferrer">
          v2.solidjs.com
        </a>
        {' · '}
        <a
          href="https://www.solidjs.com/blog/solid-2-0-rc-the-big-reveal"
          target="_blank"
          rel="noopener noreferrer"
        >
          RC announcement
        </a>
      </p>
    </main>
  );
}
