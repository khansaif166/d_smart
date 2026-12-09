import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // The live website address. Used for canonical URLs, WhatsApp/social share previews and sitemap.xml.
  site: "https://d-smart.pages.dev",
  // Clean URLs like /products/ajwa-khajur (no trailing slash)
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
});
