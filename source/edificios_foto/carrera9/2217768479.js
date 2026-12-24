export const medidas = { ancho: 12.5, fondo: 6.7, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xf0eee6, CREMA = 0xe3d9b4, VERDE = 0x3f8f4a, TEJA = 0x6f7072,
        TEJA2 = 0x85868a, ALERO = 0x6a5f45, OCRE = 0xa8925a, VID = 0x46545c,
        ZOCALO = 0x8d877b, TERRA = 0xa8583c;
  // walls
  const xi = 1.6, xd = 11.7, zf = 1.75, zb = 6.55, yb = 4.41;
  // roof
  const ri = 0.8, rd = 12.4, xc = 6.8, yr = 5.9, ye = 4.35, r0 = 1.5, r1 = 6.68, g = 0.14;
  const top = x => x < xc ? yr - (yr - ye) * (xc - x) / (xc - ri)
                          : yr - (yr - ye) * (x - xc) / (rd - xc);

  // main volume
  caja(xi, xd, 0, yb, zf, zb, 'liso', BLANCO);
  // plinth
  caja(xi - 0.03, xd + 0.03, 0, 0.35, zf - 0.03, zb + 0.03, 'concreto', ZOCALO);

  // blank gables, front and back
  for (const z of [zf, zb]) {
    cuad([xi, yb, z], [xc, yb, z], [xc, yr - g, z], [xi, top(xi) - g, z], 'liso', BLANCO);
    cuad([xc, yb, z], [xd, yb, z], [xd, top(xd) - g, z], [xc, yr - g, z], 'liso', BLANCO);
  }

  // two roof slopes with real thickness, along with their ribs
  for (const e of [ri, rd]) {
    cuad([e, ye, r0], [xc, yr, r0], [xc, yr, r1], [e, ye, r1], 'concreto', TEJA);
    cuad([e, ye - g, r0], [xc, yr - g, r0], [xc, yr - g, r1], [e, ye - g, r1], 'liso', OCRE);
    for (const z of [r0, r1])
      cuad([e, ye - g, z], [xc, yr - g, z], [xc, yr, z], [e, ye, z], 'liso', ALERO);
    cuad([e, ye - g, r0], [e, ye - g, r1], [e, ye, r1], [e, ye, r0], 'liso', ALERO);

    const n = 20, paso = (r1 - r0) / n, h = 0.045;
    for (let i = 0; i < n; i++) {
      const a = r0 + i * paso + 0.05, m = a + 0.07, b = a + 0.14;
      cuad([e, ye, a], [xc, yr, a], [xc, yr + h, m], [e, ye + h, m], 'concreto', TEJA2);
      cuad([e, ye + h, m], [xc, yr + h, m], [xc, yr, b], [e, ye, b], 'concreto', TEJA);
    }
    // horizontal overlaps between roofing sheets
    for (let k = 1; k < 4; k++) {
      const x = e + (xc - e) * k / 4, y = top(x);
      caja(x - 0.03, x + 0.03, y - 0.05, y + 0.05, r0 + 0.01, r1 - 0.01, 'concreto', 0x5d5e61);
    }
  }
  // ridge cap and terracotta end tile
  caja(xc - 0.13, xc + 0.13, yr - 0.07, yr + 0.07, r0, r1, 'concreto', 0x626366);
  caja(xc - 0.2, xc + 0.16, yr - 0.09, yr + 0.1, r0 + 0.12, r0 + 0.5, 'ladrillo', TERRA);

  // boxed eaves with green trim
  const y0 = 3.98, y1 = 4.2;
  caja(0.9, xi, y0, y1, zf, zb, 'liso', OCRE);
  caja(xd, 12.3, y0, y1, zf, zb, 'liso', CREMA);
  for (const z of [zf, zb]) {
    cuad([0.9, y1, z], [xi, y1, z], [xi, top(xi) - g, z], [0.9, top(0.9) - g, z], 'liso', OCRE);
    cuad([xd, y1, z], [12.3, y1, z], [12.3, top(12.3) - g, z], [xd, top(xd) - g, z], 'liso', CREMA);
  }
  caja(0.9, xi, y0 - 0.06, y0 + 0.02, zf - 0.04, zf + 0.06, 'liso', VERDE);
  caja(xd, 12.3, y0 - 0.06, y0 + 0.02, zf - 0.04, zf + 0.06, 'liso', VERDE);
  // green corner trim, left
  caja(xi - 0.09, xi + 0.02, 0, y0, zf - 0.03, zf + 0.09, 'liso', VERDE);

  // gutters
  caja(0.74, 0.9, 4.16, 4.3, r0, r1, 'metal', VERDE);
  caja(12.3, 12.46, 4.16, 4.3, r0, r1, 'metal', VERDE);
  // downpipes, joined to the gutters under the eaves
  caja(0.8, xi, 3.86, 3.95, 6.38, 6.47, 'metal', VERDE);
  caja(0.8, 0.89, 3.86, 4.2, 6.38, 6.47, 'metal', VERDE);
  caja(xi - 0.09, xi, 0, 3.95, 6.38, 6.47, 'metal', VERDE);
  caja(xd, 12.4, 3.86, 3.95, 6.38, 6.47, 'metal', VERDE);
  caja(12.31, 12.4, 3.86, 4.2, 6.38, 6.47, 'metal', VERDE);
  caja(xd, xd + 0.09, 0, 3.95, 6.38, 6.47, 'metal', VERDE);

  // front: blank gable above; inferred low windows behind the hedge
  const op = { vidrio: VID, marco: VERDE, nx: 3, ny: 1 };
  for (const a of [2.6, 5.6, 8.6]) {
    ventana('frente', a, a + 2.1, 0.95, 2.35, zf, op);
    caja(a - 0.08, a + 2.18, 0.85, 0.95, zf - 0.1, zf, 'concreto', 0xcfc8b8);
  }

  // right side: high window band visible under the eave
  ventana('der', 2.3, 4.0, 2.75, 3.75, xd, { vidrio: VID, marco: 0xe8e4d8, nx: 3, ny: 1 });
  ventana('der', 4.4, 6.1, 2.75, 3.75, xd, { vidrio: VID, marco: 0xe8e4d8, nx: 3, ny: 1 });
  ventana('der', 2.3, 4.0, 0.95, 2.2, xd, { vidrio: VID, marco: 0xe8e4d8, nx: 3, ny: 1 });
  caja(xd, xd + 0.06, 0, 2.2, 4.75, 5.7, 'liso', VERDE);
  caja(xd, xd + 0.3, 0, 0.14, 4.6, 5.85, 'concreto', ZOCALO);

  // left side
  ventana('izq', 2.4, 3.8, 2.75, 3.75, xi, { vidrio: VID, marco: 0xe8e4d8, nx: 2, ny: 1 });
  ventana('izq', 4.5, 5.9, 2.75, 3.75, xi, { vidrio: VID, marco: 0xe8e4d8, nx: 2, ny: 1 });
  ventana('izq', 4.5, 5.9, 0.95, 2.2, xi, { vidrio: VID, marco: 0xe8e4d8, nx: 2, ny: 1 });

  // back
  for (const a of [2.6, 8.7]) {
    ventana('fondo', a, a + 1.9, 0.95, 2.3, zb, { vidrio: VID, marco: 0xe8e4d8, nx: 2, ny: 1 });
  }
  caja(6.2, 7.2, 0, 2.2, zb, zb + 0.06, 'liso', VERDE);
}
