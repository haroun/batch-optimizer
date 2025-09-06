import type { ComponentChildren } from "preact";
import { Button } from "../components/Button.tsx";

export interface NavProps {
  class?: string;
}

export function Nav(props: NavProps) {
  return (
    <nav
      class={`${props.class || ""}`}
    >
      <ul class="col-span-full">
        <li class="hover:px-1 hover:bg-white rounded-sm">
          <Button tabindex={0}>UPLOAD</Button>
        </li>
        <li class="hover:px-1 hover:bg-white rounded-sm">
          <a href="/#view" title="VIEW" tabindex={0}>VIEW</a>
        </li>
        <li class="hover:px-1 hover:bg-white rounded-sm">
          <a href="/#analyze" title="ANALYZE" tabindex={0}>ANALYZE</a>
        </li>
        <li class="hover:px-1 hover:bg-white rounded-sm">
          <a href="/#predict" title="PREDICT" tabindex={0}>PREDICT</a>
        </li>
      </ul>
    </nav>
  );
}
