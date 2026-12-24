export const medidas = { ancho: 18.2, fondo: 20.0, alto: 12.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8633f, BR2 = 0x8f5035, GREEN = 0x7a9a72, CON = 0x9c9485, ROOF = 0x48604f;
  const DARK = 0x2b2927, GL = 0xaab5b8, GLD = 0x59666b, IRON = 0x1f1f20;
  const L = 0.15, R = 18.1, F = 0.5, W = 0.85, D = 1.9;
  const Y1 = 3.0, S2 = 4.0, T2 = 5.85, S3 = 6.6, T3 = 8.45, E = 10.1;
  const bays = [[0.75, 3.0], [3.7, 5.9], [7.2, 8.9], [9.3, 11.0], [12.3, 14.5], [15.2, 17.5]];
  const piers = [[L, 0.75], [3.0, 3.7], [5.9, 7.2], [8.9, 9.3], [11.0, 12.3], [14.5, 15.2], [17.5, R]];

  // ---------- main massing ----------
  caja(L, 7.2, 0, Y1, D, 16.8, 'liso', GREEN);
  caja(12.6, R, 0, Y1, D, 16.8, 'liso', GREEN);
  caja(7.2, 12.6, 0, Y1, 4.5, 16.8, 'liso', GREEN);
  caja(L, R, Y1, 9.9, D, 16.8, 'liso', GREEN);
  caja(L, R, 9.9, 12.6, 4.2, 13, 'liso', GREEN);
  caja(L, R, 9.9, 12.2, 13, 16.8, 'liso', GREEN);
  // rear wings either side of the notch
  caja(L, 5.75, 0, 12.2, 16.8, 19.8, 'liso', GREEN);
  caja(12.65, R, 0, 12.2, 16.8, 19.8, 'liso', GREEN);

  // ---------- upper front, brick ----------
  caja(L, R, Y1, S3, W, D, 'ladrillo', BR);
  caja(3.0, 15.2, S3, T3, W, D, 'ladrillo', BR);
  caja(L, R, T3, 9.9, W, D, 'ladrillo', BR);
  caja(L, 0.75, S3, T3, W, D, 'ladrillo', BR);
  caja(17.5, R, S3, T3, W, D, 'ladrillo', BR);
  caja(L, R, T3, E, F, W, 'ladrillo', BR);
  for (const [a, b] of piers) caja(a, b, Y1, T3, F, W, 'ladrillo', BR);

  // cornice with brick dentils
  caja(L, R, 9.72, 9.86, F - 0.09, F, 'ladrillo', BR2);
  caja(L, R, E - 0.08, E + 0.02, F - 0.06, W, 'ladrillo', BR2);
  for (let i = 0; i < 72; i++) {
    const x = 0.2 + i * 0.249;
    caja(x, x + 0.12, 9.6, 9.72, F - 0.07, F, 'ladrillo', BR2);
  }

  // spandrels, windows and railings
  bays.forEach(([a, b], i) => {
    caja(a, b, Y1, S2, F + 0.05, W, 'concreto', CON);
    caja(a, b, T2, S3, F + 0.05, W, 'concreto', CON);
    const wide = i % 2 === 0 ? 0.7 : 0.68;
    const m = a + (b - a) * wide;
    const op = { marco: DARK, grosor: 0.05 };
    const dark2 = (i === 2 || i === 3);
    ventana('frente', a, m, S2, T2, W, { ...op, vidrio: dark2 ? GLD : GL });
    ventana('frente', m, b, S2, T2, W, { ...op, vidrio: dark2 ? GLD : 0x8b999e });
    if (i === 0 || i === 5) {
      // recessed top balconies
      pano('frente', a, b, S3, T3, D - 0.02, 'ladrillo', BR2);
      ventana('frente', a + 0.1, b - 0.1, S3 + 0.02, T3 - 0.15, D - 0.03, { ...op, vidrio: GLD, nx: 3 });
      techo(a, b, W, D, S3 + 0.01, 'concreto', CON);
    } else {
      ventana('frente', a, m, S3, T3, W, { ...op, vidrio: GL });
      ventana('frente', m, b, S3, T3, W, { ...op, vidrio: 0x7e8f98 });
    }
    baranda('frente', a, b, S2, F + 0.1, { alto: 0.72, color: IRON, cada: 0.14 });
    baranda('frente', a, b, S3, F + 0.1, { alto: 0.72, color: IRON, cada: 0.14 });
  });

  // ---------- chimneys ----------
  for (const [a, b] of [[5.9, 7.2], [11.0, 12.3]]) {
    caja(a, b, Y1, 9.9, 0.05, F, 'ladrillo', BR);
    caja(a + 0.08, b - 0.08, 9.9, 11.4, 0.05, 1.25, 'ladrillo', BR);
    caja(a, b, 11.4, 11.65, 0.0, 1.33, 'ladrillo', BR2);
    pano('frente', a + 0.4, b - 0.4, 10.95, 11.25, 0.035, 'liso', 0x1c1a19);
    pano('izq', 0.4, 0.9, 10.95, 11.25, a + 0.065, 'liso', 0x1c1a19);
    pano('der', 0.4, 0.9, 10.95, 11.25, b - 0.065, 'liso', 0x1c1a19);
  }
  // left chimney runs down to the ground, narrowing on its right side
  caja(5.9, 6.6, 0, Y1, 0.05, 0.95, 'ladrillo', BR);
  cuad([6.6, 1.3, 0.05], [7.2, Y1, 0.05], [6.6, Y1, 0.05], [6.6, 2.1, 0.05], 'ladrillo', BR);
  cuad([6.6, 1.3, 0.05], [7.2, Y1, 0.05], [7.2, Y1, 0.9], [6.6, 1.3, 0.9], 'ladrillo', BR2);

  // ---------- ground floor ----------
  caja(L, 7.2, 0, Y1, 0.9, D, 'ladrillo', BR);
  caja(12.6, R, 0, Y1, 0.9, D, 'ladrillo', BR);
  for (const [a, b] of [[0.75, 3.0], [3.7, 5.8]]) {
    ventana('frente', a, b, 1.3, 2.9, 0.9, { vidrio: 0x7b8588, marco: DARK, nx: 3 });
    baranda('frente', a, b, 1.3, 0.8, { alto: 1.55, color: IRON, cada: 0.16 });
    caja(a, b, 1.15, 1.3, 0.74, 0.9, 'concreto', CON);
  }
  // right window over concrete base with basement vent
  caja(15.2, 17.1, 0, 1.2, 0.82, 0.9, 'concreto', CON);
  ventana('frente', 15.2, 17.1, 1.2, 2.95, 0.9, { vidrio: GLD, marco: DARK, nx: 2 });
  pano('frente', 15.4, 16.9, 0.55, 0.95, 0.81, 'metal', 0x25282a);
  for (let i = 0; i < 4; i++) caja(15.4, 16.9, 0.58 + i * 0.1, 0.61 + i * 0.1, 0.77, 0.82, 'metal', 0x55585a);
  // building name
  aviso('frente', 13.0, 15.0, 2.28, 2.75, 0.88, 'Rincon 104', { fondo: BR, tinta: 0x2a1a14 });
  aviso('frente', 13.0, 14.5, 1.98, 2.24, 0.88, 'CRA. 49B', { fondo: BR, tinta: 0x2a1a14 });
  aviso('frente', 13.5, 15.0, 1.68, 1.94, 0.88, 'Nº 104A-36', { fondo: BR, tinta: 0x2a1a14 });

  // recessed garage and entrance
  pano('frente', 7.2, 12.6, 0, Y1, 4.48, 'ladrillo', 0x6b3e2b);
  pano('der', D, 4.5, 0, Y1, 7.22, 'ladrillo', BR2);
  pano('izq', D, 4.5, 0, Y1, 12.58, 'ladrillo', BR2);
  caja(7.5, 10.4, 0, 2.5, 4.36, 4.48, 'metal', 0x2c2e30);
  for (let i = 1; i < 6; i++) caja(7.5, 10.4, i * 0.42, i * 0.42 + 0.03, 4.32, 4.36, 'metal', 0x484b4d);
  ventana('frente', 10.8, 12.3, 0.05, 2.5, 4.47, { vidrio: 0x46545a, marco: DARK, nx: 2 });
  // ramp wall with sloping top, joined to planter
  caja(7.0, 7.3, 0, 1.6, -0.2, 1.0, 'ladrillo', BR);
  caja(7.3, 9.6, 0, 1.45, 0.5, 0.75, 'ladrillo', BR);
  cuad([9.6, 0, 0.5], [11.6, 0, 0.5], [11.6, 0.7, 0.5], [9.6, 1.45, 0.5], 'ladrillo', BR);
  cuad([9.6, 0, 0.75], [11.6, 0, 0.75], [11.6, 0.7, 0.75], [9.6, 1.45, 0.75], 'ladrillo', BR);
  cuad([9.6, 1.45, 0.5], [11.6, 0.7, 0.5], [11.6, 0.7, 0.75], [9.6, 1.45, 0.75], 'ladrillo', BR2);
  caja(7.0, 12.9, 0, 0.75, -1.2, -0.15, 'ladrillo', BR);
  caja(7.0, 12.9, 0.75, 0.82, -1.24, -0.11, 'ladrillo', BR2);
  for (let i = 0; i < 9; i++) {
    const x = 7.2 + i * 0.6;
    caja(x, x + 0.6, 0.8, 0.95 + (i % 3) * 0.05, -1.05, -0.3, 'liso', i % 2 ? 0x75846a : 0x8b9680);
  }
  caja(12.6, 12.9, 0, 0.75, -0.15, 0.9, 'ladrillo', BR);

  // small white floodlights on slab edge
  for (const x of [0.5, 6.5, 11.6, 17.8]) {
    const z = (x === 6.5 || x === 11.6) ? 0.05 : F;
    caja(x - 0.05, x + 0.05, 3.1, 3.5, z - 0.16, z, 'liso', 0xe4e4e0);
  }

  // ---------- party wall faces, front part ----------
  pano('izq', F, D + 0.05, 0.9 * 0 + Y1, E, 0.12, 'liso', GREEN);
  pano('der', F, D + 0.05, Y1, E, 18.13, 'liso', GREEN);
  pano('izq', 0.9, D + 0.05, 0, Y1, 0.12, 'liso', GREEN);
  pano('der', 0.9, D + 0.05, 0, Y1, 18.13, 'liso', GREEN);

  // ---------- roof ----------
  inclinado(L, R, 9.95, 0.8, 12.6, 4.2, 'liso', ROOF);
  for (let i = 1; i < 9; i++) {
    const t = i / 9, y = 9.95 + 2.65 * t, z = 0.8 + 3.4 * t;
    caja(L + 0.3, R - 0.3, y - 0.02, y + 0.025, z - 0.03, z + 0.03, 'liso', 0x3d5344);
  }
  for (const [xo, xi] of [[0.12, 0.45], [18.13, 17.8]]) {
    // gable triangles and brick copings
    cuad([xo, 9.8, F], [xo, 9.8, 4.25], [xo, 12.78, 4.25], [xo, 10.15, F], 'liso', GREEN);
    cuad([xi, 9.8, F], [xi, 9.8, 4.25], [xi, 12.78, 4.25], [xi, 10.15, F], 'ladrillo', BR2);
    cuad([xo, 10.15, F], [xi, 10.15, F], [xi, 12.78, 4.25], [xo, 12.78, 4.25], 'ladrillo', BR);
    cuad([xo, 9.8, 4.25], [xi, 9.8, 4.25], [xi, 12.78, 4.25], [xo, 12.78, 4.25], 'ladrillo', BR);
  }
  caja(0.45, 17.8, 12.55, 12.7, 4.1, 4.35, 'liso', 0x3d5344);
  techo(L, R, 4.35, 13, 12.62, 'concreto', 0x77796f);
  techo(L, R, 13, 16.8, 12.22, 'concreto', 0x77796f);
  techo(L, 5.75, 16.8, 19.8, 12.22, 'concreto', 0x77796f);
  techo(12.65, R, 16.8, 19.8, 12.22, 'concreto', 0x77796f);

  // ---------- back (inferred) ----------
  const rows = [[1.2, 2.7], [4.1, 5.6], [6.7, 8.2], [9.8, 11.3]];
  for (const [y0, y1] of rows) {
    for (const [a, b] of [[0.8, 2.7], [3.3, 5.2], [13.2, 15.1], [15.7, 17.6]]) {
      ventana('fondo', a, b, y0, y1, 19.8, { vidrio: GLD, marco: DARK, nx: 2 });
      caja(a - 0.05, b + 0.05, y0 - 0.12, y0, 19.8, 19.88, 'concreto', CON);
    }
    for (const [a, b] of [[6.5, 8.5], [9.9, 11.9]]) {
      ventana('fondo', a, b, y0, y1, 16.8, { vidrio: GLD, marco: DARK, nx: 2 });
    }
  }
}
