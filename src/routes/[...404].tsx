import { Title } from '@solidjs/meta';
import type { RouteDefinition } from '@solidjs/router';
import { httpStatus } from '@solidjs/web';

export const route = {
  preload: () => httpStatus(404),
} satisfies RouteDefinition;

export default function NotFound() {
  return (
    <main class="page">
      <Title>Not Found - Solid 2.0 RC Lab</Title>
      <h1>Page Not Found</h1>
      <p>
        <a href="/">Overview</a> に戻る
      </p>
    </main>
  );
}
