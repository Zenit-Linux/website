import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "dyski",
  title: "Dyski i system plików",
  section: "Instalacja",
  description: "Jak instalator dzieli dysk, jakie systemy plików obsługuje i jak ustawić swap.",
  body: `
<h2>Ustawienia domyślne</h2>
${table(
  ["Element", "Wartość"],
  [
    ["Wybór początkowy", "wymaż dysk (<em>erase</em>)"],
    ["System plików", "Btrfs"],
    ["Dostępne systemy plików", "Btrfs, ext4, XFS"],
    ["Partycja EFI", "512 MiB, montowana w <code>/boot/efi</code>, nazwa EFI"],
    ["Partycja główna (<code>/</code>)", "Btrfs, zajmuje resztę dysku, co najmniej 20 GiB"],
    ["Swap", "domyślnie mały; do wyboru: brak, mały, z hibernacją, plik"],
    ["Ręczne partycjonowanie", "dozwolone"],
  ],
)}

<h2>Wymazanie dysku</h2>
<p>Najprostsza ścieżka: wybierasz dysk i zgadzasz się na wymazanie. Instalator tworzy układ z powyższej tabeli. <strong>Wszystkie dane na wskazanym dysku zostaną usunięte.</strong></p>

<h2>Ręczne partycjonowanie</h2>
<p>Wybierz tryb ręczny, jeśli chcesz zachować istniejące partycje (np. drugi system) albo ułożyć dysk po swojemu. Pamiętaj o:</p>
<ul>
  <li>partycji EFI w trybie UEFI (zalecane 512 MiB, FAT32, punkt montowania <code>/boot/efi</code>);</li>
  <li>partycji głównej o rozmiarze co najmniej 20 GiB;</li>
  <li>Btrfs na partycji głównej, jeśli planujesz <a href="@atomic">wariant atomowy</a> i migawki.</li>
</ul>

${callout("danger", "Kopia zapasowa", "<p>Przed zmianami w partycjach wykonaj kopię ważnych danych. Instalator potwierdza operacje na podsumowaniu, ale nie da się ich cofnąć po rozpoczęciu instalacji.</p>")}

<h2>Swap</h2>
<p>Wariant <em>mały</em> to rozsądny punkt wyjścia. Wybierz <em>z hibernacją</em>, jeśli chcesz używać hibernacji (swap musi pomieścić pamięć RAM), albo <em>plik</em>, gdy wolisz nie tworzyć osobnej partycji.</p>
`,
};
