import type { Signal } from "@preact/signals";
import { IS_BROWSER } from "fresh/runtime";

interface DataTableProps {
  data: Signal<Map<string, any>>;
}

export default function DataTable(props: DataTableProps) {
  const iterator = props.data.value.values();
  const keys: Set<string> = iterator.reduce(
    (acc, batch) => acc.union(new Set([...Object.keys(batch)])),
    new Set(),
  );

  return (
    <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
      <h3 class="text-xl font-bold">RECENT BATCHES</h3>
      <table class="w-full p-2 my-2 rounded-md shadow-md bg-white border border-gray-200 border-separate border-spacing-2 table-auto [&_:is(th,td)]:text-left [&_:is(th)]:border-b [&_:is(th)]:border-gray-300">
        <thead>
          <tr>
            {[...keys.values()].map((key) => <th>{key}</th>)}
          </tr>
        </thead>
        <tbody>
          {[...props.data.value.values()].map((batch) => (
            <tr>
              {[...keys.values()].map((key) => <td>{batch[key] ?? ""}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
