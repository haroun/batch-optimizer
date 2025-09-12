import { define } from "../utils.ts";
import { Analyze, Import } from "../components/icons/index.tsx";
import { Button } from "../components/Button.tsx";

export const handler = define.handlers({
  async GET(ctx) {
    return { data: { message: null } };
  },
  async POST(ctx) {
    const form = await ctx.req.formData();
    const file = form.get("my-file") as File;

    if (!file) {
      return { data: { message: "Please try again" } };
    }

    const name = file.name;
    const contents = await file.text();

    console.log(contents);

    return { data: { message: `${name} uploaded!` } };
  },
});

export default define.page<typeof handler>((props) => {
  const { message } = props.data;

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
          Import new data to be analyzed.
        </p>
        <section>
          <form method="post" encType="multipart/form-data">
            <div class="px-2 py-8 my-2 border-2 border-gray-300 border-dotted rounded-sm bg-white focus:bg-gray-50 hover:bg-gray-50 transition-colors w-full text-center hover:cursor-pointer grid justify-center items-center">
              <input
                type="file"
                name="my-file"
                class=" file:mr-4 file:rounded-sm file:border-0 file:bg-gray-100 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-gray-700 hover:file:bg-gray-200"
                accept="text/csv"
              />
            </div>
            <Button type="submit">
              <Import />
              UPLOAD
            </Button>
          </form>
          {message ? <p>{message}</p> : null}
        </section>

        <hr class="my-8 border-dashed border-stone-200" />

        <p class="my-4">
          Analyze all previous imported data.
        </p>
        <p class="my-4">
          This will compute trends and improve predictions.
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
