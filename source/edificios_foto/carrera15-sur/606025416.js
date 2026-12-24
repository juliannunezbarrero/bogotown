export const medidas = { ancho: 17.0, fondo: 20.7, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1d21, MARCO = 0x0f1113, SPAN = 0x23262c, BLANCO = 0xd6d8d5;
  const AZUL = 0x3f82c4, CREMA = 0xcbc8c0, GRIS = 0x59636a;

  // ---- Helpers for the oblique main facade: z = x/7 + d ----
  const F = (x, y, d) => [x, y, x / 7 + d];
  const fq = (x0, x1, y0, y1, d, m, c) =>
    cuad(F(x0, y0, d), F(x1, y0, d), F(x1, y1, d), F(x0, y1, d), m, c);
  const bl = (x0, x1, y0, y1, d0, d1, m, c) => {
    fq(x0, x1, y0, y1, d0, m, c);
    cuad(F(x0, y0, d1), F(x0, y0, d0), F(x0, y1, d0), F(x0, y1, d1), m, c);
    cuad(F(x1, y0, d0), F(x1, y0, d1), F(x1, y1, d1), F(x1, y1, d0), m, c);
    cuad(F(x0, y1, d0), F(x1, y1, d0), F(x1, y1, d1), F(x0, y1, d1), m, c);
    cuad(F(x0, y0, d1), F(x1, y0, d1), F(x1, y0, d0), F(x0, y0, d0), m, c);
  };

  // ================= MAIN BLOCK =================
  caja(0, 11.2, 0, 11.4, 2.0, 20.2, 'liso', CREMA);
  cuad([0, 0, 2], [0, 0, 0], [0, 11.4, 0], [0, 11.4, 2], 'liso', CREMA);
  cuad([0, 11.4, 0], [11.2, 11.4, 1.6], [11.2, 11.4, 2.0], [0, 11.4, 2.0], 'concreto', 0x77756f);
  bl(0, 11.2, 2.75, 11.4, 0, 0.42, 'liso', NEGRO);
  fq(0, 11.2, 0, 2.75, 0.35, 'liso', 0x2a2a2e);
  // white edge fin on the left
  bl(0, 0.2, 0, 11.4, -0.1, 0.4, 'liso', 0xd2d1cb);

  // three bays of three windows, three upper floors
  const bays = [[0.28, 3.82], [3.94, 7.48], [7.6, 11.12]];
  const rows = [[4.2, 5.6], [6.9, 8.3], [9.55, 10.85]];
  // blind drop per floor and column (0 = clear glass)
  const blind = [
    [0.95, 1, 0.95, 0.95, 0.6, 0, 0, 0.35, 0],
    [0.9, 0.9, 1, 1, 1, 0.9, 0.95, 0.8, 1],
    [0.85, 0.85, 0.9, 0.95, 1, 0.9, 0.9, 1, 0.85]
  ];
  bays.forEach((b, k) => {
    const w = (b[1] - b[0]) / 3;
    for (let i = 0; i < 3; i++) {
      const x0 = b[0] + i * w + 0.03, x1 = b[0] + (i + 1) * w - 0.03;
      rows.forEach((r, j) => {
        fq(x0, x1, r[0], r[1], -0.02, 'vidrio', GRIS);
        const f = blind[j][k * 3 + i];
        if (f > 0) fq(x0 + 0.03, x1 - 0.03, r[1] - (r[1] - r[0] - 0.06) * f, r[1] - 0.03, -0.035, 'liso',
          (i + j + k) % 3 === 1 ? 0xc6cac9 : BLANCO);
      });
      // glossy black spandrels
      fq(x0, x1, 5.68, 6.82, -0.02, 'vidrio', SPAN);
      fq(x0, x1, 8.38, 9.47, -0.02, 'vidrio', SPAN);
      fq(x0, x1, 10.93, 11.32, -0.02, 'vidrio', SPAN);
      if (i > 0) bl(b[0] + i * w - 0.03, b[0] + i * w + 0.03, 4.15, 11.38, -0.07, 0, 'metal', MARCO);
    }
    [4.16, 5.64, 6.86, 8.34, 9.51, 10.89].forEach(y =>
      bl(b[0], b[1], y - 0.035, y + 0.035, -0.06, 0, 'metal', MARCO));
  });
  [0.24, 3.88, 7.54, 11.14].forEach(x =>
    bl(x - 0.06, x + 0.06, 3.5, 11.4, -0.14, 0, 'metal', MARCO));
  bl(0.2, 11.2, 11.3, 11.42, -0.12, 0, 'metal', MARCO);

  // rental banner
  caja(7.7, 8.75, 5.65, 7.15, 0.98, 1.22, 'liso', 0xf0f0ee);
  aviso('frente', 7.72, 8.73, 6.35, 7.12, 0.965, 'SE ARRIENDA', {fondo: 0xf2f2f0, tinta: 0xc8202a});
  aviso('frente', 7.72, 8.73, 5.68, 6.33, 0.965, '3126214691', {fondo: 0xf2f2f0, tinta: 0x1a1a1a});

  // ---- Set-back attic floor ----
  caja(0.1, 11.2, 11.4, 13.5, 2.5, 20.2, 'liso', CREMA);
  bl(0.1, 11.2, 11.4, 13.5, 0.8, 0.9, 'liso', NEGRO);
  pano('izq', 0.81, 2.5, 11.4, 13.5, 0.1, 'liso', CREMA);
  bays.forEach((b, k) => {
    const w = (b[1] - b[0]) / 3;
    for (let i = 0; i < 3; i++) {
      const x0 = b[0] + i * w + 0.04, x1 = b[0] + (i + 1) * w - 0.04;
      fq(x0, x1, 11.85, 13.35, 0.78, 'vidrio', 0x6d7a80);
      if ((i + k) % 3 !== 2) fq(x0 + 0.03, x1 - 0.03, 12.55, 13.32, 0.765, 'liso', 0xb9bfbf);
      if (i > 0) bl(b[0] + i * w - 0.035, b[0] + i * w + 0.035, 11.8, 13.45, 0.73, 0.8, 'metal', MARCO);
    }
    bl(b[0], b[1], 11.76, 11.84, 0.72, 0.8, 'metal', MARCO);
    // planters with greenery along the edge
    bl(b[0] + 0.1, b[1] - 0.1, 11.4, 11.6, 0.05, 0.4, 'liso', 0x2b2c2d);
    for (let g = 0; g < 5; g++) {
      const gx = b[0] + 0.25 + g * 0.64;
      bl(gx, gx + 0.5, 11.55, 11.68 + ((g * 3 + k) % 4) * 0.04, 0.02, 0.36, 'liso', g % 2 ? 0x4c5c33 : 0x5d6b3a);
    }
  });
  [3.88, 7.54].forEach(x => bl(x - 0.07, x + 0.07, 11.4, 13.5, 0.6, 0.8, 'liso', 0xc9cac6));
  bl(0, 11.2, 13.5, 13.65, 0.4, 0.9, 'metal', 0x25282b);
  cuad([0, 13.65, 0.9], [11.2, 13.65, 2.5], [11.2, 13.65, 2.55], [0, 13.65, 2.55], 'concreto', 0x7d7b75);
  caja(0, 11.2, 13.5, 13.65, 2.5, 20.2, 'concreto', 0x7d7b75);

  // ---- Ground floor of the main block ----
  const vit = (x0, x1, y0, y1, n, c) => {
    fq(x0, x1, y0, y1, 0.32, 'vidrio', c);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      bl(x - 0.03, x + 0.03, y0, y1, 0.27, 0.35, 'metal', 0x8d9194);
    }
    bl(x0, x1, y0, y0 + 0.08, 0.27, 0.35, 'metal', 0x8d9194);
  };
  bl(0.2, 0.55, 0, 2.75, 0.1, 0.35, 'liso', 0xd8d6d0);
  vit(0.6, 3.6, 0.12, 2.7, 2, 0x5b4c57);
  vit(3.7, 7.0, 0.12, 2.7, 3, 0x4d4248);
  fq(3.8, 4.75, 0.25, 2.6, 0.305, 'liso', 0x8c3155);
  fq(6.0, 6.9, 0.25, 2.6, 0.305, 'liso', 0x74313c);
  fq(0.7, 2.0, 0.25, 0.95, 0.305, 'liso', 0xa3416c);
  fq(2.2, 3.5, 0.25, 0.8, 0.305, 'liso', 0xc3b9bd);
  aviso('frente', 0.85, 2.75, 2.08, 2.38, 0.41, 'Todo lo que necesita', {fondo: 0x5b4c57, tinta: 0xffffff});
  aviso('frente', 0.85, 2.75, 1.76, 2.06, 0.41, 'tu salud en un solo lugar', {fondo: 0x5b4c57, tinta: 0xffffff});
  bl(7.05, 7.5, 0, 2.75, 0.05, 0.35, 'liso', 0xd4d0c8);
  // entrance
  fq(7.55, 9.35, 0, 2.7, 0.33, 'liso', 0x121317);
  vit(7.6, 8.1, 0.05, 2.65, 1, 0x3d4a55);
  bl(9.3, 9.42, 0, 2.75, 0.12, 0.35, 'metal', 0x9a9da0);
  vit(9.45, 10.95, 0.12, 2.7, 2, 0x55717f);
  fq(10.28, 10.88, 1.55, 2.5, 0.305, 'liso', 0x1f56a8);
  fq(10.28, 10.88, 0.4, 1.35, 0.305, 'liso', 0x8fb4cc);
  fq(9.52, 10.14, 0.3, 1.0, 0.305, 'liso', 0x2c62a8);
  fq(9.52, 10.88, 1.4, 1.47, 0.3, 'liso', 0xdde5e8);
  bl(10.98, 11.2, 0, 2.75, 0, 0.42, 'liso', AZUL);

  // ---- Shop signs ----
  bl(0.2, 7.5, 2.75, 3.45, -0.16, 0, 'liso', 0xbfc2ca);
  bl(7.6, 11.1, 2.75, 3.4, -0.14, 0, 'liso', 0x9d9a95);
  const disco = (cx, r, a, b, c) => { // clipped colour discs on the sign
    const n = 10, p = [];
    for (let i = 0; i < n; i++) {
      const t = a + (b - a) * i / (n - 1);
      p.push(F(cx + Math.cos(t) * r, 2.77 + Math.sin(t) * r, -0.175));
    }
    for (let i = 1; i < n - 1; i += 2) cuad(p[0], p[i], p[i + 1], p[Math.min(i + 2, n - 1)], 'liso', c);
  };
  disco(0.75, 0.42, 0, Math.PI, 0xe06a4a);
  disco(1.72, 0.5, 0, Math.PI, 0x4b9bd6);
  disco(4.9, 0.45, 0, Math.PI, 0xe9b93c);
  disco(5.95, 0.55, 0, Math.PI, 0xb0508f);
  disco(6.95, 0.4, 0, Math.PI, 0x4b9bd6);
  // lettering follows the oblique sign plane
  const tr = (x0, y0, x1, y1, w, d, c) => {
    const L = Math.hypot(x1 - x0, y1 - y0), a = -(y1 - y0) / L * w / 2, b = (x1 - x0) / L * w / 2;
    cuad(F(x0 - a, y0 - b, d), F(x1 - a, y1 - b, d), F(x1 + a, y1 + b, d), F(x0 + a, y0 + b, d), 'liso', c);
  };
  const letras = {
    V: [[0, 1.4, 0.45, 0], [0.45, 0, 0.9, 1.4]],
    i: [[0.2, 0, 0.2, 0.95], [0.2, 1.15, 0.2, 1.4]],
    t: [[0.3, 0, 0.3, 1.35], [0, 0.92, 0.65, 0.92]],
    a: [[0, 0.1, 0, 0.85], [0, 0.88, 0.65, 0.88], [0, 0.08, 0.65, 0.08], [0.65, 0, 0.65, 0.96]],
    l: [[0.2, 0, 0.2, 1.45]],
    e: [[0, 0.05, 0, 0.92], [0, 0.88, 0.65, 0.88], [0, 0.48, 0.65, 0.48], [0, 0.08, 0.65, 0.08], [0.65, 0.44, 0.65, 0.92]],
    H: [[0, 0, 0, 1.4], [0.75, 0, 0.75, 1.4], [0, 0.7, 0.75, 0.7]],
    A: [[0, 0, 0.45, 1.4], [0.45, 1.4, 0.9, 0], [0.2, 0.5, 0.7, 0.5]]
  };
  const escribe = (txt, x, y, s, d, c) => {
    for (const ch of txt) {
      const k = ch === 'á' ? 'a' : ch;
      letras[k].forEach(q => tr(x + q[0] * s, y + q[1] * s, x + q[2] * s, y + q[3] * s, 0.17 * s, d, c));
      if (ch === 'á') tr(x + 0.25 * s, y + 1.12 * s, x + 0.5 * s, y + 1.42 * s, 0.16 * s, d, c);
      x += (k === 'i' || k === 'l' ? 0.6 : k === 'V' || k === 'A' || k === 'H' ? 1.15 : 0.98) * s;
    }
  };
  escribe('Vitálea', 2.3, 2.9, 0.33, -0.19, 0xffffff);
  escribe('HA', 8.0, 2.9, 0.26, -0.16, 0x2a2c33);
  fq(9.6, 10.9, 2.9, 3.25, -0.155, 'liso', 0x24539c);
  fq(9.75, 10.7, 3.03, 3.11, -0.17, 'liso', 0xe8ecf0);

  // ---- Return of the main block (black glazed corner, then blue wall) ----
  pano('der', 1.61, 2.5, 2.75, 11.4, 11.205, 'liso', NEGRO);
  rows.forEach(r => ventana('der', 1.72, 2.42, r[0], r[1], 11.21, {vidrio: 0x77838a, marco: MARCO, grosor: 0.05, saliente: 0.04}));
  pano('der', 1.61, 5.2, 0, 2.75, 11.205, 'liso', AZUL);
  pano('der', 2.5, 5.2, 2.75, 13.65, 11.205, 'liso', 0x79aeda);
  const q = (z0, z1, z2, z3, y0, y1, c, e) =>
    cuad([11.205 + e, y0, z0], [11.205 + e, y0, z1], [11.205 + e, y1, z2], [11.205 + e, y1, z3], 'liso', c);
  q(2.5, 5.15, 4.3, 2.5, 2.75, 5.6, 0x4c8dcb, 0.012);
  q(3.0, 4.3, 4.9, 3.5, 6.0, 9.6, 0xa9cbe4, 0.012);
  q(2.6, 3.7, 4.6, 2.7, 9.9, 13.6, 0xc4d8e6, 0.012);
  q(4.4, 5.1, 5.1, 4.7, 5.0, 8.0, 0x5c9bd2, 0.012);
  // small house-number strip
  pano('der', 2.9, 4.4, 2.32, 2.5, 11.22, 'liso', 0x1d3f77);

  // ================= RECESSED BLOCK =================
  caja(11.2, 16.9, 0, 14.0, 5.2, 20.2, 'liso', CREMA);
  pano('frente', 11.2, 14.2, 0, 14.0, 5.18, 'liso', NEGRO);
  const rr = [[4.3, 5.65], [6.95, 8.35], [9.65, 11.0], [12.05, 13.3]];
  const b2 = [[0, 0, 0], [1, 1, 0.9], [1, 0.95, 1], [0, 0.3, 0]];
  rr.forEach((r, j) => {
    for (let i = 0; i < 3; i++) {
      const x0 = 11.3 + i * 0.95, x1 = x0 + 0.92;
      ventana('frente', x0, x1, r[0], r[1], 5.18, {vidrio: 0x5f6b70, marco: MARCO, grosor: 0.05, saliente: 0.06});
      if (b2[j][i]) pano('frente', x0 + 0.07, x1 - 0.07, r[1] - 0.06 - (r[1] - r[0] - 0.12) * b2[j][i], r[1] - 0.06, 5.11, 'liso', BLANCO);
      if (j < 3) pano('frente', x0 + 0.03, x1 - 0.03, r[1] + 0.08, rr[j + 1][0] - 0.08, 5.165, 'vidrio', SPAN);
    }
  });
  for (let i = 0; i < 4; i++) {
    const x = 11.28 + i * 0.95;
    caja(x - 0.035, x + 0.035, 3.6, 14.0, 5.08, 5.2, 'metal', MARCO);
  }
  // glazed ground floor with frosted stripes
  ventana('frente', 11.3, 14.1, 0.05, 2.9, 5.18, {vidrio: 0x64727a, marco: 0x2a2d30, nx: 3, ny: 1});
  pano('frente', 11.4, 14.0, 0.85, 0.95, 5.1, 'liso', 0xcfd6d8);
  pano('frente', 11.4, 14.0, 1.2, 1.3, 5.1, 'liso', 0xcfd6d8);
  caja(11.2, 14.2, 2.95, 3.1, 4.95, 5.2, 'metal', 0x202225);
  caja(11.2, 14.2, 13.85, 14.05, 5.0, 5.25, 'metal', 0x2a2d30);
  baranda('frente', 11.3, 13.8, 14.05, 5.15, {alto: 0.8, color: 0x3a3d40, cada: 0.6});

  // ================= OBLIQUE MURAL WING =================
  const HM = 13.2;
  const M = (u, y, e) => [14.2 + 2.7 * u - 0.8 * e, y, 5.2 - 3.6 * u - 0.6 * e];
  const mp = (pts, c, capa) => { // convex polygon, even number of points
    const e = 0.014 * capa, p = pts.map(t => M(t[0], t[1], e));
    for (let i = 1; i + 2 < p.length; i += 2) cuad(p[0], p[i], p[i + 1], p[i + 2], 'liso', c);
  };
  const el = (u, y, ru, ry, c, capa, g) => {
    const p = [], gi = g || 0;
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6, a = Math.cos(t) * ru * 4.5, b = Math.sin(t) * ry;
      p.push([u + (a * Math.cos(gi) - b * Math.sin(gi)) / 4.5, y + a * Math.sin(gi) + b * Math.cos(gi)]);
    }
    mp(p, c, capa);
  };
  mp([[0, 0], [1, 0], [1, HM], [0, HM]], 0x1f55a0, 0);
  cuad([16.9, 0, 1.6], [16.9, 0, 5.2], [16.9, HM, 5.2], [16.9, HM, 1.6], 'liso', CREMA);
  cuad([14.2, HM, 5.2], [16.9, HM, 1.6], [16.9, HM, 5.2], [15.55, HM, 5.2], 'concreto', 0x85827b);
  // background tones
  mp([[0, 0], [0.34, 0], [0.22, 7], [0, 8.5]], 0x2b6db8, 1);
  mp([[0, 10.8], [0.3, 11.4], [0.35, HM - 0.02], [0, HM - 0.02]], 0x173f7e, 1);
  // shawl and body
  mp([[0.46, 8.2], [0.98, 7.2], [0.98, 11.2], [0.82, 12.6]], 0xc98a3c, 2);
  mp([[0.3, 4.2], [0.98, 3.6], [0.98, 8.2], [0.42, 9.6]], 0xb5673f, 2);
  mp([[0.34, 1.2], [0.98, 0.6], [0.98, 4.2], [0.3, 4.9]], 0x7b4a86, 2);
  // woman: hood, hair, face
  el(0.64, 11.75, 0.24, 1.2, 0xd9a441, 3, 0.15);
  el(0.6, 11.7, 0.185, 1.0, 0x1d1a20, 4, 0.12);
  el(0.55, 11.5, 0.125, 0.75, 0x9a6040, 5, 0.1);
  el(0.51, 11.42, 0.065, 0.5, 0xb87a52, 6, 0.1);
  mp([[0.46, 11.68], [0.52, 11.7], [0.52, 11.77], [0.46, 11.75]], 0x1a1212, 7);
  mp([[0.57, 11.7], [0.63, 11.72], [0.63, 11.79], [0.57, 11.77]], 0x1a1212, 7);
  mp([[0.5, 11.08], [0.59, 11.1], [0.58, 11.18], [0.51, 11.16]], 0x7a2f2c, 7);
  mp([[0.5, 10.1], [0.64, 10.2], [0.66, 10.95], [0.52, 10.9]], 0x8a5236, 4);
  // child
  el(0.24, 10.0, 0.16, 0.8, 0x17161d, 4, 0.1);
  el(0.25, 9.8, 0.105, 0.56, 0x8d5638, 5);
  mp([[0.19, 9.88], [0.24, 9.9], [0.24, 9.96], [0.19, 9.94]], 0x1a1212, 6);
  mp([[0.28, 9.9], [0.33, 9.92], [0.33, 9.98], [0.28, 9.96]], 0x1a1212, 6);
  mp([[0.08, 7.2], [0.44, 7.0], [0.4, 9.2], [0.16, 9.2]], 0x5a4b9a, 3);
  mp([[0.1, 7.6], [0.5, 8.3], [0.48, 8.8], [0.12, 8.05]], 0x94593c, 5);
  mp([[0.1, 7.1], [0.6, 6.6], [0.62, 7.05], [0.12, 7.5]], 0xa36a48, 5);
  // woven chevrons on the shawl
  const cz = [0xe3b64a, 0x3f9a8d, 0xd4563f, 0x3a6db3, 0xe08a3a, 0x8a4f9e, 0x67a857, 0xd9c08a];
  for (let i = 0; i < 9; i++) {
    const y = 10.7 - i * 0.62, c = cz[i % 8];
    mp([[0.6, y - 0.35], [0.79, y], [0.79, y + 0.26], [0.6, y - 0.09]], c, 4);
    mp([[0.79, y], [0.96, y - 0.4], [0.96, y - 0.14], [0.79, y + 0.26]], c, 4);
  }
  // patterned rings and swirls of the lower half
  [[0.72, 5.1, 0.2, 0.85], [0.52, 3.9, 0.17, 0.7], [0.8, 2.9, 0.17, 0.8]].forEach((s, i) => {
    el(s[0], s[1], s[2], s[3], cz[(i * 3 + 2) % 8], 5, 0.3);
    el(s[0], s[1], s[2] * 0.72, s[3] * 0.72, cz[(i * 3 + 4) % 8], 6, 0.3);
    el(s[0], s[1], s[2] * 0.42, s[3] * 0.42, cz[(i * 3) % 8], 7, 0.3);
  });
  mp([[0.3, 0.9], [0.5, 0.5], [0.68, 2.6], [0.52, 3.2]], 0xcf5a70, 5);
  mp([[0.5, 0.3], [0.66, 0.2], [0.94, 1.9], [0.8, 2.3]], 0xd9793f, 6);
  mp([[0.14, 0.4], [0.24, 0.3], [0.42, 2.4], [0.32, 2.7]], 0x46a3b8, 5);
  mp([[0.72, 0.1], [0.97, 0.1], [0.97, 1.3], [0.84, 1.0]], 0x2f8f9b, 5);
  mp([[0.06, 2.9], [0.16, 2.6], [0.3, 4.6], [0.22, 5.0]], 0x5d83c9, 4);
  // slit windows in the mural wall
  [[8.8, 9.8], [7.3, 8.0], [5.6, 6.4], [3.6, 4.7]].forEach(r => {
    mp([[0.36, r[0]], [0.51, r[0]], [0.51, r[1]], [0.36, r[1]]], 0x101318, 9);
    const p = [[0.38, r[0] + 0.07], [0.49, r[0] + 0.07], [0.49, r[1] - 0.07], [0.38, r[1] - 0.07]].map(t => M(t[0], t[1], 0.14));
    cuad(p[0], p[1], p[2], p[3], 'vidrio', 0x2c3a47);
  });
  // coping
  cuad(M(0, HM - 0.08, 0.04), M(1, HM - 0.08, 0.04), M(1, HM + 0.02, 0.04), M(0, HM + 0.02, 0.04), 'liso', 0x2c4f80);

  // ================= ROOFTOP =================
  // painted rooftop tower
  caja(14.0, 16.8, 14.0, 17.0, 6.4, 9.4, 'concreto', 0xcfccc3);
  pano('frente', 14.0, 16.8, 14.9, 17.0, 6.385, 'liso', 0x6fa9da);
  pano('izq', 6.4, 9.4, 14.0, 17.0, 13.985, 'liso', 0x7fb2dc);
  const ala = (a, b, c, d, col, e) => cuad([a[0], a[1], 6.38 - e], [b[0], b[1], 6.38 - e], [c[0], c[1], 6.38 - e], [d[0], d[1], 6.38 - e], 'liso', col);
  ala([14.5, 15.1], [15.3, 15.2], [16.3, 16.1], [15.4, 15.8], 0xf0eee8, 0.01);
  ala([15.4, 15.8], [16.3, 16.1], [16.0, 16.7], [15.3, 16.75], 0xe8e4dc, 0.01);
  ala([14.9, 15.0], [16.4, 15.3], [16.6, 15.9], [15.8, 15.5], 0xd2473a, 0.02);
  ala([14.2, 15.0], [14.35, 15.0], [14.5, 16.1], [14.3, 16.2], 0xc23b38, 0.02);
  ala([15.5, 16.1], [16.1, 16.2], [15.9, 16.4], [15.5, 16.4], 0xe89a3c, 0.02);
  caja(13.95, 16.85, 17.0, 17.08, 6.35, 9.45, 'concreto', 0xb5b2aa);
  // sloped glass canopy in front of the tower
  caja(14.2, 16.7, 14.0, 14.35, 5.4, 6.4, 'liso', 0xdedcd6);
  inclinado(14.2, 16.7, 14.35, 5.4, 14.95, 6.4, 'vidrio', 0x9fb8c4);
  [14.2, 15.03, 15.87, 16.66].forEach(x =>
    cuad([x, 14.37, 5.4], [x + 0.05, 14.37, 5.4], [x + 0.05, 14.97, 6.4], [x, 14.97, 6.4], 'metal', 0xc9cccd));
  // roof finishes and service volumes
  techo(0.2, 11.0, 2.8, 20.0, 13.67, 'concreto', 0x86837c);
  techo(11.4, 16.7, 9.6, 20.0, 14.02, 'concreto', 0x86837c);
  caja(6.8, 10.6, 13.65, 15.6, 13.5, 17.5, 'liso', 0xbdbab2);
  ventana('frente', 7.3, 8.9, 14.3, 15.2, 13.5, {vidrio: GRIS, marco: 0x3a3d40, nx: 2});
  caja(2.5, 4.3, 13.65, 14.8, 14.5, 16.3, 'concreto', 0x99968f);
  caja(0, 11.2, 13.65, 13.95, 20.0, 20.2, 'liso', CREMA);
  caja(0, 0.18, 13.65, 13.9, 2.7, 20.0, 'liso', CREMA);
  caja(16.72, 16.9, 14.0, 14.3, 9.5, 20.2, 'liso', CREMA);

  // ================= BACK FACADE =================
  [4.3, 7.0, 9.65, 12.0].forEach(y => {
    rejilla(0.6, 10.8, y, y + 1.3, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 20.2, {vidrio: GRIS, marco: 0x2a2d30, nx: 2}), {margenX: 0.2, margenY: 0});
    rejilla(11.6, 16.5, y, y + 1.3, 2, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 20.2, {vidrio: GRIS, marco: 0x2a2d30, nx: 2}), {margenX: 0.25, margenY: 0});
  });
  pano('fondo', 1.2, 2.3, 0, 2.2, 20.22, 'metal', 0x4a4d50);
  ventana('fondo', 3.5, 6.5, 1.0, 2.4, 20.2, {vidrio: GRIS, marco: 0x2a2d30, nx: 3});
  ventana('fondo', 12.2, 15.8, 1.0, 2.4, 20.2, {vidrio: GRIS, marco: 0x2a2d30, nx: 3});
}
