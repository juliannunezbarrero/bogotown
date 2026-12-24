export const medidas = { ancho: 10.9, fondo: 19.3, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x96968f, PORTON = 0xa3a9a6, JUNTA = 0x6d7371, BLANCO = 0xdcdcd8;
  const FASCIA = 0x6f757a, LOSA = 0x8a8c8b, CULATA = 0x8b8983, OSC = 0x2b2d2f;
  const X1 = 10.7, ZB = 19.1;
  const zf = x => 0.3 * (x - 3.7) / 7; // oblique front line

  // patio floor
  caja(0, 3.7, 0, 0.06, 0.95, 5, 'concreto', 0x85837d);
  caja(3.7, X1, 0, 0.06, 0.32, 5, 'concreto', 0x85837d);

  // ground-floor house, set back behind the carport
  caja(0, X1, 0, 3.2, 5, ZB, 'liso', BLANCO);
  // party walls of the carport
  caja(0, 0.15, 0, 3.2, 0.95, 5, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 0, 3.2, 0.32, 5, 'liso', BLANCO);
  // side and back skins
  pano('izq', 0.95, ZB, 0, 3.2, -0.005, 'concreto', MURO);
  pano('der', 0.32, ZB, 0, 3.2, X1 + 0.005, 'concreto', MURO);

  // roof slab, with the small step and grey metal fascia
  caja(0, 3.7, 3.2, 3.52, 0.98, ZB, 'concreto', LOSA);
  caja(3.7, X1, 3.2, 3.6, 0.36, ZB, 'concreto', LOSA);
  caja(0, 3.7, 3.16, 3.5, 0.93, 0.99, 'metal', FASCIA);
  caja(0, 3.7, 3.5, 3.58, 0.91, 1.1, 'metal', 0x9da2a5);
  caja(3.7, X1, 3.16, 3.58, 0.31, 0.37, 'metal', FASCIA);
  caja(3.7, X1, 3.58, 3.66, 0.3, 0.48, 'metal', 0x9da2a5);
  caja(3.66, 3.72, 3.16, 3.58, 0.33, 1.0, 'metal', FASCIA);

  // large metal gate, set back on the left
  caja(0.15, 3.7, 0.04, 2.55, 1.0, 1.08, 'metal', PORTON);
  caja(0.1, 3.7, 2.5, 2.62, 0.95, 1.12, 'metal', 0x858b8a);
  caja(0, 0.16, 0, 2.62, 0.94, 1.12, 'liso', MURO);
  rejilla(0.2, 3.66, 0.1, 2.46, 4, 2, (a0, a1, y0, y1) => {
    // dark groove with a raised panel inside
    pano('frente', a0, a1, y0, y1, 0.99, 'liso', JUNTA);
    caja(a0 + 0.035, a1 - 0.035, y0 + 0.035, y1 - 0.035, 0.965, 1.0, 'metal', PORTON);
  }, {margenX: 0.05, margenY: 0.05});
  caja(1.9, 1.96, 0.05, 2.5, 0.96, 1.0, 'metal', 0x7d8382);
  caja(2.02, 2.08, 1.0, 1.2, 0.93, 0.97, 'metal', OSC);

  // grey front wall following the slightly oblique lot line
  const H = 2.3;
  caja(3.7, X1, 0, H, 0.3, 0.48, 'concreto', MURO);
  cuad([3.7, 0, 0], [X1, 0, 0.3], [X1, H, 0.3], [3.7, H, 0], 'concreto', MURO);
  cuad([3.7, H, 0], [X1, H, 0.3], [X1, H, 0.31], [3.7, H, 0.31], 'concreto', 0xa5a59e);
  cuad([3.7, 0, 0], [3.7, 0, 0.3], [3.7, H, 0.3], [3.7, H, 0], 'concreto', MURO);
  caja(3.7, 3.85, 0, 3.2, 0.36, 1.12, 'liso', BLANCO);
  // darker base band
  cuad([3.72, 0, -0.01], [X1, 0, 0.285], [X1, 0.3, 0.285], [3.72, 0.3, -0.01], 'concreto', 0x7b7b76);
  // vertical construction joints
  for (const x of [6.05, 8.4]) {
    caja(x, x + 0.03, 0, H, zf(x) - 0.012, 0.31, 'liso', 0x73736e);
  }
  // low metal bars on top of the wall
  baranda('frente', 3.9, X1 - 0.05, H, 0.39, {alto: 0.42, color: OSC, cada: 0.14});
  // utility meter box
  const mz = zf(7.3);
  caja(7.3, 7.75, 0.55, 1.15, mz - 0.03, 0.32, 'liso', 0xc9cac5);
  pano('frente', 7.36, 7.69, 0.8, 1.08, mz - 0.036, 'liso', 0x8d908d);
  pano('frente', 7.36, 7.69, 0.61, 0.74, mz - 0.036, 'liso', 0xa8aaa6);

  // recessed house front, seen in the gap over the gate and wall
  ventana('frente', 0.6, 3.1, 1.0, 2.75, 5, {vidrio: 0x56656d, marco: 0xe6e6e2, nx: 3, ny: 1});
  caja(4.1, 5.1, 0.06, 2.4, 4.94, 5.01, 'liso', 0x5a4434);
  ventana('frente', 4.1, 5.1, 2.45, 2.85, 5, {vidrio: 0x56656d, marco: 0xe6e6e2});
  ventana('frente', 5.7, 7.9, 1.0, 2.75, 5, {vidrio: 0x56656d, marco: 0xe6e6e2, nx: 3});
  ventana('frente', 8.3, 10.3, 1.0, 2.75, 5, {vidrio: 0x56656d, marco: 0xe6e6e2, nx: 2});
  // ceiling light
  caja(7.0, 7.3, 3.1, 3.21, 2.6, 2.9, 'liso', 0xf0efe8);

  // rear upper volume with a blank grey side wall
  const U = 5.6, UZ = 7;
  caja(U, X1, 3.55, 5.9, UZ, ZB, 'concreto', CULATA);
  caja(U, X1, 5.9, 6.05, UZ, UZ + 0.15, 'concreto', 0x9b9992);
  caja(U, X1, 5.9, 6.05, ZB - 0.15, ZB, 'concreto', 0x9b9992);
  caja(U, U + 0.15, 5.9, 6.05, UZ + 0.15, ZB - 0.15, 'concreto', 0x9b9992);
  caja(X1 - 0.15, X1, 5.9, 6.05, UZ + 0.15, ZB - 0.15, 'concreto', 0x9b9992);
  techo(U + 0.15, X1 - 0.15, UZ + 0.15, ZB - 0.15, 5.92, 'concreto', 0x77766f);
  ventana('frente', 6.1, 7.9, 4.3, 5.4, UZ, {vidrio: 0x5b6b74, marco: 0xdddddd, nx: 2});
  ventana('frente', 8.4, 10.2, 4.3, 5.4, UZ, {vidrio: 0x5b6b74, marco: 0xdddddd, nx: 2});

  // low roof: gravel surface, edge upstands and skylight
  techo(0.15, U, 1.15, ZB - 0.15, 3.615, 'concreto', 0x7c7b75);
  caja(0, 0.15, 3.5, 3.72, 1.1, ZB, 'concreto', LOSA);
  caja(0.15, U, 3.5, 3.72, ZB - 0.15, ZB, 'concreto', LOSA);
  caja(1.6, 3.4, 3.5, 3.85, 10, 12, 'concreto', 0x9b9992);
  techo(1.7, 3.3, 10.1, 11.9, 3.865, 'vidrio', 0x7f949c);

  // roof vents
  for (const z of [13, 13.6]) {
    caja(9.4, 9.58, 5.9, 6.5, z, z + 0.18, 'metal', 0xa9adae);
    caja(9.34, 9.64, 6.5, 6.62, z - 0.06, z + 0.24, 'metal', 0x8b8f90);
  }

  // back elevation
  ventana('fondo', 0.8, 2.6, 1.0, 2.4, ZB, {vidrio: 0x56656d, marco: 0xdddddd, nx: 2});
  caja(3.4, 4.3, 0, 2.2, ZB - 0.02, ZB + 0.04, 'metal', 0x7b8180);
  ventana('fondo', 5.8, 7.6, 1.0, 2.4, ZB, {vidrio: 0x56656d, marco: 0xdddddd, nx: 2});
  ventana('fondo', 8.4, 10.2, 1.0, 2.4, ZB, {vidrio: 0x56656d, marco: 0xdddddd, nx: 2});
  ventana('fondo', 6.1, 7.8, 4.2, 5.4, ZB, {vidrio: 0x56656d, marco: 0xdddddd, nx: 2});
  ventana('fondo', 8.5, 10.2, 4.2, 5.4, ZB, {vidrio: 0x56656d, marco: 0xdddddd, nx: 2});
}
