export const medidas = { ancho: 9.5, fondo: 5.3, alto: 4.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.5;
  const BRICK = 0x8a4f3e, BRICK2 = 0x9a5a46, PALE = 0xc9c6bd, BEAM = 0xb4b0a6;
  const GLASS = 0x2c3336, FRAME = 0x4a4542, ROOF1 = 0x8d857a, ROOF2 = 0x6c655d, DARK = 0x3a3432;
  const ZF = 0.25, ZB = 5.2;               // wall planes
  const E0 = -0.45, YE = 2.85;             // front eave
  const ZR = 3.0, YR = 4.1;                // ridge
  const E1 = 5.3, YB = 3.2;                // back eave
  const roofY = z => z <= ZR ? YE + (YR - YE) * (z - E0) / (ZR - E0)
                             : YR + (YB - YR) * (z - ZR) / (E1 - ZR);

  // Main single-storey volume and plinth
  caja(0, W, 0, 3.0, ZF, ZB, 'ladrillo', BRICK);
  caja(0, W, 0, 0.22, 0.12, ZF, 'concreto', 0x77716a);

  // Brick gables on both ends
  for (const x of [0.01, W - 0.01]) {
    cuad([x, 2.95, ZF], [x, 2.95, ZR], [x, YR, ZR], [x, roofY(ZF), ZF], 'ladrillo', BRICK2);
    cuad([x, 2.95, ZR], [x, 2.95, ZB], [x, roofY(ZB), ZB], [x, YR, ZR], 'ladrillo', BRICK2);
  }
  // Closure between wall top and roof
  pano('frente', 0, W, 2.95, roofY(ZF), ZF, 'liso', BEAM);
  pano('fondo', 0, W, 2.95, roofY(ZB), ZB, 'ladrillo', BRICK);

  // Brick piers framing the recessed bays
  const piers = [[0, 0.32], [1.95, 2.2], [3.3, 3.6], [6.25, 6.6], [9.1, 9.5]];
  for (const [a, b] of piers) caja(a, b, 0, 2.5, 0, ZF, 'ladrillo', BRICK2);

  // Concrete lintel, soffit and pale eave fascia
  caja(0, W, 2.45, 2.72, 0.02, 0.3, 'concreto', BEAM);
  caja(0, W, 2.68, 2.8, -0.4, 0.3, 'liso', 0x8f8a82);
  caja(0, W, 2.62, 2.85, -0.45, -0.37, 'liso', PALE);

  // Front window bands with sills
  const bays = [[0.32, 1.95, 3], [3.6, 6.25, 5], [6.6, 9.1, 5]];
  for (const [a, b, n] of bays) {
    ventana('frente', a + 0.04, b - 0.04, 1.15, 2.43, ZF,
      {vidrio: GLASS, marco: FRAME, nx: n, ny: 2, grosor: 0.06, saliente: 0.06});
    caja(a, b, 1.05, 1.15, 0.08, ZF, 'concreto', BEAM);
  }

  // Recessed entrance
  caja(2.2, 3.3, 0, 0.12, 0, ZF, 'concreto', 0x8a857c);
  pano('frente', 2.22, 3.28, 0.12, 2.45, ZF - 0.01, 'metal', DARK);
  ventana('frente', 2.27, 2.73, 1.05, 2.05, ZF - 0.01, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 2});
  ventana('frente', 2.77, 3.23, 1.05, 2.05, ZF - 0.01, {vidrio: GLASS, marco: FRAME, nx: 1, ny: 2});
  ventana('frente', 2.27, 3.23, 2.12, 2.42, ZF - 0.01, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  caja(2.7, 2.8, 0.95, 1.05, 0.18, ZF, 'metal', 0xaaa69e);

  // Corrugated fibre-cement roof: folded ridges and valleys
  const N = 40, x0 = 0.2, dx = (W - 0.4) / N, h = 0.07;
  for (let i = 0; i < N; i++) {
    const a = x0 + i * dx, m = a + dx / 2, b = a + dx;
    const slopes = [[E0, YE, ZR, YR], [ZR, YR, E1, YB]];
    for (const [za, ya, zb, yb] of slopes) {
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'concreto', ROOF1);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'concreto', ROOF2);
    }
  }
  // Ridge cap
  cuad([0.2, 4.1, ZR - 0.24], [W - 0.2, 4.1, ZR - 0.24], [W - 0.2, 4.2, ZR], [0.2, 4.2, ZR], 'concreto', 0x9b9388);
  cuad([0.2, 4.2, ZR], [W - 0.2, 4.2, ZR], [W - 0.2, 4.1, ZR + 0.24], [0.2, 4.1, ZR + 0.24], 'concreto', 0x9b9388);

  // Pale raised verges along both gable ends
  const up = 0.15, dn = 0.16;
  for (const [a, b] of [[0, 0.22], [W - 0.22, W]]) {
    for (const [za, ya, zb, yb] of [[E0, YE, ZR, YR], [ZR, YR, E1, YB]]) {
      cuad([a, ya + up, za], [b, ya + up, za], [b, yb + up, zb], [a, yb + up, zb], 'liso', PALE);
      cuad([a, ya - dn, za], [b, ya - dn, za], [b, yb - dn, zb], [a, yb - dn, zb], 'liso', BEAM);
      for (const x of [a, b])
        cuad([x, ya - dn, za], [x, ya + up, za], [x, yb + up, zb], [x, yb - dn, zb], 'liso', PALE);
    }
    cuad([a, YE - dn, E0], [b, YE - dn, E0], [b, YE + up, E0], [a, YE + up, E0], 'liso', PALE);
    cuad([a, YB - dn, E1], [b, YB - dn, E1], [b, YB + up, E1], [a, YB + up, E1], 'liso', PALE);
  }

  // Rear: modest high windows and a service door
  for (const [a, b] of [[0.8, 2.4], [3.4, 5.0], [7.2, 8.8]])
    ventana('fondo', a, b, 1.5, 2.45, ZB, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  pano('fondo', 5.7, 6.6, 0, 2.15, ZB + 0.01, 'metal', 0x5d5a55);
}
