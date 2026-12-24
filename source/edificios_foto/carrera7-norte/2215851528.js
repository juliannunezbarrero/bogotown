export const medidas = { ancho: 12, fondo: 30, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xad6f53, BRICK2 = 0xa3664b, BLUE = 0x2c3670, WHITE = 0xd9d9d4;
  const ROOF = 0x8b939a, ROOF2 = 0x7b858f, GLASS = 0x9ba6aa, FRAME = 0xd3d3cd;
  const X0 = 0.15, X1 = 11.85, XA = 4.5, XB = 7.5;
  const Z0 = 0.12, Z1 = 29.88, R0 = 1.7, R1 = 28.4;
  const H = 6.8, EAVE = 7.2, RIDGE = 8.5, ZR0 = 6, ZR1 = 24;

  // Main volumes: two gabled wings and the recessed centre
  caja(X0, XA, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(XB, X1, 0, H, Z0, Z1, 'ladrillo', BRICK);
  caja(XA, XB, 0, H, R0, R1, 'ladrillo', BRICK2);

  // Sloping gable tops, front and back
  for (const z of [Z0, Z1]) {
    cuad([X0, H, z], [XA, H, z], [XA, RIDGE, z], [X0, EAVE, z], 'ladrillo', BRICK);
    cuad([XB, H, z], [X1, H, z], [X1, EAVE, z], [XB, RIDGE, z], 'ladrillo', BRICK);
  }
  // Upper side walls, and inner walls above the recess roof
  pano('izq', Z0, Z1, H, EAVE, X0, 'ladrillo', BRICK);
  pano('der', Z0, Z1, H, EAVE, X1, 'ladrillo', BRICK);
  for (const x of [XA, XB]) {
    cuad([x, H, Z0], [x, H, ZR0], [x, RIDGE, ZR0], [x, RIDGE, Z0], 'ladrillo', BRICK2);
    cuad([x, H, ZR1], [x, H, Z1], [x, RIDGE, Z1], [x, RIDGE, ZR1], 'ladrillo', BRICK2);
  }
  pano('frente', XA, XB, H, 7.08, R0, 'ladrillo', BRICK2);
  pano('fondo', XA, XB, H, 7.08, R1, 'ladrillo', BRICK2);

  // Wing roofs, in sheets of alternating tone
  const sheets = 20;
  for (let i = 0; i < sheets; i++) {
    const a = 0.02 + i * 29.96 / sheets, b = 0.02 + (i + 1) * 29.96 / sheets;
    const c = i % 2 ? ROOF : ROOF2;
    cuad([0, 7.17, a], [XA, 8.52, a], [XA, 8.52, b], [0, 7.17, b], 'liso', c);
    cuad([XB, 8.52, a], [12, 7.17, a], [12, 7.17, b], [XB, 8.52, b], 'liso', c);
  }
  techo(XA, XB, ZR0, ZR1, 8.51, 'liso', ROOF);
  caja(XA - 0.08, XA + 0.08, 8.44, 8.6, 0.02, 29.98, 'liso', ROOF2);
  caja(XB - 0.08, XB + 0.08, 8.44, 8.6, 0.02, 29.98, 'liso', ROOF2);

  // Corrugated lower roofs over the recesses
  for (let i = 0; i < 12; i++) {
    const a = XA + i * 0.25, b = a + 0.25, c = i % 2 ? 0xb4bcc4 : 0x66779a;
    inclinado(a, b, 6.95, 1.35, 8.51, ZR0, 'liso', c);
    cuad([a, 8.51, ZR1], [b, 8.51, ZR1], [b, 6.95, 28.75], [a, 6.95, 28.75], 'liso', c);
  }
  caja(XA, XB, 6.85, 6.98, 1.3, 1.42, 'metal', BLUE);
  caja(XA, XB, 6.85, 6.98, 28.68, 28.8, 'metal', BLUE);
  caja(XA, XB, 6.82, 6.87, 1.36, R0, 'liso', WHITE);
  caja(XA, XB, 6.82, 6.87, R1, 28.74, 'liso', WHITE);

  // Blue trim following the gable slopes
  for (const z of [0.03, 29.97]) {
    cuad([0, 6.99, z], [XA, 8.34, z], [XA, 8.53, z], [0, 7.18, z], 'liso', BLUE);
    cuad([XB, 8.34, z], [12, 6.99, z], [12, 7.18, z], [XB, 8.53, z], 'liso', BLUE);
  }
  // Side gutters
  caja(0.01, X0, 7.04, 7.18, 0.03, 29.97, 'metal', BLUE);
  caja(X1, 11.99, 7.04, 7.18, 0.03, 29.97, 'metal', BLUE);

  // Blue slab bands
  for (const y of [2.42, 4.95]) {
    const t = y + 0.16;
    caja(X0, XA, y, t, Z0 - 0.04, Z0, 'liso', BLUE);
    caja(XB, X1, y, t, Z0 - 0.04, Z0, 'liso', BLUE);
    caja(XA, XB, y, t, R0 - 0.04, R0, 'liso', BLUE);
    caja(X0, XA, y, t, Z1, Z1 + 0.04, 'liso', BLUE);
    caja(XB, X1, y, t, Z1, Z1 + 0.04, 'liso', BLUE);
    caja(XA, XB, y, t, R1, R1 + 0.04, 'liso', BLUE);
    caja(X0 - 0.04, X0, y, t, Z0, Z1, 'liso', BLUE);
    caja(X1, X1 + 0.04, y, t, Z0, Z1, 'liso', BLUE);
  }

  // Windows: three storeys
  const floors = [[0.9, 2.2], [3.05, 4.45], [5.45, 6.75]];
  const op = { vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 };
  const front = [[4.98, 5.93], [6.5, 7.45]];
  const half = [[1.2, 2.9], [5.4, 6.6], [9.2, 10.6]];
  const side = half.concat(half.map(([a, b]) => [30 - b, 30 - a]));
  for (const [y0, y1] of floors) {
    for (const [a, b] of front) {
      ventana('frente', a, b, y0, y1, R0, op);
      ventana('fondo', a, b, y0, y1, R1, op);
      caja(a, b, y0 - 0.07, y0, R0 - 0.07, R0, 'concreto', 0xa79a8c);
      caja(a, b, y0 - 0.07, y0, R1, R1 + 0.07, 'concreto', 0xa79a8c);
    }
    for (const [a, b] of side) {
      ventana('izq', a, b, y0, y1, X0, op);
      ventana('der', a, b, y0, y1, X1, op);
      caja(X0 - 0.07, X0, y0 - 0.07, y0, a, b, 'concreto', 0xa79a8c);
      caja(X1, X1 + 0.07, y0 - 0.07, y0, a, b, 'concreto', 0xa79a8c);
    }
  }
  // Side entrances with stairwell windows above
  caja(X0 - 0.05, X0, 0, 2.2, 14.4, 15.6, 'metal', BLUE);
  caja(X1, X1 + 0.05, 0, 2.2, 14.4, 15.6, 'metal', BLUE);
  for (let f = 1; f < 3; f++) {
    ventana('izq', 14.6, 15.4, floors[f][0], floors[f][1], X0, op);
    ventana('der', 14.6, 15.4, floors[f][0], floors[f][1], X1, op);
  }

  // White downpipes at the outer corners, blue at the inner ones
  for (const [a, b] of [[0.17, 0.27], [11.73, 11.83]]) {
    caja(a, b, 0, 7.1, 0.02, Z0, 'liso', WHITE);
    caja(a, b, 0, 7.1, Z1, 29.98, 'liso', WHITE);
  }
  for (const [a, b] of [[4.41, 4.49], [7.51, 7.59]]) {
    caja(a, b, 0, 8.4, 0.04, Z0, 'liso', BLUE);
    caja(a, b, 0, 8.4, Z1, 29.96, 'liso', BLUE);
  }
  caja(4.54, 4.63, 0, 6.85, R0 - 0.1, R0, 'liso', WHITE);
  caja(7.37, 7.46, 0, 6.85, R1, R1 + 0.1, 'liso', WHITE);

  // Satellite dish on the left wing
  const dx = 4.02, dy = 5.6, dz = -0.22, r = 0.32;
  caja(dx - 0.03, dx + 0.03, dy - 0.05, dy + 0.02, dz, Z0, 'metal', 0x85888a);
  for (const s of [1, -1]) {
    const yy = dy + s * r * 0.87, zz = dz + s * r * 0.87 * 0.3;
    cuad([dx - r, dy, dz], [dx + r, dy, dz], [dx + r * 0.5, yy, zz], [dx - r * 0.5, yy, zz], 'liso', 0xc9cbca);
  }
}
