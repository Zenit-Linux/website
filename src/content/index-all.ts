import type { Page } from "../lib/types.js";
import { page as home } from "./index.js";
import { page as wprowadzenie } from "./wprowadzenie.js";
import { page as pobieranie } from "./pobieranie.js";
import { page as wymagania } from "./wymagania.js";
import { page as instalacja } from "./instalacja.js";
import { page as dyski } from "./dyski.js";
import { page as trybLive } from "./tryb-live.js";
import { page as srodowiska } from "./srodowiska.js";
import { page as bazy } from "./bazy.js";
import { page as atomic } from "./atomic.js";
import { page as edycjaEksperymentalna } from "./edycja-eksperymentalna.js";
import { page as weryfikacja } from "./weryfikacja.js";
import { page as forki } from "./forki.js";
import { page as faq } from "./faq.js";
import { page as wspolpraca } from "./wspolpraca.js";

/** Kolejność tutaj = kolejność w menu i przycisków „Następna/Poprzednia”. */
export const pages: Page[] = [
  home, wprowadzenie,
  pobieranie, wymagania, instalacja, dyski, trybLive, srodowiska,
  bazy, atomic, edycjaEksperymentalna, weryfikacja, forki,
  faq, wspolpraca,
];
