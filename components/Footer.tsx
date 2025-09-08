import type { ComponentChildren } from "preact";

export interface FooterProps {
  children?: ComponentChildren;
  class?: string;
}

export function Footer(props: FooterProps) {
  return (
    <footer
      class={`${props.class || ""}`}
    >
      {props.children || ""}
      <small class="col-span-12 justify-self-end align-self-end text-stone-300">
        © {new Date().getFullYear()} haroun
      </small>
    </footer>
  );
}
