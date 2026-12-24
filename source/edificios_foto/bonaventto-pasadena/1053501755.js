export const medidas = { ancho: 8.8, fondo: 24.4, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, ZF = 0.1, ZG = 0.9, ZB = 14.5, ZW = 24.3;
  const BLANCO = 0xeeece8, BLANCO2 = 0xe2dfda, MARCO = 0xf6f4f0, ROJO = 0x7c3432;
  const VID = 0xaab4b8, VOSC = 0x59646a, TEJA = 0xa39d95, OSC = 0x3b3d3f, PISO = 0x8a4d40;
  const EAVE = 5.45, APEX = 6.75, XM = 4.4, ZA = -0.45, FH = 0.45;

  // ---------- Massing ----------
  // ground floor, set back under the upper storey, with entrance recess
  caja(0, 3.5, 0, 2.55, ZG, ZB, 'liso', BLANCO);
  caja(3.5, 4.7, 0, 2.55, 1.9, ZB, 'liso', BLANCO);
  caja(4.7, W, 0, 2.55, ZG, ZB, 'liso', BLANCO);
  // end walls carrying the overhang
  caja(0, 0.18, 0, 2.55, ZF, ZG, 'liso', BLANCO);
  caja(W - 0.18, W, 0, 2.55, ZF, ZG, 'liso', BLANCO);
  // upper storey
  caja(0, W, 2.55, 5.4, ZF, ZB, 'liso', BLANCO);
  // gable walls, front and back
  for (const z of [ZF, ZB]) {
    cuad([0, 5.38, z], [XM, 5.38, z], [XM, APEX - 0.02, z], [0, EAVE - 0.02, z], 'liso', BLANCO);
    cuad([XM, 5.38, z], [W, 5.38, z], [W, EAVE - 0.02, z], [XM, APEX - 0.02, z], 'liso', BLANCO);
  }
  // rear wing
  caja(0, 4.0, 0, 4.9, ZB, ZW, 'liso', BLANCO2);
  caja(0, 4.0, 4.9, 5.05, ZB, ZW, 'concreto', 0xc9c5be);
  techo(0.12, 3.88, ZB + 0.05, ZW - 0.12, 5.06, 'concreto', TEJA);

  // ---------- Gabled roof with deep white fascia ----------
  const lado = (xe) => {
    cuad([xe, EAVE, ZA], [XM, APEX, ZA], [XM, APEX, ZB], [xe, EAVE, ZB], 'concreto', TEJA);
    // fascia
    cuad([xe, EAVE - FH, ZA], [XM, APEX - FH, ZA], [XM, APEX, ZA], [xe, EAVE, ZA], 'liso', BLANCO2);
    // soffit
    cuad([xe, EAVE - FH, ZA], [XM, APEX - FH, ZA], [XM, APEX - FH, ZF], [xe, EAVE - FH, ZF], 'liso', 0xd6d3ce);
    // red line on the fascia
    const r = 0.21;
    cuad([xe, EAVE - r - 0.04, ZA - 0.012], [XM, APEX - r - 0.04, ZA - 0.012],
         [XM, APEX - r, ZA - 0.012], [xe, EAVE - r, ZA - 0.012], 'liso', ROJO);
    // upper weathered lip
    cuad([xe, EAVE - 0.07, ZA - 0.015], [XM, APEX - 0.07, ZA - 0.015],
         [XM, APEX, ZA - 0.015], [xe, EAVE, ZA - 0.015], 'liso', 0xc4c1bb);
    // closed end
    cuad([xe, EAVE - FH, ZA], [xe, EAVE - FH, ZF], [xe, EAVE, ZF], [xe, EAVE, ZA], 'liso', BLANCO2);
  };
  lado(0);
  lado(W);
  caja(XM - 0.12, XM + 0.12, APEX - 0.08, 6.8, ZA, ZB, 'concreto', 0x8f8981);

  // ---------- Upper windows: narrow / wide / narrow / wide / narrow ----------
  const ventanal = (a0, a1, y0, y1, p) => {
    const f = [0, 0.13, 0.42, 0.57, 0.87, 1], w = a1 - a0, yt = y0 + (y1 - y0) * 0.7;
    for (let i = 0; i < 5; i++) {
      const u = a0 + w * f[i], v = a0 + w * f[i + 1];
      if (i % 2 === 0) {
        ventana('frente', u, v, y0, yt, p, {vidrio: VID, marco: MARCO, grosor: 0.05});
        ventana('frente', u, v, yt, y1, p, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
      } else {
        ventana('frente', u, v, y0, y1, p, {vidrio: 0xbac2c4, marco: MARCO, grosor: 0.055});
      }
    }
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.08, y0, p - 0.12, p + 0.02, 'liso', MARCO);
  };
  // left window on a shallow bay with projecting base
  caja(0.4, 3.9, 3.1, 4.95, -0.15, ZF, 'liso', BLANCO);
  caja(0.32, 3.98, 2.95, 3.14, -0.4, ZF, 'liso', BLANCO2);
  ventanal(0.55, 3.75, 3.48, 4.82, -0.15);
  // right window, flush with the wall
  ventanal(5.1, 8.25, 3.45, 4.8, ZF);

  // red line and lower lip of the upper storey
  caja(0, 8.3, 2.76, 2.81, ZF - 0.03, ZF, 'liso', ROJO);
  caja(0, W, 2.5, 2.6, ZF - 0.02, ZF + 0.14, 'liso', BLANCO2);
  // cable drop and junction box at the right end
  caja(8.62, 8.65, 2.8, 5.0, ZF - 0.03, ZF, 'liso', OSC);
  caja(8.54, 8.7, 2.7, 2.82, ZF - 0.06, ZF, 'liso', 0x77756f);

  // ---------- Garage door: white panel below, bars above ----------
  const g0 = 0.35, g1 = 3.25;
  pano('frente', g0, g1, 0.05, 2.35, ZG - 0.01, 'vidrio', OSC);
  caja(g0, g1, 0.05, 0.92, ZG - 0.07, ZG, 'metal', MARCO);
  caja(g0, g1, 2.2, 2.38, ZG - 0.08, ZG, 'metal', MARCO);
  caja(g0, g1, 1.5, 1.55, ZG - 0.06, ZG, 'metal', MARCO);
  for (let i = 0; i <= 3; i++) {
    const x = g0 + (g1 - g0 - 0.09) * i / 3;
    caja(x, x + 0.09, 0.05, 2.38, ZG - 0.09, ZG, 'metal', MARCO);
  }
  for (let i = 1; i < 21; i++) {
    if (i % 7 === 0) continue;
    const x = g0 + (g1 - g0) * i / 21;
    caja(x - 0.033, x + 0.033, 0.92, 2.2, ZG - 0.055, ZG, 'metal', MARCO);
  }
  for (let i = 1; i < 5; i++) {
    const y = 0.05 + 0.87 * i / 5;
    pano('frente', g0 + 0.09, g1 - 0.09, y, y + 0.015, ZG - 0.075, 'liso', 0xbdbbb6);
  }

  // ---------- Recessed entrance ----------
  caja(3.5, 4.7, 0, 0.16, ZG + 0.3, 1.9, 'liso', PISO);
  caja(3.5, 4.7, 0, 0.08, ZG, ZG + 0.3, 'liso', PISO);
  caja(3.58, 4.42, 0.16, 2.25, 1.84, 1.9, 'liso', MARCO);
  pano('frente', 3.66, 4.34, 0.22, 2.18, 1.83, 'liso', 0xd9d6d0);
  ventana('frente', 3.76, 4.24, 1.1, 2.05, 1.83, {vidrio: VOSC, marco: MARCO, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3});
  caja(4.27, 4.31, 1.0, 1.14, 1.79, 1.83, 'metal', 0x8b8778);
  // wall lantern
  caja(4.85, 4.97, 1.85, 2.1, ZG - 0.12, ZG, 'metal', 0x25272a);

  // ---------- Ground-floor window with white staggered grille ----------
  const w0 = 5.2, w1 = 8.3, wy0 = 0.85, wy1 = 2.35;
  ventana('frente', w0, w1, wy0, wy1, ZG, {vidrio: 0x87949a, marco: MARCO, grosor: 0.08, nx: 4, ny: 1});
  caja(w0 - 0.08, w1 + 0.08, wy0 - 0.09, wy0, ZG - 0.18, ZG, 'liso', MARCO);
  const filas = 7, cols = 10, dy = (wy1 - wy0) / filas, dx = (w1 - w0) / cols;
  for (let j = 0; j <= filas; j++) {
    const y = Math.min(wy0 + j * dy, wy1 - 0.025);
    caja(w0, w1, y, y + 0.025, ZG - 0.12, ZG - 0.09, 'metal', MARCO);
  }
  for (let j = 0; j < filas; j++) {
    for (let i = 0; i <= cols; i++) {
      const x = w0 + (i + (j % 2 ? 0.5 : 0)) * dx;
      if (x > w1 + 0.001) continue;
      const xa = Math.min(x, w1 - 0.025);
      pano('frente', xa, xa + 0.025, wy0 + j * dy, wy0 + (j + 1) * dy, ZG - 0.121, 'metal', MARCO);
    }
  }
  for (const x of [w0, w1 - 0.04]) caja(x, x + 0.04, wy0, wy1, ZG - 0.12, ZG, 'metal', MARCO);

  // dark plinth along the ground floor
  caja(3.27, 3.5, 0, 0.18, ZG - 0.02, ZG, 'liso', OSC);
  caja(4.7, W - 0.18, 0, 0.18, ZG - 0.02, ZG, 'liso', OSC);

  // ---------- Rear (inferred) ----------
  const op = {vidrio: VOSC, marco: MARCO, nx: 3};
  ventana('fondo', 5.0, 8.0, 3.45, 4.75, ZB, op);
  ventana('fondo', 5.0, 8.0, 0.1, 2.25, ZB, {vidrio: VOSC, marco: MARCO, nx: 4});
  ventana('fondo', 0.8, 3.2, 3.4, 4.6, ZW, op);
  ventana('fondo', 0.6, 2.0, 0.95, 2.2, ZW, {vidrio: VOSC, marco: MARCO, nx: 2});
  caja(2.5, 3.4, 0, 2.15, ZW, ZW + 0.05, 'metal', 0xd4d0c8);
  // patio side of the rear wing
  for (let k = 0; k < 3; k++) {
    const z = 15.5 + k * 2.9;
    ventana('der', z, z + 1.7, 3.4, 4.6, 4.0, {vidrio: VOSC, marco: MARCO, nx: 2});
    ventana('der', z, z + 1.7, 0.95, 2.2, 4.0, {vidrio: VOSC, marco: MARCO, nx: 2});
  }
}
