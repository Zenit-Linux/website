import type { Page } from "../lib/types.js";
import { callout, code, table } from "../lib/html.js";

export const page: Page = {
  slug: "atomic",
  title: "System atomowy",
  section: "System",
  description: "Niemutowalny wariant Zenit Linux: root tylko do odczytu, migawki i bezpieczne wycofywanie zmian.",
  body: `
<p>W wariancie atomowym katalog główny jest montowany <strong>tylko do odczytu</strong>. Zmiany w systemie (aktualizacje, instalacja i usuwanie pakietów) trafiają do <strong>nowej migawki</strong> Btrfs i wchodzą w życie po restarcie. Jeśli coś pójdzie źle, wracasz do poprzedniej migawki.</p>

${callout("note", "Edycja eksperymentalna", "<p>Osobno planujemy niezmienną edycję z własnym initem <code>zenitd</code> – patrz <a href=\"@edycja-eksperymentalna\">Edycja eksperymentalna</a>. Ta strona dotyczy obecnego wariantu atomowego na systemd.</p>")}

<h2>Jak to działa</h2>
<ul>
  <li><code>/</code> ma w <code>fstab</code> opcję <code>ro</code>, a GRUB dostaje <code>ro</code> w parametrach jądra.</li>
  <li><code>/etc</code> jest nakładką overlayfs (dane w <code>/var/lib/overlay/etc</code>), więc konfigurację nadal możesz edytować, ale poza migawką roota – podobnie jak w openSUSE MicroOS.</li>
  <li>Instalator tworzy konfigurację <code>snapper</code> dla roota i migawkę początkową.</li>
  <li>Plik <code>/etc/zenit/atomic</code> oznacza system jako atomowy.</li>
</ul>
${callout("note", "Btrfs", "<p>Migawki opierają się na Btrfs, którego Zenit Linux używa na każdej instalacji.</p>")}

<h2>Polecenie <code>zenit-atomic</code></h2>
<p>To nakładka na <code>transactional-update</code> i <code>snapper</code>. Działa tylko w systemie atomowym (inaczej zgłasza, że brakuje <code>/etc/zenit/atomic</code>).</p>
${table(
  ["Polecenie", "Działanie"],
  [
    ["<code>zenit-atomic update</code>", "Pełna aktualizacja (<code>zypper dup</code>) w nowej migawce."],
    ["<code>zenit-atomic install PAKIET…</code>", "Instaluje pakiety w nowej migawce."],
    ["<code>zenit-atomic remove PAKIET…</code>", "Usuwa pakiety w nowej migawce."],
    ["<code>zenit-atomic shell</code>", "Powłoka w nowej migawce; zmiany obowiązują po restarcie."],
    ["<code>zenit-atomic rollback [NR]</code>", "Powrót do poprzedniej lub wskazanej migawki."],
    ["<code>zenit-atomic status</code>", "Lista migawek roota (snapper)."],
    ["<code>zenit-atomic reboot</code>", "Restart do nowej migawki."],
  ],
)}

<h3>Typowa aktualizacja</h3>
${code(`sudo zenit-atomic update     # zmiany idą do nowej migawki
sudo zenit-atomic status     # sprawdź listę migawek
sudo zenit-atomic reboot     # uruchom system z nową migawką`, "przykład")}

<h3>Cofnięcie zmian</h3>
${code(`sudo zenit-atomic status        # znajdź numer migawki
sudo zenit-atomic rollback 12   # wróć do migawki nr 12
sudo zenit-atomic reboot`, "przykład")}

<h2>Budowa obrazu atomowego</h2>
<p>Wybierz <code>mode=atomic</code> w workflow i przygotuj sekret lub zmienną repozytorium z kluczem podpisu – patrz <a href="@forki#sekret-dla-trybu-atomic">Tworzenie forków Zenit Linux</a>. Obok ISO powstanie plik <code>.atomic.sig</code>; jak go sprawdzić, opisuje <a href="@weryfikacja">Weryfikacja obrazu</a>.</p>
${callout("warn", "Nie sprawdzono na sprzęcie", "<p>Wariant atomowy nie był jeszcze uruchamiany w prawdziwej instalacji. Przed użyciem na ważnym komputerze przetestuj go w maszynie wirtualnej.</p>")}
`,
};
