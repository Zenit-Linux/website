import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";
import { desktops } from "../data/desktops.js";

export const page: Page = {
  slug: "wprowadzenie",
  title: "Czym jest Zenit Linux",
  section: "Start",
  description: "Krótki przegląd dystrybucji: na czym bazuje, co zawiera i czym różni się od zwykłego openSUSE.",
  body: `
<p>Zenit Linux to dystrybucja oparta na <strong>openSUSE</strong>. Pakiety i aktualizacje pochodzą z repozytoriów openSUSE, a Zenit dokłada własny instalator, przygotowaną konfigurację systemu live oraz opcjonalny wariant atomowy.</p>

<h2>Najważniejsze cechy</h2>
<ul>
  <li><strong>Instalator na cały ekran.</strong> Po uruchomieniu obrazu nie trafiasz na pulpit, tylko od razu do instalatora (Calamares ze stylem Zenit). Możesz też wybrać wariant z pulpitem live.</li>
  <li><strong>Wybór środowiska w instalatorze.</strong> ${desktops.length - 1} środowisk graficznych i menedżerów okien; można zaznaczyć kilka naraz, a pierwsze staje się domyślne.</li>
  <li><strong>Trzy bazy openSUSE.</strong> Tumbleweed (ciągłe wydania), Slowroll (wolniejsze, ale też ciągłe) albo Leap (stabilne wydania punktowe).</li>
  <li><strong>Btrfs domyślnie.</strong> Układ dysku z migawkami; alternatywnie ext4 lub XFS.</li>
  <li><strong>Wariant atomowy.</strong> Root tylko do odczytu, zmiany przez <code>transactional-update</code>, migawki snapper i możliwość cofnięcia.</li>
  <li><strong>Wybór initu.</strong> Obraz można zbudować z <code>zenitd</code> (domyślnie) albo z <code>systemd</code>.</li>
  <li><strong>BIOS i UEFI.</strong> Obraz uruchamia się w obu trybach.</li>
</ul>

<h2>Domyślne ustawienia obrazu</h2>
${table(
  ["Ustawienie", "Wartość"],
  [
    ["Wersja", "2026.11"],
    ["Architektura", "<code>x86_64</code>"],
    ["Baza", "Tumbleweed"],
    ["Init", "zenitd"],
    ["Tryb instalatora", "<code>fullscreen</code>"],
    ["System plików docelowy", "Btrfs"],
    ["Język i klawiatura w obrazie", "polski (<code>pl_PL.UTF-8</code>, układ <code>pl</code>)"],
    ["Strefa czasowa", "Europe/Warsaw"],
    ["Kompresja obrazu", "zstd"],
    ["Nazwa pliku ISO", "<code>zenit-2026.11-x86_64.iso</code>"],
  ],
)}
<p>To wartości domyślne. Przy budowie w GitHub Actions możesz zmienić bazę, init, tryb instalatora i wariant atomowy – opisuje to strona <a href="@pobieranie">Pobieranie i budowa ISO</a>. Język samego instalatora wybierasz na pierwszym ekranie.</p>

<h2>Kto za to odpowiada</h2>
<p>Zenit Linux jest rozwijany w organizacji <a href="https://github.com/Zenit-Linux">Zenit-Linux</a> na GitHubie. Konfiguracja obrazu jest w repozytorium <a href="https://github.com/Zenit-Linux/Zenit">Zenit</a>, a instalator w repozytorium <a href="https://github.com/Zenit-Linux/Installer">Installer</a>.</p>
${callout("warn", "Stan projektu", "<p>Zenit Linux jest młody. Część elementów (instalator pod prawdziwym Calamares, wariant atomowy, zenitd w instalatorze) nie była jeszcze uruchamiana na sprzęcie. Szczegóły: <a href=\"@ograniczenia\">Znane ograniczenia</a>.</p>")}
`,
};
