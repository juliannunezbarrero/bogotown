export const medidas = { ancho: 9.9, fondo: 20.7, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e6, AZUL = 0x1d3f9c, AZUL2 = 0x16317c, TEJA = 0xa9714a, TEJA2 = 0xbd8a5e;
  const MARCO = 0xf0f0ee, VID = 0x2c353c, GRIS = 0x9a9a96;
  const F = 0.5, B = 20.5, XL = 0.7, XR = 9.88;
  // roof profile
  const RX = 5.6, RY = 7.4, EL = 0.2, YL = 5.2, ER = 9.9, YR = 5.3;
  const Z0 = 0.02, Z1 = 20.65;
  const yRoof = (x) => x <= RX ? YL + (RY - YL) * (x - EL) / (RX - EL)
                               : RY + (YR - RY) * (x - RX) / (ER - RX);

  // ---- main volume ----
  caja(XL, XR, 0, 5.2, F, B, 'liso', BLANCO);

  // oblique left wall following the lot outline
  cuad([XL, 0, F], [0.35, 0, 16.7], [0.35, 5.2, 16.7], [XL, 5.2, F], 'liso', BLANCO);
  cuad([0.35, 0, 16.7], [XL, 0, 16.7], [XL, 5.2, 16.7], [0.35, 5.2, 16.7], 'liso', BLANCO);

  // gables, front and back
  for (const z of [F, B]) {
    cuad([XL, 5.2, z], [RX, 5.2, z], [RX, RY - 0.03, z], [XL, yRoof(XL) - 0.03, z], 'liso', BLANCO);
    cuad([RX, 5.2, z], [XR, 5.2, z], [XR, yRoof(XR) - 0.03, z], [RX, RY - 0.03, z], 'liso', BLANCO);
  }
  // wall strip between box and right eave
  pano('der', F, B, 5.18, 5.3, XR, 'liso', BLANCO);

  // ---- tiled gable roof ----
  cuad([EL, YL, Z0], [RX, RY, Z0], [RX, RY, Z1], [EL, YL, Z1], 'ladrillo', TEJA);
  cuad([RX, RY, Z0], [ER, YR, Z0], [ER, YR, Z1], [RX, RY, Z1], 'ladrillo', TEJA);

  // raised tile rows running down each slope
  const filas = 56, paso = (Z1 - Z0) / filas, h = 0.09;
  for (let i = 0; i < filas; i++) {
    const a = Z0 + i * paso, m = a + paso * 0.35, b = a + paso * 0.7;
    const lados = [[EL, YL], [ER, YR]];
    for (const [ex, ey] of lados) {
      cuad([ex, ey, a], [RX, RY, a], [RX, RY + h, m], [ex, ey + h, m], 'liso', TEJA2);
      cuad([ex, ey + h, m], [RX, RY + h, m], [RX, RY, b], [ex, ey, b], 'liso', TEJA);
    }
  }
  // ridge cap
  caja(RX - 0.13, RX + 0.13, RY - 0.08, RY + 0.14, Z0, Z1, 'liso', TEJA2);

  // blue bargeboards, with tile verge on top, front and back
  const fr = 0.27;
  for (const z of [Z0, Z1]) {
    for (const [ex, ey] of [[EL, YL], [ER, YR]]) {
      cuad([ex, ey - fr, z], [RX, RY - fr, z], [RX, RY, z], [ex, ey, z], 'liso', AZUL);
      cuad([ex, ey, z], [RX, RY, z], [RX, RY + 0.1, z], [ex, ey + 0.1, z], 'liso', TEJA2);
    }
  }
  // blue soffits under the front and back overhangs
  for (const [za, zb] of [[Z0, F], [B, Z1]]) {
    for (const [ex, ey] of [[EL, YL], [ER, YR]]) {
      cuad([ex, ey - fr, za], [RX, RY - fr, za], [RX, RY - fr, zb], [ex, ey - fr, zb], 'liso', AZUL2);
    }
  }
  // left eave: fascia and soffit; right eave: fascia
  cuad([EL, YL - fr, Z0], [EL, YL - fr, Z1], [EL, YL, Z1], [EL, YL, Z0], 'liso', AZUL);
  cuad([EL, YL - fr, Z0], [XL, YL - fr, Z0], [XL, YL - fr, Z1], [EL, YL - fr, Z1], 'liso', AZUL2);
  cuad([ER, YR - fr, Z0], [ER, YR - fr, Z1], [ER, YR, Z1], [ER, YR, Z0], 'liso', AZUL);
  // exposed rafter ends below the front bargeboards
  for (let i = 0; i < 12; i++) {
    const x = 0.85 + i * 0.77;
    const y = yRoof(x) - fr;
    caja(x - 0.05, x + 0.05, y - 0.12, y + 0.06, 0.08, F, 'liso', AZUL2);
  }

  // small tiled chimney behind the ridge
  caja(6.15, 6.75, 6.7, 7.65, 3.0, 3.6, 'liso', 0xb9a08a);
  caja(6.05, 6.85, 7.65, 7.75, 2.9, 3.7, 'liso', TEJA);
  caja(6.25, 6.65, 7.75, 7.9, 3.1, 3.5, 'liso', TEJA2);

  // ---- blue ground floor ----
  const zb = F - 0.05;
  caja(XL, XR, 0, 2.35, zb, F, 'liso', AZUL);
  caja(XL, XR, 2.35, 2.41, zb - 0.03, F, 'liso', AZUL2);
  caja(XL, XR, 0, 0.18, zb - 0.02, F, 'concreto', AZUL2);

  // wide metal gate on the left
  caja(1.05, 4.15, 0.02, 2.2, zb - 0.04, zb, 'metal', AZUL);
  for (let i = 0; i <= 4; i++) {
    const x = 1.05 + i * 0.755;
    caja(x, x + 0.05, 0.02, 2.2, zb - 0.07, zb - 0.03, 'metal', AZUL2);
  }
  for (const y of [0.1, 1.1, 2.14]) {
    caja(1.05, 4.12, y, y + 0.05, zb - 0.065, zb - 0.03, 'metal', AZUL2);
  }
  // entrance door
  caja(4.75, 5.75, 0.02, 2.15, zb - 0.04, zb, 'metal', AZUL2);
  caja(4.84, 5.66, 0.12, 1.0, zb - 0.06, zb - 0.03, 'metal', AZUL);
  caja(4.84, 5.66, 1.12, 2.05, zb - 0.06, zb - 0.03, 'metal', AZUL);
  caja(5.52, 5.6, 1.02, 1.1, zb - 0.1, zb - 0.03, 'metal', 0xc8c8c8);
  // ground floor window on the right
  ventana('frente', 6.9, 8.8, 1.05, 2.1, zb, {vidrio: VID, marco: AZUL2, nx: 4, ny: 2});

  // ---- low railing with white pillars, right half ----
  const zf = 0.12;
  caja(5.95, 9.85, 0, 0.4, zf - 0.06, zf + 0.06, 'concreto', AZUL);
  for (const x of [5.95, 7.78, 9.6]) {
    caja(x, x + 0.25, 0, 1.45, zf - 0.11, zf + 0.13, 'liso', BLANCO);
    caja(x - 0.03, x + 0.28, 1.45, 1.53, zf - 0.12, zf + 0.16, 'liso', MARCO);
  }
  baranda('frente', 6.2, 7.78, 0.4, zf, {alto: 0.9, color: AZUL, cada: 0.13});
  baranda('frente', 8.03, 9.6, 0.4, zf, {alto: 0.9, color: AZUL, cada: 0.13});
  caja(5.98, 6.1, 0, 0.4, zf, F, 'concreto', AZUL);

  // ---- upper floor windows with white security bars ----
  const conReja = (a0, a1, y0, y1, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: VID, marco: MARCO, nx: nx, ny: ny});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.09, y0, F - 0.11, F, 'liso', 0xd2d3d3);
  };
  conReja(1.65, 3.1, 3.72, 4.9, 4, 3);
  conReja(4.1, 5.35, 4.42, 4.92, 3, 1);
  conReja(7.0, 8.75, 3.76, 4.9, 5, 3);

  // downpipe at the right corner
  caja(9.74, 9.84, 2.4, 5.1, F - 0.1, F, 'metal', BLANCO);

  // ---- left side: painted plinth following the oblique wall ----
  cuad([XL - 0.02, 0, F], [0.33, 0, 16.7], [0.33, 0.9, 16.7], [XL - 0.02, 0.9, F], 'liso', AZUL);

  // ---- back ----
  pano('fondo', XL, XR, 0, 0.5, B + 0.01, 'concreto', GRIS);
  rejilla(1.2, 9.4, 3.4, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }, {margenX: 0.6, margenY: 0.2});
  ventana('fondo', 1.8, 3.4, 1.0, 2.1, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 7.2, 8.8, 1.0, 2.1, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(4.8, 5.8, 0, 2.15, B, B + 0.06, 'metal', AZUL2);
}
