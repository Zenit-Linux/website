import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "edycja-eksperymentalna",
  title: "Edycja eksperymentalna",
  section: "System",
  description: "Planowana, niezmienna edycja Zenit Linux z własnym initem zenitd – czym ma być i czym różni się od głównego obrazu.",
  body: `
<p>Główny obraz Zenit Linux używa <strong>systemd</strong> jako menedżera init i tak jest zbudowany domyślnie. Równolegle planujemy osobną <strong>edycję eksperymentalną</strong> – system niezmienny (immutable) z własnym initem o nazwie <strong>zenitd</strong>.</p>
${callout("warn", "Edycja w planach", "<p>Edycja eksperymentalna jest dopiero planowana. Nie ma jeszcze obrazu do pobrania, a opisane tu założenia mogą się zmienić. Do codziennego użytku służy główny obraz z systemd.</p>")}

<h2>Główny obraz a edycja eksperymentalna</h2>
${table(
  ["", "Główny obraz", "Edycja eksperymentalna (plan)"],
  [
    ["Status", "Dostępny", "W planach"],
    ["Init", "<code>systemd</code>", "<code>zenitd</code> – własny init Zenit Linux"],
    ["System plików roota", "Btrfs, zapisywalny (opcjonalnie <a href=\"@atomic\">wariant atomowy</a>)", "Niezmienny"],
    ["Przeznaczenie", "Codzienne użytkowanie", "Testy i rozwój nowych rozwiązań"],
  ],
)}

<h2>Założenia</h2>
<ul>
  <li><strong>Niezmienny system.</strong> Podstawowa warstwa systemu nie jest modyfikowana w trakcie pracy; zmiany wprowadza się w kontrolowany sposób.</li>
  <li><strong>Własny init – zenitd.</strong> Zamiast systemd edycja ma używać initu rozwijanego w ramach projektu Zenit Linux.</li>
  <li><strong>Eksperymentalny charakter.</strong> Edycja ma służyć sprawdzaniu nowych pomysłów. Należy się spodziewać błędów i zmian bez zachowania zgodności wstecz.</li>
</ul>

<h2>Czego to nie zmienia</h2>
<p>Główny obraz pozostaje na systemd. Wybór edycji eksperymentalnej w przyszłości będzie dobrowolny i nie wpłynie na istniejące instalacje. Dokumentację samego <code>zenitd</code> jako narzędzia deweloperskiego prowadzimy w jego repozytorium, nie na tej stronie.</p>

<p>Szczegóły o obecnym wariancie z rootem tylko do odczytu znajdziesz na stronie <a href="@atomic">System atomowy</a>, a o opcjach budowy obrazu – w <a href="@forki#opcje-workflow">Tworzeniu forków Zenit Linux</a>.</p>
`,
};
