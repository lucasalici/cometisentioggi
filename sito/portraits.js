/* Ritratti di tre quarti: ogni autore ha una riga nella tabella.
   Colonne: nome | volto | capelli | tono | barba | baffi | occhiali | cappello | collo | extra
   volto: oval long round square      capelli: short side slick quiff swept fringe shaggy long wavy bangs (lunghi con frangia) bob bobbangs (caschetto) bun (raccolti) curly curlylong balding bald
   tono: dark mid light (quante ciocche)   barba: full short goatee stubble   baffi: thin thick
   occhiali: round square shades      cappello: fedora tophat cap beanie
   collo: open turtle tie bowtie scarf tee     extra: nose (naso lungo), brows (sopracciglia folte), f (donna) */
(() => {
  "use strict";

  const TABLE = `
Fabrizio De André|long|fringe|dark|||||open|nose
Lucio Dalla|round|bald|dark|full||round|beanie|tee|brows
Lucio Battisti|round|curly|dark|||||scarf|
Franco Battiato|long|swept|mid|||square||turtle|nose
Francesco Guccini|square|shaggy|dark|full||||open|brows
Francesco De Gregori|long|short|mid|short||shades|fedora|open|
Rino Gaetano|oval|curly|dark||||tophat|bowtie|brows
Luigi Tenco|oval|quiff|dark|||||turtle|brows
Giorgio Gaber|long|side|dark|||||tie|nose,brows
Enzo Jannacci|round|side|mid|||square||tie|
Paolo Conte|square|swept|light||thick|||open|brows,nose
Bruno Lauzi|round|balding|mid||thick|square||tie|
Pierangelo Bertoli|square|shaggy|dark|full||||open|
Gino Paoli|square|short|light||thick|square||turtle|
Umberto Bindi|round|side|dark|||||bowtie|
Sergio Endrigo|oval|side|dark|||||tie|
Piero Ciampi|long|shaggy|dark|stubble||||open|nose
Fred Buscaglione|square|slick|dark||thin||fedora|tie|brows
Gorni Kramer|round|balding|mid||thin|||bowtie|
Lelio Luttazzi|oval|slick|dark|||||bowtie|
Pino Daniele|round|short|light|short||||open|brows
Ivano Fossati|long|swept|light|stubble||||open|nose
Roberto Vecchioni|oval|swept|light|||square||scarf|
Franco Califano|square|shaggy|mid|stubble||shades||open|
Domenico Modugno|oval|curly|dark||thin|||tie|brows
Claudio Lolli|oval|shaggy|dark|full||round||turtle|
Gianfranco Manfredi|oval|curly|dark||thick|round||open|
Massimo Bubola|square|long|mid|short||||scarf|
Fausto Amodei|oval|balding|mid|||square||tie|
Ivan Della Mea|square|shaggy|mid||thick|square||turtle|
Alberto Fortis|oval|long|dark|||round||scarf|
Alan Sorrenti|oval|curlylong|dark|||||open|
Antonello Venditti|round|short|mid|||shades||open|
Riccardo Cocciante|round|curlylong|dark|||||tee|brows
Renato Zero|oval|shaggy|dark|||||scarf|
Angelo Branduardi|long|curlylong|mid|||||scarf|nose
Ivan Graziani|oval|shaggy|dark|||square||tee|
Stefano Rosso|oval|curly|dark||thick|||open|
Ernesto Bassignano|round|balding|light|short||round||open|
Eugenio Finardi|square|short|light|short||||tee|
Claudio Baglioni|oval|quiff|mid|||||open|brows
Edoardo Bennato|long|curly|dark|||shades||tee|
Sergio Caputo|oval|slick|dark|goatee||round|fedora|tie|
Fabio Concato|oval|short|mid|||square||open|
Gianmaria Testa|square|shaggy|light||thick|||open|
Vinicio Capossela|round|shaggy|dark|full|||fedora|scarf|
Samuele Bersani|oval|short|dark|stubble||||tee|
Carmen Consoli|oval|long|dark|||||tee|f
Niccolò Fabi|long|curlylong|mid|short||||tee|
Max Gazzè|long|curly|dark|goatee||||open|nose
Daniele Silvestri|oval|short|dark|full||||tee|
Luca Carboni|oval|shaggy|mid|stubble||||tee|
Umberto Tozzi|oval|shaggy|mid|||||open|
Mia Martini|round|curlylong|dark|||||turtle|f
Loredana Bertè|oval|wavy|mid|||shades||open|f
Raf|oval|quiff|dark|stubble||||tee|
Gabriella Ferri|round|bob|light|||||tee|f,brows
Mango|oval|long|dark|||||scarf|
Fiorella Mannoia|oval|curlylong|mid|||||open|f
Nino D'Angelo|round|bob|light|||||open|
883 (Max Pezzali)|round|short|dark|goatee||||tee|
Herbert Pagani|oval|curlylong|dark|short||||scarf|
Gianna Nannini|square|shaggy|mid|||||tee|f
Vasco Rossi|round|balding|light|stubble|||cap|tee|
Zucchero|round|long|mid|goatee|||fedora|scarf|
Jovanotti|long|quiff|mid|full||||tee|nose
Elisa|oval|wavy|light|||||scarf|f
Brunori Sas|round|shaggy|dark|full||square||open|
Lucio Corsi|long|long|dark|||||bowtie|
Giovanna Marini|oval|shaggy|light|||||scarf|f
Teresa De Sio|oval|curlylong|dark|||||open|f,brows
Grazia Di Michele|oval|wavy|mid|||||open|f
Mariella Nava|round|bob|mid|||||turtle|f
Nada|oval|shaggy|dark|||||tee|f
Alice|long|long|mid|||||turtle|f
Giuni Russo|square|quiff|dark|||||open|f,brows
Cristina Donà|oval|bangs|mid|||||tee|f
Paola Turci|long|wavy|mid|||||open|f
Ginevra Di Marco|round|curlylong|mid|||||scarf|f
Marina Rei|oval|curlylong|dark|||||tee|f
Meg|round|bobbangs|dark|||||turtle|f
Giorgia|oval|short|dark|||||tee|f
Dolcenera|oval|bangs|dark|||||open|f,brows
Levante|long|long|dark|||||open|f,brows
Maria Antonietta|oval|bangs|light|||||turtle|f
Margherita Vicario|round|curly|dark|||||open|f
Madame|round|slick|dark|||||turtle|f,brows
Emma Nolde|oval|shaggy|mid|||||tee|f
Erica Mou|round|fringe|dark|||||scarf|f
Francesca Michielin|oval|bob|mid|||||tee|f
Ditonellapiaga|oval|bobbangs|dark|||||bowtie|f
Joan Thiele|oval|wavy|dark|||||tee|f,brows
Angelina Mango|round|curlylong|dark|||||open|f,brows
Rosa Balistreri|square|bun|dark|||||scarf|f,brows
Mina|long|bun|mid|||||turtle|f
Ornella Vanoni|long|curly|mid|||||scarf|f
Milva|square|wavy|mid|||||turtle|f
Patty Pravo|long|long|light|||||open|f
Malika Ayane|oval|short|light|||||turtle|f
Donatella Rettore|oval|shaggy|light|||shades||bowtie|f
Antonella Ruggiero|round|bob|dark|||||scarf|f
Irene Grandi|oval|swept|dark|||||tee|f
Tosca|oval|bun|light|||||open|f
Rossana Casale|round|curly|mid|||||turtle|f
Maria Carta|long|long|dark|||||scarf|f,brows
Elena Ledda|round|curly|dark|||||scarf|f
Patrizia Laquidara|oval|curlylong|dark|||||turtle|f
Simona Molinari|oval|wavy|light|||||open|f
La Rappresentante di Lista|long|bangs|dark|||||bowtie|f
Caterina Caselli|round|bobbangs|light|||||turtle|f
Gigliola Cinquetti|oval|long|mid|||||turtle|f
Orietta Berti|round|swept|light|||||open|f
Iva Zanicchi|square|swept|mid|||||scarf|f
Marcella Bella|round|curlylong|dark|||||turtle|f
Loretta Goggi|oval|bobbangs|mid|||||open|f`;

  const TRAITS = {};
  TABLE.trim().split("\n").forEach((row) => {
    const [name, face, hair, tone, beard, stache, glasses, hat, top, extra = ""] = row.split("|");
    TRAITS[name] = { face, hair, tone, beard, stache, glasses, hat, top, extra: extra.split(",") };
  });

  function rng(str) {
    let h = 2166136261;
    for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    return () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // curva morbida (Catmull-Rom) che passa per i punti dati, campionata in n+1 punti
  function spline(p, n = 40, closed = false) {
    const m = p.length, segs = closed ? m : m - 1, out = [];
    const at = (i) => (closed ? p[(i + m) % m] : p[Math.max(0, Math.min(m - 1, i))]);
    for (let k = 0; k <= n; k++) {
      const u = (k / n) * segs, i = Math.min(segs - 1, Math.floor(u)), t = u - i;
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      out.push([0, 1].map((j) =>
        0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
          (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)));
    }
    return out;
  }

  // Ciocche: famiglie di linee guida, da [linea, linea, ...] si interpolano i capelli
  const FRONT = {
    short: [[[[402, 322], [440, 268], [520, 262], [600, 300], [634, 400], [642, 486]],
             [[386, 300], [420, 205], [520, 176], [630, 200], [690, 290], [688, 420]],
             [[398, 290], [450, 178], [560, 150], [680, 196], [722, 320], [700, 500]]]],
    side: [[[[590, 196], [500, 196], [420, 236], [388, 300], [376, 372]],
            [[596, 190], [540, 230], [480, 290], [430, 318], [392, 336]]],
           [[[590, 194], [610, 250], [626, 330], [640, 420], [646, 490]],
            [[580, 180], [660, 190], [716, 270], [724, 380], [700, 500]]]],
    slick: [[[[398, 316], [450, 262], [540, 262], [620, 320], [646, 430], [650, 480]],
             [[392, 300], [430, 214], [540, 180], [660, 220], [716, 330], [706, 500]]]],
    quiff: [[[[404, 316], [380, 240], [420, 170], [500, 170], [560, 214], [590, 280]],
             [[396, 300], [330, 190], [400, 96], [520, 100], [620, 160], [650, 260]]],
            [[[560, 230], [612, 300], [636, 380], [644, 486]],
             [[600, 150], [690, 220], [722, 340], [702, 500]]]],
    swept: [[[[400, 318], [450, 250], [540, 250], [620, 320], [650, 430], [650, 540]],
             [[384, 296], [410, 186], [530, 138], [670, 184], [736, 330], [742, 470]],
             [[400, 280], [450, 160], [570, 122], [716, 176], [780, 340], [772, 560]]]],
    fringe: [[[[566, 180], [470, 190], [396, 260], [364, 350], [372, 440]],
              [[572, 186], [520, 250], [476, 330], [448, 386], [440, 424]],
              [[580, 190], [566, 270], [560, 340], [546, 392], [520, 424]]],
             [[[584, 190], [620, 280], [640, 370], [656, 440], [672, 520]],
              [[570, 170], [690, 180], [744, 290], [742, 430], [700, 590]]]],
    shaggy: [[[[560, 200], [470, 206], [412, 250], [372, 300], [350, 360]],
              [[566, 206], [520, 262], [470, 318], [440, 350], [404, 372]]],
             [[[540, 190], [450, 130], [370, 170], [340, 230], [330, 290]],
              [[560, 200], [480, 190], [410, 220], [370, 280], [352, 340]]],
             [[[566, 200], [604, 280], [636, 370], [650, 440], [660, 520]],
              [[570, 176], [680, 200], [730, 320], [722, 450], [716, 590]],
              [[540, 170], [680, 130], [780, 250], [776, 410], [770, 540]]]],
    long: [[[[580, 176], [470, 190], [400, 270], [362, 400], [352, 560], [330, 720], [300, 830]],
            [[570, 160], [430, 140], [340, 250], [306, 420], [296, 580], [262, 730], [226, 820]]],
           [[[586, 176], [616, 290], [650, 420], [652, 580], [680, 740], [664, 880]],
            [[584, 160], [720, 190], [782, 360], [784, 560], [828, 740], [850, 880]]]],
    bob: [[[[570, 176], [470, 196], [404, 280], [372, 380], [384, 440]],
           [[576, 180], [540, 250], [500, 330], [470, 380], [446, 412]]],
          [[[584, 180], [614, 290], [640, 420], [640, 560], [596, 660]],
           [[570, 150], [720, 170], [792, 340], [788, 540], [690, 690]]]],
    curly: [[[[584, 230], [500, 200], [430, 250], [392, 330]],
             [[570, 170], [460, 110], [360, 180], [340, 310]]],
            [[[560, 230], [618, 300], [642, 400], [650, 500]],
             [[540, 130], [690, 110], [780, 270], [760, 520]]]],
    curlylong: [[[[580, 220], [480, 210], [410, 280], [366, 420], [350, 600], [330, 740]],
                 [[570, 140], [420, 90], [300, 220], [270, 420], [244, 600], [240, 760]]],
                [[[570, 220], [620, 320], [650, 460], [660, 640], [676, 800]],
                 [[550, 110], [730, 100], [842, 300], [852, 560], [866, 800]]]],
    balding: [[[[636, 330], [650, 400], [648, 480], [640, 540]],
               [[664, 260], [716, 330], [720, 440], [692, 560]]],
              [[[420, 262], [480, 222], [560, 220], [650, 280]],
               [[430, 246], [490, 206], [570, 204], [664, 268]]]],
    bald: [],
  };
  const DENSITY = { dark: 34, mid: 22, light: 13 };

  const WARP = { oval: [1, 1], long: [0.95, 1.09], round: [1.05, 0.97], square: [1.03, 1.01] };

  function poly(guides) {
    const a = guides[0], z = guides[guides.length - 1], mid = guides.slice(1, -1);
    return [...a, ...mid.map((g) => g[g.length - 1]), ...z.slice().reverse(), ...mid.map((g) => g[0]).reverse()];
  }
  const toPath = (pts) => {
    const p = new Path2D();
    pts.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
    p.closePath();
    return p;
  };
  const ring = (x, y, rx, ry = rx, n = 40, a0 = 0) =>
    Array.from({ length: n + 1 }, (_, i) => {
      const a = a0 + (i / n) * Math.PI * 2;
      return [x + Math.cos(a) * rx, y + Math.sin(a) * ry];
    });

  const probe = document.createElement("canvas").getContext("2d");

  /* Restituisce { fills:[{path,c}], lines:[{pts,w,s,d}] } in uno spazio 1000x1000.
     c: disc | skin | hair | cloth | bg | ink */
  function build(name, motif = "stelle", seed = name) {
    const t = { ...(TRAITS[name] || TRAITS["Fabrizio De André"]) };
    const wavy = t.hair === "wavy";
    if (wavy) t.hair = "long";
    const bangs = t.hair.endsWith("bangs"), bun = t.hair === "bun";
    if (bangs) t.hair = t.hair === "bangs" ? "long" : "bob";
    if (bun) t.hair = "slick";
    const R = rng(seed), rr = (a, b) => a + (b - a) * R();
    const has = (k) => t.extra.includes(k);
    const fem = has("f");
    const [sx, sy] = WARP[t.face];
    const W = ([x, y]) => [655 + (x - 655) * sx, y > 470 ? 470 + (y - 470) * sy : y];
    const fills = [], lines = [], masks = [];
    let z = 0, beat = 0;

    const fill = (pts, c, o = {}) => {
      const path = toPath(pts);
      fills.push({ path, c, a: o.a ?? 1, z, motif: o.motif });
      if (!o.soft) masks.push({ path, z });
    };
    const line = (pts, w = 5, o = {}) => lines.push({ pts, w, z, at: beat + (o.at || 0), taper: o.taper ?? 1 });
    const curve = (pts, w, o) => line(spline(pts.map(W), o?.n || 40, o?.closed), w, o);

    const lock = (guides, o = {}) => {
      const g = guides.map((q, k) => spline(q.map(W), 48).map(([x, y], j) =>
        o.wave ? [x + Math.sin((j / 48) * 13 + k * 0.5) * 24 * Math.min(1, j / 20), y] : [x, y]));
      fill(poly(g), "hair");
      const n = Math.round(DENSITY[t.tone] * (o.k || 1));
      const curl = o.curl || 0;
      for (let i = 0; i < n; i++) {
        const edge = i === 0 || i === n - 1;
        const u = Math.max(0, Math.min(1, i / (n - 1) + (edge ? 0 : rr(-0.4, 0.4) / n))) * (g.length - 1);
        const k = Math.min(g.length - 2, Math.floor(u)), f = u - k;
        const from = edge ? 0 : Math.floor(rr(0, 9)), to = edge ? 48 : Math.ceil(rr(36, 48));
        const ph = rr(0, 6.28), amp = rr(2, 7), fr = rr(4, 7);
        const pts = [];
        for (let j = from; j <= to; j++) {
          const v = j / 48;
          let x = g[k][j][0] * (1 - f) + g[k + 1][j][0] * f;
          let y = g[k][j][1] * (1 - f) + g[k + 1][j][1] * f;
          if (!edge) { x += Math.sin(v * fr + ph) * amp * v; y += Math.cos(v * fr + ph) * amp * v * 0.6; }
          pts.push([x, y]);
        }
        if (!curl) line(pts, edge ? 5.5 : rr(1.6, 4), { at: i * 0.12 });
      }
      if (curl) curls(g, curl);
    };

    // riccioli: spirali sparse lungo la massa dei capelli
    const curls = (g, size) => {
      const n = Math.round(24 + DENSITY[t.tone] * 0.9);
      const a = g[0], b = g[g.length - 1];
      for (let i = 0; i < n; i++) {
        const v = (i + 0.5) / n, j = Math.min(48, Math.round(v * 48));
        const f = [0.12, 0.62, 0.95, 0.36][i % 4] + rr(-0.06, 0.06);
        const x = a[j][0] + (b[j][0] - a[j][0]) * f, y = a[j][1] + (b[j][1] - a[j][1]) * f;
        const r = size * rr(0.7, 1.25), dir = R() < 0.5 ? 1 : -1, a0 = rr(0, 6.28), turns = rr(1.3, 2);
        const blob = ring(x, y, r * 0.98);
        z += 0.001;
        fill(blob, "hair");
        const pts = [];
        for (let q = 0; q <= 44; q++) {
          const w = q / 44, rad = r * (1 - 0.78 * w), an = a0 + dir * w * turns * 6.28;
          pts.push([x + Math.cos(an) * rad, y + Math.sin(an) * rad]);
        }
        line(pts, rr(3, 5), { at: i * 0.1 });
      }
    };

    // ---------- 1. volto ----------
    z = 4; beat = 0;
    const jaw = t.face === "square" ? [[404, 672], [444, 730], [500, 740], [590, 700], [642, 616]]
      : t.face === "round" ? [[396, 668], [444, 726], [506, 736], [588, 692], [640, 606]]
      : fem ? [[408, 668], [446, 720], [486, 730], [560, 688], [630, 600]]
      : [[402, 666], [440, 722], [490, 734], [572, 694], [634, 606]];
    const contour = [[430, 262], [390, 312], [372, 372], [370, 424], [381, 460], [370, 512], [380, 580], ...jaw, [654, 520]];
    const facePts = spline(contour.map(W), 90);
    fill([...facePts, ...[[676, 420], [670, 300], [600, 220], [500, 212]].map(W)], "skin");
    line(facePts, 7);
    if (["bald", "balding"].includes(t.hair)) {
      const skull = [[430, 262], [480, 222], [560, 208], [640, 240], [686, 320], [700, 430]];
      fill(spline(skull.map(W), 40).concat([W([640, 480])]), "skin");
      curve(skull, 6, { at: 1 });
    }

    // ---------- 2. occhi chiusi, naso, bocca ----------
    z = 5; beat = 1.2;
    const bw = has("brows") ? (fem ? 9 : 13) : fem ? 5 : 8;
    curve([[466, 424], [500, 398], [548, 396], [590, 418]], bw, { at: 0.2 });
    curve([[376, 414], [390, 400], [410, 400], [428, 414]], bw * 0.8);
    curve([[474, 466], [500, 490], [540, 494], [574, 470]], 8, { at: 0.5 });
    curve([[484, 446], [512, 434], [546, 438], [570, 454]], 2.5, { at: 0.6 });
    curve([[381, 466], [392, 486], [412, 490], [430, 474]], 7, { at: 0.5 });
    const lash = fem ? 20 : 10;
    for (let i = 0; i < (fem ? 6 : 4); i++) {
      const x = 512 + i * (fem ? 11 : 15), y = 491 - Math.pow((x - 526) / 12, 2) * 1.1;
      curve([[x, y], [x + 3 + i, y + lash * 0.6], [x + 7 + i * 1.6, y + lash]], 3, { n: 8, at: 0.8 });
    }
    const nx = has("nose") ? -14 : 0, ny = has("nose") ? 12 : 0;
    curve([[446, 432], [436, 474], [418 + nx * 0.6, 520], [402 + nx, 556 + ny], [412 + nx, 576 + ny], [434, 574 + ny * 0.7]], 6, { at: 0.9 });
    curve([[446, 574], [464, 562], [462, 542], [450, 536]], 3.5, { at: 1.1 });
    const lipC = fem ? 1 : 0.55;
    const lips = [[398, 634], [418, 634 - 14 * lipC], [430, 636 - 10 * lipC], [448, 634 - 15 * lipC], [500, 636],
      [462, 640 + 20 * lipC], [430, 642 + 22 * lipC], [408, 638 + 12 * lipC]];
    if (fem || !t.beard) fill(spline(lips.map(W), 50, true), fem ? "hair" : "disc", { soft: 1, a: fem ? 1 : 0.7 });
    curve([[396, 634], [416, 632], [432, 638], [460, 632], [506, 630]], 6, { at: 1.3 });
    curve([[418, 656 + 6 * lipC], [438, 662 + 8 * lipC], [462, 654 + 6 * lipC]], 3.5, { at: 1.4 });
    fill(ring(...W([548, 570]), 40, 34), "disc", { soft: 1, a: 0.55 });

    // orecchio
    if (!["long", "bob", "curlylong"].includes(t.hair)) {
      const ear = [[650, 470], [672, 440], [702, 446], [706, 490], [686, 540], [662, 556], [650, 530]];
      fill(spline(ear.map(W), 40), "skin");
      curve(ear, 5.5, { at: 1.5 });
      curve([[666, 474], [686, 466], [688, 496], [670, 520]], 3, { at: 1.6 });
    }

    // ---------- 3. barba e baffi ----------
    z = 6; beat = 2.4;
    if (t.beard === "full" || t.beard === "short") {
      const d = t.beard === "full" ? 1 : 0.15;
      lock([
        [[392, 612], [392, 660], [408, 712 + 24 * d], [436, 744 + 56 * d]],
        [[414, 668], [424, 700], [440, 734 + 24 * d], [470, 748 + 74 * d]],
        [[476, 670], [492, 700], [506, 734 + 20 * d], [520, 742 + 66 * d]],
        [[540, 614], [562, 660], [578, 704 + 16 * d], [580, 716 + 50 * d]],
        [[620, 540], [628, 590], [640, 630 + 10 * d], [634, 650 + 40 * d]],
        [[648, 480], [656, 530], [664, 580], [660, 610 + 20 * d]],
      ], { k: t.beard === "full" ? 1.7 : 1.2 });
    }
    if (t.beard === "goatee") {
      lock([[[410, 668], [418, 700], [434, 736], [448, 770]], [[440, 672], [446, 710], [454, 746], [458, 776]],
        [[482, 664], [488, 700], [482, 736], [466, 772]]], { k: 0.6 });
    }
    if (t.beard === "stubble") {
      for (let i = 0; i < 70; i++) {
        const u = R(), v = R();
        const x = 404 + u * 220, y = 672 - u * 76 + v * (52 - u * 10);
        if (y < 664 && x < 512) continue;
        curve([[x, y], [x + 2, y + 6], [x + 3, y + 11]], 3, { n: 4, at: i * 0.02 });
      }
    }
    if (t.stache === "thick" || t.beard === "full" || t.beard === "goatee" || t.beard === "short") {
      const h = t.stache === "thick" ? 1 : 0.8;
      lock([[[430, 590], [412, 598], [396, 614], [386, 640]], [[430, 612], [416, 620], [406, 628], [396, 642]]], { k: 0.3 });
      lock([[[432, 590], [470, 592 - 4 * h], [506, 610], [530, 646]], [[432, 614], [464, 616], [492, 624], [516, 644]]], { k: 0.4 });
    }
    if (t.stache === "thin") {
      curve([[428, 604], [410, 608], [394, 622]], 8);
      curve([[434, 604], [470, 604], [512, 622]], 9);
    }

    // ---------- 4. occhiali ----------
    z = 7; beat = 3;
    if (t.glasses) {
      const sq = t.glasses !== "round";
      const lens = (x, rx) => sq
        ? spline([[x - rx, 436], [x, 428], [x + rx, 434], [x + rx - 3, 490], [x, 518], [x - rx + 5, 496]].map(W), 50, true)
        : ring(...W([x, 470]), rx * sx, 50);
      for (const [x, rx] of [[526, 60], [402, 35]]) {
        if (t.glasses === "shades") fill(lens(x, rx), "shade");
        else fills.push({ path: toPath(lens(x, rx)), c: "disc", a: 0.35, z });
        line(lens(x, rx), 7, { taper: 0 });
      }
      curve([[437, 456], [450, 446], [466, 456]], 6);
      curve([[586, 456], [624, 460], [662, 474]], 6);
    }

    // ---------- 5. capelli ----------
    z = 8; beat = 2.2;
    const hatOn = !!t.hat;
    const curl = t.hair === "curly" ? 34 : t.hair === "curlylong" ? 38 : 0;
    if (!["bald", "balding"].includes(t.hair)) {
      z = 7.9;
      lock([[[396, 326], [460, 290], [560, 298], [622, 372], [650, 470]],
        [[392, 300], [430, 205], [560, 164], [690, 215], [708, 440]]], { k: 0.5 });
    }
    FRONT[t.hair].forEach((g, i) => { z = 8 + i * 0.1; lock(g, { curl, wave: wavy, k: t.hair === "balding" ? 0.4 : 1 }); });

    if (bangs) { // frangia piena, fino alle sopracciglia
      z = 8.5; beat = 2.6;
      lock([[[560, 196], [470, 206], [404, 270], [372, 340], [374, 404]],
        [[580, 206], [510, 260], [452, 330], [430, 380], [428, 416]],
        [[590, 214], [566, 280], [530, 340], [508, 380], [500, 412]],
        [[596, 214], [620, 280], [622, 340], [604, 390], [588, 416]]], { k: 0.9 });
    }
    if (bun) { // capelli raccolti
      z = 7.5; beat = 2.6;
      const [bx, by] = W([716, 214]);
      fill(ring(bx, by, 84, 78), "hair"); line(ring(bx, by, 84, 78), 5.5, { taper: 0 });
      for (let q = 0; q < Math.round(DENSITY[t.tone] / 4); q++) {
        const k = 1 - q / (DENSITY[t.tone] / 4 + 1), a0 = q * 0.9;
        line(ring(bx + q, by, 80 * k, 74 * k, 40, a0).slice(0, 30), 3, { at: q * 0.1 });
      }
    }
    const jewel = [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 4;
    if (fem && jewel === 1) { // pendente
      z = 8.7; beat = 3.3;
      const [ex, ey] = W([648, 560]);
      line(spline([[ex, ey], [ex, ey + 34]], 8), 4);
      const d = spline([[ex, ey + 30], [ex + 17, ey + 66], [ex, ey + 84], [ex - 17, ey + 66]], 30, true);
      fill(d, "disc"); line(d, 5, { taper: 0 });
    } else if (fem && jewel === 2) { // perla
      z = 8.7; beat = 3.3;
      const [ex, ey] = W([650, 562]);
      fill(ring(ex, ey, 17), "disc"); line(ring(ex, ey, 17), 5, { taper: 0 });
    } else if (fem && jewel !== 3) { // cerchio
      z = 8.7; beat = 3.3;
      const [ex, ey] = W([646, 592]);
      line(ring(ex, ey, 26, 30), 6, { taper: 0 });
      fill(ring(ex, ey + 38, 11), "disc"); line(ring(ex, ey + 38, 11), 4, { taper: 0 });
    }

    // ---------- 6. cappello ----------
    z = 9; beat = 3.4;
    if (hatOn) {
      const shape = (pts, c, w = 7) => { const s = spline(pts.map(W), 90, true); fill(s, c); line(s, w, { taper: 0 }); };
      if (t.hat === "fedora") {
        shape([[396, 320], [398, 210], [436, 128], [520, 138], [566, 110], [650, 146], [688, 240], [700, 322], [540, 330]], "cloth");
        z = 9.1; const band = [[394, 312], [396, 272], [540, 254], [694, 276], [702, 318], [548, 304]];
        fill(band.map(W), "hair"); curve([[396, 270], [540, 252], [694, 274]], 5);
        z = 9.2; shape([[270, 356], [380, 312], [540, 292], [700, 306], [824, 362], [710, 366], [540, 346], [390, 362]], "cloth");
      } else if (t.hat === "tophat") {
        const c = [[414, 312], [404, 220], [390, 152], [530, 132], [676, 152], [670, 220], [672, 312]];
        const s = spline(c.map(W), 80); fill(s, "cloth"); line(s, 7);
        curve([[390, 152], [530, 170], [676, 152]], 5);
        z = 9.1; fill([[412, 310], [408, 256], [540, 244], [672, 256], [672, 312]].map(W), "hair");
        curve([[408, 256], [540, 242], [672, 256]], 5);
        z = 9.2; shape([[310, 344], [400, 308], [540, 294], [690, 306], [776, 346], [690, 350], [540, 338], [400, 352]], "cloth");
      } else {
        const cap = t.hat === "cap";
        shape([[384, 344], [392, 230], [470, 158], [580, 148], [680, 210], [712, 350], [560, 330]], "cloth");
        for (let i = 1; i < 7; i++) {
          const x = 384 + i * 47;
          curve([[x, 326], [x + (560 - x) * 0.3, 240], [560, 152]], 2.5, { at: i * 0.1 });
        }
        z = 9.1;
        if (cap) shape([[392, 344], [320, 338], [262, 374], [330, 386], [440, 372], [520, 344], [450, 322]], "hair");
        else shape([[374, 356], [382, 306], [540, 284], [716, 312], [722, 366], [550, 336]], "hair");
      }
    }

    // ---------- 7. collo e abito ----------
    z = 2; beat = 3.6;
    const nk = fem ? 16 : 0;
    fill([[470, 690], [482 + nk, 760], [462 + nk, 850], [560, 960], [700 - nk, 850], [668 - nk, 760], [656, 560]].map(W), "skin");
    curve([[500, 738], [490 + nk, 790], [470 + nk, 852]], 6);
    curve([[660, 570], [664 - nk, 720], [676 - nk, 800], [710 - nk, 852]], 6);
    curve([[640, 660], [600, 760], [540, 862]], 3);
    z = 3;
    const Y = W([0, 846])[1];
    const body = [[-120, Y + 330], [40, Y + 170], [220, Y + 86], [400, Y + 40], [474, Y - 6]];
    const body2 = [[706, Y - 6], [800, Y + 44], [940, Y + 90], [1080, Y + 190], [1180, Y + 330]];
    if (fem) for (const p of [...body, ...body2]) { p[0] = 590 + (p[0] - 590) * (Math.abs(p[0] - 590) > 130 ? 0.84 : 1); p[1] += p[1] > Y + 60 ? 22 : 0; } // spalle più strette
    const L = spline(body, 40), Q = spline(body2, 40);
    const neckline = t.top === "open" ? [[474, Y + 30], [546, Y + 84], [700, Y + 30]] : spline([[474, Y - 6], [520, Y + 50], [620, Y + 54], [706, Y - 6]], 20);
    fill([...L, ...neckline, ...Q], "cloth");
    line(L.slice().reverse(), 7); line(Q, 7, { at: 0.2 });
    z = 3.5;
    const flat = (pts, c, w = 6) => { fill(spline(pts, 60, true), c); line(spline(pts, 60, true), w, { taper: 0 }); };
    const sharp = (pts, c) => { fill(pts, c); line([...pts, pts[0]].flatMap((p, i, a) => i ? spline([a[i - 1], p], 8) : [p]), 6, { taper: 0 }); };
    if (t.top === "open" || t.top === "tie" || t.top === "bowtie") {
      sharp([[472, Y - 24], [430, Y + 40], [488, Y + 122], [548, Y + 64]], "disc");
      sharp([[708, Y - 24], [752, Y + 44], [664, Y + 126], [548, Y + 64]], "disc");
      if (t.top === "tie") sharp([[528, Y + 60], [570, Y + 60], [580, Y + 130], [620, Y + 330], [510, Y + 330], [534, Y + 130]], "hair");
      if (t.top === "bowtie") { flat([[552, Y + 72], [470, Y + 36], [466, Y + 116]], "hair"); flat([[552, Y + 72], [640, Y + 36], [640, Y + 118]], "hair"); }
    } else if (t.top === "turtle") {
      flat([[466, Y - 70], [580, Y - 34], [694, Y - 78], [722, Y + 14], [590, Y + 66], [452, Y + 14]], "cloth");
      for (let i = 0; i < 9; i++) line(spline([[484 + i * 25, Y - 50 + Math.sin(i / 2.6) * 16], [478 + i * 28, Y + 24 + Math.sin(i / 2.6) * 20]], 10), 2.5);
    } else if (t.top === "scarf") {
      sharp([[520, Y + 30], [620, Y + 40], [650, Y + 340], [500, Y + 340]], "hair");
      flat([[440, Y - 44], [580, Y - 2], [724, Y - 60], [760, Y + 24], [600, Y + 96], [420, Y + 40]], "disc");
      for (let i = 0; i < 5; i++) line(spline([[446, Y - 24 + i * 13], [590, Y + 24 + i * 13], [740, Y - 34 + i * 13]], 30), 2.5);
    } else {
      line(spline([[466, Y + 6], [520, Y + 68], [620, Y + 72], [716, Y + 4]], 30), 5);
    }

    // un gruppo (non una persona): al posto del volto, una chitarra
    if (!TRAITS[name]) {
      fills.length = lines.length = masks.length = 0;
      z = 5; beat = 0;
      const G = (pts, c, w = 7) => { const q = spline(pts, 90, true); fill(q, c); line(q, w, { taper: 0 }); };
      G([[520, 520], [610, 530], [650, 590], [628, 660], [690, 730], [700, 850], [610, 940], [520, 952], [430, 940], [340, 850], [350, 730], [412, 660], [390, 590], [430, 530]], "hair");
      z = 5.1; G(ring(520, 690, 62), "ink"); line(ring(520, 690, 80), 4, { taper: 0 });
      const box = (x, y, w, h, c) => { const q = [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]]; fill(q, c); line(q.flatMap((p, i) => (i ? spline([q[i - 1], p], 8) : [p])), 6, { taper: 0 }); };
      box(492, 210, 56, 420, "skin"); box(478, 110, 84, 104, "cloth"); box(440, 838, 160, 26, "cloth");
      z = 5.2;
      for (let i = 0; i < 9; i++) line(spline([[494, 250 + i * 40], [546, 250 + i * 40]], 6), 3, { taper: 0 });
      for (let i = 0; i < 6; i++) line(spline([[499 + i * 8.4, 150], [499 + i * 8.4, 846]], 60), 2.5, { taper: 0, at: 1 + i * 0.2 });
    }

    // ---------- 8. il paesaggio che nasce dalle parole ----------
    z = 0; beat = 1.6;
    const star = (x, y, r, w = 4) => {
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4, k = i % 2 ? r * 0.45 : r;
        line(spline([[x - Math.cos(a) * k, y - Math.sin(a) * k], [x + Math.cos(a) * k, y + Math.sin(a) * k]], 6), w, { at: R() * 2 });
      }
    };
    const flower = (x, y, r, c, core = "bg") => {
      const n = 5 + Math.floor(R() * 2), a0 = R() * 6;
      for (let i = 0; i < n; i++) {
        const a = a0 + (i / n) * 6.283, p = (d, s) => [x + Math.cos(a + s) * r * d, y + Math.sin(a + s) * r * d];
        const petal = spline([[x, y], p(0.7, -0.5), p(1.05, -0.16), p(1.05, 0.16), p(0.7, 0.5)], 24, true);
        fill(petal, c); line(petal, 3.5, { at: i * 0.1 });
        line(spline([p(0.25, 0), p(0.7, 0)], 6), 2, { at: 0.6 });
      }
      z += 0.01; fill(ring(x, y, r * 0.24), core); line(ring(x, y, r * 0.24), 3.5, { at: 0.7 });
    };
    const leaf = (x, y, a, l, c = "cloth") => {
      const p = (d, s) => [x + Math.cos(a) * l * d - Math.sin(a) * l * s, y + Math.sin(a) * l * d + Math.cos(a) * l * s];
      const s = spline([[x, y], p(0.45, -0.2), p(1, 0), p(0.45, 0.2)], 26, true);
      fill(s, c); line(s, 3.5); line(spline([[x, y], p(0.85, 0)], 6), 2);
    };
    const bird = (x, y, s, a = 0) => {
      const P = (q) => q.map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s]);
      const b = spline(P([[-1.5, -0.7], [-0.6, -0.5], [0, 0], [0.5, -0.65], [1.4, -1], [0.75, -0.1], [0.55, 0.2], [0.9, 0.75], [0.3, 0.42], [0, 0.95], [-0.05, 0.3], [-0.7, 0.05]]), 60, true);
      fill(b, "ink"); line(b, 3);
    };
    const branch = (pts, c1, c2) => {
      const s = spline(pts, 60); line(s, 5);
      for (let i = 10; i < 58; i += 8) {
        const [x, y] = s[i], [u, v] = s[i + 2], a = Math.atan2(v - y, u - x);
        leaf(x, y, a + (i % 16 < 8 ? 0.9 : -0.9), rr(56, 84), i % 3 ? c1 : c2);
      }
      return s[60];
    };

    if (motif === "luna" || motif === "stelle") {
      for (let i = 0; i < 26; i++) star(rr(-90, 1010), rr(110, 760), rr(7, 24), rr(2.5, 4.5));
      if (motif === "luna") {
        const m = [...ring(890, 230, 92, 92, 40, 0.5).slice(0, 27), ...ring(925, 205, 76, 76, 40, 0.75).slice(0, 25).reverse()];
        z = 0.2; fill(m, "cloth"); line([...m, m[0]], 5, { taper: 0 });
      } else {
        const c = [[-60, 420], [40, 300], [130, 360], [190, 230], [320, 170]];
        c.forEach((p, i) => { if (i) line(spline([c[i - 1], p], 14), 2.5, { at: i * 0.3 }); z = 0.2; fill(ring(...p, 11), "cloth"); line(ring(...p, 11), 3); z = 0; });
        line(ring(520, 480, 428, 428, 120), 2.5, { taper: 0 }); fill(ring(200, 800, 34), "cloth"); line(ring(200, 800, 34), 4);
        line(ring(200, 800, 66, 16), 3);
      }
    } else if (motif === "mare") {
      for (let r = 0; r < 5; r++) {
        z = 0.1 + r * 0.05;
        const y0 = 640 + r * 74, top = [];
        for (let i = 0; i <= 120; i++) {
          const x = -140 + i * 11;
          top.push([x, y0 - Math.pow(Math.abs(Math.sin(x / 118 + r * 1.3)), 0.7) * 48]);
        }
        fill([...top, [1200, 1200], [-160, 1200]], ["hair", "cloth", "bg", "hair", "cloth"][r]);
        line(top, 5, { taper: 0, at: r * 0.3 });
        line(top.map(([x, y]) => [x + 6, y + 18]), 2.5, { taper: 0, at: r * 0.3 + 0.2 });
      }
      z = 0; bird(40, 300, 46, -0.2); bird(170, 220, 28, 0.1); bird(930, 260, 34, -0.3);
    } else if (motif === "sole") {
      for (let i = 0; i < 44; i++) {
        const a = (i / 44) * 6.283, r0 = 428, r1 = Math.min(i % 2 ? 490 : 560, Math.sin(a) < -0.1 ? 428 / -Math.sin(a) : 999);
        if (r1 < r0 + 14) continue;
        line(spline([[520 + Math.cos(a) * r0, 480 + Math.sin(a) * r0], [520 + Math.cos(a + 0.02) * r1, 480 + Math.sin(a + 0.02) * r1]], 8), i % 2 ? 4 : 7, { at: i * 0.04 });
      }
      z = 0.2; branch([[-60, 1000], [40, 880], [110, 740], [90, 600]], "cloth", "hair"); branch([[1100, 980], [980, 860], [930, 740], [960, 620]], "hair", "cloth");
    } else if (motif === "vento") {
      for (let i = 0; i < 16; i++) {
        const y = 170 + i * 44, k = rr(20, 60);
        line(spline([[-150, y + k], [120, y - k], [420, y + k * 0.6], [760, y - k], [1150, y + k * 0.5]], 70), rr(2.5, 5), { at: i * 0.1 });
      }
      z = 0.2; bird(60, 290, 58, -0.25); bird(215, 190, 34, 0.1); bird(900, 220, 44, -0.4); bird(960, 420, 28, 0);
      leaf(80, 560, -0.5, 74, "hair"); leaf(930, 600, 0.4, 84); leaf(170, 700, 0.3, 58, "cloth");
    } else if (motif === "pioggia") {
      for (let i = 0; i < 90; i++) {
        const x = rr(-120, 1060), y = rr(100, 900), l = rr(26, 76);
        line(spline([[x, y], [x - l * 0.25, y + l]], 6), rr(2.5, 5), { at: rr(0, 2) });
      }
      z = 0.2;
      for (const [x, y, r] of [[60, 380, 40], [180, 640, 28], [930, 330, 34], [980, 640, 46], [150, 250, 22]]) {
        const d = spline([[x, y - r * 1.5], [x + r * 0.7, y - r * 0.1], [x + r * 0.55, y + r * 0.7], [x, y + r], [x - r * 0.55, y + r * 0.7], [x - r * 0.7, y - r * 0.1]], 40, true);
        fill(d, "cloth"); line(d, 4.5);
      }
    } else {
      z = 0.2;
      const a = branch([[-40, 1010], [60, 850], [70, 680], [130, 520], [110, 400]], "cloth", "hair");
      const b = branch([[1090, 1000], [990, 850], [970, 690], [900, 560], [950, 430]], "hair", "cloth");
      z = 0.4; flower(a[0], a[1], 82, "hair"); flower(40, 660, 62, "skin", "disc"); flower(210, 800, 72, "cloth");
      z = 0.6; flower(b[0], b[1] - 10, 76, "cloth"); flower(985, 700, 86, "skin", "disc"); flower(870, 300, 46, "hair");
      if (fem) { z = 8.8; beat = 3.4; flower(680, 330, 64, "cloth"); flower(740, 430, 44, "skin", "disc"); }
    }

    // ---------- tempi e tratti nascosti ----------
    fills.sort((p, q) => p.z - q.z);
    const dur = (l) => 0.35 + l.pts.length / 90;
    const end = Math.max(...lines.map((l) => l.at + dur(l)));
    const out = lines.map((l) => {
      const over = masks.filter((m) => m.z > l.z);
      const vis = l.pts.map(([x, y]) => !over.some((m) => probe.isPointInPath(m.path, x, y)));
      return { pts: l.pts, vis, w: l.w, taper: l.taper, s: l.at / end, d: dur(l) / end, i: 0 };
    }).filter((l) => l.vis.includes(true));
    return { fills, lines: out };
  }

  /* Icone delle quattro voglie: stessa mano dei ritratti, su una tela 200x200.
     Ogni passo è [punti, colore] per una campitura o [punti, spessore] per un tratto. */
  const PIC = {
    romantica(op, R) { // un cuore pettinato come una chioma, con un fiore
      const half = (s, k = 1) => spline([[0, -34], [18 * s, -62], [48 * s, -66], [68 * s, -38], [58 * s, 2], [30 * s, 40], [0, 72]].map(([x, y]) => [98 + x * k, 100 + (y < -34 ? -34 + (y + 34) * k : y)]), 40);
      const l = half(-1), r = half(1);
      op([...l, ...r.slice().reverse()], "a");
      for (let i = 1; i < 9; i++) { const q = half(-1, i / 9); op(q.slice(4 + Math.floor(R() * 5), 34 + Math.floor(R() * 6)), 1.2 + R() * 1.4); }
      for (let i = 5; i < 9; i++) op(half(1, i / 9).slice(8, 30 + Math.floor(R() * 8)), 1.2 + R());
      op(l, 4.5); op(r, 4.5);
      for (let i = 0; i < 6; i++) {
        const a = i * 1.047 + 0.3, p = (d, s) => [148 + Math.cos(a + s) * 25 * d, 56 + Math.sin(a + s) * 25 * d];
        const petal = spline([[148, 56], p(0.7, -0.5), p(1.08, -0.16), p(1.08, 0.16), p(0.7, 0.5)], 20, true);
        op(petal, "b"); op(petal, 2.4);
      }
      op(ring(148, 56, 7), "c"); op(ring(148, 56, 7), 2.4);
    },
    esistenziale(op) { // un profilo a occhi chiusi, con una spirale di pensieri
      const h = spline([[76, 184], [76, 160], [54, 160], [44, 148], [49, 137], [42, 130], [47, 120], [31, 112], [44, 90], [46, 62], [72, 32], [116, 24], [156, 50], [166, 94], [148, 132], [150, 184]], 90);
      op(h, "b"); op(h, 4.5);
      op(ring(114, 82, 42), "a"); op(ring(114, 82, 42), 3);
      const sp = []; for (let i = 0; i <= 90; i++) { const a = i * 0.19, r = 35 * (1 - i / 96); sp.push([114 + Math.cos(a) * r, 82 + Math.sin(a) * r]); }
      op(sp, 4);
      op(spline([[50, 98], [58, 106], [68, 98]], 14), 3.4); op(spline([[48, 86], [58, 80], [68, 85]], 12), 3.4);
      op(ring(58, 126, 7, 6), "c");
      for (const [x, y, r] of [[26, 40, 9], [176, 26, 8], [182, 128, 7]]) for (let i = 0; i < 4; i++) { const a = i * 0.785, k = i % 2 ? r * 0.5 : r; op(spline([[x - Math.cos(a) * k, y - Math.sin(a) * k], [x + Math.cos(a) * k, y + Math.sin(a) * k]], 5), 2); }
    },
    poetica(op) { // la luna che dorme sopra le nuvole
      const O = [92, 92], I = [126, 72], a0 = Math.atan2(I[1] - O[1], I[0] - O[0]);
      const far = (p, c, r) => Math.hypot(p[0] - c[0], p[1] - c[1]) > r;
      const out = ring(...O, 70, 70, 120, a0).filter((p) => far(p, I, 58)), inn = ring(...I, 58, 58, 120, a0).filter((p) => !far(p, O, 70));
      const m = [...out, ...inn.reverse()]; m.push(m[0]);
      op(m, "a"); op(m, 4.5);
      op(spline([[38, 92], [48, 102], [62, 96]], 14), 3.6);
      for (const [x, y] of [[42, 98], [49, 102], [56, 100]]) op(spline([[x, y], [x - 2, y + 8]], 5), 2.2);
      op(spline([[52, 126], [62, 132], [74, 130]], 12), 3);
      op(ring(42, 116, 8, 7), "c");
      const c = spline([[56, 172], [58, 152], [82, 150], [98, 130], [124, 142], [148, 134], [164, 154], [184, 160], [180, 178], [120, 180]], 70, true);
      op(c, "b"); op(c, 4); op(spline([[92, 160], [108, 150], [122, 160]], 16), 2.6); op(spline([[136, 164], [150, 156], [160, 166]], 16), 2.6);
      for (const [x, y, r] of [[136, 66, 15], [170, 104, 10], [168, 34, 8]]) for (let i = 0; i < 4; i++) { const a = i * 0.785, k = i % 2 ? r * 0.45 : r; op(spline([[x - Math.cos(a) * k, y - Math.sin(a) * k], [x + Math.cos(a) * k, y + Math.sin(a) * k]], 5), 2.6); }
    },
    motivazionale(op) { // l'alba e una rondine che parte
      for (let i = 0; i < 13; i++) { const a = Math.PI + (i / 12) * Math.PI, r = i % 2 ? 66 : 78; op(spline([[96 + Math.cos(a) * 54, 146 + Math.sin(a) * 54], [96 + Math.cos(a) * r, 146 + Math.sin(a) * r]], 6), i % 2 ? 2.6 : 4); }
      const s = ring(96, 146, 45, 45, 60, Math.PI).slice(0, 31); op([...s, [141, 146]], "a"); op(s, 4.5);
      const w = (y) => spline([[14, y], [44, y - 9], [74, y + 3], [106, y - 7], [138, y + 4], [186, y - 5]], 50);
      op([...w(148), [186, 184], [14, 184]], "b"); op(w(148), 4.5); op(w(163).slice(5, 44), 2.8); op(w(177).slice(9, 38), 2.8);
      const c = Math.cos(-0.35), n = Math.sin(-0.35);
      const b = spline([[-1.5, -0.7], [-0.6, -0.5], [0, 0], [0.5, -0.65], [1.4, -1], [0.75, -0.1], [0.55, 0.2], [0.9, 0.75], [0.3, 0.42], [0, 0.95], [-0.05, 0.3], [-0.7, 0.05]].map(([u, v]) => [116 + (u * c - v * n) * 38, 58 + (u * n + v * c) * 38]), 70, true);
      op(b, "ink"); op(b, 2.5);
    },
  };
  const PIC_PAL = {
    romantica: { a: "#E94F64", b: "#FFE8DC", c: "#FFD166", ink: "#2A0F2B" },
    esistenziale: { a: "#FFF0A8", b: "#6C8BF0", c: "#FF9E80", ink: "#141437" },
    poetica: { a: "#FFE27A", b: "#FFF3DF", c: "#FF9AA2", ink: "#10302E" },
    motivazionale: { a: "#FF7A4D", b: "#4CC9D9", c: "#FFF0D9", ink: "#2A1607" },
  };
  function icon(ctx, mood, p = 1) {
    const ops = [], pal = PIC_PAL[mood], { width: w } = ctx.canvas;
    PIC[mood]((pts, k) => ops.push([pts, k]), rng(mood));
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, w);
    ctx.scale(w / 200, w / 200);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.strokeStyle = pal.ink;
    ops.forEach(([pts, k], j) => {
      const t = Math.max(0, Math.min(1, p * 1.9 - (j / ops.length) * 0.9));
      if (typeof k === "string") {
        ctx.save(); ctx.globalAlpha = t; ctx.translate(k === "ink" ? 0 : 4, k === "ink" ? 0 : 3);
        ctx.fillStyle = pal[k]; ctx.fill(toPath(pts)); ctx.restore();
        return;
      }
      const n = pts.length - 1;
      for (let i = 0; i < Math.round(n * t); i++) {
        ctx.lineWidth = k * (0.45 + 0.55 * Math.pow(Math.sin((Math.PI * (i + 0.5)) / n), 0.6));
        ctx.beginPath(); ctx.moveTo(...pts[i]); ctx.lineTo(...pts[i + 1]); ctx.stroke();
      }
    });
  }

  // aggiunge al livello inchiostro solo i segmenti nuovi fra l'ultimo fotogramma e p (0..1)
  function ink(ctx, art, p, color) {
    ctx.strokeStyle = color;
    ctx.lineCap = ctx.lineJoin = "round";
    for (const l of art.lines) {
      const n = l.pts.length - 1;
      const to = Math.floor(Math.max(0, Math.min(1, (p - l.s) / l.d)) * n + 1e-6);
      for (; l.i < to; l.i++) {
        if (!l.vis[l.i] || !l.vis[l.i + 1]) continue;
        const t = (l.i + 0.5) / n;
        ctx.lineWidth = l.w * (l.taper ? 0.35 + 0.65 * Math.pow(Math.sin(Math.PI * t), 0.6) : 1);
        ctx.beginPath();
        ctx.moveTo(...l.pts[l.i]);
        ctx.lineTo(...l.pts[l.i + 1]);
        ctx.stroke();
      }
    }
  }

  window.Portraits = { build, ink, icon, woman: (n) => !!TRAITS[n] && TRAITS[n].extra.includes("f"), names: Object.keys(TRAITS) };
})();
