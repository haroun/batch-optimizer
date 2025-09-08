import { defineConfig } from "vite";
import { fresh } from "@fresh/plugin-vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [fresh(), tailwindcss()],
  https: {
    key: await Deno.readTextFile("./localhost.key"),
    cert: await Deno.readTextFile("./localhost.crt"),
  },
});
