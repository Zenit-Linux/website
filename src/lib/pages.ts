import type { Page, TocItem } from "./types.js";

/** Kolejność sekcji w menu bocznym. */
export const sectionOrder = ["Start", "Instalacja", "System", "Pomoc"] as const;

/** Wyciąga nagłówki h2/h3 z treści i dodaje im id (do spisu treści po prawej stronie). */
export function withHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, lvl: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").trim();
    let id = slugify(text) || "sekcja";
    let n = 2;
    while (used.has(id)) id = `${slugify(text)}-${n++}`;
    used.add(id);
    toc.push({ id, text, level: Number(lvl) as 2 | 3 });
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
  return { html: out, toc };
}

const PL: Record<string, string> = { ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z" };
export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[ąćęłńóśźż]/g, (c) => PL[c] ?? c)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function groupBySection(pages: Page[]): { section: string; pages: Page[] }[] {
  return sectionOrder
    .map((section) => ({ section, pages: pages.filter((p) => p.section === section) }))
    .filter((g) => g.pages.length > 0);
}

export function pageUrl(base: string, slug: string): string {
  return slug === "" ? base : `${base}${slug}/`;
}
