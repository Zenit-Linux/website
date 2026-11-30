import type { Page } from "../lib/types.js";
import { callout, code, steps, table } from "../lib/html.js";

export const page: Page = {
  slug: "pobieranie",
  title: "Pobieranie i budowa ISO",
  section: "Instalacja",
  description: "Obraz Zenit Linux budujesz w GitHub Actions, wybierając bazę, instalator, środowisko i tryb systemu.",
  body: `
<p>Obrazy ISO powstają w workflow <strong>Zenit Linux ISO</strong> w repozytorium <a href="https://github.com/Zenit-Linux/Zenit">Zenit</a>. Uruchamiasz go ręcznie, wskazując opcje, a gotowy obraz pobierasz jako artefakt przebiegu.</p>

<h2>Jak zbudować obraz</h2>
${steps([
  ["Otwórz Actions", "<p>W repozytorium Zenit (własnym forku lub organizacyjnym) wejdź w zakładkę <em>Actions</em> i wybierz workflow <em>Zenit Linux ISO</em>.</p>"],
  ["Uruchom workflow", "<p>Kliknij <em>Run workflow</em> i ustaw opcje z tabeli poniżej. Dla pierwszej próby wystarczą wartości domyślne.</p>"],
  ["Poczekaj na wynik", "<p>Budowa trwa długo (limit przebiegu to 240 minut) i działa w uprzywilejowanym kontenerze openSUSE. Postęp widać w logu, a podsumowanie wyborów na stronie przebiegu.</p>"],
  ["Pobierz artefakt", "<p>Na stronie przebiegu, w sekcji <em>Artifacts</em>, pobierz archiwum o nazwie <code>zenit-&lt;baza&gt;-&lt;init&gt;-&lt;tryb&gt;-&lt;instalator&gt;</code>. Artefakty są przechowywane 14 dni.</p>"],
])}

<h2>Opcje workflow</h2>
<div class="table-wrap"><table>
<thead><tr><th>Opcja</th><th>Wartości</th><th>Znaczenie</th></tr></thead>
<tbody>
<tr><td><code>installer_mode</code></td><td><code>fullscreen</code> (domyślnie), <code>live-desktop</code>, <code>none</code></td><td><strong>fullscreen</strong> – po starcie od razu pełnoekranowy instalator, bez środowiska graficznego. <strong>live-desktop</strong> – tryb live ze środowiskiem graficznym i skrótem do instalatora. <strong>none</strong> – bez instalatora.</td></tr>
<tr><td><code>desktop</code></td><td><code>none</code> (domyślnie) lub id środowiska</td><td>Środowisko trybu live. Wymagane przy <code>live-desktop</code>; przy pozostałych trybach musi zostać <code>none</code>. Lista id: <a href="@srodowiska">Środowiska graficzne</a>.</td></tr>
<tr><td><code>base</code></td><td><code>tumbleweed</code> (domyślnie), <code>leap</code>, <code>slowroll</code></td><td>Baza openSUSE. Szczegóły: <a href="@bazy">Bazy openSUSE</a>.</td></tr>
<tr><td><code>leap_version</code></td><td>np. <code>16.0</code></td><td>Wersja Leap, w formacie <code>X.Y</code>. Używana tylko dla <code>base=leap</code>.</td></tr>
<tr><td><code>mode</code></td><td><code>normal</code> (domyślnie), <code>atomic</code></td><td>Zwykły system albo atomowy. Wariant atomowy wymaga sekretu (patrz niżej) i jest opisany w <a href="@atomic">Systemie atomowym</a>.</td></tr>
<tr><td><code>atomic_name</code></td><td>tekst</td><td>Nazwa sekretu lub zmiennej repozytorium dla trybu atomic. Puste oznacza <code>ZENIT_ATOMIC</code>.</td></tr>
<tr><td><code>init</code></td><td><code>zenitd</code> (domyślnie), <code>systemd</code></td><td>Init zainstalowanego systemu i systemu live.</td></tr>
<tr><td><code>host_image</code></td><td>tekst</td><td>Obraz kontenera budującego. Puste: Tumbleweed dla <code>tumbleweed</code> i <code>slowroll</code>, <code>leap:&lt;wersja&gt;</code> dla Leap.</td></tr>
<tr><td><code>zenit_version</code></td><td>tekst</td><td>Wersja dystrybucji. Puste oznacza wersję z manifestu obrazu (obecnie 2026.11).</td></tr>
<tr><td><code>zlb_source</code>, <code>zlb_version</code>, <code>zlb_ref</code></td><td>&nbsp;</td><td>Wybierają, skąd workflow pobiera narzędzie budujące obraz (gotowe wydanie albo kod źródłowy). Zwykle zostaw domyślne.</td></tr>
</tbody></table></div>

<h3>Reguły, które sprawdza workflow</h3>
<p>Zanim zacznie się właściwa budowa, workflow weryfikuje wybory i przerywa z czytelnym błędem, jeśli:</p>
<ul>
  <li><code>installer_mode=live-desktop</code>, a <code>desktop</code> to <code>none</code>;</li>
  <li><code>installer_mode</code> to <code>fullscreen</code> lub <code>none</code>, a <code>desktop</code> nie jest <code>none</code> (środowisko wybiera wtedy użytkownik w instalatorze);</li>
  <li><code>base=leap</code> i brakuje <code>leap_version</code> w formacie <code>X.Y</code>;</li>
  <li><code>mode=atomic</code>, a w repozytorium nie ma sekretu ani zmiennej o nazwie z <code>atomic_name</code>.</li>
</ul>

<h2>Sekret dla trybu atomic</h2>
<p>Przed budową wariantu atomowego utwórz w repozytorium (<em>Settings → Secrets and variables → Actions</em>) sekret <strong>albo</strong> zmienną o nazwie <code>ZENIT_ATOMIC</code> (lub inną, jeśli podasz ją w <code>atomic_name</code>). Jeśli istnieją obie, pierwszeństwo ma sekret. Wartość jest kluczem podpisu obrazu i nie trafia ani do obrazu, ani do logów. Jak sprawdzić podpis: <a href="@weryfikacja">Weryfikacja obrazu</a>.</p>

<h2>Co dostajesz</h2>
${table(
  ["Plik", "Zawartość"],
  [
    ["<code>zenit-2026.11-x86_64.iso</code>", "Obraz do nagrania na pendrive lub uruchomienia w maszynie wirtualnej."],
    ["<code>….iso.sha256</code>", "Suma kontrolna SHA-256 obrazu."],
    ["<code>….packages</code>", "Lista pakietów zawartych w obrazie."],
    ["<code>….atomic.sig</code>", "Podpis HMAC-SHA256 – tylko dla <code>mode=atomic</code>."],
  ],
)}

<h2>Nagranie na pendrive</h2>
${code(`# UWAGA: dd nadpisuje cały wskazany dysk. Sprawdź nazwę urządzenia (lsblk)!
lsblk
sudo dd if=zenit-2026.11-x86_64.iso of=/dev/sdX bs=4M status=progress conv=fsync`, "Linux")}
<p>Na Windows i macOS możesz użyć dowolnego programu do nagrywania obrazów w trybie DD (np. Rufus w trybie „obraz DD”, balenaEtcher). W maszynie wirtualnej uruchom ISO jako płytę; włącz UEFI, jeśli chcesz sprawdzić tryb UEFI.</p>
${callout("note", "Budowa lokalna", "<p>Obraz da się zbudować także na własnym hoście openSUSE, ale dokumentacja tej strony opisuje tylko budowę w GitHub Actions.</p>")}
`,
};
