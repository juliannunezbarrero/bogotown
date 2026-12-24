export const medidas = { ancho: 29.0, fondo: 24.7, alto: 23.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e3, JUNTA = 0xb4b5b4, NEGRO = 0x17181a, BANDA = 0x2a3038, BANDA2 = 0x3b434c;
  const AZUL = 0x2b4a88, AZUL2 = 0x223c70, MARCO = 0x1c2024, SOF = 0xd6d2ca, GRIS = 0xc9c9c5;
  const VID = [0x5b6167, 0x8f8b80, 0x4a5056, 0x9a968b, 0x6b6d6c];
  const Y0 = 4.9, H = 2.85, YB = Y0 + H, YR = 19.6, YP = 20.7;

  // ---- helpers for oblique walls (outward normal on the right of a->b) ----
  const T = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, p: (s, y, o) => [ax + ux * s + uz * o, y, az + uz * s - ux * o] };
  };
  const q = (e, s0, s1, y0, y1, o, m, c) =>
    cuad(e.p(s0, y0, o), e.p(s1, y0, o), e.p(s1, y1, o), e.p(s0, y1, o), m, c);
  const ventO = (e, s0, s1, y0, y1, n, k) => {
    q(e, s0, s1, y0, y1, 0.03, 'metal', MARCO);
    const w = (s1 - s0) / n;
    for (let i = 0; i < n; i++)
      q(e, s0 + i * w + 0.04, s0 + (i + 1) * w - 0.04, y0 + 0.05, y1 - 0.05, 0.06, 'vidrio', VID[(i * 3 + k) % 5]);
  };
  const pretil = (e, y) => {
    q(e, 0, e.L, YR, y, -0.3, 'liso', GRIS);
    cuad(e.p(0, y, 0), e.p(e.L, y, 0), e.p(e.L, y, -0.3), e.p(0, y, -0.3), 'liso', BL);
  };
  const horiz = (pts, y, m, c) =>
    cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]], [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], m, c);

  // ---- perimeter ----
  const A = [3.4, 0], B = [23.2, 0], C = [24.5, 6.6], D = [28.85, 6.6], M = [28.5, 13.6], E = [28.15, 20.45];
  const F = [17.55, 20.65], G = [17.65, 24.55], I = [12.87, 24.55], J = [0.15, 8.2], K = [4.55, 3.2];
  const t = (a, b) => T(a[0], a[1], b[0], b[1]);
  const eDer = t(B, C), eAla = t(C, D), eAz = t(D, M), eDer2 = t(M, E), eF1 = t(E, F), eF2 = t(F, G), eF3 = t(G, I);
  const eIzq = t(I, J), eObl = t(J, K), ePil = t(K, A);

  q(eDer, 0, eDer.L, 0, YP, 0, 'liso', BL);
  q(eAla, 0, eAla.L, 0, 23.2, 0, 'liso', AZUL);
  q(eAz, 0, eAz.L, 0, 23.2, 0, 'liso', AZUL);
  for (const e of [eDer2, eF1, eF2, eF3, eIzq, eObl, ePil]) q(e, 0, e.L, 0, YP, 0, 'liso', BL);
  for (const e of [eDer, eDer2, eF1, eF2, eF3, eIzq, eObl, ePil]) pretil(e, YP);

  // roof deck
  const RC = 0x8b8a86;
  horiz([A, B, C, K], YR, 'concreto', RC);
  horiz([K, C, F, J], YR, 'concreto', RC);
  horiz([C, D, E, F], YR, 'concreto', RC);
  horiz([J, F, G, I], YR, 'concreto', RC);

  // blue tower rising above the roof
  const N = [22.5, 13.6];
  const tB = t(M, N), tI = t(N, C);
  q(tB, 0, tB.L, YR, 23.2, 0, 'liso', AZUL);
  q(tI, 0, tI.L, YR, 23.2, 0, 'liso', AZUL);
  horiz([C, D, M, N], 23.2, 'concreto', 0x6d7380);
  caja(18.3, 23.2, YR, 21.9, 9.2, 13.5, 'liso', AZUL2);
  caja(10.5, 14.5, YR, 21.6, 12.5, 16, 'liso', GRIS);
  pano('frente', 12, 12.9, YR, 21.4, 12.47, 'metal', 0x555a5e);
  caja(7.5, 9, YR, 20.6, 8.5, 10, 'metal', 0x9a9c9c);

  // ---- main facade: white portal ----
  caja(3.54, 5.6, 0, YP, 0.01, 0.4, 'liso', BL);
  pano('frente', 3.4, 5.6, 0, YP, 0, 'liso', BL);
  caja(21.1, 23.2, 0, YP, 0, 0.4, 'liso', BL);
  caja(5.6, 21.1, 19.12, YP, 0, 0.4, 'liso', BL);
  // stepped parapet with arch
  caja(10.9, 15.8, YP, 20.95, 0, 0.4, 'liso', BL);
  caja(11.6, 15.1, 20.95, 21.12, 0, 0.4, 'liso', BL);
  const cx = 13.35, cy = 20.65, R = 1.05;
  for (let i = 0; i < 10; i++) {
    const x0 = cx - R + i * R / 5, xm = x0 + R / 10 - cx;
    const h = Math.sqrt(R * R - xm * xm);
    if (cy + h > 21.13) caja(x0, x0 + R / 5, 21.12, cy + h, 0, 0.4, 'liso', BL);
    const a0 = Math.PI * i / 10, a1 = Math.PI * (i + 1) / 10, r = R - 0.13;
    cuad([cx + R * Math.cos(a0), cy + R * Math.sin(a0), -0.04], [cx + R * Math.cos(a1), cy + R * Math.sin(a1), -0.04],
         [cx + r * Math.cos(a1), cy + r * Math.sin(a1), -0.04], [cx + r * Math.cos(a0), cy + r * Math.sin(a0), -0.04], 'liso', JUNTA);
  }
  // mouldings and panel joints
  caja(4.42, 4.5, 2.7, 20.2, -0.04, 0.02, 'liso', JUNTA);
  caja(22.2, 22.28, 2.7, 20.2, -0.04, 0.02, 'liso', JUNTA);
  caja(4.42, 22.28, 20.14, 20.2, -0.04, 0.02, 'liso', JUNTA);
  caja(3.5, 4.5, 2.7, 2.77, -0.04, 0.02, 'liso', JUNTA);
  caja(22.2, 23.1, 2.7, 2.77, -0.04, 0.02, 'liso', JUNTA);
  for (let k = 0; k < 6; k++) {
    const y = Y0 + 0.4 + k * H;
    if (y < 20) {
      pano('frente', 3.42, 4.42, y, y + 0.035, -0.015, 'liso', JUNTA);
      pano('frente', 22.28, 23.18, y, y + 0.035, -0.015, 'liso', JUNTA);
      q(eDer, 0, eDer.L, y, y + 0.035, 0.015, 'liso', JUNTA);
      q(ePil, 0, ePil.L, y, y + 0.035, 0.015, 'liso', JUNTA);
      q(eIzq, 0, eIzq.L, y, y + 0.035, 0.015, 'liso', JUNTA);
    }
  }
  // black stone bases
  pano('frente', 3.4, 5.6, 0, 1.35, -0.03, 'liso', NEGRO);
  pano('frente', 21.1, 23.2, 0, 1.35, -0.03, 'liso', NEGRO);
  for (const e of [eDer, ePil, eObl]) q(e, 0, e.L, 0, 1.35, 0.03, 'liso', NEGRO);
  // building name
  aviso('frente', 22.32, 23.14, 3.5, 3.75, -0.03, 'EDIFICIO', { fondo: BL, tinta: 0x1a1a1a });
  aviso('frente', 22.32, 23.14, 3.22, 3.47, -0.03, 'ROUND POINT', { fondo: BL, tinta: 0x1a1a1a });
  aviso('frente', 22.32, 23.14, 3.02, 3.18, -0.03, 'AV CRA. 9 Nº 100-07', { fondo: BL, tinta: 0x1a1a1a });

  // ---- four full office storeys ----
  const X0 = 5.6, X1 = 21.1, W = (X1 - X0) / 10;
  caja(X0, X1, YB, 19.5, 0.3, 3.1, 'liso', MARCO);
  const banda = (a0, a1, y) => {
    caja(a0, a1, y, y + 0.7, 0.05, 0.32, 'metal', BANDA);
    caja(a0, a1, y + 0.62, y + 0.7, -0.03, 0.06, 'metal', BANDA2);
    caja(a0, a1, y + 0.33, y + 0.38, 0, 0.06, 'metal', BANDA2);
    caja(a0, a1, y, y + 0.07, -0.01, 0.06, 'metal', BANDA2);
  };
  const tono = [
    [2, 0, 0, 1, 3, 3, 3, 1, 3, 1],
    [1, 3, 1, 4, 4, 1, 3, 0, 0, 4],
    [0, 4, 4, 2, 2, 4, 2, 4, 4, 0],
    [2, 2, 0, 4, 0, 4, 4, 0, 4, 4]
  ];
  for (let k = 0; k < 4; k++) {
    const y = YB + k * H;
    banda(X0, X1, y);
    for (let i = 0; i < 10; i++)
      ventana('frente', X0 + i * W, X0 + (i + 1) * W, y + 0.7, Math.min(y + H, 19.12), 0.3,
        { vidrio: VID[tono[k][i]], marco: MARCO, grosor: 0.05 });
  }
  aviso('frente', X0 + 5.2 * W, X0 + 5.85 * W, YB + 1.35, YB + 2.15, 0.21, 'SE VENDE', { fondo: 0xe8e6df, tinta: 0x222222 });
  aviso('frente', X0 + 1.55 * W, X0 + 1.98 * W, YB + 1.4, YB + 1.85, 0.21, 'SE ARRIENDA', { fondo: 0xe8e6df, tinta: 0xb8342c });
  aviso('frente', X0 + 6.2 * W, X0 + 6.8 * W, YB + 2 * H + 1.8, YB + 2 * H + 2.3, 0.21, 'SE VENDE', { fondo: 0xe8e6df, tinta: 0xb8342c });

  // ---- lower office storey: 3 + 4 bays, then the oblique return ----
  const C1 = X0 + 3 * W, C2 = X0 + 7 * W;
  pano('frente', X0, 16.9, Y0, YB, 0.31, 'liso', MARCO);
  banda(X0, 16.9, Y0);
  for (let i = 0; i < 7; i++)
    ventana('frente', X0 + i * W, X0 + (i + 1) * W, Y0 + 0.7, YB, 0.3,
      { vidrio: VID[[3, 0, 2, 0, 0, 1, 1][i]], marco: MARCO, grosor: 0.05 });
  aviso('frente', X0 + 3.55 * W, X0 + 3.8 * W, Y0 + 1.9, Y0 + 2.2, 0.21, 'VENDO', { fondo: 0xf0f0ec, tinta: 0x333333 });
  aviso('frente', X0 + 4.4 * W, X0 + 4.75 * W, Y0 + 1.8, Y0 + 2.15, 0.21, 'ARRIENDO', { fondo: 0xf0f0ec, tinta: 0xb8342c });
  const dg = T(16.9, 0.1, 20.0, 6.0);
  q(dg, 0, dg.L, Y0, YB, 0, 'liso', MARCO);
  q(dg, 0, dg.L, Y0, Y0 + 0.7, 0.06, 'metal', BANDA);
  q(dg, 0, dg.L, Y0 + 0.33, Y0 + 0.38, 0.08, 'metal', BANDA2);
  q(dg, 0, dg.L, Y0 + 0.62, Y0 + 0.7, 0.08, 'metal', BANDA2);
  ventO(dg, 0.3, dg.L, Y0 + 0.7, YB - 0.05, 5, 1);
  // soffits
  horiz([[5.6, 0.05], [16.9, 0.05], [20.0, 6.05], [5.6, 6.05]], Y0, 'liso', SOF);
  horiz([[16.8, 0.05], [21.2, 0.05], [24.4, 6.55], [16.8, 6.55]], YB, 'liso', SOF);

  // columns
  for (const c of [C1, C2]) {
    caja(c - 0.4, c + 0.4, 0, YB, -0.06, 0.8, 'liso', BL);
    caja(c - 0.43, c + 0.43, 0, 1.35, -0.09, 0.83, 'liso', NEGRO);
  }

  // ---- ground floor pier returns ----
  const p1 = T(5.6, 0.2, 6.6, 1.5), p2 = T(6.6, 1.5, 7.4, 5.5), p3 = T(22.6, 6.6, 21.1, 0.2);
  for (const e of [p1, p2]) {
    q(e, 0, e.L, 0, Y0, 0, 'liso', BL);
    q(e, 0, e.L, 0, 1.35, 0.03, 'liso', NEGRO);
  }
  for (let i = 0; i < 6; i++) q(p1, 0.35, 1.3, 0.35 + i * 0.13, 0.42 + i * 0.13, 0.05, 'metal', 0x3a3c3e);
  q(p3, 0, p3.L, 0, YB, 0, 'liso', BL);
  q(p3, 0, p3.L, 0, 1.35, 0.03, 'liso', NEGRO);

  // ---- recessed shops, clerestory above ----
  const s1 = T(7.4, 5.5, 10.2, 2.8), s2 = T(16.4, 2.8, 18.9, 6.0);
  q(s1, 0, s1.L, 0, Y0, 0, 'liso', BL);
  pano('frente', 10.2, 16.4, 0, Y0, 2.8, 'liso', BL);
  q(s2, 0, s2.L, 0, Y0, 0, 'liso', BL);
  ventO(s1, 0.05, s1.L - 0.05, 3.35, 4.85, 4, 0);
  for (let i = 0; i < 5; i++)
    ventana('frente', 10.2 + i * 1.24, 11.44 + i * 1.24, 3.35, 4.85, 2.8, { vidrio: 0x3f454a, marco: MARCO, grosor: 0.05 });
  ventO(s2, 0.05, s2.L - 0.05, 3.35, 4.85, 4, 2);

  // Quimica Alemana
  caja(7.5, 10.2, 0, 3.15, 3.0, 5.6, 'liso', BL);
  ventana('frente', 7.65, 8.75, 0.3, 2.2, 3.0, { vidrio: 0x3c4248, marco: 0xf0f0ee, nx: 2 });
  ventana('frente', 8.8, 10.1, 0.05, 2.2, 3.0, { vidrio: 0x2c3136, marco: MARCO, nx: 2 });
  aviso('frente', 7.6, 10.15, 2.22, 2.52, 2.92, 'COSMÉTICOS PARA TU BELLEZA', { fondo: 0xdfe6ea, tinta: 0x1c2a3a });
  caja(7.5, 10.2, 2.56, 3.15, 2.8, 3.02, 'metal', 0x8d8f90);
  aviso('frente', 7.55, 10.15, 2.6, 3.11, 2.77, 'QUIMICA ALEMANA', { fondo: 0xd4d5d3, tinta: 0x161616 });

  // middle shop
  ventana('frente', 10.3, 11.35, 0.05, 2.45, 2.8, { vidrio: 0x565d5f, marco: MARCO });
  aviso('frente', 10.5, 11.15, 1.1, 2.2, 2.7, '310 865 3148', { fondo: 0x2f6fae, tinta: 0xf08a2c });
  ventana('frente', 11.45, 13.45, 1.2, 2.45, 2.8, { vidrio: 0x565d5f, marco: MARCO, nx: 3 });
  caja(11.4, 13.5, 1.08, 1.18, 2.4, 2.82, 'liso', 0xb5583a);
  // cafeteria
  ventana('frente', 13.6, 16.2, 1.1, 2.4, 2.8, { vidrio: 0x5a4a35, marco: 0xf0f0ee, nx: 3, ny: 2 });
  caja(13.6, 16.2, 1.0, 1.1, 2.5, 2.82, 'liso', 0xe0ddd4);
  // sloped smoked-glass awning
  inclinado(10.2, 16.4, 2.5, 2.05, 3.25, 2.8, 'vidrio', 0x5d554b);
  for (let i = 0; i <= 5; i++) {
    const x = 10.2 + i * 1.22;
    inclinado(x, x + 0.08, 2.53, 2.03, 3.28, 2.78, 'metal', BL);
  }
  caja(10.2, 16.4, 2.44, 2.52, 2.02, 2.8, 'metal', 0x4a4540);
  caja(10.2, 16.4, 3.2, 3.32, 2.68, 2.82, 'liso', BL);
  caja(13.5, 16.2, 2.42, 3.25, 1.95, 2.8, 'liso', 0x9fb560);
  aviso('frente', 13.5, 16.2, 2.42, 3.25, 1.92, 'Cafetería', { fondo: 0xb5c878, tinta: 0x2f5a2a });

  // shuttered kiosk on the oblique side
  q(s2, 0.05, s2.L, 0, 1.1, 0.03, 'liso', NEGRO);
  q(s2, 0.1, s2.L - 0.1, 1.2, 2.5, 0.03, 'metal', 0x202225);
  for (let i = 0; i < 8; i++) q(s2, 0.1, s2.L - 0.1, 1.3 + i * 0.15, 1.33 + i * 0.15, 0.05, 'metal', 0x3c3f43);
  q(s2, 0.05, s2.L - 0.05, 1.08, 1.2, 0.3, 'liso', 0xc0532f);
  cuad(s2.p(0.05, 1.2, 0), s2.p(s2.L - 0.05, 1.2, 0), s2.p(s2.L - 0.05, 1.2, 0.3), s2.p(0.05, 1.2, 0.3), 'liso', 0xc0532f);
  cuad(s2.p(0, 2.5, 0.6), s2.p(s2.L, 2.5, 0.6), s2.p(s2.L, 3.25, 0), s2.p(0, 3.25, 0), 'vidrio', 0x5d554b);

  // cafe & market and blue lobby entrance
  pano('frente', 18.8, 20.2, 0, Y0, 6.0, 'liso', NEGRO);
  ventana('frente', 18.95, 20.1, 0.05, 2.4, 6.0, { vidrio: 0x33383c, marco: MARCO, nx: 2 });
  aviso('frente', 18.95, 20.1, 2.5, 3.1, 5.95, 'CAFÉ & MARKET', { fondo: 0x18181a, tinta: 0xd8452e });
  pano('frente', 20.0, 22.6, 0, YB, 6.05, 'liso', AZUL);
  caja(20.1, 20.5, 0, YB, 5.7, 6.05, 'liso', AZUL);
  caja(21.3, 21.7, 0, YB, 5.5, 6.05, 'liso', AZUL);
  ventana('frente', 20.5, 21.3, 0.05, 2.5, 6.05, { vidrio: 0x3f4d58, marco: MARCO, nx: 2 });
  ventana('frente', 20.5, 21.3, 2.7, 7.6, 6.05, { vidrio: 0x51606c, marco: MARCO, ny: 4 });
  ventana('frente', 21.7, 22.4, 2.7, 7.6, 6.05, { vidrio: 0x51606c, marco: MARCO, ny: 4 });

  // ---- oblique left facade: 5 glazed storeys ----
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * H;
    q(eObl, 0.75, 6.5, y, y + 0.7, 0.05, 'metal', BANDA);
    q(eObl, 0.75, 6.5, y + 0.33, y + 0.38, 0.07, 'metal', BANDA2);
    q(eObl, 0.75, 6.5, y + 0.62, y + 0.7, 0.07, 'metal', BANDA2);
    ventO(eObl, 0.75, 6.5, y + 0.7, Math.min(y + H, 19.12), 4, k);
  }
  ventO(eObl, 1.2, 6.0, 1.5, 4.0, 4, 2);

  // ---- blue wing: window strip next to the white pier, and side ----
  for (let k = 0; k < 6; k++) {
    const y = k === 0 ? 2.0 : Y0 + (k - 1) * H + 0.55;
    const y1 = k === 0 ? 4.7 : y + 2.1;
    ventO(eAla, 0.15, 1.7, y, y1, 1, k);
    if (k > 0) q(eAla, 0.15, 1.7, y - 0.65, y - 0.02, 0.03, 'metal', BANDA);
    ventO(eAz, 1.2, 5.8, y, y1, 3, k + 1);
    ventO(eDer2, 0.8, 5.9, y, y1, 3, k + 2);
  }
  for (let k = 1; k < 8; k++) {
    q(eAla, 1.8, eAla.L, k * H, k * H + 0.03, 0.02, 'liso', AZUL2);
    q(eAz, 0, eAz.L, k * H, k * H + 0.03, 0.02, 'liso', AZUL2);
  }

  // ---- rear: plain walls with regular windows ----
  for (let k = 0; k < 6; k++) {
    const y = k === 0 ? 1.4 : Y0 + (k - 1) * H + 0.95;
    for (let i = 0; i < 3; i++) ventO(eF1, 0.8 + i * 3.3, 3.1 + i * 3.3, y, y + 1.5, 2, k + i);
    ventO(eF3, 1.1, 3.7, y, y + 1.5, 2, k);
    if (k > 0) for (let i = 0; i < 3; i++) ventO(eIzq, 2.2 + i * 6.2, 4.4 + i * 6.2, y, y + 1.5, 2, k + i);
  }
  q(eF1, 10.0, 10.5, 0, 2.2, 0.03, 'metal', 0x4a4e52);
}
