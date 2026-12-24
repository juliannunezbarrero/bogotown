export const medidas = { ancho: 10.5, fondo: 16.9, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x965b45, BR2 = 0x85503d, GR = 0x748a6c, GR2 = 0x5c7058, DK = 0x2b2f2c;
  const GL = 0x59656b, MA = 0xb9bdb6;
  const L = 1.3, R = 10.44, F = 0.1, B = 16.75, H = 10.75, T = 11.85;
  const pisos = [2.7, 5.4, 8.1];

  // ---------- massing ----------
  caja(L, R, 0, H, F, B, 'ladrillo', BR);
  caja(0.1, L, 0, H, 2.5, 7.35, 'ladrillo', BR);
  // green crown
  caja(L - 0.04, R, H, T, F - 0.05, B + 0.04, 'concreto', GR);
  caja(0.05, L, H, T, 2.45, 7.39, 'concreto', GR);
  // coping
  caja(L - 0.08, R + 0.03, T, T + 0.1, F - 0.1, B + 0.08, 'concreto', GR2);
  caja(0.02, L, T, T + 0.1, 2.42, 7.4, 'concreto', GR2);

  // ---------- green slab bands ----------
  for (const y of pisos) {
    const a = y - 0.17, b = y + 0.17;
    caja(L - 0.04, R, a, b, F - 0.05, F + 0.1, 'concreto', GR);
    caja(L - 0.05, L + 0.1, a, b, F - 0.05, 2.5, 'concreto', GR);
    caja(0.05, L, a, b, 2.45, 7.39, 'concreto', GR);
    caja(L - 0.05, L + 0.1, a, b, 7.35, B, 'concreto', GR);
    caja(L, R, a, b, B - 0.1, B + 0.05, 'concreto', GR);
  }
  // vertical green pilaster on the left side
  caja(0.05, 0.3, 0, H, 2.44, 2.75, 'concreto', GR);

  // ---------- main facade ----------
  pisos.forEach((y, k) => {
    // left window
    const a0 = 2.35, a1 = 4.85, y0 = y + 0.98, y1 = y + 2.5;
    ventana('frente', a0, a1, y0, y1, F, {vidrio: GL, marco: MA, nx: 4, ny: 2, grosor: 0.06});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, F - 0.12, F + 0.05, 'concreto', 0x6b6a62);
    caja(a0 - 0.12, a0, y0, y1, F - 0.06, F + 0.05, 'concreto', GR2);
    caja(a1, a1 + 0.12, y0, y1, F - 0.06, F + 0.05, 'concreto', GR2);
    if (k === 0) {
      for (let i = 0; i <= 14; i++) {
        const x = a0 + 0.02 + i * (a1 - a0 - 0.07) / 14;
        caja(x, x + 0.03, y0, y1, F - 0.11, F - 0.03, 'metal', 0xd6d8d3);
      }
      for (const h of [0.35, 0.8, 1.2])
        caja(a0, a1, y0 + h, y0 + h + 0.03, F - 0.11, F - 0.03, 'metal', 0xd6d8d3);
    }
    // green lattice opening on the right
    const c0 = 6.95, c1 = 10.25, d0 = y + 1.3, d1 = y + 2.46;
    pano('frente', c0, c1, d0, d1, F - 0.01, 'liso', DK);
    const n = 15;
    for (let i = 0; i <= n; i++) {
      const x = c0 + i * (c1 - c0 - 0.07) / n;
      caja(x, x + 0.07, d0, d1, F - 0.06, F + 0.02, 'concreto', 0x81927a);
    }
    for (let j = 0; j <= 4; j++) {
      const h = d0 + j * (d1 - d0 - 0.07) / 4;
      caja(c0, c1, h, h + 0.07, F - 0.07, F + 0.02, 'concreto', 0x81927a);
    }
  });
  // for-sale banner on the middle window
  aviso('frente', 2.42, 4.78, 7.32, 7.8, F - 0.1, 'EDIFICIO', {fondo: 0xb9c0c4, tinta: 0xa8322f});
  aviso('frente', 2.42, 4.78, 6.42, 7.32, F - 0.1, 'SE VENDE', {fondo: 0xdedfdc, tinta: 0xb02a2a});
  caja(2.42, 4.78, 6.42, 7.8, F - 0.09, F, 'liso', 0xd5d7d4);
  // ground floor behind the yard wall
  ventana('frente', 2.35, 4.85, 0.9, 2.3, F, {vidrio: GL, marco: MA, nx: 4, ny: 2});
  caja(5.7, 6.7, 0, 2.2, F - 0.05, F + 0.05, 'metal', 0x4d5a4c);

  // ---------- left side: windows on the rear stretch ----------
  pisos.forEach((y) => {
    for (const [a, b] of [[7.9, 9.9], [10.15, 12.15], [13.3, 15.6]]) {
      ventana('izq', a, b, y + 0.9, y + 2.5, L, {vidrio: GL, marco: MA, nx: 3, ny: 2, grosor: 0.06});
      caja(L - 0.1, L + 0.05, y + 0.8, y + 0.9, a - 0.08, b + 0.08, 'concreto', 0x6b6a62);
    }
  });
  ventana('izq', 10.15, 12.15, 0.9, 2.3, L, {vidrio: GL, marco: MA, nx: 3, ny: 2});
  ventana('izq', 13.3, 15.6, 0.9, 2.3, L, {vidrio: GL, marco: MA, nx: 3, ny: 2});

  // ---------- back ----------
  for (const y of [0, 2.7, 5.4, 8.1])
    for (const [a, b] of [[2.3, 4.5], [5.1, 6.6], [7.4, 9.6]])
      ventana('fondo', a, b, y + 1, y + 2.4, B, {vidrio: GL, marco: MA, nx: 3, ny: 2});

  // ---------- roof ----------
  techo(L, R, F, B, T + 0.11, 'concreto', 0x77756c);
  caja(2.1, 10.2, T, 12.5, 3.2, 13.6, 'concreto', GR2);
  caja(1.35, 10.44, 12.5, 12.66, 2.3, 14.4, 'concreto', 0x59625a);
  caja(1.3, 10.46, 12.66, 12.78, 2.2, 14.5, 'concreto', 0x7e8a7b);
  // low sheet roof at the right
  inclinado(7.4, 10.4, 12.78, 4.6, 13.5, 8, 'metal', 0x8d8370);
  inclinado(7.4, 10.4, 12.78, 11.4, 13.5, 8, 'metal', 0x8d8370);
  for (const x of [7.4, 10.4])
    cuad([x, 12.78, 4.6], [x, 12.78, 8], [x, 12.78, 11.4], [x, 13.5, 8], 'concreto', 0x82796a);
  // green rooftop lattice
  for (let i = 0; i <= 12; i++) {
    const x = 2.2 + i * 0.32;
    caja(x, x + 0.06, 12.78, 13.65, 9, 9.06, 'metal', 0x3f5846);
  }
  for (let j = 0; j < 4; j++)
    caja(2.2, 6.1, 12.86 + j * 0.24, 12.92 + j * 0.24, 9, 9.06, 'metal', 0x3f5846);
  for (let i = 0; i <= 9; i++) {
    const z = 9 + i * 0.32;
    caja(2.2, 2.26, 12.78, 13.65, z, z + 0.06, 'metal', 0x3f5846);
  }
  for (let j = 0; j < 4; j++)
    caja(2.2, 2.26, 12.86 + j * 0.24, 12.92 + j * 0.24, 9, 11.94, 'metal', 0x3f5846);
  // antennas
  for (const [x, z, h] of [[2.8, 7.4, 14.55], [4, 8.2, 14.3], [9.2, 3.6, 14.1]]) {
    caja(x, x + 0.05, 12.7, h, z, z + 0.05, 'metal', 0x8b8e8d);
    caja(x - 0.6, x + 0.65, h - 0.12, h - 0.08, z, z + 0.05, 'metal', 0x8b8e8d);
    for (let i = 0; i < 5; i++)
      caja(x - 0.55 + i * 0.28, x - 0.52 + i * 0.28, h - 0.12, h - 0.08, z - 0.25, z + 0.3, 'metal', 0x8b8e8d);
  }

  // ---------- front yard wall with mural ----------
  const W = 2.6, ZW = -1.38;
  caja(L, R, 0, W, ZW, -1.2, 'ladrillo', 0x77797a);
  caja(L, L + 0.18, 0, W, -1.2, F, 'ladrillo', BR2);
  caja(R - 0.18, R, 0, W, -1.2, F, 'ladrillo', BR2);
  pano('izq', -1.38, F, 0, W, L - 0.01, 'ladrillo', BR);

  // mural drawing: u,v from 0 to 1 over the wall, n = paint layer
  const P = (u, v, n) => [L + u * (R - L), v * W, ZW - 0.008 * n];
  const q = (n, c, a, b, d, e) =>
    cuad(P(a[0], a[1], n), P(b[0], b[1], n), P(d[0], d[1], n), P(e[0], e[1], n), 'liso', c);
  const disco = (n, c, u, v, r) => {
    const pt = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      pt.push([u + Math.cos(t) * r / (R - L), v + Math.sin(t) * r / W]);
    }
    for (let i = 1; i < 11; i += 2) q(n, c, pt[0], pt[i], pt[i + 1], pt[Math.min(i + 2, 11)]);
  };
  const NE = 0x1d1c1e, AM = 0xe2a93a, NA = 0xc9582f, PI = 0xd08a5c, BL = 0xd9d8d2, GC = 0x8d9092;

  // backgrounds
  q(1, NE, [0, 0.6], [0.2, 0.52], [0.2, 1], [0, 1]);
  q(1, NE, [0.33, 0], [0.68, 0], [0.62, 1], [0.36, 1]);
  q(1, NE, [0.88, 0], [1, 0], [1, 0.5], [0.84, 0.42]);
  q(2, BL, [0, 0.52], [0.09, 0.66], [0.1, 0.58], [0, 0.44]);
  q(2, BL, [0.09, 0.66], [0.18, 0.5], [0.17, 0.42], [0.1, 0.58]);
  // orange car
  q(3, NA, [0.02, 0.12], [0.2, 0.08], [0.2, 0.42], [0.03, 0.38]);
  q(3, NA, [0.08, 0.38], [0.19, 0.4], [0.18, 0.62], [0.11, 0.6]);
  q(4, 0x4a4d50, [0.11, 0.41], [0.17, 0.42], [0.165, 0.56], [0.12, 0.55]);
  disco(4, NE, 0.05, 0.16, 0.36);
  disco(5, BL, 0.05, 0.16, 0.25);
  disco(6, AM, 0.05, 0.16, 0.13);
  // woman: hair, face, neck
  q(3, AM, [0.13, 0.5], [0.33, 0.62], [0.36, 0.98], [0.23, 0.98]);
  q(3, AM, [0.16, 0.12], [0.29, 0.05], [0.33, 0.64], [0.13, 0.52]);
  q(4, 0xf0cb6a, [0.19, 0.3], [0.22, 0.28], [0.3, 0.92], [0.26, 0.93]);
  q(4, PI, [0.28, 0.24], [0.37, 0.2], [0.385, 0.76], [0.31, 0.78]);
  q(4, PI, [0.37, 0.36], [0.405, 0.46], [0.385, 0.56], [0.37, 0.6]);
  q(4, NA, [0.23, 0], [0.36, 0], [0.34, 0.26], [0.28, 0.28]);
  q(5, NE, [0.32, 0.36], [0.365, 0.32], [0.37, 0.4], [0.325, 0.42]);
  q(5, NE, [0.34, 0.62], [0.38, 0.61], [0.38, 0.64], [0.34, 0.66]);
  // lightning between the faces
  q(3, BL, [0.36, 0.12], [0.41, 0.26], [0.42, 0.2], [0.38, 0.05]);
  q(3, BL, [0.41, 0.26], [0.45, 0.1], [0.44, 0.05], [0.4, 0.18]);
  // man: hair, face, neck
  q(3, NE, [0.44, 0.7], [0.61, 0.62], [0.59, 0.98], [0.45, 0.98]);
  q(4, PI, [0.44, 0.24], [0.56, 0.2], [0.57, 0.72], [0.45, 0.78]);
  q(4, PI, [0.41, 0.42], [0.45, 0.34], [0.45, 0.62], [0.435, 0.58]);
  q(4, 0xb8693f, [0.55, 0.42], [0.595, 0.46], [0.59, 0.64], [0.555, 0.62]);
  q(4, NA, [0.47, 0], [0.65, 0], [0.59, 0.32], [0.5, 0.26]);
  q(5, NE, [0.455, 0.6], [0.5, 0.63], [0.5, 0.66], [0.455, 0.64]);
  for (let i = 0; i < 4; i++)
    q(5, NE, [0.46 + i * 0.022, 0.7], [0.466 + i * 0.022, 0.7], [0.466 + i * 0.022, 0.82], [0.46 + i * 0.022, 0.82]);
  // yellow landscape and moon
  q(2, AM, [0.62, 0.6], [0.76, 0.5], [0.72, 0.72], [0.6, 0.98]);
  q(2, AM, [0.74, 0.6], [0.88, 0.42], [0.87, 0.34], [0.72, 0.48]);
  q(2, AM, [0.87, 0.42], [1, 0.56], [1, 0.46], [0.87, 0.34]);
  disco(2, NE, 0.7, 0.88, 0.2);
  disco(3, BL, 0.695, 0.89, 0.11);
  // dark silhouette
  q(3, NE, [0.82, 0.46], [0.95, 0.5], [0.91, 0.68], [0.86, 0.66]);
  disco(3, NE, 0.885, 0.79, 0.37);
  q(3, NE, [0.76, 0.6], [0.79, 0.62], [0.8, 0.98], [0.77, 0.98]);
  // white and grey car
  q(3, BL, [0.62, 0.08], [0.9, 0.05], [0.88, 0.34], [0.61, 0.38]);
  q(3, GC, [0.61, 0.38], [0.79, 0.35], [0.75, 0.64], [0.63, 0.66]);
  q(4, 0x35393d, [0.64, 0.42], [0.69, 0.41], [0.69, 0.6], [0.645, 0.6]);
  q(4, 0x35393d, [0.705, 0.41], [0.77, 0.4], [0.74, 0.59], [0.705, 0.6]);
  q(4, AM, [0.675, 0.16], [0.715, 0.16], [0.705, 0.29], [0.685, 0.29]);
  for (let i = 0; i < 3; i++)
    q(4, i % 2 ? NE : AM, [0.79 + i * 0.025, 0.2], [0.815 + i * 0.025, 0.2], [0.815 + i * 0.025, 0.34], [0.79 + i * 0.025, 0.34]);
  disco(5, GC, 0.89, 0.2, 0.5);
  disco(6, NE, 0.89, 0.18, 0.41);
  disco(7, BL, 0.89, 0.18, 0.29);
  disco(8, AM, 0.89, 0.18, 0.14);
  // lettering
  aviso('frente', L + 0.55, L + 1.5, 2.08, 2.42, ZW - 0.03, 'NOVIA!', {fondo: NE, tinta: 0xe0532b});
  aviso('frente', R - 0.95, R - 0.08, 0.98, 1.16, ZW - 0.03, '@CEROKER', {fondo: NE, tinta: 0xf0f0ec});
}
