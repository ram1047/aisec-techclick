// Static Site Generator for aisec.techclick.in — TechClick AI Security Academy
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { COURSES } from '../src/data/courses.mjs';
import { buildHomePage } from '../src/pages/home.mjs';
import { buildCoursesCatalogPage, buildCourseDetailPage, buildSyllabusHubPage } from '../src/pages/courses.mjs';
import { buildCertificationsPage } from '../src/pages/certifications.mjs';
import { PHASE_STUBS, buildStubPage, buildEnquiryPage, buildNotFoundPage } from '../src/pages/stubs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(s, d);
    } else {
      fs.copyFileSync(s, d);
    }
  }
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '');
  const outFile = clean.endsWith('.html')
    ? path.join(DIST, clean)
    : path.join(DIST, clean, 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf8');
}

// 1. Clean dist & copy static public assets
fs.rmSync(DIST, { recursive: true, force: true });
copyDir(PUBLIC, DIST);

// 2. Copy shared CSS & JS assets
const assetsDir = path.join(DIST, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src', 'styles', 'design-system.css'), path.join(assetsDir, 'design-system.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'theme-init.js'), path.join(assetsDir, 'theme-init.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'app.js'), path.join(assetsDir, 'app.js'));

// 3. Build all Phase 1 pages + safe navigation stubs
const builtRoutes = [];

const register = (route, html, indexable = true) => {
  writeRoute(route, html);
  if (indexable) builtRoutes.push(route);
};

register('/', buildHomePage());
register('/courses/', buildCoursesCatalogPage());
for (const course of COURSES) {
  register(`/courses/${course.slug}/`, buildCourseDetailPage(course));
}
register('/syllabus/', buildSyllabusHubPage());
register('/certifications/', buildCertificationsPage());
register('/enquiry/', buildEnquiryPage());

for (const stub of PHASE_STUBS) {
  register(stub.path, buildStubPage(stub));
}

register('/404.html', buildNotFoundPage(), false);

// 4. Generate sitemap.xml & robots.txt
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${builtRoutes
  .map((r) => `  <url><loc>${SITE.baseUrl}${r}</loc><lastmod>${today}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.baseUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');

console.log(`Built ${builtRoutes.length} routes + 404.html + sitemap.xml + robots.txt into dist/`);
