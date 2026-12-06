import { site } from "../../site.config.js";
import type { Page } from "../lib/types.js";
import { callout, code, esc, table } from "../lib/html.js";

const downloadCards = site.downloads
  .map((d) => {
    const action = d.url
      ? `<a class="btn primary" href="${esc(d.url)}">Pobierz</a>`
      : `<span class="btn primary disabled" aria-disabled="true">Wkrótce</span>`;
    const meta = [`<span class="badge">${esc(d.file)}</span>`, d.size ? `<span class="badge">${esc(d.size)}</span>` : ""].join("");
    const sha = d.sha256 ? `<code class="sha">SHA-256: ${esc(d.sha256)}</code>` : "";
    return `<div class="dl-card"><div class="dl-info"><h3>${esc(d.name)}</h3><p>${esc(d.desc)}</p><div class="dl-meta">${meta}</div>${sha}</div>${action}</div>`;
  })
  .join("\n");

export const page: Page = {
  slug: "pobieranie",
  title: "Pobieranie",
  section: "Instalacja",
  description: "Pobierz Zenit Linux, sprawdź sumę kontrolną i nagraj obraz na pendrive.",
  body: `
<p>Zenit Linux to obraz ISO z pełnoekranowym instalatorem. Pobierz go poniżej, nagraj na pendrive i uruchom z niego komputer – dalej poprowadzi Cię <a href="@instalacja">instalator</a>.</p>

<h2>Pobierz obraz ISO</h2>
${downloadCards}
${callout("note", "Linki wkrótce", "<p>Gotowe obrazy pojawią się tutaj, gdy zostaną opublikowane. Do tego czasu możesz zbudować obraz samodzielnie – patrz <a href=\"@forki#budowa-obrazu-w-forku\">Tworzenie forków Zenit Linux</a>.</p>")}

<h2>Sprawdź obraz</h2>
<p>Po pobraniu sprawdź sumę kontrolną SHA-256, aby upewnić się, że plik nie został uszkodzony. Pobierz plik <code>.sha256</code> do tego samego katalogu co ISO i uruchom:</p>
${code(`sha256sum -c zenit-2026.11-x86_64.iso.sha256`, "Linux, macOS (coreutils)")}
<p>Szczegóły, także dla Windows i obrazów atomowych: <a href="@weryfikacja">Weryfikacja obrazu</a>.</p>

<h2>Co dostajesz</h2>
${table(
  ["Plik", "Zawartość"],
  [
    ["<code>zenit-2026.11-x86_64.iso</code>", "Obraz do nagrania na pendrive lub uruchomienia w maszynie wirtualnej."],
    ["<code>….iso.sha256</code>", "Suma kontrolna SHA-256 obrazu."],
    ["<code>….packages</code>", "Lista pakietów zawartych w obrazie."],
    ["<code>….atomic.sig</code>", "Podpis HMAC-SHA256 – tylko dla wariantu atomowego."],
  ],
)}

<h2>Nagranie na pendrive</h2>
${code(`# UWAGA: dd nadpisuje cały wskazany dysk. Sprawdź nazwę urządzenia (lsblk)!
lsblk
sudo dd if=zenit-2026.11-x86_64.iso of=/dev/sdX bs=4M status=progress conv=fsync`, "Linux")}
<p>Na Windows i macOS możesz użyć dowolnego programu do nagrywania obrazów w trybie DD (np. Rufus w trybie „obraz DD”, balenaEtcher). W maszynie wirtualnej uruchom ISO jako płytę; włącz UEFI, jeśli chcesz sprawdzić tryb UEFI.</p>

<h2>Co dalej</h2>
<ul>
  <li><a href="@wymagania">Wymagania</a> – czy Twój komputer się nadaje;</li>
  <li><a href="@instalacja">Instalacja krok po kroku</a> – każdy ekran instalatora;</li>
  <li><a href="@tryb-live">Tryb live</a> – wypróbowanie systemu bez instalacji.</li>
</ul>
`,
};
