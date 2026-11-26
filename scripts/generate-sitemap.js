/**
 * Generates public/sitemap.xml and updates the Sitemap line in public/robots.txt.
 * Runs automatically before every `npm run build` (the "prebuild" script), or manually:
 *   npm run sitemap
 *
 * The site URL comes from VITE_SITE_URL (in .env / .env.production or the environment).
 * Only published projects (title + valid category), visible playground experiments and
 * non-draft journal posts are included.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, projectCategories } from '../src/data/projects.js';
import { posts } from '../src/data/journal.js';
import { navigation } from '../src/config/navigation.config.js';
import { experiments } from '../src/data/playground.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

function readEnvUrl() {
  if (process.env.VITE_SITE_URL) return process.env.VITE_SITE_URL;
  for (const file of ['.env.production.local', '.env.production', '.env.local', '.env']) {
    const path = resolve(root, file);
    if (!existsSync(path)) continue;
    const match = readFileSync(path, 'utf8').match(/^\s*VITE_SITE_URL\s*=\s*["']?([^"'\r\n]+)["']?\s*$/m);
    if (match && match[1].trim()) return match[1].trim();
  }
  return 'https://example.com';
}

const isFilled = (v) => typeof v === 'string' && v.trim().length > 0 && !/^todo\b/i.test(v.trim());
const validCategories = new Set(projectCategories.map((c) => c.id).filter((id) => id !== 'all'));

const site = readEnvUrl().replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);

const urls = [
  ...navigation.map((n) => ({ loc: n.path, priority: n.path === '/' ? '1.0' : '0.8' })),
  ...projects
    .filter((p) => isFilled(p.title) && [].concat(p.category).some((c) => validCategories.has(c)))
    .map((p) => ({ loc: `/projects/${p.slug}`, priority: '0.7' })),
  ...experiments
    .filter((e) => e.show && isFilled(e.title) && isFilled(e.slug))
    .map((e) => ({ loc: `/playground/${e.slug}`, priority: '0.6' })),
  ...posts
    .filter((p) => !p.draft && isFilled(p.title) && isFilled(p.slug))
    .map((p) => ({ loc: `/journal/${p.slug}`, priority: '0.6', lastmod: p.date })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${site}${u.loc}</loc>
    <lastmod>${u.lastmod ?? today}</lastmod>
    <priority>${u.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

writeFileSync(resolve(root, 'public/sitemap.xml'), xml);

const robotsPath = resolve(root, 'public/robots.txt');
const robots = `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`;
writeFileSync(robotsPath, robots);

console.log(`sitemap: ${urls.length} URLs for ${site}${site.includes('example.com') ? '  (set VITE_SITE_URL in .env for your real domain)' : ''}`);
