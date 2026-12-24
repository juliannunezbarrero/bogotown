export const medidas = { ancho: 15.6, fondo: 10.0, alto: 10.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.6, X0 = 0.1, ZB = 9.9;      // right end, left wall, back wall
  const F = 1.1, G = 1.9;                  // upper floors plane, recessed ground floor plane
  const CX = 1.3, CZ = 2.7;                // chamfered corner, upper floors
  const GX0 = 0.4, GX1 = 1.4, GZ = 3.1;    // chamfered corner, ground floor
  const YS = 3.04, YR = 8.6, YT = 8.95;    // overhang, roof slab, parapet top
  const BL = 0xdedddb, BL2 = 0xc9c8c4, GR = 0xb3b1ac, AZ = 0x1d4798, AZ2 = 0x1c3f7c;
  const OSC = 0x17181b, VID = 0x3a444c, MAR = 0xd8d8d4, REJA = 0xe4e2da;

  // ---------- helpers ----------
  const oblicuo = (xa, za, xb, zb) => {
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    return (t0, t1, y0, y1, off, mat, col) => {
      const P = (t, y) => [Math.max(0, xa + dx * t + nx * off), y, za + dz * t + nz * off];
      cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), mat, col);
    };
  };
  const chaf = oblicuo(X0, CZ, CX, F);
  const chafPB = oblicuo(GX0, GZ, GX1, G);
  const ventanaObl = (f, t0, t1, y0, y1, bars) => {
    f(t0 - 0.03, t1 + 0.03, y0 - 0.06, y1 + 0.06, 0.02, 'metal', MAR);
    f(t0, t1, y0, y1, 0.04, 'vidrio', VID);
    const n = bars || 2;
    for (let i = 1; i < n; i++) {
      const t = t0 + (t1 - t0) * i / n;
      f(t - 0.01, t + 0.01, y0, y1, 0.06, 'metal', MAR);
    }
    if (bars) {
      for (let j = 1; j < 4; j++) {
        const y = y0 + (y1 - y0) * j / 4;
        f(t0, t1, y - 0.015, y + 0.015, 0.06, 'metal', MAR);
      }
    }
  };
  const reja = (a0, a1, y0, y1, p, n, m, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, p - 0.1, p, 'metal', col);
    }
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.016, y + 0.016, p - 0.11, p, 'metal', col);
    }
  };
  const disco = (cx, cy, z, r, mat, col) => {
    const n = 16, P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), mat, col);
  };
  const cuna = (xa, za, xb, zb, y, mat, col) =>
    cuad([xa, y, za], [(xa + xb) / 2, y, (za + zb) / 2], [xb, y, zb], [xb, y, za], mat, col);

  // ---------- ground floor volume ----------
  caja(GX0, GX1, 0, YS, GZ, ZB, 'liso', BL);
  chafPB(0, 1, 0, YS, 0, 'liso', BL);
  caja(GX1, 2.35, 0, YS, G, ZB, 'liso', BL);
  caja(2.35, 4.05, 0, YS, 2.9, ZB, 'liso', OSC);
  caja(2.35, 4.05, 2.35, YS, G, 2.9, 'liso', BL);
  caja(4.05, 5.7, 0, YS, G, ZB, 'liso', BL);
  caja(5.7, 12.2, 0, YS, G, ZB, 'liso', AZ);
  caja(12.2, 15.2, 0, YS, 3.6, ZB, 'liso', OSC);
  caja(12.2, 15.2, 2.7, YS, G, 3.6, 'liso', AZ);
  caja(15.2, W, 0, YS, G, ZB, 'liso', AZ);
  // recess ceilings and floors
  cuad([2.35, 2.34, G], [4.05, 2.34, G], [4.05, 2.34, 2.9], [2.35, 2.34, 2.9], 'liso', 0x55534f);
  cuad([12.2, 2.69, G], [15.2, 2.69, G], [15.2, 2.69, 3.6], [12.2, 2.69, 3.6], 'liso', 0x55534f);
  techo(2.35, 4.05, G, 2.9, 0.03, 'liso', 0x8c857b);
  techo(12.2, 15.2, G, 3.6, 0.03, 'liso', 0x8c857b);

  // ---------- upper floors volume ----------
  caja(CX, W, YS, YR, F, ZB, 'liso', BL);
  caja(X0, CX, YS, YR, CZ, ZB, 'liso', BL);
  chaf(0, 1, YS, YT, 0, 'liso', BL2);
  cuna(X0, CZ, CX, F, YR, 'concreto', GR);
  // soffit
  cuna(X0, CZ, CX, F, YS, 'liso', BL2);
  cuad([CX, YS, F], [W, YS, F], [W, YS, CZ], [CX, YS, CZ], 'liso', BL2);
  cuad([X0, YS - 0.005, CZ], [GX1, YS - 0.005, CZ], [GX1, YS - 0.005, ZB], [X0, YS - 0.005, ZB], 'liso', BL2);

  // ---------- roof and parapets ----------
  techo(X0, W, CZ, ZB, YR + 0.01, 'concreto', 0x9a9893);
  techo(CX, W, F, CZ, YR + 0.01, 'concreto', 0x9a9893);
  caja(CX, W, 8.55, YT, F - 0.07, F + 0.15, 'concreto', 0xcfcdc8);
  chaf(0, 1, 8.55, YT, 0.07, 'concreto', 0xc2c0bb);
  chaf(0, 1, 8.55, YT, -0.14, 'concreto', 0xc2c0bb);
  cuad([X0, YT, CZ], [CX, YT, F - 0.07], [CX, YT, F + 0.15], [X0 + 0.15, YT, CZ + 0.05], 'concreto', GR);
  caja(X0 - 0.05, X0 + 0.15, 8.55, YT, CZ, ZB, 'concreto', 0xcfcdc8);
  caja(W - 0.15, W, YR, YT, F + 0.15, ZB, 'concreto', 0xcfcdc8);
  caja(X0, W, YR, YT, ZB - 0.15, ZB, 'concreto', 0xcfcdc8);
  // floor line between 2nd and 3rd storeys
  caja(CX, W, 5.98, 6.05, F - 0.04, F, 'liso', BL2);
  chaf(0, 1, 5.98, 6.05, 0.04, 'liso', BL);
  caja(X0 - 0.04, X0, 5.98, 6.05, CZ, ZB, 'liso', BL2);

  // ---------- main facade windows ----------
  const v3 = [[2.2, 4.1], [5.7, 7.6], [9.3, 11.3], [13.5, 15.1]];
  for (const [a, b] of v3) {
    ventana('frente', a, b, 7.15, 8.38, F, { vidrio: VID, marco: MAR, grosor: 0.05, nx: 3, ny: 1 });
    caja(a - 0.05, b + 0.05, 7.07, 7.14, F - 0.09, F, 'concreto', BL2);
  }
  const v2 = [[2.3, 4.25], [5.85, 7.9], [9.5, 11.55], [13.8, 15.4]];
  for (const [a, b] of v2) {
    ventana('frente', a, b, 4.5, 5.75, F, { vidrio: 0x333a3f, marco: MAR, grosor: 0.05, nx: 3, ny: 1 });
    reja(a + 0.04, b - 0.04, 4.54, 5.71, F, 10, 4, 0xbfc0bc);
    caja(a - 0.05, b + 0.05, 4.42, 4.49, F - 0.11, F, 'concreto', BL2);
  }
  pano('frente', 1.98, 2.26, 4.5, 5.75, F - 0.02, 'liso', 0xeceae5);
  // chamfered corner
  ventanaObl(chaf, 0.16, 0.77, 7.05, 8.3, 0);
  ventanaObl(chaf, 0.26, 0.86, 4.42, 5.7, 4);
  ventanaObl(chafPB, 0.1, 0.9, 1.15, 2.75, 6);

  // ---------- signs on the upper wall ----------
  // veterinary banner
  pano('frente', 7.75, 13.4, 6.08, 7.05, F - 0.05, 'liso', 0xe6cf25);
  aviso('frente', 7.85, 13.3, 6.74, 7.03, F - 0.07, 'POLICLINICA VETERINARIA', { fondo: 0xe6cf25, tinta: 0x2b2a20 });
  aviso('frente', 9.5, 11.7, 6.42, 6.73, F - 0.07, 'NORTE', { fondo: 0xe6cf25, tinta: 0x2b2a20 });
  aviso('frente', 9.1, 12.1, 6.1, 6.41, F - 0.07, '3134451147', { fondo: 0xe6cf25, tinta: 0x2b2a20 });
  disco(8.35, 6.42, F - 0.07, 0.24, 'liso', 0x9fc3bd);
  disco(12.8, 6.42, F - 0.07, 0.24, 'liso', 0x9fc3bd);

  // Suzuki light box
  caja(6.65, 10.2, 3.22, 4.25, F - 0.2, F, 'metal', 0xa9abad);
  pano('frente', 6.72, 10.13, 3.29, 4.18, F - 0.215, 'liso', 0xf0f0ee);
  aviso('frente', 7.6, 10.05, 3.42, 4.05, F - 0.23, 'SUZUKI', { fondo: 0xf0f0ee, tinta: 0x1b3f8f });
  const S = (u, v) => [6.85 + u * 0.66, 3.42 + v * 0.64, F - 0.235];
  const RJ = 0xd3202f;
  cuad(S(0.5, 1), S(0, 0.6), S(0.25, 0.42), S(0.75, 0.8), 'liso', RJ);
  cuad(S(0.5, 0), S(1, 0.4), S(0.75, 0.58), S(0.25, 0.2), 'liso', RJ);
  cuad(S(0.25, 0.42), S(0.5, 0.62), S(0.75, 0.58), S(0.5, 0.38), 'liso', RJ);

  // blue dealer fascia
  caja(10.25, W, 3.06, 4.4, F - 0.08, F, 'liso', AZ2);
  aviso('frente', 12.3, 15.5, 3.16, 3.62, F - 0.1, 'Suzuki Portal Norte', { fondo: AZ2, tinta: 0xf4f4f4 });

  // cafe sign
  caja(1.55, 4.1, 3.04, 3.87, F - 0.14, F, 'liso', 0x3a352a);
  pano('frente', 1.6, 2.2, 3.09, 3.82, F - 0.155, 'liso', 0x4b4232);
  pano('frente', 2.2, 4.05, 3.09, 3.82, F - 0.155, 'liso', 0xb3a67c);
  disco(1.9, 3.46, F - 0.17, 0.2, 'liso', 0xb9a978);
  disco(2.8, 3.46, F - 0.17, 0.36, 'liso', 0x1d1b18);
  disco(2.8, 3.46, F - 0.18, 0.32, 'liso', 0xe9e2cc);
  disco(2.8, 3.46, F - 0.19, 0.29, 'liso', 0x1d1b18);
  aviso('frente', 2.58, 3.02, 3.34, 3.58, F - 0.2, 'Max', { fondo: 0x1d1b18, tinta: 0xf2ecd8 });

  // floodlights and small cameras
  for (const x of [3.05, 8.65]) {
    caja(x - 0.02, x + 0.02, 4.28, 4.36, F - 0.35, F, 'metal', 0x2a2a2a);
    caja(x - 0.16, x + 0.16, 4.24, 4.38, F - 0.45, F - 0.33, 'metal', 0x2a2a2a);
  }
  for (const x of [4.95, 8.4]) caja(x - 0.05, x + 0.05, 8.42, 8.52, F - 0.25, F, 'metal', 0x2b2b2b);

  // ---------- ground floor: cafe ----------
  pano('frente', 1.45, 2.22, 0.35, 2.35, G - 0.03, 'liso', 0xe2902c);
  pano('frente', 1.52, 2.15, 1.85, 2.25, G - 0.045, 'liso', 0xb7352c);
  rejilla(1.52, 2.15, 0.45, 1.8, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, G - 0.045, 'liso', (i + j) % 2 ? 0xf0cf62 : 0xc8472e);
  }, { margenX: 0.05, margenY: 0.06 });
  // entrance frame, interior shelf glass and freezer counter in the opening
  caja(2.35, 2.42, 0, 2.35, G - 0.03, G + 0.06, 'metal', 0x3a3a3a);
  caja(3.98, 4.05, 0, 2.35, G - 0.03, G + 0.06, 'metal', 0x3a3a3a);
  caja(2.35, 4.05, 2.28, 2.35, G - 0.03, G + 0.06, 'metal', 0x3a3a3a);
  pano('frente', 2.45, 3.95, 0.9, 2.2, 2.88, 'vidrio', 0x24282b);
  // high barred window, menu posters, graffitied door
  ventana('frente', 4.3, 5.1, 2.32, 2.8, G, { vidrio: 0x30363a, marco: MAR, grosor: 0.04, nx: 4, ny: 2 });
  pano('frente', 4.35, 5.08, 0.35, 2.18, G - 0.03, 'liso', 0xc9675f);
  rejilla(4.38, 5.05, 0.4, 2.13, 2, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, G - 0.045, 'liso', (i + j) % 2 ? 0xe6d8c4 : 0xa8433f);
  }, { margenX: 0.04, margenY: 0.05 });
  caja(5.14, 5.68, 0, 2.2, G - 0.04, G, 'metal', 0x56705a);
  cuad([5.2, 0.4, G - 0.05], [5.45, 0.3, G - 0.05], [5.62, 1.5, G - 0.05], [5.3, 1.8, G - 0.05], 'liso', 0x8fae8a);
  cuad([5.22, 1.1, G - 0.06], [5.6, 0.7, G - 0.06], [5.6, 0.95, G - 0.06], [5.22, 1.4, G - 0.06], 'liso', 0x2f3b35);

  // ---------- ground floor: motorcycle dealer ----------
  const esc = [[5.95, 8.9, 5, 18], [9.5, 11.85, 4, 14]];
  for (const [a, b, n, k] of esc) {
    ventana('frente', a, b, 0.8, 2.75, G, { vidrio: 0x39443f, marco: REJA, grosor: 0.06, nx: n, ny: 1 });
    reja(a + 0.05, b - 0.05, 0.85, 2.7, G, k, 4, REJA);
    caja(a - 0.05, b + 0.05, 0.7, 0.79, G - 0.12, G, 'liso', AZ2);
  }
  pano('frente', 5.7, 12.2, 0, 0.3, G - 0.02, 'liso', 0x17356f);
  for (let j = 0; j < 4; j++) {
    pano('frente', 9.02, 9.38, 0.9 + j * 0.47, 1.31 + j * 0.47, G - 0.03, 'liso', [0xd9dde0, 0x6d94c4, 0xe6e3d8, 0xc75a42][j]);
  }
  // showroom opening: rolled-up shutter, guides, dark glazed back
  caja(12.2, 15.2, 2.5, 2.7, G + 0.02, G + 0.28, 'metal', 0x8d9196);
  caja(12.2, 12.27, 0, 2.7, G - 0.03, G + 0.1, 'metal', 0x8d9196);
  caja(15.13, 15.2, 0, 2.7, G - 0.03, G + 0.1, 'metal', 0x8d9196);
  pano('frente', 12.4, 15.0, 0.1, 2.3, 3.58, 'vidrio', 0x1f2429);
  pano('frente', 12.4, 15.0, 2.32, 2.6, 3.58, 'liso', AZ);
  pano('frente', 15.23, 15.57, 0.7, 2.4, G - 0.03, 'liso', 0x3c6fc0);

  // ---------- left side, along the alley ----------
  const vz = [[3.7, 5.2], [6.0, 7.5], [8.2, 9.4]];
  for (const [a, b] of vz) {
    ventana('izq', a, b, 7.15, 8.38, X0, { vidrio: VID, marco: MAR, grosor: 0.05, nx: 3, ny: 1 });
    ventana('izq', a, b, 4.5, 5.75, X0, { vidrio: 0x333a3f, marco: MAR, grosor: 0.05, nx: 6, ny: 3 });
  }
  ventana('izq', 3.6, 5.2, 1.15, 2.7, GX0, { vidrio: 0x333a3f, marco: MAR, grosor: 0.05, nx: 6, ny: 3 });
  caja(GX0 - 0.05, GX0, 0, 2.25, 6.6, 7.6, 'metal', 0x6a6d70);
  pano('izq', 6.68, 7.52, 0.08, 2.17, GX0 - 0.06, 'metal', 0x85888a);

  // ---------- back ----------
  for (const [a, b] of [[1.8, 3.4], [6.2, 7.8], [10.6, 12.2]]) {
    ventana('fondo', a, b, 7.2, 8.3, ZB, { vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1 });
    ventana('fondo', a, b, 4.5, 5.6, ZB, { vidrio: VID, marco: MAR, grosor: 0.05, nx: 2, ny: 1 });
  }

  // ---------- rooftop: aerial and satellite dishes ----------
  caja(14.08, 14.12, YR, 10.03, 1.6, 1.64, 'metal', 0x8b8b88);
  caja(13.8, 14.42, 9.92, 9.95, 1.6, 1.64, 'metal', 0x8b8b88);
  caja(13.9, 14.32, 9.62, 9.65, 1.6, 1.64, 'metal', 0x8b8b88);
  caja(13.95, 14.25, 9.35, 9.38, 1.6, 1.64, 'metal', 0x8b8b88);
  for (const [x, y, r] of [[14.65, 9.5, 0.29], [15.25, 9.22, 0.27]]) {
    caja(x - 0.03, x + 0.03, YR, y, 1.7, 1.76, 'metal', 0x55565a);
    disco(x, y, 1.69, r, 'metal', 0x3c3e42);
    caja(x - 0.015, x + 0.015, y - 0.015, y + 0.015, 1.42, 1.7, 'metal', 0x55565a);
  }
}
