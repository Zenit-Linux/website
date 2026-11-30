import type { Page } from "../lib/types.js";
import { callout } from "../lib/html.js";
import { desktops } from "../data/desktops.js";
import { esc } from "../lib/html.js";

const real = desktops.filter((d) => !d.placeholder).length;
const baseLabel: Record<string, string> = { tumbleweed: "Tumbleweed", slowroll: "Slowroll", leap: "Leap" };

const items = desktops
  .map(
    (d) => `<li class="desk${d.placeholder ? " placeholder" : ""}" style="--c:${d.accent}" data-bases="${d.bases.join(" ")}" data-id="${d.id}" data-name="${esc(d.name.toLowerCase())}">
<div class="t">${esc(d.name)}${d.recommended ? '<span class="badge gold">polecane</span>' : ""}${d.placeholder ? '<span class="badge">wkrótce</span>' : ""}</div>
<p>${esc(d.desc)}</p>
<div class="meta"><span class="badge">${esc(d.type)}</span><span class="badge">${d.dm.toUpperCase()}</span>${
      d.bases.length < 3 ? `<span class="badge">${d.bases.map((b) => baseLabel[b]).join(" · ")}</span>` : ""
    }<span class="badge"><code>${esc(d.id)}</code></span></div></li>`,
  )
  .join("\n");

export const page: Page = {
  slug: "srodowiska",
  title: "Środowiska graficzne",
  section: "Instalacja",
  description: `Katalog ${real} środowisk graficznych i menedżerów okien dostępnych w instalatorze Zenit Linux.`,
  body: `
<p>Na ekranie <em>Środowisko</em> instalator pokazuje wszystkie poniższe pozycje. Środowiska niedostępne w wybranej bazie openSUSE są wyszarzone. Poza ${real} działającymi środowiskami jest jeszcze jeden placeholder – <strong>Blue Environment</strong>, własne środowisko Zenit, które jest widoczne, ale nie można go wybrać.</p>

<h2>Jak wybierać</h2>
<ul>
  <li>Klik na kartę zaznacza ją; możesz zaznaczyć <strong>kilka</strong> środowisk naraz.</li>
  <li>Pierwsze zaznaczone jest <strong>domyślne</strong> (gwiazdka) i to w nim wylądujesz po zalogowaniu. Pozostałe wybierzesz w display managerze.</li>
  <li>Do ekranu logowania używany jest <strong>SDDM</strong>; gdy domyślnym środowiskiem jest <strong>GNOME</strong>, instalator ustawia <strong>GDM</strong>.</li>
  <li>Instalator sam dobiera wspólne pakiety X11/Wayland i pobiera pakiety z repozytoriów openSUSE.</li>
</ul>
${callout("warn", "Pakiety poza wzorcami", "<p>Nazwy pakietów w mniej popularnych środowiskach (COSMIC, Wayfire, Hyprland, Budgie, Qtile, Labwc) wymagają jeszcze weryfikacji na prawdziwych repozytoriach. Brakujące pakiety są pomijane, więc środowisko może być wtedy niepełne.</p>")}

<h2>Katalog</h2>
<div class="filters">
  <label for="f-base">Baza:</label>
  <select id="f-base" data-desk-base>
    <option value="">wszystkie</option>
    <option value="tumbleweed">Tumbleweed</option>
    <option value="slowroll">Slowroll</option>
    <option value="leap">Leap</option>
  </select>
  <label for="f-q">Szukaj:</label>
  <input id="f-q" type="search" placeholder="np. kafelkowy, Wayland" data-desk-query>
  <span class="badge" data-desk-count>${desktops.length}</span>
</div>
<ul class="desk-grid" data-desk-grid>
${items}
</ul>
<p>Identyfikator (<code>id</code>) jest używany m.in. w opcji <code>desktop</code> przy budowie obrazu w trybie <code>live-desktop</code>.</p>

<h2>Wybór według potrzeb</h2>
<ul>
  <li><strong>Kompletny pulpit:</strong> KDE Plasma (polecane, wybór domyślny w Zenit), GNOME, Cinnamon, MATE, Budgie, COSMIC.</li>
  <li><strong>Lekki sprzęt:</strong> Xfce, LXQt, LXDE.</li>
  <li><strong>Kafelkowe, sterowane z klawiatury:</strong> i3, Sway, Hyprland, bspwm, Awesome, Qtile.</li>
  <li><strong>Minimalne menedżery okien:</strong> Openbox, Fluxbox, IceWM, JWM, Labwc, Wayfire, Enlightenment.</li>
</ul>
`,
};
