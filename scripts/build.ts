import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build as esbuild } from "esbuild";
import { site } from "../site.config.js";
import { pages } from "../src/content/index-all.js";
import { render404, renderPage, type RenderCtx } from "../src/lib/layout.js";
import { pageUrl } from "../src/lib/pages.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

export function normalizeBase(raw: string | undefined): string {
  let b = (raw ?? "/").trim();
  if (b === "") b = "/";
  if (!b.startsWith("/")) b = `/${b}`;
  if (!b.endsWith("/")) b = `${b}/`;
  return b;
}

const textOf = (html: string): string =>
  html
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

async function walk(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

/** Sprawdza, czy każdy wewnętrzny odnośnik/zasób w wygenerowanych stronach istnieje w dist/. */
async function checkLinks(base: string): Promise<void> {
  const htmlFiles = (await walk(dist)).filter((f) => f.endsWith(".html"));
  const bad: string[] = [];
  for (const f of htmlFiles) {
    const html = await readFile(f, "utf8");
    for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      let u = m[1]!;
      if (/^(https?:|mailto:|#|data:)/.test(u)) continue;
      u = u.split("#")[0]!.split("?")[0]!;
      if (u === "") continue;
      if (!u.startsWith(base)) { bad.push(`${path.relative(dist, f)}: ${m[1]} (poza base)`); continue; }
      const rel = u.slice(base.length);
      const target = path.join(dist, rel);
      const ok = existsSync(target) && (rel === "" || !rel.endsWith("/") || existsSync(path.join(target, "index.html")));
      if (!ok && !existsSync(path.join(target, "index.html"))) bad.push(`${path.relative(dist, f)}: ${m[1]}`);
    }
  }
  if (bad.length) throw new Error(`Uszkodzone odnośniki:\n  ${bad.join("\n  ")}`);
}

async function main(): Promise<void> {
  const base = normalizeBase(process.env.SITE_BASE);
  const slugs = new Set<string>();
  for (const p of pages) {
    if (slugs.has(p.slug)) throw new Error(`Powtórzony slug: "${p.slug}"`);
    slugs.add(p.slug);
  }

  await rm(dist, { recursive: true, force: true });
  await mkdir(path.join(dist, "assets"), { recursive: true });

  // CSS i JS (TypeScript kompilowany i minifikowany przez esbuild)
  await esbuild({
    entryPoints: { "assets/site": path.join(root, "src/client/main.ts") },
    outdir: dist, bundle: true, minify: true, format: "esm", target: "es2022", sourcemap: false, logLevel: "warning",
  });
  await esbuild({
    entryPoints: { "assets/site": path.join(root, "src/styles/site.css") },
    outdir: dist, bundle: true, minify: true, logLevel: "warning",
  });

  // Logo i favicon (katalog images/ → dist/assets/)
  for (const file of Object.values(site.logo)) {
    await copyFile(path.join(root, "images", file), path.join(dist, "assets", file));
  }

  const hash = createHash("sha1");
  for (const f of ["assets/site.js", "assets/site.css"]) hash.update(await readFile(path.join(dist, f)));
  const ctx: RenderCtx = { base, pages, assetV: hash.digest("hex").slice(0, 8) };

  // Strony
  for (const p of pages) {
    const dir = p.slug === "" ? dist : path.join(dist, p.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), renderPage(p, ctx));
  }
  await writeFile(path.join(dist, "404.html"), render404(ctx));

  // Indeks wyszukiwarki
  const index = pages
    .filter((p) => !p.landing)
    .map((p) => ({ title: p.title, section: p.section, url: pageUrl(base, p.slug), text: `${p.description} ${textOf(p.body)}` }));
  await writeFile(path.join(dist, "search-index.json"), JSON.stringify(index));

  // Opcjonalna mapa strony, gdy znamy pełny adres (SITE_URL=https://example.org)
  const siteUrl = process.env.SITE_URL?.replace(/\/+$/, "");
  if (siteUrl) {
    const origin = siteUrl.replace(/^(https?:\/\/[^/]+).*$/, "$1");
    const urls = pages.map((p) => `<url><loc>${origin}${pageUrl(base, p.slug)}</loc></url>`).join("");
    await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`);
    await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${origin}${base}sitemap.xml\n`);
  }

  await checkLinks(base);
  console.log(`OK: ${pages.length} stron, base="${base}", wynik w ${path.relative(process.cwd(), dist) || "."}/`);
}

main().catch((e) => { console.error(e); process.exit(1); });
