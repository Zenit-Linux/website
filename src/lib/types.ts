export type BaseId = "tumbleweed" | "slowroll" | "leap";

export interface Desktop {
  id: string;
  name: string;
  /** Protokół wyświetlania, np. "X11 + Wayland" */
  type: string;
  /** Display manager używany przy tym środowisku */
  dm: "sddm" | "gdm";
  desc: string;
  /** Bazy openSUSE, na których środowisko jest dostępne */
  bases: BaseId[];
  /** Kolor akcentu środowiska (z podglądu w instalatorze) */
  accent: string;
  recommended?: boolean;
  placeholder?: boolean;
}

export interface Page {
  /** Adres: "" = strona główna, inaczej np. "instalacja" → /instalacja/ */
  slug: string;
  title: string;
  /** Grupa w menu bocznym */
  section: string;
  description: string;
  /** Treść HTML (bez nagłówka h1 – dodaje go layout) */
  body: string;
  /** Strona bez menu bocznego (landing) */
  landing?: boolean;
}

export interface TocItem { id: string; text: string; level: 2 | 3 }
