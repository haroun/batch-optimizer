import { define } from "../utils.ts";
import { Predict } from "../components/icons/index.tsx";
import { Button } from "../components/Button.tsx";

export default define.page(() => {
  return (
    <>
      <article
        id="predict"
        class="col-span-full p-8 mb-4 bg-white border border-gray-200 rounded-md shadow-md"
      >
        <h2 class="text-4xl font-bold flex items-center gap-1">
          <Predict />
          PREDICT
        </h2>
        <p class="my-4">
          Predict suggests updates to input parameters to maximize the output
          score index.
        </p>
        <p class="my-4">
          Once you run a batch with the prediction, please import the data again
          to validate the result and improve the model.
        </p>
        <Button>
          <Predict />
          PREDICT
        </Button>

        <hr class="my-8 border-dashed border-stone-200" />

        <div class="p-4 mb-4 bg-stone-100 border border-gray-200 rounded-md shadow-md">
          <h3 class="text-xl font-bold">ACCURACY</h3>
          <section
            id="chart"
            class="p-8 pt-10 my-2 min-h-96 rounded-md shadow-md bg-white border border-gray-200"
          >
          </section>
        </div>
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
