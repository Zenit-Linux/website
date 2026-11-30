const BASE = new URL("../", import.meta.url).pathname;

const $ = <T extends Element>(sel: string, root: ParentNode = document): T | null => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document): T[] => Array.from(root.querySelectorAll<T>(sel));

/* ── motyw ── */
function initTheme(): void {
  const btn = $<HTMLButtonElement>("#theme-btn");
  if (!btn) return;
  const root = document.documentElement;
  const current = (): "dark" | "light" =>
    (root.dataset.theme as "dark" | "light" | undefined) ??
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  btn.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("zenit-theme", next); } catch { /* tryb prywatny */ }
  });
}

/* ── menu mobilne ── */
function initMenu(): void {
  const btn = $<HTMLButtonElement>("#menu-btn");
  if (!btn) return;
  const set = (open: boolean): void => {
    document.body.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", String(open));
  };
  btn.addEventListener("click", () => set(!document.body.classList.contains("nav-open")));
  $$<HTMLAnchorElement>(".sidebar a").forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* ── przycisk „Kopiuj” w blokach kodu ── */
function initCopy(): void {
  $$<HTMLElement>(".code").forEach((box) => {
    const pre = $<HTMLElement>("pre", box);
    if (!pre) return;
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = "Kopiuj";
    b.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ""));
        b.textContent = "Skopiowano";
      } catch {
        b.textContent = "Nie udało się";
      }
      setTimeout(() => (b.textContent = "Kopiuj"), 1600);
    });
    box.append(b);
  });
}

/* ── podświetlanie bieżącej sekcji w spisie treści ── */
function initToc(): void {
  const links = $$<HTMLAnchorElement>(".toc a");
  if (links.length === 0 || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map((a) => [a.hash.slice(1), a]));
  const heads = Array.from(byId.keys()).map((id) => document.getElementById(id)).filter((h): h is HTMLElement => !!h);
  const obs = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((l) => l.classList.remove("active"));
        byId.get(e.target.id)?.classList.add("active");
      }
    },
    { rootMargin: "-80px 0px -70% 0px" },
  );
  heads.forEach((h) => obs.observe(h));
}

/* ── filtr środowisk graficznych ── */
function initDesktopFilter(): void {
  const grid = $<HTMLElement>("[data-desk-grid]");
  if (!grid) return;
  const baseSel = $<HTMLSelectElement>("[data-desk-base]");
  const query = $<HTMLInputElement>("[data-desk-query]");
  const count = $<HTMLElement>("[data-desk-count]");
  const items = $$<HTMLElement>(".desk", grid);
  const apply = (): void => {
    const base = baseSel?.value ?? "";
    const q = (query?.value ?? "").trim().toLowerCase();
    let n = 0;
    for (const li of items) {
      const okBase = !base || (li.dataset.bases ?? "").split(" ").includes(base);
      const okQ = !q || li.textContent!.toLowerCase().includes(q);
      li.hidden = !(okBase && okQ);
      if (!li.hidden) n++;
    }
    if (count) count.textContent = `${n} z ${items.length}`;
  };
  baseSel?.addEventListener("change", apply);
  query?.addEventListener("input", apply);
}

/* ── wyszukiwarka (indeks budowany przy generowaniu strony) ── */
interface Entry { title: string; section: string; url: string; text: string }

function initSearch(): void {
  const dlg = $<HTMLDialogElement>("#search");
  const input = dlg && $<HTMLInputElement>("input", dlg);
  const list = dlg && $<HTMLUListElement>("ul", dlg);
  const open = $<HTMLButtonElement>("#search-btn");
  if (!dlg || !input || !list || !open || typeof dlg.showModal !== "function") { open?.remove(); return; }

  let index: Entry[] | null = null;
  let results: Entry[] = [];
  let sel = 0;

  const load = async (): Promise<Entry[]> => {
    if (index) return index;
    try {
      const res = await fetch(`${BASE}search-index.json`);
      index = (await res.json()) as Entry[];
    } catch { index = []; }
    return index;
  };

  const norm = (s: string): string => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ł/g, "l");

  const render = (): void => {
    list.replaceChildren();
    if (results.length === 0) {
      const li = document.createElement("li");
      li.className = "empty";
      li.textContent = input.value.trim() ? "Brak wyników." : "Zacznij pisać, aby szukać.";
      list.append(li);
      return;
    }
    results.forEach((r, i) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = r.url;
      if (i === sel) a.className = "sel";
      const t = document.createElement("span"); t.textContent = r.title;
      const s = document.createElement("small"); s.textContent = r.section;
      a.append(t, s);
      li.append(a);
      list.append(li);
    });
  };

  const run = async (): Promise<void> => {
    const terms = norm(input.value).split(/\s+/).filter(Boolean);
    const data = await load();
    sel = 0;
    if (terms.length === 0) { results = []; render(); return; }
    results = data
      .map((e) => {
        const title = norm(e.title), text = norm(e.text);
        let score = 0;
        for (const t of terms) {
          if (title.includes(t)) score += 10;
          else if (text.includes(t)) score += 1;
          else return { e, score: -1 };
        }
        return { e, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8)
      .map((x) => x.e);
    render();
  };

  const show = (): void => { if (!dlg.open) dlg.showModal(); input.value = ""; results = []; render(); input.focus(); void load(); };
  open.addEventListener("click", show);
  addEventListener("keydown", (e) => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if ((e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); show();
    }
  });
  input.addEventListener("input", () => void run());
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, results.length - 1); render(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); render(); }
    else if (e.key === "Enter" && results[sel]) { location.href = results[sel]!.url; }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

initTheme();
initMenu();
initCopy();
initToc();
initDesktopFilter();
initSearch();
