import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import markdoc from "@astrojs/markdoc";
import svelte from "@astrojs/svelte";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://vlad-fedorenko-93.github.io",

  build: {
    format: "directory",
  },

  integrations: [
    react(),
    markdoc({}),
    svelte(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
