import { Title } from '@solidjs/meta';
import { For, Loading } from 'solid-js';
import { env } from 'virtual:env/client';
import { Router } from './router';
import './App.css';

const links = [
  { href: '/', label: 'Overview' },
  { href: '/async', label: 'Async' },
  { href: '/reveal', label: 'Reveal' },
  { href: '/todos', label: 'Optimistic' },
  { href: '/stores', label: 'Stores' },
  { href: '/effects', label: 'Effects' },
  { href: '/users', label: 'Server' },
] as const;

export default function App() {
  return (
    <Router>
      {(props) => (
        <>
          <Title>{env.VITE_APP_NAME}</Title>
          <header class="site-header">
            <a class="site-brand" href="/">
              Solid 2.0 RC Lab
            </a>
            <nav class="site-nav" aria-label="Demos">
              <For each={links}>{(link) => <a href={link.href}>{link.label}</a>}</For>
            </nav>
          </header>
          <Loading fallback={<main class="page">Loading…</main>}>
            {props.children}
          </Loading>
        </>
      )}
    </Router>
  );
}
