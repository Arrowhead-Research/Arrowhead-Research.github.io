import { defineConfig } from "astro/config";

import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://arrowheadresearch.org",
  output: "static",
  outDir: "./out",
  trailingSlash: "always",
  integrations: [mdx()],
  vite: { plugins: [tailwindcss()] },
});
