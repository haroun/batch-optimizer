import type { ComponentChildren } from "preact";

export interface HeaderProps {
  children?: ComponentChildren;
  class?: string;
}

export function Header(props: HeaderProps) {
  return (
    <header
      class={`${props.class || ""}`}
    >
      <h1 class="col-span-12 justify-self-start">
        <a
          class="text-sm font-bold"
          href="/"
          title="BATCH OPTIMIZER"
          tabindex={0}
        >
          BATCH OPTIMIZER
        </a>
      </h1>
      {props.children}
    </header>
  );
}
