import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.ryvoka.com",
  trailingSlash: "never",
  integrations: [sitemap()],
});
