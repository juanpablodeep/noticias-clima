// Escenas de historieta para "Diferencias", dibujadas por código (SVG).
// Cada semilla da otro paisaje, otro personaje, otro perseguidor y otras diferencias.

(function () {
  const ANCHO = 400;
  const ALTO = 300;
  const TINTA = "#33243a";

  /* ---------- trazos básicos ---------- */

  const trazo = (w) => `stroke="${TINTA}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  const forma = (d, color, w = 1.6) => `<path d="${d}" fill="${color}" ${trazo(w)}/>`;
  const linea = (d, w = 1.4, color = TINTA) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circulo = (x, y, r, color, w = 1.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${trazo(w)}/>`;
  const ovalo = (x, y, rx, ry, color, w = 1.6, giro = 0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${trazo(w)} transform="rotate(${giro} ${x} ${y})"/>`;
  // Brazos y piernas: un trazo grueso con borde.
  const tubo = (d, grosor, color) => linea(d, grosor + 3.2) + linea(d, grosor, color);
  // Copas y arbustos: varios círculos que comparten un solo contorno.
  const mata = (circulos, color) =>
    circulos.map(([x, y, r]) => circulo(x, y, r, color, 3.2)).join("") +
    circulos.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`).join("");

  /* ---------- paletas y elencos ---------- */

  const PALETAS = [
    { cielo: ["#ff7fc0", "#ffd9a8"], nube: "#ffc9b8", lejos: "#a58ee0", medio: "#86bdf0", cerca: "#8fded0", pasto: "#a4f0b4", camino: "#ffe29a", copa: "#6fc29a", tronco: "#d78ac6" },
    { cielo: ["#6cc8ff", "#e4f8ff"], nube: "#ffffff", lejos: "#8f9fe0", medio: "#7fc4a8", cerca: "#a9dd7e", pasto: "#bde86f", camino: "#eec88a", copa: "#4fae5c", tronco: "#b07d55" },
    { cielo: ["#8e7ae6", "#ffc4dd"], nube: "#e9d4ff", lejos: "#6f78c8", medio: "#6aa6d8", cerca: "#72cdb8", pasto: "#93e0a0", camino: "#ffd3a1", copa: "#45a58d", tronco: "#a8709e" },
    { cielo: ["#ffa25c", "#ffe9a6"], nube: "#fff0cf", lejos: "#c985b8", medio: "#e3a06c", cerca: "#d9c65f", pasto: "#cfe274", camino: "#f6d39b", copa: "#8cab3f", tronco: "#a8683f" },
  ];
  const PELOS = ["#ffe45c", "#c9622c", "#6b3f2a", "#3a2c38", "#e8e4ee", "#f0883a"];
  const ROPAS = ["#ff8a3d", "#4aa8e8", "#e4578b", "#5bbf6a", "#9a72dc", "#ef5350"];
  const PANTALONES = ["#f6efd0", "#5f7fd0", "#b9866a", "#8e8fa8", "#e9a6c4"];
  const PIELES = ["#ffd9bd", "#f2bd95", "#d99a72"];
  const PEINADOS = ["rodetes", "gorra", "colitas", "rulos"];
  const PERSEGUIDORES = ["colibri", "abeja", "mariposa", "ganso"];
  const FONDOS = ["palmera", "casita", "molino", "sol"];
  const ACENTOS = ["#ee5a5a", "#ff7fb0", "#7e6ae0", "#ffb327", "#38b6c9"];

  /* ---------- parámetros de una escena (iguales en las dos imágenes) ---------- */

  function sortear(rng) {
    const uno = (a) => a[Math.floor(rng() * a.length)];
    const entre = (a, b) => Math.round(a + rng() * (b - a));
    return {
      paleta: uno(PALETAS),
      pelo: uno(PELOS),
      ropa: uno(ROPAS),
      pantalon: uno(PANTALONES),
      piel: uno(PIELES),
      peinado: uno(PEINADOS),
      bicho: uno(PERSEGUIDORES),
      fondo: uno(FONDOS),
      acento: uno(ACENTOS),
      flor: uno(ACENTOS),
      espejo: rng() < 0.5,
      nubes: [[entre(48, 66), entre(30, 44)], [entre(142, 160), entre(18, 30)], [entre(342, 358), entre(24, 40)], [entre(372, 384), entre(72, 88)]],
      cerros: [entre(95, 125), entre(110, 135), entre(90, 120)],
      fondoX: entre(150, 175),
      arbolIzq: [entre(38, 50), entre(142, 156)],
      arbolDer: [entre(354, 368), entre(142, 156)],
      arbolito: [entre(100, 116), entre(176, 186)],
      bichoY: entre(-10, 14),
    };
  }

  /* ---------- paisaje ---------- */

  function nube(x, y, color) {
    return forma(`M${x - 28} ${y + 8}q-10 -2 -3 -10q4 -9 15 -5q4 -15 20 -10q10 -4 13 8q15 -2 13 10q8 8 -6 9q-12 6 -22 0q-14 6 -22 0q-9 2 -8 -2z`, color);
  }

  const pajarito = (x, y) => linea(`M${x - 8} ${y - 1}q5 -5 8 1q3 -7 9 -3`, 1.5);

  function arbol(x, y, r, P) {
    return (
      forma(`M${x - 5} ${y + 56}q4 -22 1 -42l8 0q-3 20 3 42z`, P.tronco) +
      mata([[x - r * 0.62, y + 4, r * 0.6], [x + r * 0.62, y + 4, r * 0.6], [x - r * 0.3, y - r * 0.5, r * 0.62], [x + r * 0.36, y - r * 0.45, r * 0.58], [x, y + 6, r * 0.72]], P.copa) +
      linea(`M${x} ${y + 30}l0 -22M${x} ${y + 20}l-11 -12M${x} ${y + 16}l10 -12`, 3.4, P.tronco)
    );
  }

  function flor(x, y, color) {
    let h = linea(`M${x} ${y}q2 14 0 28`, 2.6, "#3f8f5f") + ovalo(x + 6, y + 19, 7, 3, "#5bbf8a", 1.2, -30);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      h += circulo(+(x + 6 * Math.cos(a)).toFixed(1), +(y + 6 * Math.sin(a)).toFixed(1), 4.4, color, 1.2);
    }
    return h + circulo(x, y, 3.6, "#ffd84a", 1.2);
  }

  const matita = (x, y) => forma(`M${x - 11} ${y}l2 -9l4 7l1 -14l5 13l5 -11l0 11l6 -7l-2 10z`, "#4fb985", 1.2);

  function objetoDeFondo(P, p, ver) {
    const x = p.fondoX;
    if (p.fondo === "palmera") {
      let h = forma(`M${x - 3} 178q6 -22 2 -42l7 0q4 22 -2 42z`, "#c99aa8");
      const hojas = [`q-12 -14 -30 -4q14 -2 28 12z`, `q-6 -20 -24 -20q14 8 20 24z`, `q12 -16 30 -8q-16 0 -27 14z`, `q4 -20 22 -22q-12 10 -17 25z`, `q18 -2 24 14q-12 -8 -25 -7z`];
      hojas.forEach((d, i) => {
        if (i < 4 || ver("hoja", x + 14, 144, 13)) h += forma(`M${x + 3} 136${d}`, "#6d8fd8", 1.3);
      });
      return h;
    }
    if (p.fondo === "casita") {
      let h = forma(`M${x - 20} 150h40v28h-40z`, "#ffe9c4") + forma(`M${x - 26} 152l26 -22l26 22z`, "#e8695f") + forma(`M${x - 13} 178v-16h10v16z`, "#9a6a52", 1.3);
      if (ver("ventana", x + 10, 163, 11)) h += forma(`M${x + 4} 157h12v11h-12z`, "#9fdcff", 1.3) + linea(`M${x + 10} 157v11M${x + 4} 162h12`, 1);
      if (ver("chimenea", x + 15, 133, 11)) h = forma(`M${x + 11} 142v-16h8v22z`, "#c98a6a", 1.3) + h;
      return h;
    }
    if (p.fondo === "molino") {
      let h = forma(`M${x - 13} 180l7 -48h12l7 48z`, "#fff0da") + forma(`M${x - 4} 180v-12q4 -6 8 0v12z`, "#9a6a52", 1.3);
      const aspas = [-45, 45, 135, 225];
      aspas.forEach((g, i) => {
        if (i < 3 || ver("aspa", x - 14, 120, 16)) h += `<g transform="rotate(${g} ${x} 134)">${forma(`M${x + 3} 132h24v8h-24z`, "#ff9d8a", 1.2)}</g>`;
      });
      return h + circulo(x, 134, 3.5, TINTA);
    }
    let h = circulo(x, 62, 17, "#ffd84a");
    if (ver("rayos", x, 62, 32)) for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      h += linea(`M${(x + 22 * Math.cos(a)).toFixed(1)} ${(62 + 22 * Math.sin(a)).toFixed(1)}L${(x + 30 * Math.cos(a)).toFixed(1)} ${(62 + 30 * Math.sin(a)).toFixed(1)}`, 2.2, "#ffb327");
    }
    return h;
  }

  function paisaje(p, ver, id) {
    const P = p.paleta;
    const [c1, c2, c3] = p.cerros;
    let h =
      `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.cielo[0]}"/><stop offset=".62" stop-color="${P.cielo[1]}"/></linearGradient></defs>` +
      `<rect width="${ANCHO}" height="${ALTO}" fill="url(#${id})"/>`;

    p.nubes.forEach(([x, y], i) => {
      if (ver("nube" + i, x, y, 30)) h += nube(x, y, P.nube);
    });
    if (ver("pajaro1", 28, 84, 13)) h += pajarito(28, 84);
    if (ver("pajaro2", 207, 30, 13)) h += pajarito(207, 30);
    if (ver("pajaro3", 386, 50, 13)) h += pajarito(386, 50);
    if (ver("bandada", 112, 26, 16)) h += pajarito(106, 22) + pajarito(118, 32);

    h += forma(`M-5 ${c1 + 20}Q50 ${c1 - 22} 110 ${c1 + 18}T215 ${c2 + 20}Q290 ${c3 - 25} 405 ${c1}V210H-5z`, P.lejos);
    h += forma(`M-5 ${c2 + 28}Q60 ${c2} 130 ${c2 + 42}Q210 ${c1 + 70} 285 ${c3 + 30}Q340 ${c3 - 5} 405 ${c3 + 24}V215H-5z`, P.medio);
    h += forma(`M-5 172Q60 148 140 170Q220 190 300 164Q355 150 405 168V225H-5z`, P.cerca);

    h += objetoDeFondo(P, p, ver);

    [[16, 186], [196, 188], [282, 188], [384, 186]].forEach(([x, y], i) => {
      if (ver("arbusto" + i, x, y - 4, 24)) h += mata([[x - 12, y + 2, 9], [x, y - 4, 12], [x + 13, y + 2, 10]], P.copa);
    });

    h += forma(`M-5 194Q90 184 200 196T405 190V305H-5z`, P.pasto);
    h += forma(`M-5 232Q80 214 190 232T405 248V292Q300 296 200 272T-5 268z`, P.camino);

    const [ax, ay] = p.arbolIzq;
    const [bx, by] = p.arbolDer;
    const [mx, my] = p.arbolito;
    h += arbol(ax, ay, 34, P) + arbol(bx, by, 34, P) + arbol(mx, my, 23, P);
    if (ver("manzana1", ax - 16, ay - 8, 11)) h += circulo(ax - 16, ay - 8, 5, p.acento, 1.3);
    if (ver("manzana2", bx + 14, by - 12, 11)) h += circulo(bx + 14, by - 12, 5, p.acento, 1.3);
    if (ver("manzana3", mx + 8, my - 6, 10)) h += circulo(mx + 8, my - 6, 4.2, p.acento, 1.3);

    if (ver("hongo", 82, 212, 13)) h += forma("M78 220q1 -8 0 -9h8q-1 3 0 9z", "#fff0da", 1.3) + forma("M71 212q11 -18 22 0z", "#ee5a5a", 1.3) + circulo(82, 207, 2, "#fff", 0.8);
    [[34, 208], [132, 206], [152, 280], [352, 214], [292, 290]].forEach(([x, y], i) => {
      if (ver("matita" + i, x, y - 6, 13)) h += matita(x, y);
    });
    if (ver("piedras", 128, 245, 14)) h += ovalo(122, 244, 5, 3, "#d9ad72", 1) + ovalo(134, 248, 4, 2.5, "#d9ad72", 1) + ovalo(130, 240, 3, 2, "#d9ad72", 1);
    if (ver("piedras2", 344, 270, 14)) h += ovalo(338, 268, 5, 3, "#d9ad72", 1) + ovalo(350, 272, 4, 2.5, "#d9ad72", 1);

    h += flor(26, 262, p.flor) + flor(354, 270, p.flor);
    if (ver("flor1", 56, 279, 20)) h += flor(54, 268, p.flor);
    if (ver("flor2", 385, 269, 20)) h += flor(383, 258, p.flor);
    return h;
  }

  /* ---------- personaje que sale corriendo ---------- */

  function zapatilla(x, y, giro, color) {
    return `<g transform="rotate(${giro} ${x} ${y})">` +
      forma(`M${x - 14} ${y + 4}q-2 -14 8 -13l8 3q4 5 12 5q7 2 5 9z`, "#ffffff") +
      forma(`M${x - 14} ${y + 4}h33q0 6 -6 6h-22q-6 0 -5 -6z`, color) +
      linea(`M${x - 4} ${y - 5}l-4 5M${x + 1} ${y - 3}l-4 5`, 1.2) + "</g>";
  }

  function personaje(p, ver) {
    const { piel, pelo, ropa, pantalon } = p;
    let h = ovalo(268, 262, 62, 7, "rgba(60,40,70,.18)", 0);

    // piernas y zapatillas
    h += tubo("M258 188Q250 222 228 214T203 218", 17, pantalon);
    h += zapatilla(199, 222, 62, p.acento);
    h += tubo("M272 188Q304 200 296 222T310 244", 18, pantalon);
    h += zapatilla(318, 248, -28, ver("zapatilla", 320, 250, 18) ? p.acento : "#4a4356");
    if (ver("bolsillo", 285, 197, 10)) h += forma("M279 193l13 4l-2 8q-7 2 -12 -3z", pantalon, 1.2);

    // cuerpo y brazos en alto
    h += forma("M248 140q18 -9 38 0q-3 24 -4 50q-15 7 -30 0q4 -26 -4 -50z", ropa);
    if (ver("cinturon", 267, 189, 17)) h += linea("M253 187q14 6 29 0", 5, "#6b4a3a");
    if (ver("botones", 267, 168, 10)) h += circulo(267, 162, 2.4, "#fff", 1) + circulo(267, 173, 2.4, "#fff", 1);
    h += tubo("M252 146Q230 160 228 152T237 122", 11, ropa) + tubo("M283 146Q310 162 311 148T303 120", 11, ropa);
    h += forma("M258 133q9 9 19 0l-1 10q-9 8 -17 0z", piel, 1.3);
    if (ver("collar", 267, 148, 10)) h += linea("M259 141q8 13 17 0", 1.8, "#f4b400") + circulo(267, 149, 2.8, "#38b6c9", 1);

    // pelo de atrás
    if (p.peinado === "rodetes") h += ovalo(247, 70, 27, 30, pelo, 1.8, -20);
    if (p.peinado === "colitas") h += ovalo(229, 103, 13, 22, pelo, 1.8, 28) + ovalo(310, 103, 13, 22, pelo, 1.8, -28);
    if (p.peinado === "rulos") h += mata([[242, 86, 17], [246, 66, 18], [268, 56, 19], [292, 64, 18], [298, 86, 16], [238, 108, 12], [300, 108, 12]], pelo);

    // cabeza
    h += ovalo(269, 106, 29, 31, piel);
    if (ver("aro", 245, 131, 9)) h += circulo(245, 131, 4.2, "#ffd23c", 1.3);
    h += ovalo(259, 99, 9, 10, "#fff") + ovalo(281, 99, 9, 10, "#fff");
    h += circulo(262, 100, 3.6, "#6a58b8", 1.1) + circulo(278, 100, 3.6, "#6a58b8", 1.1);
    const cejas = p.peinado === "gorra" || ver("cejas", 270, 85, 20);
    h += linea(cejas ? "M251 87q6 -7 13 -3M277 84q7 -4 13 3" : "M251 83q7 -1 13 4M277 87q6 -5 13 -4", 2);
    h += ovalo(270, 110, 4.5, 3.6, "#ee8f8f", 1.1);
    h += forma("M258 124q4 -11 13 -10q10 -1 13 9q-2 10 -13 10q-11 0 -13 -9z", "#8a2f4a");
    if (ver("lengua", 271, 128, 8)) h += forma("M263 130q7 -9 16 -1q-7 5 -16 1z", "#f2798f", 1);
    h += ovalo(249, 113, 5, 3.5, "#ffa0a0", 0) + ovalo(291, 113, 5, 3.5, "#ffa0a0", 0);

    // manos
    h += ovalo(240, 115, 7, 11, piel, 1.4, 15) + ovalo(300, 113, 7, 11, piel, 1.4, -15);
    h += linea("M238 110l4 8M302 108l-4 8", 1);
    if (ver("pulsera", 235, 130, 10)) h += linea("M229 128l13 5", 7) + linea("M229 128l13 5", 4, "#ffffff");

    // pelo de adelante o gorra
    if (p.peinado === "gorra") {
      h += forma("M240 92q-2 -36 31 -36q31 2 27 34q-27 -12 -58 2z", p.acento);
      h += forma("M284 84q22 -8 36 6q-18 3 -34 -1z", p.acento);
      h += forma("M240 91q-8 12 0 24q4 -14 8 -20z", pelo, 1.4);
    } else if (p.peinado === "rodetes") {
      h += forma("M240 95q-3 -26 24 -26q-6 14 -24 26z", pelo) + ovalo(289, 70, 27, 18, pelo, 1.8, 14);
      h += linea("M270 66q18 -10 34 6M274 76q14 -7 28 4M232 58q10 -14 28 -10", 1.2);
    } else {
      h += forma("M240 96q0 -28 30 -27q28 0 28 26q-10 -14 -20 -15q-14 12 -38 16z", pelo);
    }

    const [fx, fy] = p.peinado === "gorra" ? [262, 68] : [250, 74];
    if (ver("floradorno", fx, fy, 14)) {
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - 1.2;
        h += circulo(+(fx + 7 * Math.cos(a)).toFixed(1), +(fy + 7 * Math.sin(a)).toFixed(1), 5.4, p.flor, 1.2);
      }
      h += circulo(fx, fy, 4, "#ffe9a6", 1.1);
    }

    // rayitas de movimiento
    if (ver("temblor", 318, 130, 14)) h += linea("M316 120q6 10 0 20M323 124q5 7 0 14", 1.4);
    if (ver("estela", 181, 229, 23)) h += linea("M186 218l-18 3M190 232l-22 5M196 246l-18 7", 1.6, "#ffffff");
    if (ver("gota", 316, 84, 10)) h += forma("M316 76q9 12 0 15q-9 -3 0 -15z", "#9fdcff", 1.2);
    return h;
  }

  /* ---------- el que persigue ---------- */

  function perseguidor(p, ver) {
    const y = 78 + p.bichoY;
    let h = "";
    if (ver("rulo", 62, y + 28, 22)) h += linea(`M42 ${y + 32}q12 -14 24 -6q8 10 -3 11q-9 -3 1 -10q8 -5 18 2`, 2.4, "#ffffff");

    if (p.bicho === "colibri") {
      if (ver("cola", 120, y + 37, 22)) h += forma(`M138 ${y + 20}q-26 6 -34 32q12 -4 18 -10l1 11q16 -10 24 -27z`, "#2f8fa8");
      h += forma(`M154 ${y}q-8 -34 -40 -40q6 8 7 12q-9 -3 -16 -2q8 8 12 13q-8 0 -13 3q18 20 40 22z`, "#38a8c9");
      h += ovalo(150, y + 14, 25, 15, "#6fdc8c", 1.8, -34) + circulo(170, y - 2, 13, "#38b9a8");
      h += forma(`M181 ${y - 5}L218 ${y + 6}L182 ${y + 2}z`, "#8a5a3a", 1.3);
    } else if (p.bicho === "abeja") {
      h += ovalo(138, y - 14, 13, 20, "#dff4ff", 1.6, -28) + ovalo(162, y - 17, 11, 18, "#dff4ff", 1.6, 12);
      if (ver("aguijon", 119, y + 16, 12)) h += forma(`M125 ${y + 10}l-17 8l19 4z`, "#4a4356", 1.3);
      h += ovalo(150, y + 10, 28, 20, "#ffd23c") + linea(`M140 ${y - 7}q-8 17 0 34M156 ${y - 9}q-9 19 -1 39`, 6, "#4a3a44");
      h += circulo(182, y + 2, 15, "#ffd23c") + linea(`M180 ${y - 12}q-2 -12 -10 -14M188 ${y - 11}q4 -11 12 -11`, 1.8);
    } else if (p.bicho === "mariposa") {
      h += ovalo(130, y - 8, 22, 27, p.acento, 1.8, -35) + ovalo(135, y + 28, 15, 18, "#ffb327", 1.8, 30);
      if (ver("lunares", 130, y - 7, 16)) h += circulo(126, y - 14, 5.5, "#fff", 1.2) + circulo(135, y + 1, 3.5, "#fff", 1.2);
      h += ovalo(163, y + 10, 7, 23, "#4a3a54", 1.6, 52) + circulo(180, y - 4, 10, "#6a5478");
      h += linea(`M183 ${y - 13}q2 -12 14 -15M178 ${y - 13}q-6 -12 -16 -11`, 1.6);
    } else {
      h += forma(`M154 ${y + 14}q-14 -36 -46 -34q8 6 8 12q-8 -2 -14 0q12 18 38 28z`, "#e8e4ee");
      h += ovalo(144, y + 26, 33, 19, "#ffffff", 1.8, -10) + tubo(`M168 ${y + 20}Q182 ${y + 12} 178 ${y - 2}`, 11, "#ffffff");
      h += circulo(181, y - 4, 12, "#ffffff") + forma(`M191 ${y - 9}L214 ${y}L191 ${y + 3}z`, "#ffa030", 1.3);
      if (ver("patas", 135, y + 51, 18)) h += linea(`M135 ${y + 44}l-6 13h-9M149 ${y + 43}l-2 13h-9`, 2.6, "#ffa030");
    }

    const ojoX = p.bicho === "abeja" ? 187 : p.bicho === "colibri" ? 174 : p.bicho === "ganso" ? 184 : 183;
    const ojoY = y - (p.bicho === "abeja" ? 1 : 5);
    h += circulo(ojoX, ojoY, 4.2, "#fff", 1.1) + circulo(ojoX + 1.2, ojoY, 2, TINTA, 0.5);

    const cuelloX = p.bicho === "abeja" ? 171 : p.bicho === "mariposa" ? 172 : p.bicho === "ganso" ? 175 : 164;
    const cuelloY = y + (p.bicho === "ganso" ? 11 : 8);
    if (ver("pañuelo", cuelloX, cuelloY + 2, 11)) h += linea(`M${cuelloX - 6} ${cuelloY - 5}q4 11 15 9`, 5, p.ropa === "#ef5350" ? "#7e6ae0" : "#ef5350");
    if (ver("aleteo", 96, y - 18, 14)) h += linea(`M96 ${y - 26}q-7 9 0 18M88 ${y - 22}q-5 6 0 12`, 1.5);
    return h;
  }

  /* ---------- armado de las dos imágenes ---------- */

  function crearEscenaDiferencias(semilla, cantidad) {
    const rng = crearRng(semilla * 7919 + 13);
    const p = sortear(rng);

    const dibujar = (ver, id) => {
      const grupo = paisaje(p, ver, id) + personaje(p, ver) + perseguidor(p, ver);
      return p.espejo ? `<g transform="translate(${ANCHO} 0) scale(-1 1)">${grupo}</g>` : grupo;
    };

    // Primera pasada: junta todos los detalles que pueden cambiar en esta escena.
    const detalles = [];
    dibujar((clave, x, y, r) => {
      detalles.push({ clave, x, y, r });
      return true;
    }, "x");

    // Elige las diferencias, separadas entre sí para que cada toque tenga una sola respuesta.
    const elegidas = [];
    for (const d of barajar(rng, detalles)) {
      const radio = Math.max(17, d.r);
      if (elegidas.every((e) => Math.hypot(e.x - d.x, e.y - d.y) > Math.max(34, e.r + radio))) {
        elegidas.push({ ...d, r: radio });
        if (elegidas.length === cantidad) break;
      }
    }

    // En cada diferencia, una imagen tiene el detalle y la otra no (al azar cuál).
    const estado = {};
    detalles.forEach((d) => (estado[d.clave] = rng() < 0.65));
    const enB = { ...estado };
    elegidas.forEach((d) => (enB[d.clave] = !estado[d.clave]));

    const svg = (visibles, version) => dibujar((clave) => visibles[clave], `cielo-${version}`);
    return {
      ancho: ANCHO,
      alto: ALTO,
      a: svg(estado, "A"),
      b: svg(enB, "B"),
      difs: elegidas.map((d) => ({ x: p.espejo ? ANCHO - d.x : d.x, y: d.y, r: d.r })),
    };
  }

  window.crearEscenaDiferencias = crearEscenaDiferencias;
})();
