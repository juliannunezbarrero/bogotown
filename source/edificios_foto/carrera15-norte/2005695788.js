export const medidas = { ancho: 33.1, fondo: 27.7, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd6, BL2 = 0xcfcdc6, LAD = 0x8c4b36, LAD2 = 0x74392a;
  const MAR = 0x1f1c1b, OSC = 0x3d474b, CLARO = 0xb4bab8, VERDE = 0x4b5f2e, CORT = 0x8f9088;

  // ---------- GROUND FLOOR (brick) ----------
  // recessed base with the upper brick wall slightly overhanging it
  caja(0.75, 11, 0, 1.15, 1.3, 22.8, 'ladrillo', LAD2);
  caja(13.8, 27.4, 0, 1.15, 1.3, 22.8, 'ladrillo', LAD2);
  caja(0.55, 5.4, 1.1, 3.95, 0.8, 22.9, 'ladrillo', LAD);
  caja(5.4, 11, 1.1, 3.95, 1.1, 22.9, 'ladrillo', LAD);
  caja(11, 13.8, 0, 3.95, 2.6, 22.9, 'ladrillo', LAD);
  caja(13.8, 21.2, 1.1, 3.95, 1.1, 22.9, 'ladrillo', LAD);
  caja(21.2, 27.4, 1.1, 3.95, 0.8, 22.9, 'ladrillo', LAD);
  caja(7.2, 27.4, 0, 3.95, 22.8, 27.2, 'ladrillo', LAD);
  // single-storey right extension
  caja(27.4, 33.0, 0, 1.15, 1.05, 14, 'ladrillo', LAD2);
  caja(27.4, 33.05, 1.1, 4.4, 0.8, 14, 'ladrillo', LAD);
  techo(27.7, 32.8, 1.05, 13.8, 4.42, 'concreto', 0x8d8a83);
  caja(27.4, 33.05, 4.4, 4.68, 0.8, 1.05, 'ladrillo', LAD);
  caja(32.8, 33.05, 4.4, 4.68, 1.05, 14, 'ladrillo', LAD);
  caja(27.6, 32.8, 4.4, 4.68, 13.75, 14, 'ladrillo', LAD);
  caja(27.4, 33.05, 4.68, 4.74, 0.76, 1.08, 'ladrillo', LAD2);
  // rear patio walls
  caja(32.8, 33.05, 0, 2.6, 14, 27.4, 'ladrillo', LAD);
  caja(27.3, 33.05, 0, 2.6, 27.1, 27.4, 'ladrillo', LAD);

  // vertical mullion helper on the front
  const barra = (x, y0, y1, p) => caja(x - 0.035, x + 0.035, y0, y1, p - 0.05, p + 0.02, 'metal', MAR);

  const bajos = [
    [0.7, 1.6, 2.1, 3.7, 0.8, []],
    [4.2, 5.1, 2.9, 3.7, 0.8, []],
    [5.75, 6.9, 2.1, 3.7, 1.1, [6.15]],
    [7.3, 10.9, 2.1, 3.7, 1.1, [9.1, 10.5]],
    [15.0, 19.3, 2.1, 3.75, 1.1, [15.5, 18.8]],
    [19.8, 21.0, 2.1, 3.75, 1.1, []],
    [21.5, 27.3, 2.1, 3.75, 0.8, [22.0, 25.55, 25.75, 26.85]],
    [28.0, 32.0, 2.1, 3.75, 0.8, [28.45, 29.6, 29.8, 31.5]]
  ];
  for (const [a, b, y0, y1, p, ms] of bajos) {
    ventana('frente', a, b, y0, y1, p, {vidrio: CORT, marco: MAR, grosor: 0.08});
    for (const m of ms) barra(m, y0, y1, p);
    caja(a - 0.05, b + 0.05, y0 - 0.08, y0, p - 0.08, p + 0.02, 'ladrillo', LAD2);
  }
  // basement grilles
  const rejas = [[1.2, 2.8], [4.3, 5.8], [14.8, 16.4], [19.3, 21.9], [23.2, 25.5], [26.0, 27.3], [28.0, 32.2]];
  for (const [a, b] of rejas) {
    pano('frente', a, b, 0.5, 1.08, 1.28, 'liso', 0x12100f);
    for (let x = a + 0.1; x < b; x += 0.2) pano('frente', x, x + 0.03, 0.5, 1.08, 1.26, 'metal', 0x34302e);
  }
  // planters
  for (const [a, b] of [[4.0, 7.0], [18.3, 22.4], [26.2, 30.4]]) {
    caja(a, b, 0, 0.5, 0.3, 1.32, 'ladrillo', LAD);
    caja(a + 0.12, b - 0.12, 0.48, 0.68, 0.42, 1.2, 'liso', VERDE);
  }

  // ---------- ENTRANCE ----------
  for (let i = 0; i < 3; i++)
    caja(9.6, 13.7, i * 0.15, (i + 1) * 0.15, -1.45 + i * 0.35, 2.7, 'concreto', 0xb9b3a6);
  for (let i = 0; i < 3; i++)
    caja(11, 13.7, 0.45 + i * 0.15, 0.6 + i * 0.15, 0.6 + i * 0.35, 2.7, 'concreto', 0xc6c1b5);
  pano('frente', 11, 13.8, 0.9, 3.35, 2.57, 'metal', MAR);
  ventana('frente', 11.1, 13.7, 0.9, 3.25, 2.55, {vidrio: 0x23292b, marco: MAR, grosor: 0.1});
  for (const x of [11.75, 12.4, 13.05]) barra(x, 0.9, 3.25, 2.55);
  // pillars and flanking low walls
  caja(8.9, 9.55, 0, 3.4, -1.0, -0.3, 'ladrillo', LAD);
  caja(13.75, 14.4, 0, 3.4, -1.0, -0.3, 'ladrillo', LAD);
  caja(8.6, 9.6, 0, 0.75, -1.4, 0.2, 'ladrillo', LAD);
  caja(8.55, 9.65, 0.75, 0.83, -1.45, 0.25, 'ladrillo', LAD2);
  caja(13.7, 14.6, 0, 0.75, -1.4, 0.2, 'ladrillo', LAD);
  caja(13.65, 14.65, 0.75, 0.83, -1.45, 0.25, 'ladrillo', LAD2);
  caja(13.7, 14.05, 0, 1.45, 0.2, 1.4, 'ladrillo', LAD);
  caja(10.7, 11, 0, 1.45, 0.2, 1.4, 'ladrillo', LAD);
  // canopy
  caja(7.1, 14.65, 3.35, 4.02, -1.4, 1.2, 'ladrillo', LAD);
  caja(7.15, 14.6, 3.29, 3.36, -1.35, 2.65, 'liso', BL);
  caja(7.05, 14.7, 4.02, 4.1, -1.45, 1.2, 'ladrillo', LAD2);
  aviso('frente', 9.1, 12.1, 3.42, 3.98, -1.42, 'SANTTA BARBARA 116-56', {fondo: LAD, tinta: 0x241815});
  // globe lamps
  for (const x of [8.75, 14.5]) {
    caja(x - 0.03, x + 0.03, 0.8, 2.75, -1.25, -1.19, 'metal', MAR);
    caja(x - 0.15, x + 0.15, 2.72, 3.02, -1.37, -1.07, 'liso', 0xd6d2c4);
  }

  // ---------- WHITE UPPER STOREYS ----------
  const XI = 0.12, XD = 27.62;
  caja(XI, XD, 3.9, 13.1, 0.85, 23, 'concreto', BL);
  caja(7.0, XD, 3.9, 13.1, 22.9, 27.3, 'concreto', BL);
  // projecting bays left and right of the recessed centre
  caja(XI, 7.42, 3.9, 12.1, 0.3, 0.9, 'concreto', BL);
  caja(19.57, XD, 3.9, 12.1, 0.3, 0.9, 'concreto', BL);
  // continuous top band and parapet
  caja(0.02, 27.72, 12.08, 13.5, 0, 0.3, 'concreto', BL);
  caja(0.02, 27.72, 12.08, 13.12, 0.28, 0.9, 'concreto', BL);
  caja(0.02, 0.3, 12.08, 13.5, 0.3, 23, 'concreto', BL);
  caja(27.44, 27.72, 12.08, 13.5, 0.3, 27.35, 'concreto', BL);
  caja(0.3, 7.0, 12.5, 13.5, 22.75, 23.03, 'concreto', BL);
  caja(7.0, 7.28, 12.5, 13.5, 22.8, 27.35, 'concreto', BL);
  caja(7.0, 27.72, 12.5, 13.5, 27.1, 27.38, 'concreto', BL);
  techo(0.3, 27.44, 0.3, 22.75, 13.13, 'concreto', 0x99958c);

  const filas = [[5.1, 6.65], [7.85, 9.35], [10.55, 12.02]];
  // a, b, plane, narrow left pane, narrow right pane
  const vanos = [
    [XI, 2.9, 0.3, 0, 1],
    [4.1, 7.38, 0.3, 1, 0],
    [7.5, 12.2, 0.85, 1, 1],
    [14.6, 19.5, 0.85, 1, 1],
    [19.62, 22.9, 0.3, 0, 1],
    [24.25, XD, 0.3, 1, 0]
  ];
  filas.forEach(([y0, y1], f) => {
    vanos.forEach(([a, b, p, ni, nd], k) => {
      const v = f === 1 ? CLARO : (f === 0 ? (k < 3 ? 0xa3aaa8 : OSC) : (k < 3 ? 0x4f6062 : 0x454a4c));
      ventana('frente', a, b, y0, y1, p, {vidrio: v, marco: MAR, grosor: 0.08});
      const i0 = a + (ni ? 0.55 : 0), i1 = b - (nd ? 0.55 : 0);
      if (ni) barra(i0, y0, y1, p);
      if (nd) barra(i1, y0, y1, p);
      const c = (i0 + i1) / 2;
      caja(c - 0.015, c + 0.015, y0, y1, p - 0.03, p + 0.02, 'metal', 0x4a4644);
      // dark sill
      caja(a, b, y0 - 0.07, y0, p - 0.1, p + 0.02, 'metal', 0x3a302c);
      // security bars on the first upper storey, right half
      if (f === 0 && k >= 3) {
        for (let x = a + 0.2; x < b - 0.1; x += 0.2)
          caja(x - 0.01, x + 0.01, y0 + 0.05, y1 - 0.05, p - 0.05, p + 0.01, 'metal', 0xaaa79f);
        for (const y of [y0 + 0.35, y1 - 0.35])
          caja(a + 0.08, b - 0.08, y - 0.01, y + 0.01, p - 0.055, p + 0.01, 'metal', 0xaaa79f);
      }
    });
    // corner windows returning along the sides
    const vc = f === 1 ? CLARO : OSC;
    ventana('izq', 0.32, 1.9, y0, y1, XI, {vidrio: vc, marco: MAR});
    ventana('der', 0.32, 1.6, y0, y1, XD, {vidrio: vc, marco: MAR});
    // side facades
    for (const [a, b] of [[4.2, 7.2], [9, 12], [14, 16], [18, 21.4]]) {
      ventana('izq', a, b, y0, y1, XI, {vidrio: vc, marco: MAR, nx: 3});
      caja(XI - 0.08, XI + 0.02, y0 - 0.07, y0, a, b, 'metal', 0x3a302c);
    }
    for (const [a, b] of [[4, 6.4], [8.4, 10.2], [12.4, 15.4], [18, 20], [22.4, 25.6]]) {
      ventana('der', a, b, y0, y1, XD, {vidrio: vc, marco: MAR, nx: 3});
      caja(XD - 0.02, XD + 0.08, y0 - 0.07, y0, a, b, 'metal', 0x3a302c);
    }
    // back
    ventana('fondo', 1.2, 5.6, y0, y1, 23, {vidrio: vc, marco: MAR, nx: 3});
    for (const [a, b] of [[8, 11.4], [12.8, 15.2], [16.6, 20], [21.4, 26.4]])
      ventana('fondo', a, b, y0, y1, 27.3, {vidrio: vc, marco: MAR, nx: 3});
  });
  // ground floor windows: left side and back
  for (const [a, b] of [[2.5, 5.5], [8, 11], [14, 17], [19, 21.5]])
    ventana('izq', a, b, 2.1, 3.7, 0.55, {vidrio: CORT, marco: MAR, nx: 3});
  for (const [a, b] of [[8.5, 11.5], [14, 17], [20, 25]])
    ventana('fondo', a, b, 1.6, 3.4, 27.2, {vidrio: CORT, marco: MAR, nx: 3});

  // ---------- PENTHOUSE AND ROOF ----------
  // set-back volume with a gable rising to the right
  const zf = 4.2, zb = 21.5, xa = 4.5, xm = 20, xb = 27.2;
  const ya = 15.2, ym = 17.7, yb = 16.0;
  caja(xa, xb, 13.05, ya, zf, zb, 'concreto', BL);
  for (const z of [zf, zb]) {
    cuad([xa, ya, z], [xm, ya, z], [xm, ym, z], [xa, ya, z], 'concreto', BL);
    cuad([xm, ya, z], [xb, ya, z], [xb, yb, z], [xm, ym, z], 'concreto', BL);
  }
  cuad([xb, ya, zf], [xb, ya, zb], [xb, yb, zb], [xb, yb, zf], 'concreto', BL);
  cuad([xa, ya, zf], [xm, ym, zf], [xm, ym, zb], [xa, ya, zb], 'liso', 0x8a7468);
  cuad([xm, ym, zf], [xb, yb, zf], [xb, yb, zb], [xm, ym, zb], 'liso', 0x8a7468);
  ventana('frente', 5.0, 7.7, 13.6, 14.5, zf, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('frente', 8.9, 11.2, 13.6, 14.5, zf, {vidrio: OSC, marco: MAR, nx: 3});
  for (const [a, b] of [[6, 10], [12.5, 18]]) {
    ventana('der', a, b, 13.6, 14.9, xb, {vidrio: OSC, marco: MAR, nx: 4});
    ventana('izq', a, b, 13.6, 14.8, xa, {vidrio: OSC, marco: MAR, nx: 4});
  }
  ventana('fondo', 7, 14, 13.4, 14.9, zb, {vidrio: OSC, marco: MAR, nx: 5});
  ventana('fondo', 16, 25, 13.4, 14.9, zb, {vidrio: OSC, marco: MAR, nx: 6});

  // glazed gallery along the front terrace
  const g0 = 11.5, g1 = 27.2;
  caja(g0, g1, 13.05, 15.0, 1.2, zf + 0.05, 'metal', 0x4a4642);
  ventana('frente', g0, g1, 13.5, 14.95, 1.2, {vidrio: 0x59666a, marco: MAR, nx: 13, grosor: 0.08});
  ventana('der', 1.25, zf, 13.5, 14.95, g1, {vidrio: 0x59666a, marco: MAR, nx: 3});
  ventana('izq', 1.25, zf, 13.5, 14.95, g0, {vidrio: 0x59666a, marco: MAR, nx: 3});
  // slanted translucent awning with dark ribs
  inclinado(g0 - 0.15, g1 + 0.2, 14.92, 0.35, 15.55, zf + 0.02, 'liso', 0xc3b797);
  caja(g0 - 0.15, g1 + 0.2, 14.86, 14.93, 0.33, 0.39, 'metal', MAR);
  for (let i = 0; i <= 13; i++) {
    const x = g0 + (g1 - g0) * i / 13;
    inclinado(x - 0.035, x + 0.035, 14.95, 0.33, 15.58, zf + 0.02, 'metal', MAR);
    // rafters carrying the awning from the glazing
    caja(x - 0.03, x + 0.03, 14.84, 14.92, 0.36, 1.25, 'metal', MAR);
  }
  // posts at the open right end of the pergola
  for (const x of [21.5, 23.4, 25.3, 27.15])
    caja(x - 0.04, x + 0.04, 13.1, 14.9, 0.4, 0.48, 'metal', MAR);

  // chimney
  caja(12.7, 15.1, 15.1, 17.6, 5, 6.6, 'concreto', BL2);
  caja(12.9, 14.9, 17.05, 17.4, 4.97, 5.05, 'liso', 0x35322f);
  caja(12.6, 15.2, 17.6, 17.75, 4.9, 6.7, 'concreto', BL);
  caja(14.7, 14.86, 17.7, 18.3, 5.6, 5.76, 'metal', 0x77736d);
  caja(14.62, 14.94, 18.25, 18.35, 5.52, 5.84, 'metal', 0x5c5854);
}
