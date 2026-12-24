export const medidas = { ancho: 29.9, fondo: 34.5, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08158, BR2 = 0x8d6448, THIN = 0xa87a52, AZ = 0x2c5688, AZ2 = 0x24476f;
  const COP = 0x4a4643, AL = 0xc9ccca, SOF = 0x4b4a48, GR = 0xa3a19b;
  const G = 2.9, H = 2.55, N = 7, T = G + H * N + 0.25;
  const BAND = T + 0.4, TOP = T + 0.58;
  const GL = [0xb4bbbc, 0x59646c, 0xa3acae, 0x77838a, 0xc0c5c3, 0x48535b, 0x929da1];
  const out = { frente: -1, izq: -1, fondo: 1, der: 1 };

  // vertical strip of facade: brick, blue crown band, dark coping, soffit
  const seg = (cara, a0, a1, p, pier, color) => {
    const o = pier ? 0.05 : 0;
    let x0, x1, z0, z1, c;
    if (cara === 'frente') { x0 = a0; x1 = a1; z0 = p; z1 = 1.8; c = [x0 - o, x1 + o, z0 - 0.06, z1]; }
    else if (cara === 'fondo') { x0 = a0; x1 = a1; z0 = 33.5; z1 = p; c = [x0, x1, z0, z1 + 0.05]; }
    else if (cara === 'izq') { x0 = p; x1 = 2.6; z0 = a0; z1 = a1; c = [x0 - 0.04, x1, z0 - o, z1 + o]; }
    else { x0 = 27.7; x1 = p; z0 = a0; z1 = a1; c = [x0, x1 + 0.04, z0 - o, z1 + o]; }
    caja(x0, x1, G, T, z0, z1, 'ladrillo', color || BR);
    caja(x0, x1, T, BAND, z0, z1, 'liso', AZ);
    caja(c[0], c[1], BAND, TOP, c[2], c[3], 'concreto', COP);
    cuad([x0, G, z0], [x1, G, z0], [x1, G, z1], [x0, G, z1], 'concreto', SOF);
  };

  // one window with its blue spandrel; rail and mullions as in the photos
  const win = (cara, a0, a1, f, p, k, det) => {
    const s = out[cara], y = G + f * H, w = a1 - a0;
    pano(cara, a0, a1, y, y + 0.76, p + s * 0.02, 'liso', AZ);
    const y0 = y + 0.76, y1 = y + 2.54;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GL[(f * 3 + k * 5 + ((f * k) % 3)) % 7], marco: AL, grosor: 0.06 });
    const q = p + s * 0.05;
    if (det > 0) pano(cara, a0 + 0.05, a1 - 0.05, y0 + 0.38, y0 + 0.43, q, 'metal', AL);
    if (det === 1) {
      const m = a0 + w * 0.5;
      pano(cara, m - 0.025, m + 0.025, y0 + 0.05, y1 - 0.05, q, 'metal', AL);
    }
    if (det === 2) {
      for (const t of [0.28, 0.74]) {
        const m = a0 + w * t;
        pano(cara, m - 0.025, m + 0.025, y0 + 0.05, y1 - 0.05, q, 'metal', AL);
      }
    }
  };

  // ---------- main volumes ----------
  caja(2.0, 28.1, G, T, 1.2, 34.0, 'ladrillo', BR);
  techo(2.0, 28.1, 1.2, 34.0, T + 0.02, 'concreto', 0x85827c);
  // set-back ground floor, with a deeper porch at the right
  caja(2.5, 24.6, 0, G, 1.7, 33.7, 'ladrillo', BR2);
  caja(24.6, 27.9, 0, G, 4.0, 33.7, 'ladrillo', BR2);
  cuad([24.6, G - 0.01, 1.7], [27.9, G - 0.01, 1.7], [27.9, G - 0.01, 4.0], [24.6, G - 0.01, 4.0], 'concreto', SOF);

  // ---------- main and rear facades (symmetrical rhythm) ----------
  const C = 14.9;
  const half = [
    [0.9, 2.6, 0, 'P'], [2.6, 4.8, 0.65, 'W'], [4.8, 5.4, 0.52, 't'],
    [5.4, 7.6, 0.65, 'W'], [7.6, 8.05, 0.52, 't'], [8.05, 9.05, 0.65, 'N'],
    [9.05, 12.2, 0, 'P'], [12.2, 13.5, 0.9, 'C']
  ];
  let k = 0;
  for (const s of [-1, 1]) {
    for (const [d0, d1, p, t] of half) {
      const a0 = s > 0 ? C + d0 : C - d1, a1 = s > 0 ? C + d1 : C - d0;
      seg('frente', a0, a1, p, t === 'P', t === 't' ? THIN : BR);
      // rear
      const b0 = Math.max(a0, 1.88), b1 = a1;
      const pb = t === 'P' ? 34.4 : (t === 't' ? 34.2 : 34.1);
      seg('fondo', b0, b1, pb, false, BR);
      if (t === 'P' || t === 't') continue;
      k++;
      let w0 = a0, w1 = a1;
      if (t === 'C') { if (s > 0) w1 -= 0.2; else w0 += 0.2; }
      for (let f = 0; f < N; f++) {
        win('frente', w0, w1, f, p, k, t === 'W' ? 2 : 1);
        if (t !== 'C') win('fondo', b0 + 0.05, b1 - 0.05, f, pb, k + 3, 0);
      }
    }
  }
  // central bay: paired windows either side of a continuous blue mullion
  seg('frente', C - 0.9, C + 0.9, 0.75, false);
  seg('fondo', C - 0.9, C + 0.9, 34.1, false);
  pano('frente', C - 0.13, C + 0.13, G, G + N * H, 0.71, 'liso', AZ);
  for (let f = 0; f < N; f++) {
    win('frente', C - 0.9, C - 0.13, f, 0.75, 4, 1);
    win('frente', C + 0.13, C + 0.9, f, 0.75, 6, 1);
    win('fondo', C - 0.6, C + 0.6, f, 34.1, 2, 0);
  }

  // ---------- left side, stepped along the lot outline ----------
  const izq = [
    [1.8, 4.2, 1.4, 'P'], [4.2, 6.6, 1.0, 'W'], [6.6, 8.6, 0.45, 'P'], [8.6, 9.4, 1.4, 'D'],
    [9.4, 11.8, 1.1, 'W'], [11.8, 14.8, 0.75, 'P'], [14.8, 15.9, 1.5, 'N'], [15.9, 18.9, 1.2, 'P'],
    [18.9, 21.1, 1.7, 'W'], [21.1, 24.6, 1.4, 'P'], [24.6, 27.0, 1.95, 'W'], [27.0, 30.0, 1.7, 'P'],
    [30.0, 32.0, 1.95, 'W'], [32.0, 33.5, 1.84, 'P']
  ];
  const der = [
    [1.8, 4.4, 28.4, 'P'], [4.4, 6.8, 28.2, 'W'], [6.8, 9.4, 28.6, 'P'], [9.4, 10.6, 28.2, 'N'],
    [10.6, 12.6, 28.78, 'P'], [12.6, 15.0, 28.6, 'W'], [15.0, 17.4, 28.88, 'P'], [17.4, 19.6, 28.5, 'W'],
    [19.6, 23.0, 29.1, 'P'], [23.0, 25.4, 28.6, 'W'], [25.4, 28.0, 28.86, 'P'], [28.0, 30.4, 28.5, 'W'],
    [30.4, 33.5, 28.86, 'P']
  ];
  for (const [cara, lista] of [['izq', izq], ['der', der]]) {
    for (const [a0, a1, p, t] of lista) {
      seg(cara, a0, a1, p, t === 'P');
      if (t === 'P') continue;
      if (t === 'D') {
        pano(cara, a0, a1, G, T, p + out[cara] * 0.02, 'liso', AZ2);
        continue;
      }
      k++;
      for (let f = 0; f < N; f++) win(cara, a0 + 0.04, a1 - 0.04, f, p, k, 1);
    }
  }
  // downpipe on the left corner pier
  caja(1.31, 1.41, G, T, 2.9, 3.0, 'metal', 0x8b8780);

  // ---------- ground floor, main front ----------
  const zg = 1.7, osc = 0x2e3739;
  ventana('frente', 4.0, 6.0, 0.75, 2.75, zg, { vidrio: 0x8b9998, marco: 0x9aa6a4, nx: 2 });
  ventana('frente', 8.0, 9.7, 0.85, 2.75, zg, { vidrio: 0x7c8b8c, marco: 0x9aa6a4, nx: 2 });
  ventana('frente', 11.0, 12.6, 0.85, 2.75, zg, { vidrio: osc, marco: AL, nx: 2 });
  ventana('frente', 13.4, 15.6, 0.95, 2.75, zg, { vidrio: osc, marco: AL, nx: 2 });
  ventana('frente', 16.2, 17.9, 0.95, 2.75, zg, { vidrio: osc, marco: AL, nx: 2 });
  ventana('frente', 18.3, 19.4, 0.95, 2.75, zg, { vidrio: osc, marco: AL });
  ventana('frente', 19.7, 21.5, 1.25, 2.75, zg, { vidrio: osc, marco: 0x3a3a38, nx: 2 });
  ventana('frente', 21.7, 22.9, 0.95, 2.75, zg, { vidrio: osc, marco: AL, ny: 2 });
  // planter under the lobby windows
  caja(19.7, 22.9, 0, 0.6, 1.3, 1.72, 'ladrillo', BR2);
  caja(19.8, 22.8, 0.6, 0.75, 1.36, 1.7, 'liso', 0x5b3034);
  // entrance: white framed glass door on a step
  caja(23.1, 24.5, 0, 0.2, 0.9, 1.72, 'concreto', 0x99958c);
  ventana('frente', 23.25, 24.05, 0.2, 2.6, zg, { vidrio: 0x46524f, marco: 0xe0e2df, grosor: 0.1 });
  ventana('frente', 24.1, 24.45, 0.2, 2.6, zg, { vidrio: 0x46524f, marco: 0xe0e2df });
  caja(23.88, 23.93, 1.0, 1.5, 1.6, 1.71, 'metal', 0xd8d8d4);
  // right-hand porch: low wall, corner column, wall plaque
  caja(24.6, 27.9, 0, 0.3, 1.7, 4.0, 'concreto', 0x77726a);
  caja(24.6, 27.9, 0.3, 0.8, 1.7, 1.95, 'ladrillo', BR2);
  caja(24.7, 27.8, 0.8, 0.95, 1.74, 1.92, 'liso', 0x5b3034);
  caja(27.55, 27.9, 0, G, 1.7, 2.05, 'ladrillo', BR2);
  pano('frente', 24.62, 27.9, 0, 0.3, 1.68, 'liso', AZ);
  caja(25.6, 27.0, 1.35, 2.2, 3.95, 4.02, 'liso', 0xc9cbc6);

  // ---------- ground floor, sides and rear ----------
  pano('izq', 4.0, 9.4, 0, G, 2.48, 'liso', AZ);
  ventana('izq', 4.4, 5.6, 0.8, 2.6, 2.48, { vidrio: 0x87959a, marco: AL });
  ventana('izq', 6.2, 7.3, 0.1, 2.5, 2.48, { vidrio: 0x5a676c, marco: 0xe0e2df });
  ventana('izq', 7.8, 9.0, 0.8, 2.6, 2.48, { vidrio: 0x87959a, marco: AL });
  for (const z of [12, 16, 20, 24.5, 29]) {
    ventana('izq', z, z + 1.6, 1.0, 2.5, 2.5, { vidrio: 0x5d686d, marco: AL });
    ventana('der', z, z + 1.6, 1.0, 2.5, 27.9, { vidrio: 0x5d686d, marco: AL });
  }
  pano('der', 4.0, 33.7, 0, 0.45, 27.92, 'liso', AZ);
  for (const x of [4.2, 8.5, 13.9, 19.2, 23.6]) {
    ventana('fondo', x, x + 1.9, 1.0, 2.5, 33.7, { vidrio: 0x5d686d, marco: AL });
  }

  // ---------- roof ----------
  caja(10, 19, T, 22.3, 10, 32, 'concreto', GR);
  caja(12, 17, 22.3, 23.45, 14, 20, 'ladrillo', BR);
  caja(11.9, 17.1, 23.45, 23.6, 13.9, 20.1, 'concreto', COP);
  ventana('izq', 15.5, 18.5, 22.5, 23.2, 12, { vidrio: 0x5d686d, marco: AL });
  // tilted light-metal canopies over the left/rear terrace
  for (let i = 0; i < 4; i++) {
    const z0 = 10 + i * 5.5, z1 = z0 + 5.4;
    cuad([2.2, 23.5, z0], [10.05, 22.25, z0], [10.05, 22.0, z1], [2.2, 22.9, z1], 'metal', 0xb9bab4);
    // edge fascias
    cuad([2.2, 23.5, z0], [2.2, 22.9, z1], [2.2, 22.76, z1], [2.2, 23.36, z0], 'metal', 0xd2d2cc);
    cuad([2.2, 23.5, z0], [10.05, 22.25, z0], [10.05, 22.11, z0], [2.2, 23.36, z0], 'metal', 0xd2d2cc);
    // posts
    caja(2.6, 2.72, T, 23.38, z0 + 0.1, z0 + 0.22, 'metal', 0x8f908c);
    caja(2.6, 2.72, T, 22.86, z1 - 0.22, z1 - 0.1, 'metal', 0x8f908c);
    caja(6.2, 6.32, T, 22.82, z0 + 0.1, z0 + 0.22, 'metal', 0x8f908c);
  }
}
