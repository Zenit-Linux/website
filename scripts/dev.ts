import { spawnSync } from "node:child_process";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { watch } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const port = Number(process.env.PORT ?? 4173);

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".xml": "application/xml", ".txt": "text/plain",
};

function rebuild(): void {
  const r = spawnSync("npx", ["tsx", "scripts/build.ts"], { cwd: root, stdio: "inherit", env: { ...process.env, SITE_BASE: "/" } });
  if (r.status !== 0) console.error("Budowa nie powiodła się – popraw błąd i zapisz plik ponownie.");
}
rebuild();

let timer: NodeJS.Timeout | undefined;
for (const dir of ["src", "public", "site.config.ts"]) {
  watch(path.join(root, dir), { recursive: true }, () => { clearTimeout(timer); timer = setTimeout(rebuild, 200); });
}

createServer(async (req, res) => {
  const url = decodeURIComponent((req.url ?? "/").split("?")[0]!);
  let file = path.join(dist, path.normalize(url));
  if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" }).end(await readFile(file));
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" }).end(await readFile(path.join(dist, "404.html")).catch(() => "404"));
  }
}).listen(port, () => console.log(`Podgląd: http://localhost:${port}/`));
