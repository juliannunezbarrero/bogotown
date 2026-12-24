export const medidas = { ancho: 8.0, fondo: 15.2, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dc, PUERTA = 0xf0f0ec, ROJO = 0x7d3a30, TEJA = 0xa35f45,
        TEJA2 = 0x884b37, VID = 0x3b464d, GRIS = 0xa7a39a, LADO = 0xc9c4b9, OSC = 0x55534f;
  const F = 0.75, S = 1.5, B = 10, R = 5.75;

  // Main volumes
  caja(0, 8, 0, 2.7, F, 12.65, 'liso', BLANCO);
  caja(0, 5.5, 0, 2.7, 12.65, 14.8, 'liso', LADO);
  caja(0, 8, 2.7, 5.3, S, B, 'liso', BLANCO);

  // Party walls and rear slabs
  pano('izq', S, B, 2.7, 5.3, -0.0, 'ladrillo', 0xa8644c);
  techo(0.12, 7.88, B, 12.53, 2.73, 'concreto', GRIS);
  techo(0.12, 5.38, 12.53, 14.68, 2.73, 'concreto', GRIS);
  caja(0, 0.12, 2.7, 3.0, B, 14.8, 'liso', LADO);
  caja(7.88, 8, 2.7, 3.0, B, 12.65, 'liso', LADO);
  caja(5.5, 8, 2.7, 3.0, 12.53, 12.65, 'liso', LADO);
  caja(5.38, 5.5, 2.7, 3.0, 12.53, 14.8, 'liso', LADO);
  caja(0, 5.5, 2.7, 3.0, 14.68, 14.8, 'liso', LADO);

  // Gabled clay tile roof
  const yR = 6.78, yE = 5.2, z0 = 1.0, z1 = 10.5;
  inclinado(0, 8, yE, z0, yR, R, 'liso', TEJA);
  inclinado(0, 8, yE, z1, yR, R, 'liso', TEJA);
  for (let i = 0; i < 27; i++) {
    const x = 0.05 + i * 0.295;
    inclinado(x, x + 0.12, yE + 0.03, z0, yR + 0.03, R, 'liso', TEJA2);
    inclinado(x, x + 0.12, yE + 0.03, z1, yR + 0.03, R, 'liso', TEJA2);
  }
  caja(0, 8, yR - 0.08, yR + 0.09, R - 0.12, R + 0.12, 'liso', TEJA2);
  for (const x of [0.01, 7.99]) {
    cuad([x, yE, z0], [x, yE, z1], [x, yR, R + 0.05], [x, yR, R - 0.05], 'liso', BLANCO);
  }
  // Eaves and gutters
  caja(0, 8, 5.08, 5.2, z0, S, 'liso', PUERTA);
  caja(0, 8, 5.08, 5.2, B, z1, 'liso', PUERTA);
  caja(0, 8, 5.1, 5.23, z0 - 0.08, z0, 'metal', ROJO);
  caja(0, 8, 5.1, 5.23, z1, z1 + 0.08, 'metal', OSC);

  // Tiled canopy over the ground floor
  inclinado(0, 8, 2.74, 0.25, 3.12, S, 'liso', TEJA);
  for (let i = 0; i < 27; i++) {
    const x = 0.05 + i * 0.295;
    inclinado(x, x + 0.12, 2.765, 0.25, 3.145, S, 'liso', TEJA2);
  }
  caja(0, 8, 2.56, 2.73, 0.25, F, 'liso', PUERTA);
  for (const x of [0.01, 7.99]) {
    cuad([x, 2.7, 0.25], [x, 2.7, S], [x, 3.12, S], [x, 2.74, 0.25], 'liso', BLANCO);
  }

  // Ground floor: red pillars, plinth and lintel
  for (const [a, b] of [[0, 0.38], [3.42, 3.84], [7.62, 8]]) {
    caja(a, b, 0, 2.56, F - 0.14, F, 'ladrillo', ROJO);
  }
  caja(5.02, 7.62, 0, 0.8, F - 0.07, F, 'ladrillo', ROJO);
  caja(0.38, 7.62, 2.38, 2.56, F - 0.07, F, 'liso', ROJO);

  // White garage door, four leaves with gridded glass
  caja(0.44, 3.36, 0.04, 2.36, F - 0.05, F, 'metal', PUERTA);
  rejilla(0.44, 3.36, 0.04, 2.36, 4, 1, (a0, a1) => {
    ventana('frente', a0 + 0.08, a1 - 0.08, 1.2, 2.24, F - 0.05,
      {vidrio: VID, marco: PUERTA, grosor: 0.05, saliente: 0.04, nx: 2, ny: 4});
    caja(a0 + 0.1, a1 - 0.1, 0.18, 0.58, F - 0.08, F - 0.05, 'metal', 0xdedfdb);
    caja(a0 + 0.1, a1 - 0.1, 0.68, 1.08, F - 0.08, F - 0.05, 'metal', 0xdedfdb);
  }, {margenX: 0, margenY: 0});
  for (let i = 1; i < 4; i++) {
    const x = 0.44 + i * 0.73;
    pano('frente', x - 0.012, x + 0.012, 0.04, 2.36, F - 0.056, 'liso', 0x777773);
  }
  caja(1.98, 2.02, 1.02, 1.18, F - 0.11, F - 0.05, 'metal', OSC);

  // Entrance door
  caja(3.94, 4.94, 0.04, 2.36, F - 0.05, F, 'metal', PUERTA);
  ventana('frente', 4.06, 4.82, 1.2, 2.24, F - 0.05,
    {vidrio: VID, marco: PUERTA, grosor: 0.05, saliente: 0.04, nx: 2, ny: 4});
  caja(4.08, 4.8, 0.2, 1.06, F - 0.08, F - 0.05, 'metal', 0xdedfdb);
  caja(4.84, 4.88, 1.02, 1.18, F - 0.11, F - 0.05, 'metal', OSC);
  caja(3.9, 4.98, 0, 0.08, F - 0.3, F, 'concreto', GRIS);

  // Ground floor window with white security bars
  ventana('frente', 5.3, 7.35, 0.95, 2.25, F,
    {vidrio: VID, marco: PUERTA, grosor: 0.08, saliente: 0.08, nx: 4, ny: 3});
  caja(5.2, 7.45, 0.8, 0.92, F - 0.14, F, 'concreto', PUERTA);

  // Upper floor windows
  for (const [a, b, n] of [[0.75, 3.15, 3], [4.65, 7.05, 3]]) {
    ventana('frente', a, b, 3.5, 4.8, S,
      {vidrio: VID, marco: PUERTA, grosor: 0.08, saliente: 0.08, nx: n, ny: 2});
    caja(a - 0.12, b + 0.12, 3.36, 3.48, S - 0.15, S, 'liso', ROJO);
    caja(a - 0.12, b + 0.12, 4.83, 4.93, S - 0.12, S, 'liso', ROJO);
  }
  caja(0, 0.14, 3.0, 5.08, S - 0.06, S, 'liso', ROJO);
  caja(7.86, 8, 3.0, 5.08, S - 0.06, S, 'liso', ROJO);
  // Downpipe
  caja(7.68, 7.76, 3.0, 5.1, S - 0.09, S, 'metal', GRIS);

  // Rear facade
  ventana('fondo', 0.8, 2.6, 3.7, 4.8, B, {vidrio: VID, marco: PUERTA, nx: 3, ny: 1});
  ventana('fondo', 3.6, 4.4, 4.1, 4.8, B, {vidrio: VID, marco: PUERTA, nx: 1, ny: 1});
  ventana('fondo', 5.4, 7.2, 3.7, 4.8, B, {vidrio: VID, marco: PUERTA, nx: 3, ny: 1});
  ventana('fondo', 1.2, 3.2, 1.0, 2.2, 14.8, {vidrio: VID, marco: PUERTA, nx: 3, ny: 1});
  caja(6.2, 7.1, 0.02, 2.15, 12.65, 12.69, 'metal', PUERTA);

  // Water tank on the rear slab
  caja(1.0, 2.2, 2.7, 3.0, 12.9, 14.1, 'concreto', GRIS);
  caja(1.1, 2.1, 3.0, 3.95, 13.0, 14.0, 'liso', 0x3d4144);
}
