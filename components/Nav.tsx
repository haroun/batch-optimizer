import type { ComponentChildren } from "preact";

export interface NavProps {
  class?: string;
}

export function Nav(props: NavProps) {
  return (
    <nav
      class={`${props.class || ""}`}
    >
      <ul>
        <li>UPLOAD</li>
        <li>ANALYZE</li>
        <li>VIEW</li>
        <li>PREDICT</li>
      </ul>
    </nav>
  );
}
