import type { Page } from "../lib/types.js";
import { site } from "../../site.config.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "wspolpraca",
  title: "Współpraca i zgłaszanie błędów",
  section: "Pomoc",
  description: "Gdzie znajdziesz kod Zenit Linux, jak zgłosić problem i jak pomóc.",
  body: `
<h2>Repozytoria</h2>
${table(
  ["Repozytorium", "Zawartość"],
  [
    [`<a href="${site.repos.distro}">Zenit</a>`, "Konfiguracja obrazu, lista pakietów i workflow budujący ISO."],
    [`<a href="${site.repos.installer}">Installer</a>`, "Konfiguracja Calamares, motyw, ekran wyboru środowisk i tryb live."],
    [`<a href="${site.repos.website}">website</a>`, "Źródła tej dokumentacji (TypeScript, HTML, CSS)."],
  ],
)}

<h2>Jak zgłosić błąd</h2>
<p>Otwórz zgłoszenie (<em>Issues</em>) w odpowiednim repozytorium: problemy z budową obrazu – w <em>Zenit</em>, z ekranami instalatora i trybem live – w <em>Installer</em>, literówki i błędy w dokumentacji – w <em>website</em>. Dobre zgłoszenie zawiera:</p>
<ul>
  <li>opcje użyte przy budowie (baza, init, tryb instalatora, środowisko, mode),</li>
  <li>sprzęt lub maszynę wirtualną oraz tryb rozruchu (BIOS/UEFI),</li>
  <li>na którym ekranie lub etapie instalacji wystąpił problem,</li>
  <li>zrzut ekranu albo fragment logu.</li>
</ul>

<h2>Poprawianie dokumentacji</h2>
<p>Strona jest statyczna i budowana z modułów TypeScript – każda strona dokumentacji to jeden plik w <code>src/content/</code>. Instrukcja jest w README repozytorium <em>website</em>. Po scaleniu zmian do gałęzi głównej workflow publikuje nową wersję w GitHub Pages.</p>
${callout("ok", "Dziękujemy", "<p>Zgłoszenia z prawdziwych instalacji są obecnie najcenniejszą pomocą – zobacz <a href=\"@ograniczenia\">Znane ograniczenia</a>.</p>")}
`,
};
