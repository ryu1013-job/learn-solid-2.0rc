# Solid 2.0 RC Lab

[Solid 2.0 RC](https://www.solidjs.com/blog/solid-2-0-rc-the-big-reveal) の新機能を、公式 fullstack テンプレート（start mode + streaming SSR）の上で触るデモです。

軸はひとつです。**async はリアクティブグラフの性質**であり、別 primitive ではない。

## 動かす

Node.js 22+ を想定しています。

```bash
cp .env.example .env
pnpm install   # lockfile は pnpm。npm なら npm install --legacy-peer-deps
pnpm dev
```

<http://localhost:3000> がラボの入口です。`.env.example` の `SESSION_SECRET` はローカル用です。本番では `openssl rand -base64 32` で作り直してください。

## ページと API

| パス | 見どころ |
| --- | --- |
| `/` | 全体像 |
| `/async` | `createMemo` が Promise を返す。`Loading` / `isPending` / `Errored` / `latest` |
| `/reveal` | `Reveal` が兄弟 `Loading` の表示順を調整する（sequential / together / natural） |
| `/todos` | `action` generator + `createOptimisticStore` + `refresh` |
| `/stores` | draft-first `createStore`、`createProjection`、`Repeat` |
| `/effects` | `createEffect(compute, apply)`、`onSettled`、`flush()` |
| `/users` | `"use server"` + `query`/`action` + session cookie + single-flight rename |
| `/api/users` | ファイルシステム API ルート |

1.x で消えたものと対応:

- `createResource` → async memo
- `Suspense` / `ErrorBoundary` / `SuspenseList` → `Loading` / `Errored` / `Reveal`
- `batch` → デフォルトの microtask batching + `flush()`
- `startTransition` → グラフが保持する consistent state + optimistic APIs
- `produce` → store setter の標準動作
- `onMount` → `onSettled`
- SolidStart → `@solidjs/vite-plugin` の `start` mode

## 構成

公式 `create-solid --solid -t fullstack` と同じ土台です。

- `src/App.tsx` — ルーターとサイトレイアウト。ページは `src/routes`
- `src/lib/users.ts` — `'use server'` のデータ層
- `src/server/db.ts` — `server-only` の in-memory DB
- `src/server/session.ts` — 署名付き cookie セッション
- `vite.config.ts` — start mode、SSR、server functions、file-system routing

## スクリプト

- `pnpm dev` — streaming SSR の開発サーバー
- `pnpm build` — `dist/client` と `dist/server`
- `pnpm start` — 本番ハンドラ（`server.js`）
- `pnpm test` — Counter（`flush()` が必要な例）と session スイート

プレビュードキュメント: [v2.solidjs.com](https://v2.solidjs.com)
