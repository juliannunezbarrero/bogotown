export const medidas = { ancho: 48.1, fondo: 23.7, alto: 28.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa97a57, BRC = 0xba8d69, BRO = 0x94664a, BRW = 0xad7552;
  const DARK = 0x51494c, LOSA = 0xd0cbc1, MARCO = 0x1f2123, BLANCO = 0xd8d3c8;
  const VID = 0x4d5b64, CORT = 0xaab4b8, BAL = 0xa9bec6, GRIS = 0x8b8984;
  const H = 2.9;
  const F = k => 5.5 + H * (k - 2); // floor level of storey k (2..8)
  const R = F(9);                   // roof level, 25.8
  const ZW = 2.1, ZB = 0.6, ZT = 20;

  // ---------- main volumes ----------
  caja(0, 47.9, 0, 5.2, 1.6, 23.4, 'ladrillo', BR);
  caja(0, 42, 5.2, R, ZW, ZT, 'ladrillo', BR);
  caja(42, 47.9, 5.0, 14.2, 0.7, ZT, 'ladrillo', BRW);
  techo(0.2, 47.7, ZT, 23.2, 5.23, 'concreto', GRIS);

  // ---------- ground floor ----------
  caja(0, 47.9, 4.15, 5.2, 0.9, 1.7, 'ladrillo', BRO);
  caja(0, 47.9, 3.9, 4.15, 0.75, 1.7, 'liso', BLANCO);
  caja(28.0, 29.0, 4.45, 4.9, 0.86, 0.92, 'liso', 0xcdb79c);
  const pil = [0.5, 4.3, 8.4, 13.5, 18.7, 26.9, 31.9, 38.5];
  for (const c of pil) caja(c - 0.5, c + 0.5, 0, 3.9, 0.95, 1.7, 'ladrillo', BRC);
  caja(46.4, 47.9, 0, 3.9, 0.8, 1.7, 'concreto', 0xa5a29d);
  // glazed shopfronts / lobby
  const vit = [[4.8, 7.9, 3], [8.9, 13.0, 4], [14.0, 18.2, 4], [27.4, 31.4, 4], [32.4, 38.0, 5]];
  for (const [a, b, n] of vit) {
    ventana('frente', a, b, 0.12, 3.85, 1.58, {vidrio: 0x2f3a3e, marco: MARCO, nx: n, ny: 1, grosor: 0.05});
  }
  // main entrance with tall timber door
  ventana('frente', 19.2, 21.45, 0.05, 3.85, 1.58, {vidrio: 0x2f3a3e, marco: 0x5d6060, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 23.5, 26.4, 0.05, 3.85, 1.58, {vidrio: 0x2f3a3e, marco: 0x5d6060, nx: 3, ny: 1, grosor: 0.05});
  caja(19.2, 21.45, 1.2, 1.27, 1.5, 1.62, 'metal', 0x9b9f9f);
  caja(23.5, 26.4, 1.2, 1.27, 1.5, 1.62, 'metal', 0x9b9f9f);
  caja(21.45, 23.5, 0, 3.9, 1.35, 1.62, 'liso', 0x5b3b22);
  caja(21.8, 23.25, 0.05, 3.7, 1.29, 1.37, 'liso', 0x7a5130);
  for (let i = 1; i < 6; i++) caja(21.85, 23.2, i * 0.61, i * 0.61 + 0.025, 1.275, 1.3, 'liso', 0x4b301b);
  caja(22.9, 22.97, 0.6, 2.5, 1.2, 1.3, 'metal', 0x151515);
  // garage shutters
  for (const [a, b] of [[1.0, 3.8], [39.0, 46.4]]) {
    pano('frente', a, b, 0, 3.9, 1.56, 'metal', 0x1d1d1f);
    for (let i = 0; i < 19; i++) caja(a, b, 0.12 + i * 0.2, 0.2 + i * 0.2, 1.48, 1.58, 'metal', 0x343336);
  }

  // ---------- entrance garden: planted beds and four potted cypresses ----------
  const seto = (a, b) => {
    caja(a, b, 0, 0.3, -0.9, 0.9, 'concreto', 0xc9c4b8);
    caja(a + 0.12, b - 0.12, 0.25, 0.48, -0.78, 0.8, 'liso', 0x8c9440);
    const n = Math.round((b - a) / 0.75), w = (b - a - 0.5) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.25 + i * w, h = 0.86 + 0.14 * Math.sin(i * 2.3 + a);
      caja(x, x + w * 0.96, 0.4, h, 0.02, 0.76, 'liso', [0x3f5229, 0x4a5e2f, 0x37482a][i % 3]);
    }
  };
  seto(4.6, 18.4);
  seto(27.2, 38.2);
  const cipres = (cx, cz, alto) => {
    caja(cx - 0.24, cx + 0.24, 0, 0.5, cz - 0.24, cz + 0.24, 'concreto', 0xb9b6ae);
    const anillo = [[0.46, 0.1], [0.9, 0.27], [1.7, 0.29], [alto - 0.9, 0.17], [alto, 0.015]];
    for (let k = 1; k < anillo.length; k++) {
      const [y0, r0] = anillo[k - 1], [y1, r1] = anillo[k];
      for (let i = 0; i < 7; i++) {
        const a = i * 2 * Math.PI / 7, b = (i + 1) * 2 * Math.PI / 7;
        cuad([cx + r0 * Math.cos(a), y0, cz + r0 * Math.sin(a)], [cx + r0 * Math.cos(b), y0, cz + r0 * Math.sin(b)],
          [cx + r1 * Math.cos(b), y1, cz + r1 * Math.sin(b)], [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)], 'liso', (i + k) % 2 ? 0x34482a : 0x3f5531);
      }
    }
  };
  caja(18.5, 27.1, 0, 0.08, 0.1, 1.6, 'concreto', 0x8f9294);
  cipres(19.6, 0.55, 3.5);
  cipres(21.1, 0.55, 3.3);
  cipres(23.9, 0.55, 3.6);
  cipres(25.4, 0.55, 3.35);

  // ---------- balcony slabs ----------
  for (let k = 2; k <= 8; k++) {
    caja(0, 42, F(k) - 0.3, F(k), ZB, ZW + 0.05, 'liso', LOSA);
  }
  caja(0, 37.6, R - 0.3, R, ZB, ZW + 0.05, 'liso', LOSA);

  // ---------- brick fins between apartments ----------
  for (let k = 2; k <= 8; k++) {
    const y0 = F(k), y1 = F(k + 1) - 0.3;
    for (const c of [2.7, 10.7, 18.7, 26.7]) caja(c - 0.15, c + 0.15, y0, y1, 0.76, ZW + 0.05, 'ladrillo', BRC);
    if (k === 4) caja(35.05, 35.35, y0, y1, 0.76, ZW + 0.05, 'ladrillo', BRC);
    if (k <= 4) caja(39.25, 39.55, y0, y1, 0.76, ZW + 0.05, 'ladrillo', BRC);
  }
  // brick pier with small square windows, storeys 5-8
  caja(37.6, 39.4, F(5) - 0.3, 27.0, 0.5, ZW + 0.05, 'ladrillo', BRW);
  for (let k = 5; k <= 8; k++) {
    ventana('frente', 38.0, 39.0, F(k) + 0.7, F(k) + 2.2, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- facade windows ----------
  const comun = [
    [11.6, 14.0, 3], [14.4, 15.5, 2], [16.1, 18.5, 3],
    [19.5, 21.9, 3], [22.8, 24.2, 2], [24.8, 26.5, 2],
    [27.1, 29.4, 3], [30.2, 31.4, 2]
  ];
  for (let k = 2; k <= 8; k++) {
    let v = comun.slice();
    if (k <= 3) v = v.concat([[0.6, 2.2, 2], [3.1, 5.4, 3], [5.8, 6.8, 2], [8.0, 10.2, 3], [31.8, 33.9, 3], [35.9, 38.2, 3], [39.8, 41.5, 2]]);
    else if (k === 4) v = v.concat([[0.6, 2.2, 2], [3.1, 5.4, 3], [6.2, 7.4, 2], [8.0, 10.2, 3], [31.8, 33.9, 3], [35.9, 38.2, 3], [39.8, 41.5, 2]]);
    else v = v.concat([[0.6, 2.2, 2], [5.0, 7.2, 3], [8.0, 10.2, 3], [32.9, 34.3, 2], [35.0, 37.2, 3], [39.8, 41.5, 2]]);
    v.forEach(([a, b, n], i) => {
      const claro = (i * 5 + k * 3) % 7 < 3;
      ventana('frente', a, b, F(k) + 0.06, F(k) + 2.4, ZW, {vidrio: claro ? CORT : VID, marco: MARCO, nx: n, ny: 1});
    });
  }

  // ---------- glass balustrades ----------
  const rail = (a, b, k) => {
    const n = Math.max(1, Math.round((b - a) / 4)), w = (b - a) / n;
    for (let i = 0; i < n; i++) baranda('frente', a + i * w, a + (i + 1) * w, F(k), 0.68, {alto: 1.05, color: 0x7b8285, vidrio: BAL});
  };
  for (let k = 2; k <= 8; k++) {
    const tramos = k <= 3 ? [[0.08, 7.0], [7.6, 34.9], [35.5, 42]]
      : k === 4 ? [[0.08, 42]]
      : [[0.08, 4.0], [4.6, 31.9], [32.5, 37.6], [39.4, 41.92]];
    for (const [a, b] of tramos) rail(a, b, k);
    baranda('izq', 0.7, ZW, F(k), 0.08, {alto: 1.05, color: 0x7b8285, vidrio: BAL});
    if (k >= 5) baranda('der', 0.7, ZW, F(k), 41.92, {alto: 1.05, color: 0x7b8285, vidrio: BAL});
  }

  // ---------- the two offset dark frames ----------
  const marcoGrande = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y0 + 0.65, 0.25, 0.66, 'metal', DARK);
    caja(x0, x1, y1 - 0.6, y1, 0.25, 0.66, 'metal', DARK);
    caja(x0, x0 + 0.6, y0 + 0.65, y1 - 0.6, 0.25, ZW + 0.02, 'metal', DARK);
    caja(x1 - 0.6, x1, y0 + 0.65, y1 - 0.6, 0.25, ZW + 0.02, 'metal', DARK);
  };
  marcoGrande(7.0, 35.5, F(2) - 0.6, F(4) + 0.05);
  marcoGrande(4.0, 32.5, F(5) - 0.6, R + 0.3);

  // ---------- low right wing ----------
  for (let k = 2; k <= 4; k++) {
    ventana('frente', 42.7, 45.3, F(k) + 0.55, F(k) + 2.25, 0.7, {vidrio: 0xc3cbce, marco: MARCO, nx: 2, saliente: 0.05});
  }
  caja(42, 47.9, 14.2, 15.0, 0.7, 0.95, 'ladrillo', BRW);
  caja(47.65, 47.9, 14.2, 15.0, 0.95, ZT, 'ladrillo', BRW);
  caja(42, 47.65, 14.2, 15.0, ZT - 0.25, ZT, 'ladrillo', BRW);
  techo(42, 47.65, 0.95, ZT - 0.25, 14.23, 'concreto', GRIS);
  baranda('frente', 42.05, 47.8, 15.0, 0.82, {alto: 0.5, color: 0x8b9296, vidrio: BAL});
  baranda('der', 0.85, 8, 15.0, 47.78, {alto: 0.5, color: 0x8b9296, vidrio: BAL});

  // ---------- right side of the tower, above the wing ----------
  for (let k = 5; k <= 8; k++) {
    for (const z of [6.2, 10.6, 15.6]) {
      ventana('der', z, z + 1.1, F(k) + 0.95, F(k) + 2.3, 42, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
  // ---------- left side: mostly blank wall with small windows ----------
  for (let k = 2; k <= 8; k++) {
    for (const z of [7.0, 14.0]) {
      ventana('izq', z, z + 1.1, F(k) + 0.95, F(k) + 2.3, 0, {vidrio: VID, marco: MARCO, nx: 2});
    }
    caja(-0.0, 0.06, F(k) - 0.3, F(k), 0.6, 2.1, 'liso', LOSA);
  }

  // ---------- back ----------
  for (let k = 2; k <= 8; k++) {
    for (let i = 0; i < 10; i++) {
      const a = 1.2 + i * 4.1, w = i % 2 ? 1.5 : 2.4;
      ventana('fondo', a, a + w, F(k) + (i % 2 ? 0.9 : 0.3), F(k) + 2.35, ZT, {vidrio: (i + k) % 3 ? VID : CORT, marco: MARCO, nx: 2});
    }
    caja(0, 42, F(k) - 0.25, F(k), ZT - 0.05, ZT + 0.08, 'liso', LOSA);
    if (k <= 4) ventana('fondo', 43.4, 46.2, F(k) + 0.6, F(k) + 2.3, ZT, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (let i = 0; i < 8; i++) {
    ventana('fondo', 2 + i * 5.8, 4.6 + i * 5.8, 1.1, 3.3, 23.4, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- roof ----------
  techo(0.25, 41.75, ZW, ZT - 0.25, R + 0.03, 'concreto', GRIS);
  caja(0, 37.6, R, R + 0.8, ZW, ZW + 0.25, 'ladrillo', BR);
  caja(0, 0.25, R, R + 0.8, ZW + 0.25, ZT, 'ladrillo', BR);
  caja(0.25, 41.75, R, R + 0.8, ZT - 0.25, ZT, 'ladrillo', BR);
  caja(37.6, 42, R, 27.0, ZW, ZW + 0.25, 'ladrillo', BRW);
  caja(41.75, 42, R, 27.0, ZW + 0.25, ZT, 'ladrillo', BR);
  caja(0, 37.6, R + 0.8, R + 0.87, ZW - 0.04, ZW + 0.29, 'liso', LOSA);
  // stair / lift core and services
  caja(19, 26, R, 28.7, 9, 15, 'ladrillo', BR);
  techo(18.95, 26.05, 8.95, 15.05, 28.74, 'concreto', 0x7d7b77);
  ventana('frente', 20, 21, R + 0.1, R + 2.2, 9, {vidrio: 0x3b4246, marco: MARCO});
  caja(33, 36.5, R, 27.9, 10, 14, 'concreto', 0xa9a59d);
  caja(8, 9.6, R, 27.0, 11, 12.4, 'metal', 0x9da2a4);
  caja(11, 12.6, R, 27.0, 11, 12.4, 'metal', 0x9da2a4);
}
