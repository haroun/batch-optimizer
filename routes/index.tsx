import { useSignal } from "@preact/signals";
import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import DataGraph from "../islands/DataGraph.tsx";
import DataTable from "../islands/DataTable.tsx";

export default define.page(function Home(ctx) {
  const count = useSignal(3);

  console.log("Shared value " + ctx.state.shared);

  return (
    <>
      <article
        id="view"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold">VIEW</h2>
        <p class="my-4">
          <code class="mx-2">./routes/index.tsx</code> file, and refresh.
        </p>
        <DataGraph count={count} />
        <DataTable count={count} />
        <a
          class="text-right text-sm text-stone-300"
          href="#top"
          title="Back to top"
        >
          top
        </a>
      </article>
      <article
        id="analyze"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold">ANALYZE</h2>
        <p class="my-4">
          <code class="mx-2">./routes/index.tsx</code> file, and refresh.
        </p>
        <a
          class="text-right text-sm text-stone-300"
          href="#top"
          title="Back to top"
        >
          top
        </a>
      </article>
      <article
        id="predict"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold">PREDICT</h2>
        <p class="my-4">
          <code class="mx-2">./routes/index.tsx</code> file, and refresh.
        </p>
        <a
          class="text-right text-sm text-stone-300"
          href="#top"
          title="Back to top"
        >
          top
        </a>
      </article>
    </>
  );
});
