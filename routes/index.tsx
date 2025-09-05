import { useSignal } from "@preact/signals";
import { Head } from "fresh/runtime";
import { define } from "../utils.ts";
import Table from "../islands/Table.tsx";

export default define.page(function Home(ctx) {
  const count = useSignal(3);

  console.log("Shared value " + ctx.state.shared);

  return (
    <article class="col-span-full p-8 bg-white border border-gray-200 rounded-md shadow-md">
      <Head>
        <title>BATCH OPTIMIZER</title>
      </Head>
      <h2 class="text-4xl font-bold">VIEW</h2>
      <p class="my-4">
        <code class="mx-2">./routes/index.tsx</code> file, and refresh.
      </p>
      <Table count={count} />
    </article>
  );
});
