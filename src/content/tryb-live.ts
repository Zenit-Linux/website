import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "tryb-live",
  title: "Tryb live",
  section: "Instalacja",
  description: "Wypróbuj Zenit Linux bez instalacji i przejdź do instalatora, kiedy będziesz gotowy.",
  body: `
<p>Obraz ISO uruchamia się jako system live: działa z nośnika, bez zmian na dysku. Zachowanie zależy od trybu instalatora wybranego przy budowie obrazu.</p>

<h2>Tryb <code>fullscreen</code></h2>
<ol>
  <li>Display manager (SDDM) loguje automatycznie do specjalnej sesji instalatora.</li>
  <li>Sesja uruchamia minimalne środowisko Openbox (bez menu i skrótów) i pełnoekranowy ekran startowy z wyborem: <strong>Zainstaluj</strong>, <strong>Wypróbuj (live)</strong>, a także restart i wyłączenie komputera.</li>
  <li><em>Zainstaluj</em> otwiera instalator Calamares na cały ekran.</li>
  <li><em>Wypróbuj</em> przełącza automatyczne logowanie na sesję live i restartuje display manager, więc startuje środowisko graficzne obrazu. W tym trybie pozostaje skrót <strong>Zainstaluj Zenit Linux</strong>, który wraca do instalatora.</li>
</ol>
${callout("note", "Kiedy nie ma przycisku „Wypróbuj”", "<p>Jeśli obraz nie ma skonfigurowanej sesji live, ekran startowy oferuje tylko instalację (oraz restart i wyłączenie).</p>")}

<h2>Tryb <code>live-desktop</code></h2>
<p>Obraz startuje od razu do pulpitu wskazanego przy budowie opcją <code>desktop</code>. W menu aplikacji znajdziesz skrót <strong>Zainstaluj Zenit Linux</strong>.</p>

<h2>Porównanie</h2>
${table(
  ["", "fullscreen", "live-desktop"],
  [
    ["Pierwszy widok", "ekran Zainstaluj / Wypróbuj", "pulpit live"],
    ["Wybór środowiska", "w instalatorze, przez użytkownika", "przy budowie obrazu"],
    ["Środowisko w obrazie", "tylko minimalne Openbox dla instalatora", "pełne wybrane środowisko"],
    ["Dla kogo", "ISO do instalowania", "ISO do wypróbowania i pokazów"],
  ],
)}

<h2>Użytkownik live</h2>
<p>System live działa na tymczasowym koncie z automatycznym logowaniem i uprawnieniami <code>sudo</code> bez hasła. Konto jest usuwane z zainstalowanego systemu, a razem z nim wszelkie ślady sesji live (konfiguracja SDDM, reguły sudo, skrypty ekranu startowego).</p>

<h2>Połączenie z siecią w live</h2>
<p>Instalator potrzebuje internetu. W sesji instalatora dostępny jest aplet NetworkManagera do połączenia z Wi-Fi; kablowe łącze zwykle działa od razu.</p>
`,
};
