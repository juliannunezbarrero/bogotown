export const medidas = { ancho: 10.4, fondo: 38.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8654c, BR2 = 0x985a44, TEJA = 0xa87355, TEJA2 = 0x7d5140;
  const OSC = 0x2e2a28, VID = 0x39424a, BLANCO = 0xd9d5cc, CONC = 0x8d8880;
  const N = 6, D = 38 / N;
  const EAVE = 5.0, PEND = 0.3, UE = 6.75, UR = 8.15;

  for (let i = 0; i < N; i++) {
    const L = 0.1 + 0.5 * i;           // rear (left) face, staggered
    const R = 5.5 + 0.82 * i;          // window (right) face, staggered
    const z0 = i * D, z1 = z0 + D;
    const A = i === 0 ? 1.7 : L;       // first house: recessed left bay
    const xu = R - 1.9;                // right face of the tall volume
    const zu = z0 + 1.2;
    const zr = (zu + z1) / 2;
    const h = x => EAVE + (R - x) * PEND;
    const br = i % 2 ? BR2 : BR;

    // Two-storey volume with its shed roof
    caja(A, R, 0, EAVE, z0, z1, 'ladrillo', br);
    cuad([A, EAVE, z0], [R, EAVE, z0], [R, EAVE + 0.02, z0], [A, h(A), z0], 'ladrillo', br);
    cuad([A, EAVE, z1], [R, EAVE, z1], [R, EAVE + 0.02, z1], [A, h(A), z1], 'ladrillo', br);
    cuad([A, EAVE, z0], [A, EAVE, z1], [A, h(A), z1], [A, h(A), z0], 'ladrillo', br);

    // Tall rear volume with gabled roof
    caja(L, xu, 0, UE, zu, z1, 'ladrillo', br);
    for (const x of [L, xu]) {
      cuad([x, UE, zu], [x, UE, z1], [x, UR, zr + 0.05], [x, UR, zr - 0.05], 'ladrillo', br);
    }

    // Shed roof tiles, overhanging the window face
    const RO = R + 0.28, t = 0.07;
    cuad([A, h(A) + t, z0 - 0.06], [RO, h(RO) + t, z0 - 0.06], [RO, h(RO) + t, z1], [A, h(A) + t, z1], 'ladrillo', TEJA);
    cuad([A, h(A) - 0.06, z0 - 0.06], [RO, h(RO) - 0.06, z0 - 0.06], [RO, h(RO) + t, z0 - 0.06], [A, h(A) + t, z0 - 0.06], 'liso', TEJA2);
    caja(R - 0.02, RO, h(RO) - 0.07, h(RO) + 0.06, z0, z1, 'liso', TEJA2);
    for (let k = 0; k < 17; k++) {
      const z = z0 + 0.12 + k * 0.365;
      const xs = z + 0.1 < zu ? A : xu;
      cuad([xs, h(xs) + t + 0.025, z], [RO, h(RO) + t + 0.025, z], [RO, h(RO) + t + 0.025, z + 0.1], [xs, h(xs) + t + 0.025, z + 0.1], 'liso', TEJA2);
    }

    // Gabled roof tiles
    const xe = xu + 0.15, s = (UR - UE) / (zr - zu);
    const ze = zu - 0.25, ye = UE - 0.25 * s;
    cuad([L, ye + t, ze], [xe, ye + t, ze], [xe, UR + t, zr], [L, UR + t, zr], 'ladrillo', TEJA);
    cuad([L, UE + t, z1], [xe, UE + t, z1], [xe, UR + t, zr], [L, UR + t, zr], 'ladrillo', TEJA);
    cuad([L, ye - 0.05, ze], [xe, ye - 0.05, ze], [xe, ye + t, ze], [L, ye + t, ze], 'liso', TEJA2);
    cuad([xe, ye - 0.06, ze], [xe, ye + t, ze], [xe, UR + t, zr], [xe, UR - 0.06, zr], 'liso', TEJA2);
    cuad([xe, UE - 0.06, z1], [xe, UE + t, z1], [xe, UR + t, zr], [xe, UR - 0.06, zr], 'liso', TEJA2);
    caja(L, xe, UR, UR + 0.14, zr - 0.1, zr + 0.1, 'liso', TEJA2);
    const nr = Math.floor((xe - L) / 0.36);
    for (let k = 0; k < nr; k++) {
      const x = L + 0.12 + k * 0.36, u = t + 0.025;
      cuad([x, ye + u, ze], [x + 0.1, ye + u, ze], [x + 0.1, UR + u, zr], [x, UR + u, zr], 'liso', TEJA2);
      cuad([x, UE + u, z1], [x + 0.1, UE + u, z1], [x + 0.1, UR + u, zr], [x, UR + u, zr], 'liso', TEJA2);
    }

    // Small attic window facing the street, under the eave
    ventana('frente', xu - 1.15, xu - 0.35, h(xu - 1.15) + 0.12, UE - 0.22, zu, {vidrio: VID, marco: OSC, grosor: 0.05, nx: 2});

    // Window face: tall upper windows, tiled canopy, ground floor
    ventana('der', z0 + 0.45, z0 + 2.35, 2.95, 4.75, R, {vidrio: VID, marco: OSC, nx: 2});
    ventana('der', z0 + 3.5, z0 + 5.3, 2.95, 4.75, R, {vidrio: VID, marco: OSC, nx: 2});
    const c0 = z0 + 0.2, c1 = z0 + 5.7, cx = R + 0.72;
    cuad([R, 2.85, c0], [R, 2.85, c1], [cx, 2.3, c1], [cx, 2.3, c0], 'ladrillo', TEJA);
    cuad([R, 2.24, c0], [R, 2.24, c1], [cx, 2.2, c1], [cx, 2.2, c0], 'liso', BLANCO);
    cuad([cx, 2.18, c0], [cx, 2.18, c1], [cx, 2.32, c1], [cx, 2.32, c0], 'liso', TEJA2);
    for (const c of [c0, c1]) {
      cuad([R, 2.2, c], [cx, 2.2, c], [cx, 2.3, c], [R, 2.85, c], 'liso', BLANCO);
    }
    for (let k = 0; k < 15; k++) {
      const z = c0 + 0.1 + k * 0.365;
      cuad([R, 2.88, z], [R, 2.88, z + 0.1], [cx, 2.33, z + 0.1], [cx, 2.33, z], 'liso', TEJA2);
    }
    ventana('der', z0 + 0.45, z0 + 2.9, 0.6, 2.1, R, {vidrio: VID, marco: OSC, nx: 3});
    caja(R - 0.02, R + 0.05, 0, 2.1, z0 + 3.7, z0 + 4.65, 'liso', 0x4b3428);
    ventana('der', z0 + 4.8, z0 + 5.4, 0.9, 2.1, R, {vidrio: VID, marco: OSC});

    // Black flue on the exposed party wall
    if (i > 0) {
      const px = R - 0.42;
      caja(px, px + 0.16, 0, 5.95, z0 - 0.17, z0, 'metal', OSC);
      caja(px - 0.04, px + 0.2, 5.95, 6.05, z0 - 0.21, z0 + 0.04, 'metal', OSC);
    } else {
      caja(R - 0.02, R + 0.08, 0, EAVE, z0 + 0.08, z0 + 0.18, 'metal', OSC);
    }

    // Rear (left) face, inferred
    ventana('izq', z0 + 1.7, z0 + 3.2, 3.2, 4.5, L, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', z0 + 4.2, z0 + 5.6, 3.2, 4.5, L, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', z0 + 1.7, z0 + 3.6, 0.7, 2.2, L, {vidrio: VID, marco: OSC, nx: 2});
    caja(L - 0.04, L + 0.02, 0, 2.15, z0 + 4.4, z0 + 5.35, 'liso', 0x4b3428);
  }

  // Recessed left bay of the first house
  ventana('frente', 0.4, 1.4, 3.1, 4.8, 1.2, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 0.4, 1.4, 0.7, 2.2, 1.2, {vidrio: VID, marco: OSC, nx: 2});

  // Skylight on the first gabled roof
  {
    const zu = 1.2, zr = (1.2 + D) / 2, s = (UR - UE) / (zr - zu);
    const y = z => UE + (z - zu) * s + 0.13;
    cuad([1.9, y(1.7), 1.7], [2.9, y(1.7), 1.7], [2.9, y(2.9), 2.9], [1.9, y(2.9), 2.9], 'vidrio', 0xb9c6cc);
  }

  // Brick chimney with dark cap and satellite dish, first house
  caja(0.3, 1.0, 6.2, 8.3, 1.5, 2.2, 'ladrillo', BR2);
  caja(0.36, 0.94, 8.3, 8.8, 1.56, 2.14, 'metal', 0x4a4643);
  caja(0.22, 1.08, 8.8, 8.9, 1.42, 2.28, 'metal', 0x4a4643);
  caja(0.12, 0.6, 8.0, 8.5, 1.4, 1.5, 'metal', 0x77736f);

  // TV antenna on the second house
  {
    const z = D + 1.2 + (D - 1.2) / 2;
    caja(1.0, 1.05, 8.1, 8.98, z - 0.025, z + 0.025, 'metal', CONC);
    caja(0.7, 1.35, 8.85, 8.89, z - 0.02, z + 0.02, 'metal', CONC);
    caja(0.8, 1.25, 8.65, 8.69, z - 0.02, z + 0.02, 'metal', CONC);
  }

  // Blue water tank between the second and third houses
  caja(3.0, 3.8, 6.6, 7.9, 2 * D - 0.95, 2 * D - 0.15, 'concreto', CONC);
  caja(3.05, 3.75, 7.9, 8.55, 2 * D - 0.9, 2 * D - 0.2, 'liso', 0x2c62a5);
  caja(3.15, 3.65, 8.55, 8.65, 2 * D - 0.8, 2 * D - 0.3, 'liso', 0x2c62a5);

  // Satellite dish on the fourth house
  {
    const z = 3 * D + 1.2 + (D - 1.2) / 2;
    caja(4.2, 4.27, 8.1, 8.5, z - 0.03, z + 0.03, 'metal', CONC);
    caja(3.95, 4.5, 8.4, 8.85, z - 0.09, z - 0.02, 'metal', 0xb5b2ad);
  }

  // Back end wall, inferred
  ventana('fondo', 4.0, 5.3, 3.2, 4.5, 38, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 7.2, 8.5, 3.2, 4.5, 38, {vidrio: VID, marco: OSC, nx: 2});
  ventana('fondo', 4.0, 5.3, 0.8, 2.2, 38, {vidrio: VID, marco: OSC, nx: 2});
}
