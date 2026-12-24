export const medidas = { ancho: 34.4, fondo: 33.8, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe8e9eb, GR = 0x8e908d, GR2 = 0x7b7d7b, NG = 0x23272b, GRAN = 0x2b2d30, LOSA = 0x9b9b98;
  const VID = [0x7d7066, 0x65605b, 0x8a7a6a, 0x55565a, 0x746a62];
  const H = 15.9, HT = 15.2;
  const filas = [[4.8, 6.25], [7.5, 8.95], [10.2, 11.65], [12.9, 14.35]];

  // ---------- helpers for oblique walls (P -> Q is left to right seen from outside) ----------
  const muro = (P, Q) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const pt = (s, y, o) => [P[0] + ux * s + nx * o, y, P[1] + uz * s + nz * o];
    const q = (s0, s1, y0, y1, o, m, c) => cuad(pt(s0, y0, o), pt(s1, y0, o), pt(s1, y1, o), pt(s0, y1, o), m, c);
    const prisma = (s0, s1, y0, y1, o0, o1, m, c) => {
      q(s0, s1, y0, y1, o1, m, c);
      cuad(pt(s0, y0, o0), pt(s0, y0, o1), pt(s0, y1, o1), pt(s0, y1, o0), m, c);
      cuad(pt(s1, y0, o0), pt(s1, y0, o1), pt(s1, y1, o1), pt(s1, y1, o0), m, c);
      cuad(pt(s0, y1, o0), pt(s1, y1, o0), pt(s1, y1, o1), pt(s0, y1, o1), m, c);
    };
    const barra = (a, b, t, c) => {
      const p = pt(a[0], a[1], a[2]), r = pt(b[0], b[1], b[2]);
      cuad(p, r, [r[0], r[1] + t, r[2]], [p[0], p[1] + t, p[2]], 'metal', c);
    };
    // dark frame band with separate glass panes
    const vidrios = (s0, s1, y0, y1, panes, k) => {
      q(s0, s1, y0, y1, 0.03, 'metal', NG);
      panes.forEach((v, i) => q(v[0], v[1], y0 + 0.08, y1 - 0.08, 0.06, 'vidrio', VID[(i + k) % 5]));
      prisma(s0, s1, y0 - 0.05, y0 + 0.03, 0, 0.1, 'metal', NG);
    };
    return { L, pt, q, prisma, barra, vidrios };
  };

  // ribbon window on axis-aligned walls: wide pane + slim dark slat
  const cinta = (cara, a0, a1, y0, y1, p, n, k) => {
    const w = (a1 - a0) / n, sg = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = n === 1 ? a1 : a + w * 0.86;
      ventana(cara, a, b, y0, y1, p, { vidrio: VID[(i * 2 + k) % 5], marco: NG, grosor: 0.07, saliente: 0.05 });
      if (n > 1) pano(cara, b, a + w, y0, y1, p + sg * 0.03, 'metal', NG);
    }
  };

  // ---------- main volumes ----------
  caja(0.1, 31, 0, HT, 7.1, 25.2, 'liso', BL);
  caja(14.45, 31, 0, HT, 2.45, 7.1, 'liso', BL);
  caja(31, 34.4, 0, HT, 6.7, 33.4, 'liso', BL);
  caja(8.3, 31, 0, HT, 25.2, 33.4, 'liso', BL);

  const A = [11.7, 0], B = [4.19, 7.1], C = [14.45, 2.45];
  const F = [8.3, 29.2], E = [3.63, 25.2], G = [0.72, 33.4];
  // roofs of the oblique wedges
  cuad([A[0], HT, A[1]], [C[0], HT, C[1]], [14.45, HT, 7.1], [B[0], HT, B[1]], 'concreto', LOSA);
  cuad([E[0], HT, E[1]], [6, HT, 25.2], [8.3, HT, 25.2], [F[0], HT, F[1]], 'concreto', LOSA);
  cuad([F[0], HT, F[1]], [8.3, HT, 31.3], [8.3, HT, 33.4], [G[0], HT, G[1]], 'concreto', LOSA);

  // ---------- oblique entrance facade ----------
  const M = muro(B, A), L = M.L;
  const d0 = 2.1, d1 = 4.9, piso = 1.2, dint = 3.75;
  M.q(0, d0, 0, H, 0, 'liso', BL);
  M.q(d1, L, 0, H, 0, 'liso', BL);
  M.q(d0, d1, dint, H, 0, 'liso', BL);
  M.q(0, L, HT, H, -0.2, 'liso', BL);
  cuad(M.pt(0, H, 0), M.pt(L, H, 0), M.pt(L, H, -0.2), M.pt(0, H, -0.2), 'liso', BL);
  const e = L / 10;
  const panes = [[0.06, 1.3], [1.36, 1.62], [1.95, 2.22], [2.28, 4.42], [4.84, 7.05], [7.12, 7.5], [7.78, 9.92]]
    .map(v => [v[0] * e, v[1] * e]);
  filas.forEach((f, j) => M.vidrios(0.02, L - 0.02, f[0], f[1], panes, j));
  M.vidrios(7.8, 9.95, 2.3, 3.75, [[7.88, 8.85], [8.93, 9.87]], 1);

  // recessed lobby door
  const lado = s => cuad(M.pt(s, 0, 0), M.pt(s, 0, -0.9), M.pt(s, dint, -0.9), M.pt(s, dint, 0), 'liso', 0xcfd0d0);
  lado(d0); lado(d1);
  cuad(M.pt(d0, dint, 0), M.pt(d1, dint, 0), M.pt(d1, dint, -0.9), M.pt(d0, dint, -0.9), 'liso', 0xcfd0d0);
  cuad(M.pt(d0, piso, 0), M.pt(d1, piso, 0), M.pt(d1, piso, -0.9), M.pt(d0, piso, -0.9), 'liso', GRAN);
  M.q(d0, d1, 0, dint, -0.9, 'metal', NG);
  for (let i = 0; i < 4; i++) {
    const w = (d1 - d0) / 4;
    M.q(d0 + i * w + 0.05, d0 + (i + 1) * w - 0.05, piso + 0.08, 3.1, -0.86, 'vidrio', 0x33363a);
    M.q(d0 + i * w + 0.05, d0 + (i + 1) * w - 0.05, 3.18, dint - 0.06, -0.86, 'vidrio', 0x3d4044);
  }
  // black granite steps, side ramp cheeks and planters
  for (let i = 0; i < 6; i++) M.prisma(2.1, 7.1, 0.2 * i, 0.2 * (i + 1), 0, 1.35 - 0.21 * i, 'liso', i % 2 ? GRAN : 0x34363a);
  M.prisma(0.1, 2.05, 0, 1.15, 0, 0.7, 'liso', GRAN);
  M.prisma(7.15, 9.9, 0, 1.15, 0, 0.7, 'liso', GRAN);
  M.prisma(7.15, 7.45, 0, 1.35, 0, 1.35, 'liso', GRAN);
  // handrail
  [0.9, 0.5].forEach(h => M.barra([2.9, h, 1.3], [2.9, h + 1.15, 0.05], 0.05, 0xb5b8ba));
  [[1.25, 0], [0.7, 0.6], [0.1, 1.15]].forEach(v =>
    M.prisma(2.88, 2.93, v[1], v[1] + 0.98, v[0] - 0.03, v[0] + 0.02, 'metal', 0xb5b8ba));

  // black space-frame canopy
  const c0 = 1.2, c1 = 7.7, ya = 4.5, yb = 3.95, sal = 1.4;
  cuad(M.pt(c0, ya + 0.04, 0), M.pt(c1, ya + 0.04, 0), M.pt(c1, ya + 0.04, sal), M.pt(c0, ya + 0.04, sal), 'vidrio', 0x4a4f54);
  [0.02, 0.7, sal].forEach(o => M.barra([c0, ya - 0.04, o], [c1, ya - 0.04, o], 0.08, NG));
  [0.05, 0.75].forEach(o => M.barra([c0 + 0.6, yb, o], [c1 - 0.6, yb, o], 0.07, NG));
  const nc = 9, wc = (c1 - c0) / nc;
  for (let i = 0; i <= nc; i++) M.barra([c0 + i * wc, ya - 0.04, 0], [c0 + i * wc, ya - 0.04, sal], 0.08, NG);
  for (let i = 0; i < nc; i++) {
    const s = c0 + i * wc, m = Math.min(c1 - 0.6, Math.max(c0 + 0.6, s + wc / 2));
    M.barra([s, ya - 0.03, sal], [m, yb, 0.75], 0.06, NG);
    M.barra([m, yb, 0.75], [s + wc, ya - 0.03, sal], 0.06, NG);
    M.barra([s, ya - 0.03, 0.7], [m, yb, 0.05], 0.06, NG);
    M.barra([m, yb, 0.05], [s + wc, ya - 0.03, 0.7], 0.06, NG);
    M.barra([m, yb, 0], [m, yb, 0.78], 0.06, NG);
  }

  // lettering on the oblique wall: EDIFICIO G
  const seg = {
    E: ['l', 't', 'm', 'b'], D: ['l', 't', 'b', 'r'], I: ['l'], F: ['l', 't', 'm'],
    C: ['l', 't', 'b'], O: ['l', 't', 'b', 'r'], G: ['l', 't', 'b', 'k', 'h']
  };
  let sx = 5.1;
  'EDIFICIO G'.split('').forEach(ch => {
    const w = ch === 'I' ? 0.04 : 0.19, y = 3.2, h = 0.27, t = 0.04;
    (seg[ch] || []).forEach(g => {
      const r = g === 'l' ? [0, t, 0, h] : g === 'r' ? [w - t, w, 0, h] : g === 't' ? [0, w, h - t, h]
        : g === 'b' ? [0, w, 0, t] : g === 'm' ? [0, w * 0.85, h / 2 - t / 2, h / 2 + t / 2]
        : g === 'k' ? [w - t, w, 0, h / 2] : [w / 2, w, h / 2 - t / 2, h / 2 + t / 2];
      M.q(sx + r[0], sx + r[1], y + r[2], y + r[3], 0.03, 'metal', NG);
    });
    sx += ch === ' ' ? 0.16 : w + 0.065;
  });
  M.q(5.5, 6.9, 2.98, 3.06, 0.03, 'metal', 0x55585b);

  // terrace railing on the oblique parapet
  M.barra([2.0, H + 0.4, -0.1], [L - 0.2, H + 0.4, -0.1], 0.05, NG);
  M.barra([2.0, H + 0.2, -0.1], [L - 0.2, H + 0.2, -0.1], 0.03, NG);
  for (let i = 0; i <= 7; i++) {
    const s = 2.0 + i * (L - 2.25) / 7;
    M.q(s, s + 0.05, H - 0.05, H + 0.42, -0.1, 'metal', NG);
  }

  // ---------- blank grey oblique wall between entrance facade and front ----------
  const K = muro(A, C);
  K.q(0, K.L, 0, H, 0, 'concreto', GR);
  K.q(0, K.L, HT, H, -0.2, 'concreto', GR);
  cuad(K.pt(0, H, 0), K.pt(K.L, H, 0), K.pt(K.L, H, -0.2), K.pt(0, H, -0.2), 'concreto', GR);
  [4.5, 7.2, 9.9, 12.6].forEach(y => K.q(0, K.L, y, y + 0.03, 0.01, 'liso', GR2));

  // ---------- main street front ----------
  filas.forEach((f, j) => {
    cinta('frente', 14.6, 30.95, f[0], f[1], 2.45, 6, j);
    cinta('der', 2.5, 4.25, f[0], f[1], 31, 1, j + 1);
    cinta('frente', 31.5, 34.2, f[0], f[1], 6.7, 2, j + 2);
  });
  cinta('frente', 15, 30.6, 2.3, 3.8, 2.45, 6, 2);
  // glazed top floor flush with the front, under a thin dark roof
  caja(14.45, 31, HT, 16.95, 2.45, 9, 'liso', BL);
  cinta('frente', 14.55, 30.95, 15.45, 16.9, 2.45, 7, 1);
  cinta('der', 2.5, 4.25, 15.45, 16.9, 31, 1, 0);
  ventana('izq', 2.7, 6.6, 15.5, 16.85, 14.45, { vidrio: VID[1], marco: NG, nx: 3, ny: 1 });
  caja(14.4, 31.1, 16.95, 17.12, 2.36, 9, 'metal', 0x3a3d40);
  // right grey pillar
  caja(30.5, 31.12, 0, 17.5, 4.3, 6.75, 'concreto', GR);
  // low terrace volume at the right end
  caja(31, 34.4, 0, 4.35, 2.7, 6.7, 'liso', BL);
  cinta('frente', 31.4, 34.1, 2.0, 3.4, 2.7, 2, 0);
  baranda('frente', 31.1, 34.35, 4.35, 2.8, { alto: 0.95, color: NG, cada: 0.2 });
  baranda('der', 2.8, 6.65, 4.35, 34.3, { alto: 0.95, color: NG, cada: 0.2 });

  // ---------- left street facade ----------
  filas.forEach((f, j) => {
    cinta('izq', 7.15, 25.0, f[0], f[1], 0.1, 7, j);
    cinta('frente', 0.15, 1.88, f[0], f[1], 7.1, 1, j + 3);
  });
  cinta('izq', 7.15, 25.0, 2.3, 3.75, 0.1, 7, 3);
  cinta('frente', 0.15, 1.88, 2.3, 3.75, 7.1, 1, 1);
  // tall grey corner pillar
  caja(1.9, 4.19, 0, 18.4, 6.99, 7.7, 'concreto', GR);
  [4.5, 7.2, 9.9, 12.6, 15.3].forEach(y => pano('frente', 1.9, 4.19, y, y + 0.03, 6.98, 'liso', GR2));

  // ---------- corner penthouse ----------
  const T = 17.9, s1 = 1.9, Pq = M.pt(s1, 0, 0);
  caja(0.1, Pq[0], HT, 17.2, 7.1, 15.4, 'liso', BL);
  caja(0.1, Pq[0], 17.2, T, 7.1, 15.4, 'concreto', GR);
  M.q(0, s1, H, T, 0, 'concreto', GR);
  M.q(0.05, s1 - 0.1, 15.75, 17.1, 0.03, 'metal', NG);
  M.q(0.12, 1.25, 15.83, 17.02, 0.06, 'vidrio', VID[3]);
  M.q(1.32, s1 - 0.17, 15.83, 17.02, 0.06, 'vidrio', VID[1]);
  cuad([Pq[0], HT, Pq[2]], [Pq[0], HT, 7.1], [Pq[0], T, 7.1], [Pq[0], T, Pq[2]], 'liso', BL);
  cuad([B[0], T, B[1]], [4.9, T, 7.1], [Pq[0], T, 7.1], [Pq[0], T, Pq[2]], 'concreto', LOSA);
  ventana('izq', 7.9, 11.1, 15.75, 17.2, 0.1, { vidrio: VID[0], marco: NG, grosor: 0.09 });
  ventana('izq', 11.4, 14.7, 15.75, 17.2, 0.1, { vidrio: VID[4], marco: NG, grosor: 0.09 });
  caja(0.1, 1.3, T, 18.3, 14.5, 15.4, 'concreto', GR);
  // small dark glazed box beside it
  caja(0.35, Pq[0], HT, 17.0, 15.4, 17.9, 'liso', BL);
  caja(0.25, Pq[0], 17.0, 17.12, 15.4, 18.0, 'metal', NG);
  ventana('izq', 15.5, 17.85, 15.4, 16.95, 0.35, { vidrio: VID[3], marco: NG, nx: 2, ny: 1 });
  ventana('fondo', 0.45, 3.4, 15.4, 16.95, 17.9, { vidrio: VID[3], marco: NG, nx: 2, ny: 1 });

  // ---------- set-back top floor and roof ----------
  caja(Pq[0], 31, HT, 17.4, 9, 22, 'liso', BL);
  caja(Pq[0], 31, 17.4, 17.6, 9, 22.1, 'concreto', GR);
  cinta('frente', 6.2, 14.2, 15.5, 17.0, 9, 3, 0);
  cinta('fondo', 6.5, 30.5, 15.5, 17.0, 22, 7, 2);
  caja(17, 21, 17.6, 19, 13, 17, 'concreto', GR);
  caja(24, 25.2, 17.6, 18.4, 14, 15.2, 'concreto', GR2);
  techo(5.8, 31, 22.2, 33.2, HT + 0.02, 'concreto', LOSA);
  techo(0.3, 5.7, 18.1, 25, HT + 0.02, 'concreto', LOSA);
  techo(31.05, 34.2, 6.9, 33.2, HT + 0.02, 'concreto', LOSA);
  // antenna
  caja(3.0, 3.07, 18.4, 21.6, 7.3, 7.37, 'metal', 0x8b8f92);
  caja(2.85, 3.22, 21.4, 21.44, 7.32, 7.35, 'metal', 0x8b8f92);

  // parapets
  caja(0.1, 0.3, HT, H, 17.9, 25.2, 'liso', BL);
  caja(0.3, 3.63, HT, H, 25.0, 25.2, 'liso', BL);
  caja(1.1, 34.4, HT, H, 33.2, 33.4, 'liso', BL);
  caja(34.2, 34.4, HT, H, 6.7, 33.2, 'liso', BL);
  caja(31.12, 34.2, HT, H, 6.7, 6.9, 'liso', BL);

  // ---------- rear-left oblique walls ----------
  const N = muro(G, F);
  N.q(0, N.L, 0, H, 0, 'liso', BL);
  filas.forEach((f, j) => N.vidrios(0.3, N.L - 1.3, f[0], f[1],
    [[0.38, 2.3], [2.4, 2.8], [3.1, 5.1], [5.4, N.L - 1.38]], j + 2));
  N.vidrios(0.3, N.L - 1.3, 2.3, 3.75, [[0.38, 2.6], [2.9, 5.1], [5.4, N.L - 1.38]], 1);
  const R = muro(F, E);
  R.q(0, R.L, 0, H, 0, 'concreto', GR);

  // ---------- back and right side ----------
  [[2.0, 3.45]].concat(filas).forEach((f, j) => {
    cinta('fondo', 2, 33.4, f[0], f[1], 33.4, 9, j);
    ventana('der', 12, 14.4, f[0], f[1], 34.4, { vidrio: VID[j % 5], marco: NG, nx: 2, ny: 1 });
    ventana('der', 24, 26.4, f[0], f[1], 34.4, { vidrio: VID[(j + 2) % 5], marco: NG, nx: 2, ny: 1 });
  });
}
