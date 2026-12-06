import { site } from "../../site.config.js";
import { esc } from "./html.js";
import { groupBySection, pageUrl, withHeadingIds } from "./pages.js";
import type { Page } from "./types.js";

export interface RenderCtx {
  /** Prefiks ścieżki, zawsze kończy się na "/" (np. "/" albo "/website/") */
  base: string;
  pages: Page[];
  /** Hash zasobów (cache busting) */
  assetV: string;
}

/** Adres pliku z katalogu images/ po zbudowaniu (kopiowane do assets/). */
const asset = (ctx: RenderCtx, file: string): string => `${ctx.base}assets/${file}`;

/** Rozwija "@slug" w href na prawdziwe adresy. */
function resolveLinks(html: string, ctx: RenderCtx): string {
  html = html.replace(/@@logo-hero/g, asset(ctx, site.logo.hero)).replace(/@@logo/g, asset(ctx, site.logo.header));
  return html.replace(/href="@([a-z0-9-]*)(#[^"]*)?"/g, (_m, slug: string, hash?: string) => {
    if (slug !== "" && !ctx.pages.some((p) => p.slug === slug)) throw new Error(`Nieznany link wewnętrzny: @${slug}`);
    return `href="${pageUrl(ctx.base, slug)}${hash ?? ""}"`;
  });
}

function head(ctx: RenderCtx, page: Page): string {
  const title = page.slug === "" ? `${site.name} – dokumentacja` : `${page.title} – ${site.name}`;
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="color-scheme" content="dark light">
<link rel="icon" type="image/png" href="${asset(ctx, site.logo.favicon)}">
<link rel="stylesheet" href="${ctx.base}assets/site.css?v=${ctx.assetV}">
<script>try{var t=localStorage.getItem("zenit-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
<script type="module" src="${ctx.base}assets/site.js?v=${ctx.assetV}" defer></script>`;
}

function header(ctx: RenderCtx): string {
  return `<header class="site-header">
  <button class="icon-btn" id="menu-btn" aria-label="Menu" aria-expanded="false">Menu</button>
  <a class="brand" href="${ctx.base}"><img src="${asset(ctx, site.logo.header)}" alt="" width="32" height="32"><span>${esc(site.name)}</span><small>${esc(site.version)}</small></a>
  <div class="header-spacer"></div>
  <nav class="top-links" aria-label="Linki zewnętrzne">
    <a href="${site.repos.distro}">Kod dystrybucji</a>
    <a href="${site.repos.installer}">Instalator</a>
    <a href="${site.github}">GitHub</a>
  </nav>
  <button class="icon-btn" id="search-btn" aria-label="Szukaj w dokumentacji">Szukaj <kbd>/</kbd></button>
  <button class="icon-btn" id="theme-btn" aria-label="Zmień motyw">Motyw</button>
</header>
<dialog id="search" aria-label="Wyszukiwarka"><input type="search" placeholder="Szukaj w dokumentacji…" autocomplete="off" aria-label="Fraza"><ul></ul></dialog>`;
}

function footer(): string {
  return `<footer class="site-footer">${esc(site.name)} ${esc(site.version)} · Strona na licencji GPL-3.0 · <a href="${site.repos.website}">Kod strony</a> · Znalazłeś błąd w dokumentacji? <a href="${site.repos.website}/issues">Zgłoś go</a></footer>`;
}

export function renderPage(page: Page, ctx: RenderCtx): string {
  const { html: bodyWithIds, toc } = withHeadingIds(page.body);
  const body = resolveLinks(bodyWithIds, ctx);
  const doc = ctx.pages.filter((p) => !p.landing);
  const idx = doc.findIndex((p) => p.slug === page.slug);

  if (page.landing) {
    return `<!doctype html><html lang="${site.lang}"><head>${head(ctx, page)}</head><body>
<a class="skip" href="#main">Przejdź do treści</a>${header(ctx)}
<div class="shell landing"><main id="main">${body}</main></div>${footer()}</body></html>`;
  }

  const nav = groupBySection(doc)
    .map(
      (g) =>
        `<h2>${esc(g.section)}</h2><ul>${g.pages
          .map(
            (p) =>
              `<li><a href="${pageUrl(ctx.base, p.slug)}"${p.slug === page.slug ? ' aria-current="page"' : ""}>${esc(p.title)}</a></li>`,
          )
          .join("")}</ul>`,
    )
    .join("");

  const tocHtml = toc.length > 1
    ? `<aside class="toc" aria-label="Na tej stronie"><h2>Na tej stronie</h2><ul>${toc
        .map((t) => `<li><a class="${t.level === 3 ? "l3" : ""}" href="#${t.id}">${esc(t.text)}</a></li>`)
        .join("")}</ul></aside>`
    : "";

  const prev = idx > 0 ? doc[idx - 1] : undefined;
  const next = idx >= 0 ? doc[idx + 1] : undefined;
  const pager = `<nav class="pager" aria-label="Poprzednia i następna strona">${
    prev ? `<a class="prev" href="${pageUrl(ctx.base, prev.slug)}"><small>Poprzednia</small>${esc(prev.title)}</a>` : ""
  }${next ? `<a class="next" href="${pageUrl(ctx.base, next.slug)}"><small>Następna</small>${esc(next.title)}</a>` : ""}</nav>`;

  return `<!doctype html><html lang="${site.lang}"><head>${head(ctx, page)}</head><body>
<a class="skip" href="#main">Przejdź do treści</a>${header(ctx)}
<div class="shell${tocHtml ? "" : " no-toc"}">
<nav class="sidebar" aria-label="Dokumentacja">${nav}</nav>
<main class="content" id="main"><article><h1>${esc(page.title)}</h1><p class="lead">${esc(page.description)}</p>${body}</article>${pager}</main>
${tocHtml}
</div>${footer()}</body></html>`;
}

export function render404(ctx: RenderCtx): string {
  const page: Page = { slug: "404", title: "Nie znaleziono strony", section: "Pomoc", description: "", body: "", landing: true };
  const body = `<div class="home-body"><h1>Nie znaleziono strony</h1><p class="lead">Tej strony nie ma w dokumentacji. Wróć na <a href="${ctx.base}">stronę główną</a> lub skorzystaj z wyszukiwarki (<kbd>/</kbd>).</p></div>`;
  return `<!doctype html><html lang="${site.lang}"><head>${head(ctx, page)}</head><body>${header(ctx)}<div class="shell landing"><main id="main">${body}</main></div>${footer()}</body></html>`;
}
