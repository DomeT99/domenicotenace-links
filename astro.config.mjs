// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Single source for the canonical/OG/sitemap URL. Must stay in sync with
  // the hardcoded public/sitemap.xml and public/robots.txt.
  site: "https://links.domenicotenace.dev/",
});
