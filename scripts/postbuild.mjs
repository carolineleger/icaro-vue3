// Runs automatically after `npm run build` (npm "postbuild" hook).
//
// The site is a client-rendered SPA, so crawlers that don't execute
// JavaScript (most AI crawlers, link previews…) would only see an empty
// <div id="app">. This script, using src/assets/data/portfolio.js as the
// single source of truth:
//   1. injects a semantic HTML version of the content inside #app in
//      dist/index.html (Vue replaces it when the app mounts);
//   2. writes dist/sitemap.xml;
//   3. writes dist/llms.txt (a Markdown profile for LLMs / AI assistants).

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const SITE_URL = "https://dev.carolineleger.com";
const LINKEDIN = "https://www.linkedin.com/in/carolinelegerdev/";
const EMAIL = "caroline.c.leger@gmail.com";

// portfolio.js uses `export` but the package is CommonJS: load it as an
// ES module through a data: URL (it has no imports, so this is safe).
async function loadPortfolio() {
  const src = await readFile(
    path.join(ROOT, "src/assets/data/portfolio.js"),
    "utf8"
  );
  const url =
    "data:text/javascript;base64," + Buffer.from(src).toString("base64");
  return (await import(url)).portfolio;
}

// Keep in sync with src/components/AboutSection.vue
const PROFILE = {
  name: "Caroline Leger",
  headline: "Senior Front-End Developer & Team Lead",
  location: "Brisbane area, Queensland, Australia (Australian citizen)",
  about: [
    "I'm a senior front-end developer and team lead based in the Brisbane area, Queensland, with 10+ years of experience across France, the UK, India and Australia. I build clean, accessible and fast web experiences, combining a design background with solid engineering.",
    "I'm currently Website Lead at Mable, where I lead a team of 3 junior, mid-level and senior developers and set the technical direction and planning. We migrated four WordPress sites — 1,000+ pages, multiple teams, a tight timeline — to Next.js and Contentful, delivered on time. Because many of Mable's users live with disability, accessibility (WCAG audits, screen reader testing, automated a11y tests) is central to my work, alongside performance and SEO. We also use Claude Code skills and plugins day to day — from generating Contentful components during the migration to taking simple Jira tickets through implementation and review.",
    "On the side, I design, build and run my own full-stack products with Next.js, Supabase and Vercel — StoryToDieFor and PALerte — using AI-assisted development (Claude Code) day to day.",
  ],
  skills:
    "React, Next.js, TypeScript, JavaScript, Vue.js, Angular, HTML/CSS/Sass, Tailwind, headless CMS (Contentful, Storyblok, Shopify Hydrogen), accessibility (WCAG), web performance & SEO, Storybook, Jest, Playwright, Cypress, Supabase, AWS, CI/CD with GitHub Actions, team leadership and mentoring.",
  languages: "French (native), English (fluent)",
  education:
    "Bachelor's degree in web and multimedia (2009) and DUT in Information Technology (2008), IUT de Bayonne, France",
};

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const htmlToMarkdown = (html) =>
  html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(b|strong)>/gi, "**")
    .replace(/<p[^>]*>/gi, "")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<[^>]+>/g, "")
    .replace(/\*\*\s*\*\*/g, "")
    .replace(/[ \t]+/g, " ")
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

function staticHtml(portfolio) {
  const entries = portfolio
    .map((p) => {
      const items = p.content[0].items
        .map(
          (i) => `
        <section>
          ${i.title ? `<h4>${escapeHtml(i.title)}</h4>` : ""}
          ${i.description.trim()}
          ${i.url ? `<p><a href="${i.url}">${i.url}</a></p>` : ""}
        </section>`
        )
        .join("");
      return `
      <article>
        <h3><a href="/portfolio/${p.link}">${escapeHtml(p.title)}</a></h3>
        <p><em>${escapeHtml(p.role)} · ${escapeHtml(p.company)} · ${escapeHtml(p.period)}</em></p>
        <p>${escapeHtml(p.summary)}</p>
        <p>Skills: ${p.labels.map(escapeHtml).join(", ")}</p>
        ${items}
      </article>`;
    })
    .join("");

  return `<div id="app"><div class="static-content" style="max-width:900px;margin:auto;padding:40px 20px;font-family:sans-serif;line-height:1.6;color:#fff;background:#352021">
    <header>
      <h1>${PROFILE.name} — ${escapeHtml(PROFILE.headline)}</h1>
      <p>${escapeHtml(PROFILE.location)}</p>
    </header>
    <section>
      <h2>About</h2>
      ${PROFILE.about.map((t) => `<p>${escapeHtml(t)}</p>`).join("")}
      <p><strong>Core skills:</strong> ${escapeHtml(PROFILE.skills)}</p>
      <p><strong>Languages:</strong> ${PROFILE.languages}</p>
      <p><strong>Education:</strong> ${escapeHtml(PROFILE.education)}</p>
    </section>
    <section>
      <h2>Experience &amp; Projects</h2>
      ${entries}
    </section>
    <footer>
      <h2>Contact</h2>
      <p><a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${LINKEDIN}">LinkedIn</a> · <a href="/CV.pdf">CV (PDF)</a></p>
    </footer>
  </div></div>`;
}

function sitemap(portfolio) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ["/", ...portfolio.map((p) => `/portfolio/${p.link}`)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${SITE_URL}${u}</loc><lastmod>${today}</lastmod><priority>${u === "/" ? "1.0" : "0.8"}</priority></url>`
  )
  .join("\n")}
</urlset>
`;
}

function llmsTxt(portfolio) {
  const lines = [
    `# ${PROFILE.name} — ${PROFILE.headline}`,
    "",
    `> ${PROFILE.about[0]}`,
    "",
    `- Location: ${PROFILE.location}`,
    `- Current role: Website Lead at Mable (Oct 2023 – present)`,
    `- Languages: ${PROFILE.languages}`,
    `- Education: ${PROFILE.education}`,
    `- Contact: ${EMAIL} · ${LINKEDIN}`,
    `- CV (PDF): ${SITE_URL}/CV.pdf`,
    "",
    "## About",
    "",
    ...PROFILE.about.slice(1).flatMap((t) => [t, ""]),
    `Core skills: ${PROFILE.skills}`,
    "",
    "## Experience & projects",
    "",
  ];
  for (const p of portfolio) {
    lines.push(
      `### ${p.title}`,
      "",
      `${p.role} · ${p.company} · ${p.period}`,
      "",
      p.summary,
      "",
      `Skills: ${p.labels.join(", ")}`,
      "",
      `Details: ${SITE_URL}/portfolio/${p.link}`,
      ""
    );
    for (const i of p.content[0].items) {
      if (i.title) lines.push(`#### ${i.title}`, "");
      if (i.url) lines.push(`Live site: ${i.url}`, "");
      lines.push(htmlToMarkdown(i.description), "");
    }
  }
  return lines.join("\n").replace(/\n{3,}/g, "\n\n");
}

const portfolio = await loadPortfolio();

const indexPath = path.join(DIST, "index.html");
const index = await readFile(indexPath, "utf8");
const placeholder = '<div id="app"></div>';
if (!index.includes(placeholder)) {
  throw new Error(`postbuild: "${placeholder}" not found in dist/index.html`);
}
await writeFile(indexPath, index.replace(placeholder, staticHtml(portfolio)));
await writeFile(path.join(DIST, "sitemap.xml"), sitemap(portfolio));
await writeFile(path.join(DIST, "llms.txt"), llmsTxt(portfolio));

console.log(
  `postbuild: static content, sitemap.xml (${portfolio.length + 1} URLs) and llms.txt written to dist/`
);
