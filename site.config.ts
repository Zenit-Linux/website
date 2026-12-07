export const site = {
  name: "Zenit Linux",
  tagline: "Strona dla Zenit Linux",
  lang: "pl",
  /**
   * Logo i favicon – pliki z katalogu images/ (kopiowane do assets/ przy budowie).
   * Oryginał to images/logo.png; pozostałe to jego przycięte, zmniejszone wersje.
   */
  logo: {
    header: "icon.png",
    hero: "icon.png",
    favicon: "icon.png",
  },
  github: "https://github.com/Zenit-Linux",
  repos: {
    distro: "https://github.com/Zenit-Linux/Zenit",
    installer: "https://github.com/Zenit-Linux/Installer",
    website: "https://github.com/Zenit-Linux/website",
  },
  /** Aktualna wersja dystrybucji (distro.version z manifestu obrazu). */
  version: "2026.11",
  /**
   * Obrazy do pobrania (strona „Pobieranie”). Gdy będą gotowe, wpisz tu adres (url),
   * rozmiar i sumę SHA-256 – przycisk zmieni się z „Wkrótce” na działający link.
   */
  downloads: [
    {
      name: "Zenit Linux 2026.11 (x86_64)",
      desc: "Obraz ISO z pełnoekranowym instalatorem. Środowisko graficzne wybierasz podczas instalacji.",
      file: "zenit-2026.11-x86_64.iso",
      url: "",
      size: "",
      sha256: "",
    },
  ] as { name: string; desc: string; file: string; url: string; size: string; sha256: string }[],
};

export type SiteConfig = typeof site;
