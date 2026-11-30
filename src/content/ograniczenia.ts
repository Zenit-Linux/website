import type { Page } from "../lib/types.js";
import { callout } from "../lib/html.js";

export const page: Page = {
  slug: "ograniczenia",
  title: "Znane ograniczenia",
  section: "Pomoc",
  description: "Uczciwa lista tego, co w Zenit Linux nie zostało jeszcze sprawdzone albo nie działa.",
  body: `
<p>Zenit Linux jest we wczesnej fazie rozwoju. Poniższa lista pochodzi z uwag autorów obrazu i instalatora; będzie się zmieniać, gdy kolejne elementy zostaną sprawdzone.</p>

<h2>Niezweryfikowane na prawdziwym sprzęcie</h2>
<ul>
  <li><strong>Instalator pod Calamares.</strong> Konfiguracja została zwalidowana składniowo (YAML, XML, Bash, Python), ale nie była jeszcze przeprowadzona w pełnej instalacji. Ścieżka obrazu systemu live i ładowanie własnego ekranu wyboru środowisk wymagają potwierdzenia na pierwszej budowie.</li>
  <li><strong>Wariant atomowy</strong> (<a href="@atomic">System atomowy</a>) – nie testowany w prawdziwej instalacji.</li>
  <li><strong>zenitd jako init instalatora i obrazu</strong> – nie testowany na sprzęcie ani w maszynie wirtualnej z pełnym graficznym startem. Jeśli masz problem, zbuduj obraz z <code>init=systemd</code>.</li>
  <li><strong>Bazy Leap i Slowroll</strong> – adresy repozytoriów i nazwa pakietu wydania Leap 16 do potwierdzenia.</li>
</ul>

<h2>Ograniczenia funkcjonalne</h2>
<ul>
  <li><strong>Instalacja wymaga internetu.</strong> Środowiska graficzne i część pakietów są pobierane z repozytoriów podczas instalacji.</li>
  <li><strong>Display manager w sesji live to SDDM.</strong> Inne display managery nie mają jeszcze odpowiednika konfiguracji live.</li>
  <li><strong>Blue Environment</strong> to placeholder – nie można go wybrać.</li>
  <li><strong>Niektóre środowiska mogą być niepełne.</strong> Chodzi głównie o COSMIC, Wayfire, Hyprland, Budgie, Qtile i Labwc – nazwy pakietów wymagają weryfikacji; brakujące pakiety są pomijane.</li>
  <li><strong>Interfejs instalatora jest po polsku.</strong> Własne ekrany Zenit nie mają jeszcze tłumaczeń; wbudowane ekrany Calamares tłumaczą się same.</li>
  <li><strong>Logo i kolory</strong> nie są ostateczne i mogą się zmienić.</li>
</ul>

${callout("note", "Pomóż nam", "<p>Najbardziej brakuje raportów z prawdziwych instalacji: sprzęt, baza, tryb, init i co poszło nie tak. Zobacz <a href=\"@wspolpraca\">Współpraca i zgłaszanie błędów</a>.</p>")}
`,
};
