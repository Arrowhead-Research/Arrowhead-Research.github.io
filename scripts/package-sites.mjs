import { cp, readFile, readdir, writeFile } from "node:fs/promises";
import { basename, dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const origin = "https://arrowheadresearch.org";
const output = fileURLToPath(new URL("../out", import.meta.url));
const sources = fileURLToPath(new URL("../subsites", import.meta.url));
const subSites = ["moonshot-rodeo", "black-relay"];
const localDirectories = new Set(["__pycache__", "node_modules", "venv"]);

await Promise.all(
  subSites.map((name) =>
    cp(join(sources, name), join(output, name), {
      recursive: true,
      filter: (path) =>
        !basename(path).startsWith(".") &&
        !localDirectories.has(basename(path)),
    }),
  ),
);

// Select the primary published pages by their canonicals. Moonshot also ships
// source templates and a copy of its standalone export at historical URLs.
const canonicalTag = /<link\b[^>]*\brel=["']canonical["'][^>]*>/i;
const hrefAttribute = /\bhref=["']([^"']+)["']/i;
const pages = (
  await readdir(output, { withFileTypes: true, recursive: true })
).filter((entry) => entry.isFile() && entry.name === "index.html");
const urls = await Promise.all(
  pages.map(async (page) => {
    const path = join(page.parentPath, page.name);
    const html = await readFile(path, "utf8");
    const canonical = html.match(canonicalTag)?.[0].match(hrefAttribute)?.[1];
    if (!canonical?.startsWith(`${origin}/`)) return;

    const route = relative(output, dirname(path))
      .split(sep)
      .map(encodeURIComponent)
      .join("/");
    const url = new URL(canonical);
    if (url.pathname.replace(/\/$/, "") === `/${route}`.replace(/\/$/, ""))
      return url.href;
  }),
);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls
    .filter(Boolean)
    .sort()
    .map((url) => `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`),
  "</urlset>",
  "",
].join("\n");

await Promise.all([
  writeFile(join(output, "sitemap.xml"), sitemap),
  writeFile(
    join(output, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,
  ),
]);
