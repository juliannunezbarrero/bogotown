export const medidas = { ancho: 6.0, fondo: 12.5, alto: 8.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb5694c, LAD2 = 0x9c573e, TEJA = 0x8f5a4a, TEJA2 = 0x75463a;
  const BLANCO = 0xe4e1da, CONC = 0xb9b2a6, VID = 0x46525a, MADERA = 0x5a3b2a;
  const W = 6, ZF = 1.2, ZB = 12.3, ZR = 6.7, YE = 5.6, YR = 8.2, XB = 3.2;
  const mf = (YR - YE) / (ZR - ZF), mb = (YR - YE) / (ZB - ZR);
  const yf = z => YE + (z - ZF) * mf;
  const yb = z => YE + (ZB - z) * mb;

  // Main volume and projecting left bay
  caja(0, W, 0, YE, ZF, ZB, 'ladrillo', LAD);
  caja(0, XB, 0, YE, 0, ZF, 'ladrillo', LAD);

  // Side gables
  for (const x of [0, W]) {
    const zm = (ZF + ZR) / 2, zn = (ZR + ZB) / 2;
    cuad([x, YE, ZF], [x, YE, ZR], [x, YR, ZR], [x, yf(zm), zm], 'ladrillo', LAD);
    cuad([x, YE, ZR], [x, YE, ZB], [x, yb(zn), zn], [x, YR, ZR], 'ladrillo', LAD);
  }

  // Tiled main roof, with eaves
  inclinado(0, W, yf(0.85), 0.85, YR, ZR, 'liso', TEJA);
  inclinado(0, W, YR, ZR, yb(12.45), 12.45, 'liso', TEJA);
  for (let i = 0; i < 19; i++) {
    const x = 0.22 + i * 0.3;
    if (x > XB) inclinado(x, x + 0.1, yf(0.85) + 0.03, 0.85, YR + 0.03, ZR, 'liso', TEJA2);
    else inclinado(x, x + 0.1, yf(2.6) + 0.03, 2.6, YR + 0.03, ZR, 'liso', TEJA2);
    inclinado(x, x + 0.1, YR + 0.03, ZR, yb(12.45) + 0.03, 12.45, 'liso', TEJA2);
  }
  caja(0, W, YR - 0.1, YR + 0.12, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);

  // Raised brick party-wall copings
  const h = 0.2, t = 0.18;
  for (const [a, b] of [[0, t], [W - t, W]]) {
    for (const x of [a, b]) {
      cuad([x, YE, ZF], [x, YR, ZR], [x, YR + h, ZR], [x, YE + h, ZF], 'ladrillo', LAD2);
      cuad([x, YR, ZR], [x, YE, ZB], [x, YE + h, ZB], [x, YR + h, ZR], 'ladrillo', LAD2);
    }
    inclinado(a, b, YE + h, ZF, YR + h, ZR, 'concreto', CONC);
    inclinado(a, b, YR + h, ZR, YE + h, ZB, 'concreto', CONC);
    pano('frente', a, b, YE, YE + h, ZF, 'ladrillo', LAD2);
    pano('fondo', a, b, YE, YE + h, ZB, 'ladrillo', LAD2);
  }

  // Asymmetric sloping brick top of the left bay
  const yL = 7.3, yD = 6.3;
  const zL = ZF + (yL - YE) / mf, zD = ZF + (yD - YE) / mf;
  cuad([0, YE, 0], [XB, YE, 0], [XB, yD, 0], [0, yL, 0], 'ladrillo', LAD);
  cuad([0, YE, 0], [0, YE, ZF], [0, yL, zL], [0, yL, 0], 'ladrillo', LAD);
  cuad([XB, YE, 0], [XB, YE, ZF], [XB, yD, zD], [XB, yD, 0], 'ladrillo', LAD);
  cuad([0, yL, 0], [XB, yD, 0], [XB, yD, zD], [0, yL, zL], 'liso', TEJA);
  // coping on the slanted edge
  cuad([0, yL - 0.14, -0.05], [XB, yD - 0.14, -0.05], [XB, yD + 0.04, -0.05], [0, yL + 0.04, -0.05], 'concreto', CONC);
  cuad([0, yL + 0.04, -0.05], [XB, yD + 0.04, -0.05], [XB, yD + 0.04, 0.2], [0, yL + 0.04, 0.2], 'concreto', CONC);
  cuad([0, yL - 0.14, -0.05], [XB, yD - 0.14, -0.05], [XB, yD - 0.14, 0], [0, yL - 0.14, 0], 'concreto', CONC);

  // Left bay windows
  ventana('frente', 0.65, 2.55, 3.35, 4.75, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(0.55, 2.65, 3.23, 3.35, -0.1, 0, 'concreto', CONC);
  caja(0.55, 2.65, 4.75, 4.9, -0.05, 0, 'ladrillo', LAD2);
  ventana('frente', 0.65, 2.55, 0.8, 2.25, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(0.55, 2.65, 0.68, 0.8, -0.1, 0, 'concreto', CONC);
  caja(0, XB, 2.72, 2.86, -0.04, 0, 'ladrillo', LAD2);
  caja(0, XB, 0, 0.25, -0.04, 0, 'concreto', 0x8d877d);

  // Recessed right side: upper window, white balcony, entrance
  ventana('frente', 3.6, 5.6, 2.95, 4.95, ZF, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  caja(XB, W, 2.6, 2.8, 0.15, ZF, 'liso', BLANCO);
  baranda('frente', XB + 0.05, W - 0.05, 2.8, 0.22, {alto: 0.9, color: BLANCO, cada: 0.16});
  caja(W - 0.18, W, 0, 5.35, 0.15, ZF, 'ladrillo', LAD);
  caja(XB, W, 5.25, 5.4, 0.85, ZF, 'liso', BLANCO);
  caja(3.45, 4.5, 0, 2.2, ZF - 0.06, ZF, 'liso', BLANCO);
  caja(3.53, 4.42, 0.05, 2.12, ZF - 0.1, ZF - 0.06, 'liso', MADERA);
  caja(4.28, 4.34, 0.95, 1.2, ZF - 0.14, ZF - 0.1, 'metal', 0xc0c0c0);
  ventana('frente', 4.75, 5.65, 0.8, 2.2, ZF, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(XB, W, 0, 0.12, 0.3, ZF, 'concreto', CONC);

  // Back facade
  rejilla(0.4, 5.6, 3.2, 4.8, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.12, y0, ZB, ZB + 0.1, 'concreto', CONC);
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 0.75, 3.0, 0.1, 2.25, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.2, 0.95, 2.25, ZB, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(0, W, 2.72, 2.86, ZB, ZB + 0.04, 'ladrillo', LAD2);
}
