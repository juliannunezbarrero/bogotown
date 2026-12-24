export const medidas = { ancho: 16.9, fondo: 5.9, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x7d4a3b, BR2 = 0x5f3a31, SILL = 0x3b2b27, CREAM = 0xb9ab93;
  const GLASS = 0x5d6870, FRAME = 0x4a4136, MINT = 0x7cc4b0, BLACK = 0x25262b, WHITE = 0xe6e6e2;
  // Outline of the upper floors, then of the slightly recessed ground floor
  const P = [[0.2,4.53],[7.3,2.56],[10.4,2.9],[11.0,2.2],[15.1,0.6],[15.35,1.0],[16.3,1.0],[16.78,5.85],[15.35,5.85],[0.1,5.85]];
  const G = [[0.3,4.8],[7.4,2.85],[10.4,3.15],[11.1,2.45],[14.9,1.05],[15.3,1.25],[16.05,1.25],[16.5,5.85],[15.35,5.85],[0.2,5.85]];
  const mk = (pts) => pts.map((a, i) => {
    const b = pts[(i + 1) % pts.length];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return { a, L, ux: (b[0] - a[0]) / L, uz: (b[1] - a[1]) / L };
  });
  const U = mk(P), B = mk(G);
  // point on a wall: s along it, y height, d outwards
  const pt = (w, s, y, d) => [w.a[0] + w.ux * s + w.uz * d, y, w.a[1] + w.uz * s - w.ux * d];
  const q = (w, s0, s1, y0, y1, d, m, c) =>
    cuad(pt(w, s0, y0, d), pt(w, s1, y0, d), pt(w, s1, y1, d), pt(w, s0, y1, d), m, c);
  const bx = (w, s0, s1, y0, y1, d0, d1, m, c) => {
    q(w, s0, s1, y0, y1, d1, m, c);
    cuad(pt(w, s0, y1, d1), pt(w, s1, y1, d1), pt(w, s1, y1, d0), pt(w, s0, y1, d0), m, c);
    cuad(pt(w, s0, y0, d0), pt(w, s1, y0, d0), pt(w, s1, y0, d1), pt(w, s0, y0, d1), m, c);
    cuad(pt(w, s0, y0, d0), pt(w, s0, y0, d1), pt(w, s0, y1, d1), pt(w, s0, y1, d0), m, c);
    cuad(pt(w, s1, y0, d1), pt(w, s1, y0, d0), pt(w, s1, y1, d0), pt(w, s1, y1, d1), m, c);
  };
  const stroke = (w, s0, y0, s1, y1, t, c, d) => {
    const L = Math.hypot(s1 - s0, y1 - y0) || 1;
    const nx = -(y1 - y0) / L * t / 2, ny = (s1 - s0) / L * t / 2;
    cuad(pt(w, s0 - nx, y0 - ny, d), pt(w, s1 - nx, y1 - ny, d), pt(w, s1 + nx, y1 + ny, d), pt(w, s0 + nx, y0 + ny, d), 'liso', c);
  };
  const line = (w, pts, t, c, d) => {
    for (let i = 0; i + 1 < pts.length; i++) stroke(w, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], t, c, d);
  };
  const blob = (w, s, y, rs, ry, c, d) => {
    const e = (k) => pt(w, s + rs * Math.cos(k * Math.PI / 6), y + ry * Math.sin(k * Math.PI / 6), d);
    for (let k = 0; k < 12; k += 2) cuad(pt(w, s, y, d), e(k), e(k + 1), e(k + 2), 'liso', c);
  };
  const wall = (w, y0, y1, holes, m, c) => {
    const uniq = (a) => a.sort((p, r) => p - r).filter((v, i) => i === 0 || v - a[i - 1] > 1e-4);
    const S = uniq([0, w.L].concat(...holes.map(h => [h[0], h[1]])));
    const Y = uniq([y0, y1].concat(...holes.map(h => [h[2], h[3]])));
    for (let i = 0; i + 1 < S.length; i++) for (let j = 0; j + 1 < Y.length; j++) {
      const s = (S[i] + S[i + 1]) / 2, y = (Y[j] + Y[j + 1]) / 2;
      if (holes.some(h => s > h[0] && s < h[1] && y > h[2] && y < h[3])) continue;
      q(w, S[i], S[i + 1], Y[j], Y[j + 1], 0, m, c);
    }
  };
  const bars = (w, s0, s1, y0, y1, d, c) => {
    const n = Math.max(2, Math.round((s1 - s0) / 0.16));
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      q(w, s - 0.01, s + 0.01, y0, y1, d, 'metal', c);
    }
    for (let k = 1; k < 3; k++) {
      const y = y0 + (y1 - y0) * k / 3;
      q(w, s0, s1, y - 0.012, y + 0.012, d, 'metal', c);
    }
  };
  // recessed window: h = [s0, s1, y0, y1, {m: mullion fractions, b: bars, v: sale poster}]
  const win = (w, h) => {
    const [s0, s1, y0, y1, o] = h, D = -0.12, f = 0.05;
    cuad(pt(w, s0, y0, D), pt(w, s1, y0, D), pt(w, s1, y0, 0), pt(w, s0, y0, 0), 'ladrillo', SILL);
    cuad(pt(w, s0, y1, 0), pt(w, s1, y1, 0), pt(w, s1, y1, D), pt(w, s0, y1, D), 'ladrillo', BR2);
    cuad(pt(w, s0, y0, D), pt(w, s0, y0, 0), pt(w, s0, y1, 0), pt(w, s0, y1, D), 'ladrillo', BR2);
    cuad(pt(w, s1, y0, 0), pt(w, s1, y0, D), pt(w, s1, y1, D), pt(w, s1, y1, 0), 'ladrillo', BR2);
    q(w, s0, s1, y0, y1, D, 'vidrio', GLASS);
    bx(w, s0, s1, y0, y0 + f, D, -0.04, 'metal', FRAME);
    bx(w, s0, s1, y1 - f, y1, D, -0.04, 'metal', FRAME);
    bx(w, s0, s0 + f, y0, y1, D, -0.04, 'metal', FRAME);
    bx(w, s1 - f, s1, y0, y1, D, -0.04, 'metal', FRAME);
    (o.m || []).forEach(k => {
      const s = s0 + (s1 - s0) * k;
      bx(w, s - 0.025, s + 0.025, y0, y1, D, -0.05, 'metal', FRAME);
    });
    if (o.b) bars(w, s0, s1, y0, y1, -0.03, 0xb9bab4);
    if (o.v !== undefined) {
      const a = o.v;
      q(w, a, a + 0.5, y1 - 0.75, y1 - 0.12, -0.1, 'liso', WHITE);
      q(w, a + 0.06, a + 0.44, y1 - 0.38, y1 - 0.27, -0.09, 'liso', 0xb3262c);
      q(w, a + 0.04, a + 0.46, y1 - 0.52, y1 - 0.44, -0.09, 'liso', 0xb3262c);
      q(w, a + 0.04, a + 0.46, y1 - 0.66, y1 - 0.58, -0.09, 'liso', 0xb3262c);
    }
    // dark brick sill and pale lintel line
    const e0 = Math.max(0, s0 - 0.07), e1 = Math.min(w.L, s1 + 0.07);
    bx(w, e0, e1, y0 - 0.13, y0, 0, 0.09, 'ladrillo', SILL);
    bx(w, e0, e1, y1, y1 + 0.04, 0, 0.03, 'concreto', CREAM);
  };

  // ---- inner core ----
  caja(0.5, 7.3, 0, 10.7, 4.95, 5.75, 'concreto', 0x4a4441);
  caja(7.3, 16.0, 0, 10.7, 3.6, 5.75, 'concreto', 0x4a4441);

  // ---- upper floors ----
  const L0 = U[0].L, L1 = U[1].L, L2 = U[2].L, L3 = U[3].L, L4 = U[4].L;
  const holes = [
    [ // left wing
      [1.7, 2.6, 3.45, 5.3, {m: [0.5], b: 1, v: 1.95}],
      [4.15, 4.95, 4.0, 5.4, {m: [0.45]}],
      [6.45, L0, 3.95, 5.45, {m: [], b: 1}],
      [1.7, 2.6, 6.1, 7.95, {m: [0.5], b: 1, v: 1.95}],
      [4.15, 4.95, 6.65, 7.95, {m: [0.55]}],
      [0.6, 2.4, 9.15, 10.4, {m: [0.45, 0.75]}],
      [4.15, 4.95, 9.25, 10.4, {m: [0.5]}],
      [6.45, L0, 9.2, 10.5, {m: []}]
    ],
    [ // centre
      [0, 2.75, 3.95, 5.45, {m: [0.73], b: 1}],
      [0.03, 2.5, 6.6, 7.95, {m: [0.72, 0.82]}],
      [0, 2.5, 9.2, 10.5, {m: [0.75]}]
    ],
    [ // short return
      [0.08, L2, 6.5, 8.0, {m: [0.5]}],
      [0.2, 0.75, 9.2, 10.5, {m: []}]
    ],
    [ // right front
      [1.3, 2.2, 3.95, 5.45, {m: [0.45]}],
      [2.8, 4.2, 3.95, 5.45, {m: [0.7], b: 1}],
      [0, 4.15, 6.5, 8.0, {m: [0.34, 0.66, 0.85], v: 1.95}],
      [0.35, 1.15, 9.2, 10.5, {m: [0.5]}],
      [1.8, L3, 9.15, 10.55, {m: [0.3, 0.7]}]
    ],
    [[0, L4 - 0.06, 9.15, 10.55, {m: []}]],
    [],
    [ // right side
      [1.2, 4.0, 3.9, 5.4, {m: [0.33, 0.66], b: 1}],
      [1.2, 4.0, 6.5, 7.95, {m: [0.2, 0.75], v: 2.5}],
      [1.2, 4.0, 9.15, 10.55, {m: [0.15, 0.85]}]
    ],
    [], [], []
  ];
  const tops = [11.0, 11.1, 11.2, 11.25, 11.25, 11.94, 11.94, 11.94, 11.1, 11.0];
  U.forEach((w, i) => {
    wall(w, 2.95, tops[i], holes[i], 'ladrillo', i === 7 || i === 8 ? 0x764a3d : BR);
    holes[i].forEach(h => win(w, h));
    bx(w, 0, w.L, tops[i] - 0.06, tops[i] + 0.06, -0.14, 0.03, 'ladrillo', BR2);
    bx(w, 0, w.L, 2.88, 3.0, -0.3, 0.04, 'concreto', CREAM);
  });
  // posts where the glazing folds round a corner
  [[3.95, 5.45], [9.2, 10.5]].forEach(y => bx(U[1], -0.04, 0.04, y[0], y[1], -0.14, -0.02, 'metal', FRAME));
  bx(U[3], -0.03, 0.05, 6.5, 8.0, -0.14, 0, 'metal', FRAME);
  bx(U[4], -0.03, 0.05, 9.15, 10.55, -0.14, 0, 'metal', FRAME);

  // toothed brick pilaster on the left wing
  for (let k = 0; k < 46; k++) {
    const y = 3.5 + k * 0.163, o = k % 2 ? 0.07 : 0;
    const t = k < 3 ? (3 - k) * 0.06 : 0;
    bx(U[0], 5.28 + o + t, 5.62 + o, y, y + 0.09, 0, k % 2 ? 0.13 : 0.09, 'ladrillo', k % 3 ? BR2 : 0x82503f);
    bx(U[0], 5.62 + o, 5.9 + o - t, y + 0.08, y + 0.163, 0, 0.07, 'ladrillo', BR2);
  }

  // roofs, soffit and the taller corner tower
  const strip = (y, m, c) => {
    for (let i = 0; i < 5; i++) {
      const a = P[i], b = P[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 5.85], [a[0], y, 5.85], m, c);
    }
  };
  const cap = (y, m, c) => cuad([15.35, y, 1.0], [16.3, y, 1.0], [16.78, y, 5.85], [15.35, y, 5.85], m, c);
  strip(10.75, 'concreto', 0x77726b);
  strip(2.94, 'concreto', 0x6a645d);
  cap(11.6, 'concreto', 0x77726b);
  cap(2.94, 'concreto', 0x6a645d);
  caja(15.35, 15.49, 10.7, 11.98, 1.0, 5.85, 'ladrillo', BR);

  // ---- ground floor ----
  const gh = [[], [], [], [[1.3, 3.65, 0.65, 2.45]], [], [], [[0.5, 4.1, 0, 2.6]], [], [], []];
  const gc = [BLACK, BLACK, MINT, MINT, 0x6d4236, 0x6d4236, 0x6d4236, 0x764a3d, 0x764a3d, 0x764a3d];
  B.forEach((w, i) => wall(w, 0, 2.95, gh[i], 'ladrillo', gc[i]));
  // barred shop window in the mint wall
  win(B[3], [1.3, 3.65, 0.65, 2.45, {m: [0.5, 0.78]}]);
  bars(B[3], 1.3, 3.65, 0.65, 2.45, 0.02, 0x222426);
  bx(B[3], 0, B[3].L, 2.5, 2.88, 0, 0.03, 'liso', 0x8bd0bd);
  // mint door with the painted ball
  bx(B[3], 0.2, 1.1, 0.05, 2.45, 0, 0.05, 'metal', 0x92d3c1);
  blob(B[3], 0.65, 1.55, 0.36, 0.45, 0x2a1d1a, 0.06);
  blob(B[3], 0.65, 1.55, 0.31, 0.4, 0x8a4a2f, 0.07);
  line(B[3], [[0.36, 1.6], [0.94, 1.5]], 0.03, 0x2a1d1a, 0.08);
  line(B[3], [[0.62, 1.94], [0.68, 1.16]], 0.03, 0x2a1d1a, 0.08);
  line(B[3], [[0.35, 2.05], [0.4, 2.35], [0.8, 2.08], [0.85, 2.38]], 0.07, WHITE, 0.07);
  line(B[3], [[0.4, 0.75], [0.4, 1.05], [0.85, 0.75], [0.85, 1.05]], 0.07, WHITE, 0.07);
  [0.6, 0.42, 0.24].forEach(y => line(B[3], [[0.35, y], [0.5, y + 0.08], [0.62, y], [0.78, y + 0.08], [0.92, y]], 0.025, 0x222426, 0.07));
  line(B[3], [[2.2, 2.55], [2.35, 2.8], [2.5, 2.58], [2.62, 2.82], [2.8, 2.6], [2.95, 2.8], [3.1, 2.6], [3.4, 2.78]], 0.05, 0x1c1e20, 0.04);
  line(B[2], [[0.25, 1.5], [0.75, 1.5]], 0.16, 0x9a5b45, 0.02);
  line(B[2], [[0.5, 1.15], [0.5, 1.95]], 0.14, 0x9a5b45, 0.025);

  // parking entrance on the right side
  const S = B[6];
  q(S, 0.5, 4.1, 0, 2.6, -0.4, 'metal', 0x2b2b2d);
  cuad(pt(S, 0.5, 2.6, 0), pt(S, 4.1, 2.6, 0), pt(S, 4.1, 2.6, -0.4), pt(S, 0.5, 2.6, -0.4), 'concreto', 0x4b4643);
  [0.5, 4.1].forEach(s => cuad(pt(S, s, 0, 0), pt(S, s, 0, -0.4), pt(S, s, 2.6, -0.4), pt(S, s, 2.6, 0), 'ladrillo', BR2));
  bx(S, 2.2, 2.4, 0, 2.6, -0.4, -0.02, 'ladrillo', 0x6d4236);
  for (let k = 0; k < 11; k++) bx(S, 2.45 + k * 0.15, 2.53 + k * 0.15, 0, 2.3, -0.4, -0.34, 'metal', 0x2d4a80);
  bx(S, 0.5, 4.1, 2.3, 2.6, -0.4, -0.1, 'metal', 0x6b6a68);
  caja(16.3, 16.485, 2.98, 3.58, 1.5, 2.9, 'liso', WHITE);
  aviso('der', 1.5, 2.9, 2.98, 3.58, 16.49, 'PARQUEADERO PUBLICO', {fondo: 0xe9e8e2, tinta: 0x2a2a2a});

  // doors, shutters and graffiti
  const A = B[0], C = B[1];
  bx(A, 3.0, 3.75, 0.05, 2.4, 0, 0.04, 'metal', 0x8b4038);
  bx(A, 5.65, 7.25, 0.1, 2.5, 0, 0.04, 'metal', 0x30333a);
  bx(C, 0.75, 2.5, 0.1, 2.45, 0, 0.04, 'metal', 0x3a3c42);
  for (let k = 1; k < 20; k++) {
    q(A, 5.67, 7.23, 0.1 + k * 0.12, 0.115 + k * 0.12, 0.045, 'metal', 0x17191d);
    q(C, 0.77, 2.48, 0.1 + k * 0.117, 0.115 + k * 0.117, 0.045, 'metal', 0x1c1e22);
  }
  [[0.7, 1.9, 0.6, 0.35, 0xa5493c], [2.4, 1.9, 0.5, 0.35, 0xa5493c], [4.3, 2.1, 0.6, 0.25, 0xa5493c], [4.2, 0.5, 0.5, 0.3, 0x9c4438], [5.3, 0.6, 0.35, 0.3, 0x9c4438],
   [1.0, 1.15, 0.65, 0.5, 0x2c4a94], [2.2, 1.1, 0.6, 0.5, 0x2c4a94], [4.4, 1.3, 0.6, 0.55, 0x2a4688], [5.25, 1.3, 0.4, 0.5, 0x2a4688], [6.2, 1.25, 0.45, 0.6, 0x274456]]
    .forEach((b, i) => blob(A, b[0], b[1], b[2], b[3], b[4], 0.05 + i * 0.002));
  const YE = 0xcabf7c, SI = 0xaebfca;
  line(A, [[0.3, 0.5], [0.45, 1.9], [1.0, 2.05], [0.7, 1.4], [1.1, 1.3], [0.8, 0.6], [1.35, 0.45]], 0.06, YE, 0.08);
  line(A, [[1.4, 0.5], [1.35, 2.0], [1.85, 0.8], [1.9, 2.1], [2.05, 0.5]], 0.06, YE, 0.08);
  line(A, [[2.2, 0.5], [2.3, 1.9], [2.8, 2.0], [2.55, 1.35], [2.9, 1.2], [2.6, 0.5], [2.2, 0.5]], 0.06, YE, 0.08);
  line(A, [[3.6, 0.5], [3.9, 1.9], [4.4, 2.0], [4.0, 1.35], [4.4, 1.2], [4.0, 0.5]], 0.06, SI, 0.08);
  line(A, [[4.5, 0.4], [4.65, 2.0], [5.05, 1.0], [5.3, 2.1], [5.6, 0.4]], 0.06, SI, 0.08);
  line(A, [[5.8, 0.4], [5.75, 1.9], [6.5, 2.1], [6.1, 1.4], [6.6, 1.2], [6.3, 0.5], [5.8, 0.4]], 0.06, SI, 0.08);
  line(A, [[3.05, 1.5], [3.6, 1.6], [3.2, 1.2], [3.7, 1.25]], 0.05, 0x5fb0a8, 0.08);
  line(A, [[1.6, 2.5], [1.7, 2.72], [1.8, 2.5], [1.9, 2.72], [2.0, 2.5], [2.2, 2.7]], 0.03, 0xa9aaa6, 0.03);
  line(A, [[5.8, 2.6], [6.0, 2.78], [6.2, 2.6], [6.4, 2.78], [6.6, 2.6], [6.8, 2.78], [7.1, 2.62]], 0.03, 0xb9bab6, 0.03);
  // silver bubble letters
  blob(A, 6.98, 1.35, 0.36, 0.85, 0x15161a, 0.082);
  blob(A, 6.98, 1.35, 0.31, 0.79, 0xb4b6ba, 0.09);
  blob(C, 0.38, 1.3, 0.36, 0.85, 0x15161a, 0.06);
  blob(C, 0.38, 1.3, 0.31, 0.79, 0xb4b6ba, 0.068);
  blob(C, 1.2, 1.35, 0.4, 0.95, 0x15161a, 0.06);
  blob(C, 1.2, 1.35, 0.35, 0.88, 0xb4b6ba, 0.068);
  blob(C, 2.05, 1.35, 0.5, 0.95, 0x15161a, 0.062);
  blob(C, 2.05, 1.35, 0.44, 0.88, 0xb4b6ba, 0.07);
  line(C, [[0.2, 1.7], [0.5, 1.4]], 0.05, 0x15161a, 0.08);
  line(C, [[0.2, 1.4], [0.5, 1.7]], 0.05, 0x15161a, 0.08);
  line(C, [[1.2, 2.2], [1.15, 1.2], [1.45, 0.9]], 0.06, 0x15161a, 0.08);
  line(C, [[2.0, 2.2], [1.95, 1.4], [2.35, 1.3], [2.0, 0.8]], 0.06, 0x15161a, 0.08);
  line(C, [[0.7, 2.3], [1.1, 2.45], [1.5, 2.3], [2.0, 2.45], [2.5, 2.25]], 0.1, 0x2f7f86, 0.055);
  aviso('frente', 8.75, 9.4, 2.5, 2.8, 2.93, 'Av. Calle 26 37-19', {fondo: 0x3a2420, tinta: 0xd08a2c});

  // APC tag on the brick
  const T = U[0], PU = 0x75558f;
  cuad(pt(T, 2.8, 3.2, 0.01), pt(T, 3.5, 3.12, 0.01), pt(T, 3.5, 3.9, 0.01), pt(T, 3.3, 4.05, 0.01), 'liso', 0x77848f);
  line(T, [[2.75, 3.25], [3.35, 4.25], [3.55, 3.7]], 0.05, 0xc9b850, 0.02);
  line(T, [[2.78, 3.2], [3.3, 3.1]], 0.06, 0x5c9cc0, 0.02);
  line(T, [[2.95, 3.3], [3.35, 3.95], [3.5, 3.15]], 0.05, PU, 0.025);
  line(T, [[3.1, 3.5], [3.45, 3.5]], 0.04, PU, 0.025);
  line(T, [[3.65, 3.12], [3.6, 3.8], [4.05, 3.8], [4.05, 3.45], [3.65, 3.45]], 0.09, 0xa79aa8, 0.02);
  line(T, [[4.7, 3.8], [4.25, 3.7], [4.2, 3.3], [4.7, 3.15]], 0.09, PU, 0.02);
  line(T, [[4.95, 3.2], [5.0, 3.4], [5.15, 3.4], [5.15, 3.2]], 0.04, 0xb0608a, 0.02);

  // seven-segment style lettering for the oblique banner
  const SEG = { '1': 'bc', '2': 'abged', '3': 'abgcd', '5': 'afgcd', '6': 'afgedc' };
  const digits = (w, s, y, dw, dh, str, c, d) => {
    for (let i = 0; i < str.length; i++) {
      const a = s + i * dw * 1.4, h = dh / 2;
      const m = { a: [0, dh, dw, dh], b: [dw, h, dw, dh], c: [dw, 0, dw, h], d: [0, 0, dw, 0], e: [0, 0, 0, h], f: [0, h, 0, dh], g: [0, h, dw, h] };
      for (const k of (SEG[str[i]] || '')) stroke(w, a + m[k][0], y + m[k][1], a + m[k][2], y + m[k][3], 0.05, c, d);
    }
  };
  // left banner
  bx(T, 0.05, 1.5, 3.8, 8.95, 0, 0.06, 'liso', 0xd5dcd8);
  q(T, 0.05, 1.5, 3.8, 6.45, 0.065, 'liso', 0x9cc3cf);
  q(T, 0.05, 1.5, 8.1, 8.95, 0.065, 'liso', 0xd9cf6a);
  const TE = 0x2f626e;
  [7.55, 7.15, 6.7].forEach((y, i) => q(T, 0.2, 1.35 - i * 0.1, y, y + 0.22, 0.07, 'liso', 0x7fb0ba));
  [6.15, 5.95, 5.75, 5.55].forEach((y, i) => q(T, 0.25 + (i % 2) * 0.12, 1.4, y, y + 0.09, 0.07, 'liso', TE));
  digits(T, 0.85, 5.05, 0.14, 0.3, '323', TE, 0.075);
  digits(T, 0.15, 4.6, 0.13, 0.3, '2651111', TE, 0.075);
  q(T, 0.2, 1.4, 4.2, 4.36, 0.07, 'liso', 0xe4ecec);

  // corner banner on the tower
  caja(15.3, 16.3, 3.65, 9.1, 0.9, 1.0, 'liso', 0x9fc0c4);
  pano('frente', 15.3, 16.3, 5.4, 6.9, 0.895, 'liso', 0xc3d0cc);
  aviso('frente', 15.33, 16.27, 8.3, 8.8, 0.89, 'aptosla26', {fondo: 0x9fc0c4, tinta: 0xe8efee});
  aviso('frente', 15.33, 16.27, 7.7, 8.25, 0.89, '323 265 1111', {fondo: 0x9fc0c4, tinta: 0x2f626e});
  aviso('frente', 15.33, 16.27, 7.0, 7.55, 0.89, 'Adquiere los ultimos estudios', {fondo: 0x9fc0c4, tinta: 0x2f626e});
  aviso('frente', 15.33, 16.27, 3.75, 4.25, 0.89, '740 98', {fondo: 0x9fc0c4, tinta: 0x2f626e});
  cuad([15.6, 4.3, 0.88], [16.28, 4.4, 0.88], [16.28, 5.3, 0.88], [16.1, 5.2, 0.88], 'liso', 0xd8dedb);
}
