import type { Signal } from "@preact/signals";

interface DataGraphProps {
  count: Signal<number>;
}

export default function DataGraph(props: DataGraphProps) {
  return (
    <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
      <h3 class="text-xl font-bold">GRAPH</h3>
      <table class="w-full p-2 my-2 rounded-md shadow-md bg-white border border-gray-200 border-separate border-spacing-2 table-auto [&_:is(th,td)]:text-left [&_:is(th)]:border-b [&_:is(th)]:border-gray-300">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Pronouns</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Gabriel</td>
            <td>13</td>
            <td>he/him</td>
          </tr>
          <tr>
            <td>Elva</td>
            <td>8</td>
            <td>she/her</td>
          </tr>
          <tr>
            <td>Freida</td>
            <td>5</td>
            <td>she/her</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
