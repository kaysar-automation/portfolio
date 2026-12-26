import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { existsSync, readFileSync } from 'node:fs';

// Works with a github.io project URL AND a custom domain.
// - Custom domain: create public/CNAME containing your domain (e.g. www.example.com).
// - Otherwise the GitHub Actions workflow sets SITE and BASE automatically.
let site = process.env.SITE || 'http://localhost:4321';
let base = process.env.BASE || '/';
if (existsSync('public/CNAME')) {
  const d = readFileSync('public/CNAME', 'utf8').trim();
  if (d) { site = `https://${d}`; base = '/'; }
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
});
