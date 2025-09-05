import type { Signal } from "@preact/signals";

interface TableProps {
  count: Signal<number>;
}

export default function Table(props: TableProps) {
  return (
    <>
      <h2>RECENT BATCHES</h2>
      <table>
        <tr>
          <td>Name</td>
          <td>Age</td>
          <td>Pronouns</td>
        </tr>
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
      </table>
    </>
  );
}
