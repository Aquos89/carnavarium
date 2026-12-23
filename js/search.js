/* Carnavarium — buscador del menú.
   Añade una lupa al menú de cada página y abre un panel que busca en carnavales,
   elementos, publicaciones, páginas y glosario. Los datos (carnavales.js,
   elementos.js, glosarios.js) solo se descargan la primera vez que se abre.
   Atajos: «/» o Ctrl/Cmd+K para abrir, ↑↓ para moverse, Enter para abrir, Esc para cerrar. */
(function () {
  "use strict";
  if (window.CVSearch) return;

  var DATA = { carnavales: "js/carnavales.js?v=78", elementos: "js/elementos.js?v=9", glosario: "js/glosarios.js" };
  var LIMIT = { car: 4, el: 6, pub: 4, page: 3, gl: 4 };

  var UI = {
    btn: { es: "Buscar", en: "Search", de: "Suchen" },
    ph: { es: "Busca carnavales, danzas, ritmos, publicaciones…", en: "Search carnivals, dances, rhythms, publications…", de: "Karnevale, Tänze, Rhythmen, Veröffentlichungen suchen…" },
    car: { es: "Carnavales", en: "Carnivals", de: "Karnevale" },
    el: { es: "Elementos", en: "Elements", de: "Elemente" },
    pub: { es: "Publicaciones", en: "Publications", de: "Veröffentlichungen" },
    page: { es: "Páginas", en: "Pages", de: "Seiten" },
    gl: { es: "Glosario", en: "Glossary", de: "Glossar" },
    sug: { es: "Sugerencias", en: "Suggestions", de: "Vorschläge" },
    more: { es: "Ver {n} más", en: "Show {n} more", de: "{n} weitere zeigen" },
    none: { es: "Nada coincide con «{q}».", en: "Nothing matches “{q}”.", de: "Keine Treffer für „{q}“." },
    load: { es: "Cargando…", en: "Loading…", de: "Wird geladen…" },
    carnival: { es: "Carnaval", en: "Carnival", de: "Karneval" },
    nav: { es: "navegar", en: "navigate", de: "navigieren" },
    open: { es: "abrir", en: "open", de: "öffnen" },
    close: { es: "cerrar", en: "close", de: "schließen" }
  };

  /* Publicaciones y páginas: no están en ningún archivo de datos. */
  var PUBS = [
    { href: "constelacion.html", img: "images/thumbs/constelacion.webp", k: { es: "Visualización", en: "Visualization", de: "Visualisierung" },
      t: { es: "Constelación del carnaval", en: "Carnival Constellation", de: "Karnevalskonstellation" }, kw: "grafo graph graph elementos relaciones red netz datos enlazados linked data" },
    { href: "samba-enredo-corpus.html", img: "images/thumbs/banner-corpus-samba.webp", k: { es: "Dataset", en: "Dataset", de: "Datensatz" },
      t: { es: "Samba-Enredo Corpus (SEC)", en: "Samba-Enredo Corpus (SEC)", de: "Samba-Enredo Corpus (SEC)" }, kw: "sec rio de janeiro escolas letras lyrics liedtexte corpus korpus" },
    { href: "theory-bakhtin.html", img: "images/thumbs/bakhtin-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval según Bajtín", en: "Carnival according to Bakhtin", de: "Der Karneval nach Bachtin" }, kw: "bajtin bajtín bakhtin bachtin rabelais teoria theory theorie carnavalesco carnivalesque karnevalesk grotesco grotesque groteske mundo al reves verkehrte welt risa laughter lachen" },
    { href: "biblioteca.html", img: "images/thumbs/biblioteca.webp", k: { es: "Visualización", en: "Visualization", de: "Visualisierung" },
      t: { es: "Biblioteca para pensar el carnaval", en: "Library for Thinking Carnival", de: "Bibliothek, um den Karneval zu denken" }, kw: "biblioteca library bibliothek bibliografia bibliography bibliographie referencias references literatur citas quotes quotations zitate fichero bajtin bakhtin bachtin bernstein kinser aching schechner gaignebet eco ivanov rector reyes friedemann testa danow teoria theory theorie" },
    { href: "grafo-teorias.html", img: "images/thumbs/grafo-teorias.webp", k: { es: "Visualización", en: "Visualization", de: "Visualisierung" },
      t: { es: "Grafo de conceptos", en: "Concept Graph", de: "Begriffsgraph" }, kw: "grafo graph graph teorias theories theorien conceptos concepts begriffe bajtin bakhtin bachtin bernstein kinser aching schechner gaignebet eco ivanov rector reyes friedemann testa danow red netz datos enlazados linked data" },
    { href: "theory-bernstein.html", img: "images/thumbs/bernstein-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval amargo según Bernstein", en: "The bitter carnival according to Bernstein", de: "Der bittere Karneval nach Bernstein" }, kw: "bernstein bitter carnival amargo bitterer ressentiment resentimiento abject abyecto abjekt saturnales saturnalia saturnalien horacio horace horaz diderot rameau dostoievski dostoevsky dostojewski celine manson teoria theory theorie" },
    { href: "theory-kinser.html", img: "images/thumbs/kinser-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval de Rabelais según Kinser", en: "Rabelais’s carnival according to Kinser", de: "Rabelais’ Karneval nach Kinser" }, kw: "kinser rabelais carnival carnaval karneval cuaresma lent fastenzeit quaresmeprenant andouilles salchichas sausages würste mardi gras combate combat kampf bruegel paratexto paratext metatexto metatext contexto context kontext contratexto countertext gegentext comunalismo communalism kommunalismus teoria theory theorie" },
    { href: "theory-aching.html", img: "images/thumbs/aching-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval caribeño según Aching", en: "Caribbean carnival according to Aching", de: "Der karibische Karneval nach Aching" }, kw: "aching masking power mascara máscara mask maske enmascaramiento demasking desenmascaramiento caribe caribbean karibik trinidad cuba kuba martinica martinique lovelace dragon dragón drache choteo cabrera infante chamoiseau solibo conteur mimica mimicry mimikry mas teoria theory theorie" },
    { href: "theory-schechner.html", img: "images/thumbs/schechner-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval después de Bajtín según Schechner", en: "Carnival after Bakhtin according to Schechner", de: "Der Karneval nach Bachtin laut Schechner" }, kw: "schechner riggio performance trinidad tobago port of spain savannah jouvay jouvert mas pan calypso soca hibridez hybridity hybridität competencia competition wettbewerb jerarquia hierarchy hierarchie intercultural interkulturell falassi handelman shulman carnaval 1 carnaval 2 top-down bottom-up teoria theory theorie" },
    { href: "theory-danow.html", img: "images/thumbs/danow-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval de dos caras según Danow", en: "The two-faced carnival according to Danow", de: "Der doppelgesichtige Karneval nach Danow" }, kw: "danow david spirit of carnival espiritu geist jano janus realismo magico magical realism magischer realismus grotesco grotesque groteske holocausto holocaust shoah garcia marquez carpentier rulfo allende vargas llosa wiesel kosinski kaniuk patriarca patriarch dictador dictator diktator literatura literature literatur arquetipo archetype archetyp jung teoria theory theorie" },
    { href: "theory-testa.html", img: "images/thumbs/testa-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval reencantado según Testa", en: "The re-enchanted carnival according to Testa", de: "Der wiederverzauberte Karneval nach Testa" }, kw: "testa alessandro fertilidad fertility fruchtbarkeit magia magic magie reencantamiento re-enchantment wiederverzauberung frazer frazerismo frazerism van gennep mannhardt castelnuovo volturno ciervo deer hirsch masopust hlinsko bohemia böhmen chequia czech tschechien trigo wheat weizen grano grain korn unesco patrimonio heritage kulturerbe autenticidad authenticity authentizität tradicion tradition folklore teoria theory theorie" },
    { href: "theory-friedemann.html", img: "images/thumbs/friedemann-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval entre folclore y elitelore según Friedemann", en: "Carnival between folklore and elitelore according to Friedemann", de: "Der Karneval zwischen Folklore und Elitelore nach Friedemann" }, kw: "friedemann nina folclore folklore elitelore arte popular popular art volkskunst clases sociales social classes soziale klassen estratificacion stratification schichtung club clubes calle street strasse capuchon hood kapuze barranquilla colombia kolumbien joselito congo congos mascaras masks masken garabato cumbia cumbiamba reina queen königin rebolo cabildos saturnales saturnalia saturnalien pigmentacion pigmentation clientelismo clientelism caiman picó teoria theory theorie" },
    { href: "theory-reyes.html", img: "images/thumbs/reyes-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval como tiempo anómico según Reyes", en: "Carnival as anomic time according to Reyes", de: "Der Karneval als anomische Zeit nach Reyes" }, kw: "reyes morris victor anomia anomie tiempo anomico anomic time anomische zeit tiempo social social time soziale zeit barranquilla colombia kolumbien durkheim merton duvignaud maffesoli caro baroja damatta buelvas abello cronotopo chronotope chronotopos saturnales saturnalia saturnalien cuaresma lent fastenzeit cabildos congo cumbiamba guacherna batalla de flores battle of flowers blumenschlacht joselito rey momo valvula de escape safety valve ventil transgresion transgression überschreitung teoria theory theorie" },
    { href: "theory-rector.html", img: "images/thumbs/rector-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval como código según Rector", en: "Carnival as code according to Rector", de: "Der Karneval als Code nach Rector" }, kw: "rector monica sebeok carnival semiotica semiotics semiotik codigo code mensaje message botschaft escola escuela de samba samba school sambaschule rio de janeiro brasil brazil brasilien samba-enredo enredo desfile parade umzug sambodromo rei momo mestre-sala porta-bandeira fantasia carnavalesco salgueiro portela mangueira beija-flor trinta pamplona gesto gesture geste campo semantico semantic field pottier peirce damatta leopoldi sodre teoria theory theorie" },
    { href: "theory-ivanov.html", img: "images/thumbs/ivanov-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval de los opuestos según Ivanov", en: "Carnival of opposites according to Ivanov", de: "Der Karneval der Gegensätze nach Iwanow" }, kw: "ivanov iwanow tartu semiotica semiotics semiotik oposiciones binarias binary oppositions binäre inversion umkehrung travestismo transvestism kleidertausch androgino androgyne gemelos twins zwillinge eisenstein turner levi-strauss neutralizacion neutralisation boll böll ajmatova akhmatova achmatowa cargo ainu yima nowruz bajtin bakhtin" },
    { href: "theory-eco.html", img: "images/thumbs/eco-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval autorizado según Eco", en: "Authorised carnival according to Eco", de: "Der erlaubte Karneval nach Eco" }, kw: "eco umberto carnival sebeok ivanov rector comico comic komisch humor humour risa laughter lachen marco frame rahmen transgresion transgression überschreitung autorizada authorised erlaubt pirandello grice ironia irony ironie semiotica semiotics semiotik bajtin bakhtin" },
    { href: "theory-gaignebet.html", img: "images/thumbs/gaignebet-card.webp", k: { es: "Teoría", en: "Theory", de: "Theorie" },
      t: { es: "El carnaval sagrado según Gaignebet", en: "The sacred carnival according to Gaignebet", de: "Der heilige Karneval nach Gaignebet" }, kw: "gaignebet florentin mythologie mitologia mythology folklore religion religión calendario calendar kalender luna moon mond cuaresma lent fastenzeit candelaria candlemas lichtmess oso bear bär san blas blaise blasius soplo breath atem pneuma locos fools narren gargantua rabelais van gennep" },
    { href: "special-calypso.html", img: "images/thumbs/calypso-card.webp", k: { es: "Especial", en: "Special", de: "Spezial" },
      t: { es: "La ruta del calipso", en: "The Calypso Route", de: "Die Calypso-Route" }, kw: "calypso calipso kaiso trinidad tobago port of spain" },
    { href: "special-cumbia.html", img: "images/thumbs/cumbia-card.webp", k: { es: "Especial", en: "Special", de: "Spezial" },
      t: { es: "Ruta de la cumbia", en: "The Cumbia Route", de: "Die Route der Cumbia" }, kw: "cumbia barranquilla puntica imaginarios imaginaries imaginarien" },
    { href: "thesis-la-puntica.html", img: "images/thumbs/banner-tesis.webp", k: { es: "Tesis de maestría", en: "Master’s thesis", de: "Masterarbeit" },
      t: { es: "Between millo and picó: La Puntica No Ma’", en: "Between millo and picó: La Puntica No Ma’", de: "Between millo and picó: La Puntica No Ma’" }, kw: "tesis thesis masterarbeit millo pico puntica comparsa barranquilla" },
    { href: "essay-macta.html", img: "images/thumbs/banner-macta.webp", k: { es: "Ensayo", en: "Essay", de: "Essay" },
      t: { es: "Llegó Macta: música, comunidad y redes sociales", en: "Macta arrived: music, community and social media", de: "Macta ist da: Musik, Gemeinschaft und soziale Medien" }, kw: "macta champeta redes sociales social media barranquilla" },
    { href: "essay-garabato.html", img: "images/thumbs/banner-garabato.webp", k: { es: "Ensayo", en: "Essay", de: "Essay" },
      t: { es: "¿Realeza venida a menos? Música, clase y moral", en: "Royalty downgrade? Music, class and morality", de: "Königlicher Abstieg? Musik, Klasse und Moral" }, kw: "garabato realeza royalty estratos barranquilla" },
    { href: "essay-carnival-music.html", img: "images/thumbs/musica-carnaval.webp", k: { es: "Artículo", en: "Article", de: "Artikel" },
      t: { es: "La música del Carnaval de Barranquilla: patrimonio vivo", en: "The Music of the Barranquilla Carnival: A Living Heritage", de: "Die Musik des Karnevals von Barranquilla: lebendiges Erbe" }, kw: "musica music musik barranquilla cumbia papayeras congos picos" }
  ];
  var PAGES = [
    { href: "index.html#project", t: { es: "Proyecto", en: "Project", de: "Projekt" }, kw: "carnavarium sobre about uber" },
    { href: "the-carnival.html", t: { es: "El Carnaval", en: "The Carnival", de: "Der Karneval" }, kw: "historia history geschichte cronologia chronology" },
    { href: "atlas.html", t: { es: "Atlas", en: "Atlas", de: "Atlas" }, kw: "mapa map karte mundo world welt" },
    { href: "archive.html", t: { es: "Archivo", en: "Archive", de: "Archiv" }, kw: "fotos photos fotografias ilustraciones videos fuentes sources quellen" },
    { href: "workshop.html", t: { es: "Taller", en: "Workshop", de: "Werkstatt" }, kw: "investigacion research forschung proyectos projects" },
    { href: "index.html#news", t: { es: "Noticias", en: "News", de: "News" }, kw: "agenda eventos events" },
    { href: "support.html", t: { es: "Apoya el proyecto", en: "Support the project", de: "Projekt unterstützen" }, kw: "donar donate spenden apoyo" },
    { href: "author-oscar-aquite.html", t: { es: "Oscar Aquite", en: "Oscar Aquite", de: "Oscar Aquite" }, kw: "autor author autor" },
    { href: "impressum.html", t: { es: "Impressum", en: "Impressum", de: "Impressum" }, kw: "aviso legal legal notice" },
    { href: "datenschutz.html", t: { es: "Privacidad", en: "Privacy", de: "Datenschutz" }, kw: "privacidad privacy datos" }
  ];
  var SUGGEST = ["constelacion.html", "samba-enredo-corpus.html", "special-calypso.html", "atlas.html"];

  var STOP = { de: 1, del: 1, la: 1, el: 1, los: 1, las: 1, y: 1, en: 1, the: 1, of: 1, and: 1, in: 1, der: 1, die: 1, das: 1, des: 1, von: 1, und: 1, im: 1 };
  var LANGS = ["es", "en", "de"];

  function lang() { var h = document.documentElement, l = h.getAttribute("data-lang") || (h.lang || "").slice(0, 2); return LANGS.indexOf(l) > -1 ? l : "en"; }
  function t(o) { return o ? (o[lang()] || o.en || o.es || "") : ""; }
  function all(o) { return o ? LANGS.map(function (l) { return o[l] || ""; }).join(" ") : ""; }
  function norm(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- índice ---------- */
  var index = null, loading = null;
  function loadScript(src) {
    return new Promise(function (ok) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = ok; document.head.appendChild(s);
    });
  }
  function ensureData() {
    if (index) return Promise.resolve();
    if (loading) return loading;
    var p = Promise.resolve();
    if (!window.CARNAVALES) p = p.then(function () { return loadScript(DATA.carnavales); });
    if (!window.ELEMENTOS) p = p.then(function () { return loadScript(DATA.elementos); });
    if (!window.CARNAVAL_GLOSARIO) p = p.then(function () { return loadScript(DATA.glosario); });
    loading = p.then(build);
    return loading;
  }
  function entry(g, href, title, meta, icon, f1, f2, f3) {
    return { g: g, href: href, title: title, meta: meta, icon: icon, f1: norm(f1), f2: norm(f2), f3: f3 };
  }
  function build() {
    var C = window.CARNAVALES || [], E = window.ELEMENTOS || [], TY = window.ELEMENTO_TIPOS || {},
        GL = window.CARNAVAL_GLOSARIO || {}, GC = window.CARNAVAL_GLOSARIO_CATS || {}, bySlug = {};
    var items = [];
    C.forEach(function (c) {
      bySlug[c.slug] = c;
      items.push(entry("car", "carnival.html?c=" + encodeURIComponent(c.slug),
        function () { return (c.alias ? t(c.alias) + " · " : "") + t(c.place); },
        function () { var a = t(c.country), b = t(c.region); return a === b ? a : a + " · " + b; },
        { img: "images/thumbs/" + c.slug + ".webp", color: c.color },
        all(c.place) + " " + all(c.alias),
        all(c.country) + " " + all(c.region) + " carnaval carnival karneval",
        function () { return t(c.intro); }));
    });
    E.forEach(function (e) {
      var ty = TY[e.tipo] || {}, cs = (e.carnavales || []).map(function (s) { return bySlug[s]; }).filter(Boolean);
      items.push(entry("el", "element.html?e=" + encodeURIComponent(e.id),
        function () { return t(e.nombre); },
        function () { return t(ty) + (cs.length ? " · " + t(cs[0].place) + (cs.length > 1 ? " +" + (cs.length - 1) : "") : ""); },
        { dot: ty.color || "#888" },
        all(e.nombre),
        all(ty) + " " + cs.map(function (c) { return all(c.place); }).join(" "),
        function () { return t(e.resumen); }));
    });
    Object.keys(GL).forEach(function (slug) {
      var c = bySlug[slug];
      (GL[slug] || []).forEach(function (g) {
        items.push(entry("gl", "carnival.html?c=" + encodeURIComponent(slug) + "#glosario",
          function () { return g.term; },
          function () { return t(GC[g.cat]) + (c ? " · " + t(c.place) : ""); },
          { glyph: "Aa" },
          g.term,
          all(GC[g.cat]) + " " + (c ? all(c.place) : ""),
          function () { return t(g.def); }));
      });
    });
    PUBS.forEach(function (p) {
      items.push(entry("pub", p.href, function () { return t(p.t); }, function () { return t(p.k); }, { img: p.img },
        all(p.t), all(p.k) + " " + p.kw, function () { return ""; }));
    });
    PAGES.forEach(function (p) {
      items.push(entry("page", p.href, function () { return t(p.t); }, function () { return "Carnavarium"; }, { glyph: "→" },
        all(p.t), p.kw, function () { return ""; }));
    });
    index = items;
  }

  /* ---------- búsqueda ---------- */
  function wordStart(hay, tok) { var i = hay.indexOf(tok); while (i > -1) { if (i === 0 || /[^a-z0-9]/.test(hay[i - 1])) return true; i = hay.indexOf(tok, i + 1); } return false; }
  function scoreTok(it, tok, f3) {
    if (it.f1.indexOf(tok) === 0) return 100;
    if (wordStart(it.f1, tok)) return 60;
    if (tok.length > 3 && it.f1.indexOf(tok) > -1) return 30;
    if (wordStart(it.f2, tok)) return 20;
    if (tok.length > 3 && it.f2.indexOf(tok) > -1) return 10;
    if (tok.length > 2 && wordStart(f3, tok)) return 6;
    if (tok.length > 3 && f3.indexOf(tok) > -1) return 3;
    return 0;
  }
  function search(q) {
    var nq = norm(q).trim(), toks = nq.split(/[^a-z0-9]+/).filter(function (x) { return x && !STOP[x]; });
    if (!toks.length) toks = nq.split(/\s+/).filter(Boolean);
    var out = { car: [], el: [], pub: [], page: [], gl: [] };
    index.forEach(function (it) {
      var f3 = norm(it.f3()), s = 0;
      for (var i = 0; i < toks.length; i++) { var v = scoreTok(it, toks[i], f3); if (!v) return; s += v; }
      var nt = norm(it.title());
      if (nt.indexOf(nq) === 0) s += 50;
      if (nt.split(/[^a-z0-9]+/).indexOf(nq) > -1) s += 100; /* palabra completa: «sec» → SEC antes que «Second line» */
      out[it.g].push({ it: it, s: s });
    });
    Object.keys(out).forEach(function (g) {
      out[g].sort(function (a, b) { return b.s - a.s || a.it.title().length - b.it.title().length; });
    });
    return out;
  }

  /* ---------- interfaz ---------- */
  var ICON = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="m13 13 5 5" stroke-linecap="round"/></svg>';
  var root, input, list, foot, sel = -1, opts = [], expanded = {}, lastFocus = null;

  function mark(title, q) {
    var toks = norm(q).split(/[^a-z0-9]+/).filter(function (x) { return x.length > 1 && !STOP[x]; });
    var nt = norm(title);
    if (!toks.length || nt.length !== title.length) return esc(title);
    var hit = new Array(title.length).fill(false);
    toks.forEach(function (tok) { var i = nt.indexOf(tok); while (i > -1) { for (var k = i; k < i + tok.length; k++) hit[k] = true; i = nt.indexOf(tok, i + tok.length); } });
    var html = "", on = false;
    for (var i = 0; i < title.length; i++) {
      if (hit[i] !== on) { html += hit[i] ? "<mark>" : "</mark>"; on = hit[i]; }
      html += esc(title[i]);
    }
    return html + (on ? "</mark>" : "");
  }
  function iconHTML(ic) {
    if (ic.img) return '<span class="cv-s-ic"' + (ic.color ? ' style="background:' + esc(ic.color) + '"' : "") + '><img src="' + esc(ic.img) + '" alt="" loading="lazy" onerror="this.remove()" /></span>';
    if (ic.dot) return '<span class="cv-s-ic dot"><i style="background:' + esc(ic.dot) + '"></i></span>';
    return '<span class="cv-s-ic gl" aria-hidden="true">' + esc(ic.glyph || "") + "</span>";
  }
  function itemHTML(it, q, n) {
    return '<a class="cv-s-it" role="option" id="cv-s-o' + n + '" href="' + esc(it.href) + '" aria-selected="false">' + iconHTML(it.icon) +
      '<span class="cv-s-tx"><span class="cv-s-t">' + mark(it.title(), q) + '</span><span class="cv-s-m">' + esc(it.meta()) + "</span></span>" +
      '<span class="cv-s-ar" aria-hidden="true">→</span></a>';
  }
  function render() {
    var q = input.value, html = "", n = 0;
    if (!index) { list.innerHTML = '<p class="cv-s-empty">' + esc(t(UI.load)) + "</p>"; return; }
    if (norm(q).trim().length < 2) {
      html += '<div class="cv-s-g" role="presentation"><span>' + esc(t(UI.sug)) + "</span></div>";
      SUGGEST.forEach(function (h) { var it = index.filter(function (x) { return x.href === h; })[0]; if (it) html += itemHTML(it, "", n++); });
    } else {
      var res = search(q), order = ["car", "el", "pub", "page", "gl"];
      /* el grupo con la mejor coincidencia va primero (Enter abre el mejor resultado) */
      order.slice().sort(function (a, b) {
        var sa = res[a].length ? res[a][0].s : -1, sb = res[b].length ? res[b][0].s : -1;
        return sb - sa || order.indexOf(a) - order.indexOf(b);
      }).forEach(function (g) {
        var r = res[g]; if (!r.length) return;
        var lim = expanded[g] ? r.length : LIMIT[g];
        html += '<div class="cv-s-g" role="presentation"><span>' + esc(t(UI[g])) + "</span><span>" + r.length + "</span></div>";
        r.slice(0, lim).forEach(function (x) { html += itemHTML(x.it, q, n++); });
        if (r.length > lim) html += '<button type="button" class="cv-s-more" data-g="' + g + '">' + esc(t(UI.more).replace("{n}", r.length - lim)) + "</button>";
      });
      if (!n) html = '<p class="cv-s-empty">' + esc(t(UI.none).replace("{q}", q.trim())) + "</p>";
    }
    list.innerHTML = html;
    opts = [].slice.call(list.querySelectorAll(".cv-s-it"));
    select(opts.length ? 0 : -1, true);
  }
  function select(i, quiet) {
    if (sel > -1 && opts[sel]) opts[sel].setAttribute("aria-selected", "false");
    sel = i;
    if (sel > -1 && opts[sel]) {
      opts[sel].setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", opts[sel].id);
      if (!quiet) opts[sel].scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  }
  function texts() {
    if (!root) return;
    input.placeholder = t(UI.ph);
    root.querySelector(".cv-s-panel").setAttribute("aria-label", t(UI.btn));
    foot.innerHTML = "<span><kbd>↑</kbd><kbd>↓</kbd>" + esc(t(UI.nav)) + "</span><span><kbd>↵</kbd>" + esc(t(UI.open)) + "</span><span><kbd>esc</kbd>" + esc(t(UI.close)) + "</span>";
  }
  function make() {
    root = document.createElement("div");
    root.className = "cv-s"; root.hidden = true;
    root.innerHTML = '<div class="cv-s-back"></div><div class="cv-s-panel" role="dialog" aria-modal="true">' +
      '<div class="cv-s-bar">' + ICON + '<input class="cv-s-in" type="search" role="combobox" aria-expanded="true" aria-controls="cv-s-list" aria-autocomplete="list" autocomplete="off" spellcheck="false" />' +
      '<button type="button" class="cv-s-x">Esc</button></div>' +
      '<div class="cv-s-list" id="cv-s-list" role="listbox"></div><div class="cv-s-foot"></div></div>';
    document.body.appendChild(root);
    input = root.querySelector(".cv-s-in"); list = root.querySelector(".cv-s-list"); foot = root.querySelector(".cv-s-foot");
    root.querySelector(".cv-s-back").addEventListener("click", close);
    root.querySelector(".cv-s-x").addEventListener("click", close);
    var tm;
    input.addEventListener("input", function () { expanded = {}; clearTimeout(tm); tm = setTimeout(render, 60); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") { e.preventDefault(); if (opts.length) select((sel + 1) % opts.length); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (opts.length) select((sel - 1 + opts.length) % opts.length); }
      else if (e.key === "Enter") { if (opts[sel]) { e.preventDefault(); go(opts[sel].getAttribute("href")); } }
    });
    list.addEventListener("click", function (e) {
      var b = e.target.closest(".cv-s-more");
      if (b) { expanded[b.dataset.g] = true; render(); input.focus(); return; }
      var a = e.target.closest(".cv-s-it");
      if (a) { e.preventDefault(); go(a.getAttribute("href")); }
    });
    list.addEventListener("mousemove", function (e) { var a = e.target.closest(".cv-s-it"); if (a) { var i = opts.indexOf(a); if (i !== sel) select(i, true); } });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "Tab") { e.preventDefault(); input.focus(); }
    });
    texts();
  }
  function go(href) {
    var l = lang(), u = href.split("#"), base = u[0];
    if (base.indexOf("index.html") !== 0) base += (base.indexOf("?") > -1 ? "&" : "?") + "lang=" + l;
    close(true);
    location.href = base + (u[1] ? "#" + u[1] : "");
  }
  function open() {
    if (!root) make();
    if (!root.hidden) return;
    lastFocus = document.activeElement;
    texts();
    root.hidden = false;
    document.documentElement.style.overflow = "hidden";
    input.value = ""; expanded = {};
    input.focus();
    render();
    ensureData().then(function () { if (!root.hidden) render(); });
  }
  function close(leaving) {
    if (!root || root.hidden) return;
    root.hidden = true;
    document.documentElement.style.overflow = "";
    if (leaving !== true && lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------- lupa en el menú ---------- */
  function ensureButton() {
    var host = document.querySelector("nav .nav-right") || document.querySelector("nav .nav-end");
    if (!host) {
      /* páginas legales: solo tienen un hueco (.nav-sp) a la derecha del menú */
      var sp = document.querySelector("nav .nav-sp");
      if (!sp) return;
      host = document.createElement("div"); host.className = "nav-right";
      sp.parentNode.insertBefore(host, sp);
    }
    if (host.querySelector(".cv-sbtn")) return;
    var b = document.createElement("button");
    b.type = "button"; b.className = "cv-sbtn"; b.innerHTML = ICON;
    b.setAttribute("aria-keyshortcuts", "/ Control+K");
    b.setAttribute("aria-label", t(UI.btn)); b.title = t(UI.btn);
    b.addEventListener("click", open);
    host.insertBefore(b, host.firstChild);
  }
  function relabel() {
    var b = document.querySelector(".cv-sbtn"); if (b) { b.setAttribute("aria-label", t(UI.btn)); b.title = t(UI.btn); }
    if (root && !root.hidden) { texts(); render(); }
  }

  document.addEventListener("keydown", function (e) {
    var el = e.target, typing = el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); open(); }
    else if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); open(); }
  });

  var css = document.createElement("link");
  css.rel = "stylesheet"; css.href = "css/search.css?v=4";
  document.head.appendChild(css);

  function start() {
    ensureButton();
    /* la portada y el archivo dibujan el menú con React: esperar a que aparezca */
    new MutationObserver(ensureButton).observe(document.body, { childList: true, subtree: true });
    new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  window.CVSearch = { open: open, close: close };
})();
