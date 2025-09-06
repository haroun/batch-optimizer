import { define } from "../utils.ts";
import { Header } from "../components/Header.tsx";
import { Footer } from "../components/Footer.tsx";
import { Nav } from "../components/Nav.tsx";

export default define.page(function App({ Component }) {
  return (
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>BATCH OPTIMIZER</title>
      </head>
      <body class="grid grid-cols-12 grid-rows-[auto_1fr] gap-4 p-2 min-h-screen font-mono bg-stone-100 text-gray-600">
        <a href="#content" class="absolute -top-12 focus:top-0">
          Skip to main content
        </a>
        <Header class="grid grid-cols-subgrid col-span-full" />
        <Nav class="grid grid-cols-subgrid col-span-2" />
        <main id="content" class="grid grid-cols-subgrid col-span-10">
          <Component />
        </main>
        <Footer class="grid grid-cols-subgrid col-span-full" />
      </body>
    </html>
  );
});
