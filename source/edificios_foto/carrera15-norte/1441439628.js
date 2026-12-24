export const medidas = { ancho: 23.2, fondo: 13.8, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.95, G = 1.5, R = 23.1, RB = 19.0, N = 9.5, B = 13.4, F = -1.0;
  const S0 = 4.7, S1 = 5.45, W1 = 7.5, P1 = 8.6;
  const AZUL = 0x2f4a80, AZULOSC = 0x1f2f66, BLANCO = 0xd3d0cb, GRIS = 0x5b616b, CONC = 0x9c9890;
  const NEGRO = 0x1d1e21, VID = 0x5d6c72, VOSC = 0x2a3338, PERSI = 0xbfcac8, MENTA = 0x93d3c2;

  // ---------- massing ----------
  caja(G, R, 0, S0, 0.3, N, 'liso', GRIS);
  caja(G, RB, 0, S0, N, B, 'liso', GRIS);
  caja(L, R, S0, S1, F, N, 'concreto', BLANCO);
  caja(L, RB, S0, S1, N, B, 'concreto', BLANCO);
  caja(L, R, S1, W1, F, N, 'liso', BLANCO);
  caja(L, RB, S1, W1, N, B, 'liso', BLANCO);
  // blue parapet around the roof terrace
  const t = 0.2;
  caja(L, R, W1, P1, F, F + t, 'liso', AZUL);
  caja(L, L + t, W1, P1, F + t, B, 'liso', AZUL);
  caja(R - t, R, W1, P1, F + t, N, 'liso', AZUL);
  caja(RB, R - t, W1, P1, N - t, N, 'liso', AZUL);
  caja(RB - t, RB, W1, P1, N - t, B, 'liso', AZUL);
  caja(L + t, RB - t, W1, P1, B - t, B, 'liso', AZUL);
  techo(L + t, R - t, F + t, N - t, W1 + 0.05, 'concreto', 0x9a9893);
  techo(L + t, RB - t, N - t, B - t, W1 + 0.05, 'concreto', 0x9a9893);
  // pale coping and glass balustrade
  caja(L, R, P1, P1 + 0.06, F, F + t, 'metal', 0xc9ced2);
  caja(L, L + t, P1, P1 + 0.06, F + t, B, 'metal', 0xc9ced2);
  baranda('frente', L + 0.05, R - 0.05, P1 + 0.06, F + 0.1, {alto: 0.95, color: 0x8d999f, vidrio: 0xa9c3d0});
  baranda('izq', F + 0.1, B - 0.1, P1 + 0.06, L + 0.1, {alto: 0.95, color: 0x8d999f, vidrio: 0xa9c3d0});
  baranda('der', F + 0.1, N - 0.1, P1, R - 0.1, {alto: 0.95, color: 0x8d999f, vidrio: 0xa9c3d0});
  // blue fin and post on the terrace edge
  caja(5.35, 5.45, W1, 9.85, F + 0.2, 0.4, 'liso', AZULOSC);
  caja(12.6, 12.68, W1, 9.85, F + 0.2, F + 0.3, 'metal', 0x4a5057);

  // ---------- rooftop stair volume with metal canopy ----------
  caja(19.2, 22.2, W1, 10.9, 2.0, 5.2, 'liso', 0xe6e7e6);
  caja(17.9, 19.2, W1, 10.2, 1.8, 4.6, 'liso', 0xdedfde);
  caja(18.5, 19.1, 8.9, 9.6, 1.55, 1.8, 'metal', 0xc8cac8);
  pano('frente', 20.68, 20.72, 7.6, 10.9, 1.98, 'liso', 0xb4b8b8);
  const cy = z => 11.6 - (z - 0.9) * 0.16;
  cuad([17.4, cy(0.9), 0.9], [22.7, cy(0.9), 0.9], [22.7, cy(5.6), 5.6], [17.4, cy(5.6), 5.6], 'metal', 0xb5b3aa);
  for (let i = 0; i <= 12; i++) {
    const x = 17.42 + i * 0.435;
    cuad([x, cy(0.9) + 0.02, 0.9], [x + 0.06, cy(0.9) + 0.02, 0.9], [x + 0.06, cy(5.6) + 0.02, 5.6], [x, cy(5.6) + 0.02, 5.6], 'metal', 0x8d8c86);
  }
  caja(17.4, 22.7, 11.46, 11.6, 0.9, 1.0, 'metal', 0x34373b);
  caja(17.4, 22.7, 10.74, 10.86, 5.5, 5.6, 'metal', 0x34373b);
  for (const x of [17.45, 19.9, 22.5]) {
    caja(x, x + 0.1, W1, 11.5, 1.0, 1.1, 'metal', 0x34373b);
    caja(x, x + 0.1, W1, 10.8, 5.45, 5.55, 'metal', 0x34373b);
  }

  // ---------- upper floor, main facade ----------
  const M = [L, 2.6, 4.2, 5.75, 7.35, 8.95, 10.55, 12.15, 13.75, 15.3, 16.9, 18.6, 20.3];
  const vent = [2, 5, 8];
  for (let i = 0; i < M.length - 1; i++) {
    const a = M[i], b = M[i + 1];
    ventana('frente', a, b, S1, W1, F, {vidrio: VID, marco: 0x4b5358, grosor: 0.035, saliente: 0.05});
    if (i >= 2 && i <= 9) {
      const top = vent.includes(i) ? W1 - 0.3 : W1 - 0.04;
      pano('frente', a + 0.04, b - 0.04, 6.5, top, F - 0.045, 'liso', PERSI);
    }
    if (vent.includes(i)) {
      const m = (a + b) / 2;
      ventana('frente', a, m, W1 - 0.3, W1, F, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, saliente: 0.08});
      ventana('frente', m, b, W1 - 0.3, W1, F, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, saliente: 0.08});
    }
  }
  for (const x of [5.75, 10.55, 15.3, 20.3]) caja(x - 0.04, x + 0.04, S1, W1, F - 0.08, F, 'metal', NEGRO);
  caja(L, 20.34, W1 - 0.05, W1 + 0.03, F - 0.09, F, 'metal', NEGRO);
  caja(L, 20.34, S1 - 0.03, S1 + 0.04, F - 0.09, F, 'metal', 0x55595c);
  for (const x of [1.2, 17.3]) {
    aviso('frente', x, x + 1.0, 6.38, 6.68, F - 0.08, 'ARRIENDA', {fondo: 0xf0eeee, tinta: 0xc02a2a});
    aviso('frente', x, x + 1.0, 6.14, 6.38, F - 0.08, '304 381 7943', {fondo: 0xf0eeee, tinta: 0x222222});
    aviso('frente', x, x + 1.0, 5.9, 6.14, F - 0.08, '320 882 6444', {fondo: 0xf0eeee, tinta: 0x222222});
  }
  ventana('frente', 20.95, 21.8, 6.85, 7.45, F, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
  ventana('frente', 21.95, 22.8, 6.85, 7.45, F, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});

  // ---------- upper floor, left side ----------
  const nz = 9, dz = (B - 0.2 - F) / nz;
  for (let i = 0; i < nz; i++) {
    const a = F + i * dz, b = a + dz;
    ventana('izq', a, b, S1, W1, L, {vidrio: VID, marco: 0x4b5358, grosor: 0.035, saliente: 0.05});
    if (i % 3 === 2) {
      ventana('izq', a, (a + b) / 2, W1 - 0.3, W1, L, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, saliente: 0.07});
      ventana('izq', (a + b) / 2, b, W1 - 0.3, W1, L, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, saliente: 0.07});
    }
    if (i > 0 && i !== 4 && i !== 5) pano('izq', a + 0.04, b - 0.04, 6.4, i % 3 === 2 ? W1 - 0.3 : W1 - 0.04, L - 0.045, 'liso', PERSI);
  }

  // ---------- ground floor: pillars and base ----------
  caja(G, 1.85, 0, S0, 0, 0.3, 'liso', 0x3f434a);
  caja(3.6, 3.9, 0, S0, -0.05, 0.3, 'metal', NEGRO);
  caja(7.45, 7.95, 0, S0, 0, 0.3, 'concreto', CONC);
  caja(13.9, 14.3, 0, S0, 0, 0.3, 'concreto', CONC);
  caja(20.15, 20.65, 0, S0, 0, 0.3, 'liso', AZULOSC);
  caja(22.4, R, 0, S0, 0, 0.3, 'liso', AZULOSC);
  caja(1.85, 7.45, 0, 0.14, -0.2, 0.3, 'concreto', 0xb5b3ae);
  caja(7.95, 13.9, 0, 0.14, -0.2, 0.3, 'concreto', 0xa09b92);
  caja(14.3, 20.15, 0, 0.1, -0.1, 0.3, 'concreto', 0xa09b92);
  caja(20.65, 22.4, 0, 0.1, 0, 0.3, 'concreto', 0xa09b92);

  // --- bookshop (Fondo de Cultura) ---
  ventana('frente', 1.85, 3.6, 0.14, 3.3, 0.3, {vidrio: VOSC, marco: NEGRO, nx: 2});
  ventana('frente', 1.85, 3.6, 3.3, S0, 0.3, {vidrio: VOSC, marco: NEGRO});
  ventana('frente', 3.9, 7.45, 0.14, S0, 0.3, {vidrio: VOSC, marco: 0x3a4042, nx: 3, grosor: 0.05});
  const libros = [0x3f7f95, 0xd9d4c4, 0x2f5d50, 0x7fb0b8, 0xb5573f, 0x35507a, 0xc9b25e];
  rejilla(4.0, 7.35, 0.3, 1.95, 15, 5, (a0, a1, y0, y1, i, j) => {
    if (j === 2) return;
    pano('frente', a0, a1, y0, y1, 0.23, 'liso', libros[(i * 3 + j * 5) % 7]);
  }, {margenX: 0.03, margenY: 0.05});
  for (const y of [0.22, 0.93]) caja(3.9, 7.45, y, y + 0.07, 0.2, 0.3, 'liso', 0xa48a4c);
  caja(3.8, 7.4, 3.6, 4.4, -0.2, 0.0, 'metal', 0x2a2a2c);
  for (const x of [4.4, 5.6, 6.8]) caja(x, x + 0.05, 4.4, S0, -0.12, -0.07, 'metal', NEGRO);
  aviso('frente', 3.85, 4.45, 3.65, 4.35, -0.22, 'cfe', {fondo: 0xa8353c, tinta: 0xffffff});
  aviso('frente', 4.45, 6.75, 4.0, 4.35, -0.22, 'LIBRERÍA DEL FONDO', {fondo: 0xd8d6d0, tinta: 0x2b2b2b});
  aviso('frente', 4.45, 6.75, 3.65, 4.0, -0.22, 'MARÍA MERCEDES CARRANZA', {fondo: 0x232325, tinta: 0xf0f0f0});
  pano('frente', 6.75, 7.35, 3.65, 4.35, -0.22, 'liso', 0xd8d6d0);
  cuad([6.85, 3.65, -0.23], [7.33, 3.65, -0.23], [7.25, 4.25, -0.23], [6.95, 4.25, -0.23], 'liso', 0x2b2b2b);
  cuad([6.98, 3.75, -0.24], [7.15, 3.75, -0.24], [7.17, 4.1, -0.24], [6.97, 4.1, -0.24], 'liso', 0xcfcac2);
  // red corner sign
  caja(1.3, 1.95, 3.75, 4.55, -0.25, 0.02, 'metal', 0x2a2226);
  aviso('frente', 1.34, 1.91, 3.8, 4.5, -0.27, 'cfe', {fondo: 0xa8353c, tinta: 0xffffff});
  aviso('izq', -0.23, 0.0, 3.8, 4.5, 1.28, 'cfe', {fondo: 0xa8353c, tinta: 0xffffff});

  // --- Drogueria Colsubsidio ---
  rejilla(7.95, 13.9, 2.5, 3.8, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: 0x1b2024, marco: 0x4b4e52}));
  ventana('frente', 7.95, 10.0, 0.14, 2.5, 0.3, {vidrio: 0x3b474d, marco: 0x8a8f92, nx: 7, ny: 7, grosor: 0.03});
  ventana('frente', 10.0, 12.05, 0.14, 2.5, 0.3, {vidrio: 0x15181b, marco: 0x9a9ea0, nx: 2});
  ventana('frente', 12.05, 13.9, 0.14, 2.5, 0.3, {vidrio: 0x5c6e76, marco: 0x8a8f92, nx: 6, ny: 7, grosor: 0.03});
  pano('frente', 13.2, 13.82, 0.25, 2.4, 0.22, 'liso', 0xcfd6d6);
  for (let i = 1; i < 9; i++) pano('frente', 13.2, 13.82, 0.25 + i * 0.24, 0.28 + i * 0.24, 0.21, 'liso', 0x7e898c);
  pano('frente', 12.15, 13.2, 0.25, 0.75, 0.22, 'liso', 0x2467b4);
  aviso('frente', 12.25, 13.1, 0.85, 1.95, 0.2, '10%', {fondo: 0xe9e6ee, tinta: 0x6b4591});
  aviso('frente', 9.05, 9.5, 0.7, 1.4, 0.2, '10%', {fondo: 0xe9e6ee, tinta: 0x4d4a96});
  pano('frente', 9.05, 9.5, 1.5, 2.0, 0.2, 'liso', 0x8895c0);
  caja(7.95, 13.9, 3.8, S0, -0.15, 0.3, 'liso', 0x4b2358);
  pano('frente', 7.97, 13.88, 3.83, 4.68, -0.16, 'liso', 0x55265f);
  aviso('frente', 9.6, 12.3, 4.13, 4.62, -0.18, 'Droguería', {fondo: 0x55265f, tinta: 0xffffff});
  aviso('frente', 10.8, 12.3, 3.88, 4.13, -0.18, 'Colsubsidio', {fondo: 0x55265f, tinta: 0xffffff});
  cuad([8.95, 4.26, -0.19], [9.2, 4.26, -0.19], [9.5, 4.6, -0.19], [9.27, 4.6, -0.19], 'liso', 0xf2b632);
  cuad([8.95, 4.26, -0.19], [9.2, 4.26, -0.19], [9.5, 3.92, -0.19], [9.27, 3.92, -0.19], 'liso', 0xe29a28);
  cuad([9.25, 4.26, -0.19], [9.37, 4.4, -0.19], [9.55, 4.4, -0.19], [9.55, 4.12, -0.19], 'liso', 0xf2b632);
  cuad([13.0, 4.68, -0.18], [13.88, 4.68, -0.18], [13.88, 3.83, -0.18], [13.44, 4.255, -0.18], 'liso', 0xf3bd3a);

  // --- Petunia ---
  rejilla(14.3, 20.15, 4.05, S0, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 0.3, {vidrio: VOSC, marco: NEGRO}));
  ventana('frente', 14.3, 17.0, 0.1, 3.0, 0.3, {vidrio: 0x55646a, marco: NEGRO, ny: 1});
  ventana('frente', 17.0, 18.5, 0.1, 2.5, 0.3, {vidrio: 0x1d2225, marco: NEGRO, nx: 2});
  ventana('frente', 17.0, 18.5, 2.5, 3.0, 0.3, {vidrio: VOSC, marco: NEGRO});
  ventana('frente', 18.5, 20.15, 0.1, 3.0, 0.3, {vidrio: 0x55646a, marco: NEGRO});
  caja(14.3, 20.15, 2.98, 4.08, 0.12, 0.3, 'liso', 0x3b1c16);
  for (let i = 0; i < 8; i++) caja(14.3, 20.15, 3.0 + i * 0.135, 3.095 + i * 0.135, 0.03, 0.12, 'liso', 0x77392a);
  aviso('frente', 17.45, 17.95, 2.58, 2.8, 0.2, '109-11', {fondo: 0xe8e8e4, tinta: 0x222222});
  // mannequins shown in the window as flat dresses
  const vest = [[14.8, 0x2f9a63], [15.45, 0x7fa9a5], [16.2, 0xe2d774], [18.95, 0xa99bd0], [19.6, 0x6d3478]];
  for (const [x, c] of vest) {
    cuad([x - 0.24, 0.45, 0.22], [x + 0.24, 0.45, 0.22], [x + 0.1, 1.75, 0.22], [x - 0.1, 1.75, 0.22], 'liso', c);
    pano('frente', x - 0.06, x + 0.06, 1.8, 2.08, 0.22, 'liso', 0xe4dfd8);
  }
  // round sign
  const cx = 17.3, cyy = 3.6, r = 0.88, n = 28, zf = -0.2;
  const pt = (k, z) => [cx + r * Math.cos(2 * Math.PI * k / n), cyy + r * Math.sin(2 * Math.PI * k / n), z];
  for (let k = 0; k < n; k += 2) cuad([cx, cyy, zf], pt(k, zf), pt(k + 1, zf), pt(k + 2, zf), 'liso', MENTA);
  for (let k = 0; k < n; k++) cuad(pt(k, zf), pt(k + 1, zf), pt(k + 1, 0.12), pt(k, 0.12), 'liso', 0x6fae9f);
  aviso('frente', cx - 0.68, cx + 0.68, 3.4, 3.88, zf - 0.02, 'Petunia', {fondo: MENTA, tinta: 0xa08b62});
  // planters
  for (const [a, b] of [[14.5, 15.65], [15.7, 16.85], [18.6, 19.5], [19.55, 20.4]]) {
    caja(a, b, 0, 0.27, -0.4, 0, 'liso', MENTA);
    caja(a + 0.05, b - 0.05, 0.27, 0.36, -0.35, -0.05, 'liso', 0x7d8a58);
    pano('frente', a, b, 0.12, 0.15, -0.41, 'liso', 0x64a596);
  }

  // --- right-hand unit ---
  ventana('frente', 20.65, 22.4, 2.75, S0, 0.3, {vidrio: 0x5f7476, marco: 0x55595c});
  caja(20.65, 22.4, 2.45, 2.75, 0.1, 0.3, 'liso', AZULOSC);
  ventana('frente', 20.65, 22.4, 0.1, 2.45, 0.3, {vidrio: 0xb9c6c9, marco: 0x8d9396, nx: 2});
  pano('frente', 20.75, 21.48, 0.9, 1.7, 0.22, 'liso', 0xd2dadb);
  aviso('frente', 21.6, 22.3, 2.0, 2.3, 0.2, 'GLOBAL', {fondo: 0xe2e7e8, tinta: 0x27406e});

  // ---------- left side, ground floor ----------
  pano('izq', 0.3, B, 0, 0.12, G - 0.01, 'liso', 0x43474e);
  ventana('izq', 1.2, 6.9, 0.2, 1.95, G, {vidrio: VOSC, marco: NEGRO, nx: 3, grosor: 0.09, saliente: 0.12});
  ventana('izq', 1.2, 6.9, 2.7, 4.45, G, {vidrio: 0x2d3437, marco: 0x3a3d42, nx: 3, grosor: 0.05});
  const arbol = (z, y, rz, ry, c) => {
    const x = G - 0.08, m = 12;
    const q = k => [x, y + ry * Math.sin(2 * Math.PI * k / m), z + rz * Math.cos(2 * Math.PI * k / m)];
    for (let k = 0; k < m; k += 2) cuad([x, y, z], q(k), q(k + 1), q(k + 2), 'liso', c);
    pano('izq', z - 0.05, z + 0.05, 2.75, y, x - 0.01, 'liso', 0xe6e2d2);
  };
  arbol(1.85, 3.75, 0.42, 0.62, 0xb9b866);
  arbol(5.7, 3.75, 0.45, 0.55, 0x9cae4c);
  arbol(6.4, 3.65, 0.4, 0.6, 0xc4473c);
  cuad([G - 0.08, 2.75, 2.5], [G - 0.08, 2.75, 3.1], [G - 0.08, 3.5, 3.0], [G - 0.08, 3.4, 2.6], 'liso', 0xe0e0da);
  aviso('izq', 3.4, 5.0, 3.3, 3.9, G - 0.08, 'Librería', {fondo: 0x2d3437, tinta: 0xd8a24a});
  caja(G - 0.1, G, 3.1, 3.5, 7.5, 9.2, 'metal', 0x26272a);
  aviso('izq', 7.53, 9.17, 3.13, 3.47, G - 0.12, 'LIBRERÍA DEL FONDO', {fondo: 0xd8d6d0, tinta: 0x2b2b2b});
  caja(G - 0.35, G, 2.1, 2.8, 11.6, 12.5, 'metal', 0xb9bab6);
  pano('izq', 11.75, 12.35, 2.2, 2.7, G - 0.36, 'metal', 0x55585a);

  // ---------- right side ----------
  pano('der', 0.3, N, 0, S0, R + 0.01, 'liso', BLANCO);
  pano('der', 0.0, 1.0, 0, S0, R + 0.02, 'liso', AZULOSC);
  pano('der', 1.0, N, 3.0, 3.7, R + 0.02, 'liso', AZULOSC);
  for (const z of [1.6, 4.2, 6.8]) {
    ventana('der', z, z + 1.8, 6.6, 7.4, R, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
    ventana('der', z, z + 1.8, 1.0, 2.6, R + 0.01, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
  }

  // ---------- back (inferred) ----------
  for (let i = 0; i < 5; i++) {
    const a = 2.2 + i * 3.4;
    ventana('fondo', a, a + 2.0, 6.0, 7.3, B, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
    if (i !== 2) ventana('fondo', a, a + 2.0, 2.4, 3.7, B, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
  }
  pano('fondo', 9.3, 10.4, 0, 2.3, B + 0.02, 'metal', 0x4a4e53);
  ventana('fondo', 20.2, 22.0, 6.2, 7.3, N, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
}
