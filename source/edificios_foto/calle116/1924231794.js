export const medidas = { ancho: 6.8, fondo: 15.0, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdddc, GRIS = 0xb4b8b9, NEGRO = 0x1d1f22, AZUL = 0x1f55b0;
  const VID = 0x59686c, VOSC = 0x2a3236, ROJO = 0xc8202c, MET = 0x9ba0a3;
  const XI = 3.1, XD = 6.76, ZF = 3.6, ZB = 14.8, PISO = 2.2, TE = 5.7;

  // ---- Raised main volume ----
  caja(XI, XD, 0, PISO, ZF, ZB, 'concreto', 0x8f9190);
  caja(XI, XD, PISO, TE, ZF, ZB, 'liso', BLANCO);
  // floor-level band on the exposed left side
  caja(XI - 0.05, XI, PISO - 0.18, PISO, ZF, 12.2, 'metal', NEGRO);

  // ---- Black front staircase with landing ----
  const n = 11, z0 = 0.35, zl = 2.7, paso = (zl - z0) / n;
  for (let i = 0; i < n; i++) {
    const h = PISO * (i + 1) / n, z = z0 + i * paso;
    caja(3.3, 6.6, 0, h, z, z + paso, 'liso', 0x25272a);
    caja(3.3, 6.6, h - 0.035, h + 0.005, z - 0.03, z + 0.03, 'metal', 0x777b7d);
  }
  caja(3.3, 6.6, 0, PISO, zl, ZF, 'liso', 0x25272a);

  // stair handrails
  for (const x of [3.36, 6.54]) {
    for (let i = 0; i < n; i += 2) {
      const h = PISO * (i + 1) / n, z = z0 + (i + 0.5) * paso;
      caja(x - 0.02, x + 0.02, h, h + 0.97, z - 0.02, z + 0.02, 'metal', MET);
    }
    const za = z0 + paso * 0.5, zb = zl - paso * 0.5;
    const ya = PISO / n, yb = PISO;
    for (const d of [0.35, 0.65, 0.95]) {
      cuad([x, ya + d - 0.03, za], [x, yb + d - 0.03, zb], [x, yb + d + 0.03, zb], [x, ya + d + 0.03, za], 'metal', MET);
      cuad([x - 0.03, ya + d, za], [x - 0.03, yb + d, zb], [x + 0.03, yb + d, zb], [x + 0.03, ya + d, za], 'metal', MET);
    }
  }
  baranda('izq', zl, ZF, PISO, 3.36, {alto: 0.98, color: MET, cada: 0.2});
  baranda('der', zl, ZF, PISO, 6.54, {alto: 0.98, color: MET, cada: 0.2});

  // ---- Recessed glazed facade under the canopy ----
  ventana('frente', 3.25, 4.75, PISO + 0.05, 5.05, ZF, {vidrio: VID, marco: GRIS, nx: 2, ny: 1});
  // dark entrance portal
  caja(4.83, 5.98, PISO, 4.95, ZF - 0.1, ZF, 'metal', NEGRO);
  ventana('frente', 4.92, 5.89, PISO + 0.03, 4.4, ZF - 0.1, {vidrio: VOSC, marco: 0x34383b, nx: 2, saliente: 0.04});
  ventana('frente', 4.92, 5.89, 4.45, 4.88, ZF - 0.1, {vidrio: VOSC, marco: 0x34383b, saliente: 0.04});
  caja(5.33, 5.36, 3.05, 3.65, ZF - 0.19, ZF - 0.1, 'metal', 0xc5c9ca);
  caja(5.45, 5.48, 3.05, 3.65, ZF - 0.19, ZF - 0.1, 'metal', 0xc5c9ca);
  ventana('frente', 6.05, 6.66, PISO + 0.05, 5.05, ZF, {vidrio: VID, marco: GRIS});
  caja(XI, XD, 5.12, TE, ZF - 0.08, ZF, 'liso', 0xeeeeec);

  // ---- Canopy: black frame, white soffit, blue edge ----
  const zc = 1.25;
  caja(3.05, 6.78, 5.6, 5.72, zc, ZF, 'liso', 0xe6e7e6);
  caja(3.05, 6.78, 5.72, 5.95, zc, ZB, 'liso', 0x8d9192);
  caja(3.03, 6.79, 5.5, 5.74, zc - 0.07, zc, 'metal', NEGRO);
  caja(3.03, 6.79, 5.74, 5.99, zc - 0.07, zc, 'liso', AZUL);
  caja(3.0, 3.05, 5.74, 5.99, zc - 0.07, ZB, 'liso', AZUL);
  caja(3.0, 3.05, 5.5, 5.74, zc - 0.07, ZF, 'metal', NEGRO);
  // supporting posts and side frame
  caja(3.08, 3.2, 0, 5.6, zc, zc + 0.12, 'metal', NEGRO);
  caja(6.64, 6.76, 0, 5.6, zc, zc + 0.12, 'metal', NEGRO);
  caja(3.08, 3.2, PISO, 5.6, ZF - 0.12, ZF, 'metal', NEGRO);
  caja(3.1, 3.16, 4.55, 4.63, zc + 0.12, ZF - 0.12, 'metal', NEGRO);
  // soffit lights
  for (const x of [4.0, 5.0, 6.0]) caja(x - 0.1, x + 0.1, 5.57, 5.6, 2.3, 2.5, 'liso', 0xffffff);

  // small red hanging sign, right side
  caja(5.98, 6.62, 4.96, 5.42, zc + 0.02, zc + 0.08, 'liso', ROJO);
  caja(6.1, 6.5, 5.42, 5.5, zc + 0.02, zc + 0.08, 'liso', ROJO);
  caja(6.27, 6.33, 5.5, 5.6, zc + 0.03, zc + 0.07, 'metal', NEGRO);
  caja(6.2, 6.4, 5.09, 5.29, zc, zc + 0.02, 'liso', 0xf4f4f4);

  // ---- Left side of the raised volume ----
  for (let i = 0; i < 4; i++) {
    const a = 4.0 + i * 2.0;
    ventana('izq', a, a + 1.55, 3.15, 4.95, XI, {vidrio: VID, marco: NEGRO, nx: 2});
  }
  for (let i = 0; i <= 4; i++) {
    const z = 3.72 + i * 2.0;
    pano('izq', z, z + 0.04, PISO, 5.6, XI - 0.012, 'liso', 0xa9adad);
  }
  // service door below
  caja(XI - 0.04, XI, 0, 2.0, 9.4, 10.4, 'metal', 0x4b5053);

  // ---- Low rear-left volume: black tyre-shop front ----
  const ZL = 12.3, HL = 3.8;
  caja(0.02, XI, 0, HL, ZL, ZB, 'liso', BLANCO);
  caja(0.02, 3.05, 2.75, HL + 0.1, 12.06, ZL, 'liso', NEGRO);
  aviso('frente', 0.15, 2.95, 3.05, 3.65, 12.04, 'MONTALLANTAS', {fondo: 0x151618, tinta: 0xf2f2f2});
  caja(0.05, 3.0, 2.78, 2.86, 12.03, 12.06, 'liso', ROJO);
  caja(0.02, 0.22, 0, 2.75, 12.1, ZL, 'liso', NEGRO);
  caja(2.85, 3.05, 0, 2.75, 12.1, ZL, 'liso', NEGRO);
  ventana('frente', 0.25, 1.5, 0.05, 2.7, ZL, {vidrio: VOSC, marco: NEGRO, nx: 2});
  ventana('frente', 1.56, 2.82, 0.05, 2.7, ZL, {vidrio: VOSC, marco: NEGRO, nx: 2});
  caja(0.25, 2.82, 0, 0.3, 12.2, ZL, 'liso', ROJO);
  // its roof and parapet
  techo(0.1, 3.0, 12.4, 14.7, HL + 0.01, 'concreto', 0x85888a);
  caja(0.02, 0.14, HL, HL + 0.1, ZL, ZB, 'liso', BLANCO);
  caja(0.02, XI, HL, HL + 0.1, ZB - 0.12, ZB, 'liso', BLANCO);

  // ---- Back facade ----
  ventana('fondo', 3.6, 4.8, 3.4, 4.7, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 5.2, 6.4, 3.4, 4.7, ZB, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('fondo', 0.7, 2.2, 2.2, 3.0, ZB, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(4.5, 5.4, 0, 2.05, ZB, ZB + 0.04, 'metal', 0x4b5053);

  // ---- Right party wall: panel joints ----
  for (let i = 1; i < 6; i++) {
    const z = ZF + i * 1.87;
    pano('der', z, z + 0.04, 0, TE, XD + 0.012, 'liso', 0xb9bcbc);
  }

  // ---- Main roof ----
  techo(3.1, 6.74, 1.3, 14.75, 5.96, 'metal', 0x9a9fa1);
  for (let i = 0; i < 9; i++) {
    const z = 2.0 + i * 1.5;
    caja(3.1, 6.74, 5.95, 5.99, z, z + 0.05, 'metal', 0x858a8c);
  }
  caja(4.4, 5.5, 5.95, 6.5, 10.6, 11.4, 'metal', 0xc3c6c6);
  pano('frente', 4.55, 5.35, 6.05, 6.42, 10.59, 'metal', 0x54595b);
}
