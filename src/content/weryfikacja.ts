import type { Page } from "../lib/types.js";
import { callout, code } from "../lib/html.js";

export const page: Page = {
  slug: "weryfikacja",
  title: "Weryfikacja obrazu",
  section: "System",
  description: "Jak sprawdzić sumę kontrolną ISO i podpis obrazu atomowego.",
  body: `
<h2>Suma kontrolna SHA-256</h2>
<p>Każdy obraz ma plik <code>.sha256</code>. Pobierz go razem z ISO do jednego katalogu i uruchom:</p>
${code(`sha256sum -c zenit-2026.11-x86_64.iso.sha256`, "Linux, macOS (coreutils)")}
<p>Wynik <code>OK</code> oznacza, że plik jest kompletny i nieuszkodzony.</p>

<h2>Podpis obrazu atomowego</h2>
<p>Dla <code>mode=atomic</code> obok ISO powstaje plik <code>.atomic.sig</code>. To podpis HMAC-SHA256 liczony z <em>zawartości pliku <code>.sha256</code></em> kluczem, którym jest wartość sekretu (lub zmiennej) repozytorium. Zawiera linię w formacie <code>hmac-sha256 &lt;podpis&gt;  &lt;nazwa pliku&gt;</code>.</p>
<p>Znając klucz, możesz sprawdzić podpis samodzielnie:</p>
${code(`openssl dgst -sha256 -hmac "$KLUCZ" zenit-2026.11-x86_64.iso.sha256
# porównaj wynik (po znaku "= ") z wartością w pliku .atomic.sig`, "weryfikacja")}
${callout("warn", "Zakres podpisu", "<p>To podpis symetryczny: ten sam klucz służy do podpisu i weryfikacji, więc zadziała tylko dla osób, które go znają. Nie zastępuje podpisu klucza publicznego i nie dowodzi pochodzenia obrazu wobec osób trzecich. Klucz trzymaj w sekrecie i nigdy nie publikuj go razem z obrazem.</p>")}
<p>Opis wymagań dla podpisu to interpretacja autorów obrazu; jeśli sekret ma służyć czemuś innemu, zmiana jest po stronie narzędzia budującego i skryptu CI w repozytorium Zenit.</p>
`,
};
