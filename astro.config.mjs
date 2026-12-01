import { defineConfig } from 'astro/config';

// Static output, no adapter: Cloudflare Pages serves the built dist/ directly.
export default defineConfig({
  site: 'https://sublive.ldtiger.com',
  output: 'static',
});
