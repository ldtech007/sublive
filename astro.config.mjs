import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Sitemap <lastmod> from guide frontmatter `updated` (P1-4).
// English guide src/content/guides/<slug>.md -> /guides/<slug>/
// Translated guide src/content/guides/<lang>/<slug>.md -> /<lang>/guides/<slug>/
// Homepage (every locale) -> the most recent guide `updated` date.
function buildLastmod(siteUrl) {
  const map = new Map();
  const root = path.dirname(fileURLToPath(import.meta.url));
  const guidesDir = path.join(root, 'src', 'content', 'guides');
  let latest = '';
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) { walk(full); continue; }
      if (!entry.name.endsWith('.md')) continue;
      const text = fs.readFileSync(full, 'utf8');
      const m = text.match(/^updated:\s*"([^"]+)"/m);
      if (!m) continue;
      const date = m[1];
      if (date > latest) latest = date;
      const rel = path.relative(guidesDir, full).replace(/\.md$/, '').split(path.sep);
      const urlPath = rel.length === 1
        ? `/guides/${rel[0]}/`
        : `/${rel[0]}/guides/${rel[1]}/`;
      map.set(`${siteUrl}${urlPath}`, date);
    }
  };
  walk(guidesDir);
  return { map, latest };
}

const SITE_URL = 'https://sublive.ldtiger.com';
const { map: LASTMOD, latest: LATEST_UPDATED } = buildLastmod(SITE_URL);

// Static output, no adapter: Cloudflare Pages serves the built dist/ directly.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  integrations: [sitemap({
    serialize(item) {
      const url = item.url.endsWith('/') ? item.url : `${item.url}/`;
      const pathAfterSite = url.slice(SITE_URL.length);
      const isHomepage = /^\/([a-z-]+\/)?$/.test(pathAfterSite);
      const date = LASTMOD.get(url)
        ?? (isHomepage ? LATEST_UPDATED : undefined);
      if (date) item.lastmod = date;
      return item;
    },
  })],
});
