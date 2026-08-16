import type { ParentProps } from 'solid-js';

export default function Note(props: ParentProps<{ apis: string }>) {
  return (
    <aside class="note">
      <p class="note-apis">{props.apis}</p>
      <div>{props.children}</div>
    </aside>
  );
}
