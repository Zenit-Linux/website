export const site = {
  name: "Zenit Linux",
  tagline: "Dystrybucja oparta na openSUSE, z instalatorem na cały ekran",
  lang: "pl",
  /** Ścieżka logo względem katalogu głównego strony (plik w public/). */
  logo: "assets/logo.svg",
  /** Favicon (może być to samo co logo). */
  favicon: "assets/logo.svg",
  github: "https://github.com/Zenit-Linux",
  repos: {
    distro: "https://github.com/Zenit-Linux/Zenit",
    installer: "https://github.com/Zenit-Linux/Installer",
    website: "https://github.com/Zenit-Linux/website",
  },
  /** Aktualna wersja dystrybucji (distro.version z manifestu obrazu). */
  version: "2026.11",
};

export type SiteConfig = typeof site;
