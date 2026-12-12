import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "bazy",
  title: "Bazy openSUSE",
  section: "System",
  description: "Tumbleweed, Slowroll albo Leap – którą bazę wybrać i co to zmienia w Zenit Linux.",
  body: `
<p>Zenit Linux zazwyczaj bazuje na openSUSE <strong>Tumbleweed</strong>, ale można go zbudować na trzech wydaniach openSUSE. Baza wpływa na repozytoria, pakiet wydania i to, które środowiska graficzne są dostępne w instalatorze.</p>

${table(
  ["Baza", "Charakter", "Kiedy wybrać"],
  [
    ["<strong>Tumbleweed</strong> (domyślna)", "Ciągłe wydania z najnowszym oprogramowaniem.", "Chcesz świeże jądro i programy, akceptujesz częstsze zmiany."],
    ["<strong>Slowroll</strong>", "Również ciągłe wydania, ale z wolniejszym tempem zmian niż Tumbleweed.", "Chcesz nowoczesny system z mniejszą liczbą niespodzianek."],
    ["<strong>Leap</strong>", "Wydania punktowe o stabilniejszym cyklu. Wymaga podania wersji (np. <code>16.0</code>).", "Stabilność jest ważniejsza niż najnowsze wersje."],
  ],
)}

<h2>Dostępność środowisk</h2>
<p>Część środowisk jest dostępna wyłącznie w Tumbleweed i Slowroll. Na Leap będą w instalatorze wyszarzone:</p>
<ul>
  <li>Wayfire</li><li>COSMIC</li><li>Budgie</li><li>Hyprland</li><li>Qtile</li><li>Labwc</li>
</ul>
<p>Pełny katalog z oznaczeniem baz: <a href="@srodowiska">Środowiska graficzne</a>.</p>

<h2>Leap i zestaw narzędzi</h2>
${callout("warn", "Do zweryfikowania", "<p>Adresy repozytoriów Leap i Slowroll oraz nazwa pakietu wydania Leap 16 mają być sprawdzone przy pierwszej budowie obrazu na tych bazach. Jeśli budowa Leap się nie powiedzie, zgłoś to w repozytorium Zenit.</p>")}

<h2>Zmiana bazy</h2>
<p>Bazę wybierasz przy budowie obrazu (opcja <code>base</code>, a dla Leap także <code>leap_version</code>), patrz <a href="@forki#opcje-workflow">Tworzenie forków Zenit Linux</a>. Zainstalowanego systemu nie przełączasz na inną bazę instalatorem; służą do tego mechanizmy openSUSE.</p>
`,
};
