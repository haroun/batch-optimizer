import type { ComponentChildren } from "preact";
import { Button } from "../components/Button.tsx";
import { Analyze } from "../components/icons/Analyze.tsx";
import { Import } from "../components/icons/Import.tsx";
import { Predict } from "../components/icons/Predict.tsx";
import { View } from "../components/icons/View.tsx";

export interface NavProps {
  class?: string;
}

export function Nav(props: NavProps) {
  return (
    <nav
      class={`${props.class || ""}`}
    >
      <ul class="col-span-full">
        <li class="px-1 my-1">
          <a
            href="/"
            title="VIEW"
            tabindex={0}
            class="p-1 flex items-center gap-1 rounded-sm aria-[current=page]:bg-white transition-colors hover:bg-white hover:px-2 focus:bg-white focus:px-2"
          >
            <View />
            VIEW
          </a>
        </li>
        <li class="px-1 my-1">
          <a
            href="/analyze"
            title="ANALYZE"
            tabindex={0}
            class="p-1 flex items-center gap-1 rounded-sm aria-[current=page]:bg-white transition-colors hover:bg-white hover:px-2 focus:bg-white focus:px-2"
          >
            <Analyze />
            ANALYZE
          </a>
        </li>
        <li class="px-1 my-1">
          <a
            href="/predict"
            title="PREDICT"
            tabindex={0}
            class="p-1 flex items-center gap-1 rounded-sm aria-[current=page]:bg-white transition-colors hover:bg-white hover:px-2 focus:bg-white focus:px-2"
          >
            <Predict />
            PREDICT
          </a>
        </li>
        <hr class="my-8 border-dashed border-stone-200" />
        <li class="my-2">
          <Button>
            <Import />
            UPLOAD
          </Button>
        </li>
      </ul>
    </nav>
  );
}
