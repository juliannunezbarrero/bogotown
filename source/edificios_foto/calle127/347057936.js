export const medidas = { ancho: 13.1, fondo: 25.6, alto: 8.06 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.1, ZF = 24.5, ZV = 4;
  const GRIS = 0x6c6c72, GRIS2 = 0x77777c, NEGRO = 0x2b2c31, NEGRO2 = 0x1e1f23;
  const ACERO = 0xa9adb0, VIDRIO = 0x2c3634, BLANCO = 0xd9dcda;
  const gx0 = 0.8, gx1 = 12.2, gTop = 5.3, zG = 0.3;

  // ---------- Volumes ----------
  caja(0, W, 0, 6.2, zG, ZV, 'liso', GRIS);
  caja(0, W, 0, 4.8, ZV, ZF, 'concreto', GRIS2);

  // Front wall: piers, lintel and low sill around the recessed glazing
  caja(0, gx0, 0, 6.2, 0, zG, 'liso', GRIS);
  caja(gx1, W, 0, 6.2, 0, zG, 'liso', GRIS);
  caja(gx0, gx1, gTop, 6.2, 0, zG, 'liso', GRIS);
  caja(gx0, gx1, 0, 0.1, 0.05, zG, 'concreto', 0x55565a);

  // Fine panel joints on the lintel
  for (const x of [3.6, 6.55, 9.5]) {
    pano('frente', x - 0.008, x + 0.008, gTop + 0.05, 6.2, -0.006, 'liso', 0x5d5d63);
  }

  // ---------- Projecting black fascia with parapet ----------
  caja(0, W, 6.2, 7.6, -1, ZV, 'liso', NEGRO);
  caja(0, W, 7.6, 8.0, -1, -0.8, 'liso', NEGRO);
  caja(0, W, 7.6, 8.0, ZV - 0.2, ZV, 'liso', NEGRO);
  caja(0, 0.2, 7.6, 8.0, -0.8, ZV - 0.2, 'liso', NEGRO);
  caja(W - 0.2, W, 7.6, 8.0, -0.8, ZV - 0.2, 'liso', NEGRO);
  techo(0.2, W - 0.2, -0.8, ZV - 0.2, 7.61, 'concreto', 0x6a6a6a);
  // Metal coping
  caja(0, W, 8.0, 8.06, -1, -0.78, 'metal', NEGRO2);
  caja(0, W, 8.0, 8.06, ZV - 0.22, ZV, 'metal', NEGRO2);
  caja(0, 0.22, 8.0, 8.06, -0.78, ZV - 0.22, 'metal', NEGRO2);
  caja(W - 0.22, W, 8.0, 8.06, -0.78, ZV - 0.22, 'metal', NEGRO2);

  // Lettering
  aviso('frente', 2.3, 10.85, 6.78, 7.6, -1.015, 'ESCUDERIA·NAVARRO', {fondo: NEGRO, tinta: 0xe2e0da});

  // Soffit lights
  for (const x of [1.65, 4.95, 8.15, 11.45]) {
    caja(x - 0.17, x + 0.17, 6.13, 6.2, -0.72, -0.42, 'metal', 0xb9b9b4);
    caja(x - 0.12, x + 0.12, 6.11, 6.13, -0.67, -0.47, 'liso', 0xf4ecd0);
  }

  // ---------- Glazed showroom front: 8 bays ----------
  const n = 8, paso = (gx1 - gx0) / n, yJ = 2.9;
  const zv = zG - 0.02;
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * paso, b = a + paso;
    const puerta = i === 3 || i === 4;
    ventana('frente', a, b, yJ, gTop, zv, {vidrio: VIDRIO, marco: ACERO, grosor: 0.025, saliente: 0.03});
    if (puerta) {
      ventana('frente', a, b, 2.3, yJ, zv, {vidrio: VIDRIO, marco: ACERO, grosor: 0.025, saliente: 0.03});
      ventana('frente', a, b, 0.1, 2.3, zv, {vidrio: 0x222a2a, marco: 0x777b7e, grosor: 0.05, saliente: 0.05});
    } else {
      ventana('frente', a, b, 0.1, yJ, zv, {vidrio: VIDRIO, marco: ACERO, grosor: 0.025, saliente: 0.03});
    }
  }
  // Steel point fittings on the glass joints
  for (let i = 1; i < n; i++) {
    const x = gx0 + i * paso;
    for (const y of [1.5, yJ, 4.1]) {
      if (i === 4 && y === 1.5) continue;
      caja(x - 0.08, x + 0.08, y - 0.025, y + 0.025, 0.2, zG, 'metal', 0xc4c7c8);
    }
  }
  // White triangular panels in the upper corners
  const zt = 0.235;
  cuad([gx0, 3.7, zt], [gx0, gTop, zt], [gx0 + 1.9 * paso, gTop, zt], [gx0 + 0.95 * paso, 4.5, zt], 'liso', BLANCO);
  cuad([gx1, 3.7, zt], [gx1, gTop, zt], [gx1 - 1.9 * paso, gTop, zt], [gx1 - 0.95 * paso, 4.5, zt], 'liso', BLANCO);
  for (const i of [1, 7]) {
    const x = gx0 + i * paso;
    caja(x - 0.018, x + 0.018, 4.45, gTop, 0.21, zG, 'metal', ACERO);
  }

  // Entrance: door pulls and "open" sign
  const xc = gx0 + 4 * paso;
  caja(xc - 0.13, xc - 0.09, 0.8, 1.7, 0.17, zG, 'metal', 0xd0d2d2);
  caja(xc + 0.09, xc + 0.13, 0.8, 1.7, 0.17, zG, 'metal', 0xd0d2d2);
  aviso('frente', xc + 0.45, xc + 1.0, 1.45, 1.65, 0.215, 'ABIERTO', {fondo: 0x1b1d1f, tinta: 0xf2f2f2});

  // Glass canopy hung from steel rods over the entrance
  const c0 = xc - 1.65, c1 = xc + 1.65;
  caja(c0, c1, 2.93, 2.96, -0.95, zG, 'vidrio', 0x8b9a9a);
  caja(c0, c1, 2.9, 2.98, -1.0, -0.95, 'metal', 0xc9cccd);
  for (const x of [c0 + 0.05, xc - 0.55, xc + 0.55, c1 - 0.05]) {
    caja(x - 0.025, x + 0.025, 2.87, 2.93, -0.95, zG, 'metal', 0xb9bcbd);
    cuad([x - 0.02, 2.95, -0.92], [x + 0.02, 2.95, -0.92], [x + 0.02, 3.95, 0.28], [x - 0.02, 3.95, 0.28], 'metal', 0xe0e2e2);
    cuad([x, 2.93, -0.92], [x, 2.97, -0.92], [x, 3.97, 0.28], [x, 3.93, 0.28], 'metal', 0xe0e2e2);
    caja(x - 0.05, x + 0.05, 3.9, 4.0, 0.22, zG, 'metal', 0xc4c7c8);
  }

  // Intercom on the left pier, camera and rain chain on the right pier
  caja(0.28, 0.5, 1.4, 2.0, -0.05, 0, 'metal', 0x56575c);
  pano('frente', 0.32, 0.46, 1.72, 1.92, -0.056, 'liso', 0x24262a);
  caja(12.92, 13.02, 0, 6.2, -0.08, 0, 'metal', 0x2a2a2d);
  caja(12.62, 12.74, 4.55, 4.67, -0.2, 0, 'liso', 0xe4e4e2);

  // ---------- Vaulted roof of the showroom ----------
  const m = 12, y0 = 4.8, flecha = 2.5;
  const alt = x => {
    const t = (2 * x) / W - 1;
    return y0 + flecha * (1 - t * t);
  };
  for (let i = 0; i < m; i++) {
    const a = (W * i) / m, b = (W * (i + 1)) / m;
    const ya = alt(a), yb = alt(b);
    const claro = i === 3 || i === 8;
    cuad([a, ya, ZV], [b, yb, ZV], [b, yb, ZF], [a, ya, ZF], 'metal', i % 2 ? 0x8f9394 : 0x878b8d);
    if (claro) {
      // Translucent skylight strips
      for (let k = 0; k < 4; k++) {
        const z0 = 6 + k * 4.5;
        cuad([a + 0.1, alt(a) + (yb - ya) * 0.1 / (b - a) + 0.02, z0],
             [b - 0.1, yb - (yb - ya) * 0.1 / (b - a) + 0.02, z0],
             [b - 0.1, yb - (yb - ya) * 0.1 / (b - a) + 0.02, z0 + 2.4],
             [a + 0.1, ya + (yb - ya) * 0.1 / (b - a) + 0.02, z0 + 2.4], 'vidrio', 0xb4c0c2);
      }
    }
    // Rear gable
    cuad([a, y0 - 0.08, ZF + 0.005], [b, y0 - 0.08, ZF + 0.005], [b, yb, ZF + 0.005], [a, ya, ZF + 0.005], 'concreto', GRIS2);
  }

  // ---------- Party walls: blank, with shallow pilasters' joints ----------
  for (let z = 8; z < ZF - 1; z += 4) {
    pano('izq', z - 0.02, z + 0.02, 0, 4.8, 0, 'liso', 0x606066);
    pano('der', z - 0.02, z + 0.02, 0, 4.8, W, 'liso', 0x606066);
  }

  // ---------- Back ----------
  rejilla(0.8, 12.3, 2.9, 4.2, 5, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, ZF, {vidrio: 0x3a4648, marco: 0x4a4b50, nx: 3});
  }, {margenX: 0.3, margenY: 0.05});
  caja(5.2, 7.9, 0, 2.5, ZF, ZF + 0.05, 'metal', 0x4d4f54);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 5.2, 7.9, i * 0.31, i * 0.31 + 0.025, ZF + 0.056, 'metal', 0x3a3c40);
  }
}
