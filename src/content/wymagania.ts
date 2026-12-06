import type { Page } from "../lib/types.js";
import { callout, table } from "../lib/html.js";

export const page: Page = {
  slug: "wymagania",
  title: "Wymagania systemowe",
  section: "Instalacja",
  description: "Minimalne zasoby i warunki, które instalator Zenit Linux sprawdza na starcie.",
  body: `
<p>Na pierwszym ekranie instalator sprawdza wymagania i nie pozwoli iść dalej, dopóki niezbędne warunki nie są spełnione.</p>

<h2>Sprawdzane przez instalator</h2>
${table(
  ["Warunek", "Wartość", "Czy blokuje instalację"],
  [
    ["Miejsce na dysku", "co najmniej 25 GB", "tak"],
    ["Pamięć RAM", "co najmniej 2 GB", "tak"],
    ["Uprawnienia administratora", "instalator działa jako root", "tak"],
    ["Połączenie z internetem", "test na <code>download.opensuse.org</code>", "tak"],
    ["Zasilanie", "podłączony zasilacz (laptopy)", "nie – tylko ostrzeżenie"],
  ],
)}
${callout("warn", "Internet jest potrzebny", "<p>Wybrane środowiska graficzne i część pakietów są pobierane z repozytoriów openSUSE podczas instalacji, dlatego instalator wymaga działającego internetu. Instalacja całkowicie offline nie jest obecnie dostępna.</p>")}

<h2>Architektura i rozruch</h2>
<ul>
  <li>Obraz jest budowany dla <code>x86_64</code>.</li>
  <li>Obsługiwany jest rozruch BIOS i UEFI; w UEFI instalator tworzy partycję systemową EFI.</li>
  <li>Bootloaderem jest GRUB2; instalator dodaje też wpis zapasowy (EFI fallback).</li>
</ul>

<h2>Zalecenia praktyczne</h2>
<ul>
  <li>Zenit Linux używa Btrfs; w wariancie atomowym potrzebujesz miejsca na migawki – nie zmniejszaj głównej partycji poniżej 20 GiB.</li>
  <li>Lżejsze środowiska (Xfce, LXQt, LXDE, menedżery okien) sprawdzą się lepiej na słabszym sprzęcie niż Plasma czy GNOME.</li>
  <li>Karta Wi-Fi może wymagać firmware; obraz zawiera pakiet <code>kernel-firmware-all</code> i narzędzia do połączeń sieciowych.</li>
</ul>
`,
};
