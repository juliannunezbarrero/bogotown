export const medidas = { ancho: 22.1, fondo: 7.4, alto: 3.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2b3f63, AZUL2 = 0x24344f, PUERTA = 0x4d83a3, PUERTA2 = 0x3c6c8b;
  const MADERA = 0x6b5d4e, MADERA2 = 0x8a8072, OSCURO = 0x25262b;
  const LATA = 0x5c5753, LATA2 = 0x47433f, MURO = 0x5b5a4c, MURO2 = 0x4a4a3e;

  // ---------- LEFT WING: low shed behind the banner ----------
  caja(0.15, 9.0, 0, 2.6, 0.3, 7.15, 'concreto', MURO);
  caja(0.12, 9.0, 0, 0.35, 0.24, 0.34, 'concreto', MURO2);
  // low gable roof, ridge parallel to the street
  const ridgeY = 3.5, ridgeZ = 3.7, eaveY = 2.62;
  inclinado(0.05, 9.0, eaveY, 0.08, ridgeY, ridgeZ, 'metal', 0x7a6a56);
  inclinado(0.05, 9.0, ridgeY, ridgeZ, eaveY, 7.3, 'metal', 0x7a6a56);
  caja(0.05, 9.0, 2.54, 2.63, 0.06, 0.32, 'metal', LATA2);
  caja(0.05, 9.0, 2.54, 2.63, 7.12, 7.32, 'metal', LATA2);
  caja(0.05, 9.0, 3.44, 3.55, 3.58, 3.82, 'metal', LATA);
  for (const x of [0.15, 8.99]) {
    cuad([x, 2.58, 0.3], [x, 2.58, 7.15], [x, 3.48, 3.75], [x, 3.48, 3.65], 'liso', 0x6d6352);
  }
  // roof sheet joints
  for (let i = 1; i < 12; i++) {
    const x = 0.05 + i * 0.745;
    cuad([x, 2.64, 0.08], [x + 0.06, 2.64, 0.08], [x + 0.06, 3.52, 3.7], [x, 3.52, 3.7], 'metal', 0x655745);
    cuad([x, 3.52, 3.7], [x + 0.06, 3.52, 3.7], [x + 0.06, 2.64, 7.3], [x, 2.64, 7.3], 'metal', 0x655745);
  }
  // timber posts on the front
  for (const x of [0.2, 1.8, 3.45, 8.5]) caja(x, x + 0.12, 0, 2.58, 0.2, 0.32, 'liso', MADERA);
  ventana('frente', 0.65, 1.55, 1.05, 2.05, 0.3, {vidrio: 0x2d363b, marco: MADERA, nx: 2});
  ventana('frente', 2.2, 3.15, 1.05, 2.05, 0.3, {vidrio: 0x2d363b, marco: MADERA, nx: 2});

  // weathered cloth banner, slightly skewed as in the photos
  caja(3.55, 8.6, 2.42, 2.48, 0.14, 0.32, 'liso', MADERA);
  cuad([3.7, 1.18, 0.15], [8.35, 1.32, 0.15], [8.3, 2.56, 0.15], [3.7, 2.0, 0.15], 'liso', 0xa5a69d);
  cuad([3.7, 2.0, 0.16], [8.3, 2.56, 0.16], [8.3, 2.48, 0.16], [3.7, 2.44, 0.16], 'liso', 0x96978e);
  for (let r = 0; r < 3; r++) {
    const y = 1.42 + r * 0.2;
    cuad([4.1, y, 0.135], [7.8, y + 0.12, 0.135], [7.8, y + 0.18, 0.135], [4.1, y + 0.06, 0.135], 'liso', 0x7d7f79);
  }

  // ---------- RIGHT WING: blue shack with lean-to roof ----------
  const X0 = 9.0, X1 = 20.5, ZF = 2.45, ZB = 7.1, ZR = 3.9;
  const ry = z => 3.12 - (z - 2.05) * 0.08;
  // enclosed volumes; the right part of the front is an open porch
  caja(X0, X1, 0, 2.68, ZR, ZB, 'liso', AZUL2);
  caja(X0, 15.5, 0, 2.68, ZF, ZR + 0.02, 'liso', AZUL);
  // wall strips up to the sloping roof
  pano('frente', X0, 15.5, 2.66, ry(ZF), ZF, 'liso', AZUL2);
  pano('frente', 15.5, X1, 2.66, ry(ZR), ZR, 'liso', OSCURO);
  cuad([X0 + 0.01, 2.6, ZF], [X0 + 0.01, 2.6, ZB], [X0 + 0.01, ry(ZB), ZB], [X0 + 0.01, ry(ZF), ZF], 'liso', AZUL2);
  cuad([15.5, 2.6, ZF], [15.5, 2.6, ZR], [15.5, ry(ZR), ZR], [15.5, ry(ZF), ZF], 'liso', AZUL2);
  cuad([X1, 2.6, ZR], [X1, 2.6, ZB], [X1, ry(ZB), ZB], [X1, ry(ZR), ZR], 'liso', AZUL2);
  pano('fondo', X0, X1, 2.6, ry(ZB), ZB, 'liso', AZUL2);

  // roof: thin dark sheets, overhanging the front
  const RZ0 = 2.06, RZ1 = 7.24, RX0 = 9.02, RX1 = 20.85;
  const a = ry(RZ0), b = ry(RZ1);
  cuad([RX0, a, RZ0], [RX1, a, RZ0], [RX1, b, RZ1], [RX0, b, RZ1], 'metal', LATA2);
  cuad([RX0, a + 0.07, RZ0], [RX1, a + 0.07, RZ0], [RX1, b + 0.07, RZ1], [RX0, b + 0.07, RZ1], 'metal', LATA);
  cuad([RX0, a, RZ0], [RX1, a, RZ0], [RX1, a + 0.07, RZ0], [RX0, a + 0.07, RZ0], 'metal', 0x4a4642);
  cuad([RX0, b, RZ1], [RX1, b, RZ1], [RX1, b + 0.07, RZ1], [RX0, b + 0.07, RZ1], 'metal', LATA2);
  for (const x of [RX0, RX1]) {
    cuad([x, a, RZ0], [x, b, RZ1], [x, b + 0.07, RZ1], [x, a + 0.07, RZ0], 'metal', LATA2);
  }
  for (let i = 0; i < 24; i++) {
    const x = RX0 + 0.2 + i * 0.49;
    cuad([x, a + 0.085, RZ0], [x + 0.09, a + 0.085, RZ0], [x + 0.09, b + 0.085, RZ1], [x, b + 0.085, RZ1],
      'metal', i % 5 === 2 ? 0x7b5f4b : 0x6d6863);
  }
  // front beam
  caja(9.1, 20.7, 2.93, 3.07, 2.3, 2.42, 'liso', MADERA);

  // dark-blue plank wall
  for (let i = 0; i < 9; i++) {
    const x = 9.2 + i * 0.4;
    caja(x, x + 0.04, 0, 2.92, ZF - 0.03, ZF + 0.02, 'liso', 0x1f2d48);
  }
  caja(9.05, 12.75, 1.22, 1.3, ZF - 0.05, ZF + 0.02, 'liso', 0x34496c);
  ventana('frente', 10.1, 11.7, 1.42, 2.3, ZF, {vidrio: 0x1d2836, marco: 0x34496c, nx: 2});

  // light-blue corrugated gate
  caja(12.8, 15.45, 0.05, 2.72, ZF - 0.08, ZF + 0.02, 'metal', PUERTA);
  for (let i = 0; i < 13; i++) {
    const x = 12.86 + i * 0.2;
    caja(x, x + 0.08, 0.08, 2.68, ZF - 0.11, ZF - 0.07, 'metal', i % 4 === 1 ? 0x6596b0 : PUERTA2);
  }
  caja(14.1, 14.15, 0.05, 2.72, ZF - 0.125, ZF - 0.07, 'metal', 0x2b4c65);
  // boards leaning against the gate
  const tabla = (x0, x1, w, y1, z0, z1, c) =>
    cuad([x0, 0, z0], [x0 + w, 0, z0], [x1 + w, y1, z1], [x1, y1, z1], 'liso', c);
  tabla(13.1, 13.55, 0.16, 2.35, 2.12, 2.33, MADERA2);
  tabla(13.45, 14.0, 0.12, 2.75, 2.1, 2.33, MADERA);
  tabla(13.8, 13.6, 0.14, 1.6, 2.14, 2.33, 0x77706a);

  // open porch: dark back wall with glazing and a doorway
  pano('frente', 15.5, X1, 0, 2.68, ZR - 0.015, 'liso', OSCURO);
  ventana('frente', 15.75, 17.2, 0.95, 2.3, ZR - 0.02, {vidrio: 0x1c2229, marco: 0x3a4a5e, nx: 2});
  caja(17.75, 18.65, 0, 2.15, ZR - 0.07, ZR, 'liso', 0x3a4a5e);
  ventana('frente', 19.0, 20.2, 0.95, 2.1, ZR - 0.02, {vidrio: 0x1c2229, marco: 0x3a4a5e});
  // posts
  caja(16.45, 16.55, 0, 3.0, 2.31, 2.41, 'liso', MADERA);
  caja(17.5, 17.68, 0, 3.0, 2.27, 2.43, 'liso', 0x9a958b);
  caja(19.2, 19.3, 0, 3.0, 2.31, 2.41, 'liso', MADERA);
  caja(20.36, 20.5, 0, 3.0, 2.29, 2.43, 'liso', MADERA);
  caja(20.38, 20.5, 0, 2.85, 3.75, 3.92, 'liso', MADERA);
  // whitish low panel
  caja(17.68, 19.2, 0, 1.55, 2.33, 2.41, 'liso', 0xaaa99f);
  caja(17.68, 19.2, 1.55, 1.62, 2.3, 2.43, 'liso', MADERA2);
  tabla(17.95, 18.12, 0.1, 2.25, 2.2, 2.33, MADERA2);
  cuad([18.12, 2.2, 2.33], [18.22, 2.2, 2.33], [18.3, 2.98, 2.33], [18.2, 2.98, 2.33], 'liso', MADERA2);
  // pale board hanging under the eave
  cuad([19.3, 2.13, 2.2], [20.3, 2.08, 2.2], [20.15, 2.97, 2.31], [19.05, 2.97, 2.31], 'liso', 0xa39c8c);
  // leaning poles at the right end
  tabla(19.75, 19.5, 0.1, 2.98, 2.15, 2.32, MADERA);
  tabla(20.6, 20.25, 0.1, 2.98, 2.15, 2.32, MADERA2);
  // plank fence closing the right side of the porch
  for (let i = 0; i < 6; i++) {
    const z = 2.44 + i * 0.22;
    caja(20.4, 20.46, 0, 1.3 + (i % 3) * 0.12, z, z + 0.2, 'liso', i % 2 ? MADERA : MADERA2);
  }

  // ---------- SIDES AND BACK ----------
  ventana('izq', 2.6, 3.8, 1.1, 2.0, 0.15, {vidrio: 0x2d363b, marco: MADERA, nx: 2});
  ventana('der', 5.0, 6.1, 1.1, 2.0, X1, {vidrio: 0x1c2229, marco: 0x3a4a5e, nx: 2});
  for (const x of [2.0, 5.6]) {
    ventana('fondo', x, x + 1.2, 1.1, 2.0, 7.15, {vidrio: 0x2d363b, marco: MADERA, nx: 2});
  }
  ventana('fondo', 11.2, 12.4, 1.1, 2.0, ZB, {vidrio: 0x1c2229, marco: 0x3a4a5e, nx: 2});
  caja(15.8, 16.8, 0, 2.1, ZB - 0.02, ZB + 0.06, 'metal', PUERTA2);
  for (let i = 0; i < 12; i++) {
    const x = 9.4 + i * 0.95;
    if (x > 11.0 && x < 12.5) continue;
    if (x > 15.7 && x < 16.9) continue;
    caja(x, x + 0.05, 0, 2.66, ZB - 0.02, ZB + 0.03, 'liso', 0x1f2d48);
  }
}
