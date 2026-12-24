export const medidas = { ancho: 18.1, fondo: 31.4, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9ebee, W2 = 0xd9dce0, BR = 0xa65a45, SL = 0x50545b, CO = 0x9b917d,
        MA = 0x3d3b39, DK = 0x26282b, CR = 0xd8d0bb, SOF = 0xd6d3cb;
  const S = 5.2, H = 2.6, B = 31.3, ZC = 0.9, XR = 17.2, XT = 17.65;
  const tonos = [0x8d9aa3, 0x6f7f8a, 0xa9b0b3, 0x5d6b75, 0x98a5ac];
  const tono = (i, j) => tonos[(i * 3 + j * 2 + i * j) % 5];
  const win = (c, a, b, i, p, nx, k) =>
    ventana(c, a, b, S + H * i + 1.15, S + H * i + 2.52, p, { vidrio: tono(i, k), marco: MA, nx: nx, ny: 1, grosor: 0.06 });

  // ---------- upper white volume ----------
  caja(0, XR, S, 21.2, ZC, B, 'liso', W);
  const torresF = [[1.3, 4.4], [13.2, 16.5]];
  for (const [a, b] of torresF) {
    caja(a, b, S, 18.3, 0, ZC, 'liso', W);
    cuad([a, S, 0], [b, S, 0], [b, S, ZC], [a, S, ZC], 'liso', SOF);
    for (let i = 1; i < 5; i += 2) pano('frente', a, b, S + H * i + 0.3, S + H * i + 0.33, -0.012, 'liso', 0xc3c7cc);
  }
  const torresD = [[7.2, 11.6], [14.9, 18.7], [25.9, 29.5]];
  for (const [a, b] of torresD) {
    caja(XR, XT, S, 18.3, a, b, 'liso', W);
    cuad([XR, S, a], [XT, S, a], [XT, S, b], [XR, S, b], 'liso', SOF);
    for (let i = 1; i < 5; i += 2) pano('der', a, b, S + H * i + 0.3, S + H * i + 0.33, XT + 0.012, 'liso', 0xc3c7cc);
  }
  cuad([0, S - 0.01, ZC], [XR, S - 0.01, ZC], [XR, S - 0.01, B], [0, S - 0.01, B], 'liso', SOF);
  // soffit light fittings
  for (let i = 0; i < 6; i++) {
    const x = 2 + i * 2.6;
    cuad([x, S - 0.03, 1.9], [x + 0.7, S - 0.03, 1.9], [x + 0.7, S - 0.03, 2.2], [x, S - 0.03, 2.2], 'metal', 0x77756f);
  }

  // ---------- main facade windows ----------
  for (let i = 0; i < 6; i++) {
    win('frente', 0.3, 1.25, i, ZC, 2, 0);
    win('frente', 4.47, 5.55, i, ZC, 2, 1);
    win('frente', 5.9, 8.8, i, ZC, 4, 2);
    win('frente', 8.98, 11.85, i, ZC, 3, 3);
    win('frente', 12.05, 13.12, i, ZC, 2, 4);
    if (i < 5) win('frente', 16.58, 17.14, i, ZC, 1, 2);
  }

  // ---------- right side windows ----------
  for (let i = 0; i < 6; i++) {
    if (i < 5) {
      win('der', 1.0, 4.9, i, XR, 4, 1);
      win('der', 5.3, 6.8, i, XR, 2, 3);
    }
    win('der', 12.2, 13.1, i, XR, 1, 0);
    win('der', 13.3, 14.4, i, XR, 2, 2);
    win('der', 19.2, 21.7, i, XR, 3, 4);
    win('der', 21.9, 24.3, i, XR, 3, 1);
    win('der', 24.5, 25.4, i, XR, 1, 3);
    win('der', 30.1, 31.0, i, XR, 1, 2);
  }

  // ---------- back windows ----------
  for (let i = 0; i < 6; i++) {
    win('fondo', 1.0, 3.4, i, B, 3, 0);
    win('fondo', 4.4, 5.6, i, B, 2, 1);
    win('fondo', 6.6, 9.2, i, B, 3, 2);
    win('fondo', 10.0, 12.6, i, B, 3, 3);
    win('fondo', 13.8, 16.2, i, B, 3, 4);
  }
  // blank party wall joints on the left
  for (let i = 1; i < 6; i++) pano('izq', ZC, B, S + H * i, S + H * i + 0.04, -0.0, 'liso', 0xc3c7cc);

  // ---------- slate mansards ----------
  const E = 18.4, T = 21.3;
  // left front tower
  {
    const a = 0.75, b = 4.95, ta = 1.3, tb = 4.4, z = -0.8, tz = 0.5;
    caja(a, b, 18.2, E, z, ZC, 'liso', W2);
    cuad([1.3, 17.6, 0], [4.4, 17.6, 0], [b, 18.2, z], [a, 18.2, z], 'liso', W2);
    cuad([1.3, 17.6, 0], [1.3, 17.6, ZC], [a, 18.2, ZC], [a, 18.2, z], 'liso', W2);
    cuad([4.4, 17.6, 0], [4.4, 17.6, ZC], [b, 18.2, ZC], [b, 18.2, z], 'liso', W2);
    cuad([a, E, z], [b, E, z], [tb, T, tz], [ta, T, tz], 'concreto', SL);
    cuad([a, E, z], [a, E, ZC], [ta, T, ZC], [ta, T, tz], 'concreto', SL);
    cuad([b, E, z], [b, E, ZC], [tb, T, ZC], [tb, T, tz], 'concreto', SL);
    techo(ta, tb, tz, ZC, T, 'concreto', 0x8b8b88);
    caja(1.25, 4.45, 19.15, 21.1, -0.45, ZC, 'liso', W);
    ventana('frente', 1.4, 4.3, 19.35, 20.8, -0.45, { vidrio: 0x9fb0ba, marco: MA, nx: 4, ny: 1 });
    caja(1.15, 4.55, 21.1, 21.25, -0.55, ZC, 'liso', W2);
  }
  // corner mansard, wrapping front and right side
  {
    const a = 12.75, b = 18.1, ta = 13.3, tb = 17.25, z = -0.8, tz = 0.5, ze = 12.0, tze = 11.6;
    caja(a, b, 18.2, E, z, ze, 'liso', W2);
    cuad([a, 18.19, z], [b, 18.19, z], [b, 18.19, ze], [a, 18.19, ze], 'liso', W2);
    cuad([13.2, 17.6, 0], [16.5, 17.6, 0], [16.9, 18.2, z], [a, 18.2, z], 'liso', W2);
    cuad([13.2, 17.6, 0], [13.2, 17.6, ZC], [a, 18.2, ZC], [a, 18.2, z], 'liso', W2);
    cuad([16.5, 17.6, 0], [16.5, 17.6, ZC], [16.9, 18.2, ZC], [16.9, 18.2, z], 'liso', W2);
    cuad([a, E, z], [b, E, z], [tb, T, tz], [ta, T, tz], 'concreto', SL);
    cuad([b, E, z], [b, E, ze], [tb, T, tze], [tb, T, tz], 'concreto', SL);
    cuad([a, E, z], [a, E, ZC], [ta, T, ZC], [ta, T, tz], 'concreto', SL);
    cuad([XR, E, ze], [b, E, ze], [tb, T, tze], [XR, T, tze], 'concreto', SL);
    techo(ta, tb, tz, tze, T, 'concreto', 0x8b8b88);
    caja(13.2, 16.5, 19.15, 21.1, -0.45, ZC, 'liso', W);
    ventana('frente', 13.35, 16.35, 19.35, 20.8, -0.45, { vidrio: 0xa8a59b, marco: MA, nx: 4, ny: 1 });
    caja(13.1, 16.6, 21.1, 21.25, -0.55, ZC, 'liso', W2);
    for (const [p, q] of [[2.4, 5.2], [7.6, 11.0]]) {
      caja(17, 17.92, 19.15, 21.1, p, q, 'liso', W);
      ventana('der', p + 0.15, q - 0.15, 19.35, 20.8, 17.92, { vidrio: 0x8d9aa3, marco: MA, nx: 3, ny: 1 });
      caja(17, 18.02, 21.1, 21.25, p - 0.08, q + 0.08, 'liso', W2);
    }
  }
  // two more mansards on the right side towers
  for (const [p, q] of [torresD[1], torresD[2]]) {
    const a = p - 0.4, b = q + 0.4, x = 18.1, tx = 17.25;
    caja(XR, x, 18.2, E, a, b, 'liso', W2);
    cuad([XT, 17.6, p], [XT, 17.6, q], [x, 18.2, b], [x, 18.2, a], 'liso', W2);
    cuad([XR, 17.6, p], [XT, 17.6, p], [x, 18.2, a], [XR, 18.2, a], 'liso', W2);
    cuad([XR, 17.6, q], [XT, 17.6, q], [x, 18.2, b], [XR, 18.2, b], 'liso', W2);
    cuad([x, E, a], [x, E, b], [tx, T, q], [tx, T, p], 'concreto', SL);
    cuad([XR, E, a], [x, E, a], [tx, T, p], [XR, T, p], 'concreto', SL);
    cuad([XR, E, b], [x, E, b], [tx, T, q], [XR, T, q], 'concreto', SL);
    caja(17, 17.92, 19.15, 21.1, p + 0.3, q - 0.3, 'liso', W);
    ventana('der', p + 0.45, q - 0.45, 19.35, 20.8, 17.92, { vidrio: 0x7d8b95, marco: MA, nx: 3, ny: 1 });
    caja(17, 18.02, 21.1, 21.25, p + 0.2, q - 0.2, 'liso', W2);
  }

  // ---------- roof ----------
  techo(0.2, 17.0, 1.1, B - 0.2, 21.22, 'concreto', 0x8b8b88);
  caja(4.4, 13.2, 21.15, 21.4, ZC - 0.12, ZC + 0.12, 'liso', W2);
  caja(0, 1.3, 21.15, 21.4, ZC - 0.12, ZC + 0.12, 'liso', W2);
  caja(0, 0.2, 21.15, 21.4, ZC, B, 'liso', W2);
  caja(XR - 0.2, XR + 0.05, 21.15, 21.4, 11.6, B, 'liso', W2);
  caja(0, XR, 21.15, 21.4, B - 0.2, B, 'liso', W2);
  caja(6.5, 10.5, 21.2, 22.7, 14, 19, 'liso', W2);
  caja(6.4, 10.6, 22.65, 22.8, 13.9, 19.1, 'concreto', 0x8b8b88);
  ventana('frente', 7.4, 9.2, 21.6, 22.3, 14, { vidrio: 0x5d6b75, marco: MA, nx: 2, ny: 1 });

  // ---------- ground floor and mezzanine cores ----------
  caja(0, 0.3, 0, S, ZC, B, 'liso', CR);
  caja(0.3, 3.6, 0, 2.7, 2.6, B, 'liso', W2);
  caja(5.2, 13.2, 0, 2.7, 2.6, B, 'liso', W2);
  caja(3.6, 5.2, 0, 2.7, 6.5, B, 'liso', 0x35322f);
  cuad([3.6, 2.64, 2.3], [5.2, 2.64, 2.3], [5.2, 2.64, 6.5], [3.6, 2.64, 6.5], 'liso', 0x6a6660);
  caja(0.3, 13.2, 2.65, S, 4.4, B, 'liso', 0xb9b4a8);
  caja(13.2, 16, 0, 3.5, 7.2, B, 'liso', W2);
  caja(13.2, 16, 3.5, S, 9, B, 'liso', 0xb9b4a8);
  // gallery parapet: brick on the left, bare concrete on the right
  caja(0.3, 6.8, 2.65, 3.5, 2.3, 4.4, 'ladrillo', BR);
  caja(6.8, 13.2, 2.65, 3.5, 2.3, 4.4, 'concreto', CO);
  cuad([0.3, 2.645, 2.3], [13.2, 2.645, 2.3], [13.2, 2.645, 2.6], [0.3, 2.645, 2.6], 'liso', SOF);
  baranda('frente', 3.5, 13.2, 3.5, 2.4, { alto: 0.45, color: 0xd9d9d6, cada: 1.6 });
  // technical service shop on the mezzanine
  caja(0.3, 3.5, 3.5, S, 2.4, 4.4, 'liso', 0x4a4744);
  aviso('frente', 0.55, 1.95, 4.65, 5.05, 2.37, 'SERVICIO', { fondo: 0xb9b2a6, tinta: 0xc02a22 });
  aviso('frente', 2.03, 3.42, 4.65, 5.05, 2.37, 'TECNICO', { fondo: 0xb9b2a6, tinta: 0xc02a22 });
  aviso('frente', 0.55, 1.95, 3.6, 4.05, 2.37, 'DOMICILIOS', { fondo: 0xb9b2a6, tinta: 0xc02a22 });
  aviso('frente', 2.03, 3.42, 3.6, 4.05, 2.37, '310 877 0952', { fondo: 0xb9b2a6, tinta: 0xc02a22 });
  pano('frente', 0.55, 1.95, 4.05, 4.65, 2.37, 'liso', 0xa8a49a);
  pano('frente', 2.03, 3.42, 4.05, 4.65, 2.37, 'liso', 0xa8a49a);
  for (let k = 0; k < 3; k++) for (let m = 0; m < 2; m++)
    pano('frente', 0.68 + m * 1.48 + k * 0.4, 0.96 + m * 1.48 + k * 0.4, 4.2, 4.5, 2.355, 'liso', k % 2 ? 0x55575a : 0x7d5148);
  // gallery shop windows
  ventana('frente', 3.8, 6.2, 3.55, 5.05, 4.4, { vidrio: 0x353c42, marco: MA, nx: 3, ny: 1 });
  ventana('frente', 6.5, 9.4, 3.55, 5.05, 4.4, { vidrio: 0x3f484f, marco: MA, nx: 3, ny: 1 });
  ventana('frente', 9.6, 12.9, 3.55, 5.05, 4.4, { vidrio: 0x3f484f, marco: MA, nx: 3, ny: 1 });
  aviso('frente', 9.8, 12.7, 4.45, 4.9, 4.3, 'VARIEDADES', { fondo: 0x2b3550, tinta: 0xc9593f });

  // ---------- street shopfronts ----------
  const P = 2.6;
  // liquor store
  ventana('frente', 0.5, 2.0, 0.3, 1.9, P, { vidrio: 0x3c4448, marco: DK, nx: 7, ny: 3, grosor: 0.05 });
  ventana('frente', 2.05, 3.5, 0.3, 1.9, P, { vidrio: 0x3c4448, marco: DK, nx: 7, ny: 3, grosor: 0.05 });
  pano('frente', 2.2, 3.35, 0.35, 0.85, P - 0.08, 'liso', 0x2456a8);
  caja(0.6, 3.5, 1.93, 2.6, P - 0.18, P, 'liso', 0x1d1a18);
  aviso('frente', 0.65, 1.6, 1.98, 2.55, P - 0.2, 'Licores', { fondo: 0x1d1a18, tinta: 0xf0a020 });
  cuad([1.95, 1.98, P - 0.2], [2.25, 2.26, P - 0.2], [1.95, 2.55, P - 0.2], [1.65, 2.26, P - 0.2], 'liso', 0xe08a1c);
  aviso('frente', 2.35, 3.45, 1.98, 2.55, P - 0.2, 'DOMICILIOS', { fondo: 0x1d1a18, tinta: 0xf0a020 });
  // passage door at the end of the recess
  ventana('frente', 3.75, 5.05, 0.05, 2.3, 6.5, { vidrio: 0x22282c, marco: DK, nx: 2, ny: 1 });
  // clothes shop
  ventana('frente', 5.4, 6.0, 0.3, 2.45, P, { vidrio: 0x59636a, marco: DK });
  ventana('frente', 6.3, 7.95, 0.3, 2.05, P, { vidrio: 0x4b555b, marco: DK, nx: 2, ny: 1 });
  ventana('frente', 8.0, 8.9, 0.05, 2.05, P, { vidrio: 0x3a4247, marco: DK });
  aviso('frente', 6.3, 8.9, 2.1, 2.6, P - 0.05, 'BOUTIQUE', { fondo: 0xb5b8ba, tinta: 0x34363a });
  for (let k = 0; k < 3; k++) pano('frente', 6.6 + k * 0.42, 6.9 + k * 0.42, 0.85, 1.5, P - 0.035, 'liso', k === 1 ? 0xd4552f : 0xb8322c);
  // Hair & Styles
  ventana('frente', 9.05, 10.4, 0.1, 1.95, P, { vidrio: 0x434b50, marco: 0x111213, nx: 7, ny: 3, grosor: 0.05 });
  ventana('frente', 10.45, 11.3, 0.1, 1.95, P, { vidrio: 0x434b50, marco: 0x111213, nx: 5, ny: 3, grosor: 0.05 });
  caja(9.0, 11.35, 1.98, 2.62, P - 0.2, P, 'liso', 0x141414);
  aviso('frente', 9.05, 11.3, 2.15, 2.6, P - 0.22, 'HAIR & STYLES', { fondo: 0x141414, tinta: 0xf2f2f2 });
  for (let k = 0; k < 11; k++) pano('frente', 9.1 + k * 0.2, 9.2 + k * 0.2, 2.03, 2.1, P - 0.22, 'liso', 0xe6e6e6);
  // vape shop
  ventana('frente', 11.5, 12.3, 0.05, 1.8, P, { vidrio: 0x3a4247, marco: 0x111213 });
  ventana('frente', 12.35, 13.15, 0.35, 1.8, P, { vidrio: 0x2d3338, marco: 0x111213 });
  caja(11.42, 13.2, 1.84, 2.62, P - 0.16, P, 'liso', 0x17181a);
  aviso('frente', 11.46, 13.16, 2.3, 2.6, P - 0.18, 'www.colombiavapo.com', { fondo: 0x17181a, tinta: 0xf2f2f2 });
  aviso('frente', 11.6, 13.0, 1.88, 2.26, P - 0.18, 'VAPE  POD', { fondo: 0x17181a, tinta: 0xd8d8d8 });
  aviso('frente', 12.42, 13.08, 1.1, 1.45, P - 0.09, 'VAPE SHOP', { fondo: 0x2a1c4a, tinta: 0xff5aa8 });

  // ---------- open staircase to the mezzanine ----------
  const N = 14, dz = 4.6 / N, dy = 3.5 / N;
  for (let k = 0; k < N; k++) caja(13.3, 16.2, 0, dy * (k + 1), 2.6 + dz * k, 2.6 + dz * (k + 1) + 0.01, 'concreto', k % 2 ? 0x77736b : 0x827e75);
  caja(13.2, 13.3, 0, 3.5, 2.6, 7.2, 'ladrillo', BR);
  cuad([16.24, 0, 2.5], [16.24, 0, 7.2], [16.24, 3.7, 7.2], [16.24, 0.4, 2.5], 'ladrillo', BR);
  cuad([16.22, 1.15, 2.6], [16.22, 1.25, 2.6], [16.22, 4.5, 7.2], [16.22, 4.4, 7.2], 'metal', 0xd9d9d6);
  cuad([16.22, 0.8, 2.6], [16.22, 0.86, 2.6], [16.22, 4.11, 7.2], [16.22, 4.05, 7.2], 'metal', 0xd9d9d6);
  for (let k = 0; k < 6; k++) {
    const z = 2.62 + k * 0.9, y = 0.25 + (z - 2.6) * 0.707;
    caja(16.18, 16.24, y - 0.2, y + 0.98, z, z + 0.05, 'metal', 0xd9d9d6);
  }
  ventana('frente', 13.6, 15.7, 3.55, 5.0, 9, { vidrio: 0x353c42, marco: MA, nx: 3, ny: 1 });

  // ---------- brick columns ----------
  for (const [a, b] of [[0, 0.55], [5.9, 6.5], [12.6, 13.25], [16.5, 17.15]]) caja(a, b, 0, S, 0.95, 1.6, 'ladrillo', BR);
  for (const z of [7.2, 18.2, 28.6]) caja(16, 17.15, 0, S, z, z + 0.9, 'ladrillo', BR);

  // ---------- right side: shops, brick parapet, gallery ----------
  caja(16, 16.7, 2.65, 3.5, 8.1, B, 'ladrillo', BR);
  cuad([16, 2.64, 8.1], [16.7, 2.64, 8.1], [16.7, 2.64, B], [16, 2.64, B], 'liso', SOF);
  baranda('der', 8.1, 18.2, 3.5, 16.6, { alto: 0.55, color: 0xd9d9d6, cada: 1.6 });
  baranda('der', 19.1, 28.6, 3.5, 16.6, { alto: 0.55, color: 0xd9d9d6, cada: 1.6 });
  const letras = ['CAFE', 'BAR', 'PELUQUERIA', 'MODA', 'TIENDA', 'PAPELERIA'];
  const fondos = [0x2a2422, 0xcfcac0, 0x9e2430, 0x25272b, 0xd8d4ca, 0x24606a];
  for (let k = 0; k < 6; k++) {
    const a = (k < 3 ? 8.3 : 19.3) + (k % 3) * 3.2, b = a + 3.0;
    ventana('der', a, a + 1.95, 0.3, 2.0, 16, { vidrio: 0x4b555b, marco: DK, nx: 2, ny: 1 });
    ventana('der', a + 2.0, b, 0.05, 2.0, 16, { vidrio: 0x353c42, marco: DK });
    aviso('der', a, b, 2.08, 2.58, 16.05, letras[k], { fondo: fondos[k], tinta: k === 1 || k === 4 ? 0x2b2b2b : 0xf2f2f2 });
    if (a > 9) ventana('der', a, b, 3.55, 5.05, 16, { vidrio: 0x3f484f, marco: MA, nx: 3, ny: 1 });
  }
  pano('der', 29.6, 31.1, 0.05, 2.4, 16.02, 'metal', 0x4b5450);

  // ---------- back, ground level ----------
  pano('fondo', 0, 16, 0, S, B + 0.01, 'ladrillo', BR);
  ventana('fondo', 1.0, 3.4, 3.5, 4.7, B + 0.01, { vidrio: 0x5d6b75, marco: MA, nx: 3, ny: 1 });
  ventana('fondo', 6.6, 9.2, 3.5, 4.7, B + 0.01, { vidrio: 0x5d6b75, marco: MA, nx: 3, ny: 1 });
  ventana('fondo', 12.0, 14.6, 3.5, 4.7, B + 0.01, { vidrio: 0x5d6b75, marco: MA, nx: 3, ny: 1 });
  pano('fondo', 7.2, 8.4, 0, 2.2, B + 0.03, 'metal', 0x4b5450);
}
