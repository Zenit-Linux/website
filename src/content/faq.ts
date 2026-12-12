import type { Page } from "../lib/types.js";

const qa: [string, string][] = [
  ["Czym Zenit różni się od zwykłego openSUSE?", "Zenit Linux zazwyczaj bazuje na openSUSE Tumbleweed, a pakiety i aktualizacje pochodzą z repozytoriów openSUSE. Zenit dodaje własny pełnoekranowy instalator z wyborem środowisk graficznych, przygotowany system live, opcjonalny wariant atomowy. Init to systemd, a w planach jest też niezmienna edycja eksperymentalna z własnym initem zenitd."],
  ["Jakiego initu używa Zenit Linux?", "Główny obraz używa <code>systemd</code>."],
  ["Czym będzie edycja eksperymentalna?", "To planowana, niezmienna edycja Zenit Linux z własnym initem <code>zenitd</code>. Jest dopiero w planach i nie ma jeszcze obrazu do pobrania – zobacz <a href=\"@edycja-eksperymentalna\">Edycja eksperymentalna</a>."],
  ["Którą bazę wybrać na początek?", "Tumbleweed – to wartość domyślna i tu dostępne są wszystkie środowiska. Jeśli ważniejsza jest stabilność, rozważ Leap; pamiętaj, że kilka środowisk (np. Hyprland, COSMIC) jest tam niedostępnych."],
  ["Czy mogę zainstalować kilka środowisk graficznych?", "Tak. Na ekranie wyboru środowiska zaznacz kilka kart; pierwsze będzie domyślne. Przy każdym logowaniu możesz wybrać inne w display managerze."],
  ["Czy instalacja działa bez internetu?", "Nie. Instalator wymaga połączenia, bo pobiera środowiska i pakiety z repozytoriów openSUSE."],
  ["Hasło roota?", "Domyślnie takie samo jak hasło utworzonego użytkownika (opcja ponownego użycia hasła w kroku „Użytkownik”)."],
  ["Czy mogę wypróbować system bez instalacji?", "Tak, jeśli obraz ma skonfigurowaną sesję live: w trybie <code>fullscreen</code> wybierz „Wypróbuj”, w <code>live-desktop</code> system startuje od razu do pulpitu."],
  ["Jak zbudować własny obraz?", "W GitHub Actions, w swoim forku: workflow „Zenit Linux ISO”, opcje opisane na stronie <a href=\"@forki#budowa-obrazu-w-forku\">Tworzenie forków Zenit Linux</a>. Gotowy obraz do pobrania znajdziesz na stronie <a href=\"@pobieranie\">Pobieranie</a>."],
  ["Dlaczego workflow odmawia budowy (desktop)?", "Środowisko graficzne wybieramy w workflow tylko dla <code>installer_mode=live-desktop</code>. Przy <code>fullscreen</code> i <code>none</code> zostaw <code>desktop=none</code> – środowisko wybierze użytkownik w instalatorze."],
  ["Dlaczego workflow odmawia budowy (atomic)?", "Tryb <code>atomic</code> wymaga sekretu albo zmiennej repozytorium (domyślnie <code>ZENIT_ATOMIC</code>). Dodaj ją w <em>Settings → Secrets and variables → Actions</em>."],
  ["Czy mogę zmienić logo i kolory?", "W swoim forku tak – zobacz <a href=\"@forki\">Tworzenie forków Zenit Linux</a>. W repozytorium strony kolory są w jednym pliku (<code>src/styles/theme.css</code>), a logo to pliki w katalogu <code>images/</code>."],
  ["Gdzie zgłosić błąd?", "Zobacz <a href=\"@wspolpraca\">Współpraca i zgłaszanie błędów</a>."],
];

export const page: Page = {
  slug: "faq",
  title: "Najczęstsze pytania",
  section: "Pomoc",
  description: "Krótkie odpowiedzi na pytania, które padają najczęściej.",
  body: qa.map(([q, a]) => `<h2>${q}</h2><p>${a}</p>`).join("\n"),
};
