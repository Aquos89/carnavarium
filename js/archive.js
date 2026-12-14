/* ARCHIVO GENERADO por tools/build-jsx.mjs — no editar a mano.
   Fuentes: jsx/archive.jsx
   Tras cambiar esos .jsx, ejecuta: node tools/build-jsx.mjs */
/* ---- jsx/archive.jsx ---- */
"use strict";

function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* global React */
var _React = React,
  useState = _React.useState,
  useMemo = _React.useMemo,
  useEffect = _React.useEffect;

/* Archive — the collection, browsable, in ES · EN · DE.
   Text fields take { es, en, de }; swap in real records as they come. */

var LANGS = ["es", "en", "de"];
var getLang = function getLang() {
  var q = new URLSearchParams(location.search).get("lang");
  var s = null;
  try {
    s = localStorage.getItem("carnavarium-lang");
  } catch (e) {}
  return LANGS.includes(q) ? q : LANGS.includes(s) ? s : "en";
};
var tr = function tr(es, en, de) {
  return {
    es: es,
    en: en,
    de: de
  };
};
var CONSULT = tr("Solo consulta", "Consultation only", "Nur Einsicht");
var PERM = tr("Con permiso", "With permission", "Mit Genehmigung");
var PD = tr("Dominio público", "Public domain", "Gemeinfrei");
/* Las imágenes del archivo no se ofrecen para descargar: sin menú contextual ni arrastre. */
var NO_SAVE = {
  draggable: false,
  onContextMenu: function onContextMenu(e) {
    return e.preventDefault();
  }
};
var ARCHIVE_ITEMS = [{
  id: "AR-1301",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["marimonda", "sombrero-vueltiao"]
  },
  type: "Illustrations",
  year: 2017,
  country: "CO",
  rights: PERM,
  author: "Javier Jara",
  img: "images/musica-carnaval.jpg",
  title: tr("Música en la calle — Carnaval de Barranquilla", "Street music — Barranquilla Carnival", "Straßenmusik — Karneval von Barranquilla"),
  desc: tr("Ilustración de músicos durante los desfiles del Carnaval de Barranquilla. Imagen de portada del artículo «La música del Carnaval de Barranquilla: patrimonio vivo».", "Illustration of musicians during the Barranquilla Carnival parades. Cover image of the article “The Music of the Barranquilla Carnival: A Living Heritage”.", "Illustration von Musikern während der Umzüge des Karnevals von Barranquilla. Titelbild des Artikels „Die Musik des Karnevals von Barranquilla: lebendiges Erbe“."),
  place: tr("Bogotá", "Bogotá", "Bogotá"),
  format: tr("Ilustración digital · 1 imagen", "Digital illustration · 1 image", "Digitale Illustration · 1 Bild"),
  collection: tr("Música del carnaval", "Carnival music", "Karnevalsmusik"),
  usedIn: {
    href: "essay-carnival-music.html",
    title: tr("La música del Carnaval de Barranquilla: patrimonio vivo", "The Music of the Barranquilla Carnival: A Living Heritage", "Die Musik des Karnevals von Barranquilla: lebendiges Erbe")
  }
}, {
  id: "AR-1303",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["marimonda", "coyongos"]
  },
  type: "Illustrations",
  year: 2021,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-otra-ola-que-nos-lleva.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Otra ola que nos lleva", "Otra ola que nos lleva (Another wave that carries us)", "Otra ola que nos lleva (Noch eine Welle, die uns trägt)"),
  desc: tr("Obra digital realizada en Procreate para iPad. Una ola gigante arrastra una canoa repleta de personajes del carnaval —marimondas y coyongos— frente al horizonte de rascacielos de Barranquilla; algunos caen al agua mientras otras embarcaciones navegan detrás.", "Digital work made in Procreate for iPad. A giant wave sweeps a canoe packed with carnival characters —marimondas and coyongos— past the high-rise skyline of Barranquilla; some fall into the water while other boats sail behind.", "Digitales Werk, geschaffen mit Procreate auf dem iPad. Eine riesige Welle reißt ein Kanu voller Karnevalsfiguren – Marimondas und Coyongos – an der Hochhaus-Skyline von Barranquilla vorbei; einige fallen ins Wasser, während dahinter weitere Boote fahren."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en Procreate para iPad · 1 imagen", "Digital work in Procreate for iPad · 1 image", "Digitales Werk in Procreate auf dem iPad · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}, {
  id: "AR-1304",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["marimonda"]
  },
  type: "Illustrations",
  year: 2020,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-reconstruccion-de-la-memoria.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Reconstrucción de la memoria", "Reconstrucción de la memoria (Rebuilding memory)", "Reconstrucción de la memoria (Rekonstruktion der Erinnerung)"),
  desc: tr("Obra digital realizada en tablet. De espaldas, una marimonda con túnica roja y un báculo de ramas luminosas alza los brazos ante el ahora demolido edificio Palma en Barranquilla que emerge de un mar azul; las aguas se abren a ambos lados bajo un cielo nocturno atravesado por raíces de luz.", "Digital work made on a tablet. Seen from behind, a marimonda in a red robe with a staff of glowing branches raises its arms before Barranquilla’s now-demolished Palma building, rising from a blue sea; the waters part on both sides beneath a night sky crossed by roots of light.", "Digitales Werk, auf dem Tablet geschaffen. Von hinten gesehen hebt eine Marimonda in rotem Gewand mit einem Stab aus leuchtenden Zweigen die Arme vor dem inzwischen abgerissenen Edificio Palma in Barranquilla, das aus einem blauen Meer aufsteigt; das Wasser teilt sich zu beiden Seiten unter einem Nachthimmel voller Lichtwurzeln."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en tablet · 1 imagen", "Digital work on tablet · 1 image", "Digitales Werk auf dem Tablet · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}, {
  id: "AR-1305",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["marimonda"]
  },
  type: "Illustrations",
  year: 2020,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-bocadillo-de-carnaval.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Bocadillo de carnaval", "Bocadillo de carnaval (Carnival snack)", "Bocadillo de carnaval (Karnevalshäppchen)"),
  desc: tr("Obra digital realizada en tablet. Un hombre con máscara de marimonda descansa sentado en una silla de madera frente a una casa amarilla, junto a un caimán multicolor de fauces abiertas; de la ventana brota una cascada de flores bajo el cielo azul.", "Digital work made on a tablet. A man in a marimonda mask rests on a wooden chair in front of a yellow house, beside a multicoloured caiman with open jaws; a cascade of flowers spills from the window under a blue sky.", "Digitales Werk, auf dem Tablet geschaffen. Ein Mann mit Marimonda-Maske ruht auf einem Holzstuhl vor einem gelben Haus, neben einem bunten Kaiman mit offenem Maul; aus dem Fenster quillt eine Blumenkaskade unter blauem Himmel."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en tablet · 1 imagen", "Digital work on tablet · 1 image", "Digitales Werk auf dem Tablet · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}, {
  id: "AR-1306",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["batalla-de-flores", "marimonda"]
  },
  type: "Illustrations",
  year: 2018,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-batalla-de-flores-2-0.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Batalla de Flores 2.0", "Batalla de Flores 2.0", "Batalla de Flores 2.0"),
  desc: tr("Obra digital realizada en smartphone. La Batalla de Flores vista desde la calle: una carroza gigante con forma de máscara de marimonda y una reina en lo alto avanza entre palcos repletos, camarógrafos y público. Entre la multitud se cuela un Mickey Mouse y un globo de diálogo bromea: «Sigue creyendo que la marimonda es Mickey».", "Digital work made on a smartphone. The Batalla de Flores seen from the street: a giant float shaped like a marimonda mask, with a queen on top, moves between packed stands, camera crews and spectators. A Mickey Mouse slips into the crowd while a speech bubble jokes: “Sigue creyendo que la marimonda es Mickey” (Keep believing the marimonda is Mickey).", "Digitales Werk, auf dem Smartphone geschaffen. Die Batalla de Flores von der Straße aus: Ein riesiger Wagen in Form einer Marimonda-Maske mit einer Königin obenauf zieht zwischen vollen Tribünen, Kamerateams und Publikum vorbei. In der Menge taucht ein Mickey Mouse auf, und eine Sprechblase spottet: „Sigue creyendo que la marimonda es Mickey“ (Glaub ruhig weiter, die Marimonda sei Mickey)."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en smartphone · 1 imagen", "Digital work on smartphone · 1 image", "Digitales Werk auf dem Smartphone · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}, {
  id: "AR-1307",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["verbena"]
  },
  type: "Illustrations",
  year: 2018,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-noche-de-verbena-en-la-popular.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Noche de verbena en la Popular", "Noche de verbena en la Popular (Verbena night at La Popular)", "Noche de verbena en la Popular (Verbena-Nacht in La Popular)"),
  desc: tr("Obra digital realizada en smartphone. Una verbena nocturna frente a los letreros de «La Popular» y «Los Robles Express»: guirnaldas de flecos de colores cruzan el cielo, el público se sienta en sillas plásticas amarillas y las parejas bailan en la calle bajo una luna sonriente.", "Digital work made on a smartphone. A night-time verbena (street party) in front of the “La Popular” and “Los Robles Express” signs: garlands of coloured fringe cross the sky, people sit on yellow plastic chairs and couples dance in the street under a smiling moon.", "Digitales Werk, auf dem Smartphone geschaffen. Eine nächtliche Verbena (Straßenfest) vor den Schildern von „La Popular“ und „Los Robles Express“: Girlanden aus bunten Fransen spannen sich über den Himmel, Gäste sitzen auf gelben Plastikstühlen, und Paare tanzen unter einem lächelnden Mond auf der Straße."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en smartphone · 1 imagen", "Digital work on smartphone · 1 image", "Digitales Werk auf dem Smartphone · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}, {
  id: "AR-1302",
  tags: {
    carnavales: ["barranquilla"],
    elementos: ["marimonda"]
  },
  type: "Illustrations",
  year: 2019,
  country: "CO",
  author: "José Palacio (JIPS)",
  img: "images/archivo/jips-danza-de-las-marimondas.jpg",
  rights: tr("© José Palacio (JIPS) · Todos los derechos reservados", "© José Palacio (JIPS) · All rights reserved", "© José Palacio (JIPS) · Alle Rechte vorbehalten"),
  title: tr("Danza de las marimondas", "Danza de las marimondas", "Danza de las marimondas"),
  desc: tr("Obra digital realizada en smartphone. Cinco figuras con máscara de marimonda, el personaje del Carnaval de Barranquilla, bailan en ronda tomadas de las manos.", "Digital work made on a smartphone. Five figures wearing marimonda masks, the Barranquilla Carnival character, dance in a ring holding hands.", "Digitales, auf dem Smartphone geschaffenes Werk. Fünf Figuren mit Marimonda-Masken, der Figur des Karnevals von Barranquilla, tanzen Hand in Hand im Kreis."),
  bio: tr("José Palacio (Barranquilla), conocido como JIPS, es un reconocido artista visual y animador colombiano, especializado en técnicas tradicionales y digitales que abarcan la animación, la pintura y la ilustración. Su trabajo expande los límites de la creación artística mediante la integración de tecnologías generativas, programación creativa y matemáticas fractales, explorando las intersecciones entre el arte, la ciencia y la tecnología para invitar a la reflexión, despertar emociones e inspirar un cambio positivo.", "José Palacio (Barranquilla), known as JIPS, is a renowned Colombian visual artist and animator, specialising in traditional and digital techniques spanning animation, painting and illustration. His work pushes the boundaries of artistic creation by integrating generative technologies, creative coding and fractal mathematics, exploring the intersections of art, science and technology to invite reflection, stir emotions and inspire positive change.", "José Palacio (Barranquilla), bekannt als JIPS, ist ein renommierter kolumbianischer bildender Künstler und Animator, spezialisiert auf traditionelle und digitale Techniken in Animation, Malerei und Illustration. Sein Werk erweitert die Grenzen des künstlerischen Schaffens durch generative Technologien, kreatives Programmieren und fraktale Mathematik und erkundet die Schnittstellen von Kunst, Wissenschaft und Technologie, um zum Nachdenken anzuregen, Emotionen zu wecken und positiven Wandel anzustoßen."),
  contact: {
    href: "https://www.jipslab.com/",
    label: "jipslab.com"
  },
  place: tr("Barranquilla", "Barranquilla", "Barranquilla"),
  format: tr("Obra digital en smartphone · 1 imagen", "Digital work on smartphone · 1 image", "Digitales Werk auf dem Smartphone · 1 Bild"),
  collection: tr("Artistas del carnaval", "Carnival artists", "Karnevalskünstler")
}];

/* Etiquetas: carnavales y elementos (de carnavales.js y elementos.js) presentes en cada objeto */
var TAG_CARN = function TAG_CARN(s) {
  return (window.CARNAVALES || []).find(function (c) {
    return c.slug === s;
  });
};
var TAG_EL = function TAG_EL(id) {
  return window.elemento ? window.elemento(id) : null;
};
var tagNames = function tagNames(it) {
  return !it.tags ? [] : (it.tags.carnavales || []).map(TAG_CARN).filter(Boolean).map(function (c) {
    return c.place;
  }).concat((it.tags.elementos || []).map(TAG_EL).filter(Boolean).map(function (e) {
    return e.nombre;
  }));
};
var TYPE_KEY = {
  Texts: "text",
  Photographs: "photo",
  Illustrations: "illus",
  Videos: "video",
  Music: "audio"
};
var TYPE_L = {
  All: tr("Todo", "All", "Alle"),
  Texts: tr("Textos", "Texts", "Texte"),
  Photographs: tr("Fotografías", "Photographs", "Fotografien"),
  Illustrations: tr("Ilustraciones", "Illustrations", "Illustrationen"),
  Videos: tr("Videos", "Videos", "Videos"),
  Music: tr("Música", "Music", "Musik")
};
var UI = {
  title: tr("Archivo", "Archive", "Archiv"),
  eyebrow: tr("§ 04", "§ 04", "§ 04"),
  sub: tr("de fuentes primarias", "of primary sources", "der Primärquellen"),
  deck: tr("Una colección digital de materiales carnavalescos — textos, fotografías, ilustraciones, videos y música. Cada objeto conserva su procedencia, su formato y las condiciones bajo las que puede consultarse.", "A digital collection of carnival materials — texts, photographs, illustrations, videos and music. Each object keeps its provenance, its format and the conditions under which it can be consulted.", "Eine digitale Sammlung von Karnevalsmaterialien – Texte, Fotografien, Illustrationen, Videos und Musik. Jedes Objekt bewahrt seine Herkunft, sein Format und die Bedingungen, unter denen es eingesehen werden kann."),
  objects: tr("Objetos", "Objects", "Objekte"),
  countries: tr("Países", "Countries", "Länder"),
  collections: tr("Colecciones", "Collections", "Sammlungen"),
  oldest: tr("Más antiguo", "Oldest", "Ältestes"),
  search: tr("Buscar por título, lugar, año, carnaval o elemento…", "Search by title, place, year, carnival or element…", "Nach Titel, Ort, Jahr, Karneval oder Element suchen…"),
  tags: tr("Etiquetas", "Tags", "Schlagwörter"),
  searchL: tr("Buscar en el archivo", "Search the archive", "Archiv durchsuchen"),
  clear: tr("Limpiar búsqueda", "Clear search", "Suche löschen"),
  sort: tr("Orden", "Sort", "Sortierung"),
  recent: tr("Más reciente", "Newest", "Neueste"),
  old: tr("Más antiguo", "Oldest", "Älteste"),
  byTitle: tr("Título", "Title", "Titel"),
  nObj: tr("objetos", "objects", "Objekte"),
  of: tr("de", "of", "von"),
  none: tr("No hay objetos que coincidan con esa búsqueda.", "No objects match that search.", "Keine Objekte entsprechen dieser Suche."),
  all: tr("Ver todo el archivo", "View the whole archive", "Ganzes Archiv anzeigen"),
  close: tr("Cerrar", "Close", "Schließen"),
  type: tr("Tipo", "Type", "Typ"),
  author: tr("Autor", "Author", "Urheber"),
  year: tr("Año", "Year", "Jahr"),
  prov: tr("Procedencia", "Provenance", "Herkunft"),
  format: tr("Formato", "Format", "Format"),
  coll: tr("Colección", "Collection", "Sammlung"),
  rights: tr("Derechos", "Rights", "Rechte"),
  used: tr("Usado en", "Used in", "Verwendet in"),
  aboutArtist: tr("Sobre el artista", "About the artist", "Über den Künstler"),
  allRights: tr("Todos los derechos de esta obra pertenecen a", "All rights to this work belong to", "Alle Rechte an diesem Werk liegen bei"),
  moreInfo: tr("Para más información (préstamo, compra, licencias de uso, etc.):", "For more information (loans, purchase, usage licences, etc.):", "Weitere Informationen (Leihgabe, Kauf, Nutzungslizenzen usw.):"),
  credIll: tr("Ilustración", "Illustration", "Illustration"),
  credPh: tr("Foto", "Photo", "Foto"),
  hires: tr("Para solicitar el archivo en alta resolución o permisos de uso, escribe a", "To request the high-resolution file or usage permissions, write to", "Für die hochaufgelöste Datei oder Nutzungsrechte schreiben Sie an"),
  notOnline: tr("El objeto digital aún no está disponible en línea. Para consultarlo, escribe a", "The digital object is not yet available online. To consult it, write to", "Das digitale Objekt ist noch nicht online verfügbar. Zur Einsicht schreiben Sie an"),
  nav: [["project", tr("Proyecto", "Project", "Projekt")], ["timeline", tr("El Carnaval", "The Carnival", "Der Karneval")], ["world", tr("Atlas", "Atlas", "Atlas")], ["archive", tr("Archivo", "Archive", "Archiv")], ["library", tr("Biblioteca", "Library", "Bibliothek")], ["research", tr("Taller", "Workshop", "Werkstatt")], ["news", tr("Noticias", "News", "News")]],
  sections: tr("Secciones", "Sections", "Rubriken"),
  contact: tr("Contacto", "Contact", "Kontakt"),
  dh: tr("Un proyecto de humanidades digitales", "A Digital Humanities Project", "Ein Digital-Humanities-Projekt"),
  me: tr("El proyecto y yo", "Project & Me", "Projekt und ich")
};
function ArchivePage() {
  var _useState = useState(getLang),
    _useState2 = _slicedToArray(_useState, 2),
    lang = _useState2[0],
    setLangS = _useState2[1];
  var t = function t(o) {
    return o && _typeof(o) === "object" ? o[lang] : o;
  };
  var setLang = function setLang(l) {
    setLangS(l);
    try {
      localStorage.setItem("carnavarium-lang", l);
    } catch (e) {}
  };
  useEffect(function () {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.title = t(UI.title) + " " + t(UI.sub) + " — Carnavarium";
    var u = new URL(location.href);
    u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
  }, [lang]);
  var _useState3 = useState("All"),
    _useState4 = _slicedToArray(_useState3, 2),
    type = _useState4[0],
    setType = _useState4[1];
  var _useState5 = useState(""),
    _useState6 = _slicedToArray(_useState5, 2),
    q = _useState6[0],
    setQ = _useState6[1];
  var _useState7 = useState("recent"),
    _useState8 = _slicedToArray(_useState7, 2),
    sort = _useState8[0],
    setSort = _useState8[1];
  var _useState9 = useState(function () {
      var id = new URLSearchParams(location.search).get("id");
      return ARCHIVE_ITEMS.some(function (i) {
        return i.id === id;
      }) ? id : null;
    }),
    _useState0 = _slicedToArray(_useState9, 2),
    open = _useState0[0],
    setOpen = _useState0[1];
  useEffect(function () {
    var u = new URL(location.href);
    if (open) u.searchParams.set("id", open);else u.searchParams["delete"]("id");
    history.replaceState(null, "", u);
  }, [open]);
  var counts = useMemo(function () {
    var c = {
      All: ARCHIVE_ITEMS.length
    };
    ARCHIVE_ITEMS.forEach(function (i) {
      c[i.type] = (c[i.type] || 0) + 1;
    });
    return c;
  }, []);
  var items = useMemo(function () {
    var needle = q.trim().toLowerCase();
    var out = ARCHIVE_ITEMS.filter(function (it) {
      if (type !== "All" && it.type !== type) return false;
      if (!needle) return true;
      return [it.title, it.desc, it.place, it.collection].concat(tagNames(it)).flatMap(function (o) {
        return [o.es, o.en, o.de];
      }).concat([it.id, String(it.year), it.author || ""]).join(" ").toLowerCase().includes(needle);
    });
    out = _toConsumableArray(out).sort(function (a, b) {
      return sort === "recent" ? b.year - a.year : sort === "oldest" ? a.year - b.year : t(a.title).localeCompare(t(b.title), lang);
    });
    return out;
  }, [type, q, sort, lang]);
  var record = open != null ? ARCHIVE_ITEMS.find(function (i) {
    return i.id === open;
  }) : null;
  var mail = /*#__PURE__*/React.createElement("a", {
    href: "mailto:oscaraquite.x@gmail.com"
  }, "oscaraquite.x@gmail.com");
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    className: "legal-nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "wordmark",
    href: "index.html"
  }, /*#__PURE__*/React.createElement("img", {
    src: "images/logo-mark.png",
    alt: "",
    "aria-hidden": "true",
    className: "logo-mark"
  }), /*#__PURE__*/React.createElement("span", null, "carnavarium")), /*#__PURE__*/React.createElement("div", {
    className: "nav-links"
  }, UI.nav.map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      id = _ref2[0],
      l = _ref2[1];
    return id === "archive" ? /*#__PURE__*/React.createElement("a", {
      key: id,
      href: "archive.html",
      className: "is-current",
      "aria-current": "page"
    }, t(l)) : /*#__PURE__*/React.createElement("a", {
      key: id,
      href: id === "research" ? "workshop.html" : id === "world" ? "atlas.html" : id === "library" ? "biblioteca.html" : "index.html#" + id
    }, t(l));
  })), /*#__PURE__*/React.createElement("div", {
    className: "nav-right"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lang-sw",
    role: "group",
    "aria-label": "Idioma / Language / Sprache"
  }, LANGS.map(function (l) {
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      type: "button",
      "aria-pressed": lang === l,
      onClick: function onClick() {
        return setLang(l);
      }
    }, l.toUpperCase());
  }))))), /*#__PURE__*/React.createElement("header", {
    className: "shell arch-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 20
    }
  }, t(UI.eyebrow)), /*#__PURE__*/React.createElement("h1", null, t(UI.title), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "block",
      fontFamily: "var(--serif)",
      fontStyle: "italic",
      fontWeight: 400,
      fontSize: ".36em",
      letterSpacing: 0,
      lineHeight: 1.2,
      color: "var(--pink-text)",
      marginTop: ".3em"
    }
  }, t(UI.sub))), /*#__PURE__*/React.createElement("p", {
    className: "arch-deck"
  }, t(UI.deck)), /*#__PURE__*/React.createElement("div", {
    className: "arch-stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, counts.All), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, t(UI.objects))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, new Set(ARCHIVE_ITEMS.map(function (i) {
    return i.country;
  })).size), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, t(UI.countries))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, new Set(ARCHIVE_ITEMS.map(function (i) {
    return i.collection.es;
  })).size), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, t(UI.collections))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, Math.min.apply(Math, _toConsumableArray(ARCHIVE_ITEMS.map(function (i) {
    return i.year;
  })))), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, t(UI.oldest))))), /*#__PURE__*/React.createElement("div", {
    className: "shell arch-controls"
  }, /*#__PURE__*/React.createElement("div", {
    className: "arch-search"
  }, /*#__PURE__*/React.createElement("input", {
    type: "search",
    value: q,
    onChange: function onChange(e) {
      return setQ(e.target.value);
    },
    placeholder: t(UI.search),
    "aria-label": t(UI.searchL)
  }), q && /*#__PURE__*/React.createElement("button", {
    className: "clear",
    onClick: function onClick() {
      return setQ("");
    },
    "aria-label": t(UI.clear)
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "arch-filters"
  }, ["All", "Texts", "Photographs", "Illustrations", "Videos", "Music"].filter(function (f) {
    return counts[f];
  }).map(function (f) {
    return /*#__PURE__*/React.createElement("button", {
      key: f,
      className: type === f ? "active" : "",
      onClick: function onClick() {
        return setType(f);
      }
    }, t(TYPE_L[f]), /*#__PURE__*/React.createElement("span", {
      className: "n"
    }, counts[f] || 0));
  })), /*#__PURE__*/React.createElement("div", {
    className: "arch-sort"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "sort"
  }, t(UI.sort)), /*#__PURE__*/React.createElement("select", {
    id: "sort",
    value: sort,
    onChange: function onChange(e) {
      return setSort(e.target.value);
    }
  }, /*#__PURE__*/React.createElement("option", {
    value: "recent"
  }, t(UI.recent)), /*#__PURE__*/React.createElement("option", {
    value: "oldest"
  }, t(UI.old)), /*#__PURE__*/React.createElement("option", {
    value: "title"
  }, t(UI.byTitle))))), /*#__PURE__*/React.createElement("main", {
    className: "shell arch-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "arch-count"
  }, items.length === counts.All ? "".concat(items.length, " ").concat(t(UI.nObj)) : "".concat(items.length, " ").concat(t(UI.of), " ").concat(counts.All, " ").concat(t(UI.nObj))), items.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "arch-empty"
  }, /*#__PURE__*/React.createElement("p", null, t(UI.none)), /*#__PURE__*/React.createElement("button", {
    onClick: function onClick() {
      setQ("");
      setType("All");
    }
  }, t(UI.all))) : /*#__PURE__*/React.createElement("div", {
    className: "arch-grid"
  }, items.map(function (it) {
    return /*#__PURE__*/React.createElement("article", {
      className: "arch-card",
      key: it.id,
      onClick: function onClick() {
        return setOpen(it.id);
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "arch-thumb t-" + TYPE_KEY[it.type] + (it.img ? " has-img" : ""),
      onContextMenu: function onContextMenu(e) {
        return e.preventDefault();
      }
    }, it.img ? /*#__PURE__*/React.createElement("img", _extends({
      src: it.img,
      alt: t(it.title),
      loading: "lazy"
    }, NO_SAVE)) : /*#__PURE__*/React.createElement("span", {
      className: "ph"
    }, t(TYPE_L[it.type]))), /*#__PURE__*/React.createElement("div", {
      className: "arch-card-body"
    }, /*#__PURE__*/React.createElement("div", {
      className: "arch-card-top"
    }, /*#__PURE__*/React.createElement("span", {
      className: "id"
    }, it.id), /*#__PURE__*/React.createElement("span", {
      className: "type-pill type-" + TYPE_KEY[it.type]
    }, t(TYPE_L[it.type]))), /*#__PURE__*/React.createElement("h3", null, t(it.title)), /*#__PURE__*/React.createElement("p", {
      className: "desc"
    }, t(it.desc)), tagNames(it).length > 0 && /*#__PURE__*/React.createElement("div", {
      className: "arch-card-tags"
    }, tagNames(it).map(function (n, k) {
      return /*#__PURE__*/React.createElement("span", {
        key: k
      }, t(n));
    })), /*#__PURE__*/React.createElement("div", {
      className: "arch-card-meta"
    }, /*#__PURE__*/React.createElement("span", null, t(it.place), ", ", it.country), /*#__PURE__*/React.createElement("span", null, it.year))));
  }))), record && /*#__PURE__*/React.createElement("div", {
    className: "arch-overlay",
    onClick: function onClick() {
      return setOpen(null);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "arch-sheet",
    onClick: function onClick(e) {
      return e.stopPropagation();
    },
    role: "dialog",
    "aria-label": t(record.title)
  }, /*#__PURE__*/React.createElement("button", {
    className: "sheet-x",
    onClick: function onClick() {
      return setOpen(null);
    },
    "aria-label": t(UI.close)
  }, "\xD7"), /*#__PURE__*/React.createElement("div", {
    className: "sheet-thumb t-" + TYPE_KEY[record.type] + (record.img ? " has-img" : ""),
    onContextMenu: function onContextMenu(e) {
      return e.preventDefault();
    }
  }, record.img ? /*#__PURE__*/React.createElement("img", _extends({
    src: record.img,
    alt: t(record.title) + (record.author ? " — " + record.author : "")
  }, NO_SAVE)) : /*#__PURE__*/React.createElement("span", {
    className: "ph"
  }, t(TYPE_L[record.type]))), /*#__PURE__*/React.createElement("div", {
    className: "sheet-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-id"
  }, record.id), /*#__PURE__*/React.createElement("h2", null, t(record.title)), /*#__PURE__*/React.createElement("p", {
    className: "sheet-desc"
  }, t(record.desc)), /*#__PURE__*/React.createElement("dl", {
    className: "sheet-dl"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.type)), /*#__PURE__*/React.createElement("dd", null, t(TYPE_L[record.type]))), record.author && /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.author)), /*#__PURE__*/React.createElement("dd", null, record.author)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.year)), /*#__PURE__*/React.createElement("dd", null, record.year)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.prov)), /*#__PURE__*/React.createElement("dd", null, t(record.place), ", ", record.country)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.format)), /*#__PURE__*/React.createElement("dd", null, t(record.format))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.coll)), /*#__PURE__*/React.createElement("dd", null, t(record.collection))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, t(UI.rights)), /*#__PURE__*/React.createElement("dd", null, t(record.rights)))), record.tags && /*#__PURE__*/React.createElement("div", {
    className: "sheet-tags"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sheet-tags-k"
  }, t(UI.tags)), /*#__PURE__*/React.createElement("div", {
    className: "sheet-tags-row"
  }, (record.tags.carnavales || []).map(TAG_CARN).filter(Boolean).map(function (c) {
    return /*#__PURE__*/React.createElement("a", {
      key: c.slug,
      className: "tag tag-c",
      href: "carnival.html?c=" + c.slug + "&lang=" + lang
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        background: c.color
      }
    }), t(c.place));
  }), (record.tags.elementos || []).map(TAG_EL).filter(Boolean).map(function (e) {
    return /*#__PURE__*/React.createElement("a", {
      key: e.id,
      className: "tag",
      href: "element.html?e=" + e.id + "&lang=" + lang
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        background: ((window.ELEMENTO_TIPOS || {})[e.tipo] || {}).color
      }
    }), t(e.nombre));
  }))), record.usedIn && /*#__PURE__*/React.createElement("p", {
    className: "sheet-used"
  }, t(UI.used), " ", /*#__PURE__*/React.createElement("a", {
    href: record.usedIn.href + "?lang=" + lang
  }, t(record.usedIn.title), " \u2192")), record.bio && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sheet-id",
    style: {
      marginTop: 20
    }
  }, t(UI.aboutArtist)), /*#__PURE__*/React.createElement("p", {
    className: "sheet-desc"
  }, t(record.bio))), record.contact ? /*#__PURE__*/React.createElement("p", {
    className: "sheet-note"
  }, t(UI.allRights), " ", record.author, ". ", t(UI.moreInfo), " ", /*#__PURE__*/React.createElement("a", {
    href: record.contact.href,
    target: "_blank",
    rel: "noopener"
  }, record.contact.label, " \u2197")) : record.img ? /*#__PURE__*/React.createElement("p", {
    className: "sheet-note"
  }, record.author ? t(record.type === "Illustrations" ? UI.credIll : UI.credPh) + ": " + record.author + ", " + record.year + ". " : "", t(UI.hires), " ", mail, ".") : /*#__PURE__*/React.createElement("p", {
    className: "sheet-note"
  }, t(UI.notOnline), " ", mail, ".")))), /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell footer-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement("img", {
    src: "images/logo-mark.png",
    alt: "",
    "aria-hidden": "true",
    className: "footer-mark",
    style: {
      height: 64,
      width: "auto"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "big"
  }, "Carnavarium"), /*#__PURE__*/React.createElement("div", {
    className: "slogan"
  }, "\"Where carnival world goes digital unfurled.\"")), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, t(UI.sections)), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "index.html#project"
  }, t(UI.me))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "index.html#timeline"
  }, t(UI.nav[1][1]))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "index.html#world"
  }, t(UI.nav[2][1]))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "archive.html"
  }, t(UI.title))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "biblioteca.html"
  }, t(UI.nav[4][1]))))), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, "Legal"), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "impressum.html"
  }, "Impressum")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "datenschutz.html"
  }, "Datenschutz")))), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, t(UI.contact)), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "oscaraquite.x@gmail.com"), /*#__PURE__*/React.createElement("li", null, "Luitpoldstra\xDFe 10", /*#__PURE__*/React.createElement("br", null), "93047 Regensburg, DE"))), /*#__PURE__*/React.createElement("div", {
    className: "legal"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Carnavarium \xB7 ", t(UI.dh)), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("a", {
    href: "impressum.html"
  }, "Impressum"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "datenschutz.html"
  }, "Datenschutz"))))));
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(ArchivePage, null));
