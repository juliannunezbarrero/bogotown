export const medidas = { ancho: 10.2, fondo: 29.6, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, ZB = 29.5, YR = 7.0, YP = 7.88;
  const blanco = 0xe9ebee, blanco2 = 0xdcdfe3, zocalo = 0x596069, junta = 0xbfc4ca;
  const lateral = 0xd9d9d5, oscuro = 0x25282c, metal = 0xaeb4b9;
  const A0 = 5.5, A1 = 9.9, AH = 3.75, ZR = 4.5;

  // Main volumes, with the vehicle entrance left as a real recess
  caja(0, A0, 0, YR, 0, ZR, 'liso', blanco);
  caja(A1, W, 0, YR, 0, ZR, 'liso', blanco);
  caja(A0, A1, AH, YR, 0, ZR, 'liso', blanco);
  caja(0, W, 0, YR, ZR, ZB, 'liso', lateral);

  // Parapets
  caja(0, W, YR, YP, 0, 0.25, 'liso', blanco);
  caja(0, W, YR, YP, ZB - 0.25, ZB, 'liso', lateral);
  caja(0, 0.22, YR, YP, 0.25, ZB - 0.25, 'liso', lateral);
  caja(W - 0.22, W, YR, YP, 0.25, ZB - 0.25, 'liso', lateral);
  // Thin metal copings
  caja(0, W, YP, 7.95, -0.04, 0.29, 'metal', 0x9fa5aa);
  caja(0, W, YP, 7.95, ZB - 0.29, ZB, 'metal', 0x9fa5aa);
  caja(0, 0.26, YP, 7.95, 0.29, ZB - 0.29, 'metal', 0x9fa5aa);
  caja(W - 0.26, W, YP, 7.95, 0.29, ZB - 0.29, 'metal', 0x9fa5aa);

  // Low-pitched metal roof behind the parapet
  const zf = 0.25, zm = 14.75, zt = ZB - 0.25, yb = 7.03, yc = 7.62;
  inclinado(0.22, W - 0.22, yb, zf, yc, zm, 'metal', 0xa3a9ab);
  inclinado(0.22, W - 0.22, yc, zm, yb, zt, 'metal', 0xa3a9ab);
  caja(0.22, W - 0.22, yc - 0.06, yc + 0.05, zm - 0.2, zm + 0.2, 'metal', 0x8d9497);
  const yRoof = z => z < zm ? yb + (yc - yb) * (z - zf) / (zm - zf) : yc - (yc - yb) * (z - zm) / (zt - zm);
  // Sheet ribs
  for (let i = 1; i < 14; i++) {
    const x = 0.22 + i * (W - 0.44) / 14;
    inclinado(x - 0.025, x + 0.025, yb + 0.025, zf, yc + 0.025, zm, 'metal', 0x858c90);
    inclinado(x - 0.025, x + 0.025, yc + 0.025, zm, yb + 0.025, zt, 'metal', 0x858c90);
  }
  // Translucent roof strips
  for (const x of [2.3, 6.5]) {
    for (const z of [3.5, 9, 17, 22.5]) {
      inclinado(x, x + 1.1, yRoof(z) + 0.04, z, yRoof(z + 3.2) + 0.04, z + 3.2, 'liso', 0xd5dfdf);
    }
  }

  // Facade joints
  pano('frente', A0 - 0.05, W, 6.68, 6.71, -0.012, 'liso', junta);
  pano('frente', 0, W, 7.68, 7.71, -0.012, 'liso', junta);

  // Dark grey base
  caja(0, A0, 0, 0.3, -0.04, 0, 'liso', zocalo);
  caja(A1, W, 0, 0.3, -0.04, 0, 'liso', zocalo);

  // Empty sign frame with its irregular panel pattern
  const s0 = 1.38, s1 = 4.48, sy0 = 3.0, sy1 = 6.02;
  const c1 = 2.45, c2 = 3.45;
  caja(s0, s1, sy0, sy1, -0.05, 0, 'liso', 0xe4e6e9);
  const g = 0.028, barra = 0xc3c7cb;
  const vert = x => caja(x - g, x + g, sy0, sy1, -0.1, -0.05, 'metal', barra);
  const hor = (a, b, y) => caja(a, b, y - g, y + g, -0.095, -0.05, 'metal', barra);
  vert(s0 + g); vert(c1); vert(c2); vert(s1 - g);
  hor(s0, s1, sy0 + g);
  hor(s0, s1, sy1 - g);
  hor(s0, c1, 4.02);
  hor(s0, c1, 4.92);
  hor(c1, c2, 4.5);
  hor(c2, s1, 4.02);
  hor(c2, s1, 5.02);

  // Long ventilation louver above the entrance
  const l0 = 5.6, l1 = 10.02, ly0 = 4.6, ly1 = 5.18;
  pano('frente', l0, l1, ly0, ly1, -0.012, 'metal', 0x7f868c);
  for (let i = 0; i < 7; i++) {
    const y = ly0 + 0.035 + i * 0.077;
    caja(l0, l1, y, y + 0.042, -0.07, 0, 'metal', 0xd0d4d8);
  }
  caja(l0 - 0.04, l0 + 0.02, ly0 - 0.04, ly1 + 0.04, -0.08, 0, 'metal', blanco2);
  caja(l1 - 0.02, l1 + 0.04, ly0 - 0.04, ly1 + 0.04, -0.08, 0, 'metal', blanco2);
  caja((l0 + l1) / 2 - 0.02, (l0 + l1) / 2 + 0.02, ly0, ly1, -0.08, 0, 'metal', blanco2);

  // Vehicle entrance: floor, ceiling, frame
  caja(A0, A1, 0, 0.04, 0, ZR, 'concreto', 0x77756f);
  cuad([A0, AH - 0.01, 0], [A1, AH - 0.01, 0], [A1, AH - 0.01, ZR], [A0, AH - 0.01, ZR], 'liso', 0x73777a);
  caja(A0, A0 + 0.07, 0, AH, -0.02, 0.18, 'metal', 0x656b70);
  caja(A1 - 0.07, A1, 0, AH, -0.02, 0.18, 'metal', 0x656b70);
  caja(A0, A1, AH - 0.09, AH, -0.02, 0.18, 'metal', 0x656b70);
  // Rolled shutter housing
  caja(A0 + 0.07, A1 - 0.07, AH - 0.38, AH - 0.02, 0.2, 0.6, 'metal', 0x4a4e51);
  // Back of the recess: white wall with dark glazed front
  pano('frente', A0, A1, 0.04, AH, ZR - 0.012, 'liso', 0xc9cac6);
  ventana('frente', A0 + 0.2, 7.0, 0.1, 2.75, ZR - 0.015, {vidrio: 0x34404a, marco: oscuro, nx: 2, ny: 2});
  ventana('frente', 7.05, 8.35, 0.05, 2.75, ZR - 0.015, {vidrio: 0x2c373f, marco: oscuro, nx: 2, ny: 1});
  ventana('frente', 8.4, A1 - 0.2, 0.1, 2.75, ZR - 0.015, {vidrio: 0x34404a, marco: oscuro, nx: 2, ny: 2});
  caja(A0, A1, 3.0, 3.18, ZR - 0.15, ZR, 'metal', 0x555b60);
  // Dark bays on the right inner wall
  for (let i = 0; i < 3; i++) {
    const z = 0.75 + i * 1.22;
    pano('izq', z, z + 0.9, 0.05, 2.9, A1 - 0.015, 'liso', oscuro);
    caja(A1 - 0.06, A1, 0.04, 3.0, z - 0.1, z - 0.02, 'metal', 0x858a8d);
  }
  // Inner left wall base
  caja(A0, A0 + 0.03, 0.04, 0.34, 0.2, ZR, 'liso', zocalo);
  // Access keypad on the right jamb
  caja(9.98, 10.12, 1.35, 1.75, -0.07, 0, 'metal', 0x73797e);

  // Floodlight above the sign frame
  caja(2.87, 2.93, 6.25, 6.31, -0.3, 0, 'metal', 0x4a4d50);
  caja(2.76, 3.04, 6.17, 6.34, -0.42, -0.26, 'metal', 0x303336);
  pano('frente', 2.79, 3.01, 6.2, 6.31, -0.425, 'liso', 0xd8d9d2);
  // Security cameras
  caja(0.86, 0.98, 4.8, 4.92, -0.13, 0, 'metal', 0x54585c);
  caja(10.08, 10.14, 4.74, 4.8, -0.2, 0, 'metal', 0x9ba0a4);
  caja(10.04, 10.17, 4.7, 4.83, -0.36, -0.16, 'metal', 0xd2d5d8);

  // Rear elevation, inferred: high windows and service door
  rejilla(0.8, 9.4, 4.7, 5.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x65747d, marco: 0x858b90, nx: 3, ny: 1});
  }, {margenX: 0.22, margenY: 0.05});
  pano('fondo', 1.0, 2.0, 0, 2.2, ZB + 0.015, 'metal', 0x777e83);
  pano('fondo', 2.0, W, 0, 0.3, ZB + 0.012, 'liso', zocalo);
  pano('fondo', 0, 1.0, 0, 0.3, ZB + 0.012, 'liso', zocalo);
}
