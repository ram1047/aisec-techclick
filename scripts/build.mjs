// Full Production Static Site Generator for aisec.techclick.in — TechClick AI Security & AI Adoption Academy
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { COURSES } from '../src/data/courses.mjs';
import { LABS } from '../src/data/labs.mjs';
import { SIMULATORS_HUB } from '../src/data/simulators-hub.mjs';
import { INFOGRAPHICS_V2 } from '../src/data/infographics-v2.mjs';
import { CHEATSHEETS } from '../src/data/cheatsheets.mjs';
import { BLOGS_AIWORK } from '../src/data/blogs-aiwork.mjs';
import { BLOGS_PART_1 } from '../src/data/blogs-1.mjs';
import { BLOGS_PART_2 } from '../src/data/blogs-2.mjs';
import { BLOGS_PART_3 } from '../src/data/blogs-3.mjs';

import { buildHomePage } from '../src/pages/home.mjs';
import { buildCoursesCatalogPage, buildCourseDetailPage, buildSyllabusHubPage } from '../src/pages/courses.mjs';
import { buildCertificationsPage } from '../src/pages/certifications.mjs';
import { buildSimulatorPage } from '../src/pages/simulators.mjs';
import { buildSimulatorsHubPage, buildSimulatorDetailPage } from '../src/pages/simulators-hub.mjs';
import { buildLabsHubPage, buildLabDetailPage } from '../src/pages/labs.mjs';
import { buildRoadmapsPage } from '../src/pages/roadmaps.mjs';
import { buildQaPage } from '../src/pages/qa.mjs';
import { buildBlogIndexPage, buildBlogPostPage } from '../src/pages/blog.mjs';
import { buildInfographicsPage, buildInfographicDetailPage } from '../src/pages/infographics.mjs';
import { buildCheatsheetsHubPage, buildCheatsheetDetailPage } from '../src/pages/cheatsheets.mjs';
import { buildAiSocServicesPage, buildPlacementPage, buildSupportPage } from '../src/pages/services-placement-support.mjs';
import { buildEnquiryPage, buildNotFoundPage } from '../src/pages/stubs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');

const ALL_BLOGS = [...BLOGS_AIWORK, ...BLOGS_PART_1, ...BLOGS_PART_2, ...BLOGS_PART_3];

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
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

// 2. Copy shared CSS & client JS assets
const assetsDir = path.join(DIST, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src', 'styles', 'design-system.css'), path.join(assetsDir, 'design-system.css'));
for (const jsFile of ['theme-init.js', 'app.js', 'ai-bg.js', 'ai-chat.js', 'simulators.js', 'simulators-v2.js', 'infographics.js', 'cheatsheet-gate.js']) {
  fs.copyFileSync(path.join(ROOT, 'src', 'client', jsFile), path.join(assetsDir, jsFile));
}

// 3. Build all production routes
const builtRoutes = [];
const register = (route, html, indexable = true) => {
  writeRoute(route, html);
  if (indexable) builtRoutes.push(route);
};

// Core Pages & 16 Courses (5 AI for Work + 11 AI Security)
register('/', buildHomePage());
register('/courses/', buildCoursesCatalogPage());
for (const course of COURSES) {
  register(`/courses/${course.slug}/`, buildCourseDetailPage(course));
}
register('/syllabus/', buildSyllabusHubPage());
register('/certifications/', buildCertificationsPage());

// 9 Dedicated Browser Simulators (/simulators/) + Classic /simulator/
register('/simulators/', buildSimulatorsHubPage());
for (const sim of SIMULATORS_HUB) {
  register(`/simulators/${sim.slug}/`, buildSimulatorDetailPage(sim));
}
register('/simulator/', buildSimulatorPage());

// 14 Infographics (/infographics/ + 14 individual pages)
register('/infographics/', buildInfographicsPage());
for (const ig of INFOGRAPHICS_V2) {
  register(`/infographics/${ig.slug}/`, buildInfographicDetailPage(ig));
}

// 10 Cheatsheets (/cheatsheets/ + 10 individual pages)
register('/cheatsheets/', buildCheatsheetsHubPage());
for (const cs of CHEATSHEETS) {
  register(`/cheatsheets/${cs.slug}/`, buildCheatsheetDetailPage(cs));
}

// 25 NovaFin Bank Guided Labs
register('/labs/', buildLabsHubPage());
for (const lab of LABS) {
  register(`/labs/${lab.slug}/`, buildLabDetailPage(lab));
}

// Roadmaps & Top 50 Q&A
register('/roadmaps/', buildRoadmapsPage());
register('/interview-qa/', buildQaPage());

// Blog (Index + 12 AI-for-Work Guides + 30 AI Security Guides = 42 Articles)
register('/blog/', buildBlogIndexPage(ALL_BLOGS));
for (const post of ALL_BLOGS) {
  register(`/blog/${post.slug}/`, buildBlogPostPage(post, ALL_BLOGS));
}

// B2B AI SOC Services, Placement Support, Support, Enquiry
register('/ai-soc-services/', buildAiSocServicesPage());
register('/placement/', buildPlacementPage());
register('/support/', buildSupportPage());
register('/enquiry/', buildEnquiryPage());

// 404
register('/404.html', buildNotFoundPage(), false);

// 4. Generate sitemap.xml, robots.txt & llms.txt
const nowIst = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().replace(/\.\d{3}Z$/, '+05:30');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${builtRoutes
  .map((r) => `  <url><loc>${SITE.baseUrl}${r}</loc><lastmod>${nowIst}</lastmod></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8');

const robots = `User-agent: *
Allow: /

Sitemap: ${SITE.baseUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots, 'utf8');

const llmsTxt = `# TechClick AI Security & AI Adoption Academy (${SITE.baseUrl})
> Practical AI for Work courses, AI Security training, 9 free browser-based simulators, 14 visual infographics, 10 printable A4 PDF cheatsheets, 25 enterprise labs, and 42 practical guides by TechClick.

## AI for Work Courses (5 Role-Based Courses)
${COURSES.filter((c) => c.track === 'AI for Work')
  .map((c) => `- ${c.title} (${c.duration}, ${c.level}): ${SITE.baseUrl}/courses/${c.slug}/`)
  .join('\n')}

## Core AI Security Courses (11 Courses)
${COURSES.filter((c) => c.track !== 'AI for Work')
  .map((c) => `- ${c.code}: ${c.title} — ${SITE.baseUrl}/courses/${c.slug}/`)
  .join('\n')}

## Interactive Browser Simulators (9 Free Tools — Zero API Keys)
- Simulators Hub: ${SITE.baseUrl}/simulators/
${SIMULATORS_HUB.map((s) => `- ${s.title}: ${s.goal} — ${SITE.baseUrl}/simulators/${s.slug}/`).join('\n')}

## Infographics Gallery (14 Visual Guides — PNG + A4 PDF)
- Infographics Hub: ${SITE.baseUrl}/infographics/
${INFOGRAPHICS_V2.map((ig) => `- ${ig.title} (${ig.topic}) — ${SITE.baseUrl}/infographics/${ig.slug}/`).join('\n')}

## Free Cheatsheets (10 Printable A4 PDFs)
- Cheatsheets Hub: ${SITE.baseUrl}/cheatsheets/
${CHEATSHEETS.map((cs) => `- ${cs.title} (${cs.role}) — ${SITE.baseUrl}/cheatsheets/${cs.slug}/`).join('\n')}

## Featured AI for Work & Security Guides (12 Core Articles)
- Blog Index (${ALL_BLOGS.length} Articles): ${SITE.baseUrl}/blog/
${BLOGS_AIWORK.map((b) => `- ${b.title} — ${SITE.baseUrl}/blog/${b.slug}/`).join('\n')}

## Sitemap
- XML Sitemap (${builtRoutes.length} URLs): ${SITE.baseUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8');

console.log(
  `Built ${builtRoutes.length} indexable routes (${COURSES.length} courses, ${SIMULATORS_HUB.length} simulators, ${INFOGRAPHICS_V2.length} infographics, ${CHEATSHEETS.length} cheatsheets, ${LABS.length} labs, ${ALL_BLOGS.length} blog posts) + sitemap.xml + robots.txt + llms.txt into dist/`
);
