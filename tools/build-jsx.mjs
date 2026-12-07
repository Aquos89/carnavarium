// Carnavarium — compila los .jsx a JavaScript normal, para que el navegador no tenga
// que descargar Babel (unos 3 MB) ni compilar nada al cargar la página.
//
// Uso:  node tools/build-jsx.mjs
//
// Usa exactamente el mismo Babel (7.29.0) y la misma configuración que antes se
// ejecutaban en el navegador con <script type="text/babel">: presets react + env y
// los plugins por defecto de @babel/standalone. Babel se descarga una vez a
// tools/.cache/ (no se sube al repositorio) y se comprueba su hash.
//
// Después de editar cualquier archivo de jsx/ que aparezca en BUNDLES, hay que
// volver a ejecutar este script y subir el archivo generado.

import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/* Archivo generado → archivos .jsx que contiene, en el orden en que se cargaban. */
const BUNDLES = {
  "js/home.js": ["jsx/tweaks-panel.jsx", "jsx/coyongos.jsx", "jsx/sections.jsx", "jsx/carnival-section.jsx", "jsx/app.jsx"],
  "js/archive.js": ["jsx/archive.jsx"],
  "js/the-carnival.js": ["jsx/the-carnival-setup.jsx", "jsx/carnival-section.jsx", "jsx/tweaks-panel.jsx", "jsx/the-carnival-page.jsx"],
};

const BABEL_URL = "https://unpkg.com/@babel/standalone@7.29.0/babel.min.js";
const BABEL_SHA384 = "m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y";
const CACHE = join(ROOT, "tools", ".cache", "babel-standalone-7.29.0.min.js");

async function loadBabel() {
  if (!existsSync(CACHE)) {
    console.log("Descargando Babel 7.29.0…");
    const res = await fetch(BABEL_URL);
    if (!res.ok) throw new Error("No se pudo descargar Babel: HTTP " + res.status);
    mkdirSync(dirname(CACHE), { recursive: true });
    writeFileSync(CACHE, Buffer.from(await res.arrayBuffer()));
  }
  const src = readFileSync(CACHE);
  const sha = createHash("sha384").update(src).digest("base64");
  if (sha !== BABEL_SHA384) throw new Error("El hash de Babel no coincide; borra " + CACHE + " y vuelve a intentarlo.");
  const ctx = { console };
  ctx.window = ctx; ctx.self = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(src.toString("utf8"), ctx, { filename: "babel.min.js" });
  if (!ctx.Babel) throw new Error("Babel no se cargó correctamente.");
  return ctx.Babel;
}

const Babel = await loadBabel();
for (const [out, files] of Object.entries(BUNDLES)) {
  const parts = files.map((f) => {
    const code = readFileSync(join(ROOT, f), "utf8");
    const res = Babel.transform(code, {
      filename: f,
      presets: ["react", "env"],
      plugins: ["transform-class-properties", "transform-object-rest-spread", "transform-flow-strip-types"],
      targets: { browsers: undefined },
      sourceMaps: false,
    });
    return "/* ---- " + f + " ---- */\n" + res.code.trim() + "\n";
  });
  const header = "/* ARCHIVO GENERADO por tools/build-jsx.mjs — no editar a mano.\n   Fuentes: " + files.join(", ") + "\n   Tras cambiar esos .jsx, ejecuta: node tools/build-jsx.mjs */\n";
  writeFileSync(join(ROOT, out), header + parts.join("\n"));
  console.log("✓ " + out + " (" + Math.round(Buffer.byteLength(header + parts.join("\n")) / 1024) + " KB) ← " + files.length + " archivos");
}
