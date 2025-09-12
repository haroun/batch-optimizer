import { Signal, useSignal } from "@preact/signals";
import { define } from "../utils.ts";
import { View } from "../components/icons/View.tsx";
import DataGraph from "../islands/DataGraph.tsx";
import DataTable from "../islands/DataTable.tsx";

export default define.page((ctx) => {
  const data: Signal<Map<string, object>> = useSignal(
    new Map([
      ["#39", {
        input1: 40,
        input2: 58,
        input3: 2,
        input4: 33,
        input5: 89,
        output: 72,
      }],
      ["#40", {
        input1: 42,
        input2: 59,
        input3: 3,
        input4: 34,
        input5: 87,
        output: 80,
      }],
      ["#41", {
        input1: 41,
        input2: 58,
        input3: 3,
        input4: 34,
        input5: 87,
        output: 78,
      }],
      ["#42", {
        input1: 41,
        input2: 57,
        input3: 2,
        input4: 33,
        input5: 86,
        output: 76,
      }],
      ["#43", {
        input1: 41,
        input2: 57,
        input3: 3,
        input4: 34,
        input5: 86,
        output: 85,
      }],
      ["#44", {
        input1: 41,
        input2: 57,
        input3: 3,
        input4: 34,
        input5: 93,
        output: 86,
      }],
    ]),
  );

  console.log("Shared value " + ctx.state.shared);

  return (
    <>
      <article
        id="view"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold flex items-center gap-1">
          <View />
          VIEW
        </h2>
        <p class="my-4">
          View the output index score over time and the last batches.
        </p>
        <p class="my-4">
          You can monitor the output index score trends.
        </p>
        <DataGraph data={data} show={["output"]} />
        <DataTable data={data} />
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
