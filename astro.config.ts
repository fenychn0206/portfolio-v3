// @ts-check
import { unified } from "@astrojs/markdown-remark";
import svelte from "@astrojs/svelte";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import rehypeExternalLinks from "./src/plugins/rehype-external-links";

// https://astro.build/config
export default defineConfig({
  trailingSlash: "never",
  integrations: [svelte()],
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeExternalLinks]
    })
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
