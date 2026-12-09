import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  // TODO: change to the real website address once the domain is ready.
  // Used for canonical URLs, social share previews and sitemap.xml.
  site: "https://dsmart-vapi.netlify.app",
  // Clean URLs like /products/ajwa-khajur (no trailing slash)
  trailingSlash: "never",
  build: { format: "file" },
  integrations: [sitemap()],
});
