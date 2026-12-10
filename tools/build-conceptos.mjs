// Genera data/conceptos-teoria.json a partir de las páginas de teoría (theory-*.html).
// Uso: node tools/build-conceptos.mjs
//
// Cada página marca sus conceptos clave en el texto con <dfn class="cpt" data-c="id">…</dfn>
// (en los tres idiomas) y los resume en la sección #conceptos (ul.cpt-list), que da la
// etiqueta canónica de cada concepto en es/en/de. Un mismo id en dos páginas es un
// concepto compartido: así se enlazan las teorías en el grafo.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["es", "en", "de"];
const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

const pages = readdirSync(ROOT).filter((f) => /^theory-.+\.html$/.test(f)).sort();
const conceptos = new Map();
const teorias = [];

for (const file of pages) {
  const html = readFileSync(join(ROOT, file), "utf8");
  const slug = file.replace(/^theory-|\.html$/g, "");
  const title = strip((html.match(/<title>([^<]*)<\/title>/) || [, ""])[1]).split(" — ")[0];
  teorias.push({ id: slug, href: file, titulo: title });

  // secciones, para saber en qué capítulo aparece cada marca
  const secs = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => [m.index, m[1]]);
  const secAt = (i) => { let s = null; for (const [at, id] of secs) if (at < i) s = id; return s; };

  // etiquetas canónicas: la lista de la sección #conceptos
  const list = (html.match(/<ul class="cpt-list">([\s\S]*?)<\/ul>/) || [, ""])[1];
  const labels = new Map();
  for (const li of list.matchAll(/<li data-c="([^"]+)"><a class="c" href="#[^"]*">([\s\S]*?)<\/a>/g)) {
    const lab = {};
    for (const l of LANGS) lab[l] = strip((li[2].match(new RegExp(`<span data-l="${l}">(.*?)</span>`, "s")) || [, ""])[1]);
    labels.set(li[1], lab);
  }

  // marcas en el texto, en orden de aparición
  const seen = new Map();
  for (const m of html.matchAll(/<dfn class="cpt" data-c="([^"]+)">([\s\S]*?)<\/dfn>/g)) {
    const id = m[1], sec = secAt(m.index);
    const at = html.lastIndexOf('data-l="', m.index), lang = html.slice(at + 8, at + 10); // idioma del bloque que la contiene
    if (!seen.has(id)) seen.set(id, { secciones: [], texto: { es: [], en: [], de: [] } });
    const o = seen.get(id);
    if (!o.secciones.includes(sec)) o.secciones.push(sec);
    const t = strip(m[2]);
    if (o.texto[lang] && !o.texto[lang].includes(t)) o.texto[lang].push(t);
  }

  for (const [id, o] of seen) {
    if (!labels.has(id)) throw new Error(`${file}: «${id}» está marcado en el texto pero falta en la lista #conceptos`);
    if (!conceptos.has(id)) conceptos.set(id, { id, etiqueta: labels.get(id), teorias: [] });
    conceptos.get(id).teorias.push({ teoria: slug, href: `${file}#${o.secciones[0]}`, secciones: o.secciones, texto: o.texto });
  }
  for (const id of labels.keys()) if (!seen.has(id)) throw new Error(`${file}: «${id}» está en la lista #conceptos pero no marcado en el texto`);
}

const out = {
  descripcion: "Conceptos clave de las páginas de teoría del carnaval de Carnavarium. Generado por tools/build-conceptos.mjs; no editar a mano.",
  teorias,
  conceptos: [...conceptos.values()],
};
writeFileSync(join(ROOT, "data", "conceptos-teoria.json"), JSON.stringify(out, null, 2) + "\n");
const shared = out.conceptos.filter((c) => c.teorias.length > 1).map((c) => c.id);
console.log(`${out.conceptos.length} conceptos en ${teorias.length} teorías; compartidos: ${shared.join(", ")}`);
