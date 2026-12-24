export const medidas = { ancho: 42.6, fondo: 87.5, alto: 10.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3623f, BR2 = 0x8a4f33, COP = 0xb07a58, ROOF = 0x8b8d8c, DARK = 0x2b2a2a;
  const GL = 0x4a5a5c, FR = 0x3a3431, CAN = 0x5b3b2c, BLUE = 0x2f5f9e;
  const W = 42.6, L = 78.9;
  // lot coordinates: s = fraction along the facade, d = depth from the oblique front line
  const Q = (s, d, y) => {
    const t = d / L;
    return [
      (1 - t) * W * s + t * (5 + 37.6 * s),
      y,
      (1 - t) * 8.4 * s + t * (78.9 + 8.6 * s)
    ];
  };
  const prism = (s0, s1, d0, d1, y0, y1, m, c, top, bottom) => {
    const q = (a, b, e, f) => cuad(Q(a, b, y0), Q(e, f, y0), Q(e, f, y1), Q(a, b, y1), m, c);
    q(s0, d0, s1, d0); q(s1, d0, s1, d1); q(s1, d1, s0, d1); q(s0, d1, s0, d0);
    cuad(Q(s0, d0, y1), Q(s1, d0, y1), Q(s1, d1, y1), Q(s0, d1, y1), top === undefined ? m : 'concreto', top === undefined ? c : top);
    if (bottom) cuad(Q(s0, d0, y0), Q(s1, d0, y0), Q(s1, d1, y0), Q(s0, d1, y0), m, c);
  };
  // wall frames: a = along the wall, o = outward offset
  const front = D => (a, o, y) => Q(a, D - o, y);
  const back = D => (a, o, y) => Q(a, D + o, y);
  const right = S => (a, o, y) => Q(S + o / W, a, y);
  const left = S => (a, o, y) => Q(S - o / W, a, y);
  const face = (P, a0, a1, y0, y1, o, m, c) =>
    cuad(P(a0, o, y0), P(a1, o, y0), P(a1, o, y1), P(a0, o, y1), m, c);
  const box = (P, a0, a1, y0, y1, o, m, c) => {
    face(P, a0, a1, y0, y1, o, m, c);
    cuad(P(a0, 0, y0), P(a0, o, y0), P(a0, o, y1), P(a0, 0, y1), m, c);
    cuad(P(a1, 0, y0), P(a1, o, y0), P(a1, o, y1), P(a1, 0, y1), m, c);
    cuad(P(a0, 0, y1), P(a1, 0, y1), P(a1, o, y1), P(a0, o, y1), m, c);
    cuad(P(a0, 0, y0), P(a1, 0, y0), P(a1, o, y0), P(a0, o, y0), m, c);
  };
  // u = metres per unit of a
  const win = (P, a0, a1, y0, y1, n, u, col, fr) => {
    box(P, a0, a1, y0, y1, 0.06, 'metal', fr === undefined ? FR : fr);
    const g = 0.07 / u, w = (a1 - a0 - g) / n;
    for (let i = 0; i < n; i++)
      face(P, a0 + g + i * w, a0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, 0.09, 'vidrio', col === undefined ? GL : col);
  };

  // ---------- FRONT BLOCK ----------
  prism(0.004, 0.996, 2.4, 14, 0, 3.75, 'ladrillo', BR);
  const steps = [[0.004, 0.12, 7.5], [0.12, 0.18, 8.5], [0.18, 0.758, 9.5], [0.758, 0.87, 8.5], [0.87, 0.996, 7.5]];
  for (const [a, b, h] of steps) {
    prism(a, b, 0.9, 14, 3.7, h, 'ladrillo', BR, ROOF);
    prism(a, b, 0.84, 1.15, h - 0.05, h + 0.1, 'ladrillo', COP);
    prism(a, b, 13.7, 14, h - 0.05, h + 0.1, 'ladrillo', COP);
  }
  // end walls, pillars
  const e = k => 0.0263 + 0.0933 * k;
  prism(0.004, e(0), 0.9, 2.45, 0, 3.75, 'ladrillo', BR);
  prism(e(10), 0.996, 0.9, 2.45, 0, 3.75, 'ladrillo', BR);
  for (let k = 1; k < 10; k++) prism(e(k) - 0.006, e(k) + 0.006, 0.95, 2.45, 0, 3.5, 'ladrillo', BR2);

  // continuous canopy with sloped top
  cuad(Q(0.004, 0.05, 3.8), Q(0.996, 0.05, 3.8), Q(0.996, 0.92, 4.25), Q(0.004, 0.92, 4.25), 'liso', 0x744a36);
  cuad(Q(0.004, 0.05, 3.42), Q(0.996, 0.05, 3.42), Q(0.996, 0.05, 3.8), Q(0.004, 0.05, 3.8), 'liso', CAN);
  cuad(Q(0.004, 0.05, 3.42), Q(0.996, 0.05, 3.42), Q(0.996, 2.42, 3.42), Q(0.004, 2.42, 3.42), 'liso', 0x3b2b24);
  for (const s of [0.004, 0.996])
    cuad(Q(s, 0.05, 3.42), Q(s, 0.92, 3.42), Q(s, 0.92, 4.25), Q(s, 0.05, 3.8), 'liso', CAN);

  // upper windows
  const FU = front(0.9);
  for (let k = 2; k < 10; k++) {
    const c = 0.073 + 0.0933 * k;
    win(FU, c - 0.0215, c + 0.0215, 4.65, 6.4, 2, W, k === 5 ? 0xb9d3da : (k === 6 ? 0x5c6f5a : GL), k === 5 ? 0xd8dcda : FR);
    box(FU, c - 0.024, c + 0.024, 4.53, 4.66, 0.1, 'ladrillo', BR2);
  }
  // poster in the light window
  face(FU, 0.531, 0.538, 5.0, 5.9, 0.11, 'liso', 0x3f86a8);

  // shopfronts
  const FG = front(2.4);
  const bands = [0x34383c, 0x2a2a2c, 0x4a2c24, 0x5a5d5e, 0x161618, 0xe4e6e0, 0x2d62a0, 0x2b2b2d, 0xa52a28, 0x2a4f7c];
  for (let k = 0; k < 10; k++) {
    const a = e(k) + 0.007, b = e(k + 1) - 0.007, w = b - a;
    box(FG, a, b, 2.7, 3.4, 0.12, 'liso', bands[k]);
    box(FG, a, b, 0, 0.3, 0.08, 'concreto', 0x6d6660);
    if (k === 3) {
      // partly closed roller shutter
      box(FG, a, a + w * 0.45, 0.3, 2.7, 0.08, 'metal', 0x9a9c9b);
      for (let i = 1; i < 8; i++) face(FG, a, a + w * 0.45, 0.3 + i * 0.3, 0.33 + i * 0.3, 0.1, 'metal', 0x6d7070);
      win(FG, a + w * 0.45, b, 0.3, 2.7, 2, W);
    } else {
      win(FG, a, a + w * 0.62, 0.3, 2.7, 3, W, k === 5 ? 0x8fa6a4 : GL, k === 5 ? 0xd9dcd8 : FR);
      win(FG, a + w * 0.64, b, 0.05, 2.7, 2, W, 0x2c3436);
    }
    if (k === 6) {
      face(FG, a + w * 0.05, a + w * 0.28, 0.6, 2.3, 0.12, 'liso', 0x3b7fb5);
      face(FG, a + w * 0.33, a + w * 0.57, 0.6, 2.3, 0.12, 'liso', 0xa9cbdc);
    }
    if (k === 8) face(FG, a + w * 0.05, a + w * 0.3, 0.6, 1.6, 0.12, 'liso', 0xd9b23a);
  }
  const text = (s0, s1, y0, y1, d, t, fondo, tinta) => {
    const p = Q(s0, d, y0), q = Q(s1, d, y0);
    aviso('frente', p[0], q[0], y0, y1, p[2] - 0.03, t, { fondo, tinta });
  };
  text(e(4) + 0.012, e(4) + 0.045, 2.78, 3.32, 2.28, 'Hogar', 0x161618, 0xf2f2f2);
  text(e(4) + 0.048, e(4) + 0.08, 2.78, 3.32, 2.28, 'Deco', 0x161618, 0xf2f2f2);

  // ---------- CODABAS BILLBOARD ----------
  const RED = 0x7c1f2b, S0 = 0.322, S1 = 0.654;
  prism(S0, S1, 0.6, 0.92, 8.2, 10.5, 'liso', RED, undefined, true);
  const FS = front(0.6);
  face(FS, S0, S1, 8.2, 8.42, 0.03, 'liso', 0x2f9a4c);
  face(FS, S0, S1, 10.42, 10.5, 0.03, 'liso', 0x4b1119);
  const word = 'Codabas', l0 = 0.448, lw = 0.0178;
  for (let i = 0; i < word.length; i++)
    text(l0 + i * lw, l0 + (i + 1) * lw, 9.05, 10.3, 0.57, word[i], RED, 0x45c45a);
  const sub = ['Central de', 'Abastos', 'del Norte'];
  for (let i = 0; i < 3; i++)
    text(l0 + i * 0.0415, l0 + (i + 1) * 0.0415, 8.5, 9.0, 0.57, sub[i], RED, 0xffffff);
  text(0.577, 0.605, 9.5, 10.35, 0.57, '30', RED, 0xe8cf3c);
  // hanging Christmas ornaments
  const orn = [[0.332, 9.5, 0xe9e2dc], [0.345, 9.05, 0xc9a24a], [0.358, 9.65, 0xd8d2cc], [0.371, 9.2, 0xc43a3a], [0.384, 9.7, 0xe9e2dc], [0.397, 9.25, 0xc9a24a], [0.622, 9.5, 0xe9e2dc], [0.635, 9.15, 0xc9a24a], [0.646, 9.7, 0xc43a3a]];
  for (const [s, y, c] of orn) {
    const r = 0.2, q = r / W;
    cuad(FS(s - q, 0.04, y), FS(s, 0.04, y - r), FS(s + q, 0.04, y), FS(s, 0.04, y + r), 'liso', c);
    face(FS, s - 0.0005, s + 0.0005, y + r, 10.42, 0.035, 'liso', 0xd8c8b8);
  }
  // gift and character artwork
  face(FS, 0.418, 0.438, 8.6, 9.3, 0.04, 'liso', 0xd6b04a);
  face(FS, 0.422, 0.434, 9.3, 9.75, 0.04, 'liso', 0xe6c3a0);
  face(FS, 0.42, 0.436, 9.75, 9.95, 0.04, 'liso', 0xd23434);
  face(FS, 0.614, 0.632, 8.5, 8.95, 0.04, 'liso', 0xd9a83a);
  face(FS, 0.6215, 0.6245, 8.5, 8.95, 0.05, 'liso', 0xb52b2b);

  // roof vents and dish on the front block
  prism(0.49, 0.505, 4, 4.6, 9.45, 10.3, 'metal', 0x9b9d9c);
  prism(0.485, 0.51, 3.8, 4.8, 10.3, 10.4, 'metal', 0x777a7a, undefined, true);
  prism(0.694, 0.697, 2.4, 2.52, 9.45, 10.0, 'metal', 0x55585a);
  face(front(2.4), 0.685, 0.705, 9.85, 10.45, 0.02, 'metal', 0x4a4d50);

  // side windows of the front block
  for (const P of [left(0.004), right(0.996)])
    for (const d of [4.2, 9.2]) {
      win(P, d - 0.9, d + 0.9, 4.65, 6.4, 2, 1);
      win(P, d - 1.4, d + 1.4, 0.9, 2.8, 3, 1);
    }

  // ---------- LONG REAR MARKET HALL ----------
  const DB = 78.4;
  prism(0.02, 0.98, 13.9, DB, 0, 7, 'ladrillo', BR, ROOF);
  // parapets
  prism(0.02, 0.028, 14, DB, 6.95, 7.3, 'ladrillo', COP);
  prism(0.972, 0.98, 14, DB, 6.95, 7.3, 'ladrillo', COP);
  prism(0.028, 0.972, DB - 0.3, DB, 6.95, 7.3, 'ladrillo', COP);

  // low metal gables with translucent strips
  const n = 6, r0 = 14.4, step = (DB - 0.7 - r0) / n, a = 0.04, b = 0.96, yb = 6.98, yr = 8.1;
  for (let i = 0; i < n; i++) {
    const d0 = r0 + i * step, d1 = d0 + step, dm = (d0 + d1) / 2;
    cuad(Q(a, d0, yb), Q(b, d0, yb), Q(b, dm, yr), Q(a, dm, yr), 'metal', 0x9da2a3);
    cuad(Q(a, dm, yr), Q(b, dm, yr), Q(b, d1, yb), Q(a, d1, yb), 'metal', 0x8f9596);
    for (const s of [a, b])
      cuad(Q(s, d0, yb), Q(s, d1, yb), Q(s, dm, yr), Q(s, (d0 + dm) / 2, (yb + yr) / 2), 'metal', 0x7d8283);
    prism(a, b, dm - 0.3, dm + 0.3, yr - 0.15, yr + 0.12, 'metal', 0xb4b8b8);
    for (let j = 0; j < 6; j++) {
      const s0 = 0.09 + j * 0.145, s1 = s0 + 0.05;
      const da = d0 + step * 0.12, db = d0 + step * 0.4;
      const ya = yb + (yr - yb) * 0.24 + 0.04, yc = yb + (yr - yb) * 0.8 + 0.04;
      cuad(Q(s0, da, ya), Q(s1, da, ya), Q(s1, db, yc), Q(s0, db, yc), 'liso', 0xd5dcda);
      cuad(Q(s0, d1 - step * 0.12, ya), Q(s1, d1 - step * 0.12, ya), Q(s1, d1 - step * 0.4, yc), Q(s0, d1 - step * 0.4, yc), 'liso', 0xd5dcda);
    }
  }

  // side elevations: window rhythm, blue canopy, shops and shutters
  const sides = [left(0.02), right(0.98)];
  for (let q = 0; q < 2; q++) {
    const P = sides[q];
    box(P, 14, DB, 3.45, 3.95, 0.75, 'liso', q ? BLUE : CAN);
    for (let i = 0; i < 14; i++) {
      const c = 17 + i * 4.4;
      win(P, c - 0.9, c + 0.9, 4.65, 6.3, 2, 1);
      box(P, c - 2.3, c - 2.0, 0, 3.45, 0.2, 'ladrillo', BR2);
      if (i % 3 === 1) {
        box(P, c - 1.6, c + 1.6, 0, 2.9, 0.07, 'metal', 0x8d9192);
        for (let j = 1; j < 6; j++) face(P, c - 1.6, c + 1.6, j * 0.48, j * 0.48 + 0.04, 0.09, 'metal', 0x656a6b);
      } else {
        win(P, c - 1.6, c + 0.5, 0.4, 2.9, 2, 1);
        win(P, c + 0.6, c + 1.6, 0.05, 2.9, 1, 1, 0x2c3436);
      }
    }
  }

  // back elevation: high windows and loading doors
  const PB = back(DB);
  for (let i = 0; i < 8; i++) {
    const c = 0.09 + i * 0.117;
    win(PB, c - 0.022, c + 0.022, 4.65, 6.3, 2, 38);
    if (i % 2) {
      box(PB, c - 0.04, c + 0.04, 0, 3.4, 0.08, 'metal', 0x858a8b);
      for (let j = 1; j < 7; j++) face(PB, c - 0.04, c + 0.04, j * 0.48, j * 0.48 + 0.04, 0.1, 'metal', 0x606566);
    }
  }
}
