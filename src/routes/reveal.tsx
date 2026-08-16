import { Title } from '@solidjs/meta';
import { For, Loading, Reveal, createMemo, createSignal } from 'solid-js';

import Note from '../components/Note';
import { fetchPanel } from '../lib/profiles';

type Order = 'sequential' | 'together' | 'natural';

const orders: Order[] = ['sequential', 'together', 'natural'];

export default function RevealPage() {
  const [order, setOrder] = createSignal<Order>('sequential');
  const [nonce, setNonce] = createSignal(0);

  const header = createMemo(() => {
    nonce();
    return fetchPanel('Header', 400);
  });
  const cardA = createMemo(() => {
    nonce();
    return fetchPanel('Card A', 900);
  });
  const cardB = createMemo(() => {
    nonce();
    return fetchPanel('Card B', 600);
  });
  const cardC = createMemo(() => {
    nonce();
    return fetchPanel('Card C', 1200);
  });
  const footer = createMemo(() => {
    nonce();
    return fetchPanel('Footer', 500);
  });

  return (
    <main class="page">
      <Title>Reveal - Solid 2.0 RC Lab</Title>
      <p class="eyebrow">SuspenseList の代わり</p>
      <h1>Reveal coordinates Loading</h1>
      <Note apis="Reveal · Loading">
        外側は sequential。内側のカード群は下の order で動く。Reload すると遅延の差が分かる。
      </Note>

      <div class="toolbar">
        <For each={orders}>
          {(next) => (
            <button
              type="button"
              class={{ active: order() === next }}
              onClick={() => setOrder(next)}
            >
              {next}
            </button>
          )}
        </For>
        <button type="button" onClick={() => setNonce((n) => n + 1)}>
          Reload
        </button>
      </div>

      <Reveal>
        <Loading fallback={<div class="panel skeleton">Header…</div>}>
          <section class="panel">{header()}</section>
        </Loading>
        <Reveal order={order()}>
          <Loading fallback={<div class="panel skeleton">Card A…</div>}>
            <section class="panel">{cardA()}</section>
          </Loading>
          <Loading fallback={<div class="panel skeleton">Card B…</div>}>
            <section class="panel">{cardB()}</section>
          </Loading>
          <Loading fallback={<div class="panel skeleton">Card C…</div>}>
            <section class="panel">{cardC()}</section>
          </Loading>
        </Reveal>
        <Loading fallback={<div class="panel skeleton">Footer…</div>}>
          <section class="panel">{footer()}</section>
        </Loading>
      </Reveal>
    </main>
  );
}
