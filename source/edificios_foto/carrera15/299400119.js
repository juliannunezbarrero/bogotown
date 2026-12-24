export const medidas = { ancho: 18.9, fondo: 22.2, alto: 37 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.9, D = 22.2, F = 15.6;
  const GRAN = 0x77787d, GRAN2 = 0x6e6f75, JUNTA = 0x4c4d52, NEGRO = 0x24272a;
  const VID = 0x6fb0bf, VID2 = 0x5fa2b4, VTOP = 0x5a8f9c, VTOP2 = 0x528693;
  const SOF = 0xcfc7ba, ACERO = 0xb4b8ba, PANEL = 0xd5dad9, OSC = 0x4a4b50;

  // Folded (concave) front: deepest at x = F
  const zf = x => 0.04 + (x < F ? 0.5 * x / F : 0.5 * (W - x) / (W - F));
  const q = (x0, x1, y0, y1, off, mat, col) => cuad(
    [x0, y0, zf(x0) + off], [x1, y0, zf(x1) + off],
    [x1, y1, zf(x1) + off], [x0, y1, zf(x0) + off], mat, col);
  const h = (y, zb, mat, col, i) => {
    cuad([i, y, zf(i)], [F, y, zf(F)], [F, y, zb], [i, y, zb], mat, col);
    cuad([F, y, zf(F)], [W - i, y, zf(W - i)], [W - i, y, zb], [F, y, zb], mat, col);
  };

  // Panel rhythm: 11 panes up to the fold, then 2 more
  const xs = [];
  for (let i = 0; i <= 11; i++) xs.push(F * i / 11);
  xs.push((F + W) / 2);
  xs.push(W);
  const NZ = 15;

  const juntasLados = (y0, y1, off, w, mat, col) => {
    for (let k = 1; k < NZ; k++) {
      const z = D * k / NZ;
      pano('izq', z - w / 2, z + w / 2, y0, y1, off, mat, col);
      pano('der', z - w / 2, z + w / 2, y0, y1, W - off, mat, col);
    }
    for (let k = 1; k < 13; k++) {
      const x = W * k / 13;
      pano('fondo', x - w / 2, x + w / 2, y0, y1, D - off, mat, col);
    }
  };

  // ---------- GROUND AND SECOND FLOOR (recessed under the overhang) ----------
  const P = 2.6;
  caja(1.95, W - 0.05, 0, 7, P, D - 0.3, 'liso', OSC);
  caja(0.3, 1.95, 0, 7, 5, D - 0.3, 'liso', 0x55565b);
  // Granite pier at the left end of the shopfront
  caja(1.95, 2.65, 0, 7, 2.2, 5, 'liso', GRAN);
  for (let y = 1.3; y < 7; y += 1.15) {
    pano('frente', 1.95, 2.65, y, y + 0.03, 2.19, 'liso', JUNTA);
    pano('izq', 2.2, 5, y, y + 0.03, 1.94, 'liso', JUNTA);
    pano('frente', 0.3, 1.95, y, y + 0.03, 4.99, 'liso', 0x3a3b40);
    pano('izq', 5, D - 0.3, y, y + 0.03, 0.29, 'liso', 0x3a3b40);
  }
  pano('frente', 1.1, 1.13, 0, 7, 4.985, 'liso', 0x3a3b40);

  // Stone base with step and patterned paving
  caja(0.05, W - 0.05, 0, 0.22, 0.6, 1.05, 'concreto', 0xc9b79e);
  caja(0.05, W - 0.05, 0, 0.45, 1.05, P, 'concreto', 0xc4b196);
  caja(0.05, 1.95, 0, 0.45, P, 5, 'concreto', 0xc4b196);
  const tonos = [0xd8cbb6, 0x6d7074, 0xb99c7c, 0xc9b79e, 0x8d8a85];
  for (let i = 0; i < 14; i++) {
    const a = 0.05 + i * 18.8 / 14, b = a + 18.8 / 14;
    for (let j = 0; j < 3; j++) {
      techo(a, b, 1.05 + j * 0.5, 1.55 + j * 0.5, 0.46, 'liso', tonos[(i * 2 + j * 3) % 5]);
    }
    pano('frente', a, b, 0, 0.22, 0.59, 'liso', tonos[(i * 3 + 1) % 5]);
    pano('frente', a, b, 0.22, 0.45, 1.04, 'liso', tonos[(i * 2 + 3) % 5]);
  }

  const bays = [[2.65, 5.2], [5.2, 7.6], [7.6, 9.97], [9.97, 12.3], [12.9, 14.8], [14.8, 17.0], [17.0, W - 0.1]];

  // Second floor glazing
  bays.forEach((b, i) => {
    ventana('frente', b[0], b[1], 5.0, 6.75, P, { vidrio: i < 4 ? 0x3d4c50 : 0x76898e, marco: NEGRO, grosor: 0.06 });
    if (i === 4 || i === 5) pano('frente', b[0] + 0.12, b[1] - 0.12, 5.75, 6.66, P - 0.05, 'liso', 0xb9c0c0);
  });
  caja(12.3, 12.9, 0.45, 6.75, P - 0.12, P + 0.1, 'liso', 0x606266);
  caja(2.65, W - 0.05, 6.75, 7, P - 0.15, P + 0.1, 'liso', 0x3a3c40);

  // Pale glass sign band
  caja(2.65, W - 0.05, 3.85, 5.0, P - 0.14, P + 0.1, 'liso', PANEL);
  [5.2, 7.6, 9.97, 12.3, 14.8, 17.0].forEach(x =>
    pano('frente', x - 0.025, x + 0.025, 3.85, 5.0, P - 0.15, 'metal', NEGRO));
  pano('frente', 2.65, W - 0.05, 4.96, 5.02, P - 0.15, 'metal', NEGRO);
  // Louvres
  caja(2.65, W - 0.05, 3.27, 3.85, P - 0.08, P + 0.1, 'metal', 0x2f3236);
  for (let k = 0; k < 6; k++) {
    caja(2.65, W - 0.05, 3.3 + k * 0.095, 3.345 + k * 0.095, P - 0.2, P - 0.07, 'metal', 0x777b80);
  }

  // Shopfronts
  const Y0 = 0.45, Y1 = 3.27;
  ventana('frente', 2.65, 5.2, Y0, Y1, P, { vidrio: 0x46565a, marco: 0x3a3d40, nx: 2 });
  ventana('frente', 5.2, 6.4, Y0, 2.75, P, { vidrio: 0x33403f, marco: ACERO });
  ventana('frente', 6.4, 7.6, Y0, 2.75, P, { vidrio: 0x33403f, marco: ACERO });
  ventana('frente', 5.2, 7.6, 2.75, Y1, P, { vidrio: 0x46565a, marco: 0x3a3d40 });
  ventana('frente', 7.6, 8.78, Y0, 2.75, P, { vidrio: 0x2c3639, marco: ACERO });
  ventana('frente', 8.78, 9.97, Y0, 2.75, P, { vidrio: 0x2c3639, marco: ACERO });
  ventana('frente', 7.6, 9.97, 2.75, Y1, P, { vidrio: 0x46565a, marco: 0x3a3d40 });
  ventana('frente', 9.97, 12.3, Y0, Y1, P, { vidrio: 0x4b5c5f, marco: 0x3a3d40 });
  ventana('frente', 12.9, 14.8, Y0, Y1, P, { vidrio: 0x55686c, marco: 0x3a3d40 });
  ventana('frente', 14.8, 15.75, Y0, Y1, P, { vidrio: 0x55686c, marco: 0x3a3d40 });
  ventana('frente', 15.75, 16.4, Y0, Y1, P, { vidrio: 0x66797c, marco: ACERO });
  ventana('frente', 16.4, 17.0, Y0, Y1, P, { vidrio: 0x66797c, marco: ACERO });
  ventana('frente', 17.0, W - 0.1, Y0, Y1, P, { vidrio: 0x7b8d90, marco: 0x3a3d40 });
  // Door pulls
  [6.3, 6.5, 8.68, 8.88, 16.3, 16.5].forEach(x =>
    caja(x - 0.02, x + 0.02, 0.95, 2.3, P - 0.12, P, 'metal', 0xd5d8d9));
  // Frosted films and low panels
  pano('frente', 12.98, 14.72, 0.55, 1.35, P - 0.05, 'liso', 0xa9b2b4);
  pano('frente', 17.08, W - 0.18, 1.2, 2.5, P - 0.05, 'liso', 0xaeb8ba);
  pano('frente', 10.05, 12.22, 0.52, 0.8, P - 0.05, 'liso', 0x8f9698);
  cuad([17.1, 1.4, P - 0.06], [18.7, 2.2, P - 0.06], [18.7, 2.24, P - 0.06], [17.1, 1.44, P - 0.06], 'liso', 0x3a3d40);
  cuad([17.1, 2.2, P - 0.06], [18.7, 1.7, P - 0.06], [18.7, 1.74, P - 0.06], [17.1, 2.24, P - 0.06], 'liso', 0x3a3d40);
  // D1 posters
  [[10.2, 11.05, 0xb5533f], [11.35, 12.2, 0x4f9a46], [13.7, 14.6, 0x9b7a63]].forEach(c => {
    pano('frente', c[0], c[1], 1.95, 3.1, P - 0.055, 'liso', 0xeeeeea);
    pano('frente', c[0] + 0.08, c[1] - 0.08, 2.05, 2.85, P - 0.065, 'liso', c[2]);
  });
  aviso('frente', 15.0, 15.55, 1.75, 2.3, P - 0.07, 'D1', { fondo: 0xd22a26, tinta: 0xffffff });
  // Restaurant menu panel
  pano('frente', 4.55, 5.05, 0.55, 2.4, P - 0.06, 'liso', 0x2a2422);
  pano('frente', 4.62, 4.98, 1.75, 2.1, P - 0.07, 'liso', 0xc9873f);
  pano('frente', 4.62, 4.98, 1.15, 1.5, P - 0.07, 'liso', 0xb86a38);

  // QBANO lettering, each letter in its own colour
  const S = P - 0.16;
  aviso('frente', 4.05, 4.7, 4.02, 4.82, S, 'Q', { fondo: PANEL, tinta: 0xe2962e });
  [['B', 0xd8322c], ['A', 0x3a9a48], ['N', 0x2f62b5], ['O', 0xe58a25]].forEach((l, i) =>
    aviso('frente', 4.7 + i * 0.34, 5.04 + i * 0.34, 4.18, 4.68, S, l[0], { fondo: PANEL, tinta: l[1] }));
  pano('frente', 5.2, 5.95, 4.08, 4.14, S - 0.005, 'liso', 0xd9682a);
  // Tiendas D1 sign
  caja(12.1, 13.05, 3.95, 5.0, P - 0.26, P - 0.13, 'liso', 0xd6241f);
  aviso('frente', 12.14, 13.01, 4.74, 4.96, P - 0.27, 'Tiendas', { fondo: 0xd6241f, tinta: 0xffffff });
  aviso('frente', 12.14, 13.01, 4.08, 4.74, P - 0.27, 'D1', { fondo: 0xd6241f, tinta: 0xffffff });
  aviso('frente', 12.1, 13.05, 3.85, 4.05, P - 0.275, 'de todos!', { fondo: PANEL, tinta: 0x25448f });

  // Side and rear openings of the lower floors
  for (let k = 0; k < 5; k++) {
    const z = 7 + k * 2.9;
    ventana('izq', z, z + 2.3, 4.9, 6.6, 0.3, { vidrio: 0x46565a, marco: NEGRO, nx: 2 });
    if (k > 0) ventana('izq', z, z + 2.3, 0.6, 3.2, 0.3, { vidrio: 0x46565a, marco: NEGRO, nx: 2 });
  }
  for (let k = 0; k < 6; k++) {
    const x = 1.2 + k * 2.85;
    ventana('fondo', x, x + 2.3, 4.9, 6.6, D - 0.3, { vidrio: 0x46565a, marco: NEGRO, nx: 2 });
    if (k !== 2) ventana('fondo', x, x + 2.3, 1.0, 3.2, D - 0.3, { vidrio: 0x46565a, marco: NEGRO, nx: 2 });
    else caja(x, x + 2.3, 0, 2.8, D - 0.35, D - 0.24, 'metal', 0x54585c);
  }

  // ---------- OFFICE BODY: granite bands and ribbon windows ----------
  h(7, D - 0.03, 'liso', SOF, 0.03);
  caja(0.2, W - 0.2, 7, 19.2, 0.8, D - 0.2, 'liso', NEGRO);
  const bandas = [[7, 8.75], [10.7, 12.35], [14.25, 15.9], [17.75, 19.3]];
  bandas.forEach((b, n) => {
    const y0 = b[0], y1 = b[1];
    caja(0.03, W - 0.03, y0, y1, 0.6, D - 0.03, 'liso', GRAN);
    pano('izq', zf(0.03), 0.6, y0, y1, 0.03, 'liso', GRAN);
    pano('der', zf(W - 0.03), 0.6, y0, y1, W - 0.03, 'liso', GRAN);
    for (let i = 0; i < 13; i++) {
      const a = i === 0 ? 0.03 : xs[i], c = i === 12 ? W - 0.03 : xs[i + 1];
      q(a, c, y0, y1, 0, 'liso', (i * 3 + n) % 4 === 0 ? GRAN2 : GRAN);
      if (i > 0) q(a - 0.015, a + 0.015, y0, y1, -0.012, 'liso', JUNTA);
    }
    h(y1, 0.8, 'liso', GRAN2, 0.03);
    if (n > 0) h(y0, 0.8, 'liso', NEGRO, 0.03);
    q(0.03, F, y0, y0 + 0.07, -0.015, 'metal', NEGRO);
    q(F, W - 0.03, y0, y0 + 0.07, -0.015, 'metal', NEGRO);
    juntasLados(y0, y1, 0.015, 0.03, 'liso', JUNTA);
  });
  for (let n = 0; n < 3; n++) {
    const y0 = bandas[n][1], y1 = bandas[n + 1][0];
    for (let i = 0; i < 13; i++) {
      const a = i === 0 ? 0.1 : xs[i], c = i === 12 ? W - 0.1 : xs[i + 1];
      q(a, c, y0, y1, 0.12, 'vidrio', (i + n * 2) % 3 === 0 ? VID2 : VID);
      if (i > 0) q(a - 0.02, a + 0.02, y0, y1, 0.1, 'metal', 0x2f474e);
    }
    q(0.1, F, y1 - 0.12, y1, 0.09, 'metal', NEGRO);
    q(F, W - 0.1, y1 - 0.12, y1, 0.09, 'metal', NEGRO);
    pano('izq', 0.15, D - 0.1, y0, y1, 0.1, 'vidrio', VID2);
    pano('der', 0.15, D - 0.1, y0, y1, W - 0.1, 'vidrio', VID2);
    pano('fondo', 0.1, W - 0.1, y0, y1, D - 0.1, 'vidrio', VID2);
    juntasLados(y0, y1, 0.085, 0.04, 'metal', 0x2f474e);
  }

  // ---------- DARK RECESSED FLOOR ----------
  const R0 = 19.3, R1 = 21;
  caja(1, W - 1, R0 - 0.1, R1, 1.6, D - 1, 'vidrio', 0x34444a);
  for (let i = 1; i < 13; i++) {
    const x = 1 + (W - 2) * i / 13;
    pano('frente', x - 0.03, x + 0.03, R0, R1, 1.58, 'metal', NEGRO);
    pano('fondo', x - 0.03, x + 0.03, R0, R1, D - 0.98, 'metal', NEGRO);
  }
  for (let i = 1; i < 14; i++) {
    const z = 1.6 + (D - 2.6) * i / 14;
    pano('izq', z - 0.03, z + 0.03, R0, R1, 0.98, 'metal', NEGRO);
    pano('der', z - 0.03, z + 0.03, R0, R1, W - 0.98, 'metal', NEGRO);
  }

  // ---------- UPPER GLASS VOLUME (4 storeys) ----------
  const T0 = 21, T1 = 34.6, PH = (T1 - T0) / 4;
  h(T0, D - 0.05, 'liso', 0x33373b, 0.05);
  caja(0.05, W - 0.05, T0, T1, 0.62, D - 0.05, 'vidrio', VTOP);
  pano('izq', zf(0.05), 0.62, T0, T1, 0.05, 'vidrio', VTOP);
  pano('der', zf(W - 0.05), 0.62, T0, T1, W - 0.05, 'vidrio', VTOP);
  for (let j = 0; j < 4; j++) {
    const y0 = T0 + j * PH, y1 = y0 + PH;
    for (let i = 0; i < 13; i++) {
      const a = i === 0 ? 0.05 : xs[i], c = i === 12 ? W - 0.05 : xs[i + 1];
      q(a, c, y0, y1, 0, 'vidrio', (i * 2 + j * 3) % 5 === 0 ? VTOP2 : VTOP);
    }
    // Slab edge and transom lines
    [[y0, 0.12], [y0 + 1.0, 0.04]].forEach(l => {
      q(0.05, F, l[0], l[0] + l[1], -0.02, 'metal', 0x35525a);
      q(F, W - 0.05, l[0], l[0] + l[1], -0.02, 'metal', 0x35525a);
      pano('izq', 0.05, D - 0.05, l[0], l[0] + l[1], 0.025, 'metal', 0x35525a);
      pano('der', 0.05, D - 0.05, l[0], l[0] + l[1], W - 0.025, 'metal', 0x35525a);
      pano('fondo', 0.05, W - 0.05, l[0], l[0] + l[1], D - 0.025, 'metal', 0x35525a);
    });
  }
  for (let i = 1; i < 13; i++) q(xs[i] - 0.02, xs[i] + 0.02, T0, T1, -0.025, 'metal', 0x35525a);
  juntasLados(T0, T1, 0.02, 0.04, 'metal', 0x35525a);

  // ---------- ROOF ----------
  h(T1, 0.8, 'concreto', 0x8f9190, 0.05);
  techo(0.05, W - 0.05, 0.62, D - 0.05, T1 + 0.02, 'concreto', 0x8f9190);
  const T2 = 35.1;
  q(0.05, F, T1, T2, 0, 'vidrio', VTOP);
  q(F, W - 0.05, T1, T2, 0, 'vidrio', VTOP);
  q(0.05, F, T1, T2, 0.15, 'liso', 0x8a8d8e);
  q(F, W - 0.05, T1, T2, 0.15, 'liso', 0x8a8d8e);
  [[0.05, F], [F, W - 0.05]].forEach(s => cuad(
    [s[0], T2, zf(s[0])], [s[1], T2, zf(s[1])],
    [s[1], T2, zf(s[1]) + 0.15], [s[0], T2, zf(s[0]) + 0.15], 'metal', 0x5d6568));
  caja(0.05, 0.2, T1, T2, 0.06, D - 0.05, 'metal', 0x5d7f88);
  caja(W - 0.2, W - 0.05, T1, T2, 0.06, D - 0.05, 'metal', 0x5d7f88);
  caja(0.2, W - 0.2, T1, T2, D - 0.2, D - 0.05, 'metal', 0x5d7f88);
  // Lift and plant room, equipment
  caja(6, 13, T1, 37, 9, 16, 'concreto', 0x85878a);
  techo(6.15, 12.85, 9.15, 15.85, 36.995, 'concreto', 0x9a9c9b);
  for (let k = 0; k < 7; k++) {
    pano('frente', 7, 9.4, 35.2 + k * 0.18, 35.29 + k * 0.18, 8.98, 'metal', 0x4d5155);
  }
  caja(10.8, 11.7, T1, 36.6, 8.95, 9.05, 'metal', 0x565b5f);
  for (let k = 0; k < 3; k++) {
    caja(2.2, 4.0, T1, 35.8, 8 + k * 2.6, 9.8 + k * 2.6, 'metal', 0xa9adae);
    techo(2.5, 3.7, 8.3 + k * 2.6, 9.5 + k * 2.6, 35.81, 'metal', 0x3c4043);
  }
}
