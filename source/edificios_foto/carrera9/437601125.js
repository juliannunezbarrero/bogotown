export const medidas = { ancho: 12.1, fondo: 24.5, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3dd, BLANCO2 = 0xd3d2cb, ZOCALO = 0x9c9a94;
  const TEJA = 0xa8624a, TEJA2 = 0xbb7759, TEJA3 = 0x8c4f3c;
  const OSCURO = 0x2a2623, VIDRIO = 0x2b343a, PORTON = 0xdedfdc, MADERA = 0x4a3427;
  const X1 = 12.04;   // right end of the main volume
  const ZF = 0.9;     // upper-floor facade plane
  const ZB = 11.2;    // back wall of the main volume

  // ---------- MASSING ----------
  caja(0, X1, 0, 6.1, ZF, ZB, 'liso', BLANCO);
  // projecting garage / entrance body on the ground floor
  caja(5.2, X1, 0, 2.7, 0, ZF, 'liso', BLANCO);
  caja(4.0, 4.22, 0, 2.7, 0, ZF, 'liso', BLANCO);
  caja(4.22, 5.2, 2.3, 2.7, 0, ZF, 'liso', BLANCO);
  // rear wing
  caja(8.35, 11.96, 0, 5.2, ZB, 24.4, 'liso', BLANCO2);

  // ---------- CLAY TILE ROOFS ----------
  // slope running along z, with raised rows of tiles
  function faldon(xa, xb, ya, za, yb, zb, paso) {
    inclinado(xa, xb, ya, za, yb, zb, 'liso', TEJA);
    const n = Math.round((xb - xa) / paso);
    const w = (xb - xa) / n;
    for (let i = 0; i < n; i++) {
      const a = xa + i * w + w * 0.2, b = xa + (i + 1) * w - w * 0.2, m = (a + b) / 2;
      const c = i % 5 === 2 ? TEJA3 : (i % 3 === 0 ? TEJA2 : TEJA);
      cuad([a, ya, za], [m, ya + 0.08, za], [m, yb + 0.08, zb], [a, yb, zb], 'liso', c);
      cuad([m, ya + 0.08, za], [b, ya, za], [b, yb, zb], [m, yb + 0.08, zb], 'liso', c);
    }
  }
  const ZR = 5.9, YR = 8.0;
  faldon(0, X1, 6.12, 0.3, YR, ZR, 0.25);
  faldon(0, X1, 6.12, ZB, YR, ZR, 0.25);
  caja(0, X1, YR - 0.08, YR + 0.14, ZR - 0.12, ZR + 0.12, 'liso', TEJA3);
  // front eave and fascia
  caja(0, X1, 6.0, 6.12, 0.3, ZF, 'liso', BLANCO2);
  caja(0, X1, 5.98, 6.13, 0.26, 0.32, 'liso', TEJA3);
  // side gables
  for (const x of [0.01, X1 - 0.01]) {
    cuad([x, YR, ZR], [x, 6.1, ZB], [x, 6.1, ZR], [x, 6.1, 0.3], 'liso', BLANCO);
  }

  // rear wing gable roof (ridge along z)
  const xa = 8.35, xb = 11.96, xm = (xa + xb) / 2, zw = 24.4;
  cuad([xa, 5.2, ZB], [xm, 6.0, ZB], [xm, 6.0, zw], [xa, 5.2, zw], 'liso', TEJA);
  cuad([xm, 6.0, ZB], [xb, 5.2, ZB], [xb, 5.2, zw], [xm, 6.0, zw], 'liso', TEJA);
  cuad([xm, 6.0, zw - 0.01], [xb, 5.2, zw - 0.01], [xm, 5.2, zw - 0.01], [xa, 5.2, zw - 0.01], 'liso', BLANCO2);
  caja(xm - 0.1, xm + 0.1, 5.92, 6.08, ZB, zw, 'liso', TEJA3);
  for (let i = 0; i < 44; i++) {
    const z = ZB + 0.1 + i * 0.3;
    const c = i % 3 === 0 ? TEJA2 : TEJA3;
    cuad([xa, 5.22, z], [xm, 6.02, z], [xm, 6.02, z + 0.1], [xa, 5.22, z + 0.1], 'liso', c);
    cuad([xm, 6.02, z], [xb, 5.22, z], [xb, 5.22, z + 0.1], [xm, 6.02, z + 0.1], 'liso', c);
  }

  // ---------- TILED CANOPY OVER GARAGE AND ENTRANCE ----------
  faldon(4.0, X1, 2.56, -0.5, 3.2, ZF, 0.25);
  caja(4.0, X1, 2.44, 2.56, -0.5, 0, 'liso', MADERA);
  for (const x of [4.01, X1 - 0.01]) {
    cuad([x, 2.56, -0.5], [x, 3.2, ZF], [x, 2.7, ZF], [x, 2.56, 0], 'liso', BLANCO);
  }
  for (let i = 0; i < 14; i++) {
    const x = 4.15 + i * 0.58;
    caja(x, x + 0.09, 2.34, 2.44, -0.42, 0, 'liso', MADERA);
  }

  // ---------- UPPER FLOOR, FRONT ----------
  ventana('frente', 3.95, 6.3, 4.1, 5.55, ZF, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.08, nx: 3, ny: 1});
  ventana('frente', 7.6, 11.75, 4.0, 5.6, ZF, {vidrio: VIDRIO, marco: OSCURO, grosor: 0.08, nx: 4, ny: 1});
  caja(3.85, 6.4, 3.98, 4.1, ZF - 0.14, ZF, 'liso', BLANCO2);
  caja(7.5, 11.85, 3.88, 4.0, ZF - 0.14, ZF, 'liso', BLANCO2);

  // ---------- GROUND FLOOR, FRONT ----------
  // recessed dark entrance door
  caja(4.24, 5.18, 0, 2.28, ZF - 0.08, ZF, 'liso', OSCURO);
  pano('frente', 4.34, 4.66, 0.2, 2.1, ZF - 0.09, 'liso', 0x3a332e);
  pano('frente', 4.76, 5.08, 0.2, 2.1, ZF - 0.09, 'liso', 0x3a332e);
  caja(4.68, 4.72, 0.95, 1.2, ZF - 0.13, ZF - 0.08, 'metal', 0xa8a49a);

  // white pier with plaque and meter box
  caja(5.55, 5.95, 1.45, 1.85, -0.04, 0, 'liso', 0xb9b3a4);
  caja(5.6, 5.9, 0.7, 1.1, -0.03, 0, 'metal', 0x8b8d8c);

  // wide white garage door
  const g0 = 6.55, g1 = 11.6, gh = 2.25;
  caja(g0 - 0.1, g0, 0, gh + 0.1, -0.07, 0, 'liso', BLANCO2);
  caja(g1, g1 + 0.1, 0, gh + 0.1, -0.07, 0, 'liso', BLANCO2);
  caja(g0, g1, gh, gh + 0.1, -0.07, 0, 'liso', BLANCO2);
  pano('frente', g0, g1, 0, gh, -0.015, 'metal', 0xa9aaa7);
  rejilla(g0, g1, 0.03, gh, 4, 9, (a0, a1, y0, y1) => {
    caja(a0 + 0.012, a1 - 0.012, y0 + 0.015, y1 - 0.015, -0.045, 0, 'liso', PORTON);
  }, {margenX: 0, margenY: 0});
  caja(9.0, 9.4, 1.4, 1.65, -0.065, -0.04, 'liso', 0x77736a);

  // left section, largely hidden by the tree
  ventana('frente', 1.2, 2.8, 1.0, 2.2, ZF, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1});
  for (let i = 0; i < 9; i++) {
    const x = 1.25 + i * 0.185;
    caja(x, x + 0.025, 0.95, 2.25, ZF - 0.12, ZF - 0.09, 'metal', OSCURO);
  }
  caja(1.15, 2.85, 0.92, 0.97, ZF - 0.13, ZF, 'metal', OSCURO);
  caja(1.15, 2.85, 2.23, 2.28, ZF - 0.13, ZF, 'metal', OSCURO);

  // base course
  caja(0, 4.0, 0, 0.3, ZF - 0.04, ZF, 'concreto', ZOCALO);
  caja(5.2, 6.45, 0, 0.3, -0.04, 0, 'concreto', ZOCALO);
  caja(11.7, X1, 0, 0.3, -0.04, 0, 'concreto', ZOCALO);

  // ---------- BACK (inferred) ----------
  ventana('fondo', 1.0, 3.2, 3.9, 5.3, ZB, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 4.8, 7.0, 3.9, 5.3, ZB, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 1.0, 3.6, 0.15, 2.3, ZB, {vidrio: VIDRIO, marco: OSCURO, nx: 3, ny: 1, saliente: 0.04});
  ventana('fondo', 4.8, 7.0, 1.0, 2.3, ZB, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 9.3, 11.0, 3.4, 4.6, zw, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 9.3, 11.0, 0.9, 2.2, zw, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, saliente: 0.04});

  // wing windows facing the rear patio
  for (let i = 0; i < 3; i++) {
    const z = 12.7 + i * 4;
    ventana('izq', z, z + 1.8, 3.4, 4.6, xa, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, saliente: 0.04});
    if (i === 1) {
      caja(xa - 0.04, xa, 0, 2.2, z + 0.4, z + 1.35, 'liso', MADERA);
    } else {
      ventana('izq', z, z + 1.8, 0.9, 2.2, xa, {vidrio: VIDRIO, marco: OSCURO, nx: 2, ny: 1, saliente: 0.04});
    }
  }
}
