export const medidas = { ancho: 5.9, fondo: 15.7, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.06, R = 5.88, B = 15.38;
  const F = 2.86;   // upper floors facade plane
  const G = 3.26;   // recessed ground floor plane
  const T = 3.95;   // set-back top floor plane
  const BR = 0x87604f, BR2 = 0x74503f, CON = 0x8f8980, DARK = 0x37322f;
  const WHITE = 0xe2e2dd, BLUE = 0x23407f, RED = 0xd2492f, GLASS = 0x71808a;

  // ---------- main volumes ----------
  caja(L, R, 0, 3.0, G, B, 'ladrillo', BR2);
  caja(L, R, 3.0, 5.72, F, B, 'ladrillo', BR);
  caja(L, R, 5.72, 8.5, F, B, 'ladrillo', BR);
  caja(L, R, 8.5, 8.78, F - 0.1, B, 'concreto', CON);
  // concrete band between second and third storeys
  caja(L, R, 5.68, 5.84, F - 0.07, F + 0.02, 'concreto', 0x7d746b);
  // soffit edge above the shop
  caja(L, R, 2.94, 3.06, F - 0.02, G + 0.02, 'concreto', CON);
  // entrance steps and plinth
  caja(3.95, R, 0, 0.12, 2.15, G + 0.02, 'concreto', 0x77736d);
  caja(4.2, R, 0.12, 0.24, 2.7, G + 0.02, 'concreto', 0x7f7b75);
  caja(L, 4.2, 0, 0.3, G - 0.05, G + 0.02, 'concreto', 0x77716a);

  // ---------- ground floor ----------
  const reja = (a0, a1, y0, y1, n, m) => {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, G - 0.075, G + 0.01, 'metal', WHITE);
    }
    for (let j = 1; j < m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.012, y + 0.012, G - 0.08, G + 0.01, 'metal', WHITE);
    }
  };
  ventana('frente', 0.7, 1.75, 0.95, 2.45, G, {vidrio: 0x59646b, marco: WHITE, nx: 2, ny: 1});
  reja(0.7, 1.75, 0.95, 2.45, 8, 4);
  // shop entrance
  ventana('frente', 2.25, 3.95, 0.3, 2.5, G, {vidrio: 0x3c4549, marco: WHITE, nx: 3, ny: 1});
  reja(2.25, 3.95, 1.3, 2.5, 12, 4);
  // white door on the right with grilled upper light
  caja(4.45, 5.4, 0.24, 2.5, G - 0.05, G + 0.02, 'metal', WHITE);
  ventana('frente', 4.6, 5.25, 1.35, 2.35, G - 0.05, {vidrio: 0x5b666c, marco: 0xcfcfca, grosor: 0.05, saliente: 0.03, nx: 3, ny: 3});
  pano('frente', 4.6, 5.25, 0.4, 1.2, G - 0.055, 'liso', 0xcacac5);
  caja(5.27, 5.33, 1.15, 1.3, G - 0.09, G - 0.04, 'metal', 0x555555);

  // ---------- pharmacy sign ----------
  const S = F - 0.12, y0 = 2.78, y1 = 3.68;
  caja(L, 5.45, y0, y1, S, F + 0.02, 'liso', RED);
  pano('frente', L, 2.05, y0, y1, S - 0.005, 'liso', BLUE);
  aviso('frente', 0.22, 1.28, 3.06, 3.62, S - 0.012, 'CD', {fondo: BLUE, tinta: 0xffffff});
  aviso('frente', 0.2, 1.3, 2.83, 3.03, S - 0.012, 'COPIDROGAS', {fondo: BLUE, tinta: 0xffffff});
  const franja = (a, w, c) => cuad(
    [a, y0, S - 0.016], [a + w, y0, S - 0.016],
    [a + w + 0.4, y1, S - 0.016], [a + 0.4, y1, S - 0.016], 'liso', c);
  franja(1.32, 0.11, 0xf0f0ee);
  franja(1.43, 0.12, RED);
  franja(1.55, 0.09, 0xf0f0ee);
  franja(1.64, 0.12, BLUE);
  franja(1.76, 0.09, 0xf0f0ee);
  cuad([1.85, y0, S - 0.016], [2.3, y0, S - 0.016], [2.3, y1, S - 0.016], [2.25, y1, S - 0.016], 'liso', RED);
  aviso('frente', 2.75, 5.0, 3.24, 3.62, S - 0.02, 'DROGUERÍA', {fondo: RED, tinta: 0xffffff});
  aviso('frente', 2.4, 5.35, 2.86, 3.17, S - 0.02, 'FAMISALUD DE LA 165', {fondo: RED, tinta: 0xffffff});

  // ---------- second storey window ----------
  ventana('frente', 1.4, 4.5, 3.98, 5.5, F, {vidrio: 0x89929a, marco: 0x4a4542, grosor: 0.06, nx: 4, ny: 1});
  caja(1.4, 4.5, 5.06, 5.1, F - 0.06, F + 0.01, 'metal', 0x4a4542);
  caja(1.3, 4.6, 3.86, 3.98, F - 0.1, F + 0.02, 'concreto', 0x9a9288);
  caja(1.3, 4.6, 5.5, 5.6, F - 0.03, F + 0.02, 'concreto', 0x7a7067);

  // ---------- third storey window: curtained left, wide clear pane, narrow right ----------
  ventana('frente', 1.45, 2.95, 6.8, 8.32, F, {vidrio: 0x66564f, marco: DARK, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', 2.95, 4.15, 6.8, 8.32, F, {vidrio: 0xa9c4dc, marco: DARK, grosor: 0.06});
  ventana('frente', 4.15, 4.55, 6.8, 8.32, F, {vidrio: 0x66605e, marco: DARK, grosor: 0.06});
  caja(1.35, 4.65, 6.69, 6.8, F - 0.1, F + 0.02, 'concreto', 0x8d8379);

  // small vent and downpipe
  caja(4.0, 4.28, 6.2, 6.46, F - 0.03, F + 0.02, 'liso', 0xb5aea2);
  for (let i = 0; i < 3; i++) pano('frente', 4.04, 4.24, 6.24 + i * 0.07, 6.27 + i * 0.07, F - 0.035, 'liso', 0x4c4742);
  caja(5.64, 5.73, 0.24, 8.5, F - 0.08, F + 0.01, 'metal', 0xb9b5ad);
  caja(5.64, 5.73, 0.24, 3.0, F - 0.02, G + 0.01, 'metal', 0xb9b5ad);
  for (const y of [4.2, 6.2, 8.1]) caja(5.61, 5.76, y, y + 0.05, F - 0.09, F + 0.01, 'metal', 0x8a8781);

  // ---------- terrace railing ----------
  baranda('frente', L + 0.04, R - 0.04, 8.78, F - 0.03, {alto: 1.0, color: 0x858b90, cada: 0.16});
  baranda('izq', F, T, 8.78, L + 0.04, {alto: 1.0, color: 0x858b90, cada: 0.16});
  baranda('der', F, T, 8.78, R - 0.04, {alto: 1.0, color: 0x858b90, cada: 0.16});

  // ---------- set-back light top floor ----------
  const E = 11.0;
  caja(L, R, 8.78, 10.75, T, E, 'liso', 0x7b7d7e);
  pano('frente', L, R, 8.78, 10.75, T - 0.005, 'liso', 0x85898b);
  // dark opening and wooden leaf on the left
  pano('frente', 0.8, 1.45, 8.8, 10.7, T - 0.012, 'liso', 0x2b2725);
  caja(1.45, 2.1, 8.78, 10.7, T - 0.05, T + 0.01, 'liso', 0x79695d);
  // large translucent panels
  ventana('frente', 2.15, 4.3, 9.55, 10.7, T, {vidrio: 0x8e999f, marco: 0x5d6062, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 4.3, 5.82, 9.55, 10.7, T, {vidrio: 0x8e999f, marco: 0x5d6062, grosor: 0.05});
  for (const x of [L, 0.74, 2.1, 4.27, R - 0.07])
    caja(x, x + 0.07, 8.78, 10.76, T - 0.07, T + 0.01, 'metal', 0x56585a);
  // blue drum visible on the terrace
  caja(0.55, 0.95, 8.78, 9.55, 3.3, 3.7, 'liso', 0x2f5f9c);

  // single-pitch corrugated roof falling to the back
  caja(L, R, 10.75, 11.15, T, T + 0.1, 'liso', 0x6f7273);
  cuad([L, 10.75, T], [L, 10.75, E], [L, 10.8, E], [L, 11.15, T], 'liso', 0x6f7273);
  cuad([R, 10.75, T], [R, 10.75, E], [R, 10.8, E], [R, 11.15, T], 'liso', 0x6f7273);
  pano('fondo', L, R, 10.75, 10.8, E, 'liso', 0x6f7273);
  inclinado(L, R, 11.17, T - 0.25, 10.81, E, 'metal', 0x65625f);
  cuad([L, 11.14, T - 0.25], [R, 11.14, T - 0.25], [R, 11.14, T + 0.05], [L, 11.14, T + 0.05], 'metal', DARK);
  caja(L, R, 11.1, 11.23, T - 0.3, T - 0.2, 'metal', DARK);
  for (let i = 0; i <= 14; i++) {
    const x = L + 0.03 + (R - L - 0.1) * i / 14;
    cuad([x, 11.2, T - 0.2], [x + 0.05, 11.2, T - 0.2], [x + 0.05, 10.835, E], [x, 10.835, E], 'metal', 0x79756f);
  }

  // ---------- rear terrace ----------
  techo(L, R, E, B, 8.785, 'concreto', 0x77746f);
  caja(L, L + 0.14, 8.78, 9.7, E, B, 'ladrillo', BR);
  caja(R - 0.14, R, 8.78, 9.7, E, B, 'ladrillo', BR);
  caja(L + 0.14, R - 0.14, 8.78, 9.7, B - 0.14, B, 'ladrillo', BR);
  caja(4.2, 5.4, 8.78, 10.1, 12.6, 13.8, 'liso', 0x3a4148);
  ventana('fondo', 0.8, 2.6, 9.6, 10.5, E, {vidrio: GLASS, marco: 0x5d6062, nx: 2});
  caja(3.3, 4.1, 8.78, 10.65, E - 0.01, E + 0.04, 'metal', 0x6b6560);

  // ---------- party walls: exposed slab lines ----------
  for (const y of [2.92, 5.7]) {
    pano('izq', G, B, y, y + 0.16, L - 0.006, 'concreto', 0x7d746b);
    pano('der', G, B, y, y + 0.16, R + 0.006, 'concreto', 0x7d746b);
  }

  // ---------- back facade ----------
  for (const y of [3.95, 6.8]) {
    ventana('fondo', 0.8, 2.5, y, y + 1.4, B, {vidrio: GLASS, marco: 0x4a4542, nx: 2});
    ventana('fondo', 3.5, 5.1, y, y + 1.4, B, {vidrio: GLASS, marco: 0x4a4542, nx: 2});
  }
  ventana('fondo', 0.8, 2.5, 1.0, 2.3, B, {vidrio: GLASS, marco: 0x4a4542, nx: 2});
  caja(3.8, 4.7, 0, 2.2, B - 0.02, B + 0.04, 'metal', 0x6b6560);
  for (const y of [2.92, 5.7]) pano('fondo', L, R, y, y + 0.16, B + 0.006, 'concreto', 0x7d746b);
}
