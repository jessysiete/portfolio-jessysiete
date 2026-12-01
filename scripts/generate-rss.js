/**
 * Build-time RSS 2.0 generator for the changelog (JS7-503).
 * Reads src/data/changelog.json and writes public/changelog.xml, which Vite
 * copies to the site root (served at /changelog.xml). Run via the `prebuild`
 * and `predev` npm hooks.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://jessysiete.com";
const FEED_URL = `${SITE}/changelog.xml`;
const CHANGELOG_URL = `${SITE}/changelog`;

const esc = (s = "") =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const rfc822 = (iso) => new Date(`${iso}T00:00:00Z`).toUTCString();

const entries = JSON.parse(
  readFileSync(join(ROOT, "src/data/changelog.json"), "utf8")
).sort((a, b) => new Date(b.date) - new Date(a.date));

const items = entries
  .map((e) => {
    const highlights =
      e.highlights?.length
        ? `<ul>${e.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>`
        : "";
    const description = `<![CDATA[<p>${esc(e.body || "")}</p>${highlights}]]>`;
    return `    <item>
      <title>v${esc(e.version)} — ${esc(e.title)}</title>
      <link>${CHANGELOG_URL}</link>
      <guid isPermaLink="false">${esc(e.id)}</guid>
      <pubDate>${rfc822(e.date)}</pubDate>
      <category>${esc(e.type)}</category>
      <description>${description}</description>
    </item>`;
  })
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>jessysiete.com — Changelog</title>
    <link>${CHANGELOG_URL}</link>
    <atom:link href="${FEED_URL}" rel="self" type="application/rss+xml" />
    <description>Release notes and updates for jessysiete.com</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

writeFileSync(join(ROOT, "public/changelog.xml"), xml);
console.log(`Generated public/changelog.xml (${entries.length} entries).`);
