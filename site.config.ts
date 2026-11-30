export const site = {
  name: "Zenit Linux",
  tagline: "Dystrybucja oparta na openSUSE, z instalatorem na cały ekran",
  lang: "pl",
  /**
   * Logo i favicon jako kod SVG wbudowany w stronę (data URI) – nie wymaga żadnych
   * plików w repozytorium. Aby zmienić logo, podmień ten SVG.
   */
  logoSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
    '<rect width="64" height="64" rx="14" fill="#d4a93a"/>' +
    '<path d="M16 18h32v7L26 41h22v7H16v-7l22-16H16z" fill="#1a1405"/>' +
    "</svg>",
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
