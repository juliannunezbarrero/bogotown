export const medidas = { ancho: 23.2, fondo: 31.3, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5694e, BRD = 0x7f4937, RED = 0x9c2630, REDD = 0x6f1820, COP = 0xc9c6c0;
  const GOLD = 0xa8955c, GOLDD = 0x7d6d3e, GLASS = 0x2b343a, WH = 0xe9e9e6, ROOF = 0x85827c;

  // ---- oblique planes: a = along the wall, y = height, d = outward distance ----
  const mk = (ox, oz, ux, uz, nx, nz) => (a, y, d) => [ox + ux * a + nx * d, y, oz + uz * a + nz * d];
  const F = mk(0.4285, 8.838, 0.93096, -0.36508, -0.36508, -0.93096); // main facade, 21.7 m
  const R = mk(20.631, 0.916, 0.2151, 0.9766, 0.9766, -0.2151);       // right side, 11.24 m
  const L = 21.7, LR = 11.24;

  const q = (M, a0, a1, y0, y1, d, mat, col) =>
    cuad(M(a0, y0, d), M(a1, y0, d), M(a1, y1, d), M(a0, y1, d), mat, col);
  const flat = (M, a0, a1, y, d0, d1, mat, col) =>
    cuad(M(a0, y, d0), M(a1, y, d0), M(a1, y, d1), M(a0, y, d1), mat, col);
  const b = (M, a0, a1, y0, y1, d0, d1, mat, col) => {
    q(M, a0, a1, y0, y1, d1, mat, col);
    q(M, a0, a1, y0, y1, d0, mat, col);
    flat(M, a0, a1, y0, d0, d1, mat, col);
    flat(M, a0, a1, y1, d0, d1, mat, col);
    for (const a of [a0, a1]) cuad(M(a, y0, d0), M(a, y0, d1), M(a, y1, d1), M(a, y1, d0), mat, col);
  };
  const grid = (M, a0, a1, y0, y1, nx, ny, d, col, t) => {
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0 - t) * i / nx;
      q(M, a, a + t, y0, y1, d, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - t) * j / ny;
      q(M, a0, a1, y, y + t, d + 0.004, 'metal', col);
    }
  };
  const disc = (M, s, y, rs, ry, d, col, half) => {
    const n = half ? 5 : 10, t0 = half ? 0 : -Math.PI / 2;
    for (let i = 0; i < n; i++) {
      const t = t0 + (Math.PI / 2 - t0) * i / n, u = t0 + (Math.PI / 2 - t0) * (i + 1) / n;
      const w = Math.max(0.01, rs * Math.cos(t)), v = Math.max(0.01, rs * Math.cos(u));
      cuad(M(s - w, y + ry * Math.sin(t), d), M(s + w, y + ry * Math.sin(t), d),
           M(s + v, y + ry * Math.sin(u), d), M(s - v, y + ry * Math.sin(u), d), 'liso', col);
    }
  };

  // ---- stroke lettering for the oblique facade ----
  const G = {
    A: '002440 1131', B: '000434433202 32413000', C: '441403011040', D: '00043443413000',
    E: '44040040 0232', F: '440400 0232', G: '4414030110404222', H: '0004 4044 0242', I: '2024',
    J: '4441301001', L: '040040', M: '0004224440', N: '00044044', O: '103041433414030110',
    P: '000434433202', R: '000434433202 2240', S: '4414031232413000', T: '0444 2420',
    U: '040110304144', V: '042044', Y: '042244 2220', Z: '04440040'
  };
  const text = (M, str, a0, a1, y0, y1, d, col, th) => {
    const w = (a1 - a0) / str.length, gw = w * 0.72, h = y1 - y0;
    for (let i = 0; i < str.length; i++) {
      const g = G[str[i]];
      if (!g) continue;
      const x0 = a0 + i * w + w * 0.14;
      for (const pl of g.split(' ')) {
        for (let k = 0; k + 3 < pl.length; k += 2) {
          const ax = x0 + gw * Number(pl[k]) / 4, ay = y0 + h * Number(pl[k + 1]) / 4;
          const bx = x0 + gw * Number(pl[k + 2]) / 4, by = y0 + h * Number(pl[k + 3]) / 4;
          const len = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const ex = (bx - ax) / len * th / 2, ey = (by - ay) / len * th / 2;
          cuad(M(ax - ex - ey, ay - ey + ex, d), M(bx + ex - ey, by + ey + ex, d),
               M(bx + ex + ey, by + ey - ex, d), M(ax - ex + ey, ay - ey - ex, d), 'liso', col);
        }
      }
    }
  };
  const board = (M, a0, a1, y0, y1, col, edge) => {
    b(M, a0, a1, y0, y1, -0.02, 0.12, 'liso', edge);
    q(M, a0 + 0.04, a1 - 0.04, y0 + 0.04, y1 - 0.04, 0.135, 'liso', col);
  };
  const shutter = (M, a0, a1, y0, y1, d) => {
    q(M, a0, a1, y0, y1, d, 'metal', GOLD);
    for (let y = y0 + 0.06; y < y1 - 0.02; y += 0.115) q(M, a0, a1, y, y + 0.025, d + 0.012, 'metal', GOLDD);
  };

  // ================= MASSING =================
  caja(0.72, 23.05, 0, 4.6, 11.9, 30.1, 'ladrillo', BR);
  techo(0.72, 23.05, 11.9, 30.1, 4.62, 'concreto', ROOF);
  cuad([0.43, 4.6, 8.84], [20.63, 4.6, 0.92], [23.05, 4.6, 11.9], [0.43, 4.6, 11.9], 'concreto', ROOF);
  // higher rear-left volume
  caja(0.72, 9, 4.6, 5.4, 17, 30.1, 'ladrillo', BR);
  techo(0.72, 9, 17, 30.1, 5.42, 'concreto', ROOF);
  caja(0.4, 9, 4.6, 5.85, 17, 17.25, 'liso', RED);
  caja(8.8, 9, 5.4, 5.7, 17.25, 30.1, 'ladrillo', BR);
  caja(0.7, 9, 5.4, 5.7, 29.9, 30.1, 'ladrillo', BR);
  // rear parapets
  caja(22.83, 23.05, 4.6, 4.95, 11.9, 30.1, 'ladrillo', BR);
  caja(9, 22.83, 4.6, 4.95, 29.88, 30.1, 'ladrillo', BR);
  caja(22.8, 23.08, 4.95, 5.0, 11.9, 30.1, 'concreto', COP);
  caja(9, 22.8, 4.95, 5.0, 29.85, 30.1, 'concreto', COP);
  // skylights over the internal passage
  for (let i = 0; i < 3; i++) {
    const z = 14 + i * 4.6;
    caja(12, 15, 4.6, 4.85, z, z + 2.6, 'metal', 0xb9bcbc);
    techo(12.1, 14.9, z + 0.1, z + 2.5, 4.87, 'vidrio', 0x9db4bd);
  }

  // ================= MAIN FACADE =================
  // steps, walkway, planter
  b(F, 0, 18.2, 0, 0.17, -0.3, 0.9, 'ladrillo', 0x8d5040);
  b(F, 0, 18.2, 0.17, 0.34, -0.3, 0.65, 'ladrillo', 0x8d5040);
  b(F, 0, L, 0.34, 0.5, -0.3, 0.4, 'ladrillo', 0x8d5040);
  flat(F, 0, L, 0.507, -0.3, 0.3, 'concreto', 0x8f857b);
  for (const [y, d] of [[0.15, 0.905], [0.32, 0.655], [0.48, 0.405]])
    q(F, 0, 18.2, y - 0.03, y, d, 'liso', 0x5f352b);
  b(F, 18.2, L, 0, 0.36, -0.3, 0.4, 'ladrillo', BRD);
  b(F, 18.2, L, 0, 0.85, 0.4, 0.88, 'ladrillo', 0x96583f);
  flat(F, 18.3, L - 0.1, 0.86, 0.47, 0.81, 'liso', 0x3f5a2c);

  // openings and brick piers
  const ops = [[0.3, 2.3], [2.9, 5.0], [5.65, 6.75], [7.55, 9.75], [10.5, 12.8],
               [13.45, 15.7], [16.25, 18.05], [18.7, 19.65], [20.1, 21.4]];
  let prev = 0;
  for (const [s0, s1] of ops) {
    b(F, prev, s0, 0.34, 2.9, -0.3, 0, 'ladrillo', BR);
    q(F, prev, s0, 0.5, 0.72, 0.012, 'ladrillo', BRD);
    q(F, s0, s1, 0.5, 2.9, -0.28, 'vidrio', GLASS);
    prev = s1;
  }
  b(F, prev, L, 0.34, 2.9, -0.3, 0, 'ladrillo', BR);
  q(F, prev, L, 0.5, 0.72, 0.012, 'ladrillo', BRD);
  b(F, 0, L, 2.9, 3.9, -0.3, 0, 'ladrillo', BR);
  b(F, 7.7, 15.75, 3.9, 4.42, -0.3, 0.02, 'ladrillo', BR);
  // soldier course over the openings and cornices under the red band
  b(F, 0, 5.6, 2.9, 3.02, 0, 0.04, 'ladrillo', BRD);
  b(F, 6.8, L, 2.9, 3.02, 0, 0.04, 'ladrillo', BRD);
  b(F, 0, 7.7, 3.8, 3.92, 0, 0.08, 'ladrillo', BRD);
  b(F, 15.75, L, 3.8, 3.92, 0, 0.08, 'ladrillo', BRD);
  b(F, 7.7, 15.75, 4.3, 4.44, 0, 0.1, 'ladrillo', BRD);

  // red panelled parapet
  const band = (M, a0, a1, y0, y1, d, seams) => {
    b(M, a0, a1, y0, y1, -0.25, d, 'liso', RED);
    b(M, a0, a1, y1, y1 + 0.05, -0.28, d + 0.02, 'metal', COP);
    if (seams) {
      const n = Math.round((a1 - a0) / 0.58);
      for (let i = 1; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n;
        q(M, a - 0.01, a + 0.01, y0, y1, d + 0.008, 'liso', REDD);
      }
    }
  };
  band(F, 0, 7.7, 3.92, 4.97, 0.04, true);
  band(F, 7.7, 15.75, 4.44, 5.4, 0.07, true);
  band(F, 15.75, L, 3.92, 4.97, 0.04, true);

  // main lettering, with a dark shadow layer
  text(F, 'LA GRAN MANZANA', 7.8, 14.1, 4.92, 5.29, 0.09, 0x4a1016, 0.12);
  text(F, 'LA GRAN MANZANA', 7.78, 14.08, 4.93, 5.3, 0.13, 0xf1f1ee, 0.085);
  text(F, 'CENTRO COMERCIAL', 8.7, 12.95, 4.56, 4.76, 0.12, 0xf1f1ee, 0.055);

  // apple: dark backing disc and domed body
  const AS = 14.98, AY = 5.09;
  disc(F, AS - 0.09, AY + 0.02, 0.74, 0.67, 0.1, 0x3f6130);
  disc(F, AS - 0.05, AY + 0.01, 0.73, 0.66, 0.15, 0x54793c);
  const ringN = 16, lev = [[1, 0.17], [0.95, 0.27], [0.8, 0.36], [0.55, 0.43], [0.28, 0.46], [0.02, 0.47]];
  const greens = [0x5b8a3c, 0x6b9b45, 0x7dab50, 0x8db85e, 0x97c068];
  const ap = (r, t, d) => {
    const dip = 1 - 0.13 * Math.pow(Math.max(0, Math.sin(t)), 12);
    return F(AS + 0.03 + 0.68 * r * Math.cos(t) * (1 + 0.06 * Math.sin(t)), AY + 0.62 * r * Math.sin(t) * dip, d);
  };
  for (let k = 0; k < 5; k++) for (let i = 0; i < ringN; i++) {
    const t = Math.PI * 2 * i / ringN, u = Math.PI * 2 * (i + 1) / ringN;
    cuad(ap(lev[k][0], t, lev[k][1]), ap(lev[k][0], u, lev[k][1]),
         ap(lev[k + 1][0], u, lev[k + 1][1]), ap(lev[k + 1][0], t, lev[k + 1][1]), 'liso', greens[k]);
  }
  b(F, AS - 0.02, AS + 0.05, 5.5, 5.8, 0.2, 0.27, 'liso', 0x5a4a2c);
  cuad(F(AS + 0.02, 5.68, 0.25), F(AS + 0.2, 5.68, 0.28), F(AS + 0.38, 5.97, 0.25), F(AS + 0.12, 5.88, 0.22), 'liso', 0x55803a);

  // --- 1: El Oeste ---
  shutter(F, 0.3, 2.3, 2.74, 2.9, -0.2);
  grid(F, 0.3, 2.3, 0.5, 1.65, 3, 3, -0.24, WH, 0.045);
  grid(F, 0.3, 2.3, 1.65, 2.74, 2, 1, -0.25, 0x4d5356, 0.04);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    q(F, 0.4 + i * 0.65, 0.88 + i * 0.65, 0.58 + j * 0.37, 0.74 + j * 0.37, -0.26, 'liso',
      [0xc9c3bc, 0xb5525a, 0x6d8f5a, 0xc7a04a][(i + j * 2) % 4]);
  board(F, 0.02, 2.62, 3.1, 3.78, 0x2f62c4, 0xd8dde6);
  q(F, 0.06, 1.68, 3.14, 3.74, 0.142, 'liso', 0xb9d2ee);
  text(F, 'EL OESTE', 0.42, 1.64, 3.48, 3.68, 0.155, 0x2450a8, 0.04);
  text(F, 'CIGARRERIA', 0.42, 1.64, 3.2, 3.38, 0.155, 0x2450a8, 0.032);
  for (let i = 0; i < 5; i++)
    q(F, 0.1 + i * 0.06, 0.14 + i * 0.06, 3.22, 3.5, 0.15, 'liso', [0xd9822b, 0xb23a34, 0xe0b040, 0x5f7f42, 0xc05a2a][i]);
  text(F, 'POSTOBON', 1.72, 2.56, 3.4, 3.57, 0.15, 0xffffff, 0.03);

  // --- 2: FeliTortas ---
  shutter(F, 2.9, 5.0, 2.52, 2.9, -0.2);
  grid(F, 2.9, 4.5, 1.62, 2.52, 9, 2, -0.24, WH, 0.025);
  q(F, 4.52, 4.98, 1.62, 2.52, -0.25, 'liso', 0xb5652f);
  disc(F, 4.75, 2.15, 0.16, 0.25, -0.235, 0xe0b46a);
  for (let i = 0; i < 3; i++)
    q(F, 2.95 + i * 0.7, 3.55 + i * 0.7, 0.86, 1.55, -0.26, 'liso', [0xc7c3ad, 0xb9ad72, 0xc99a3c][i]);
  q(F, 2.9, 5.0, 0.56, 0.82, -0.255, 'liso', 0x35405a);
  grid(F, 2.9, 5.0, 0.5, 1.62, 3, 1, -0.24, WH, 0.05);
  board(F, 2.66, 5.52, 3.06, 3.76, 0x9e2a33, 0xd9d4cf);
  text(F, 'FELI', 2.95, 3.9, 3.36, 3.68, 0.15, 0x243a7a, 0.1);
  text(F, 'TORTAS', 3.88, 5.36, 3.36, 3.68, 0.15, 0x243a7a, 0.1);
  text(F, 'FELI', 2.94, 3.89, 3.37, 3.69, 0.165, 0xf4f4f4, 0.06);
  text(F, 'T', 3.87, 4.12, 3.37, 3.69, 0.165, 0xf4f4f4, 0.06);
  text(F, 'ORTAS', 4.12, 5.35, 3.37, 3.69, 0.165, 0x6fa0e0, 0.06);
  text(F, 'PANADERIA', 3.3, 4.95, 3.12, 3.28, 0.155, 0xf4f4f4, 0.03);

  // --- 3: arched entrance ---
  const cs = 6.2, ar = 0.55, sy = 2.3, an = 12;
  for (let i = 0; i < an; i++) {
    const t = Math.PI * i / an, u = Math.PI * (i + 1) / an;
    const p = [cs + ar * Math.cos(t), sy + ar * Math.sin(t)], r = [cs + ar * Math.cos(u), sy + ar * Math.sin(u)];
    cuad(F(p[0], p[1], 0), F(r[0], r[1], 0), F(r[0], 2.9, 0), F(p[0], 2.9, 0), 'ladrillo', BR);
    cuad(F(p[0], p[1], 0), F(r[0], r[1], 0), F(r[0], r[1], -0.28), F(p[0], p[1], -0.28), 'liso', GOLD);
    const arc = (rad, a) => F(cs + rad * Math.cos(a), sy + rad * Math.sin(a), 0.015);
    if (i > 0 && i < an - 1)
      cuad(arc(0.55, t), arc(0.55, u), arc(0.6, u), arc(0.6, t), 'ladrillo', BRD);
    cuad(F(cs + 0.5 * Math.cos(t), sy + 0.5 * Math.sin(t), -0.2), F(cs + 0.5 * Math.cos(u), sy + 0.5 * Math.sin(u), -0.2),
         F(r[0], r[1], -0.2), F(p[0], p[1], -0.2), 'metal', GOLD);
  }
  b(F, 5.65, 5.71, 0.5, 2.3, -0.27, -0.15, 'metal', GOLD);
  b(F, 6.69, 6.75, 0.5, 2.3, -0.27, -0.15, 'metal', GOLD);
  q(F, 5.71, 6.69, 0.5, 2.3, -0.265, 'vidrio', 0x1c1d1f);
  q(F, 5.76, 6.4, 0.55, 0.72, -0.25, 'liso', 0xb58a2c);
  q(F, 6.05, 6.66, 2.28, 2.46, -0.25, 'liso', 0x260c0c);
  text(F, 'OPTICA', 6.08, 6.63, 2.32, 2.42, -0.235, 0xff3a30, 0.022);
  board(F, 5.58, 6.95, 3.24, 3.79, 0x46464a, 0x35353a);
  text(F, 'OPTICA', 5.98, 6.72, 3.56, 3.71, 0.15, 0xd9d6da, 0.024);
  text(F, 'JEMA VISION', 5.86, 6.82, 3.36, 3.5, 0.15, 0xd9d6da, 0.02);
  for (let i = 0; i < 5; i++) q(F, 5.7 + i * 0.24, 5.84 + i * 0.24, 3.29, 3.33, 0.15, 'liso', 0xb8b4b8);
  b(F, 5.7, 6.78, 2.93, 3.2, 0, 0.09, 'liso', 0x5e625c);
  text(F, 'ARRIENDO', 5.73, 6.75, 2.97, 3.16, 0.105, 0xd5d8d0, 0.035);
  b(F, 7.06, 7.16, 2.75, 3.85, 0, 0.1, 'metal', 0x35373a);

  // --- 4: Alo Comunicaciones ---
  shutter(F, 7.55, 9.75, 2.74, 2.9, -0.2);
  q(F, 7.55, 8.0, 0.55, 2.7, -0.25, 'liso', 0xe3d44c);
  q(F, 8.0, 8.98, 2.4, 2.7, -0.25, 'liso', 0xd9dcd2);
  q(F, 9.0, 9.72, 2.36, 2.7, -0.25, 'liso', 0xcfd53a);
  text(F, 'TULLAVE', 9.04, 9.68, 2.46, 2.6, -0.235, 0x24407a, 0.03);
  q(F, 8.98, 9.72, 0.55, 2.32, -0.25, 'liso', 0xe6e5d8);
  q(F, 8.98, 9.72, 2.0, 2.32, -0.24, 'liso', 0xe8d23c);
  q(F, 8.98, 9.72, 1.36, 1.46, -0.24, 'liso', 0xe8d23c);
  q(F, 8.98, 9.72, 0.62, 0.86, -0.24, 'liso', 0xe8d23c);
  text(F, 'CONSIGNA', 9.02, 9.68, 2.18, 2.28, -0.225, 0x2b2b2b, 0.02);
  text(F, 'RETIRA', 9.1, 9.6, 2.04, 2.14, -0.225, 0x2b2b2b, 0.02);
  for (let i = 0; i < 9; i++) {
    const y = i < 5 ? 1.52 + i * 0.09 : 0.92 + (i - 5) * 0.1;
    q(F, 9.12, 9.55 - (i % 3) * 0.05, y, y + 0.035, -0.235, 'liso', 0x3c4660);
  }
  for (let j = 0; j < 5; j++) {
    disc(F, 7.77, 0.85 + j * 0.33, 0.12, 0.12, -0.235, [0xd9443a, 0xf2f0e4, 0x3a62a8, 0xf2f0e4, 0xd9443a][j]);
  }
  grid(F, 8.0, 8.98, 0.5, 2.4, 2, 1, -0.24, 0x8e9698, 0.04);
  grid(F, 7.55, 9.75, 0.5, 2.74, 1, 1, -0.22, GOLD, 0.045);
  board(F, 7.42, 9.65, 3.16, 3.84, 0x39424f, 0xb98a50);
  text(F, 'TIGO', 7.6, 8.02, 3.42, 3.56, 0.15, 0xf0f0f0, 0.028);
  text(F, 'ALO', 8.6, 9.0, 3.65, 3.77, 0.15, 0xeeeeee, 0.024);
  text(F, 'COMUNICACIONES', 8.1, 9.56, 3.46, 3.59, 0.15, 0xeeeeee, 0.024);
  q(F, 8.2, 9.4, 3.37, 3.4, 0.15, 'liso', 0xb8bcc2);
  q(F, 8.35, 9.25, 3.31, 3.34, 0.15, 'liso', 0xb8bcc2);
  q(F, 7.46, 9.61, 3.19, 3.26, 0.15, 'liso', 0xc79a5c);
  b(F, 9.75, 10.0, 3.35, 3.6, 0, 0.06, 'liso', 0xb5aa98);

  // --- 5: Avicola Salsamentaria ---
  shutter(F, 10.5, 12.8, 2.7, 2.9, -0.2);
  for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++)
    q(F, 10.72 + i * 0.22, 10.9 + i * 0.22, 1.82 + j * 0.27, 1.97 + j * 0.27, -0.26, 'liso',
      [0x9c4038, 0xc9b27a, 0x7c6a58, 0xb9b4aa][(i + j) % 4]);
  grid(F, 10.6, 12.1, 0.55, 1.72, 2, 3, -0.24, 0xc4c8c8, 0.04);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++)
    q(F, 10.67 + i * 0.73, 11.28 + i * 0.73, 0.64 + j * 0.38, 0.82 + j * 0.38, -0.26, 'liso',
      [0xb0503f, 0xc78a5a, 0x8d3a34][(i + j) % 3]);
  q(F, 12.12, 12.78, 0.52, 1.1, -0.25, 'liso', 0xd6d9d6);
  q(F, 12.12, 12.7, 1.1, 1.72, -0.25, 'liso', 0x2f9a8e);
  q(F, 12.12, 12.6, 1.8, 2.55, -0.25, 'liso', 0xd5d8da);
  grid(F, 10.5, 12.8, 0.5, 2.7, 1, 1, -0.22, GOLD, 0.045);
  board(F, 10.4, 12.76, 3.2, 3.94, 0xa9c878, 0xcfd6bd);
  text(F, 'AVICOLA SALSAMENTARIA', 10.48, 12.68, 3.74, 3.86, 0.15, 0xc0503c, 0.026);
  q(F, 11.25, 11.95, 3.42, 3.64, 0.145, 'liso', 0xe9e2c8);
  text(F, 'EL COLAR', 11.28, 11.92, 3.46, 3.6, 0.155, 0xc0503c, 0.024);
  disc(F, 10.86, 3.5, 0.24, 0.17, 0.15, 0xecd9c4);
  disc(F, 12.32, 3.5, 0.28, 0.14, 0.15, 0xf0e4d2);
  q(F, 11.0, 12.2, 3.28, 3.32, 0.15, 'liso', 0x5f7d42);

  // --- 6 & 7: Fresh Burger ---
  shutter(F, 13.45, 15.7, 0.5, 2.9, -0.2);
  shutter(F, 16.25, 18.05, 0.5, 2.9, -0.2);
  board(F, 13.1, 15.75, 3.08, 4.1, 0x74452f, 0x54301f);
  board(F, 15.75, 18.2, 3.08, 3.79, 0x74452f, 0x54301f);
  for (let j = 1; j < 5; j++) q(F, 13.14, 15.71, 3.08 + j * 0.2, 3.09 + j * 0.2, 0.142, 'liso', 0x5b3423);
  for (let j = 1; j < 4; j++) q(F, 15.79, 18.16, 3.08 + j * 0.18, 3.09 + j * 0.18, 0.142, 'liso', 0x5b3423);
  const bs = 14.2;
  disc(F, bs, 3.7, 0.56, 0.36, 0.155, 0x3a2015, true);
  disc(F, bs, 3.73, 0.51, 0.3, 0.17, 0xd08a45, true);
  for (const o of [-0.17, 0.17]) {
    disc(F, bs + o, 3.88, 0.08, 0.09, 0.185, 0xf5f1e6);
    disc(F, bs + o, 3.87, 0.04, 0.05, 0.2, 0x201814);
  }
  b(F, bs - 0.55, bs + 0.55, 3.59, 3.67, 0.12, 0.18, 'liso', 0x7fae3e);
  b(F, bs - 0.52, bs + 0.52, 3.47, 3.58, 0.12, 0.17, 'liso', 0x5a2d22);
  b(F, bs - 0.54, bs + 0.54, 3.39, 3.46, 0.12, 0.18, 'liso', 0xe3b551);
  b(F, bs - 0.5, bs + 0.5, 3.17, 3.34, 0.12, 0.17, 'liso', 0xd08a45);
  text(F, 'FRESH', 15.2, 16.4, 3.5, 3.74, 0.165, 0x86d63c, 0.04);
  text(F, 'BURGER', 15.8, 17.4, 3.15, 3.42, 0.165, 0x3a1a20, 0.07);
  text(F, 'BURGER', 15.8, 17.4, 3.15, 3.42, 0.18, 0xc9707a, 0.03);
  q(F, 16.55, 16.95, 3.48, 3.72, 0.155, 'liso', 0xe9dfe0);
  q(F, 17.3, 17.68, 3.4, 3.66, 0.155, 'liso', 0xe6d9cf);

  // --- 8: Servicio tecnico ---
  shutter(F, 18.7, 19.65, 2.3, 2.9, -0.2);
  q(F, 18.72, 19.63, 0.52, 2.3, -0.25, 'liso', 0x24262a);
  disc(F, 19.2, 1.95, 0.13, 0.17, -0.235, 0xd9d9d6);
  q(F, 19.02, 19.36, 1.1, 1.76, -0.235, 'liso', 0xc3c5c4);
  q(F, 19.1, 19.2, 0.6, 1.1, -0.235, 'liso', 0xa9acab);
  grid(F, 18.7, 19.65, 0.5, 2.3, 1, 1, -0.22, GOLD, 0.04);
  board(F, 18.4, 20.05, 3.2, 3.77, 0x3b3a38, 0xb7b2a8);
  text(F, 'SERVICIO TECNICO', 18.75, 19.75, 3.54, 3.65, 0.15, 0xe4e0d4, 0.02);
  q(F, 18.85, 19.65, 3.42, 3.45, 0.15, 'liso', 0xc9b98a);
  q(F, 18.85, 19.5, 3.33, 3.36, 0.15, 'liso', 0xc9b98a);
  disc(F, 18.6, 3.48, 0.1, 0.18, 0.15, 0x9a9da0);
  disc(F, 19.87, 3.48, 0.1, 0.18, 0.15, 0x9a9da0);

  // --- 9: Licores, green awning ---
  grid(F, 20.1, 21.4, 0.5, 2.9, 2, 1, -0.24, 0x3b2d22, 0.05);
  q(F, 20.8, 21.3, 0.9, 1.8, -0.25, 'liso', 0xb5752e);
  board(F, 20.3, 21.4, 3.18, 3.79, 0x1f4a3a, 0xd2d3cc);
  disc(F, 20.85, 3.485, 0.24, 0.24, 0.15, 0xe9e9e4);
  disc(F, 20.85, 3.485, 0.18, 0.18, 0.165, 0x2b2b2b);
  disc(F, 20.85, 3.485, 0.09, 0.1, 0.18, 0xb8342e);
  const GR = 0x1f4d3b;
  cuad(F(19.85, 3.1, 0.01), F(21.65, 3.1, 0.01), F(21.65, 2.78, 0.8), F(19.85, 2.78, 0.8), 'liso', GR);
  q(F, 19.85, 21.65, 2.55, 2.78, 0.8, 'liso', 0x173c2e);
  for (const s of [19.85, 21.65])
    cuad(F(s, 3.1, 0.01), F(s, 2.78, 0.8), F(s, 2.55, 0.8), F(s, 2.7, 0.01), 'liso', GR);
  text(F, 'LICORES', 20.25, 21.3, 2.6, 2.73, 0.815, 0xf0f0ea, 0.026);

  // ================= RIGHT SIDE =================
  q(R, 0, LR, 0, 4.6, 0, 'ladrillo', BR);
  q(R, 0, LR, 0, 0.5, 0.012, 'ladrillo', BRD);
  b(R, 0, LR, 3.8, 3.92, 0, 0.05, 'ladrillo', BRD);
  band(R, 0, LR, 3.92, 4.97, 0.03, true);
  b(R, 2.6, 3.4, 1.4, 2.8, 0, 0.03, 'liso', 0xcfcac0);
  for (let i = 0; i < 5; i++) q(R, 2.7, 3.3, 1.55 + i * 0.24, 1.67 + i * 0.24, 0.04, 'liso', 0x55504a);
  for (let i = 0; i < 4; i++) caja(23.03, 23.12, 0, 4.6, 15 + i * 4.5, 15.35 + i * 4.5, 'ladrillo', BRD);

  // ================= LEFT SIDE (commercial, stepping up to the rear) =================
  const X = 0.43;
  caja(0.13, 0.75, 0, 0.5, 8.95, 17, 'ladrillo', 0x8d5040);
  caja(0.13, 0.75, 0, 0.9, 17, 30.1, 'ladrillo', 0x8d5040);
  caja(0.02, 0.14, 0, 0.45, 17, 30.1, 'ladrillo', 0x8d5040);
  const side = (z0, z1, base, top, wallTop, list) => {
    let z = z0;
    for (const [a, c] of list) {
      caja(X, 0.78, base, top, z, a, 'ladrillo', BR);
      z = c;
    }
    caja(X, 0.78, base, top, z, z1, 'ladrillo', BR);
    caja(X, 0.78, top, wallTop, z0, z1, 'ladrillo', BR);
    caja(X - 0.04, X, top, top + 0.12, z0, z1, 'ladrillo', BRD);
    caja(X - 0.07, X, wallTop - 0.12, wallTop, z0, z1, 'ladrillo', BRD);
    for (const [a, c, kind] of list) {
      pano('izq', a, c, top - 0.25, top, 0.6, 'metal', GOLD);
      for (let k = 0; k < 2; k++) pano('izq', a, c, top - 0.2 + k * 0.1, top - 0.175 + k * 0.1, 0.59, 'metal', GOLDD);
      ventana('izq', a, c, base + 1.05, top - 0.25, 0.72, { vidrio: GLASS, marco: 0x8b8a80, nx: 3, ny: 1 });
      ventana('izq', a, c, base, base + 1.05, 0.72, { vidrio: 0x4a5558, marco: WH, nx: 4, ny: 2 });
      if (kind) {
        pano('izq', a + 0.15, a + 0.75, base + 0.1, top - 0.35, 0.64, 'liso', kind);
        pano('izq', c - 0.75, c - 0.15, base + 0.1, base + 1.0, 0.64, 'liso', kind);
      }
    }
  };
  side(8.9, 17, 0.5, 2.9, 3.92, [[9.4, 12.5, 0], [13.3, 16.4, 0xc7a94c]]);
  side(17, 30.1, 0.9, 3.45, 4.6, [[17.6, 21.6, 0], [22.4, 25.2, 0xa8453a], [26, 27.7, 0], [28.3, 29.7, 0xb9a24e]]);
  const sideBand = (z0, z1, y0, y1) => {
    caja(0.39, 0.7, y0, y1, z0, z1, 'liso', RED);
    caja(0.37, 0.73, y1, y1 + 0.05, z0, z1, 'metal', COP);
    const n = Math.round((z1 - z0) / 0.58);
    for (let i = 1; i < n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      pano('izq', z - 0.01, z + 0.01, y0, y1, 0.38, 'liso', REDD);
    }
  };
  sideBand(8.87, 17, 3.92, 4.97);
  sideBand(17, 30.1, 4.6, 5.8);
  const sg = (z0, z1, y0, y1, t, fondo, tinta) => {
    caja(0.3, 0.45, y0, y1, z0, z1, 'liso', 0xcfd0cc);
    aviso('izq', z0 + 0.03, z1 - 0.03, y0 + 0.03, y1 - 0.03, 0.285, t, { fondo, tinta });
  };
  sg(9.05, 10.45, 3.08, 3.78, 'POSTOBON', 0x2f62c4, 0xffffff);
  sg(10.45, 12.9, 3.08, 3.78, 'EL OESTE CIGARRERÍA', 0xb9d2ee, 0x2450a8);
  sg(13.1, 14.2, 3.08, 3.78, 'RECARGAS', 0x27408c, 0xf2d24a);
  sg(14.2, 15.3, 3.08, 3.78, 'PAN', 0xb52f35, 0xffffff);
  sg(15.3, 16.9, 3.08, 3.78, 'Naturales', 0x2f6b46, 0xf1f1e6);
  sg(17.2, 18.9, 3.62, 4.42, 'CAFETERÍA', 0x232323, 0xe8e4da);
  sg(18.95, 22.1, 3.62, 4.42, 'FeliTortas Panadería', 0x9e2a33, 0xffffff);
  sg(22.3, 25.3, 3.62, 4.42, 'ROOSTER CHICKEN', 0x1f1f22, 0xe9e5dc);
  sg(25.8, 27.9, 3.62, 4.42, 'CASINO', 0x2a2a30, 0xf0f0f0);
  sg(28.1, 29.9, 3.62, 4.42, 'COMIDAS', 0xc9582c, 0xffffff);

  // ================= BACK =================
  pano('fondo', 0.72, 23.05, 0, 0.5, 30.115, 'ladrillo', BRD);
  for (let i = 0; i < 5; i++) {
    const a = 2.4 + i * 4.3;
    ventana('fondo', a, a + 1.4, 2.6, 3.5, 30.1, { vidrio: 0x46545a, marco: 0x5a5a58, nx: 2, ny: 1 });
  }
  caja(11.2, 12.3, 0, 2.2, 30.08, 30.16, 'metal', 0x5b6063);
}
