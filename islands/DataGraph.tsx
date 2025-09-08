import type { Signal } from "@preact/signals";
import { IS_BROWSER } from "fresh/runtime";
import "chartist/dist/index.css";
import { AutoScaleAxis, easings, LineChart } from "chartist";

interface DataGraphProps {
  data: Signal<Map<string, any>>;
  show: Signal<string[]>;
}

export default function DataGraph(props: DataGraphProps) {
  if (!IS_BROWSER) {
    return (
      <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
        <h3 class="text-xl font-bold">GRAPH</h3>
        <div
          id="chart"
          class="p-8 pt-10 my-2 min-h-96 rounded-md shadow-md bg-white border border-gray-200"
        >
        </div>
      </div>
    );
  }

  const show = props.show.value || ["output"];
  const chart = new LineChart(
    "#chart",
    {
      labels: [...props.data.value.keys()],
      series: show.map(
        (column) =>
          [...props.data.value.values()].map((batch) => batch[column] ?? null),
      ),
    },
    {
      showArea: true,
      showPoint: false,
      fullWidth: true,
      height: "350px",
      axisX: {
        type: AutoScaleAxis,
        onlyInteger: true,
      },
    },
  );

  chart.on("draw", (data) => {
    if (data.type === "line" || data.type === "area") {
      data.element.animate({
        d: {
          begin: 2000 * data.index,
          dur: 2000,
          from: data.path
            .clone()
            .scale(1, 0)
            .translate(0, data.chartRect.height())
            .stringify(),
          to: data.path.clone().stringify(),
          easing: easings.easeOutQuint,
        },
      });
    }
  });

  return (
    <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
      <h3 class="text-xl font-bold">GRAPH</h3>
      <div
        id="chart"
        class="p-8 pt-10 my-2 min-h-96 rounded-md shadow-md bg-white border border-gray-200"
      >
      </div>
    </div>
  );
}
