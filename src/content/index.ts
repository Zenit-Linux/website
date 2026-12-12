import { site } from "../../site.config.js";
import type { Page } from "../lib/types.js";
import { desktops } from "../data/desktops.js";
import { esc } from "../lib/html.js";

export const page: Page = {
  slug: "",
  title: "Strona główna",
  section: "Start",
  description: "Dokumentacja dystrybucji Zenit Linux: pobieranie, instalacja, środowiska graficzne, system atomowy, edycja eksperymentalna i tworzenie forków.",
  landing: true,
  body: `
<section class="hero">
  <div>
    <h1>${esc(site.name)}</h1>
    <p class="lead">System na bazie openSUSE (zazwyczaj Tumbleweed), który po starcie od razu pokazuje pełnoekranowy instalator. Środowisko graficzne wybierasz sam – spośród ${desktops.length - 1} dostępnych.</p>
    <div class="cta">
      <a class="btn primary" href="@pobieranie">Pobierz Zenit Linux</a>
      <a class="btn" href="@instalacja">Zainstaluj system</a>
      <a class="btn" href="@wprowadzenie">Czym jest Zenit?</a>
    </div>
  </div>
  <div class="hero-art">
    <img src="@@logo-hero" alt="Logo Zenit Linux: księżyc nad pikselowymi górami" width="512" height="512">
  </div>
</section>

<div class="home-body">
  <dl class="facts">
    <div><dt>Baza</dt><dd>zazwyczaj openSUSE Tumbleweed (także Slowroll i Leap)</dd></div>
    <div><dt>Instalator</dt><dd>Calamares, pełny ekran</dd></div>
    <div><dt>System plików</dt><dd>Btrfs</dd></div>
    <div><dt>Init</dt><dd>systemd</dd></div>
    <div><dt>Warianty</dt><dd>zwykły albo atomowy</dd></div>
  </dl>

  <h2>Od czego zacząć</h2>
  <div class="cards">
    <a class="card" href="@pobieranie"><h3>Pobieranie</h3><p>Pobierz obraz ISO, sprawdź sumę kontrolną i nagraj go na pendrive.</p></a>
    <a class="card" href="@wymagania"><h3>Wymagania</h3><p>Ile miejsca, pamięci i jakiego połączenia potrzebuje instalator.</p></a>
    <a class="card" href="@instalacja"><h3>Instalacja krok po kroku</h3><p>Każdy ekran instalatora, od powitania do pierwszego uruchomienia.</p></a>
    <a class="card" href="@srodowiska"><h3>Środowiska graficzne</h3><p>Pełna lista ${desktops.length - 1} środowisk z podziałem na bazy.</p></a>
    <a class="card" href="@atomic"><h3>System atomowy</h3><p>Root tylko do odczytu, migawki Btrfs i wycofywanie zmian.</p></a>
    <a class="card" href="@edycja-eksperymentalna"><h3>Edycja eksperymentalna</h3><p>Planowana niezmienna edycja z własnym initem zenitd.</p></a>
    <a class="card" href="@forki"><h3>Tworzenie forków Zenit Linux</h3><p>Własna pochodna dystrybucja: nazwa, baza, logo i budowa obrazu.</p></a>
  </div>
</div>`,
};
