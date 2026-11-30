export const esc = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Blok kodu z opcjonalnym podpisem i przyciskiem „Kopiuj” (obsługa w src/client). */
export const code = (src: string, caption?: string): string =>
  `<div class="code">${caption ? `<span class="cap">${esc(caption)}</span>` : ""}<pre><code>${esc(src.replace(/^\n|\n$/g, ""))}</code></pre></div>`;

export type CalloutKind = "note" | "warn" | "danger" | "ok";

export const callout = (kind: CalloutKind, title: string, bodyHtml: string): string =>
  `<aside class="callout ${kind === "note" ? "" : kind}"><strong class="title">${esc(title)}</strong>${bodyHtml}</aside>`;

/** Tabela; komórki są surowym HTML-em (użyj esc() dla tekstu z `<`). */
export const table = (head: string[], rows: string[][]): string =>
  `<div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
    .join("")}</tbody></table></div>`;

export const steps = (items: [title: string, bodyHtml: string][]): string =>
  `<ol class="steps">${items.map(([t, b]) => `<li><strong>${t}</strong>${b}</li>`).join("")}</ol>`;

export const cards = (items: { href: string; title: string; text: string }[]): string =>
  `<div class="cards">${items
    .map((i) => `<a class="card" href="${i.href}"><h3>${i.title}</h3><p>${i.text}</p></a>`)
    .join("")}</div>`;

/** Link wewnętrzny: "@instalacja" jest rozwijany na właściwą ścieżkę (z uwzględnieniem base) przy renderze. */
export const link = (slug: string, text: string): string => `<a href="@${slug}">${text}</a>`;
