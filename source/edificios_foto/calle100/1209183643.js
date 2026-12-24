export const medidas = { ancho: 7.1, fondo: 22.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedcd5, BLANCO2 = 0xcfccc3, TEJA = 0xa65a42, TEJA2 = 0xb96e53, TEJA3 = 0x96503b;
  const MARRON = 0x4b3732, MARRON2 = 0x5b443d, OSCURO = 0x2a2220, MARCO = 0x5a4033;
  const VID = 0x4a555c, GRIS = 0x8f8c86;
  const XM = 3.7, XD = 6.9;

  // Clay tile slope: base plane plus raised barrel ribs
  function teja(x0, x1, y0, z0, y1, z1, paso) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n, h = 0.06;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.15, b = x0 + (i + 1) * w - w * 0.15, m = (a + b) / 2;
      const c = i % 3 === 0 ? TEJA3 : TEJA2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', TEJA2);
    }
  }

  // ---------- STREET WALL WITH GARAGE DOOR ----------
  const D0 = 4.1, D1 = 6.45, DH = 2.3;
  caja(3.65, D0, 0, 2.5, 0, 0.4, 'liso', BLANCO);
  caja(D1, 7.05, 0, 2.5, 0, 0.4, 'liso', BLANCO);
  caja(D0, D1, DH, 2.5, 0, 0.4, 'liso', BLANCO2);
  caja(3.65, 7.05, 2.4, 2.92, 0.4, 0.52, 'liso', BLANCO);
  // stained plinths
  pano('frente', 3.65, D0, 0, 0.25, -0.01, 'concreto', 0xa5a198);
  pano('frente', D1, 7.05, 0, 0.25, -0.01, 'concreto', 0xa5a198);
  // tiled coping
  teja(3.62, 7.05, 2.42, -0.38, 2.86, 0.45, 0.21);
  caja(3.65, 7.05, 2.34, 2.43, -0.34, 0.02, 'liso', 0x6b4136);
  // two-leaf door, recessed
  caja(D0, D1, 0.04, DH, 0.16, 0.24, 'liso', MARRON);
  const med = (D0 + D1) / 2;
  for (let k = 0; k < 2; k++) {
    const a = k ? med + 0.02 : D0, b = k ? D1 : med - 0.02;
    caja(a, a + 0.07, 0.04, DH, 0.1, 0.17, 'liso', MARRON2);
    caja(b - 0.07, b, 0.04, DH, 0.1, 0.17, 'liso', MARRON2);
    caja(a, b, 0.04, 0.14, 0.1, 0.17, 'liso', MARRON2);
    caja(a, b, 1.32, 1.4, 0.1, 0.17, 'liso', MARRON2);
    caja(a, b, DH - 0.08, DH, 0.1, 0.17, 'liso', MARRON2);
    pano('frente', a + 0.07, b - 0.07, 1.4, DH - 0.08, 0.15, 'liso', OSCURO);
    const n = 7, w = (b - a - 0.14) / n;
    for (let i = 0; i < n; i++) {
      const s = a + 0.07 + i * w;
      caja(s + w * 0.2, s + w * 0.8, 1.4, DH - 0.08, 0.11, 0.17, 'liso', MARRON2);
      pano('frente', s, s + 0.014, 0.14, 1.32, 0.152, 'liso', OSCURO);
    }
  }
  caja(med + 0.05, med + 0.12, 1.05, 1.2, 0.06, 0.12, 'metal', 0x8a8478);
  // number plate and meter box on the right pier
  caja(6.68, 6.86, 1.85, 2.02, -0.025, 0.01, 'liso', 0xb9ad84);
  caja(6.6, 6.9, 0.2, 0.75, -0.03, 0.01, 'metal', 0x25272a);
  pano('frente', 6.64, 6.86, 0.46, 0.7, -0.035, 'metal', 0x4a4d50);

  // ---------- FRONT YARD ----------
  caja(3.7, 6.95, 0, 0.06, 0.4, 5, 'concreto', GRIS);
  caja(3.7, 3.85, 0, 2.4, 0.4, 5, 'liso', BLANCO2);
  caja(6.8, 6.95, 0, 2.4, 0.4, 5, 'liso', BLANCO2);

  // ---------- MAIN TWO-STOREY HOUSE ----------
  caja(XM, XD, 0, 5.0, 5, 17.4, 'liso', BLANCO);
  caja(0, XM, 0, 5.3, 7.95, 17.4, 'liso', BLANCO);

  // right facade, z = 5
  ventana('frente', 4.0, 5.35, 0.9, 2.15, 5, {vidrio: VID, marco: MARCO, nx: 3});
  caja(5.75, 6.6, 0.06, 2.15, 4.94, 5.02, 'liso', MARRON2);
  pano('frente', 5.87, 6.48, 1.3, 2.0, 4.93, 'vidrio', VID);
  caja(XM, XD, 2.55, 2.68, 4.93, 5.02, 'liso', BLANCO2);
  ventana('frente', 4.0, 5.2, 3.25, 4.5, 5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 5.5, 6.6, 3.25, 4.5, 5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(3.92, 5.28, 3.13, 3.21, 4.9, 5.02, 'liso', BLANCO2);
  caja(5.42, 6.68, 3.13, 3.21, 4.9, 5.02, 'liso', BLANCO2);

  // left setback facade, z = 7.95, with latticed gate
  const F = 7.95;
  caja(0.3, 1.5, 0, 2.25, F - 0.05, F + 0.02, 'liso', 0x655c49);
  pano('frente', 0.38, 1.42, 0.95, 2.17, F - 0.06, 'vidrio', 0x3b4240);
  for (let i = 0; i <= 4; i++) {
    const x = 0.38 + i * 0.25;
    caja(x, x + 0.04, 0.1, 2.17, F - 0.09, F - 0.04, 'metal', 0x71674f);
  }
  for (let j = 0; j <= 6; j++) {
    const y = 0.1 + j * 0.34;
    caja(0.38, 1.42, y, y + 0.035, F - 0.09, F - 0.04, 'metal', 0x71674f);
  }
  ventana('frente', 1.9, 3.35, 0.9, 2.2, F, {vidrio: VID, marco: MARCO, nx: 3});
  caja(0, XM, 2.55, 2.68, F - 0.06, F + 0.02, 'liso', BLANCO2);
  ventana('frente', 0.4, 1.6, 3.3, 4.6, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 2.1, 3.3, 3.3, 4.6, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(0.32, 1.68, 3.18, 3.26, F - 0.1, F + 0.02, 'liso', BLANCO2);
  caja(2.02, 3.38, 3.18, 3.26, F - 0.1, F + 0.02, 'liso', BLANCO2);

  // ---------- LOWER ROOF SLOPES ----------
  const ZC = 10;
  teja(XM, XD, 5.0, 4.6, 6.6, ZC, 0.25);
  caja(XM, XD, 4.88, 5.0, 4.62, 5.02, 'liso', 0x5f4034);
  teja(0, XM, 5.3, 7.72, 6.6, ZC, 0.25);
  caja(0, XM, 5.18, 5.3, 7.74, 7.97, 'liso', 0x5f4034);
  for (const x of [XM, XD]) {
    cuad([x, 4.98, 5], [x, 5.11, 5], [x, 6.59, ZC], [x, 4.98, ZC], 'liso', BLANCO);
  }
  cuad([0, 5.28, F], [0, 5.42, F], [0, 6.59, ZC], [0, 5.28, ZC], 'liso', BLANCO);

  // ---------- CLERESTORY AND UPPER ROOF ----------
  caja(0, XD, 4.9, 7.3, ZC, ZC + 0.2, 'liso', BLANCO);
  rejilla(0.25, XD - 0.25, 6.74, 7.18, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZC, {vidrio: 0x39434a, marco: MARCO, grosor: 0.05, nx: 2});
  }, {margenX: 0.1, margenY: 0});
  const ZR = 12.5, YR = 8.1;
  teja(0, XD, 7.25, 9.72, YR, ZR, 0.25);
  caja(0, XD, 7.15, 7.25, 9.74, ZC + 0.02, 'liso', 0x5f4034);
  teja(0, XD, 5.3, 17.4, YR, ZR, 0.25);
  caja(0, XD, YR - 0.06, YR + 0.1, ZR - 0.1, ZR + 0.1, 'liso', TEJA3);
  for (const x of [0, XD]) {
    cuad([x, 4.98, ZC], [x, 7.32, ZC], [x, YR - 0.01, ZR], [x, 4.98, ZR], 'liso', BLANCO);
    cuad([x, 4.98, ZR], [x, YR - 0.01, ZR], [x, 5.29, 17.4], [x, 4.98, 17.4], 'liso', BLANCO);
  }
  caja(XM, XD, 4.95, 5.3, 17.25, 17.4, 'liso', BLANCO);

  // white chimney with cap
  caja(5.95, 6.55, 5.4, 8.25, 8.3, 8.9, 'liso', BLANCO);
  caja(6.05, 6.45, 8.25, 8.42, 8.4, 8.8, 'liso', 0x4a4643);
  caja(5.87, 6.63, 8.42, 8.52, 8.22, 8.98, 'liso', BLANCO2);

  // ---------- REAR WINGS AROUND THE PATIO ----------
  const ZB = 22.4;
  caja(0, 3.6, 0, 2.8, 17.4, ZB, 'liso', BLANCO2);
  caja(3.6, 6.85, 0, 2.8, 20.25, ZB, 'liso', BLANCO2);
  techo(0.12, 3.48, 17.5, ZB - 0.12, 2.815, 'concreto', GRIS);
  techo(3.48, 6.73, 20.37, ZB - 0.12, 2.815, 'concreto', GRIS);
  caja(0, 6.85, 2.8, 3.0, ZB - 0.12, ZB, 'liso', BLANCO);
  caja(0, 0.12, 2.8, 3.0, 17.4, ZB - 0.12, 'liso', BLANCO);
  caja(6.73, 6.85, 2.8, 3.0, 20.25, ZB - 0.12, 'liso', BLANCO);
  caja(6.73, 6.85, 0, 2.5, 17.4, 20.25, 'liso', BLANCO2);
  caja(3.6, 6.73, 0, 0.05, 17.4, 20.25, 'concreto', GRIS);

  // rear windows
  ventana('fondo', 0.5, 1.7, 3.35, 4.6, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 2.1, 3.3, 3.35, 4.6, 17.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 6.2, 3.35, 4.6, 17.4, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 4.3, 6.3, 0.1, 2.2, 17.4, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 0.8, 2.4, 1.0, 2.1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.3, 5.9, 1.0, 2.1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 18.0, 19.6, 0.9, 2.1, 3.6, {vidrio: VID, marco: MARCO, nx: 2});
}
