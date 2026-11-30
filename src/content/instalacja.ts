import type { Page } from "../lib/types.js";
import { callout, steps, table } from "../lib/html.js";

export const page: Page = {
  slug: "instalacja",
  title: "Instalacja krok po kroku",
  section: "Instalacja",
  description: "Wszystkie ekrany instalatora Zenit Linux – od uruchomienia obrazu do pierwszego startu zainstalowanego systemu.",
  body: `
<h2>Start obrazu</h2>
<p>Uruchom komputer z pendrive'a lub ISO. Dalsze kroki zależą od trybu, w którym obraz został zbudowany (<a href="@pobieranie">opcja <code>installer_mode</code></a>):</p>
${table(
  ["Tryb", "Co zobaczysz"],
  [
    ["<code>fullscreen</code>", "Ekran startowy z wyborem <strong>Zainstaluj</strong> lub <strong>Wypróbuj (live)</strong>. Przycisk „Wypróbuj” jest dostępny tylko wtedy, gdy obraz ma skonfigurowaną sesję live."],
    ["<code>live-desktop</code>", "Od razu pulpit live z wybranym środowiskiem. Instalator uruchomisz skrótem <strong>Zainstaluj Zenit Linux</strong>."],
    ["<code>none</code>", "Obraz bez instalatora – tej strony instalacji nie dotyczy."],
  ],
)}
<p>Więcej o trybie live: <a href="@tryb-live">Tryb live</a>.</p>

<h2>Ekrany instalatora</h2>
<p>Instalator działa na cały ekran, a lista kroków jest po lewej stronie. Kolejność jest stała.</p>
${steps([
  ["Powitanie", "<p>Wybierasz język instalatora i widzisz wynik sprawdzania wymagań (<a href=\"@wymagania\">Wymagania systemowe</a>). Znajdziesz tu też odnośniki do pomocy i znanych problemów.</p>"],
  ["Lokalizacja", "<p>Wskazujesz region i strefę czasową. Domyślnie ustawiona jest Europa/Warszawa; wykrywanie lokalizacji przez internet jest wyłączone, więc wybór robisz ręcznie.</p>"],
  ["Klawiatura", "<p>Wybierasz model i układ klawiatury; możesz sprawdzić go w polu testowym.</p>"],
  ["Dyski", "<p>Wybierasz, gdzie zainstalować system. Domyślnie zaznaczone jest wymazanie dysku. Szczegóły i tryb ręczny: <a href=\"@dyski\">Dyski i system plików</a>.</p>"],
  ["Użytkownik", "<p>Podajesz nazwę użytkownika, nazwę komputera i hasło. Konto trafia do grupy <code>wheel</code> (administrator przez <code>sudo</code>), a także <code>users</code>, <code>video</code>, <code>audio</code> i <code>render</code>. Hasło administratora (root) jest domyślnie takie samo jak hasło użytkownika, bo <code>sudo</code> w openSUSE pyta o hasło roota. Minimalna długość hasła to 4 znaki, a słabe hasła są dozwolone.</p>"],
  ["Środowisko", "<p>Własny ekran Zenit: siatka kart ze środowiskami graficznymi. Kliknięcie zaznacza kartę, można wybrać kilka. Pierwsze zaznaczone jest domyślne i oznaczone gwiazdką. Szczegóły: <a href=\"@srodowiska\">Środowiska graficzne</a>.</p>"],
  ["Podsumowanie", "<p>Ostatni moment na zmiany – lista wszystkiego, co instalator zrobi. Dopiero przycisk instalacji rozpoczyna zapis na dysk.</p>"],
  ["Instalacja", "<p>Instalator wykonuje zadania po kolei; w tym czasie nie można wrócić ani anulować. Pasek postępu pokazuje bieżący etap.</p>"],
  ["Zakończenie", "<p>Po instalacji możesz od razu uruchomić komputer ponownie (opcja jest domyślnie zaznaczona). Wyjmij nośnik instalacyjny przed startem.</p>"],
])}

<h2>Co dzieje się podczas instalacji</h2>
<ol>
  <li>Partycjonowanie, montowanie i rozpakowanie systemu z obrazu.</li>
  <li>Konfiguracja identyfikatora maszyny, <code>fstab</code>, lokalizacji, klawiatury i użytkowników, sieci oraz zegara sprzętowego.</li>
  <li>Instalacja pakietów wspólnych przez <code>zypper</code>: NetworkManager z apletem, Bluetooth (bluez), PipeWire z WirePlumber, <code>xdg-desktop-portal</code>, Flatpak, Firefox, Plymouth i firewalld. Pakiety niedostępne w wybranej bazie są pomijane.</li>
  <li>Instalacja wybranych środowisk graficznych i ustawienie display managera.</li>
  <li>Wariant atomowy: przygotowanie roota tylko do odczytu i migawek (<a href="@atomic">System atomowy</a>).</li>
  <li>Generowanie initramfs (dracut) i instalacja GRUB2.</li>
  <li>Włączenie usług, sprzątanie śladów trybu live i usunięcie użytkownika live.</li>
</ol>

${callout("note", "Po instalacji", "<p>Zainstalowany system startuje do trybu graficznego z wybranym display managerem (SDDM; GDM, gdy domyślnym środowiskiem jest GNOME). Programy instalatora i sesja live są usuwane.</p>")}
`,
};
