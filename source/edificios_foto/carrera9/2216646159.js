export const medidas = { ancho: 6.0, fondo: 12.6, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadb, LATERAL = 0xbfbdb8, AMARILLO = 0xe0a42c, NEGRO = 0x1d1f22;
  const VID = 0x39424a, REJA = 0xc9c8c2, OSCURO = 0x25211f;
  const W = 6, B = 12.5;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.75, 1.0, B, 'concreto', LATERAL);      // ground floor, behind the shop recess
  caja(0, W, 2.75, 9.4, 0, B, 'liso', BLANCO);           // upper floors
  // weathered party walls
  pano('izq', 0, B, 2.75, 9.4, 0, 'concreto', LATERAL);
  pano('der', 0, B, 2.75, 9.4, W, 'concreto', LATERAL);

  // ---------- Ground floor ----------
  caja(0, 1.15, 0, 2.75, 0, 1.0, 'liso', AMARILLO);
  caja(2.1, 2.4, 0, 2.75, 0, 1.0, 'liso', AMARILLO);
  caja(5.7, W, 0, 2.75, 0, 1.0, 'liso', AMARILLO);
  caja(0, W, 2.75, 3.85, -0.03, 0, 'liso', AMARILLO);
  // darker plinth
  caja(0, 1.15, 0, 0.3, -0.03, 0, 'liso', 0x8d6a2a);
  caja(2.1, 2.4, 0, 0.3, -0.03, 0, 'liso', 0x8d6a2a);
  caja(5.7, W, 0, 0.3, -0.03, 0, 'liso', 0x8d6a2a);

  // small barred window on the left
  ventana('frente', 0.4, 0.95, 1.2, 2.15, 0, {vidrio: VID, marco: REJA, nx: 1, ny: 1, grosor: 0.05});
  for (let i = 1; i < 5; i++) {
    const x = 0.4 + i * 0.11;
    caja(x - 0.01, x + 0.01, 1.2, 2.15, -0.07, 0, 'metal', REJA);
  }
  caja(0.4, 0.95, 1.66, 1.69, -0.08, 0, 'metal', REJA);

  // entrance door with grille
  caja(1.15, 2.1, 0, 2.75, 0.18, 0.26, 'metal', NEGRO);
  ventana('frente', 1.25, 2.0, 1.0, 2.05, 0.18, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 1.25, 2.0, 2.18, 2.65, 0.18, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1, grosor: 0.05});
  for (let i = 0; i < 7; i++) {
    const x = 1.31 + i * 0.105;
    caja(x - 0.01, x + 0.01, 1.0, 2.05, 0.1, 0.18, 'metal', REJA);
  }
  caja(1.25, 2.0, 1.5, 1.53, 0.09, 0.18, 'metal', REJA);
  pano('frente', 1.27, 1.98, 0.15, 0.88, 0.17, 'metal', 0x303338);

  // recessed shop opening
  pano('frente', 2.4, 5.7, 0, 2.75, 0.99, 'liso', OSCURO);
  ventana('frente', 2.5, 3.5, 0.05, 2.3, 0.98, {vidrio: 0x2b3238, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 3.6, 5.6, 0.5, 2.3, 0.98, {vidrio: 0x2b3238, marco: NEGRO, nx: 3, ny: 1});
  caja(3.6, 5.6, 0, 0.45, 0.85, 1.0, 'liso', AMARILLO);
  caja(3.5, 3.6, 0, 2.75, 0.02, 0.12, 'metal', NEGRO);
  // rolled-up shutter boxes
  caja(2.4, 3.5, 2.42, 2.75, 0.02, 0.35, 'metal', 0x35373a);
  caja(3.6, 5.7, 2.36, 2.75, 0.02, 0.35, 'metal', 0x35373a);

  // signs
  caja(3.15, 5.7, 2.36, 2.74, -0.06, 0.03, 'liso', 0x151515);
  aviso('frente', 3.18, 5.67, 2.39, 2.71, -0.07, 'MUEBLES PARA', {fondo: 0x151515, tinta: 0xe6b63c});
  aviso('frente', 1.2, 3.5, 3.02, 3.48, -0.04, 'MUEBLES', {fondo: AMARILLO, tinta: 0x2a2118});
  aviso('frente', 3.1, 3.5, 3.62, 3.78, -0.04, 'A6-22', {fondo: AMARILLO, tinta: 0x2a2118});

  // ---------- Second floor: barred windows ----------
  function ventanaReja(a0, a1, nx) {
    const y0 = 3.92, y1 = 5.05;
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x59616a, marco: 0x2b2d30, nx: nx, ny: 1, grosor: 0.06});
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.015 + (a1 - a0 - 0.03) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, -0.13, -0.105, 'metal', REJA);
    }
    for (const y of [y0, y0 + 0.42, y0 + 0.68, y1 - 0.03]) {
      caja(a0, a1, y, y + 0.03, -0.14, 0, 'metal', REJA);
    }
    // small ornaments between the middle rails
    for (let i = 1; i < n; i += 2) {
      const x = a0 + 0.015 + (a1 - a0 - 0.03) * i / n;
      caja(x - 0.045, x + 0.045, y0 + 0.52, y0 + 0.61, -0.135, -0.1, 'metal', REJA);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, -0.1, 0, 'liso', 0xc9c6bd);
  }
  ventanaReja(0.42, 2.1, 3);
  ventanaReja(2.78, 5.45, 4);

  // white spandrel: shallow lines and vent
  caja(0, W, 5.3, 5.34, -0.02, 0, 'liso', 0xc3c4c4);
  caja(2.38, 2.54, 6.05, 6.21, -0.04, 0, 'liso', 0x6b6a62);

  // ---------- Third floor: continuous black glazing ----------
  caja(0.12, W, 6.5, 9.5, -0.06, 0, 'metal', NEGRO);
  const x0 = 0.18, paso = (5.94 - x0) / 3;
  for (let b = 0; b < 3; b++) {
    const a = x0 + b * paso + 0.05, c = x0 + (b + 1) * paso - 0.05;
    const m = (a + c) / 2;
    // tall upper panes
    ventana('frente', a, c, 7.92, 9.4, -0.06, {vidrio: 0x353d45, marco: NEGRO, nx: 2, ny: 1, grosor: 0.05, saliente: 0.04});
    // lower panes, with light curtains behind them
    if (b === 1) {
      pano('frente', a, m - 0.03, 6.6, 7.78, -0.07, 'vidrio', 0x101316);
      caja(m - 0.3, m - 0.06, 7.12, 7.7, -0.11, -0.06, 'liso', 0xd8d6d0); // cloth hung at the open sash
      ventana('frente', m, c, 6.58, 7.8, -0.06, {vidrio: 0x4b545c, marco: NEGRO, grosor: 0.05, saliente: 0.04});
    } else {
      ventana('frente', a, c, 6.58, 7.8, -0.06, {vidrio: 0x59616a, marco: NEGRO, nx: 2, ny: 1, grosor: 0.05, saliente: 0.04});
    }
  }
  // heavy posts and transom
  for (let b = 0; b <= 3; b++) {
    const x = Math.min(x0 + b * paso, 5.94);
    caja(x - 0.055, x + 0.055, 6.5, 9.5, -0.14, -0.06, 'metal', NEGRO);
  }
  caja(0.12, W, 7.8, 7.92, -0.12, -0.06, 'metal', NEGRO);
  caja(0.12, W, 6.44, 6.55, -0.14, 0, 'metal', NEGRO);

  // ---------- Roof: low-pitched corrugated sheeting ----------
  const yF = 9.72, yB = 9.46;
  inclinado(0, W, yF, -0.2, yB, B, 'metal', 0x7d8082);
  cuad([0, 9.4, 0], [0, 9.4, B], [0, yB, B], [0, yF, 0], 'liso', LATERAL);
  cuad([W, 9.4, 0], [W, 9.4, B], [W, yB, B], [W, yF, 0], 'liso', LATERAL);
  pano('fondo', 0, W, 9.4, yB, B, 'liso', LATERAL);
  caja(0, W, 9.48, 9.7, -0.2, 0, 'metal', 0x2a2c2e);
  for (let i = 0; i < 30; i++) {
    const x = 0.1 + i * 0.2;
    // corrugation ribs, visible along the eave
    caja(x - 0.04, x + 0.04, 9.68, 9.75, -0.23, 0.12, 'metal', 0x3a3d40);
    cuad([x - 0.03, yF + 0.025, 0.1], [x + 0.03, yF + 0.025, 0.1],
         [x + 0.03, yB + 0.025, B], [x - 0.03, yB + 0.025, B], 'metal', 0x6c6f71);
  }

  // flue with cap
  caja(1.4, 1.65, 9.4, 10.55, 4.5, 4.75, 'metal', 0x8a6a4c);
  caja(1.3, 1.75, 10.55, 10.7, 4.4, 4.85, 'metal', 0x4a3a30);

  // ---------- Back (inferred) ----------
  for (const y of [3.95, 7.0]) {
    ventana('fondo', 0.7, 2.4, y, y + 1.3, B, {vidrio: VID, marco: 0x2b2d30, nx: 3, ny: 1});
    ventana('fondo', 3.6, 5.3, y, y + 1.3, B, {vidrio: VID, marco: 0x2b2d30, nx: 3, ny: 1});
    caja(0.65, 2.45, y - 0.07, y, B, B + 0.08, 'liso', 0xb0aca4);
    caja(3.55, 5.35, y - 0.07, y, B, B + 0.08, 'liso', 0xb0aca4);
  }
  caja(0.8, 1.7, 0, 2.15, B, B + 0.05, 'metal', 0x3a3d40);
  ventana('fondo', 3.6, 5.3, 1.1, 2.2, B, {vidrio: VID, marco: 0x2b2d30, nx: 3, ny: 1});
}
