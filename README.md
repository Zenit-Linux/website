# website

Źródła strony z dokumentacją **Zenit Linux**: TypeScript + HTML + CSS, generowane do statycznych plików i publikowane w GitHub Pages.

Dokumentacja obejmuje dystrybucję i instalator (pobieranie ISO, instalacja, tryb live, środowiska graficzne, bazy openSUSE, system atomowy, konfiguracja). Narzędzia deweloperskie (zpm, zlb, Z#, zenitd) mają osobną dokumentację w swoich repozytoriach i **nie** są tu opisywane.

## Szybki start

```sh
npm ci            # zależności: typescript, esbuild, tsx
npm run dev       # podgląd na http://localhost:4173 (przebudowa po zapisaniu plików)
npm run build     # sprawdzenie typów + wygenerowanie dist/
```

Wymagany Node.js 20 lub nowszy.

`SITE_BASE` ustawia prefiks ścieżki, gdy strona nie stoi w katalogu głównym domeny (np. `SITE_BASE=/website/ npm run build` dla `github.io/<org>/website/`). Workflow robi to automatycznie.

## Publikacja

Workflow `.github/workflows/build.yml` przy każdym pushu do `main` (i ręcznie: *Actions → Run workflow*) buduje stronę i wdraża ją do GitHub Pages. Na pull requestach tylko buduje i sprawdza.

Jednorazowo włącz: *Settings → Pages → Build and deployment → Source: **GitHub Actions***.

## Struktura

```
site.config.ts            nazwa, wersja, ścieżka logo, linki do repozytoriów
public/                   pliki kopiowane bez zmian (assets/logo.svg, .nojekyll)
src/content/              jedna strona dokumentacji = jeden plik .ts
src/content/index-all.ts  lista stron i ich kolejność (menu, „Następna/Poprzednia”)
src/data/desktops.ts      katalog środowisk graficznych instalatora
src/lib/                  layout, nawigacja, pomocnicze funkcje HTML
src/client/main.ts        skrypt przeglądarki: motyw, menu, wyszukiwarka, kopiowanie kodu
src/styles/               theme.css (kolory) + base/layout/components
scripts/build.ts          generator strony (+ sprawdzanie odnośników)
scripts/dev.ts            serwer podglądu
```

## Zmiana kolorów i logo

Logo nie jest jeszcze ostateczne, dlatego wszystko jest odseparowane od treści:

* **Kolory:** wyłącznie `src/styles/theme.css` – zmienne CSS (`--accent`, `--bg`, `--text`, …) dla motywu ciemnego, jasnego i automatycznego. Reszta CSS używa tylko tych zmiennych.
* **Logo i favicon:** podmień `public/assets/logo.svg` (obecny plik to tymczasowy znak). Inna nazwa lub format → zmień `logo` i `favicon` w `site.config.ts`.
* **Wersja dystrybucji:** `version` w `site.config.ts`.

## Dodawanie i edycja stron

1. Utwórz `src/content/moja-strona.ts` według wzoru innych plików (eksportuje obiekt `page` z polami `slug`, `title`, `section`, `description`, `body`).
2. Dodaj import i wpis do tablicy w `src/content/index-all.ts`.
3. Treść to HTML. Pomocnicze funkcje z `src/lib/html.ts`: `code()`, `callout()`, `table()`, `steps()`, `cards()`.
4. Linki wewnętrzne zapisuj jako `<a href="@slug">…</a>` (lub `@slug#kotwica`) – generator podstawi poprawną ścieżkę, a `npm run build` zgłosi błąd, jeśli strona nie istnieje.

Nagłówki `h2`/`h3` dostają id automatycznie i trafiają do spisu treści; wyszukiwarka (klawisz `/`) korzysta z indeksu generowanego przy budowie.

## Aktualizacja katalogu środowisk

`src/data/desktops.ts` odzwierciedla `data/desktops.yaml` z repozytorium *Installer*. Po zmianach w instalatorze zaktualizuj ten plik ręcznie – strona środowisk, filtr baz i licznik w nagłówku generują się z niego.

## Licencja

GPL-3.0 – patrz `LICENSE`.
