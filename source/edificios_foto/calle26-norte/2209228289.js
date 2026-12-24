export const medidas = { ancho: 13.0, fondo: 14.5, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, ZOCALO = 0x8f8b85, TEJA = 0xb5523f, TEJA2 = 0x8f3d30;
  const GRIS = 0x55565a, CUB = 0x77736f, LAD = 0x96553f, VID = 0x2c3742, MARCO = 0xf0eee8, OSC = 0x3a3432;

  // Main two-storey volume, following the oblique left boundary
  const ZF = 3.2, ZB = 14.2, XR = 12.98, XC = 7.5, YC = 7.2;
  const xl = z => z >= 10.6 ? 2.75 : 4.4 - (z - 3.2) * (1.65 / 7.4);
  const yr = x => x < XC ? YC - 0.4 * (XC - x) : YC - 0.327 * (x - XC);
  caja(4.4, XR, 0, 5.2, ZF, ZB, 'liso', BLANCO);
  caja(2.75, 4.4, 0, 5.2, 10.6, ZB, 'liso', BLANCO);
  cuad([4.4, 0, ZF], [2.75, 0, 10.6], [2.75, yr(2.75), 10.6], [4.4, yr(4.4), ZF], 'liso', BLANCO);
  cuad([2.75, 5.2, 10.6], [2.75, 5.2, ZB], [2.75, yr(2.75), ZB], [2.75, yr(2.75), 10.6], 'liso', BLANCO);
  cuad([XR, 5.2, ZF], [XR, 5.2, ZB], [XR, yr(XR), ZB], [XR, yr(XR), ZF], 'liso', BLANCO);

  // Front and rear gables
  for (const [z, a] of [[ZF, 4.4], [ZB, 2.75]]) {
    cuad([a, 5.2, z], [XC, 5.2, z], [XC, YC, z], [a, yr(a), z], 'liso', BLANCO);
    cuad([XC, 5.2, z], [XR, 5.2, z], [XR, yr(XR), z], [XC, YC, z], 'liso', BLANCO);
  }

  // Upper pitched roof with dark fascias
  const R0 = 2.85, R1 = 14.27, d = 0.06, xa = 4.48;
  cuad([xa, yr(xa) + d, R0], [XC, YC + d, R0], [XC, YC + d, 10.6], [2.75, yr(2.75) + d, 10.6], 'liso', CUB);
  cuad([2.75, yr(2.75) + d, 10.6], [XC, YC + d, 10.6], [XC, YC + d, R1], [2.75, yr(2.75) + d, R1], 'liso', CUB);
  cuad([XC, YC + d, R0], [XR, yr(XR) + d, R0], [XR, yr(XR) + d, R1], [XC, YC + d, R1], 'liso', CUB);
  for (const [z, a] of [[R0, xa], [R1, 2.75]]) {
    cuad([a, yr(a) - 0.18, z], [XC, YC - 0.18, z], [XC, YC + d, z], [a, yr(a) + d, z], 'liso', GRIS);
    cuad([XC, YC - 0.18, z], [XR, yr(XR) - 0.18, z], [XR, yr(XR) + d, z], [XC, YC + d, z], 'liso', GRIS);
  }
  // Soffits close the front overhang
  cuad([xa, yr(xa) - 0.18, R0], [XC, YC - 0.18, R0], [XC, YC - 0.18, ZF], [4.4, yr(4.4) - 0.18, ZF], 'liso', BLANCO);
  cuad([XC, YC - 0.18, R0], [XR, yr(XR) - 0.18, R0], [XR, yr(XR) - 0.18, ZF], [XC, YC - 0.18, ZF], 'liso', BLANCO);
  caja(XC - 0.12, XC + 0.12, YC - 0.05, YC + 0.12, R0, R1, 'liso', GRIS);
  caja(10.2, 10.9, 5.9, 7.45, 9.5, 10.2, 'ladrillo', LAD);
  caja(10.1, 11.0, 7.45, 7.6, 9.4, 10.3, 'concreto', ZOCALO);

  // Single-storey front volume with red clay-tile roof
  const F = 0.9, FL = 4.9;
  const yt = z => 2.75 + (z - 0.5) * (1.15 / 2.7);
  caja(FL, XR, 0, 2.75, F, ZF, 'liso', BLANCO);
  pano('frente', FL, XR, 2.75, yt(F), F, 'liso', BLANCO);
  for (const x of [FL, XR]) {
    cuad([x, 2.75, F], [x, 2.75, ZF], [x, yt(ZF), ZF], [x, yt(F), F], 'liso', BLANCO);
  }
  inclinado(FL, XR, yt(0.5) + 0.05, 0.5, yt(ZF) + 0.05, ZF, 'liso', TEJA);
  cuad([FL, 2.68, 0.5], [XR, 2.68, 0.5], [XR, 2.68, F], [FL, 2.68, F], 'liso', OSC);
  caja(FL, XR, 2.66, 2.8, 0.48, 0.58, 'liso', TEJA2);
  for (let i = 0; i < 27; i++) {
    const x = FL + 0.08 + i * 0.3;
    inclinado(x, x + 0.09, yt(0.5) + 0.09, 0.5, yt(ZF) + 0.09, ZF, 'liso', TEJA2);
  }
  caja(FL, XR, 3.86, 4.0, ZF - 0.08, ZF, 'liso', TEJA2);

  // Ground-floor openings
  pano('frente', FL, XR, 0, 0.4, F - 0.02, 'ladrillo', LAD);
  ventana('frente', 5.3, 7.5, 0.85, 2.4, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  caja(5.2, 7.6, 0.74, 0.85, F - 0.12, F, 'concreto', ZOCALO);
  caja(8.0, 9.05, 0.08, 2.4, F - 0.06, F, 'liso', MARCO);
  pano('frente', 8.08, 8.97, 0.1, 2.32, F - 0.07, 'liso', 0x4b3026);
  ventana('frente', 8.3, 8.75, 1.45, 2.15, F - 0.07, {vidrio: VID, marco: 0x4b3026, grosor: 0.05, saliente: 0.03});
  caja(7.9, 9.15, 0, 0.12, 0.5, F, 'concreto', ZOCALO);
  ventana('frente', 9.6, 12.6, 0.85, 2.4, F, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  caja(9.5, 12.7, 0.74, 0.85, F - 0.12, F, 'concreto', ZOCALO);

  // Upper front windows
  for (const [a, b, n] of [[5.2, 7.0, 2], [8.0, 9.8, 2], [10.7, 12.4, 2]]) {
    ventana('frente', a, b, 4.12, 5.12, ZF, {vidrio: VID, marco: MARCO, nx: n});
    caja(a - 0.08, b + 0.08, 4.03, 4.12, ZF - 0.1, ZF, 'concreto', ZOCALO);
  }

  // Low brick garden wall and railing
  caja(5.05, XR, 0, 0.08, 0.05, F, 'concreto', 0x9b9790);
  for (const [a, b] of [[5.08, 7.9], [9.15, XR]]) {
    caja(a, b, 0, 0.9, 0.06, 0.24, 'ladrillo', LAD);
    caja(a, b, 0.9, 0.97, 0.04, 0.26, 'concreto', ZOCALO);
    baranda('frente', a + 0.05, b - 0.05, 0.97, 0.15, {alto: 0.6, color: 0x2e2e30, cada: 0.2});
  }
  baranda('frente', 7.9, 9.15, 0.08, 0.15, {alto: 1.45, color: 0x2e2e30, cada: 0.16});

  // Oblique left facade windows
  const oblicua = (z0, z1, y0, y1) => {
    const q = (a, b, c, e, o, m, col) => cuad([xl(a) - o, c, a], [xl(b) - o, c, b], [xl(b) - o, e, b], [xl(a) - o, e, a], m, col);
    q(z0 - 0.08, z1 + 0.08, y0 - 0.08, y1 + 0.08, 0.02, 'liso', MARCO);
    q(z0, z1, y0, y1, 0.04, 'vidrio', VID);
    const m = (z0 + z1) / 2;
    q(m - 0.03, m + 0.03, y0, y1, 0.055, 'liso', MARCO);
  };
  oblicua(4.5, 5.9, 3.7, 4.9);
  oblicua(7.7, 9.1, 3.7, 4.9);
  oblicua(4.5, 5.9, 1.0, 2.3);
  oblicua(7.7, 9.1, 1.0, 2.3);

  // Rear-left single-storey annex
  caja(1.0, 2.75, 0, 2.8, 10.75, ZB, 'liso', BLANCO);
  caja(0.98, 2.75, 2.8, 2.95, 10.75, ZB, 'concreto', ZOCALO);
  ventana('izq', 11.8, 13.0, 1.1, 2.2, 1.0, {vidrio: VID, marco: MARCO, nx: 2});

  // Rear facade
  for (const [a, b] of [[3.6, 5.2], [6.7, 8.3], [10.0, 11.6]]) {
    ventana('fondo', a, b, 3.7, 4.9, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 3.6, 5.2, 1.0, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.6, 8.6, 0.1, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 10.0, 11.6, 1.0, 2.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
}
