export const medidas = { ancho: 18.3, fondo: 32.5, alto: 12.28 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8c5e4c, LAD2 = 0x74493b, BLANCO = 0xc9cac4, SOF = 0xa39d8f;
  const ROJO = 0x8c3438, ROJO2 = 0x742a2f, BORDE = 0x9c4136;
  const MARCO = 0x3b2a22, VID = 0x2c3336, REJA = 0xa39c8c, NEGRO = 0x17181b;

  // ---------- volumes ----------
  const ZG = 0.9, ZU = 0.3, XG = 17.1, XU = 17.6, ZB = 27.4;
  // ground floor (recessed below the upper one)
  caja(2.25, XG, 0, 4.5, ZG, ZB, 'ladrillo', LAD);
  caja(0.15, 2.25, 0, 4.5, ZG, 9.4, 'ladrillo', LAD);
  caja(0.15, 2.25, 0, 4.5, 13.7, ZB, 'ladrillo', LAD);
  // pale slab edge / soffit
  caja(2.25, XU, 4.4, 4.52, ZU, ZB, 'concreto', SOF);
  caja(0.15, 2.25, 4.4, 4.52, ZU, 9.4, 'concreto', SOF);
  // upper floor
  caja(2.25, XU, 4.52, 7.6, ZU, 3.2, 'ladrillo', LAD);
  caja(2.25, XU, 4.52, 9.04, 3.2, ZB, 'ladrillo', LAD);
  caja(0.15, 2.25, 4.52, 7.9, ZU, 9.4, 'ladrillo', LAD);
  caja(0.15, 2.25, 4.5, 7.9, 13.7, ZB, 'ladrillo', LAD);
  caja(0.12, 2.25, 7.9, 8.1, 3.2, 9.42, 'concreto', BLANCO);
  caja(0.12, 2.25, 7.9, 8.1, 13.68, ZB, 'concreto', BLANCO);
  // rear volume
  caja(0.15, 16.4, 0, 7.4, ZB, 32.3, 'ladrillo', LAD);
  caja(0.1, 16.45, 7.4, 7.6, ZB, 32.38, 'concreto', BLANCO);

  // ---------- white eave ----------
  caja(0.1, 18.2, 7.55, 8.1, -0.4, 3.2, 'concreto', BLANCO);
  caja(0.1, 18.2, 8.04, 8.12, -0.45, -0.4, 'metal', ROJO2);

  // ---------- front hipped skirt ----------
  const yF = z => 8.1 + 2.5 * (z + 0.4) / 3.6;
  cuad([0.1, 8.1, -0.4], [18.2, 8.1, -0.4], [14.2, 10.6, 3.2], [6.2, 10.6, 3.2], 'metal', ROJO);
  cuad([18.2, 8.1, -0.4], [18.2, 8.1, 3.2], [16.2, 9.35, 3.2], [14.2, 10.6, 3.2], 'metal', ROJO);
  cuad([0.1, 8.1, -0.4], [0.1, 8.1, 3.2], [3.15, 9.35, 3.2], [6.2, 10.6, 3.2], 'metal', ROJO);
  // corrugation
  for (let k = 0; k < 71; k++) {
    const x = 0.4 + k * 0.25;
    if (x > 17.95) break;
    let t = 1;
    if (x < 6.2) t = (x - 0.1) / 6.1;
    else if (x > 14.1) t = (18.1 - x) / 4;
    t = Math.max(0.02, Math.min(1, t));
    const z1 = -0.4 + 3.6 * t;
    cuad([x, 8.13, -0.4], [x + 0.09, 8.13, -0.4], [x + 0.09, yF(z1) + 0.03, z1], [x, yF(z1) + 0.03, z1], 'metal', ROJO2);
  }
  // hip caps
  cuad([18.2, 8.14, -0.4], [18.02, 8.14, -0.4], [14.1, 10.65, 3.2], [14.32, 10.65, 3.2], 'metal', BORDE);
  cuad([0.1, 8.14, -0.4], [0.28, 8.14, -0.4], [6.3, 10.65, 3.2], [6.08, 10.65, 3.2], 'metal', BORDE);
  // skylights
  const claraboya = (a, b, z0, z1) => {
    cuad([a - 0.07, yF(z0 - 0.07) + 0.05, z0 - 0.07], [b + 0.07, yF(z0 - 0.07) + 0.05, z0 - 0.07],
      [b + 0.07, yF(z1 + 0.07) + 0.05, z1 + 0.07], [a - 0.07, yF(z1 + 0.07) + 0.05, z1 + 0.07], 'metal', 0x9a8583);
    cuad([a, yF(z0) + 0.08, z0], [b, yF(z0) + 0.08, z0], [b, yF(z1) + 0.08, z1], [a, yF(z1) + 0.08, z1], 'vidrio', 0x6d7478);
  };
  claraboya(8.2, 8.8, 1.3, 2.0);
  claraboya(9.3, 9.9, 1.5, 2.2);
  claraboya(12.0, 12.6, 1.8, 2.5);
  claraboya(13.4, 14.2, 1.7, 2.5);

  // ---------- main gable roof ----------
  const XC = 10.2, YC = 12.2;
  const yR = x => YC - 0.4 * Math.abs(x - XC);
  for (const z of [3.2, ZB]) {
    cuad([2.25, 9.02, z], [XU, 9.02, z], [XU, yR(XU), z], [XC, YC, z], 'ladrillo', LAD);
  }
  // side wall top up to the slope
  pano('der', 3.2, ZB, 9.02, yR(XU), XU, 'ladrillo', LAD);
  const RZ0 = 3.02, RZ1 = 27.48, RX0 = 2.22, RX1 = 17.8;
  cuad([XC, YC, RZ0], [XC, YC, RZ1], [RX1, yR(RX1), RZ1], [RX1, yR(RX1), RZ0], 'metal', ROJO);
  cuad([XC, YC, RZ0], [XC, YC, RZ1], [RX0, yR(RX0), RZ1], [RX0, yR(RX0), RZ0], 'metal', ROJO);
  for (let z = 3.4; z < 27.3; z += 0.5) {
    cuad([XC, YC + 0.03, z], [XC, YC + 0.03, z + 0.14], [RX1, yR(RX1) + 0.03, z + 0.14], [RX1, yR(RX1) + 0.03, z], 'metal', ROJO2);
    cuad([XC, YC + 0.03, z], [XC, YC + 0.03, z + 0.14], [RX0, yR(RX0) + 0.03, z + 0.14], [RX0, yR(RX0) + 0.03, z], 'metal', ROJO2);
  }
  // red rake trims
  for (const z of [RZ0, RZ1]) {
    for (const xe of [RX0, RX1]) {
      cuad([XC, YC + 0.04, z], [xe, yR(xe) + 0.04, z], [xe, yR(xe) - 0.16, z], [XC, YC - 0.16, z], 'metal', BORDE);
    }
  }
  caja(XC - 0.14, XC + 0.14, 12.12, 12.28, RZ0, RZ1, 'metal', BORDE);
  caja(XU, RX1, 9.02, 9.14, 3.2, ZB, 'metal', BORDE);
  // flashing where the skirt meets the gable
  caja(6.2, 14.2, 10.54, 10.68, 3.08, 3.2, 'metal', BORDE);

  // ---------- grilles ----------
  const G = 0.011;
  const rombos = (a0, a1, y0, y1, z) => {
    const s = 1.5, H = y1 - y0, paso = 0.27;
    for (let c = a0 - H / s + paso / 2; c < a1; c += paso) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + H / s);
      if (xb - xa < 0.04) continue;
      const ya = y0 + (xa - c) * s, yb = y0 + (xb - c) * s;
      cuad([xa - G, ya, z], [xa + G, ya, z], [xb + G, yb, z], [xb - G, yb, z], 'liso', REJA);
      const ma = a0 + a1 - xa, mb = a0 + a1 - xb;
      cuad([ma - G, ya, z], [ma + G, ya, z], [mb + G, yb, z], [mb - G, yb, z], 'liso', REJA);
    }
  };
  const cuadricula = (a0, a1, y0, y1, z) => {
    const n = Math.round((a1 - a0) / 0.19), m = Math.round((y1 - y0) / 0.19);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, z, 'liso', 0x15171a);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      pano('frente', a0, a1, y - 0.012, y + 0.012, z, 'liso', 0x15171a);
    }
  };
  const alfeizar = (a0, a1, y, p) => caja(a0 - 0.08, a1 + 0.08, y - 0.13, y, p - 0.13, p, 'ladrillo', LAD2);
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx, ny: ny });

  // ---------- main facade: upper floor ----------
  ventana('frente', 4.3, 8.2, 5.8, 7.4, ZU, op(4, 1));
  rombos(4.37, 8.13, 5.87, 7.33, ZU - 0.05);
  alfeizar(4.3, 8.2, 5.8, ZU);
  ventana('frente', 11.2, 15.0, 5.8, 7.4, ZU, op(4, 1));
  cuadricula(11.27, 14.93, 5.87, 7.33, ZU - 0.05);
  alfeizar(11.2, 15.0, 5.8, ZU);

  // ---------- main facade: ground floor ----------
  ventana('frente', 1.2, 3.0, 2.8, 4.3, ZG, op(2, 1));
  rombos(1.27, 2.93, 2.87, 4.23, ZG - 0.05);
  alfeizar(1.2, 3.0, 2.8, ZG);

  ventana('frente', 4.4, 6.2, 2.8, 4.3, ZG, op(2, 1));
  rombos(4.47, 6.13, 2.87, 4.23, ZG - 0.05);
  caja(6.2, 6.5, 2.8, 4.3, ZG - 0.07, ZG, 'liso', 0x4a3328);
  ventana('frente', 6.5, 8.2, 2.8, 4.3, ZG, op(2, 1));
  rombos(6.57, 8.13, 2.87, 4.23, ZG - 0.05);
  alfeizar(4.4, 8.2, 2.8, ZG);

  ventana('frente', 11.3, 11.6, 2.8, 4.35, ZG, op(1, 1));
  caja(11.6, 12.0, 2.8, 4.35, ZG - 0.08, ZG, 'liso', 0x553a2d);
  ventana('frente', 12.0, 15.0, 2.8, 4.35, ZG, op(3, 1));
  caja(12.0, 15.0, 3.8, 3.85, ZG - 0.06, ZG, 'liso', MARCO);
  rombos(12.07, 14.93, 3.85, 4.28, ZG - 0.05);
  alfeizar(11.3, 15.0, 2.8, ZG);

  // basement window
  ventana('frente', 0.85, 2.4, 0.95, 1.5, ZG, op(4, 1));
  alfeizar(0.85, 2.4, 0.95, ZG);

  // garage door (sunken in reality; visible part)
  caja(8.05, 11.15, 0, 1.6, ZG - 0.03, ZG, 'metal', NEGRO);
  caja(7.95, 8.05, 0, 1.68, ZG - 0.07, ZG, 'concreto', 0xc6c4bc);
  caja(11.15, 11.22, 0, 1.68, ZG - 0.07, ZG, 'metal', 0x26262a);
  caja(8.05, 11.15, 1.6, 1.68, ZG - 0.07, ZG, 'metal', 0x26262a);
  for (let k = 1; k < 7; k++) {
    pano('frente', 8.08, 11.12, k * 0.23 - 0.01, k * 0.23 + 0.01, ZG - 0.036, 'liso', 0x34353a);
  }
  pano('frente', 8.35, 9.4, 0.5, 0.88, ZG - 0.045, 'liso', 0xe3ad2c);
  pano('frente', 9.68, 10.95, 0.5, 0.88, ZG - 0.045, 'liso', 0xe3ad2c);
  caja(9.5, 9.58, 0, 1.6, ZG - 0.06, ZG, 'metal', 0x08090a);

  // floodlight above the garage
  caja(9.5, 9.78, 2.72, 2.84, ZG - 0.18, ZG, 'metal', 0xc9c6bf);

  // street sign
  aviso('frente', 16.05, 16.6, 3.85, 4.12, ZG - 0.03, 'CALLE', { fondo: 0x1c5a40, tinta: 0xe8efe8 });

  // downpipes
  caja(16.7, 16.8, 4.5, 7.55, ZU - 0.09, ZU, 'metal', 0x5a3a30);
  caja(16.7, 16.8, 0, 4.42, ZG - 0.09, ZG, 'metal', 0x5a3a30);
  caja(0.75, 0.85, 4.5, 7.55, ZU - 0.09, ZU, 'metal', 0x5a3a30);
  caja(0.6, 0.7, 0, 4.42, ZG - 0.09, ZG, 'metal', 0x5a3a30);

  // ---------- right side ----------
  for (const z of [3.6, 9.4, 15.2, 21.0]) {
    ventana('der', z, z + 3.6, 5.8, 7.3, XU, op(4, 1));
    caja(XU, XU + 0.12, 5.67, 5.8, z - 0.08, z + 3.68, 'ladrillo', LAD2);
    ventana('der', z, z + 3.6, 2.8, 4.3, XG, op(4, 1));
    caja(XG, XG + 0.12, 2.67, 2.8, z - 0.08, z + 3.68, 'ladrillo', LAD2);
    // attic windows under the roof edge
    ventana('der', z + 0.4, z + 1.6, 8.15, 8.85, XU, op(2, 1));
    ventana('der', z + 2.0, z + 3.2, 8.15, 8.85, XU, op(2, 1));
  }
  ventana('der', 28.6, 31.2, 5.4, 6.8, 16.4, op(3, 1));
  ventana('der', 28.6, 31.2, 2.4, 3.8, 16.4, op(3, 1));

  // ---------- left side: party wall, windows only in the light well ----------
  ventana('izq', 10.3, 12.8, 5.6, 7.1, 2.25, op(3, 1));
  ventana('izq', 10.3, 12.8, 2.5, 4.0, 2.25, op(3, 1));

  // ---------- back ----------
  for (const x of [1.6, 6.5, 11.4]) {
    ventana('fondo', x, x + 3.4, 5.4, 6.8, 32.3, op(4, 1));
    ventana('fondo', x, x + 3.4, 2.4, 3.8, 32.3, op(4, 1));
  }
  pano('fondo', 7.6, 8.7, 0, 2.15, 32.33, 'metal', 0x2b2622);
  ventana('fondo', 9.3, 11.1, 9.5, 10.6, ZB, op(2, 1));
}
