export const medidas = { ancho: 18, fondo: 23, alto: 6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f4a, BRICK2 = 0x87503e, WHITE = 0xc9cac4, ROOF = 0x4a4238, ROOF2 = 0x3b352d;
  const WOOD = 0x4b2c1e, DARK = 0x2a231d, STONE = 0x8a8272, GLASS = 0x2e3a3e;

  // ---------- MAIN GABLED PAVILION (gable towards the street) ----------
  const L = 3.1, R = 10.1, F = 1.5, B = 22;
  const xc = 6.6, yr = 5.8, half = 4.3, slope = 0.488;
  const roofY = x => yr - Math.abs(x - xc) * slope;
  const xl = xc - half, xr = xc + half, ye = roofY(xl);
  const z0 = 0.1, z1 = 22.7, t = 0.2;

  caja(L, R, 0, 3.7, F, B, 'ladrillo', BRICK);
  caja(L - 0.06, R + 0.06, 0, 0.35, F - 0.06, B + 0.06, 'concreto', STONE);
  // porch floor and step
  caja(L, R, 0, 0.18, 0.3, F, 'concreto', STONE);

  // gable triangles
  const gable = (z, c, m) => cuad([L, 3.7, z], [R, 3.7, z], [R, roofY(R) - t, z], [xc, yr - t, z], m, c);
  gable(F, DARK, 'liso');
  cuad([L, 3.7, F], [xc, yr - t, F], [L, roofY(L) - t, F], [L, 3.7, F], 'liso', DARK);
  gable(B, BRICK, 'ladrillo');
  cuad([L, 3.7, B], [xc, yr - t, B], [L, roofY(L) - t, B], [L, 3.7, B], 'ladrillo', BRICK);
  // wall strips up to the eaves
  pano('izq', F, B, 3.7, roofY(L) - t + 0.02, L, 'ladrillo', BRICK);
  pano('der', F, B, 3.7, roofY(R) - t + 0.02, R, 'ladrillo', BRICK);

  // roof slopes, soffits and edges
  for (const xe of [xl, xr]) {
    cuad([xe, ye, z0], [xc, yr, z0], [xc, yr, z1], [xe, ye, z1], 'liso', ROOF);
    cuad([xe, ye - t, z0], [xc, yr - t, z0], [xc, yr - t, z1], [xe, ye - t, z1], 'liso', DARK);
    cuad([xe, ye - t, z0], [xe, ye, z0], [xe, ye, z1], [xe, ye - t, z1], 'liso', ROOF2);
    for (const z of [z0, z1])
      cuad([xe, ye - t, z], [xc, yr - t, z], [xc, yr, z], [xe, ye, z], 'liso', 0x5a5040);
    // tile courses
    for (let k = 1; k < 9; k++) {
      const a = xe + (xc - xe) * k / 9, b = a + (xc - xe) * 0.012;
      cuad([a, roofY(a) + 0.03, z0], [b, roofY(b) + 0.03, z0], [b, roofY(b) + 0.03, z1], [a, roofY(a) + 0.03, z1], 'liso', ROOF2);
    }
  }
  caja(xc - 0.14, xc + 0.14, yr - 0.1, yr + 0.08, z0, z1, 'liso', ROOF2);

  // white beam across the front, returning to the walls
  caja(L - 0.3, R + 0.3, 2.95, 3.5, 0.45, 0.8, 'concreto', WHITE);
  caja(L - 0.1, L + 0.25, 2.95, 3.5, 0.8, F, 'concreto', WHITE);
  caja(R - 0.25, R + 0.1, 2.95, 3.5, 0.8, F, 'concreto', WHITE);
  // exposed timber structure of the gable
  caja(xc - 0.1, xc + 0.1, 3.5, yr - t, 0.5, 0.7, 'liso', WOOD);
  for (const x of [4.3, 8.9]) caja(x - 0.07, x + 0.07, 3.5, roofY(x) - t, 0.5, 0.7, 'liso', WOOD);
  // porch posts
  for (const x of [L + 0.02, 6.75, R - 0.27]) caja(x, x + 0.25, 0.18, 2.95, 0.5, 0.75, 'ladrillo', BRICK2);

  // entrance: brown timber door
  caja(4.6, 6.2, 0.18, 2.6, F - 0.07, F, 'liso', DARK);
  for (let i = 0; i < 2; i++) {
    const a = 4.7 + i * 0.71;
    caja(a, a + 0.69, 0.2, 2.5, F - 0.12, F - 0.06, 'liso', 0x6b3421);
    caja(a + 0.12, a + 0.57, 0.45, 1.2, F - 0.14, F - 0.11, 'liso', WOOD);
    caja(a + 0.12, a + 0.57, 1.4, 2.3, F - 0.14, F - 0.11, 'liso', WOOD);
  }
  // front windows
  ventana('frente', 3.45, 4.35, 0.9, 2.6, F, {vidrio: GLASS, marco: WOOD, ny: 2});
  ventana('frente', 7.15, 9.65, 0.8, 2.6, F, {vidrio: GLASS, marco: WOOD, nx: 3, ny: 2});

  // ---------- LEFT BRICK ANNEX AND CHIMNEY ----------
  caja(0.3, L, 0, 2.8, 7.3, 16.6, 'ladrillo', BRICK);
  caja(0.15, L, 2.8, 3.0, 7.15, 16.75, 'concreto', WHITE);
  techo(0.2, L, 7.2, 16.7, 3.01, 'concreto', 0x77736a);
  caja(0.9, 2.15, 0, 4.75, 7.1, 8.3, 'ladrillo', BRICK);
  caja(0.8, 2.25, 4.75, 4.9, 7.05, 8.4, 'concreto', STONE);
  caja(1.2, 1.85, 4.9, 5.1, 7.4, 8.0, 'liso', DARK);
  for (const z of [9.5, 12, 14.5])
    ventana('izq', z, z + 1.3, 1.0, 2.3, 0.3, {vidrio: GLASS, marco: WOOD, nx: 2});
  for (const z of [3.2, 18.6])
    ventana('izq', z, z + 1.6, 1.0, 2.5, L, {vidrio: GLASS, marco: WOOD, nx: 2});

  // ---------- LOW RIGHT WING, set back, ridge parallel to the street ----------
  const wf = 5, wb = 19, wr = 17.2, zm = 12, wy = 4.7, wh = 2.8;
  const wz0 = 4.3, wz1 = 19.7, wx0 = 9.1, wx1 = 17.8;
  const ws = 0.24;
  const wroof = z => wy - Math.abs(z - zm) * ws;
  caja(R, wr, 0, wh, wf, wb, 'ladrillo', BRICK);
  caja(R, wr + 0.06, 0, 0.35, wf - 0.06, wb + 0.06, 'concreto', STONE);
  caja(R, wr + 0.05, 2.55, wroof(wf) - 0.12, wf - 0.08, wf + 0.1, 'concreto', WHITE);
  caja(R, wr + 0.05, 2.55, wroof(wb) - 0.12, wb - 0.1, wb + 0.08, 'concreto', WHITE);
  // end gable
  cuad([wr, wh, wf], [wr, wh, zm], [wr, wy - 0.12, zm], [wr, wroof(wf) - 0.12, wf], 'ladrillo', BRICK);
  cuad([wr, wh, zm], [wr, wh, wb], [wr, wroof(wb) - 0.12, wb], [wr, wy - 0.12, zm], 'ladrillo', BRICK);
  for (const ze of [wz0, wz1]) {
    const y = wroof(ze), d = 0.16;
    cuad([wx0, y, ze], [wx1, y, ze], [wx1, wy, zm], [wx0, wy, zm], 'liso', ROOF);
    cuad([R, y - d, ze], [wx1, y - d, ze], [wx1, wy - d, zm], [R, wy - d, zm], 'liso', DARK);
    cuad([R, y - d, ze], [wx1, y - d, ze], [wx1, y, ze], [R, y, ze], 'liso', 0x5a5040);
    cuad([wx1, y - d, ze], [wx1, wy - d, zm], [wx1, wy, zm], [wx1, y, ze], 'liso', 0x5a5040);
    for (let k = 1; k < 10; k++) {
      const a = ze + (zm - ze) * k / 10, b = a + (zm - ze) * 0.01;
      cuad([R + 0.8, wroof(a) + 0.03, a], [wx1, wroof(a) + 0.03, a], [wx1, wroof(b) + 0.03, b], [R + 0.8, wroof(b) + 0.03, b], 'liso', ROOF2);
    }
  }
  caja(wx0, wx1, wy - 0.08, wy + 0.07, zm - 0.13, zm + 0.13, 'liso', ROOF2);

  rejilla(R + 0.5, wr - 0.3, 0.9, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, wf, {vidrio: GLASS, marco: WOOD, nx: 2});
    ventana('fondo', a0, a1, y0, y1, wb, {vidrio: GLASS, marco: WOOD, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  for (const z of [6.5, 11, 15.5])
    ventana('der', z, z + 1.6, 1.0, 2.4, wr, {vidrio: GLASS, marco: WOOD, nx: 2});

  // ---------- BACK OF THE MAIN PAVILION ----------
  ventana('fondo', 3.7, 5.5, 1.0, 2.5, B, {vidrio: GLASS, marco: WOOD, nx: 2});
  ventana('fondo', 7.7, 9.5, 1.0, 2.5, B, {vidrio: GLASS, marco: WOOD, nx: 2});
  caja(6.1, 7.1, 0, 2.4, B, B + 0.09, 'liso', WOOD);
}
