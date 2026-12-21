import fs from 'node:fs';
import path from 'node:path';
import { MATH_TOOLS } from '../src/data/toolsCatalog';
import { MATH_CATEGORIES } from '../src/data/categoriesCatalog';
import { COUNTRIES_CATALOG } from '../src/data/countriesCatalog';

const BASE_URL = 'https://rajmathbox.online';
const TODAY = new Date().toISOString().split('T')[0];

interface SitemapEntry {
  loc: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const entries: SitemapEntry[] = [
  { loc: `${BASE_URL}/`, changefreq: 'weekly', priority: '1.0' },
  { loc: `${BASE_URL}/tools`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${BASE_URL}/categories`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${BASE_URL}/countries`, changefreq: 'weekly', priority: '0.8' },
  ...MATH_TOOLS.map((tool) => ({
    loc: `${BASE_URL}/tools/${tool.slug}`,
    changefreq: 'monthly' as const,
    priority: '0.9',
  })),
  ...MATH_CATEGORIES.map((cat) => ({
    loc: `${BASE_URL}/categories/${cat.slug}`,
    changefreq: 'monthly' as const,
    priority: '0.8',
  })),
  ...COUNTRIES_CATALOG.map((country) => ({
    loc: `${BASE_URL}/country/${country.slug}/`,
    changefreq: 'monthly' as const,
    priority: '0.7',
  })),
  { loc: `${BASE_URL}/about`, changefreq: 'monthly', priority: '0.5' },
  { loc: `${BASE_URL}/contact`, changefreq: 'monthly', priority: '0.5' },
  { loc: `${BASE_URL}/privacy-policy`, changefreq: 'monthly', priority: '0.4' },
  { loc: `${BASE_URL}/terms-and-conditions`, changefreq: 'monthly', priority: '0.4' },
  { loc: `${BASE_URL}/disclaimer`, changefreq: 'monthly', priority: '0.4' },
];

// Deduplicate while preserving order
const seen = new Set<string>();
const uniqueEntries = entries.filter((e) => {
  if (seen.has(e.loc)) return false;
  seen.add(e.loc);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });
const outPath = path.join(publicDir, 'sitemap.xml');
fs.writeFileSync(outPath, xml, 'utf8');
console.log(`Generated sitemap.xml with ${uniqueEntries.length} valid routes at ${outPath}`);
