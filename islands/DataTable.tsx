import type { Signal } from "@preact/signals";
import { IS_BROWSER } from "fresh/runtime";

interface DataTableProps {
  data: Signal<Map<string, any>>;
}

export default function DataTable(props: DataTableProps) {
  const title = "#";

  const iterator = props.data.value.values();
  const keys: Set<string> = iterator.reduce(
    (acc, batch) => acc.union(new Set([...Object.keys(batch)])),
    new Set([title]),
  );

  return (
    <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
      <h3 class="text-xl font-bold">RECENT BATCHES</h3>
      <section class="px-8 py-2 my-2 rounded-md shadow-md bg-white border border-gray-200">
        <table class="w-full table-auto">
          <thead>
            <tr>
              {[...keys.values()].map((key) => (
                <th class="py-3 text-left border-b border-gray-300">
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[...props.data.value.entries()].map(([index, batch]) => (
              <tr>
                {[...keys.values()].map((key) => (
                  <td class="py-3 border-t border-gray-100">
                    {key === title ? index : batch[key] ?? ""}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
