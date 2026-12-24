export const medidas = { ancho: 14.6, fondo: 10.1, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAUPE = 0x9a918a, BLANCO = 0xe9e9e6, VERDE = 0x2f6650, VERDE_OSC = 0x234a3b;
  const TEJA = 0x4f7d6c, OSCURO = 0x2f3234, VIDRIO = 0x3c4850, GRIS = 0x8b8d8e;

  // sloping awning on the front, with closed cheeks and a small valance
  function toldo(a0, a1, y, p, vuelo, alto) {
    const z1 = p - vuelo;
    cuad([a0, y + alto, p], [a1, y + alto, p], [a1, y + 0.1, z1], [a0, y + 0.1, z1], 'liso', VERDE);
    cuad([a0, y, z1], [a1, y, z1], [a1, y + 0.1, z1], [a0, y + 0.1, z1], 'liso', VERDE_OSC);
    for (const x of [a0, a1]) {
      cuad([x, y, p], [x, y + alto, p], [x, y + 0.1, z1], [x, y, z1], 'liso', VERDE_OSC);
    }
  }

  // ---------- TOWER (left) ----------
  const F = 0.3;
  caja(0.3, 6.0, 0, 6.5, F, 8.2, 'liso', TAUPE);
  caja(0.28, 6.02, 0, 0.3, F - 0.04, 8.22, 'concreto', GRIS);
  // recessed dark strip and light roof slab
  caja(0.55, 5.75, 6.5, 6.85, F + 0.25, 7.95, 'liso', OSCURO);
  caja(0.3, 6.0, 6.5, 6.62, F - 0.05, 8.2, 'liso', BLANCO);
  for (const x of [0.4, 2.2, 3.95, 5.75]) caja(x, x + 0.15, 6.6, 6.9, F, F + 0.15, 'liso', BLANCO);
  for (const x of [0.4, 5.75]) caja(x, x + 0.15, 6.6, 6.9, 8.0, 8.15, 'liso', BLANCO);
  caja(0.12, 6.15, 6.85, 7.05, 0.1, 8.3, 'liso', BLANCO);
  caja(0.12, 6.15, 7.05, 7.15, 0.1, 8.3, 'liso', OSCURO);
  caja(4.3, 5.2, 7.15, 7.35, 5.5, 6.4, 'concreto', GRIS);

  // white corner frames, lower than the taupe body
  caja(0.12, 0.62, 0, 5.5, 0.1, 1.5, 'liso', BLANCO);
  caja(3.6, 4.05, 0, 5.5, 0.1, F + 0.1, 'liso', BLANCO);
  caja(5.65, 6.15, 0, 5.5, 0.1, 1.5, 'liso', BLANCO);
  caja(3.6, 6.15, 5.2, 5.5, 0.1, F + 0.1, 'liso', BLANCO);
  caja(0.12, 0.62, 5.5, 5.56, 0.1, 1.5, 'liso', 0xd2d2ce);
  caja(3.6, 6.15, 5.5, 5.56, 0.1, F + 0.1, 'liso', 0xd2d2ce);
  // floor band
  caja(0.62, 5.65, 2.85, 3.05, F - 0.08, F + 0.05, 'liso', BLANCO);

  // upper floor windows with green awnings
  ventana('frente', 1.15, 2.95, 3.35, 4.45, F, {vidrio: VIDRIO, marco: BLANCO, nx: 3});
  toldo(1.0, 3.1, 4.4, F, 0.6, 0.4);
  ventana('frente', 4.3, 5.4, 3.35, 4.45, F, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  toldo(4.2, 5.5, 4.4, F, 0.6, 0.4);

  // ground floor
  ventana('frente', 0.85, 2.15, 0.95, 2.2, F, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  caja(2.4, 3.35, 0, 2.2, F - 0.05, F + 0.05, 'metal', VERDE_OSC);
  ventana('frente', 2.55, 3.2, 1.35, 2.05, F - 0.05, {vidrio: VIDRIO, marco: VERDE, grosor: 0.05});
  toldo(0.65, 3.55, 2.3, F, 0.85, 0.42);
  ventana('frente', 4.25, 5.45, 0.95, 2.2, F, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  toldo(4.1, 5.6, 2.3, F, 0.7, 0.4);

  // tower sides and back
  for (const z of [2.6, 5.6]) {
    ventana('izq', z, z + 1.2, 3.4, 4.5, 0.3, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }
  ventana('der', 2.3, 3.5, 4.75, 5.75, 6.0, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 1.0, 2.2, 3.5, 4.6, 8.2, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 3.9, 5.1, 3.5, 4.6, 8.2, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  ventana('fondo', 0.9, 2.0, 1.0, 2.1, 8.2, {vidrio: VIDRIO, marco: BLANCO, nx: 2});

  // low service volume behind the tower
  caja(2.7, 6.0, 0, 2.95, 8.2, 9.9, 'liso', BLANCO);
  caja(2.65, 6.0, 2.95, 3.07, 8.2, 10.0, 'concreto', GRIS);
  caja(3.2, 4.1, 0, 2.1, 9.88, 9.95, 'metal', VERDE_OSC);
  ventana('fondo', 4.5, 5.5, 1.1, 2.1, 9.9, {vidrio: VIDRIO, marco: BLANCO, nx: 2});

  // ---------- LOW WHITE WING (right) ----------
  const W = 0.4, B = 9.8, X0 = 6.0, X1 = 14.2, E = 3.1, R = 4.3, ZM = 5.1;
  caja(X0, X1, 0, E, W, B, 'liso', BLANCO);
  caja(X0, X1 + 0.02, 0, 0.3, W - 0.04, B + 0.02, 'concreto', GRIS);
  // gable ends
  for (const x of [X0 + 0.01, X1]) {
    cuad([x, E, W], [x, R, ZM - 0.02], [x, R, ZM + 0.02], [x, E, B], 'liso', BLANCO);
  }
  // green pitched roof
  const zf = 0.1, zb = 10.05, xr = 14.38;
  cuad([X0, E, zf], [xr, E, zf], [xr, R + 0.06, ZM], [X0, R + 0.06, ZM], 'metal', TEJA);
  cuad([X0, E, zb], [xr, E, zb], [xr, R + 0.06, ZM], [X0, R + 0.06, ZM], 'metal', TEJA);
  // eaves, ridge and standing seams
  caja(X0, xr, E - 0.12, E + 0.02, zf, W, 'liso', 0xd8dad6);
  caja(X0, xr, E - 0.12, E + 0.02, B, zb, 'liso', 0xd8dad6);
  caja(X0, xr, R, R + 0.12, ZM - 0.12, ZM + 0.12, 'metal', VERDE);
  for (let i = 1; i < 14; i++) {
    const x = X0 + i * 0.6;
    if (x > xr - 0.1) break;
    cuad([x, E + 0.03, zf], [x + 0.05, E + 0.03, zf], [x + 0.05, R + 0.09, ZM], [x, R + 0.09, ZM], 'metal', VERDE);
    cuad([x, E + 0.03, zb], [x + 0.05, E + 0.03, zb], [x + 0.05, R + 0.09, ZM], [x, R + 0.09, ZM], 'metal', VERDE);
  }

  // front openings
  ventana('frente', 6.75, 8.05, 1.1, 2.25, W, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  toldo(6.55, 8.25, 2.3, W, 0.7, 0.4);
  caja(8.75, 9.7, 0, 2.2, W - 0.05, W + 0.05, 'metal', 0xc9ccca);
  ventana('frente', 10.3, 11.5, 1.05, 2.4, W, {vidrio: 0x2e363b, marco: 0x55595a, nx: 3, ny: 2});
  ventana('frente', 12.4, 13.6, 1.05, 2.4, W, {vidrio: 0x2e363b, marco: 0x55595a, nx: 3, ny: 2});

  // yellow billboard standing on the eave
  caja(9.3, 11.2, 3.2, 4.3, 0.12, 0.2, 'liso', 0xd9ca62);
  caja(9.5, 9.58, 3.0, 4.2, 0.2, 0.28, 'metal', GRIS);
  caja(10.92, 11.0, 3.0, 4.2, 0.2, 0.28, 'metal', GRIS);

  // right side and back
  for (const z of [2.0, 6.4]) {
    ventana('der', z, z + 1.3, 1.1, 2.3, X1, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }
  for (const x of [7.0, 9.6, 12.2]) {
    ventana('fondo', x, x + 1.3, 1.1, 2.3, B, {vidrio: VIDRIO, marco: BLANCO, nx: 2});
  }
}
