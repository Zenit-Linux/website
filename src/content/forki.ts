import type { Page } from "../lib/types.js";
import { callout, code, steps, table } from "../lib/html.js";

export const page: Page = {
  slug: "forki",
  title: "Tworzenie forków Zenit Linux",
  section: "System",
  description: "Jak stworzyć własną pochodną Zenit Linux: fork repozytoriów, tożsamość, logo i budowa obrazu.",
  body: `
<p>Zenit Linux został zaprojektowany tak, aby pochodna (np. „Zenit Linux Leap”) zmieniała możliwie mało: nazwę, identyfikator, bazę i identyfikator bootloadera. Poniżej znajdziesz drogę od forka do własnego obrazu ISO.</p>

<h2>Od forka do własnego obrazu</h2>
${steps([
  ["Zrób fork repozytoriów", "<p>Utwórz forki <a href=\"https://github.com/Zenit-Linux/Zenit\">Zenit</a> (konfiguracja obrazu, lista pakietów, workflow budujący ISO) oraz <a href=\"https://github.com/Zenit-Linux/Installer\">Installer</a> (Calamares, motyw, ekran wyboru środowisk). Sprawdź licencje repozytoriów, zanim zaczniesz rozpowszechniać pochodną.</p>"],
  ["Ustaw tożsamość", "<p>Zmień nazwę, identyfikator, bazę i identyfikator bootloadera w pliku konfiguracyjnym (sekcja poniżej).</p>"],
  ["Podmień logo", "<p>Logo instalatora jest osobnym plikiem w motywie, więc zmieniasz je bez ruszania reszty konfiguracji.</p>"],
  ["Zbuduj obraz", "<p>Uruchom workflow w swoim forku w GitHub Actions (sekcja <em>Budowa obrazu w forku</em>).</p>"],
  ["Sprawdź i opublikuj", "<p>Pobierz artefakt, <a href=\"@weryfikacja\">zweryfikuj go</a>, przetestuj w maszynie wirtualnej i dopiero potem udostępnij.</p>"],
])}

<h2>Tożsamość: /etc/zenit/distro.conf</h2>
<p>Plik z tożsamością dystrybucji i ustawieniami instalatora. Ma prostą składnię <code>NAZWA="wartość"</code> (jak plik do <code>source</code> w powłoce); linie zaczynające się od <code>#</code> to komentarze.</p>
${table(
  ["Klucz", "Znaczenie", "Przykład"],
  [
    ["<code>DISTRO_NAME</code>", "Pełna nazwa systemu", "<code>Zenit Linux</code>"],
    ["<code>DISTRO_SHORT</code>", "Nazwa skrócona", "<code>Zenit</code>"],
    ["<code>DISTRO_ID</code>", "Identyfikator (małe litery)", "<code>zenit</code>"],
    ["<code>DISTRO_VERSION</code>", "Wersja", "<code>2026.11</code>"],
    ["<code>DISTRO_URL</code>, <code>DISTRO_SUPPORT_URL</code>, <code>DISTRO_BUGS_URL</code>, <code>DISTRO_NOTES_URL</code>", "Odnośniki pokazywane w instalatorze", "adresy URL"],
    ["<code>BASE</code>", "Baza openSUSE", "<code>tumbleweed</code> | <code>slowroll</code> | <code>leap</code>"],
    ["<code>INIT</code>", "Init obrazu (domyślnie <code>systemd</code>; <code>zenitd</code> jest przeznaczony dla planowanej <a href=\"@edycja-eksperymentalna\">edycji eksperymentalnej</a>)", "<code>systemd</code> | <code>zenitd</code>"],
    ["<code>INSTALLER_MODE</code>", "Tryb instalatora", "<code>fullscreen</code> | <code>live-desktop</code>"],
    ["<code>ATOMIC</code>", "Wariant atomowy", "<code>true</code> | <code>false</code>"],
    ["<code>BOOTLOADER_ID</code>", "Nazwa wpisu rozruchowego (EFI)", "<code>zenit</code>"],
    ["<code>LIVE_USER</code>", "Konto systemu live", "nazwa użytkownika"],
    ["<code>LIVE_SESSION_FILE</code>", "Sesja uruchamiana po wybraniu „Wypróbuj”. Puste = brak przycisku.", "<code>plasma.desktop</code>"],
  ],
)}
${callout("note", "Pliku nie edytuj w zainstalowanym systemie", "<p>Ustawienia zapisane przez obraz (baza, init, tryb, atomowość) opisują sposób zbudowania systemu. Zmiana ich ręcznie nie przebuduje systemu – służą one narzędziom instalatora. Zmian tożsamości dokonuj w forku, przed budową obrazu.</p>")}

<h2>Przykład pochodnej na Leap</h2>
<p>Przykład pochodnej na Leap jest w repozytorium <a href="https://github.com/Zenit-Linux/Installer">Installer</a>, w katalogu <code>derivatives/</code>.</p>
${code(`DISTRO_NAME="Zenit Linux Leap"
DISTRO_ID="zenit-leap"
BASE="leap"
BOOTLOADER_ID="zenit-leap"`, "fragment przykładu")}

<h2>Budowa obrazu w forku</h2>
<p>Obrazy ISO powstają w workflow <strong>Zenit Linux ISO</strong> w repozytorium Zenit. W swoim forku uruchamiasz go ręcznie, wskazując opcje, a gotowy obraz pobierasz jako artefakt przebiegu.</p>
${steps([
  ["Otwórz Actions", "<p>W forku repozytorium Zenit wejdź w zakładkę <em>Actions</em> i wybierz workflow <em>Zenit Linux ISO</em>.</p>"],
  ["Uruchom workflow", "<p>Kliknij <em>Run workflow</em> i ustaw opcje z tabeli poniżej. Dla pierwszej próby wystarczą wartości domyślne.</p>"],
  ["Poczekaj na wynik", "<p>Budowa trwa długo (limit przebiegu to 240 minut) i działa w uprzywilejowanym kontenerze openSUSE. Postęp widać w logu, a podsumowanie wyborów na stronie przebiegu.</p>"],
  ["Pobierz artefakt", "<p>Na stronie przebiegu, w sekcji <em>Artifacts</em>, pobierz archiwum o nazwie <code>zenit-&lt;baza&gt;-&lt;init&gt;-&lt;tryb&gt;-&lt;instalator&gt;</code>. Artefakty są przechowywane 14 dni.</p>"],
])}

<h3>Opcje workflow</h3>
<div class="table-wrap"><table>
<thead><tr><th>Opcja</th><th>Wartości</th><th>Znaczenie</th></tr></thead>
<tbody>
<tr><td><code>installer_mode</code></td><td><code>fullscreen</code> (domyślnie), <code>live-desktop</code>, <code>none</code></td><td><strong>fullscreen</strong> – po starcie od razu pełnoekranowy instalator, bez środowiska graficznego. <strong>live-desktop</strong> – tryb live ze środowiskiem graficznym i skrótem do instalatora. <strong>none</strong> – bez instalatora.</td></tr>
<tr><td><code>desktop</code></td><td><code>none</code> (domyślnie) lub id środowiska</td><td>Środowisko trybu live. Wymagane przy <code>live-desktop</code>; przy pozostałych trybach musi zostać <code>none</code>. Lista id: <a href="@srodowiska">Środowiska graficzne</a>.</td></tr>
<tr><td><code>base</code></td><td><code>tumbleweed</code> (domyślnie), <code>leap</code>, <code>slowroll</code></td><td>Baza openSUSE. Szczegóły: <a href="@bazy">Bazy openSUSE</a>.</td></tr>
<tr><td><code>leap_version</code></td><td>np. <code>16.0</code></td><td>Wersja Leap, w formacie <code>X.Y</code>. Używana tylko dla <code>base=leap</code>.</td></tr>
<tr><td><code>mode</code></td><td><code>normal</code> (domyślnie), <code>atomic</code></td><td>Zwykły system albo atomowy. Wariant atomowy wymaga sekretu (patrz niżej) i jest opisany w <a href="@atomic">Systemie atomowym</a>.</td></tr>
<tr><td><code>atomic_name</code></td><td>tekst</td><td>Nazwa sekretu lub zmiennej repozytorium dla trybu atomic. Puste oznacza <code>ZENIT_ATOMIC</code>.</td></tr>
<tr><td><code>init</code></td><td><code>systemd</code> (domyślnie), <code>zenitd</code></td><td>Init zainstalowanego systemu i systemu live. <code>zenitd</code> jest eksperymentalny – patrz <a href="@edycja-eksperymentalna">Edycja eksperymentalna</a>.</td></tr>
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

<h3>Sekret dla trybu atomic</h3>
<p>Przed budową wariantu atomowego utwórz w forku (<em>Settings → Secrets and variables → Actions</em>) sekret <strong>albo</strong> zmienną o nazwie <code>ZENIT_ATOMIC</code> (lub inną, jeśli podasz ją w <code>atomic_name</code>). Jeśli istnieją obie, pierwszeństwo ma sekret. Wartość jest kluczem podpisu obrazu i nie trafia ani do obrazu, ani do logów. Jak sprawdzić podpis: <a href="@weryfikacja">Weryfikacja obrazu</a>.</p>
${callout("note", "Budowa lokalna", "<p>Obraz da się zbudować także na własnym hoście openSUSE, ale dokumentacja tej strony opisuje tylko budowę w GitHub Actions.</p>")}

<h2>Inne miejsca, które warto znać</h2>
${table(
  ["Ścieżka", "Zawartość"],
  [
    ["<code>/etc/zenit/atomic</code>", "Znacznik systemu atomowego (obecny tylko w wariancie atomowym)."],
    ["<code>/etc/calamares/</code>", "Konfiguracja instalatora (obecna w obrazie live, usuwana z zainstalowanego systemu razem ze śladami live)."],
    ["<code>/etc/sddm.conf.d/</code>", "Autologin w obrazie live; po instalacji sprzątany."],
  ],
)}
`,
};
