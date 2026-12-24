export const medidas = { ancho: 6.4, fondo: 18.7, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xad6a4e, BLOQUE = 0xc27d5c, BRO = 0x99583f, MORT = 0xa89484;
  const CON = 0x8d877c, PUERTA = 0x51473f, PUERTA2 = 0x40372f, ZINC = 0x5d5a57, ZINC2 = 0x474543;
  const X1 = 6.3, ZF = -0.7, ZB = 18.6, H1 = 3.3, HT = 6.05;
  const yr = z => 6.17 + 0.038 * (z + 1);

  // ---------- main volumes ----------
  caja(0.05, X1, 0, H1, 0.25, ZB, 'ladrillo', BR);
  caja(0.05, X1, H1, 4.95, ZF, ZB, 'ladrillo', BR);
  caja(0.05, X1, 4.95, HT, ZF, ZB, 'ladrillo', BLOQUE);
  // sloping top of the walls, up to the roof sheets
  for (const x of [0.05, X1]) {
    cuad([x, HT, ZF], [x, HT, ZB], [x, yr(ZB), ZB], [x, yr(ZF), ZF], 'ladrillo', BLOQUE);
  }
  cuad([0.05, HT, ZF], [X1, HT, ZF], [X1, yr(ZF), ZF], [0.05, yr(ZF), ZF], 'ladrillo', BLOQUE);
  cuad([0.05, HT, ZB], [X1, HT, ZB], [X1, yr(ZB), ZB], [0.05, yr(ZB), ZB], 'ladrillo', BLOQUE);

  // ---------- cantilever edge ----------
  caja(0.03, X1 + 0.02, H1 - 0.08, H1 + 0.16, ZF - 0.03, 0.3, 'ladrillo', BRO);
  caja(0.1, X1 - 0.05, H1 - 0.13, H1 - 0.07, ZF + 0.03, 0.3, 'concreto', CON);

  // ---------- ground floor front ----------
  caja(0.05, 0.25, 0, H1 - 0.1, 0, 0.27, 'ladrillo', BR);
  caja(1.0, 1.95, 0, H1 - 0.1, 0, 0.27, 'ladrillo', BR);
  caja(5.35, 5.7, 0, H1 - 0.1, 0, 0.27, 'concreto', 0x85695a);
  caja(5.7, X1, 0, H1 - 0.1, 0.04, 0.27, 'concreto', CON);
  caja(0.05, 1.95, 0, 0.3, -0.03, 0.27, 'concreto', 0x87796c);

  // narrow left opening with glazed upper part and its open metal leaf
  caja(0.25, 1.0, 0.3, 1.15, 0.12, 0.27, 'metal', PUERTA2);
  ventana('frente', 0.27, 0.98, 1.15, 3.05, 0.25, {vidrio: 0x3b4444, marco: 0x4b4a48, nx: 2, ny: 3});
  caja(0.2, 0.26, 0.6, 3.05, -0.5, 0.05, 'metal', 0x66686a);

  // large two-leaf garage door
  const D0 = 1.95, D1 = 5.35, DH = 3.15;
  caja(D0, D1, 0, DH + 0.05, 0.14, 0.27, 'metal', PUERTA);
  const n = 28;
  for (let i = 0; i < n; i++) {
    const a = D0 + 0.08 + i * (D1 - D0 - 0.16) / n;
    pano('frente', a, a + 0.045, 0.08, DH - 0.06, 0.125, 'metal', PUERTA2);
  }
  const mid = (D0 + D1) / 2;
  for (const x of [D0, mid - 0.05, mid + 0.03, D1 - 0.07]) {
    caja(x, x + 0.07, 0, DH, 0.08, 0.16, 'metal', 0x5d5249);
  }
  for (const y of [0.03, 1.65, DH - 0.07]) {
    caja(D0, D1, y, y + 0.07, 0.085, 0.16, 'metal', 0x5d5249);
  }
  // wicket outline and lock
  caja(3.0, 3.05, 0.1, 1.65, 0.09, 0.16, 'metal', 0x5d5249);
  caja(mid - 0.14, mid - 0.06, 1.35, 1.52, 0.06, 0.16, 'metal', 0x8a8580);
  // chalky graffiti on the door
  const trazo = (x0, y0, x1, y1, g, z, c) =>
    cuad([x0, y0, z], [x1, y1, z], [x1 + g, y1 + g, z], [x0 + g, y0 + g, z], 'liso', c);
  trazo(2.75, 1.0, 2.85, 1.4, 0.05, 0.078, 0xa9a5a0);
  trazo(2.85, 1.4, 3.1, 1.3, 0.05, 0.078, 0xa9a5a0);
  trazo(3.1, 1.3, 3.05, 0.95, 0.05, 0.078, 0xa9a5a0);
  trazo(2.3, 0.7, 2.45, 1.05, 0.05, 0.078, 0xa9a5a0);
  // blue graffiti on the brick pier
  trazo(1.15, 1.1, 1.4, 1.45, 0.05, -0.012, 0x6f8396);
  trazo(1.4, 1.45, 1.55, 1.05, 0.05, -0.012, 0x6f8396);
  trazo(1.5, 1.1, 1.75, 1.4, 0.05, -0.012, 0x6f8396);

  // address plates
  caja(1.35, 1.72, 2.83, 3.03, -0.03, 0.02, 'liso', 0x2f3a38);
  pano('frente', 1.4, 1.67, 2.88, 2.98, -0.04, 'liso', 0xb9bdb4);
  caja(1.5, 1.8, 2.58, 2.72, -0.03, 0.02, 'liso', 0x6d9a93);
  // street name plate at the upper right corner
  caja(5.6, 6.15, 3.88, 4.18, ZF - 0.03, ZF + 0.02, 'liso', 0x5f9ba0);
  pano('frente', 5.66, 6.09, 4.05, 4.11, ZF - 0.04, 'liso', 0xd5dedb);
  pano('frente', 5.66, 5.98, 3.94, 3.99, ZF - 0.04, 'liso', 0xd5dedb);

  // ---------- upper front ----------
  ventana('frente', 1.35, 2.7, 4.93, 5.95, ZF, {vidrio: 0x46564c, marco: 0xb8b7aa, nx: 2, ny: 1, grosor: 0.06});
  caja(1.3, 2.75, 4.85, 4.93, ZF - 0.07, ZF + 0.02, 'concreto', 0x9d8069);
  // visible coarse block joints in the top courses
  for (let k = 0; k < 5; k++) {
    const y = 4.98 + k * 0.23;
    pano('frente', 2.8, X1 - 0.02, y, y + 0.018, ZF - 0.008, 'liso', MORT);
    pano('frente', 0.07, 1.27, y, y + 0.018, ZF - 0.008, 'liso', MORT);
    if (k < 4) for (let i = 0; i < 16; i++) {
      const x = 0.25 + i * 0.38 + (k % 2) * 0.19;
      if (x > X1 - 0.1 || (x > 1.22 && x < 2.8)) continue;
      pano('frente', x, x + 0.016, y + 0.018, y + 0.23, ZF - 0.008, 'liso', MORT);
    }
  }
  // darker weathered brick bands
  pano('frente', 0.05, X1, 4.2, 4.27, ZF - 0.007, 'ladrillo', BRO);
  pano('frente', 0.05, X1, 4.72, 4.79, ZF - 0.007, 'ladrillo', BRO);

  // ---------- right side: blank brick wall with mural ----------
  const P = X1 + 0.012, P2 = X1 + 0.024, P3 = X1 + 0.036;
  caja(X1 - 0.02, X1 + 0.03, 0, 0.55, 0.3, ZB, 'concreto', CON);
  pano('der', ZF, ZB, 4.92, 4.98, P, 'ladrillo', BRO);
  cuad([P, 0.6, 1.2], [P, 1.7, 9.8], [P, 4.4, 9.8], [P, 3.7, 1.2], 'liso', 0x8f9b94);
  const q = (z0, y0, z1, y1, g, c, p) =>
    cuad([p, y0, z0], [p, y1, z1], [p, y1 + g * 0.4, z1 + g], [p, y0 + g * 0.4, z0 + g], 'liso', c);
  for (let i = 0; i < 5; i++) {
    const z = 1.7 + i * 1.55, b = 1.5 + i * 0.2;
    cuad([P2, b, z], [P2, b + 0.1, z + 1.2], [P2, b + 1.75, z + 1.3], [P2, b + 1.6, z + 0.1], 'liso', 0xb2bbb5);
    q(z, b, z + 0.1, b + 1.6, 0.18, 0x2c3032, P3);
    q(z + 0.15, b + 1.45, z + 1.1, b + 1.55, 0.16, 0x2c3032, P3);
    q(z + 0.2, b + 0.75, z + 0.95, b + 0.9, 0.14, 0x2c3032, P3);
    if (i % 2 === 0) q(z + 0.15, b + 0.02, z + 1.05, b + 0.1, 0.16, 0x2c3032, P3);
    else q(z + 1.0, b + 0.1, z + 1.1, b + 1.5, 0.16, 0x2c3032, P3);
  }
  // pale tag high on the wall
  q(7.6, 4.9, 8.0, 5.6, 0.07, 0xd0b9b2, P2);
  q(8.0, 5.6, 8.3, 4.9, 0.07, 0xd0b9b2, P2);
  q(8.5, 5.0, 8.8, 5.6, 0.07, 0xd0b9b2, P2);
  q(8.8, 5.3, 9.3, 5.4, 0.07, 0xd0b9b2, P2);

  // ---------- left party wall ----------
  pano('izq', 0.3, ZB, 0, 0.5, 0.035, 'concreto', CON);
  pano('izq', ZF, ZB, H1 - 0.05, H1 + 0.13, 0.035, 'concreto', CON);

  // ---------- back (inferred) ----------
  ventana('fondo', 1.0, 2.3, 4.5, 5.6, ZB, {vidrio: 0x46524e, marco: 0x9a9a92, nx: 2, saliente: 0.05});
  ventana('fondo', 4.0, 5.3, 4.5, 5.6, ZB, {vidrio: 0x46524e, marco: 0x9a9a92, nx: 2, saliente: 0.05});
  pano('fondo', 0.05, X1, H1 - 0.05, H1 + 0.13, ZB + 0.012, 'concreto', CON);
  caja(2.7, 3.6, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', PUERTA);

  // ---------- corrugated metal roof, gently rising to the back ----------
  const R0 = -1.0, R1 = 18.7;
  inclinado(0, 6.4, yr(R0), R0, yr(R1), R1, 'metal', ZINC);
  for (let i = 0; i < 32; i++) {
    const x = 0.03 + i * 0.2;
    inclinado(x, x + 0.09, yr(R0) + 0.025, R0, yr(R1) + 0.025, R1, 'metal', i % 5 === 2 ? 0x75695f : ZINC2);
  }
  // sheet edges
  cuad([0, yr(R0) - 0.07, R0], [6.4, yr(R0) - 0.07, R0], [6.4, yr(R0) + 0.025, R0], [0, yr(R0) + 0.025, R0], 'metal', ZINC2);
  cuad([0, yr(R1) - 0.07, R1], [6.4, yr(R1) - 0.07, R1], [6.4, yr(R1) + 0.025, R1], [0, yr(R1) + 0.025, R1], 'metal', ZINC2);
  for (const x of [0, 6.4]) {
    cuad([x, yr(R0) - 0.07, R0], [x, yr(R1) - 0.07, R1], [x, yr(R1) + 0.025, R1], [x, yr(R0) + 0.025, R0], 'metal', ZINC2);
  }
  // soffit and timber ends under the front eave
  cuad([0, yr(R0) - 0.07, R0], [6.4, yr(R0) - 0.07, R0], [6.4, yr(ZF) - 0.07, ZF], [0, yr(ZF) - 0.07, ZF], 'liso', 0x3a332e);
  for (let i = 0; i < 6; i++) {
    const x = 0.3 + i * 1.13;
    caja(x, x + 0.08, 6.0, 6.12, R0 + 0.05, ZF + 0.05, 'liso', 0x54443a);
  }
  // overlap lines between sheets
  for (const z of [2.4, 5.8, 9.2, 12.6, 16.0]) {
    inclinado(0, 6.4, yr(z) + 0.035, z, yr(z + 0.1) + 0.035, z + 0.1, 'metal', 0x6d6964);
  }
  // rubble, bricks and plastic holding the sheets down
  const peso = (x, z, w, d, h, m, c) => caja(x, x + w, yr(z) - 0.03, yr(z) + h, z, z + d, m, c);
  peso(4.7, -0.5, 0.6, 0.45, 0.18, 'liso', 0xb9b8b4);
  peso(5.2, -0.3, 0.45, 0.5, 0.13, 'liso', 0xa3a3a1);
  peso(3.6, 0.1, 0.4, 0.2, 0.14, 'ladrillo', BLOQUE);
  peso(1.2, 1.5, 0.4, 0.2, 0.14, 'ladrillo', BLOQUE);
  peso(5.3, 4.6, 0.7, 0.9, 0.3, 'liso', 0x4d4a48);
  peso(4.8, 5.3, 0.8, 0.8, 0.4, 'liso', 0x5b5652);
  peso(5.4, 6.4, 0.6, 0.7, 0.25, 'concreto', 0x77716a);
  peso(2.2, 8.4, 0.4, 0.2, 0.14, 'ladrillo', BLOQUE);
  peso(4.4, 12.2, 0.4, 0.2, 0.14, 'ladrillo', BLOQUE);
}
