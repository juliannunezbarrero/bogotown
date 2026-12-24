export const medidas = { ancho: 12, fondo: 24, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674b, BR2 = 0x9c5c43, AZUL = 0x27306e, BLANCO = 0xd9d9d4;
  const TEJA = 0x8d9090, TEJA2 = 0x777b7c, VID = 0x4a545c, MARCO = 0xc4c5c0;
  const F = 0.05, B = 23.9;            // front and back wall planes of the side blocks
  const X0 = 0.1, X1 = 11.9;           // outer side walls
  const A = 4.5, C = 7.5;              // edges of the central recess
  const RF = 1.5, RB = 22.4;           // recessed wall planes
  const BASE = 7.0, EAVE = 7.35, PEAK = 8.95;

  // ---- main volumes ----
  caja(X0, A, 0, BASE, F, B, 'ladrillo', BR);
  caja(C, X1, 0, BASE, F, B, 'ladrillo', BR);
  caja(A, C, 0, 7.05, RF, RB, 'ladrillo', BR2);
  caja(A, C, 7.0, 7.7, 3, 20.9, 'ladrillo', BR2);

  // ---- side blocks: gables and single-pitch roofs rising to the centre ----
  const blocks = [[X0, A, 0, A + 0.08], [X1, C, 12, C - 0.08]];
  blocks.forEach(([xo, xi, ro, ri], k) => {
    for (const z of [F, B]) {
      cuad([xo, BASE, z], [xi, BASE, z], [xi, PEAK, z], [xo, EAVE, z], 'ladrillo', BR);
    }
    pano(k === 0 ? 'izq' : 'der', F, B, BASE, EAVE, xo, 'ladrillo', BR);
    pano(k === 0 ? 'der' : 'izq', F, B, BASE, PEAK, xi, 'ladrillo', BR2);

    // corrugated sheets
    const n = 48, zA = -0.12, zB = 24, d = (zB - zA) / n;
    const yo = EAVE + 0.03, yi = PEAK + 0.07;
    for (let i = 0; i < n; i++) {
      const a = zA + i * d, b = a + d;
      cuad([ro, yo, a], [ri, yi, a], [ri, yi, b], [ro, yo, b], 'liso', i % 2 ? TEJA : TEJA2);
    }
    // sloping fascias
    const fas = k === 0 ? AZUL : 0x4d5360;
    for (const z of [zA, zB]) {
      cuad([ro, yo - 0.15, z], [ri, yi - 0.15, z], [ri, yi, z], [ro, yo, z], 'liso', fas);
    }
    cuad([ro, yo - 0.15, zA], [ri, yi - 0.15, zA], [ri, yi - 0.15, F], [ro, yo - 0.15, F], 'liso', fas);
    // ridge edge
    cuad([ri, yi - 0.15, zA], [ri, yi - 0.15, zB], [ri, yi, zB], [ri, yi, zA], 'liso', AZUL);

    // eave gutter along the side
    const g0 = k === 0 ? 0 : X1 - 0.02, g1 = k === 0 ? X0 + 0.02 : 12;
    caja(g0, g1, EAVE - 0.14, EAVE + 0.01, 0, 24, 'metal', 0xb9bbb8);

    // blue bands at the floor levels, front, back and sides
    const bx0 = Math.min(xo, xi), bx1 = Math.max(xo, xi);
    for (const y of [2.4, 4.75]) {
      caja(bx0, bx1, y, y + 0.13, F - 0.03, F + 0.02, 'liso', AZUL);
      caja(bx0, bx1, y, y + 0.13, B - 0.02, B + 0.03, 'liso', AZUL);
      const s0 = k === 0 ? X0 - 0.03 : X1 - 0.02;
      caja(s0, s0 + 0.05, y, y + 0.13, F, B, 'liso', AZUL);
    }

    // white downpipes on the outer corners
    const p0 = k === 0 ? X0 : X1 - 0.09;
    caja(p0, p0 + 0.09, 0, EAVE, F - 0.09, F + 0.01, 'liso', BLANCO);
    caja(p0, p0 + 0.09, 0, EAVE, B - 0.01, B + 0.09, 'liso', BLANCO);

    // side windows, three storeys, mirrored front and rear flats
    const cara = k === 0 ? 'izq' : 'der';
    for (const y of [0.75, 3.1, 5.5]) {
      for (const z of [2.0, 5.2, 8.7, 14.0, 17.5, 20.7]) {
        ventana(cara, z, z + 1.25, y, y + 1.3, xo, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
      }
    }
  });

  // ---- central recessed bay, front and back ----
  const bays = [['frente', RF, -1], ['fondo', RB, 1]];
  for (const [cara, p, s] of bays) {
    const box = (x0, x1, y0, y1, out, inn, mat, col) => {
      const a = p + s * out, b = p - s * inn;
      caja(x0, x1, y0, y1, Math.min(a, b), Math.max(a, b), mat, col);
    };
    for (const y of [2.4, 4.75]) box(A, C, y, y + 0.13, 0.03, 0.02, 'liso', AZUL);

    for (const y of [0.75, 3.1, 5.5]) {
      for (const x of [4.85, 6.4]) {
        ventana(cara, x, x + 0.72, y, y + 1.35, p, { vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2, ny: 1 });
        box(x - 0.05, x + 0.77, y - 0.08, y, 0.09, 0.02, 'concreto', 0xa99a8c);
      }
    }
    // white security grille on the first-floor left window
    if (s < 0) {
      for (let i = 0; i <= 5; i++) {
        const x = 4.86 + i * 0.134;
        box(x, x + 0.025, 3.1, 4.45, 0.09, 0.01, 'metal', BLANCO);
      }
      for (const y of [3.4, 3.8, 4.15]) box(4.86, 5.56, y, y + 0.025, 0.09, 0.01, 'metal', BLANCO);
    }

    // entrance door
    box(5.64, 6.34, 0, 2.15, 0.05, 0.02, 'metal', AZUL);
    pano(cara, 5.74, 6.24, 1.1, 2.0, p + s * 0.06, 'vidrio', VID);
    box(5.6, 6.38, 2.15, 2.23, 0.35, 0.02, 'concreto', 0xa7a199);

    // downpipe in the recess corner
    box(4.5, 4.59, 0, 7.05, 0.09, 0.01, 'liso', BLANCO);

    // two stepped tiers of pale corrugated tile
    const n = 20, w = (C - A) / n;
    const zMid = 11.95;
    const e1 = p + s * 0.4, b1 = p - s * 1.5;
    const e2 = b1 + s * 0.3;
    for (let i = 0; i < n; i++) {
      const x0 = A + i * w, x1 = x0 + w;
      const col = i % 2 ? 0xd3d5d4 : 0x969b9f;
      const h = i % 2 ? 0.05 : 0;
      cuad([x0, 7.03 + h, e1], [x1, 7.03 + h, e1], [x1, 7.42 + h, b1], [x0, 7.42 + h, b1], 'liso', col);
      cuad([x0, 7.68 + h, e2], [x1, 7.68 + h, e2], [x1, 8.25 + h, zMid], [x0, 8.25 + h, zMid], 'liso', col);
      // scalloped tile ends
      cuad([x0, 6.95, e1], [x1, 6.95, e1], [x1, 7.03 + h, e1], [x0, 7.03 + h, e1], 'liso', col);
      cuad([x0, 7.6, e2], [x1, 7.6, e2], [x1, 7.68 + h, e2], [x0, 7.68 + h, e2], 'liso', col);
    }
    // eave soffits and the blue trim below the upper tier
    cuad([A, 6.95, e1], [C, 6.95, e1], [C, 6.95, p], [A, 6.95, p], 'liso', 0x6b6f73);
    cuad([A, 7.6, e2], [C, 7.6, e2], [C, 7.6, b1], [A, 7.6, b1], 'liso', 0x6b6f73);
    const t0 = b1 + s * 0.03, t1 = b1 - s * 0.02;
    caja(A, C, 7.48, 7.6, Math.min(t0, t1), Math.max(t0, t1), 'liso', AZUL);
  }
}
