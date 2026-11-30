import type { Page } from "../lib/types.js";
import { callout, code, table } from "../lib/html.js";

export const page: Page = {
  slug: "konfiguracja",
  title: "Konfiguracja systemu",
  section: "System",
  description: "Plik /etc/zenit/distro.conf i inne miejsca, w których Zenit Linux zapisuje swoje ustawienia.",
  body: `
<h2>/etc/zenit/distro.conf</h2>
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
    ["<code>INIT</code>", "Init obrazu", "<code>zenitd</code> | <code>systemd</code>"],
    ["<code>INSTALLER_MODE</code>", "Tryb instalatora", "<code>fullscreen</code> | <code>live-desktop</code>"],
    ["<code>ATOMIC</code>", "Wariant atomowy", "<code>true</code> | <code>false</code>"],
    ["<code>BOOTLOADER_ID</code>", "Nazwa wpisu rozruchowego (EFI)", "<code>zenit</code>"],
    ["<code>LIVE_USER</code>", "Konto systemu live", "nazwa użytkownika"],
    ["<code>LIVE_SESSION_FILE</code>", "Sesja uruchamiana po wybraniu „Wypróbuj”. Puste = brak przycisku.", "<code>plasma.desktop</code>"],
  ],
)}
${callout("note", "Pliku nie edytuj w zainstalowanym systemie", "<p>Ustawienia zapisane przez obraz (baza, init, tryb, atomowość) opisują sposób zbudowania systemu. Zmiana ich ręcznie nie przebuduje systemu – służą one narzędziom instalatora.</p>")}

<h2>Inne miejsca</h2>
${table(
  ["Ścieżka", "Zawartość"],
  [
    ["<code>/etc/zenit/atomic</code>", "Znacznik systemu atomowego (obecny tylko w wariancie atomowym)."],
    ["<code>/etc/calamares/</code>", "Konfiguracja instalatora (obecna w obrazie live, usuwana z zainstalowanego systemu razem ze śladami live)."],
    ["<code>/etc/sddm.conf.d/</code>", "Autologin w obrazie live; po instalacji sprzątany."],
  ],
)}

<h2>Pochodne dystrybucje</h2>
<p>Instalator został zaprojektowany tak, aby pochodna (np. „Zenit Linux Leap”) zmieniała tylko jeden plik konfiguracyjny: nazwę, identyfikator, bazę i identyfikator bootloadera. Logo instalatora jest osobnym plikiem w motywie. Przykład pochodnej na Leap jest w repozytorium <a href="https://github.com/Zenit-Linux/Installer">Installer</a>, w katalogu <code>derivatives/</code>.</p>
${code(`DISTRO_NAME="Zenit Linux Leap"
DISTRO_ID="zenit-leap"
BASE="leap"
BOOTLOADER_ID="zenit-leap"`, "fragment przykładu")}
`,
};
