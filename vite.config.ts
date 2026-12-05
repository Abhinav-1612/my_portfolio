// @lovable.dev/vite-tanstack-config already includes the app's React, Tailwind,
// router, and path-alias plugins. Disable Nitro for the static GitHub Pages build.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    spa: {
      enabled: true,
      prerender: { outputPath: "/_shell.html" },
    },
  },
  nitro: false,
  vite: {
    base: process.env.GITHUB_ACTIONS === "true" ? "/my_portfolio/" : "/",
  },
});
