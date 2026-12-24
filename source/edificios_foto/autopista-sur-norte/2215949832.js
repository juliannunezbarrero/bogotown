// Interpretation: the graffiti wall and the electrical gantry stand about 11 m from the camera, well in
// front of the 52 m facade distance, so they are left out. The building modelled is the
// brick one behind them, with recessed window strips. Its lower floors, back and right side are
// hidden in the photos and are inferred. Heights are estimated from the photo scale.
export const medidas = { ancho: 23.3, fondo: 10.0, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8705a, BRICK2 = 0x96624e, CONC = 0xb4aea4, DARK = 0x77706a;
  const GLASS = 0x59666d, FRAME = 0xa7aaa8, ROOF = 0x7d8672;
  const L = 5, M = 9.5, R = 23.2, B = 9.9, H = 12.4;

  // --- Main volumes ---
  caja(M, R, 0, H, 0.6, B, 'ladrillo', BRICK2);
  caja(L, M, 0, H, 2.5, B, 'ladrillo', BRICK2);
  // lower stepped wing on the left
  caja(0.1, L, 0, 9, 1.5, B, 'ladrillo', BRICK);
  caja(0.1, 2.4, 9, 9.5, 1.5, 1.75, 'ladrillo', BRICK);
  caja(2.4, L, 9, 10.2, 1.5, 1.75, 'ladrillo', BRICK);
  caja(0.1, 0.35, 9, 9.5, 1.75, B, 'ladrillo', BRICK);
  caja(0.35, L, 9, 9.5, B - 0.25, B, 'ladrillo', BRICK);
  techo(0.35, L, 1.75, B - 0.25, 9.03, 'concreto', 0x8f8c86);

  // --- Continuous brick bands of the main facade ---
  const bands = [[0, 0.6], [2.6, 3.8], [5.6, 6.8], [8.6, 9.8], [11.1, H]];
  bands.forEach(([a, b], i) => {
    if (i === 0) {
      caja(M, 15.2, a, b, 0, 0.6, 'concreto', CONC);
      caja(17.2, R, a, b, 0, 0.6, 'concreto', CONC);
    } else {
      caja(L, R, a, b, 0, 0.6, 'ladrillo', BRICK);
      caja(L, L + 0.3, a, b, 0.6, 2.5, 'ladrillo', BRICK);
      // thin concrete slab edge under each band
      caja(L, R, a - 0.14, a, 0.04, 0.6, 'concreto', CONC);
    }
  });

  // --- Open corner terraces on the left ---
  [2.75, 5.75, 8.75, 12.1].forEach((y) => {
    caja(L + 0.3, M, y, y + 0.28, 0.6, 2.5, 'concreto', CONC);
  });
  caja(L, M, 0, 0.12, 0, 2.5, 'concreto', DARK);
  const gaps = [[0, 2.46], [3.8, 5.46], [6.8, 8.46], [9.8, 10.96]];
  gaps.forEach(([a, b], f) => {
    caja(L + 0.05, L + 0.45, a, b, 0.1, 0.5, 'concreto', CONC);
    caja(M - 0.3, M + 0.1, a, b, 0.08, 0.6, 'concreto', CONC);
    const y0 = f === 0 ? 0.15 : f * 3 + 0.1;
    const y1 = f * 3 + 2.35;
    ventana('frente', L + 0.5, L + 2.3, y0 + 0.75, y1, 2.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    ventana('frente', L + 2.6, M - 0.35, y0, y1, 2.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
  });

  // --- Recessed window strips, four structural bays ---
  const bay = (R - M) / 4;
  const strips = [[0.6, 2.46], [3.8, 5.46], [6.8, 8.46], [9.8, 10.96]];
  strips.forEach(([a, b], f) => {
    for (let i = 0; i < 4; i++) {
      const x0 = M + i * bay + (i === 0 ? 0.15 : 0.22);
      const x1 = M + (i + 1) * bay - (i === 3 ? 0.4 : 0.22);
      if (f === 0 && i === 1) {
        // side light next to the entrance
        ventana('frente', x0, 15.1, a, b, 0.6, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      } else if (f === 0 && i === 2) {
        ventana('frente', 17.3, x1, a, b, 0.6, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      } else {
        ventana('frente', x0, x1, a, b, 0.6, {vidrio: GLASS, marco: FRAME, nx: 4, ny: 2});
      }
      if (i > 0 && !(f === 0 && i === 2)) {
        const c = M + i * bay;
        caja(c - 0.17, c + 0.17, a, b, 0.12, 0.6, 'concreto', CONC);
      }
    }
    caja(R - 0.35, R, a, b, 0, 0.6, 'ladrillo', BRICK);
  });

  // --- Entrance (inferred) ---
  ventana('frente', 15.3, 17.1, 0.02, 2.4, 0.6, {vidrio: 0x3f4a50, marco: 0x55585a, nx: 2, ny: 1});
  caja(15.0, 17.4, 2.46, 2.6, -0.7, 0.04, 'concreto', CONC);

  // --- Left wing: front ---
  for (let f = 0; f < 3; f++) {
    const y = f * 3;
    ventana('frente', 0.7, 2.3, y + 0.95, y + 2.35, 1.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    ventana('frente', 2.8, 4.5, y + 0.95, y + 2.35, 1.5, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    caja(0.1, L, y + 2.6, y + 2.8, 1.38, 1.5, 'concreto', CONC);
  }

  // --- Left side ---
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 3; i++) {
      const z = 2.3 + i * 2.6;
      ventana('izq', z, z + 1.6, f * 3 + 0.95, f * 3 + 2.35, 0.1, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }
  }
  ventana('izq', 3.2, 5.4, 9.9, 11.1, L, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('izq', 6.4, 8.6, 9.9, 11.1, L, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});

  // --- Right side: mostly blank brick with slab lines ---
  for (let f = 0; f < 4; f++) {
    pano('der', 0.6, B, f * 3 + 2.6, f * 3 + 2.8, R + 0.02, 'concreto', CONC);
    ventana('der', 4.3, 6.1, f * 3 + 0.95, f * 3 + 2.25, R, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }

  // --- Back ---
  for (let f = 0; f < 4; f++) {
    const y = f * 3;
    for (let i = 0; i < 6; i++) {
      const x = 5.7 + i * 2.95;
      ventana('fondo', x, x + 2.0, y + 0.95, y + 2.3, B, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }
    if (f < 3) {
      ventana('fondo', 1.5, 3.6, y + 0.95, y + 2.3, B, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }
    pano('fondo', L, R, y + 2.6, y + 2.8, B + 0.02, 'concreto', CONC);
  }

  // --- Roof: flat over the corner block, low pitched metal roof to the right ---
  const X0 = 11.2, ZR = 5.2, HR = 13.15;
  techo(L, X0, 0, B, H + 0.02, 'concreto', 0x9a958c);
  inclinado(X0, R, H, 0.3, HR, ZR, 'metal', ROOF);
  inclinado(X0, R, HR, ZR, H, B, 'metal', ROOF);
  [X0, R].forEach((x) => {
    cuad([x, H, 0.3], [x, HR, ZR], [x, H, B], [x, H, ZR], 'ladrillo', BRICK);
  });
  // concrete coping on the main facade and terrace corner
  caja(L, R, H, H + 0.1, 0, 0.28, 'concreto', CONC);
  caja(L, L + 0.25, H, H + 0.1, 0.28, B, 'concreto', CONC);
}
