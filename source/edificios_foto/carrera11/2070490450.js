export const medidas = { ancho: 12, fondo: 17.8, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0xa25d41, ST = 0xd3c4a0, WH = 0xe9e7e0, GL = 0x5f7078, GR = 0x8d9090, DK = 0x3b3d3f, IV = 0x4a6330;
  const TJ = [0xa8583f, 0x9c4f38, 0xb3654a, 0x8f4833];
  const E = 6.85;

  // ---------- helpers ----------
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const up = (p, h) => [p[0], p[1] + h, p[2]];
  const len = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
  // tiled roof face: a-b is the lower edge, d-c the upper edge
  function tejas(a, b, c, d, rows) {
    const T = (t) => 0.012 + t * 0.973;
    cuad(mix(a, d, T(0)), mix(b, c, T(0)), mix(b, c, T(1)), mix(a, d, T(1)), 'liso', 0x8a4632);
    for (let i = 0; i < rows; i++) {
      const t0 = T(i / rows), t1 = T((i + 1) / rows);
      const l0 = mix(a, d, t0), r0 = mix(b, c, t0), l1 = mix(a, d, t1), r1 = mix(b, c, t1);
      const n = Math.max(1, Math.round(Math.max(len(l0, r0), len(l1, r1)) / 0.45));
      for (let j = 0; j < n; j++) {
        cuad(up(mix(l0, r0, j / n), 0.07), up(mix(l0, r0, (j + 1) / n), 0.07),
          up(mix(l1, r1, (j + 1) / n), 0.02), up(mix(l1, r1, j / n), 0.02),
          'liso', TJ[(i * 7 + j * 5 + i * j) % 4]);
      }
    }
  }
  // ridge / hip cap
  function cumbrera(p, q) {
    const dx = q[0] - p[0], dz = q[2] - p[2], L = Math.hypot(dx, dz), w = 0.13;
    const ox = -dz / L * w, oz = dx / L * w;
    for (const s of [-1, 1]) {
      cuad(up(p, 0.14), up(q, 0.14),
        [q[0] + ox * s, q[1] + 0.03, q[2] + oz * s], [p[0] + ox * s, p[1] + 0.03, p[2] + oz * s], 'liso', 0xa35a42);
    }
  }
  // oblique wall from A to B (left to right seen from outside); returns a box maker on it
  function muro(A, B) {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const P = (t, y, o) => [A[0] + dx * t + dz * o, y, A[1] + dz * t - dx * o];
    const ob = (t0, t1, y0, y1, o0, o1, m, c) => {
      cuad(P(t0, y0, o1), P(t1, y0, o1), P(t1, y1, o1), P(t0, y1, o1), m, c);
      cuad(P(t0, y0, o0), P(t0, y0, o1), P(t0, y1, o1), P(t0, y1, o0), m, c);
      cuad(P(t1, y0, o1), P(t1, y0, o0), P(t1, y1, o0), P(t1, y1, o1), m, c);
      cuad(P(t0, y1, o1), P(t1, y1, o1), P(t1, y1, o0), P(t0, y1, o0), m, c);
      cuad(P(t0, y0, o0), P(t1, y0, o0), P(t1, y0, o1), P(t0, y0, o1), m, c);
    };
    const flat = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    const win = (t0, t1, y0, y1, nx, ny) => {
      flat(t0, t1, y0, y1, 0.02, 'vidrio', GL);
      const g = 0.045;
      flat(t0, t1, y0, y0 + g, 0.04, 'liso', WH);
      flat(t0, t1, y1 - g, y1, 0.04, 'liso', WH);
      flat(t0, t0 + g, y0, y1, 0.04, 'liso', WH);
      flat(t1 - g, t1, y0, y1, 0.04, 'liso', WH);
      for (let i = 1; i < nx; i++) { const t = t0 + (t1 - t0) * i / nx; flat(t - 0.015, t + 0.015, y0, y1, 0.04, 'liso', WH); }
      for (let i = 1; i < ny; i++) { const y = y0 + (y1 - y0) * i / ny; flat(t0, t1, y - 0.015, y + 0.015, 0.04, 'liso', WH); }
    };
    return { L, ob, flat, win };
  }

  // ---------- front volume ----------
  caja(0.6, 7.1, 0, E, 0.2, 8.9, 'ladrillo', BR);
  caja(7.1, 8.6, 0, E, 2.0, 8.9, 'ladrillo', BR);
  const ch = muro([7.1, 0.2], [8.6, 2.0]);
  ch.flat(0, ch.L, 0, E, 0, 'ladrillo', BR);

  // front stone window strip
  caja(5.05, 6.1, 1.0, 6.45, 0.12, 0.2, 'concreto', ST);
  caja(4.98, 6.17, 0.9, 1.02, 0.06, 0.2, 'concreto', ST);
  const wf = { vidrio: GL, marco: WH, grosor: 0.05, saliente: 0.04 };
  ventana('frente', 5.27, 5.88, 5.85, 6.27, 0.12, { ...wf, nx: 2, ny: 2 });
  ventana('frente', 5.27, 5.88, 4.65, 5.65, 0.12, { ...wf, nx: 2, ny: 2 });
  pano('frente', 5.27, 5.88, 3.4, 4.42, 0.105, 'ladrillo', BR);
  ventana('frente', 5.27, 5.88, 2.72, 3.17, 0.12, { ...wf, nx: 3, ny: 2 });
  ventana('frente', 5.27, 5.88, 1.25, 2.52, 0.12, { ...wf, nx: 2, ny: 3 });

  // chamfer stone frame, two columns
  const c0 = 0.24, c1 = 2.02, cm = (c0 + c1) / 2;
  for (const [a, b] of [[c0, c0 + 0.2], [cm - 0.1, cm + 0.1], [c1 - 0.2, c1]])
    ch.ob(a, b, 1.0, 6.5, -0.02, 0.065, 'concreto', ST);
  for (const [a, b] of [[c0 + 0.2, cm - 0.1], [cm + 0.1, c1 - 0.2]]) {
    for (const [y0, y1] of [[1.0, 1.25], [2.52, 2.72], [3.17, 3.4], [4.42, 4.65], [5.65, 5.85], [6.3, 6.5]])
      ch.ob(a, b, y0, y1, -0.02, 0.06, 'concreto', ST);
    ch.win(a, b, 5.85, 6.3, 2, 2);
    ch.win(a, b, 4.65, 5.65, 2, 2);
    ch.win(a, b, 2.72, 3.17, 2, 2);
    ch.win(a, b, 1.25, 2.52, 2, 3);
  }

  // right side windows of the front volume
  caja(8.6, 8.66, 1.0, 6.5, 2.45, 3.95, 'concreto', ST);
  for (const [z0, z1] of [[2.62, 3.12], [3.28, 3.78]]) {
    ventana('der', z0, z1, 5.85, 6.3, 8.66, { ...wf, nx: 2, ny: 2 });
    ventana('der', z0, z1, 4.65, 5.65, 8.66, { ...wf, nx: 2, ny: 2 });
    pano('der', z0, z1, 3.4, 4.42, 8.675, 'ladrillo', BR);
    ventana('der', z0, z1, 1.25, 3.17, 8.66, { ...wf, nx: 2, ny: 4 });
  }

  // white gutters and downpipes
  caja(0.5, 7.12, E - 0.13, E + 0.04, 0.06, 0.2, 'liso', WH);
  ch.ob(0, ch.L, E - 0.13, E + 0.04, -0.02, 0.075, 'liso', WH);
  caja(8.6, 8.7, E - 0.13, E + 0.04, 2.0, 7.7, 'liso', WH);
  caja(0.5, 0.6, E - 0.13, E + 0.04, 0.06, 3.3, 'liso', WH);
  caja(0.72, 0.83, 0, E - 0.1, 0.1, 0.2, 'liso', WH);
  caja(4.15, 4.26, 0, E - 0.1, 0.1, 0.2, 'liso', WH);
  caja(7.0, 7.11, 0, E - 0.1, 0.1, 0.2, 'liso', WH);
  caja(8.6, 8.69, 0, E - 0.1, 2.08, 2.18, 'liso', WH);

  // ---------- main hipped roof ----------
  const P1 = [0.5, E, 0.06], P2 = [7.13, E, 0.1], P3 = [8.7, E, 1.95], P4 = [8.7, E, 8.9], P5 = [0.5, E, 8.9];
  const R1 = [5.6, 10.4, 4.3], R2 = [5.6, 10.4, 6.2];
  tejas(P1, P2, R1, R1, 14);
  tejas(P2, P3, R1, R1, 14);
  tejas(P3, P4, R2, R1, 14);
  tejas(P4, P5, R2, R2, 10);
  tejas(P5, P1, R1, R2, 14);
  cumbrera(P1, R1); cumbrera(P2, R1); cumbrera(P3, R1);
  cumbrera(P4, R2); cumbrera(P5, R2); cumbrera(R1, R2);
  caja(5.48, 5.72, 10.25, 10.58, 4.18, 4.42, 'liso', 0xa35a42);

  // dormer on the right slope
  caja(6.4, 7.9, 7.6, 8.85, 3.6, 5.1, 'liso', 0xb9b4a2);
  caja(6.35, 8.02, 8.85, 8.95, 3.5, 5.2, 'liso', GR);
  ventana('der', 3.7, 5.0, 7.9, 8.75, 7.9, { vidrio: GL, marco: WH, nx: 2, ny: 1 });

  // ---------- front chimney ----------
  caja(2.3, 3.75, 0, 6.45, -0.1, 0.2, 'ladrillo', BR2);
  caja(2.38, 3.67, 6.45, 6.6, -0.1, 0.3, 'ladrillo', BR2);
  caja(2.47, 3.58, 6.6, 8.6, -0.1, 0.75, 'ladrillo', BR2);
  caja(2.4, 3.65, 8.45, 8.62, -0.17, 0.82, 'ladrillo', BR);
  caja(2.34, 3.71, 8.62, 8.85, -0.23, 0.88, 'ladrillo', BR2);
  caja(2.5, 3.55, 8.85, 9.05, -0.07, 0.72, 'ladrillo', BR);
  for (const x of [2.6, 3.39]) for (const z of [0.0, 0.6]) caja(x, x + 0.06, 9.05, 9.24, z, z + 0.06, 'metal', DK);
  caja(2.4, 3.65, 9.23, 9.3, -0.17, 0.82, 'metal', DK);

  // ---------- right chimney ----------
  caja(8.55, 9.2, 0, 7.8, 4.5, 5.3, 'ladrillo', BR2);
  caja(8.49, 9.26, 7.8, 7.95, 4.44, 5.36, 'ladrillo', BR);
  caja(8.43, 9.32, 7.95, 8.15, 4.38, 5.42, 'ladrillo', BR2);
  caja(8.6, 9.15, 8.15, 8.3, 4.55, 5.25, 'concreto', 0x77695c);

  // white glazed bay on the right side
  caja(8.6, 9.4, 3.6, 5.75, 5.6, 7.3, 'liso', 0xc9ccc8);
  ventana('der', 5.7, 7.2, 4.2, 5.6, 9.4, { vidrio: GL, marco: WH, nx: 3, ny: 3 });
  ventana('frente', 8.7, 9.32, 4.2, 5.6, 5.6, { vidrio: GL, marco: WH, nx: 2, ny: 3 });
  cuad([9.46, 5.75, 5.52], [9.46, 5.75, 7.38], [8.6, 6.3, 7.38], [8.6, 6.3, 5.52], 'metal', GR);
  cuad([9.46, 5.75, 5.52], [8.6, 6.3, 5.52], [8.6, 5.75, 5.52], [9.0, 5.75, 5.52], 'metal', GR);

  // ---------- garden wall and low patio cover ----------
  caja(8.6, 11.95, 0, 3.2, 2.05, 2.35, 'ladrillo', BR);
  caja(8.6, 11.97, 3.2, 3.3, 2.03, 2.4, 'ladrillo', BR2);
  caja(11.7, 11.95, 0, 3.2, 2.35, 7.7, 'ladrillo', BR);
  caja(8.6, 11.7, 2.6, 2.72, 2.35, 7.7, 'metal', 0x5b5a58);
  for (let i = 0; i < 11; i++) {
    const x = 8.75 + i * 0.285, h = 0.25 + ((i * 5) % 7) * 0.09;
    caja(x, x + 0.3, 3.25 - h, 3.36 + ((i * 3) % 4) * 0.04, 2.02, 2.42, 'concreto', i % 2 ? IV : 0x56703a);
  }

  // ---------- left gable ----------
  const zg0 = 3.3, zg1 = 8.9, zp = 6.1, yp = 9.4, xe = 4.18;
  cuad([0.6, yp, zp], [0.6, E, zg0], [0.6, E, zp], [0.6, E, zg1], 'ladrillo', BR);
  const K = [0.5, yp, zp], KE = [xe, yp, zp], G0 = [0.5, E, zg0], G1 = [0.5, E, zg1];
  tejas(G0, G0, KE, K, 9);
  tejas(G1, G1, K, KE, 9);
  cumbrera(K, KE);
  for (const G of [G0, G1]) {
    cuad(up(G, -0.2), up(K, -0.2), up(K, 0.14), up(G, 0.14), 'liso', WH);
    cuad(up(G, 0.14), up(K, 0.14), [0.72, yp + 0.14, zp], [0.72, E + 0.14, G[2]], 'liso', WH);
    cuad(up(G, -0.2), up(K, -0.2), [0.62, yp - 0.2, zp], [0.62, E - 0.2, G[2]], 'liso', WH);
  }
  caja(0.48, 0.74, yp - 0.15, yp + 0.24, zp - 0.14, zp + 0.14, 'liso', WH);
  caja(0.5, 0.6, E - 0.25, E + 0.1, 8.62, 8.9, 'liso', WH);

  // gable windows
  caja(0.54, 0.6, 7.2, 8.45, 5.45, 6.75, 'concreto', ST);
  ventana('izq', 5.55, 6.65, 7.3, 8.35, 0.54, { ...wf, nx: 3, ny: 2 });
  for (const [y0, y1] of [[3.95, 6.3], [0.8, 3.0]]) {
    caja(0.53, 0.6, y0, y1, 4.25, 7.75, 'concreto', ST);
    caja(0.48, 0.6, y0 - 0.1, y0, 4.18, 7.82, 'concreto', ST);
    const ym = y0 + (y1 - y0) * 0.64;
    for (let i = 0; i < 3; i++) {
      const z = 4.42 + i * 1.09;
      ventana('izq', z, z + 0.96, y0 + 0.12, ym - 0.07, 0.53, { ...wf, nx: 2, ny: 2 });
      ventana('izq', z, z + 0.96, ym + 0.07, y1 - 0.13, 0.53, { ...wf, nx: 2, ny: 1 });
    }
  }
  // banners
  caja(0.52, 0.6, 3.6, 6.5, 7.98, 8.55, 'liso', 0xe6e6e8);
  aviso('izq', 7.98, 8.55, 3.6, 6.5, 0.505, 'Bogotá Auctions', { fondo: 0xe6e6e8, tinta: 0x2a2d3a });
  caja(0.55, 0.6, 3.6, 6.4, 3.4, 3.95, 'liso', 0x33383a);
  aviso('izq', 3.4, 3.95, 3.6, 6.4, 0.535, 'Bogotá Auctions', { fondo: 0x33383a, tinta: 0xe8e8e8 });

  // ---------- rear wing ----------
  const Y = 5.9, ZR = 12.4, YR = 8.6;
  caja(1.4, 11.95, 0, Y, 8.9, 17.1, 'ladrillo', BR);
  caja(8.6, 11.95, 0, Y, 7.7, 8.9, 'ladrillo', BR);
  for (const x of [1.4, 11.95])
    cuad([x, YR, ZR], [x, Y, 7.7], [x, Y, ZR], [x, Y, 17.1], 'ladrillo', BR);
  const yv = Y + (YR - Y) * (8.9 - 7.7) / (ZR - 7.7);
  tejas([8.6, Y, 7.62], [11.97, Y, 7.62], [11.97, YR, ZR], [8.6, YR, ZR], 12);
  tejas([1.3, yv, 8.9], [8.6, yv, 8.9], [8.6, YR, ZR], [1.3, YR, ZR], 9);
  tejas([11.97, Y, 17.18], [1.3, Y, 17.18], [1.3, YR, ZR], [11.97, YR, ZR], 9);
  cumbrera([1.3, YR, ZR], [11.97, YR, ZR]);
  for (const [z0, y0] of [[8.9, yv], [17.15, Y]]) {
    cuad([1.29, y0 - 0.15, z0], [1.29, YR - 0.15, ZR], [1.29, YR + 0.13, ZR], [1.29, y0 + 0.13, z0], 'liso', WH);
    cuad([1.29, y0 - 0.15, z0], [1.29, YR - 0.15, ZR], [1.41, YR - 0.15, ZR], [1.41, y0 - 0.15, z0], 'liso', WH);
  }
  caja(8.7, 11.97, Y - 0.12, Y + 0.04, 7.58, 7.7, 'liso', WH);
  caja(1.3, 11.97, Y - 0.12, Y + 0.04, 17.1, 17.18, 'liso', WH);
  caja(9.6, 9.7, 2.6, Y - 0.1, 7.6, 7.7, 'liso', WH);

  // front-facing windows of the rear wing
  caja(10.0, 11.7, 3.75, 5.75, 7.64, 7.7, 'liso', WH);
  for (let i = 0; i < 3; i++) {
    const x = 10.1 + i * 0.51;
    ventana('frente', x, x + 0.48, 3.9, 5.05, 7.64, { ...wf, nx: 1, ny: 2 });
    ventana('frente', x, x + 0.48, 5.12, 5.65, 7.64, { ...wf, nx: 2, ny: 2 });
  }
  ventana('frente', 9.7, 11.4, 0.1, 2.4, 7.7, { vidrio: GL, marco: WH, nx: 3, ny: 3 });

  // back facade
  rejilla(1.8, 11.6, 0.6, 5.7, 4, 2, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2, b = y0 + 0.45;
    caja(m - 0.75, m + 0.75, b - 0.12, b + 1.72, 17.1, 17.14, 'concreto', ST);
    ventana('fondo', m - 0.62, m + 0.62, b, b + 1.6, 17.14, { ...wf, saliente: 0.03, nx: 3, ny: 3 });
  });

  // ---------- crenellated stone bay (left side) ----------
  caja(0.55, 1.4, 0, 6.3, 10.2, 12.3, 'concreto', ST);
  const b1 = muro([1.4, 13.15], [0.55, 12.3]), b2 = muro([0.55, 10.2], [1.4, 8.95]);
  cuad([1.4, 6.3, 8.95], [0.55, 6.3, 10.2], [0.55, 6.3, 12.3], [1.4, 6.3, 13.15], 'concreto', 0xb9ad92);
  for (const b of [b1, b2]) {
    b.flat(0, b.L, 0, 6.3, 0, 'concreto', ST);
    for (const y of [3.1, 5.85]) b.ob(0, b.L, y, y + 0.16, -0.02, 0.05, 'concreto', WH);
    b.ob(0, b.L, 6.25, 6.5, -0.2, 0.03, 'concreto', WH);
    b.ob(b.L * 0.3, b.L * 0.7, 6.5, 6.85, -0.2, 0.03, 'concreto', WH);
    for (const [y0, y1, y2, y3] of [[3.75, 4.85, 4.98, 5.6], [0.9, 2.1, 2.23, 2.85]]) {
      b.win(0.22, b.L - 0.22, y0, y1, 2, 2);
      b.win(0.22, b.L - 0.22, y2, y3, 2, 2);
    }
  }
  for (const y of [3.1, 5.85]) caja(0.5, 0.6, y, y + 0.16, 10.2, 12.3, 'concreto', WH);
  caja(0.52, 0.75, 6.25, 6.5, 10.15, 12.33, 'concreto', WH);
  for (const z of [10.15, 11.0, 11.88]) caja(0.52, 0.75, 6.5, 6.85, z, z + 0.45, 'concreto', WH);
  for (let i = 0; i < 2; i++) {
    const z = 10.36 + i * 0.94;
    for (const [y0, y1, y2, y3] of [[3.75, 4.85, 4.98, 5.6], [0.9, 2.1, 2.23, 2.85]]) {
      ventana('izq', z, z + 0.84, y0, y1, 0.55, { ...wf, nx: 2, ny: 2 });
      ventana('izq', z, z + 0.84, y2, y3, 0.55, { ...wf, nx: 2, ny: 2 });
    }
  }

  // low rear-left annex and the window above it
  caja(0.45, 1.4, 0, 3.1, 13.3, 17.1, 'ladrillo', BR);
  caja(0.4, 1.4, 3.1, 3.25, 13.25, 17.15, 'concreto', WH);
  ventana('izq', 14.1, 16.3, 0.95, 2.6, 0.45, { ...wf, nx: 4, ny: 2 });
  caja(1.34, 1.4, 3.8, 5.6, 14.1, 16.3, 'concreto', ST);
  ventana('izq', 14.25, 16.15, 3.95, 5.45, 1.34, { ...wf, nx: 4, ny: 2 });
  caja(1.3, 1.4, 3.2, 6.2, 13.2, 13.3, 'liso', WH);
}
