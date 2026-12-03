/* Ilustraciones originales del pingüino (SVG), usadas en los cuadritos de cuidado. */
(function (global) {
  "use strict";
  const N = "#1e1a24", C = "#fbf3e6", R = "#c8243f", O = "#f2a43a", P = "#f3a3ad";

  function pinguino({ x = 0, y = 0, s = 1, ojos = "abiertos", alas = "abajo", gorro = true, corazon = true, extraFrente = "" } = {}) {
    const ojosSvg = {
      abiertos: `<circle cx="50" cy="52" r="4.2" fill="${N}"/><circle cx="70" cy="52" r="4.2" fill="${N}"/><circle cx="51.4" cy="50.6" r="1.4" fill="#fff"/><circle cx="71.4" cy="50.6" r="1.4" fill="#fff"/>`,
      cerrados: `<path d="M45 52 q5 5 10 0 M65 52 q5 5 10 0" stroke="${N}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,
      felices: `<path d="M45 54 q5 -7 10 0 M65 54 q5 -7 10 0" stroke="${N}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`
    }[ojos];
    const alasAtras = {
      abajo: `<path d="M24 70 q-14 18 -6 36 q8 -6 12 -20z" fill="${N}"/><path d="M96 70 q14 18 6 36 q-8 -6 -12 -20z" fill="${N}"/>`,
      arriba: `<path d="M27 70 q-28 -8 -34 -32 q18 0 36 20z" fill="${N}"/><path d="M93 70 q28 -8 34 -32 q-18 0 -36 20z" fill="${N}"/>`,
      sostiene: ""
    }[alas];
    const alasFrente = alas === "sostiene"
      ? `<path d="M26 72 q6 26 30 26 q-2 -10 -16 -28z" fill="${N}"/><path d="M94 72 q-6 26 -30 26 q2 -10 16 -28z" fill="${N}"/>` : "";
    const gorroSvg = gorro ? `<path d="M30 40 q22 -34 58 -6 q-2 6 -6 8 q-24 -10 -48 2z" fill="${R}"/><path d="M84 36 q14 -10 18 6" stroke="${R}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="103" cy="44" r="6" fill="#fff"/><rect x="28" y="36" width="58" height="9" rx="4.5" fill="#fff" transform="rotate(-6 57 40)"/>` : "";
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="60" cy="124" rx="32" ry="5" fill="rgba(0,0,0,.18)"/>
      ${alasAtras}
      <ellipse cx="60" cy="78" rx="38" ry="44" fill="${N}"/>
      <ellipse cx="60" cy="86" rx="26" ry="32" fill="${C}"/>
      <ellipse cx="60" cy="54" rx="27" ry="23" fill="${C}"/>
      ${ojosSvg}
      <ellipse cx="43" cy="61" rx="5" ry="3" fill="${P}"/><ellipse cx="77" cy="61" rx="5" ry="3" fill="${P}"/>
      <path d="M54 59 h12 l-6 7z" fill="${O}"/>
      <path d="M44 120 q6 -8 14 0z M62 120 q6 -8 14 0z" fill="${O}"/>
      ${corazon ? `<path d="M60 96 c-6 -7 -14 -1 -9 5 l9 8 l9 -8 c5 -6 -3 -12 -9 -5z" fill="#e6455f"/>` : ""}
      ${extraFrente}
      ${alasFrente}
      ${gorroSvg}
    </g>`;
  }

  const fondo = (a, b, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" rx="22" fill="url(#${id})"/>`;
  const estrellas = (pts, col = "#fff5eb") => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" opacity=".8"/>`).join("");
  const corazones = (pts) => pts.map(([x, y, s, c]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4 c-6 -7 -14 -1 -9 5 l9 8 l9 -8 c5 -6 -3 -12 -9 -5z" fill="${c || "#e6455f"}"/>`).join("");
  let SIN_TEXTO = false;
  const texto = (t, x, y, col, size = 22, it = true) => SIN_TEXTO ? "" : `<text x="${x}" y="${y}" fill="${col}" font-family="Fraunces, Georgia, serif" font-style="${it ? "italic" : "normal"}" font-weight="700" font-size="${size}" text-anchor="middle">${t}</text>`;

  const ESCENAS = {
    dormir: () => `${fondo("#2b2350", "#4d1528", "gd")}
      ${estrellas([[30, 30, 1.6], [70, 18, 1.2], [250, 40, 1.8], [290, 22, 1.2], [210, 20, 1], [40, 90, 1.1], [300, 100, 1.4]])}
      <circle cx="276" cy="54" r="20" fill="#f6d995"/><circle cx="285" cy="46" r="18" fill="#30264f"/>
      ${pinguino({ x: 96, y: 40, s: 1.1, ojos: "cerrados", corazon: false })}
      <path d="M78 150 q84 -26 168 0 v34 q-84 8 -168 0z" fill="#f3a3ad"/>
      <path d="M78 150 q84 -26 168 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>
      ${corazones([[110, 160, .7, "#c8243f"], [160, 166, .7, "#c8243f"], [210, 160, .7, "#c8243f"]])}
      ${texto("z", 206, 78, "#f6d995", 16)}${texto("z", 220, 62, "#f6d995", 20)}${texto("Z", 236, 44, "#f6d995", 25)}`,

    agua: () => `${fondo("#ffe9ec", "#fbf3e6", "ga")}
      <path d="M40 40 q6 10 0 16 q-6 -6 0 -16z M270 60 q6 10 0 16 q-6 -6 0 -16z M290 130 q5 8 0 13 q-5 -5 0 -13z M30 140 q5 8 0 13 q-5 -5 0 -13z" fill="#7fc4e8"/>
      ${pinguino({ x: 100, y: 22, s: 1.2, ojos: "felices", alas: "sostiene", corazon: false,
        extraFrente: `<g transform="translate(48 82)"><path d="M0 0 h24 l-3 30 h-18z" fill="#dff1fb" stroke="#9fd2ee" stroke-width="2"/><path d="M2 10 h20 l-2 19 h-16z" fill="#7fc4e8"/><circle cx="9" cy="18" r="1.6" fill="#fff"/><circle cx="15" cy="23" r="1.2" fill="#fff"/></g>` })}
      ${texto("¡Agüita!", 160, 190, "#6b1d36", 18)}`,

    te: () => `${fondo("#fff3dc", "#ffe2c4", "gt")}
      ${pinguino({ x: 100, y: 22, s: 1.2, ojos: "felices", alas: "sostiene", corazon: false,
        extraFrente: `<g transform="translate(42 94)"><path d="M8 -4 q-4 -5 0 -10 M18 -4 q-4 -5 0 -10 M28 -4 q-4 -5 0 -10" stroke="#c9a98f" stroke-width="2.4" fill="none" stroke-linecap="round"/><rect x="0" y="0" width="36" height="28" rx="6" fill="#c8243f"/><path d="M36 6 q12 0 10 10 q-2 8 -10 6" stroke="#c8243f" stroke-width="4" fill="none"/><rect x="0" y="4" width="36" height="5" fill="#fff" opacity=".85"/><line x1="30" y1="2" x2="40" y2="14" stroke="#fbf3e6" stroke-width="1.5"/><rect x="37" y="13" width="8" height="8" rx="1" fill="#f6d995"/></g>` })}
      ${[[40, 50], [280, 70], [60, 150], [270, 150]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="7" fill="#fff"/><circle r="3" fill="#f6d995"/></g>`).join("")}
      ${texto("Un tecito, princesa", 160, 190, "#6b1d36", 17)}`,

    calma: () => `${fondo("#e3f1ea", "#fbf3e6", "gc")}
      <path d="M20 60 q40 -14 80 0 M220 50 q40 -14 80 0 M30 120 q30 -10 60 0 M230 130 q30 -10 60 0" stroke="#2f7058" stroke-width="2.2" fill="none" opacity=".45" stroke-linecap="round"/>
      ${pinguino({ x: 100, y: 22, s: 1.2, ojos: "cerrados", corazon: true })}
      <g fill="#2f7058"><path d="M50 160 q-10 -26 8 -40 q8 22 -8 40z"/><path d="M272 160 q10 -26 -8 -40 q-8 22 8 40z"/></g>
      ${texto("Respira…", 160, 190, "#1f5140", 18)}`,

    orgullo: () => `${fondo("#4d1528", "#2a0d18", "go")}
      ${[[40, 40, "#e9b95f"], [80, 150, "#f3a3ad"], [270, 40, "#f3a3ad"], [290, 140, "#e9b95f"], [230, 170, "#fbf3e6"], [60, 90, "#fbf3e6"]].map(([x, y, c], i) => `<rect x="${x}" y="${y}" width="7" height="12" rx="2" fill="${c}" transform="rotate(${i * 37} ${x} ${y})"/>`).join("")}
      ${pinguino({ x: 100, y: 16, s: 1.2, ojos: "felices", alas: "arriba", corazon: false,
        extraFrente: `<path d="M50 70 l10 18 l10 -18" stroke="#c8243f" stroke-width="7" fill="none"/><circle cx="60" cy="96" r="12" fill="#e9b95f" stroke="#b98a35" stroke-width="2.5"/><path d="M60 89 l2.2 4.6 5 .7 -3.6 3.5 .9 5 -4.5 -2.4 -4.5 2.4 .9 -5 -3.6 -3.5 5 -.7z" fill="#fff6d8"/>` })}
      ${texto("¡Orgullosa!", 160, 190, "#f6d995", 18)}`,

    abrazo: () => `${fondo("#ffd3d8", "#fbf3e6", "gb")}
      ${corazones([[46, 40, 1.1], [270, 50, 1.3, "#c8243f"], [36, 130, .9, "#c8243f"], [282, 140, 1]])}
      ${pinguino({ x: 100, y: 18, s: 1.2, ojos: "felices", alas: "arriba", corazon: true })}
      ${texto("¡Un abrazo!", 160, 190, "#6b1d36", 18)}`,

    arbol: () => `${fondo("#1f5140", "#163a2e", "gr")}
      ${estrellas([[30, 30, 1.4], [300, 26, 1.6], [280, 90, 1.1], [24, 110, 1.2], [150, 14, 1]])}
      <g transform="translate(206 40)"><path d="M40 0 l8 14 h-16z" fill="#e9b95f"/><path d="M40 10 l34 50 h-68z M40 40 l40 56 h-80z" fill="#2f7058"/><rect x="34" y="96" width="12" height="14" fill="#7a4a2a"/>
      ${[[30, 50, "#f3a3ad"], [50, 64, "#e9b95f"], [24, 82, "#fbf3e6"], [56, 86, "#c8243f"], [40, 72, "#f3a3ad"]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join("")}</g>
      ${pinguino({ x: 40, y: 32, s: 1.1, ojos: "felices", corazon: true })}
      ${texto("Feliz Nochebuena", 160, 190, "#fbf3e6", 17)}`,

    regalo: () => `${fondo("#c8243f", "#7a1430", "gx")}
      ${estrellas([[30, 30, 1.6], [290, 24, 1.4], [270, 160, 1.2], [36, 150, 1.4], [160, 12, 1]], "#fff1e0")}
      ${pinguino({ x: 70, y: 26, s: 1.15, ojos: "felices", alas: "arriba", corazon: true })}
      <g transform="translate(206 104)"><rect x="0" y="16" width="64" height="48" rx="6" fill="#fbf3e6"/><rect x="-4" y="6" width="72" height="16" rx="5" fill="#fff"/><rect x="27" y="6" width="10" height="58" fill="#e9b95f"/><path d="M32 6 q-22 -22 -26 -4 q4 8 26 4z M32 6 q22 -22 26 -4 q-4 8 -26 4z" fill="#e9b95f"/></g>
      ${texto("¡Feliz Navidad!", 160, 190, "#fff6d8", 18)}`
  };

  function escena(nombre, opts = {}) {
    const f = ESCENAS[nombre];
    if (!f) return "";
    SIN_TEXTO = !!opts.sinTexto;
    const out = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustración: ${nombre}">${f()}</svg>`;
    SIN_TEXTO = false;
    return out;
  }
  global.escena = escena;
  global.ESCENAS_LISTA = Object.keys(ESCENAS);
})(window);
