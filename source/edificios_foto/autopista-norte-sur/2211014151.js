export const medidas = { ancho: 22, fondo: 14.5, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xa39a88, ZOCALO = 0x8b8476, BLANCO = 0xd6d7d1, TECHO = 0xc3c7c0,
        JUNTA = 0xa9aea8, PANEL = 0x8d8575, VIDRIO = 0x8f8a7c, PORTON = 0x9b9f9c;

  // Main warehouse bar, right end bay and front wing
  const X0 = 0.15, XM = 17.92, X1 = 21.88;
  const ZF = 6.8, ZB = 14.36, ZE = 13.48, ZR = 10.4;
  const H = 4.1, YE = 4.2, YR = 5.2;
  const WX0 = 10.1, WX1 = 17.9, WZ = 0.14, WH = 3.6, WY = 3.68;
  caja(X0, XM, 0, H, ZF, ZB, 'liso', MURO);
  caja(XM, X1, 0, H, ZF, ZE, 'liso', MURO);
  caja(WX0, WX1, 0, WH, WZ, ZF, 'liso', MURO);

  // Slope heights
  const zf0 = 6.72, zb0 = 14.44, ze0 = 13.54;
  const yf = z => YE + (YR - YE) * (z - zf0) / (ZR - zf0);
  const yb = z => YR - (YR - YE) * (z - ZR) / (zb0 - ZR);
  const yw = z => WY + (4.16 - WY) * (z - 0.03) / (ZF - 0.03);

  // Low-pitched metal roofs, ridge parallel to the street
  const RX0 = 0.11, RX1 = 21.95, RM = 17.97;
  cuad([RX0, YE, zf0], [RX1, YE, zf0], [RX1, YR, ZR], [RX0, YR, ZR], 'metal', TECHO);
  cuad([RX0, YR, ZR], [RM, YR, ZR], [RM, YE, zb0], [RX0, YE, zb0], 'metal', TECHO);
  cuad([RM, YR, ZR], [RX1, YR, ZR], [RX1, yb(ze0), ze0], [RM, yb(ze0), ze0], 'metal', TECHO);
  cuad([10.03, WY, 0.03], [17.97, WY, 0.03], [17.97, 4.16, ZF], [10.03, 4.16, ZF], 'metal', TECHO);
  caja(RX0, RX1, YR - 0.06, YR + 0.07, ZR - 0.16, ZR + 0.16, 'metal', BLANCO);

  // Standing seams
  const s = 0.025, up = 0.015;
  for (let i = 1; i < 28; i++) {
    const x = RX0 + i * (RX1 - RX0) / 28;
    const ze = x < RM - 0.05 ? zb0 : ze0;
    cuad([x - s, YE + up, zf0], [x + s, YE + up, zf0], [x + s, YR + up, ZR], [x - s, YR + up, ZR], 'metal', JUNTA);
    cuad([x - s, YR + up, ZR], [x + s, YR + up, ZR], [x + s, yb(ze) + up, ze], [x - s, yb(ze) + up, ze], 'metal', JUNTA);
  }
  for (let i = 1; i < 10; i++) {
    const x = 10.03 + i * 0.794;
    cuad([x - s, WY + up, 0.03], [x + s, WY + up, 0.03], [x + s, 4.16 + up, ZF], [x - s, 4.16 + up, ZF], 'metal', JUNTA);
  }

  // Gable infills and white rake trim
  const gable = (x, zBack, xt) => {
    cuad([x, H, ZF], [x, H, ZR], [x, YR, ZR], [x, yf(ZF), ZF], 'liso', MURO);
    cuad([x, H, ZR], [x, H, zBack], [x, yb(zBack), zBack], [x, YR, ZR], 'liso', MURO);
    cuad([xt, YE - 0.14, zf0], [xt, YR - 0.14, ZR], [xt, YR, ZR], [xt, YE, zf0], 'metal', BLANCO);
    cuad([xt, YR - 0.14, ZR], [xt, yb(zBack) - 0.14, zBack], [xt, yb(zBack), zBack], [xt, YR, ZR], 'metal', BLANCO);
  };
  gable(X0, ZB, RX0);
  gable(X1, ZE, RX1);
  cuad([XM, H, ZE], [X1, H, ZE], [X1, yb(ZE), ZE], [XM, yb(ZE), ZE], 'liso', MURO);
  cuad([XM, H, ZE], [XM, H, ZB], [XM, yb(ZB), ZB], [XM, yb(ZE), ZE], 'liso', MURO);
  for (const x of [WX0, WX1])
    cuad([x, WH, WZ], [x, WH, ZF], [x, yw(ZF), ZF], [x, yw(WZ), WZ], 'liso', MURO);

  // Eaves, fascias and gutters
  caja(RX0, 10.05, YE - 0.17, YE, zf0 - 0.06, ZF, 'metal', BLANCO);
  caja(17.98, RX1, YE - 0.17, YE, 6.74, ZF, 'metal', BLANCO);
  caja(RX0, RM, YE - 0.17, YE, ZB, zb0, 'metal', BLANCO);
  caja(17.98, RX1, yb(ze0) - 0.17, yb(ze0), ZE, ze0, 'metal', BLANCO);
  caja(10.03, 17.97, WY - 0.17, WY, 0.03, WZ, 'metal', BLANCO);

  // One structural bay: plinth, lower panel, glazed upper band, middle rail
  const vano = (cara, a, b, p, top, glass) => {
    const d = (cara === 'frente' || cara === 'izq') ? -0.012 : 0.012;
    pano(cara, a, b, 0, 0.45, p + d, 'concreto', ZOCALO);
    pano(cara, a + 0.12, b - 0.12, 0.6, 1.95, p + d, 'liso', PANEL);
    if (glass)
      ventana(cara, a + 0.12, b - 0.12, 2.05, top - 0.25, p,
        {vidrio: VIDRIO, marco: BLANCO, grosor: 0.05, saliente: 0.04, nx: 2, ny: 2});
    else
      pano(cara, a + 0.12, b - 0.12, 2.05, top - 0.25, p + d, 'liso', PANEL);
  };
  const posteX = (x, z0, z1, h) => caja(x - 0.07, x + 0.07, 0, h, z0, z1, 'metal', BLANCO);
  const posteZ = (z, x0, x1, h) => caja(x0, x1, 0, h, z - 0.07, z + 0.07, 'metal', BLANCO);

  // Street front: advanced wing
  const wf = [10.17, 14, 17.83];
  for (let i = 0; i < 2; i++) vano('frente', wf[i], wf[i + 1], WZ, WH, true);
  for (const x of wf) posteX(x, 0.06, WZ, WH);

  // Street front: set-back long bar
  const mf = [0.22, 5.1, 10.0];
  for (let i = 0; i < 2; i++) vano('frente', mf[i], mf[i + 1], ZF, H, true);
  for (const x of mf) posteX(x, ZF - 0.08, ZF, H);
  vano('frente', 18.05, 21.81, ZF, H, true);
  posteX(18.07, ZF - 0.06, ZF, H);
  posteX(21.81, ZF - 0.06, ZF, H);

  // Wing sides, with a metal service gate on the left
  vano('izq', 0.21, 3.4, WX0, WH, true);
  caja(WX0 - 0.05, WX0, 0, 3.0, 3.65, 6.45, 'metal', PORTON);
  for (let i = 1; i < 10; i++)
    pano('izq', 3.65, 6.45, i * 0.3, i * 0.3 + 0.03, WX0 - 0.058, 'metal', 0x747a78);
  vano('der', 0.21, 3.4, WX1, WH, true);
  vano('der', 3.4, 6.7, WX1, WH, true);
  for (const z of [0.21, 3.4, 6.65]) {
    posteZ(z, WX0 - 0.06, WX0, WH);
    posteZ(z, WX1, WX1 + 0.06, WH);
  }

  // Gable ends
  const gi = [6.87, 10.4, 14.29], gd = [6.87, 10.4, 13.41];
  for (let i = 0; i < 2; i++) {
    vano('izq', gi[i], gi[i + 1], X0, H, false);
    vano('der', gd[i], gd[i + 1], X1, H, false);
  }
  for (const z of gi) posteZ(z, X0 - 0.04, X0, H);
  for (const z of gd) posteZ(z, X1, X1 + 0.05, H);
  pano('izq', ZF, ZB, 4.02, 4.1, X0 - 0.03, 'metal', BLANCO);
  pano('der', ZF, ZE, 4.02, 4.1, X1 + 0.03, 'metal', BLANCO);

  // Back
  const bf = [0.22, 4.65, 9.05, 13.45, 17.85];
  for (let i = 0; i < 4; i++) vano('fondo', bf[i], bf[i + 1], ZB, H, i % 2 === 0);
  for (const x of bf) posteX(x, ZB, ZB + 0.06, H);
  vano('fondo', 18.05, 21.81, ZE, H, false);
  posteX(21.81, ZE, ZE + 0.05, H);
}
