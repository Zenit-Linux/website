import { site } from "../../site.config.js";
import type { Page } from "../lib/types.js";
import { desktops } from "../data/desktops.js";
import { esc } from "../lib/html.js";

const steps = ["Powitanie", "Język", "Klawiatura", "Dyski", "Użytkownik", "Środowisko", "Podsumowanie"];
const mockRows = desktops.filter((d) => ["plasma", "gnome", "xfce"].includes(d.id));

export const page: Page = {
  slug: "",
  title: "Strona główna",
  section: "Start",
  description: "Dokumentacja dystrybucji Zenit Linux: instalacja, środowiska graficzne, system atomowy i konfiguracja.",
  landing: true,
  body: `
<section class="hero">
  <div>
    <h1>${esc(site.name)}</h1>
    <p class="lead">System na bazie openSUSE (Tumbleweed, Slowroll albo Leap), który po starcie od razu pokazuje pełnoekranowy instalator. Środowisko graficzne wybierasz sam – spośród ${desktops.length - 1} dostępnych.</p>
    <div class="cta">
      <a class="btn primary" href="@pobieranie">Zdobądź obraz ISO</a>
      <a class="btn" href="@instalacja">Zainstaluj system</a>
      <a class="btn" href="@wprowadzenie">Czym jest Zenit?</a>
    </div>
  </div>
  <div class="mock" role="img" aria-label="Makieta instalatora Zenit Linux: lista kroków po lewej, wybór środowiska po prawej">
    <div class="mock-side">
      <img src="@@logo" alt="" width="36" height="36">
      <ol>${steps.map((s) => `<li${s === "Środowisko" ? ' class="on"' : ""}>${s}</li>`).join("")}</ol>
    </div>
    <div class="mock-main">
      <h3>Wybierz środowisko</h3>
      ${mockRows
        .map(
          (d, i) =>
            `<div class="row${i === 0 ? " sel" : ""}" style="--c:${d.accent}"><span class="dot"></span><span>${esc(d.name)}</span>${i === 0 ? '<span class="badge gold" style="margin-left:auto">★ domyślne</span>' : ""}</div>`,
        )
        .join("")}
      <div class="row" style="--c:#2F6BFF;opacity:.6"><span class="dot"></span><span>Blue Environment</span><span class="badge" style="margin-left:auto">wkrótce</span></div>
      <div class="foot"><span>Wstecz</span><span class="go">Dalej</span></div>
    </div>
  </div>
</section>

<div class="home-body">
  <dl class="facts">
    <div><dt>Baza</dt><dd>openSUSE Tumbleweed · Slowroll · Leap</dd></div>
    <div><dt>Instalator</dt><dd>Calamares, pełny ekran</dd></div>
    <div><dt>System plików</dt><dd>Btrfs (lub ext4, XFS)</dd></div>
    <div><dt>Warianty</dt><dd>zwykły albo atomowy</dd></div>
  </dl>

  <h2>Od czego zacząć</h2>
  <div class="cards">
    <a class="card" href="@pobieranie"><h3>Pobieranie i budowa ISO</h3><p>Obraz powstaje w GitHub Actions. Wybierz bazę, instalator i tryb systemu.</p></a>
    <a class="card" href="@wymagania"><h3>Wymagania</h3><p>Ile miejsca, pamięci i jakiego połączenia potrzebuje instalator.</p></a>
    <a class="card" href="@instalacja"><h3>Instalacja krok po kroku</h3><p>Każdy ekran instalatora, od powitania do pierwszego uruchomienia.</p></a>
    <a class="card" href="@srodowiska"><h3>Środowiska graficzne</h3><p>Pełna lista ${desktops.length - 1} środowisk z podziałem na bazy.</p></a>
    <a class="card" href="@atomic"><h3>System atomowy</h3><p>Root tylko do odczytu, migawki Btrfs i wycofywanie zmian.</p></a>
    <a class="card" href="@ograniczenia"><h3>Znane ograniczenia</h3><p>Co nie zostało jeszcze sprawdzone na prawdziwym sprzęcie.</p></a>
  </div>
</div>`,
};
