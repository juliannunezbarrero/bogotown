export const medidas = { ancho: 12, fondo: 3.6, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x9c8f7c, CON2 = 0x8d8170, OSC = 0x776c5b, CLARO = 0xaa9e8b;
  const LAD = 0xb0654a, LAD2 = 0xa85c42, REV = 0xa38d79;
  const NEGRO = 0x25262b, VID = 0x5f7080, VERDE = 0x5f7f70, AMAR = 0xd9a520;
  const X0 = 0.08, X1 = 11.96, ZB = 3.56, YV = 4.6, YL = 7.6, YT = 9.3, XR = 0.78;

  // ---- volumes ----
  caja(XR, X1, 0, YV, 0, ZB, 'concreto', CON);
  caja(X0, X1, YV, YL, 0, ZB, 'concreto', CON);
  caja(X0, X1, YL, YT, 0, ZB, 'ladrillo', LAD);

  // ---- main facade: brick top floor with concrete posts ----
  const postes = [[0.08, 0.2], [1.12, 1.24], [2.6, 2.74], [4.02, 4.18], [8.24, 8.4], [9.95, 10.1], [11.84, 11.96]];
  for (const [a, b] of postes) pano('frente', a, b, YL, YT, -0.012, 'concreto', CON2);
  // irregular lower edge of the brickwork
  pano('frente', X0, X1, YL - 0.06, YL + 0.05, -0.016, 'concreto', CLARO);
  // mortar patches around the windows
  pano('frente', 4.18, 5.95, YL, 8.1, -0.014, 'concreto', CLARO);
  pano('frente', 10.1, 11.84, YL + 0.05, 9.2, -0.014, 'concreto', 0x75695b);

  // top floor windows
  ventana('frente', 4.2, 6.15, 8.1, 9.23, 0, {vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 2});
  ventana('frente', 6.17, 8.2, 8.72, 9.23, 0, {vidrio: VID, marco: NEGRO, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 10.45, 11.6, 8.15, 9.07, 0, {vidrio: 0x86a69a, marco: 0xc9d0cc, grosor: 0.07, nx: 2, ny: 1});

  // small windows in the blind plastered wall
  ventana('frente', 3.58, 4.1, 6.0, 6.45, 0, {vidrio: 0x2f3436, marco: 0x4a443b, grosor: 0.05, nx: 3, ny: 1});
  ventana('frente', 9.6, 10.35, 6.05, 6.7, 0, {vidrio: 0x7f9c90, marco: VERDE, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', 10.05, 10.78, 3.85, 4.42, 0, {vidrio: 0x47513c, marco: 0x8b8a70, grosor: 0.06, nx: 2, ny: 1});

  // plaster stains and patches
  pano('frente', 5.7, 7.62, 5.0, 6.75, -0.01, 'concreto', OSC);
  pano('frente', 0.1, 5.68, 5.0, 7.0, -0.008, 'concreto', 0x91846f);
  pano('frente', 8.0, 9.2, 4.7, 7.5, -0.008, 'concreto', 0xa39784);
  pano('frente', XR, X1, 0, 0.55, -0.01, 'concreto', 0x81786a);
  caja(1.6, 5.65, 4.92, 4.98, -0.05, 0.02, 'concreto', 0x5f574b);
  caja(1.12, 1.2, 4.95, 5.2, -0.04, 0.02, 'liso', 0x3a3631);

  // signs
  caja(1.15, 3.1, 2.88, 3.8, -0.04, 0.02, 'metal', 0xc9c9ae);
  aviso('frente', 1.17, 3.08, 2.9, 3.78, -0.05, 'SERVICIO AUTOMOTRIZ', {fondo: 0xe3dfa0, tinta: 0x4f7a4a});
  caja(3.12, 4.97, 2.88, 3.84, -0.04, 0.02, 'metal', 0xb08a60);
  aviso('frente', 3.14, 4.95, 3.12, 3.82, -0.05, 'ELECTRICIDAD AUTOMOTRIZ', {fondo: 0xdf9a5c, tinta: 0xa82a1c});
  aviso('frente', 3.14, 4.95, 2.9, 3.12, -0.05, 'MOJICA FUENTES', {fondo: 0xe6ddc8, tinta: 0x26324f});

  // blue meter box with its overspray
  pano('frente', 0.95, 2.1, 1.2, 2.15, -0.014, 'liso', 0x53617f);
  caja(1.12, 1.92, 1.38, 2.02, -0.07, 0.02, 'metal', 0x26479a);
  pano('frente', 1.22, 1.82, 1.48, 1.92, -0.08, 'metal', 0x1b2f66);

  // ---- left side: entrance facade ----
  pano('izq', 0, ZB, YV, YL, X0 - 0.012, 'concreto', REV);
  pano('izq', 0, ZB, 2.2, YV, XR - 0.012, 'concreto', REV);
  caja(0.03, X0 + 0.02, YV - 0.02, YV + 0.16, 0, ZB, 'concreto', CLARO);
  caja(0.03, X0 + 0.02, YL - 0.08, YL + 0.08, 0, ZB, 'concreto', CLARO);
  ventana('izq', 0.15, 1.75, 7.95, 9.15, X0, {vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2, ny: 2});
  ventana('izq', 1.15, 2.6, 5.6, 6.7, X0, {vidrio: VID, marco: 0x6b4a38, grosor: 0.07, nx: 3, ny: 1});
  ventana('izq', 1.5, 3.1, 2.95, 4.15, XR, {vidrio: VID, marco: 0xc8b896, grosor: 0.08, nx: 3, ny: 1});
  // blue door
  caja(XR - 0.05, XR + 0.02, 2.2, 4.35, 0.14, 1.06, 'metal', 0x1d2f63);
  pano('izq', 0.22, 0.98, 2.25, 4.25, XR - 0.06, 'metal', 0x27459a);

  // landing and stairs under the overhang
  caja(0.02, XR + 0.02, 0, 2.2, 0, 1.1, 'concreto', 0x968b7b);
  const n = 9, dz = (ZB - 1.1) / n, dy = 2.2 / (n + 1);
  for (let i = 0; i < n; i++) {
    const h = 2.2 - dy * (i + 1), z = 1.1 + dz * i;
    caja(0.02, XR + 0.02, 0, h, z, z + dz, 'concreto', i % 2 ? 0xa0968a : 0x968b7b);
    caja(0.04, 0.07, h - 0.02, h + 0.95, z + dz / 2 - 0.015, z + dz / 2 + 0.015, 'metal', AMAR);
  }
  const ya = 3.1, yb = ya - dy * n;
  for (const d of [0, -0.4]) {
    cuad([0.035, ya + d, 1.08], [0.035, ya + d + 0.07, 1.08], [0.035, yb + d + 0.07, ZB - 0.02], [0.035, yb + d, ZB - 0.02], 'metal', AMAR);
    cuad([0.035, ya + d + 0.07, 1.08], [0.08, ya + d + 0.07, 1.08], [0.08, yb + d + 0.07, ZB - 0.02], [0.035, yb + d + 0.07, ZB - 0.02], 'metal', AMAR);
  }
  baranda('izq', 0.04, 1.1, 2.2, 0.06, {alto: 0.95, color: AMAR, cada: 0.14});
  baranda('frente', 0.06, XR, 2.2, 0.05, {alto: 0.95, color: AMAR, cada: 0.14});

  // ---- right side: brick party wall with concrete bands ----
  pano('der', 0.12, ZB - 0.12, 3.3, YL, X1 + 0.012, 'ladrillo', LAD);
  for (const [a, b] of [[4.35, 4.75], [6.35, 6.55], [3.2, 3.35], [YT - 0.1, YT]])
    pano('der', 0, ZB, a, b, X1 + 0.022, 'concreto', CLARO);
  pano('der', 0, 0.14, 3.3, YT, X1 + 0.024, 'concreto', CON2);
  pano('der', ZB - 0.14, ZB, 3.3, YT, X1 + 0.024, 'concreto', CON2);

  // ---- back: plausible blank party wall ----
  pano('fondo', XR, X1, 3.3, YL, ZB + 0.012, 'ladrillo', LAD2);
  for (const y of [3.2, 4.5, 6.4, 7.5]) pano('fondo', X0, X1, y, y + 0.2, ZB + 0.022, 'concreto', CON2);
  for (const x of [X0, 4.1, 8.2, X1 - 0.2]) pano('fondo', x, x + 0.2, YV, YT, ZB + 0.024, 'concreto', CON2);

  // ---- roof: low asymmetric corrugated gable ----
  const ZF = -0.16, ZC = 1.2, ZT = 3.6, YF = 9.41, YC = 9.68, YA = 9.33;
  for (const x of [X0, X1]) {
    cuad([x, YT, 0], [x, YF + 0.03, 0], [x, YC, ZC], [x, YT, ZC], 'ladrillo', LAD);
    cuad([x, YT, ZC], [x, YC, ZC], [x, YA, ZB], [x, YT, ZB], 'ladrillo', LAD);
  }
  // eave beam and pale gutter
  caja(0.02, 11.98, YT - 0.02, YF - 0.01, -0.12, 0.05, 'metal', 0xc2bda9);
  caja(0.02, 11.98, YT - 0.05, YT, -0.05, 0.02, 'liso', 0x5a5146);
  // corrugated sheets
  const m = 60, w = 12 / m, r = 0.045;
  for (let i = 0; i < m; i++) {
    const a = i * w, c = a + w / 2, b = a + w, col = i % 5 === 0 ? 0x8b8c86 : 0x9a9b94;
    cuad([a, YF, ZF], [c, YF + r, ZF], [c, YC + r, ZC], [a, YC, ZC], 'metal', col);
    cuad([c, YF + r, ZF], [b, YF, ZF], [b, YC, ZC], [c, YC + r, ZC], 'metal', col);
    cuad([a, YC, ZC], [c, YC + r, ZC], [c, YA + r, ZT], [a, YA, ZT], 'metal', col);
    cuad([c, YC + r, ZC], [b, YC, ZC], [b, YA, ZT], [c, YA + r, ZT], 'metal', col);
  }
  // verge trims on both gable ends
  for (const x of [0.01, 11.99]) {
    cuad([x, YF - 0.1, ZF], [x, YF + 0.03, ZF], [x, YC + 0.03, ZC], [x, YC - 0.1, ZC], 'metal', 0xc2bda9);
    cuad([x, YC - 0.1, ZC], [x, YC + 0.03, ZC], [x, YA + 0.03, ZT], [x, YA - 0.1, ZT], 'metal', 0xc2bda9);
  }
}
