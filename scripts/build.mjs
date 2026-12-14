// Full Production Static Site Generator for aisec.techclick.in — TechClick AI Security Academy
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from '../src/data/site.mjs';
import { COURSES } from '../src/data/courses.mjs';
import { LABS } from '../src/data/labs.mjs';
import { BLOGS_PART_1 } from '../src/data/blogs-1.mjs';
import { BLOGS_PART_2 } from '../src/data/blogs-2.mjs';
import { BLOGS_PART_3 } from '../src/data/blogs-3.mjs';

import { buildHomePage } from '../src/pages/home.mjs';
import { buildCoursesCatalogPage, buildCourseDetailPage, buildSyllabusHubPage } from '../src/pages/courses.mjs';
import { buildCertificationsPage } from '../src/pages/certifications.mjs';
import { buildSimulatorPage } from '../src/pages/simulators.mjs';
import { buildLabsHubPage, buildLabDetailPage } from '../src/pages/labs.mjs';
import { buildRoadmapsPage } from '../src/pages/roadmaps.mjs';
import { buildQaPage } from '../src/pages/qa.mjs';
import { buildBlogIndexPage, buildBlogPostPage } from '../src/pages/blog.mjs';
import { buildInfographicsPage } from '../src/pages/infographics.mjs';
import { buildAiSocServicesPage, buildPlacementPage, buildSupportPage } from '../src/pages/services-placement-support.mjs';
import { buildEnquiryPage, buildNotFoundPage } from '../src/pages/stubs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const PUBLIC = path.join(ROOT, 'public');

const ALL_BLOGS = [...BLOGS_PART_1, ...BLOGS_PART_2, ...BLOGS_PART_3];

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

// 1. Clean dist & copy static public assets (fonts, logos, favicons, _headers, syllabi PDFs)
fs.rmSync(DIST, { recursive: true, force: true });
copyDir(PUBLIC, DIST);

// 2. Copy shared CSS & client JS assets
const assetsDir = path.join(DIST, 'assets');
fs.mkdirSync(assetsDir, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'src', 'styles', 'design-system.css'), path.join(assetsDir, 'design-system.css'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'theme-init.js'), path.join(assetsDir, 'theme-init.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'app.js'), path.join(assetsDir, 'app.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'ai-bg.js'), path.join(assetsDir, 'ai-bg.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'ai-chat.js'), path.join(assetsDir, 'ai-chat.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'simulators.js'), path.join(assetsDir, 'simulators.js'));
fs.copyFileSync(path.join(ROOT, 'src', 'client', 'infographics.js'), path.join(assetsDir, 'infographics.js'));

// 3. Build all production routes
const builtRoutes = [];
const register = (route, html, indexable = true) => {
  writeRoute(route, html);
  if (indexable) builtRoutes.push(route);
};

// Core Pages
register('/', buildHomePage());
register('/courses/', buildCoursesCatalogPage());
for (const course of COURSES) {
  register(`/courses/${course.slug}/`, buildCourseDetailPage(course));
}
register('/syllabus/', buildSyllabusHubPage());
register('/certifications/', buildCertificationsPage());

// Simulators (8 Interactive Browser Modules)
register('/simulator/', buildSimulatorPage());

// 25 NovaFin Bank Guided Labs
register('/labs/', buildLabsHubPage());
for (const lab of LABS) {
  register(`/labs/${lab.slug}/`, buildLabDetailPage(lab));
}

// Roadmaps & Top 50 Q&A
register('/roadmaps/', buildRoadmapsPage());
register('/interview-qa/', buildQaPage());

// Blog (Index + 30 Full SEO Guides)
register('/blog/', buildBlogIndexPage(ALL_BLOGS));
for (const post of ALL_BLOGS) {
  register(`/blog/${post.slug}/`, buildBlogPostPage(post, ALL_BLOGS));
}

// Infographics (20 SVG/PNG), B2B AI SOC Services, Placement, Support, Enquiry
register('/infographics/', buildInfographicsPage());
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

const llmsTxt = `# ${SITE.name} (${SITE.baseUrl})
> Hands-on AI & LLM Security training academy by ${SITE.orgName} (${SITE.location}).
> Covers OWASP LLM Top 10 2026, OWASP Agentic Top 10 (ASI01-ASI10), MITRE ATLAS, MCP Security, RAG Defense, AI SOC, CompTIA SecAI+, NIST AI RMF, and ISO/IEC 42001.

## Core Hubs
- Home: ${SITE.baseUrl}/
- All Courses (${COURSES.length}): ${SITE.baseUrl}/courses/
- Master Syllabus & PDFs: ${SITE.baseUrl}/syllabus/
- AI Security Certifications: ${SITE.baseUrl}/certifications/
- Interactive AI Attack Simulators (8 Modules): ${SITE.baseUrl}/simulator/
- 25 NovaFin Bank Guided Labs: ${SITE.baseUrl}/labs/
- Career Roadmaps: ${SITE.baseUrl}/roadmaps/
- Top 50 Interview Q&A: ${SITE.baseUrl}/interview-qa/
- AI Security Blog (${ALL_BLOGS.length} Guides): ${SITE.baseUrl}/blog/
- Infographics Gallery: ${SITE.baseUrl}/infographics/
- AI SOC Services (B2B): ${SITE.baseUrl}/ai-soc-services/
- Placement Assistance: ${SITE.baseUrl}/placement/
- Student Support: ${SITE.baseUrl}/support/
- Training Enquiry: ${SITE.baseUrl}/enquiry/

## Courses
${COURSES.map((c) => `- ${c.code}: ${c.title} — ${SITE.baseUrl}/courses/${c.slug}/`).join('\n')}

## Sitemap
- XML Sitemap (${builtRoutes.length} URLs): ${SITE.baseUrl}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Built ${builtRoutes.length} indexable routes (${COURSES.length} courses, ${LABS.length} labs, ${ALL_BLOGS.length} blog posts) + 404.html + sitemap.xml + robots.txt + llms.txt into dist/`);
