export const medidas = { ancho: 17.9, fondo: 7.7, alto: 6.36 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9654a, BRICK2 = 0x94563f, CONC = 0xb9b2a5, WHITE = 0xe6e5df;
  const ROOF = 0x9b9a95, ROOF2 = 0x85847f, GLASS = 0x63727a, DOOR = 0x5a4334;
  const X0 = 1.5, X1 = 17.7, ZF = 0.1, ZB = 7.6, ZR = 3.9;
  const yr = z => 6.24 - Math.abs(z - ZR) * 0.3;

  // Main two-storey brick volume and recessed left annex
  caja(X0, X1, 0, 5.0, ZF, ZB, 'ladrillo', BRICK);
  caja(0.1, X0, 0, 3.0, 4.05, ZB, 'ladrillo', BRICK2);
  caja(0.05, X0, 3.0, 3.14, 4.02, 7.66, 'concreto', CONC);
  techo(0.05, X0, 4.02, 7.66, 3.15, 'concreto', ROOF2);

  // Plinth, floor slab band and top beam on the main facade
  caja(X0, X1, 0, 0.3, ZF - 0.05, ZF, 'concreto', 0x8c877d);
  caja(X0, X1, 2.5, 2.7, ZF - 0.06, ZF, 'concreto', CONC);
  caja(X0, X1, 4.82, 5.0, ZF - 0.05, ZF, 'concreto', CONC);
  caja(X0, X1, 2.5, 2.7, ZB, ZB + 0.04, 'concreto', CONC);
  caja(X1, X1 + 0.04, 2.5, 2.7, ZF, ZB, 'concreto', CONC);

  // Brick gable ends
  for (const x of [X0, X1]) {
    cuad([x, 5.0, ZF], [x, 5.0, ZR], [x, yr(ZR), ZR], [x, yr(ZF), ZF], 'ladrillo', BRICK);
    cuad([x, 5.0, ZR], [x, 5.0, ZB], [x, yr(ZB), ZB], [x, yr(ZR), ZR], 'ladrillo', BRICK);
  }
  // Close the gap between wall top and roof
  pano('frente', X0, X1, 5.0, yr(ZF), ZF, 'ladrillo', BRICK);
  pano('fondo', X0, X1, 5.0, yr(ZB), ZB, 'ladrillo', BRICK);

  // Low-pitched corrugated roof
  const R0 = 1.42, R1 = 17.8, E0 = -0.35, E1 = 7.68;
  cuad([R0, yr(E0), E0], [R1, yr(E0), E0], [R1, yr(ZR), ZR], [R0, yr(ZR), ZR], 'liso', ROOF);
  cuad([R1, yr(E1), E1], [R0, yr(E1), E1], [R0, yr(ZR), ZR], [R1, yr(ZR), ZR], 'liso', ROOF);
  const n = 40, step = (R1 - R0) / n;
  for (let i = 0; i < n; i++) {
    const a = R0 + (i + 0.35) * step, b = a + 0.1;
    cuad([a, yr(E0) + 0.02, E0], [b, yr(E0) + 0.02, E0], [b, yr(ZR) + 0.02, ZR], [a, yr(ZR) + 0.02, ZR], 'liso', ROOF2);
    cuad([b, yr(E1) + 0.02, E1], [a, yr(E1) + 0.02, E1], [a, yr(ZR) + 0.02, ZR], [b, yr(ZR) + 0.02, ZR], 'liso', ROOF2);
  }
  caja(R0, R1, 6.18, 6.31, ZR - 0.14, ZR + 0.14, 'liso', ROOF2);
  // Front eave: gutter and soffit
  caja(R0, R1, yr(E0) - 0.13, yr(E0) + 0.01, E0 - 0.05, E0 + 0.05, 'metal', 0xc9c8c2);
  cuad([R0, 4.86, E0], [R1, 4.86, E0], [R1, 4.98, ZF], [R0, 4.98, ZF], 'liso', 0xd2cec4);
  // Pale verge trims following the slope
  for (const x of [R0, R1]) {
    cuad([x, yr(E0) - 0.14, E0], [x, yr(ZR) - 0.14, ZR], [x, yr(ZR) + 0.02, ZR], [x, yr(E0) + 0.02, E0], 'liso', 0xd2cec4);
    cuad([x, yr(ZR) - 0.14, ZR], [x, yr(E1) - 0.14, E1], [x, yr(E1) + 0.02, E1], [x, yr(ZR) + 0.02, ZR], 'liso', 0xd2cec4);
  }

  // Upper floor: wide white-framed windows
  const win = (a, b, y0, y1, nx, ny) => {
    ventana('frente', a, b, y0, y1, ZF, {vidrio: GLASS, marco: WHITE, grosor: 0.1, saliente: 0.07, nx, ny});
    caja(a - 0.1, b + 0.1, y0 - 0.12, y0, ZF - 0.13, ZF, 'concreto', CONC);
    caja(a - 0.1, b + 0.1, y1, y1 + 0.13, ZF - 0.08, ZF, 'concreto', CONC);
  };
  win(2.1, 5.1, 3.15, 4.6, 4, 1);
  win(6.3, 8.9, 3.15, 4.6, 3, 1);
  win(10.3, 12.9, 3.15, 4.6, 3, 1);
  win(14.2, 17.3, 3.15, 4.6, 4, 1);

  // Ground floor: windows, doors and small canopies
  win(2.1, 5.1, 0.95, 2.25, 4, 1);
  win(7.7, 8.9, 0.95, 2.25, 2, 1);
  win(10.3, 11.5, 0.95, 2.25, 2, 1);
  win(14.2, 17.3, 0.95, 2.25, 4, 1);
  for (const a of [6.1, 12.3]) {
    caja(a - 0.08, a + 1.13, 0, 2.23, ZF - 0.07, ZF, 'liso', WHITE);
    caja(a, a + 1.05, 0.08, 2.15, ZF - 0.11, ZF - 0.05, 'liso', DOOR);
    ventana('frente', a + 0.3, a + 0.75, 1.35, 1.95, ZF - 0.11, {vidrio: GLASS, marco: DOOR, grosor: 0.04, saliente: 0.03});
    caja(a - 0.25, a + 1.3, 2.42, 2.54, -0.6, ZF, 'concreto', CONC);
    caja(a - 0.2, a + 1.25, 0, 0.12, -0.4, ZF, 'concreto', 0x9a958a);
  }
  // Downpipes, including the division between the two houses
  for (const x of [1.62, 9.6, 17.5]) {
    caja(x - 0.05, x + 0.05, 0, 4.9, ZF - 0.12, ZF, 'metal', 0xc9c8c2);
  }

  // Left annex door and window
  ventana('frente', 0.4, 1.2, 1.1, 2.2, 4.05, {vidrio: GLASS, marco: WHITE, nx: 2});
  ventana('izq', 5.1, 6.5, 1.1, 2.3, 0.1, {vidrio: GLASS, marco: WHITE, nx: 2, saliente: 0.05});

  // Side facades
  ventana('izq', 1.3, 2.7, 3.2, 4.5, X0, {vidrio: GLASS, marco: WHITE, nx: 2});
  ventana('izq', 5.1, 6.5, 3.4, 4.5, X0, {vidrio: GLASS, marco: WHITE, nx: 2});
  for (const z of [1.3, 5.0]) {
    ventana('der', z, z + 1.4, 3.2, 4.5, X1, {vidrio: GLASS, marco: WHITE, nx: 2});
    ventana('der', z, z + 1.4, 1.0, 2.2, X1, {vidrio: GLASS, marco: WHITE, nx: 2});
  }

  // Back facade
  rejilla(2.0, 17.2, 2.9, 4.8, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: WHITE, nx: 2});
  }, {margenX: 0.5, margenY: 0.3});
  rejilla(2.0, 17.2, 0.7, 2.5, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 1 || i === 4) {
      caja(a0 + 0.2, a0 + 1.15, 0, 2.15, ZB, ZB + 0.06, 'liso', DOOR);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: WHITE, nx: 2});
    }
  }, {margenX: 0.5, margenY: 0.3});
}
