export const medidas = { ancho: 10.0, fondo: 18.3, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 18.3, H = 7.4;
  const NEGRO = 0x17181c, NEGRO2 = 0x202228, PARAPETO = 0x23262e, JUNTA = 0x101115;
  const VID = 0x39424a, VID2 = 0x2b3238, MARCO = 0x0e0f12;
  const MURO = 0xb9b6ae, ROJO = 0xc9303c, BEIGE = 0xb7a58c, BLANCO = 0xf2f2ee;
  const R = 0.55; // depth of the recessed glazing

  // ---- Main volume ----
  caja(0, W, 0, 6.6, R, D, 'concreto', MURO);
  techo(0.2, W - 0.2, 0.6, D - 0.2, 6.62, 'concreto', 0x77756f);

  // Side and rear parapets
  caja(0, 0.2, 6.6, 7.0, 0.4, D, 'concreto', MURO);
  caja(W - 0.2, W, 6.6, 7.0, 0.4, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 6.6, 7.0, D - 0.2, D, 'concreto', MURO);
  caja(0, 0.24, 7.0, 7.05, 0.4, D, 'metal', 0x55585c);
  caja(W - 0.24, W, 7.0, 7.05, 0.4, D, 'metal', 0x55585c);
  caja(0.24, W - 0.24, 7.0, 7.05, D - 0.24, D, 'metal', 0x55585c);

  // Black lining behind the glazing
  pano('frente', 0, W, 0, 5.9, R - 0.01, 'liso', NEGRO);

  // ---- Black portal frame ----
  const pilares = [[0, 0.35], [3.05, 3.5], [5.9, 6.4], [9.4, W]];
  for (const [a, b] of pilares) caja(a, b, 0, 5.9, 0, R, 'liso', NEGRO);
  // Slim raised fins on the outer pillars
  caja(0, 0.12, 0, 5.85, -0.06, 0, 'liso', NEGRO2);
  caja(W - 0.14, W, 0, 5.85, -0.06, 0, 'liso', NEGRO2);

  // Sign band between storeys
  caja(0, W, 2.85, 3.7, -0.08, R, 'liso', NEGRO);
  caja(0, W, 3.68, 3.74, -0.11, 0.1, 'metal', NEGRO2);
  caja(0, W, 2.81, 2.87, -0.11, 0.1, 'metal', NEGRO2);

  // Lintel above the upper windows
  caja(0, W, 5.5, 5.9, 0.03, R, 'liso', NEGRO2);

  // Large projecting smooth parapet
  caja(0, W, 5.88, H - 0.05, -0.32, 0.4, 'liso', PARAPETO);
  caja(0, W, H - 0.05, H, -0.35, 0.43, 'metal', NEGRO2);
  caja(0, W, 5.84, 5.9, -0.34, 0.1, 'metal', JUNTA);
  for (const x of [3.3, 6.65]) {
    pano('frente', x - 0.01, x + 0.01, 5.9, H - 0.05, -0.325, 'liso', JUNTA);
  }
  // Small downlights under the parapet
  for (const x of [1.9, 4.7, 7.9]) {
    caja(x - 0.11, x + 0.11, 5.79, 5.85, -0.2, -0.1, 'liso', 0xf4f1e2);
  }

  // ---- Entrance platform ----
  caja(0.35, 9.7, 0, 0.12, -0.7, R, 'concreto', BEIGE);
  caja(0.35, 9.4, 0.12, 0.2, -0.05, R, 'concreto', 0xc2b19a);

  // ---- Upper showroom windows ----
  const op = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06 };
  const G = R - 0.02;
  ventana('frente', 0.35, 3.05, 3.72, 5.5, G, { ...op, nx: 2, ny: 1 });
  ventana('frente', 3.5, 5.9, 3.72, 5.5, G, { ...op, nx: 1, ny: 1 });
  ventana('frente', 6.4, 9.4, 3.72, 5.5, G, { ...op, nx: 2, ny: 1 });

  // Fashion poster in the central window: pale backdrop and seated dark figure
  const P = G - 0.065, F = P - 0.012;
  pano('frente', 3.62, 5.8, 3.8, 5.43, P, 'liso', 0xb4b7b9);
  const fig = (pts, c) => cuad(
    [pts[0][0], pts[0][1], F], [pts[1][0], pts[1][1], F],
    [pts[2][0], pts[2][1], F], [pts[3][0], pts[3][1], F], 'liso', c);
  fig([[4.45, 4.35], [4.98, 4.35], [4.88, 4.98], [4.58, 4.98]], 0x1b1b1f);
  fig([[4.63, 4.96], [4.84, 4.96], [4.82, 5.24], [4.65, 5.24]], 0x6d4b3c);
  fig([[4.6, 5.14], [4.87, 5.14], [4.82, 5.31], [4.66, 5.31]], 0x241a18);
  fig([[4.2, 3.82], [4.5, 3.82], [4.9, 4.5], [4.55, 4.5]], 0x1b1b1f);
  fig([[4.75, 4.42], [5.02, 4.55], [5.4, 3.95], [5.14, 3.82]], 0x1b1b1f);
  fig([[4.0, 3.82], [4.42, 3.82], [4.36, 4.2], [4.15, 4.24]], 0x252429);

  // Curtain and SALE sign in the right window
  for (let i = 0; i < 5; i++) {
    const x = 8.75 + i * 0.115;
    pano('frente', x, x + 0.115, 3.79, 5.43, P, 'liso', i % 2 ? 0xaaa79f : 0xc3c0b8);
  }
  aviso('frente', 8.08, 8.86, 3.79, 4.35, F, 'SALE', { fondo: ROJO, tinta: 0xffffff });

  // ---- Ground floor shopfronts ----
  const pb = { vidrio: VID2, marco: MARCO, grosor: 0.07, saliente: 0.06 };
  // Left: display window over a low plinth
  caja(0.35, 3.05, 0.2, 0.36, 0.3, R, 'liso', NEGRO2);
  ventana('frente', 0.35, 3.05, 0.36, 2.82, G, { ...pb, nx: 2, ny: 1 });
  aviso('frente', 2.55, 2.86, 0.95, 2.6, P, 'SALE', { fondo: ROJO, tinta: 0xffffff });
  // Centre: glazed bay
  ventana('frente', 3.5, 5.9, 0.2, 2.82, G, { ...pb, nx: 2, ny: 1 });
  // Right: wide entrance with transom
  ventana('frente', 6.4, 9.4, 0.2, 2.45, G, { ...pb, nx: 3, ny: 1 });
  ventana('frente', 6.4, 9.4, 2.45, 2.82, G, { ...pb, nx: 3, ny: 1 });
  // Door handles
  for (const x of [7.75, 8.05]) {
    caja(x - 0.02, x + 0.02, 0.95, 1.6, G - 0.1, G, 'metal', 0xb9bcc0);
  }

  // ---- Main sign ----
  aviso('frente', 1.5, 7.95, 2.92, 3.64, -0.095, 'FREE SPIRIT', { fondo: NEGRO, tinta: BLANCO });

  // ---- Sides: black return of the facade, blank party walls ----
  pano('izq', R, 1.1, 0, 6.6, -0.0, 'liso', NEGRO);
  pano('der', R, 1.1, 0, 6.6, W, 'liso', NEGRO);

  // ---- Rear facade (inferred) ----
  rejilla(0.6, W - 0.6, 3.9, 5.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: VID, marco: 0x33363a, saliente: 0, nx: 2, ny: 1 });
  }, { margenX: 0.45, margenY: 0.1 });
  ventana('fondo', 1.1, 3.1, 1.1, 2.4, D, { vidrio: VID, marco: 0x33363a, saliente: 0, nx: 2, ny: 1 });
  ventana('fondo', 6.9, 8.9, 1.1, 2.4, D, { vidrio: VID, marco: 0x33363a, saliente: 0, nx: 2, ny: 1 });
  pano('fondo', 4.5, 5.5, 0, 2.2, D, 'metal', 0x4a4d50);

  // ---- Roof: skylights and equipment, below parapet height ----
  for (const z of [5, 9.2]) {
    caja(3.6, 6.4, 6.6, 6.8, z, z + 1.8, 'metal', 0x5a5d60);
    techo(3.7, 6.3, z + 0.1, z + 1.7, 6.815, 'vidrio', 0x55636c);
  }
  caja(7.2, 8.4, 6.6, 7.25, 13.4, 14.3, 'metal', 0xa9acad);
  caja(1.6, 2.6, 6.6, 7.2, 14.2, 15.0, 'metal', 0xa9acad);
}
