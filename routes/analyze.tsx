import { define } from "../utils.ts";
import { Analyze } from "../components/icons/index.tsx";
import { Button } from "../components/Button.tsx";

export default define.page(() => {
  return (
    <>
      <article
        id="analyze"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold flex items-center gap-1">
          <Analyze />
          ANALYZE
        </h2>
        <p class="my-4">
          Analyze all previous imported data. This will compute trends and
          improve predictions.
        </p>
        <Button>
          <Analyze />
          ANALYZE
        </Button>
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
