export const medidas = { ancho: 36.4, fondo: 27.3, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb27c66, BR2 = 0xa9674f, BRL = 0xc39a86, CON = 0xc2beb4, CON2 = 0x9c978e;
  const MARCO = 0x3a3835, OSC = 0x2b3032;
  const VID = { W: 0xd9dcda, L: 0xb4bbbb, M: 0x828d90, D: 0x3d474b };
  const PASO = 2.85, TOP0 = 5.9;
  const XL = 4.4, XA = 6.3, XB = 28.8, XR = 31.5;
  const WA = 7.45, WB = 27.4, MOD = (WB - WA) / 6;
  const ZF = 4, ZC = 4.25, ZB = 21, ZE = 5, ZEB = 20;

  // ---------- PODIUM ----------
  caja(8.3, 28.2, 0, 0.12, 0.05, 2.4, 'ladrillo', 0xa86f5c);
  caja(XL, 36.1, 0, 3.5, 2.4, 27.2, 'ladrillo', BR2);
  caja(0.1, XL, 0, 3.5, 2.4, 10.2, 'ladrillo', BR2);
  caja(0.1, XL, 0, 3.5, 19.4, 27.2, 'ladrillo', BR2);
  // straight brick fascia over the recessed shopfronts
  caja(0.1, 36.1, 2.95, 3.5, 1.32, 2.4, 'ladrillo', BR);
  caja(0.1, 36.1, 3.5, 4.2, 1.32, 1.57, 'ladrillo', BR);
  caja(0.1, 36.1, 4.2, 4.27, 1.32, 1.62, 'concreto', 0xa58a7c);
  caja(0.1, 36.1, 2.87, 2.95, 1.34, 2.4, 'concreto', CON2);
  // terrace parapets
  caja(35.85, 36.1, 3.5, 4.2, 1.57, 27.2, 'ladrillo', BR);
  caja(0.1, 0.35, 3.5, 4.2, 1.57, 10.2, 'ladrillo', BR);
  caja(0.35, XL, 3.5, 4.2, 9.95, 10.2, 'ladrillo', BR);
  caja(0.1, 0.35, 3.5, 4.2, 19.4, 27.2, 'ladrillo', BR);
  caja(0.35, XL, 3.5, 4.2, 19.4, 19.65, 'ladrillo', BR);
  caja(0.35, 35.85, 3.5, 4.2, 26.95, 27.2, 'ladrillo', BR);
  // terrace paving
  techo(0.35, 35.85, 1.57, 4, 3.52, 'concreto', 0x8f8478);
  techo(XR, 35.85, 4, 26.95, 3.52, 'concreto', 0x8f8478);
  techo(XL, XR, 21, 26.95, 3.52, 'concreto', 0x8f8478);
  // terrace railings and planting
  baranda('frente', 28.4, 36.0, 4.27, 1.45, { alto: 0.6, color: 0x35332f, cada: 0.4 });
  baranda('der', 1.5, 20, 4.2, 35.98, { alto: 0.6, color: 0x35332f, cada: 0.6 });
  baranda('frente', 0.2, 6.3, 4.27, 1.45, { alto: 0.4, color: 0x35332f, cada: 0.5 });
  for (let i = 0; i < 14; i++) {
    const x = 28.6 + i * 0.51;
    caja(x, x + 0.51, 3.5, 4.75 + 0.14 * ((i * 5) % 4), 1.7, 2.35 + 0.1 * (i % 3), 'liso', [0x4d6135, 0x5b7040, 0x42552e][i % 3]);
  }
  for (let i = 0; i < 9; i++) {
    const x = 2.8 + i * 0.6;
    caja(x, x + 0.5, 3.5, 4.4 + 0.12 * ((i * 3) % 4), 1.75, 2.25, 'liso', [0x66754a, 0x55683c][i % 2]);
  }

  // ---------- SHOPFRONTS ----------
  const P = 2.4;
  const pilar = (a, b) => caja(a, b, 0, 2.87, 1.45, P, 'ladrillo', BR2);
  pilar(0.1, 1.0);
  pilar(35.2, 36.1);
  pilar(13.75, 14.35);
  pilar(20.1, 20.7);
  // garage shutter
  pano('frente', 1.05, 5.65, 0, 2.87, P - 0.02, 'metal', 0x2b2927);
  for (let i = 0; i < 11; i++) caja(1.1, 5.6, 0.12 + i * 0.25, 0.19 + i * 0.25, P - 0.07, P, 'metal', 0x48443f);
  caja(3.28, 3.42, 0, 2.87, P - 0.09, P, 'metal', 0x35322f);
  // shop 1, pale posters and dark doorway
  ventana('frente', 5.8, 7.3, 0.35, 2.45, P, { vidrio: 0xaaa3b4, marco: 0xd5d2cc });
  ventana('frente', 7.35, 8.5, 0.12, 2.45, P, { vidrio: 0x59606a, marco: 0xd5d2cc });
  aviso('frente', 5.8, 8.5, 2.47, 2.85, P - 0.05, 'BOUTIQUE', { fondo: 0x35313a, tinta: 0xe8e4dc });
  ventana('frente', 8.6, 10.6, 0.12, 2.4, P, { vidrio: OSC, marco: 0x222222, nx: 2 });
  pano('frente', 8.6, 10.6, 2.42, 2.86, P - 0.04, 'liso', 0x24211f);
  // ANTO
  ventana('frente', 10.75, 13.65, 0.3, 2.35, P, { vidrio: 0x77716a, marco: 0xcfc8bb });
  aviso('frente', 10.75, 13.65, 2.38, 2.86, P - 0.06, 'ANTO', { fondo: 0xb9a48e, tinta: 0x2a211c });
  const disco = (cx, cy, r, z, col) => {
    const q = (n) => [cx + r * Math.cos(n * Math.PI / 6), cy + r * Math.sin(n * Math.PI / 6), z];
    for (let i = 0; i < 12; i += 2) cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  disco(12.3, 1.35, 0.82, P - 0.075, 0x2c1d1b);
  pano('frente', 11.85, 12.6, 1.55, 1.67, P - 0.085, 'liso', 0xd8876f);
  pano('frente', 11.85, 12.45, 1.32, 1.42, P - 0.085, 'liso', 0xd8876f);
  pano('frente', 11.85, 12.7, 1.08, 1.18, P - 0.085, 'liso', 0xc4523f);
  // residential entrance
  aviso('frente', 14.75, 15.85, 1.95, 2.25, P - 0.04, '114-45', { fondo: 0x8f4f3b, tinta: 0xe6dccb });
  caja(16.3, 20.0, 2.5, 2.87, 1.9, P, 'ladrillo', BR2);
  ventana('frente', 16.4, 19.9, 0.12, 2.48, P, { vidrio: 0x3a2b28, marco: 0x4a2f27, nx: 4 });
  caja(18.1, 18.16, 0.9, 1.5, P - 0.14, P, 'metal', 0xb8b2a6);
  // display window
  ventana('frente', 22.4, 24.6, 0.3, 2.35, P, { vidrio: 0x7c5a4c, marco: 0xc9c2b6 });
  aviso('frente', 22.4, 24.6, 2.38, 2.86, P - 0.06, 'ESTUDIO', { fondo: 0xa99a8c, tinta: 0xf2ede4 });
  // green-fascia shop
  ventana('frente', 24.75, 26.1, 0.12, 2.35, P, { vidrio: 0x9da39f, marco: 0xd8d5cd });
  ventana('frente', 26.15, 27.85, 0.12, 2.35, P, { vidrio: 0x5a625f, marco: 0xd8d5cd, nx: 2 });
  pano('frente', 24.75, 27.85, 2.38, 2.86, P - 0.05, 'liso', 0x6d8468);
  // tobacco shop
  ventana('frente', 28.1, 30.4, 0.3, 2.3, P, { vidrio: 0x39312d, marco: 0xcac3b6, nx: 2 });
  ventana('frente', 30.45, 31.8, 0.05, 2.3, P, { vidrio: 0x97928a, marco: 0xddd8ce });
  aviso('frente', 28.1, 31.8, 2.35, 2.86, P - 0.06, 'DISTRITO TABAQUERO', { fondo: 0x2d211c, tinta: 0xe9dcc6 });
  // last shop
  ventana('frente', 32.1, 33.0, 0.05, 2.35, P, { vidrio: 0xc6c4cc, marco: 0xe2dfd8 });
  ventana('frente', 33.1, 35.05, 0.3, 2.35, P, { vidrio: 0x4b4552, marco: 0xe2dfd8, nx: 2 });
  pano('frente', 32.1, 35.05, 2.38, 2.86, P - 0.05, 'liso', 0x4a3a5c);
  // podium flank and rear openings
  for (let i = 0; i < 4; i++) ventana('der', 5 + i * 5, 7.4 + i * 5, 1.2, 2.5, 36.1, { vidrio: VID.D, marco: MARCO, nx: 2 });
  for (let i = 0; i < 6; i++) ventana('fondo', 3 + i * 5.4, 5.6 + i * 5.4, 1.1, 2.5, 27.2, { vidrio: VID.D, marco: MARCO, nx: 2 });

  // ---------- TOWER VOLUMES ----------
  const YT = 18.7, YR = 20.3, YP = 20.9, XG = WA + 3 * MOD;
  caja(XA, XB, 3.5, YT, ZC, ZB, 'ladrillo', BR);
  caja(XA, XG, YT, YR, ZC, ZB, 'ladrillo', BR);
  caja(XG, WB, YT, YR, 6, ZB, 'ladrillo', BR);
  caja(WB, XB, YT, YR, ZC, ZB, 'ladrillo', BR);
  caja(XG, WB, 20.15, YR, ZF, 6, 'concreto', CON2);
  caja(XL, XA, 3.5, YR, ZE, ZEB, 'ladrillo', BR);
  caja(XB, XR, 3.5, YR, ZE, ZEB, 'ladrillo', BR);
  // piers and spandrels: window ribbons end up recessed
  caja(XA, WA, 3.5, YR, ZF, ZC, 'ladrillo', BR);
  caja(WB, XB, 3.5, YR, ZF, ZC, 'ladrillo', BR);
  caja(WA, WB, 3.5, 4.33, ZF, ZC, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const y0 = TOP0 + k * PASO, y1 = k === 4 ? YT : y0 + PASO - 1.55;
    caja(WA, WB, y0, y1, ZF, ZC, 'ladrillo', BR);
    caja(WA, WB, y1, y1 + 0.05, ZF - 0.04, ZC, 'concreto', 0xa88b7c);
  }
  for (let i = 0; i < 5; i++) {
    pano('frente', 11 + i * 3.1, 13.2 + i * 3.1, 15.05, 15.3, ZF - 0.012, 'ladrillo', BRL);
  }

  // ---------- MAIN RIBBON WINDOWS ----------
  const filas = ['WMMMWW', 'WWDDWW', 'WDMDDD', 'WWWLDD', 'DMDLLM'];
  const cinta = (cara, a, m, n, y0, y1, p, fila) => {
    for (let i = 0; i < n; i++) {
      const s = a + i * m, c = fila[i % fila.length];
      ventana(cara, s + 0.02, s + m * 0.82, y0, y1, p, { vidrio: VID[c], marco: MARCO, grosor: 0.06 });
      ventana(cara, s + m * 0.82, s + m - 0.02, y0, y1, p, { vidrio: i % 2 ? VID.D : VID.M, marco: MARCO, grosor: 0.06 });
    }
  };
  for (let k = 0; k < 5; k++) {
    const t = TOP0 + k * PASO;
    cinta('frente', WA, MOD, 6, t - 1.5, t, ZC, filas[k]);
  }
  // top floor: glazed left half, barred open terrace on the right half
  for (let i = 0; i < 6; i++) {
    const s = WA + i * MOD / 2;
    ventana('frente', s + 0.02, s + MOD / 2 - 0.02, YT + 0.05, 20.15, ZC, { vidrio: [VID.M, VID.L, VID.D][i % 3], marco: 0x5a4a40 });
  }
  caja(WA, XG, 20.15, YR, ZF, ZC, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) {
    const w = (WB - XG) / 4;
    ventana('frente', XG + i * w + 0.1, XG + (i + 1) * w - 0.1, YT + 0.1, 20.1, 6, { vidrio: VID.D, marco: MARCO });
  }
  baranda('frente', XG, WB, YT, ZF + 0.12, { alto: 1.45, color: 0x4b382f, cada: 0.26 });
  baranda('frente', XG, WB, YT, ZF + 0.12, { alto: 0.75, color: 0x4b382f, cada: 2.5 });
  for (let i = 1; i < 3; i++) {
    const x = XG + i * MOD;
    caja(x - 0.12, x + 0.12, YT, 20.15, ZF, ZF + 0.25, 'ladrillo', BR);
  }

  // ---------- CONCRETE CORNER BAYS ----------
  const bahia = (a, b, izq) => {
    caja(a, b, 3.5, 19.85, ZE - 0.12, ZE, 'concreto', CON);
    if (izq) caja(XL - 0.1, XL, 3.5, 19.85, ZE - 0.12, 7.7, 'concreto', CON);
    for (let k = 0; k < 6; k++) {
      const t = k === 5 ? 19.75 : TOP0 + k * PASO, b0 = k === 5 ? 18.05 : t - 1.85;
      const c = [VID.L, VID.W, VID.D, VID.W, VID.M, VID.D][(k + (izq ? 1 : 0)) % 6];
      ventana('frente', a + 0.15, b - 0.12, b0, t, ZE - 0.12, { vidrio: c, marco: MARCO, nx: 2 });
      caja(izq ? a - 0.1 : a, b, b0 - 0.75, b0 - 0.02, ZE - 0.35, ZE - 0.12, 'concreto', 0xcdc9bf);
      baranda('frente', a + 0.05, b - 0.05, b0 - 0.02, ZE - 0.28, { alto: 0.5, color: 0x3b3936, cada: 0.6 });
      if (izq) ventana('izq', 5.15, 7.5, b0, t, XL - 0.1, { vidrio: c, marco: MARCO, nx: 2 });
    }
  };
  bahia(XL, XA, true);
  bahia(XB, XR, false);

  // ---------- SIDES AND BACK ----------
  const lado = ['WLMWD', 'LWDMW', 'DMWLM'];
  for (let k = 0; k < 6; k++) {
    const t = k === 5 ? 20.0 : TOP0 + k * PASO, b = t - 1.5;
    cinta('der', 8.4, 2.1, 5, b, t, XR, lado[k % 3]);
    caja(XR, XR + 0.06, b - 0.08, b, 8.35, 18.95, 'concreto', 0xa88b7c);
    cinta('izq', 9.4, 2.3, 4, b, t, XL, lado[(k + 1) % 3]);
    cinta('fondo', WA, MOD, 6, b, t, ZB, filas[(k + 2) % 5]);
    caja(WA, WB, b - 0.08, b, ZB, ZB + 0.06, 'concreto', 0xa88b7c);
    // rear corner balconies
    caja(XB, XR, b - 0.85, b - 0.05, ZEB, ZEB + 0.6, 'concreto', CON);
    caja(XL, XA, b - 0.85, b - 0.05, ZEB, ZEB + 0.6, 'concreto', CON);
    ventana('fondo', XB + 0.3, XR - 0.3, b, t, ZEB, { vidrio: VID.M, marco: MARCO, nx: 2 });
    ventana('fondo', XL + 0.2, XA - 0.2, b, t, ZEB, { vidrio: VID.L, marco: MARCO, nx: 2 });
  }

  // ---------- ROOF ----------
  techo(XA, XB, ZC, ZB, YR + 0.02, 'concreto', 0x86827b);
  techo(XL, XA, ZE, ZEB, YR + 0.02, 'concreto', 0x86827b);
  techo(XB, XR, ZE, ZEB, YR + 0.02, 'concreto', 0x86827b);
  const E = 0.25, YL = 20.65;
  const pretil = (x0, x1, z0, z1, y) => {
    caja(x0, x1, YR, y, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y, y + 0.06, z0, z1, 'concreto', 0x9b857a);
  };
  pretil(XA, XB, ZF, ZF + E, YP - 0.06);
  pretil(XA, XB, ZB - E, ZB, YP - 0.06);
  pretil(XA, XA + E, ZF + E, ZB - E, YP - 0.06);
  pretil(XB - E, XB, ZF + E, ZB - E, YP - 0.06);
  pretil(XL, XA, ZE - 0.12, ZE + E, YL);
  pretil(XL, XA, ZEB - E, ZEB, YL);
  pretil(XL, XL + E, ZE + E, ZEB - E, YL);
  pretil(XB, XR, ZE - 0.12, ZE + E, YL);
  pretil(XB, XR, ZEB - E, ZEB, YL);
  pretil(XR - E, XR, ZE + E, ZEB - E, YL);
  // brick heads of the corner bays
  caja(XL, XA, 19.85, YR, ZE - 0.12, ZE, 'ladrillo', BR);
  caja(XB, XR, 19.85, YR, ZE - 0.12, ZE, 'ladrillo', BR);
  // stair and lift head, set back out of street view
  caja(15.5, 20.5, YR, 22.1, 12, 16.5, 'ladrillo', BR);
  caja(15.4, 20.6, 22.1, 22.2, 11.9, 16.6, 'concreto', CON2);
  ventana('frente', 16.2, 17.2, YR + 0.05, 22.0, 12, { vidrio: VID.D, marco: MARCO });
  caja(10, 11.2, YR, 21.2, 13, 14.2, 'metal', 0x9a9c9c);
  caja(24, 25.2, YR, 21.2, 13, 14.2, 'metal', 0x9a9c9c);
}
