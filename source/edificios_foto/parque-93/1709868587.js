export const medidas = { ancho: 20, fondo: 29, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262b, NEGRO2 = 0x1b1c20, BANDA = 0x2d3037, ACERO = 0xa9b0b0, GRIS = 0x8b9092;
  const VID = 0x26313a, VIDCLARO = 0x5d7076, ROJO = 0xc93a35, PALIDO = 0xe3b9b0, FROST = 0x98a0a2;
  const ZF = 4.6, HF = 9.3, HR = 7.8;

  // ---------- main volumes ----------
  caja(0, 17, 0, HF, ZF, 14, 'liso', NEGRO);
  caja(0, 17, 0, HR, 14, 28, 'concreto', 0x6d6a66);
  caja(0, 4.95, 0, HR, 28, 28.9, 'concreto', 0x6d6a66);
  caja(17, 19.75, 0, 6.4, 5.75, 27.95, 'concreto', 0x55534f);

  // roofs and parapets
  techo(0.2, 16.8, ZF + 0.2, 13.8, HF + 0.02, 'concreto', 0x5b5c5e);
  techo(0.2, 16.8, 14.2, 27.8, HR + 0.02, 'concreto', 0x77756f);
  techo(17.1, 19.6, 5.95, 27.75, 6.42, 'concreto', 0x77756f);
  caja(0, 17, HF, HF + 0.2, 13.8, 14, 'liso', NEGRO);
  caja(0, 0.2, HR, HR + 0.35, 14, 28.9, 'concreto', 0x625f5b);
  caja(16.8, 17, HR, HR + 0.35, 14, 28, 'concreto', 0x625f5b);
  caja(4.95, 17, HR, HR + 0.35, 27.8, 28, 'concreto', 0x625f5b);
  caja(0, 4.95, HR, HR + 0.35, 28.7, 28.9, 'concreto', 0x625f5b);
  for (let i = 0; i < 3; i++) {
    const x = 3 + i * 4.3;
    caja(x, x + 2, HR, HR + 0.35, 17, 20.5, 'metal', GRIS);
    techo(x + 0.1, x + 1.9, 17.1, 20.4, HR + 0.37, 'vidrio', VIDCLARO);
  }
  caja(3, 4.6, HR, HR + 1.1, 23, 24.4, 'metal', 0x9a9c9b);
  caja(11, 13.2, HR, HR + 1.3, 23, 25, 'metal', 0x8d8f8f);

  // ---------- black arch ribbon and side walls ----------
  const O = [[8.5, 11], [11.5, 11], [14, 10.9], [15.4, 10.6], [16.3, 10], [16.8, 9.1], [17, 8], [17, 5.5], [17, 3.2], [17, 0]];
  const I = [[8.5, 9.6], [11.2, 9.6], [13.2, 9.5], [14.6, 9.1], [15.5, 8.5], [16.1, 7.8], [16.4, 7], [16.55, 5.2], [16.6, 3.2], [16.6, 0]];
  const Z = [-0.5, -0.36, -0.01, 0.26, 0.47, 0.6, 0.65, 1.1, 1.6, 1.8];
  const zb = x => -0.5 + 0.9 * Math.pow((x - 8.5) / 7.5, 2);
  for (let s = 0; s < 2; s++) {
    const m = x => s ? 17 - x : x;
    for (let i = 0; i < 9; i++) {
      const a = O[i], b = O[i + 1], c = I[i + 1], d = I[i], za = Z[i], zc = Z[i + 1];
      const wall = i >= 5;
      const ba = wall ? ZF + 0.05 : za + 0.6, bb = wall ? ZF + 0.05 : zc + 0.6;
      const p = (q, z) => [m(q[0]), q[1], z];
      cuad(p(a, za), p(b, zc), p(c, zc), p(d, za), 'liso', BANDA);
      cuad(p(a, za), p(b, zc), p(b, bb), p(a, ba), 'liso', NEGRO);
      cuad(p(d, za), p(c, zc), p(c, bb), p(d, ba), 'liso', NEGRO2);
      if (!wall) cuad(p(a, ba), p(b, bb), p(c, bb), p(d, ba), 'liso', NEGRO);
      if (i === 5) cuad(p(a, za), p(d, za), p(d, ba), p(a, ba), 'liso', NEGRO);
    }
  }

  // open lattice trusses between the arch and the roof
  for (let k = 0; k < 7; k++) {
    const x = 2.8 + k * 1.9, z0 = zb(x) + 0.4, z1 = 5.1, n = 7;
    caja(x - 0.05, x + 0.05, 9.25, 9.33, z0, z1, 'metal', GRIS);
    caja(x - 0.05, x + 0.05, 9.69, 9.77, z0, z1, 'metal', GRIS);
    caja(x - 0.05, x + 0.05, 9.25, 9.77, z1 - 0.08, z1, 'metal', GRIS);
    for (let j = 0; j < n; j++) {
      const u = z0 + (z1 - z0) * j / n, v = z0 + (z1 - z0) * (j + 1) / n;
      const y0 = j % 2 ? 9.71 : 9.29, y1 = j % 2 ? 9.29 : 9.71;
      cuad([x, y0, u], [x, y0, u + 0.09], [x, y1, v], [x, y1, v - 0.09], 'metal', GRIS);
    }
  }

  // ---------- solid block letters ----------
  const F = {
    D: [[0, 0.26, 0, 1], [0.26, 0.82, 0.8, 1], [0.26, 0.82, 0, 0.2], [0.74, 1, 0.13, 0.87]],
    I: [[0.2, 0.8, 0, 1], [0, 1, 0.84, 1], [0, 1, 0, 0.16]],
    S: [[0.08, 1, 0.81, 1], [0, 0.27, 0.5, 0.9], [0.08, 0.92, 0.41, 0.6], [0.73, 1, 0.1, 0.5], [0, 0.92, 0, 0.19]],
    T: [[0, 1, 0.79, 1], [0.35, 0.65, 0, 0.79]],
    R: [[0, 0.27, 0, 1], [0.27, 0.9, 0.81, 1], [0.27, 0.9, 0.38, 0.56], [0.72, 1, 0.48, 0.9], [0.55, 0.82, 0.2, 0.38], [0.72, 1, 0, 0.24]],
    C: [[0, 0.27, 0.1, 0.9], [0.1, 1, 0.8, 1], [0.1, 1, 0, 0.2], [0.75, 1, 0.68, 0.8], [0.75, 1, 0.2, 0.32]]
  };
  const letra = (ch, x, w, y, h, z0, z1) => {
    for (const r of F[ch]) {
      const a = x + r[0] * w, b = x + r[1] * w, c = y + r[2] * h, d = y + r[3] * h;
      caja(a, b, c, d, z0, z1, 'liso', ROJO);
      caja(a - 0.025, b + 0.025, c - 0.025, d + 0.025, z0 + 0.07, z1, 'liso', PALIDO);
    }
  };
  // upper sign: larger first and last letters
  const sup = [['D', 6.35, 0.88, 9.9, 0.98], ['I', 7.33, 0.36, 10.18, 0.7], ['S', 7.79, 0.56, 10.18, 0.7], ['T', 8.44, 0.58, 10.18, 0.7],
    ['R', 9.12, 0.58, 10.18, 0.7], ['I', 9.8, 0.36, 10.18, 0.7], ['C', 10.26, 0.56, 10.18, 0.7], ['T', 10.92, 0.86, 9.9, 0.98]];
  for (const l of sup) {
    const z = zb(l[1] + l[2] / 2);
    letra(l[0], l[1], l[2], l[3], l[4], z - 0.24, z + 0.16);
  }
  caja(7.35, 10.8, 9.96, 10.08, -0.56, -0.3, 'liso', NEGRO2);

  // ---------- upper floor: central projecting volume ----------
  caja(4.9, 13.3, 3.2, 8.7, 2.2, ZF, 'liso', NEGRO2);
  const cel = [[5.05, 6.88], [7.02, 8.88], [9.02, 10.88], [11.02, 13.2]];
  for (const c of cel) ventana('frente', c[0], c[1], 3.6, 5.3, 2.2, {vidrio: VID, marco: GRIS, nx: 2, ny: 2, grosor: 0.05});
  for (const x of [4.95, 6.95, 8.95, 10.95, 13.25]) caja(x - 0.06, x + 0.06, 3.3, 5.45, 2.02, 2.25, 'metal', ACERO);
  ventana('izq', 2.4, 4.4, 3.6, 5.3, 4.9, {vidrio: VID, marco: GRIS, nx: 2, ny: 2});
  ventana('der', 2.4, 4.4, 3.6, 5.3, 13.3, {vidrio: VID, marco: GRIS, nx: 2, ny: 2});

  // glazed billboard box
  caja(4.8, 13.4, 5.4, 8.8, 1.6, 2.3, 'liso', NEGRO2);
  pano('frente', 4.86, 13.34, 5.46, 7.95, 1.585, 'liso', 0x8f98a3);
  pano('frente', 4.86, 13.34, 7.95, 8.74, 1.585, 'vidrio', 0x2b3338);
  const elipse = (cx, cy, rx, ry, z, col) => {
    for (let i = 0; i < 12; i += 2) {
      const q = j => [cx + rx * Math.cos(j * Math.PI / 6), cy + ry * Math.sin(j * Math.PI / 6), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  elipse(6.5, 6.75, 0.9, 0.95, 1.575, 0x66809f);
  elipse(8.5, 6.8, 1.0, 1.05, 1.575, 0xa9b3c0);
  elipse(8.3, 6.2, 0.6, 0.65, 1.565, 0x71849d);
  elipse(10.6, 6.85, 1.25, 1.0, 1.575, 0xb4b8bd);
  elipse(10.25, 7.2, 0.5, 0.3, 1.565, 0x35373a);
  elipse(12.3, 6.7, 0.95, 1.05, 1.575, 0xa3a7ac);
  cuad([11.7, 6.45, 1.56], [12.3, 6.4, 1.56], [13.0, 7.25, 1.56], [12.2, 7.1, 1.56], 'liso', 0x4a4643);
  cuad([5.35, 6.1, 1.56], [5.75, 6.1, 1.56], [6.1, 7.9, 1.56], [5.6, 7.9, 1.56], 'liso', 0xb77a75);
  cuad([10.9, 7.45, 1.56], [12.6, 7.3, 1.56], [12.6, 7.38, 1.56], [10.9, 7.56, 1.56], 'liso', 0xb0605c);
  for (const x of [4.84, 7.55, 9.45, 11.35, 13.36]) caja(x - 0.035, x + 0.035, 5.4, 8.82, 1.53, 1.65, 'metal', ACERO);
  for (const y of [5.4, 7.92, 8.76]) caja(4.8, 13.4, y, y + 0.06, 1.54, 1.65, 'metal', GRIS);

  // tall gridded windows either side
  for (const w of [[0.65, 2.45], [2.85, 4.7], [13.5, 14.8], [15.12, 16.48]]) {
    ventana('frente', w[0], w[1], 4.2, 8.3, ZF, {vidrio: VID, marco: GRIS, nx: 2, ny: 5, grosor: 0.05});
    ventana('frente', w[0], w[1], 3.65, 4.17, ZF, {vidrio: VID, marco: ACERO, nx: 2, ny: 1, grosor: 0.06});
  }
  caja(0.4, 16.6, 9.05, 9.38, ZF - 0.1, ZF + 0.15, 'liso', NEGRO2);

  // ---------- curved glass pavilion ----------
  const zc = x => 0.12 + 0.88 * Math.pow((x - 8.7) / 6.7, 2);
  const X = [2.0, 3.85, 6.1, 8.5, 11.0, 13.3, 15.4];
  for (let i = 0; i < 6; i++) {
    const a = X[i], b = X[i + 1], za = zc(a), z2 = zc(b);
    const P = (x, y, o) => [x, y, za + (z2 - za) * (x - a) / (b - a) - o];
    const q = (x0, x1, y0, y1, o, mat, col) => cuad(P(x0, y0, o), P(x1, y0, o), P(x1, y1, o), P(x0, y1, o), mat, col);
    // plinth
    q(a, b, 0, 0.32, 0.1, 'liso', NEGRO2);
    cuad(P(a, 0.32, 0.1), P(b, 0.32, 0.1), [b, 0.32, ZF], [a, 0.32, ZF], 'liso', 0x35302d);
    // glass and frosted strip
    q(a, b, 0.32, 3.15, 0, 'vidrio', VIDCLARO);
    q(a, b, 1.15, 2.15, 0.015, 'liso', FROST);
    q((a + b) / 2 - 0.02, (a + b) / 2 + 0.02, 0.32, 3.15, 0.01, 'metal', GRIS);
    // edge beam and roof
    q(a, b, 3.12, 3.38, 0.07, 'metal', ACERO);
    cuad(P(a, 3.12, 0.07), P(b, 3.12, 0.07), P(b, 3.12, -0.1), P(a, 3.12, -0.1), 'metal', GRIS);
    cuad(P(a, 3.38, 0.07), P(b, 3.38, 0.07), [b, 3.38, ZF], [a, 3.38, ZF], 'metal', 0x6f7678);
    // round emblem
    const cx = (a + b) / 2, cy = 1.68;
    const disco = (r, o, col) => {
      for (let k = 0; k < 16; k += 2) {
        const e = j => P(cx + r * Math.cos(j * Math.PI / 8), cy + r * Math.sin(j * Math.PI / 8), o);
        cuad(P(cx, cy, o), e(k), e(k + 1), e(k + 2), 'liso', col);
      }
    };
    disco(0.54, 0.025, 0x202328);
    disco(0.47, 0.032, FROST);
    disco(0.44, 0.039, 0x202328);
    disco(0.31, 0.046, 0xc3c9ca);
    disco(0.27, 0.053, 0x202328);
    for (const r of F.D) q(cx - 0.12 + r[0] * 0.24, cx - 0.12 + r[1] * 0.24, cy - 0.15 + r[2] * 0.3, cy - 0.15 + r[3] * 0.3, 0.06, 'liso', 0xe4e8e8);
    // small lettering on the frosted strip
    const t = [['BAR', 'CAFÉ'], ['BAR', 'RESTAURANTE'], ['CAFÉ', 'BAR'], ['RESTAURANTE', 'CAFÉ'], ['BAR', 'RESTAURANTE'], ['CAFÉ', 'BAR']][i];
    const zona = (x0, x1, s) => {
      const w = Math.min(x1 - x0, s.length > 5 ? 0.6 : 0.34), c = (x0 + x1) / 2;
      const z = Math.min(P(c - w / 2, 0, 0)[2], P(c + w / 2, 0, 0)[2]) - 0.025;
      aviso('frente', c - w / 2, c + w / 2, 1.58, 1.74, z, s, {fondo: FROST, tinta: 0x2a2d31});
    };
    zona(a + 0.1, cx - 0.56, t[0]);
    zona(cx + 0.56, b - 0.1, t[1]);
  }
  for (const x of X) {
    const z = zc(x);
    caja(x - 0.06, x + 0.06, 0, 3.3, z - 0.1, z + 0.1, 'metal', ACERO);
    for (const y of [0.6, 1.6, 2.7]) caja(x - 0.13, x + 0.13, y, y + 0.05, z - 0.13, z + 0.02, 'metal', 0xc3c8c8);
  }
  // pavilion returns
  for (const x of [2.0, 15.4]) {
    const z = zc(x);
    cuad([x, 0, z - 0.1], [x, 0, ZF], [x, 0.32, ZF], [x, 0.32, z - 0.1], 'liso', NEGRO2);
    cuad([x, 0.32, z], [x, 0.32, ZF], [x, 3.15, ZF], [x, 3.15, z], 'vidrio', VIDCLARO);
    cuad([x, 3.12, z], [x, 3.12, ZF], [x, 3.38, ZF], [x, 3.38, z], 'metal', ACERO);
  }
  caja(15.38, 15.42, 1.15, 2.15, 1.05, 4.5, 'liso', FROST);

  // lower sign standing on the pavilion edge (the first T is missing)
  const inf = [['D', 6.8, 0.48], ['I', 7.38, 0.24], ['S', 7.72, 0.46], ['R', 8.86, 0.48], ['I', 9.44, 0.24], ['C', 9.78, 0.46], ['T', 10.34, 0.5]];
  caja(6.7, 10.95, 3.34, 3.44, 0.22, 0.5, 'metal', GRIS);
  for (const l of inf) letra(l[0], l[1], l[2], 3.44, 0.72, 0.24, 0.44);

  // ---------- passage on the right ----------
  caja(15.4, 16.95, 3.12, 3.38, 1.05, 1.25, 'metal', ACERO);
  caja(16.8, 16.95, 0, 3.38, 1.05, 1.25, 'metal', ACERO);
  caja(16.6, 16.95, 0, 3.38, 1.2, 1.9, 'liso', NEGRO2);
  caja(15.4, 16.65, 3.15, 3.36, 1.2, ZF, 'liso', NEGRO2);
  pano('frente', 15.5, 16.5, 0, 2.6, ZF - 0.02, 'metal', 0x35373a);
  caja(15.55, 16.3, 0, 1.75, 3.7, ZF, 'metal', 0x303236);
  aviso('frente', 15.8, 16.05, 1.35, 1.65, 3.68, 'P', {fondo: 0xe6e6e2, tinta: 0xb8322e});

  // ---------- entrance on the left ----------
  caja(0.38, 1.94, 0, 3.3, 1.45, ZF, 'liso', NEGRO2);
  caja(0.38, 1.94, 2.95, 3.2, 1.0, 1.5, 'liso', NEGRO);
  aviso('frente', 0.75, 1.75, 2.98, 3.17, 0.985, 'DISTRICT', {fondo: NEGRO2, tinta: 0xd8453c});
  aviso('frente', 1.15, 1.75, 2.62, 2.8, 1.43, 'ENTRADA', {fondo: 0xdedfdc, tinta: 0x222222});
  ventana('frente', 1.02, 1.88, 0.05, 2.55, 1.45, {vidrio: VID, marco: 0x4a4d50, nx: 2, ny: 1});
  pano('frente', 0.45, 0.95, 0.3, 2.7, 1.43, 'liso', 0xb9b9b6);
  elipse(0.7, 1.75, 0.15, 0.2, 1.42, 0x55514e);
  cuad([0.5, 0.6, 1.42], [0.9, 0.6, 1.42], [0.82, 1.5, 1.42], [0.58, 1.5, 1.42], 'liso', 0x44464a);
  aviso('frente', 0.5, 0.9, 2.35, 2.52, 1.42, 'DISTRICT', {fondo: 0xb9b9b6, tinta: 0xb8322e});

  // ---------- set-back right annex ----------
  ventana('frente', 17.4, 19.35, 3.8, 5.6, 5.75, {vidrio: VID, marco: GRIS, nx: 3, ny: 2});
  pano('frente', 17.35, 19.4, 0, 2.7, 5.73, 'metal', 0x3b3d40);
  for (let i = 1; i < 6; i++) caja(17.35, 19.4, i * 0.45, i * 0.45 + 0.03, 5.69, 5.76, 'metal', 0x55585a);

  // ---------- rear ----------
  rejilla(5.6, 16.6, 0.6, 7.3, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.7, y1 - 0.6, 28, {vidrio: VID, marco: GRIS, nx: 2, ny: 2});
  });
  ventana('fondo', 1.2, 3.7, 4.6, 6.6, 28.9, {vidrio: VID, marco: GRIS, nx: 2, ny: 2});
  pano('fondo', 1.8, 3.1, 0, 2.3, 28.92, 'metal', 0x3b3d40);
  ventana('fondo', 17.5, 19.2, 3.8, 5.4, 27.95, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  // floor line on the blank party walls
  pano('izq', 14.1, 28.8, 3.35, 3.6, -0.0, 'concreto', 0x5a5753);
  pano('der', 5.9, 27.8, 3.35, 3.6, 19.77, 'concreto', 0x484642);
}
