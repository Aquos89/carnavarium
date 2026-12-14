// Genera data/conceptos-teoria.json y js/conceptos-teoria.js a partir de las páginas de teoría
// (theory-*.html). El JSON es para reutilizar los datos; el JS es el que carga grafo-teorias.html.
// Uso: node tools/build-conceptos.mjs
//
// Cada página marca sus conceptos clave en el texto con <dfn class="cpt" data-c="id">…</dfn>
// (en los tres idiomas) y los resume en la sección #conceptos:
//   <section class="ch" id="conceptos" data-autor-es="…" data-autor-en="…" data-autor-de="…"
//            data-nombre="…" data-obra="…" data-anio="…" data-color="#…">
//   <ul class="cpt-list"><li data-c="id" data-rel="tipo:otro-id tipo:otro-id"
//        data-def-es="…" data-def-en="…" data-def-de="…">…etiqueta es/en/de…</li>
// data-def-* es una explicación breve del concepto tal como lo entiende esa teoría (la muestra el grafo).
// Un mismo id en dos páginas es un concepto compartido. Cada relación de data-rel la afirma la
// teoría de esa página; sus tipos están en TIPOS (abajo).
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["es", "en", "de"];
const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [, ""])[1];

// Tipos de relación: etiqueta en el sentido «A → B» y, en «inv», leída desde B.
const TIPOS = {
  "parte-de": { es: "forma parte de", en: "is part of", de: "ist Teil von", inv: { es: "incluye", en: "includes", de: "umfasst" } },
  "produce": { es: "produce", en: "produces", de: "bringt hervor", inv: { es: "surge de", en: "arises from", de: "entsteht aus" } },
  "encarna": { es: "encarna", en: "embodies", de: "verkörpert", inv: { es: "encarnado en", en: "embodied in", de: "verkörpert durch" } },
  "precede": { es: "precede a", en: "precedes", de: "geht voraus", inv: { es: "tiene como antecedente", en: "is preceded by", de: "hat als Vorläufer" } },
  "limita": { es: "pone límite a", en: "limits", de: "begrenzt", inv: { es: "limitado por", en: "limited by", de: "begrenzt durch" } },
  "opuesto": { es: "se opone a", en: "is opposed to", de: "steht gegenüber", inv: { es: "se opone a", en: "is opposed to", de: "steht gegenüber" }, simetrica: true },
  "cuestiona": { es: "cuestiona", en: "questions", de: "hinterfragt", inv: { es: "cuestionado por", en: "questioned by", de: "hinterfragt durch" } },
};

const pages = readdirSync(ROOT).filter((f) => /^theory-.+\.html$/.test(f)).sort();
const conceptos = new Map();
const teorias = [];
const relaciones = [];

for (const file of pages) {
  const html = readFileSync(join(ROOT, file), "utf8");
  const slug = file.replace(/^theory-|\.html$/g, "");
  const secTag = (html.match(/<section[^>]*id="conceptos"[^>]*>/) || [""])[0];
  if (!secTag) throw new Error(`${file}: falta la sección #conceptos`);
  const titulo = {};
  for (const l of LANGS) titulo[l] = strip((html.match(new RegExp(`T=\\{[^}]*?${l}:"([^"]+)"`)) || [, ""])[1]).split(" — ")[0];
  teorias.push({
    id: slug, href: file, titulo,
    autor: { es: attr(secTag, "data-autor-es"), en: attr(secTag, "data-autor-en"), de: attr(secTag, "data-autor-de") },
    nombre: attr(secTag, "data-nombre"), obra: attr(secTag, "data-obra"), anio: +attr(secTag, "data-anio") || null, color: attr(secTag, "data-color"),
  });

  // secciones, para saber en qué capítulo aparece cada marca
  const secs = [...html.matchAll(/<section[^>]*id="([^"]+)"/g)].map((m) => [m.index, m[1]]);
  const secAt = (i) => { let s = null; for (const [at, id] of secs) if (at < i) s = id; return s; };

  // etiquetas canónicas y relaciones: la lista de la sección #conceptos
  const list = (html.match(/<ul class="cpt-list">([\s\S]*?)<\/ul>/) || [, ""])[1];
  const labels = new Map();
  const defs = new Map();
  for (const li of list.matchAll(/<li( [^>]*)><a class="c" href="#[^"]*">([\s\S]*?)<\/a>/g)) {
    const id = attr(li[1], "data-c"), lab = {};
    for (const l of LANGS) lab[l] = strip((li[2].match(new RegExp(`<span data-l="${l}">(.*?)</span>`, "s")) || [, ""])[1]);
    labels.set(id, lab);
    const def = {};
    for (const l of LANGS) { def[l] = attr(li[1], `data-def-${l}`).trim(); if (!def[l]) throw new Error(`${file}: falta data-def-${l} en «${id}»`); }
    defs.set(id, def);
    for (const r of attr(li[1], "data-rel").split(/\s+/).filter(Boolean)) {
      const [tipo, a] = r.split(":");
      if (!TIPOS[tipo]) throw new Error(`${file}: tipo de relación desconocido «${tipo}» en «${id}»`);
      relaciones.push({ de: id, a, tipo, teoria: slug });
    }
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
    conceptos.get(id).teorias.push({ teoria: slug, href: `${file}#${o.secciones[0]}`, secciones: o.secciones, def: defs.get(id), texto: o.texto });
  }
  for (const id of labels.keys()) if (!seen.has(id)) throw new Error(`${file}: «${id}» está en la lista #conceptos pero no marcado en el texto`);
}

for (const r of relaciones) for (const id of [r.de, r.a]) if (!conceptos.has(id)) throw new Error(`relación ${r.de} ${r.tipo} ${r.a} (${r.teoria}): no existe el concepto «${id}»`);

const out = {
  descripcion: "Conceptos clave de las páginas de teoría del carnaval de Carnavarium y sus relaciones. Generado por tools/build-conceptos.mjs a partir de theory-*.html; no editar a mano.",
  teorias,
  tipos: TIPOS,
  conceptos: [...conceptos.values()],
  relaciones,
};
const json = JSON.stringify(out, null, 2) + "\n";
writeFileSync(join(ROOT, "data", "conceptos-teoria.json"), json);
writeFileSync(join(ROOT, "js", "conceptos-teoria.js"), "/* Generado por tools/build-conceptos.mjs a partir de theory-*.html; no editar a mano. */\nwindow.CONCEPTOS_TEORIA = " + json.trimEnd() + ";\n");
const shared = out.conceptos.filter((c) => c.teorias.length > 1).map((c) => c.id);
console.log(`${out.conceptos.length} conceptos y ${relaciones.length} relaciones en ${teorias.length} teorías; compartidos: ${shared.join(", ")}`);
