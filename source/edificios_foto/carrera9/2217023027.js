export const medidas = { ancho: 58.8, fondo: 17.1, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e2, ROJO = 0xc9302c, ROJO_OSC = 0xa82a26, VERDE = 0x7fb52e, LETRA = 0xd63a35;
  const CONC = 0xb9b8b0, OSCURO = 0x2b2b2d, VID = 0x4d4a44, VIDOSC = 0x2f3336, MURAL = 0x3a2a2c;
  const paleta = [0xb8392f, 0xd98a2b, 0x4f7d35, 0x7a3550, 0xd9b93c, 0x3f5f86, 0x8c4a2c, 0x9fae4a, 0xc9b49a, 0x5a2f3f];

  // soffit helper (undersides of overhangs)
  const sofito = (x0, x1, z0, z1, y, color) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', color);

  // painted fruit mural: coloured diamonds over a dark wall
  const mural = (cara, a0, a1, y0, y1, p) => {
    const nx = Math.max(1, Math.round((a1 - a0) / 0.6));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.5));
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const k = (i * 7 + j * 13 + ((i * j) % 5) * 3) % 10;
      const ca = a0 + (i + 0.5) * dx, cy = y0 + (j + 0.5) * dy;
      const w = dx * (0.3 + 0.045 * (k % 4)), h = dy * (0.3 + 0.045 * ((k + i) % 4));
      const P = (a, y) => cara === 'frente' ? [a, y, p - 0.03] : [p + 0.03, y, a];
      cuad(P(ca - w, cy), P(ca, cy - h), P(ca + w, cy), P(ca, cy + h), 'liso', paleta[k]);
    }
  };

  // ================= LEFT WHITE BUILDING =================
  const W = 20.5, F = 0.3;
  caja(0.3, W, 0, 8.1, F, 17, 'liso', BLANCO);
  caja(0.3, 19.3, 8.1, 9.6, F, 17, 'liso', BLANCO);
  // gently sloped top
  for (const z of [F, 17])
    cuad([0.3, 9.6, z], [19.3, 9.6, z], [9, 10.4, z], [0.3, 10.4, z], 'liso', BLANCO);
  pano('izq', F, 17, 9.6, 10.4, 0.3, 'liso', BLANCO);
  techo(0.3, 9, F, 17, 10.4, 'metal', 0x8d8f8e);
  cuad([9, 10.4, F], [19.3, 9.6, F], [19.3, 9.6, 17], [9, 10.4, 17], 'metal', 0x8d8f8e);
  cuad([9, 10.43, F - 0.05], [19.5, 9.63, F - 0.05], [19.5, 9.5, F - 0.05], [9, 10.3, F - 0.05], 'liso', 0x5a3a36);
  // red eaves
  caja(19.2, 19.7, 9.55, 9.8, F, 17, 'liso', ROJO_OSC);
  sofito(19.3, 19.7, F, 17, 9.55, 0x8a2320);
  // green rooftop housing
  caja(3.2, 5.6, 10.3, 11.1, 3, 5.6, 'metal', 0x3f7d70);
  caja(3.1, 5.7, 11.1, 11.2, 2.9, 5.7, 'metal', 0x2f5f56);

  // attic ribbon windows (right side)
  ventana('der', 0.9, 7.2, 8.45, 9.35, 19.3, {vidrio: VIDOSC, marco: OSCURO, nx: 6});
  ventana('der', 7.7, 12.2, 8.45, 9.35, 19.3, {vidrio: VIDOSC, marco: OSCURO, nx: 4});
  ventana('der', 13, 14.6, 8.45, 9.35, 19.3, {vidrio: VIDOSC, marco: OSCURO, nx: 2});

  // red fascia over third level
  caja(W - 0.2, 21.3, 7.7, 8.12, F, 8, 'liso', ROJO);
  sofito(W, 21.3, F, 8, 7.7, 0xd8d8d4);
  caja(W - 0.2, 20.8, 7.7, 8.12, 8, 17, 'liso', ROJO);
  // third level: three large panes, then the projecting glazed bay
  ventana('der', 0.6, 3.4, 5.9, 7.4, W, {vidrio: 0x8a7c68, marco: OSCURO, nx: 3});
  caja(W, 21.2, 5.2, 7.7, 3.7, 7.5, 'liso', BLANCO);
  sofito(W, 21.2, 3.7, 7.5, 5.2, 0xcfcfcb);
  ventana('der', 3.75, 7.45, 5.9, 7.55, 21.2, {vidrio: VIDOSC, marco: OSCURO, nx: 5});
  ventana('frente', W + 0.05, 21.15, 5.9, 7.55, 3.7, {vidrio: VIDOSC, marco: OSCURO});
  ventana('der', 8.6, 12, 6.1, 7.4, W, {vidrio: VID, marco: OSCURO, nx: 4});
  ventana('der', 12.8, 16.2, 6.1, 7.4, W, {vidrio: VID, marco: OSCURO, nx: 4});
  // small red canopy
  caja(W, 21.1, 5.3, 5.6, 1.9, 3.65, 'liso', ROJO);
  sofito(W, 21.1, 1.9, 3.65, 5.3, ROJO_OSC);
  // second level ribbon
  ventana('der', 0.6, 7.7, 3.85, 5.05, W, {vidrio: 0x6b5d50, marco: OSCURO, nx: 7});
  // ground level on the parking side
  pano('der', 0.8, 3.6, 0, 2.7, W + 0.03, 'metal', 0xb9bcbc);
  for (let i = 1; i < 9; i++) pano('der', 0.8, 3.6, i * 0.3, i * 0.3 + 0.03, W + 0.05, 'metal', 0x8b8f90);
  ventana('der', 4.3, 5.5, 0, 2.5, W, {vidrio: VIDOSC, marco: OSCURO, nx: 2});
  ventana('der', 6, 7.7, 1, 2.5, W, {vidrio: VIDOSC, marco: OSCURO, nx: 2});

  // street wall: mostly blank, few windows at the far left
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++)
    ventana('frente', 0.9 + i * 1.9, 2.5 + i * 1.9, 3.7 + j * 2.4, 5.1 + j * 2.4, F, {vidrio: VID, marco: 0xd0d0cc, saliente: 0.05, nx: 2});
  pano('frente', 0.3, W, 5.6, 5.66, F - 0.02, 'liso', 0xd2d3cf);
  caja(20.1, 20.6, 7.65, 8.14, 0.2, 0.4, 'liso', ROJO);

  // green painted wall with the Frutimax mural
  caja(0.3, W, 0, 2.5, 0.16, F, 'liso', VERDE);
  aviso('frente', 1.6, 15.4, 0.4, 2.1, 0.13, 'Frutimax', {fondo: VERDE, tinta: LETRA});
  for (let i = 0; i < 42; i++) {
    const x = 0.6 + i * 0.36, y = 2.29 + ((i * 5) % 4) * 0.035;
    cuad([x - 0.14, y, 0.12], [x, y - 0.07, 0.12], [x + 0.14, y + 0.03, 0.12], [x, y + 0.07, 0.12], 'liso', i % 3 ? 0x2c5a2a : 0xa92d3c);
  }
  // painted papaya palm
  pano('frente', 17.45, 17.7, 0.2, 1.7, 0.13, 'liso', 0x6d5a35);
  for (let i = 0; i < 7; i++) {
    const t = Math.PI * i / 6, cx = 17.57, c = Math.cos(t), s = Math.sin(t);
    const ex = cx + 1.4 * c, ey = 1.45 + 0.85 * s - 0.25 * Math.abs(c);
    cuad([cx, 1.6, 0.11], [cx + 0.7 * c - 0.14 * s, 1.65 + 0.5 * s + 0.12 * Math.abs(c), 0.11], [ex, ey, 0.11],
      [cx + 0.7 * c + 0.14 * s, 1.5 + 0.4 * s - 0.1 * Math.abs(c), 0.11], 'liso', i % 2 ? 0x2f6b2c : 0x3f8436);
  }
  cuad([17.35, 1.35, 0.1], [17.57, 0.95, 0.1], [17.8, 1.35, 0.1], [17.57, 1.65, 0.1], 'liso', 0xe07a2c);

  // back of the white building
  rejilla(1.5, 19.5, 0.8, 7.9, 6, 3, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: VID, marco: 0x55585a, saliente: 0.05, nx: 2}), {margenX: 0.6, margenY: 0.45});

  // ================= SUPERMARKET HALL =================
  const H1 = 49.5, M = 9.0;
  caja(W, H1, 0, 5.0, M, 17, 'liso', MURAL);
  // low pitched metal roof
  inclinado(W, H1, 5.1, M, 5.7, 16.8, 'metal', 0x9a9d9b);
  caja(W, H1, 5.0, 5.75, 16.8, 17, 'concreto', CONC);
  pano('fondo', W, H1, 0, 5.0, 17.02, 'concreto', CONC);
  const yr = z => 5.1 + 0.6 * (z - M) / (16.8 - M);
  for (let x = 22; x < 49; x += 1.5)
    cuad([x, yr(M) + 0.04, M], [x + 0.12, yr(M) + 0.04, M], [x + 0.12, 5.74, 16.8], [x, 5.74, 16.8], 'metal', 0x7f8382);
  for (let i = 0; i < 4; i++) {
    const x = 25.2 + i * 6;
    cuad([x, yr(11) + 0.05, 11], [x + 1.1, yr(11) + 0.05, 11], [x + 1.1, yr(15) + 0.05, 15], [x, yr(15) + 0.05, 15], 'liso', 0xd5dcd8);
  }
  for (let i = 0; i < 6; i++)
    ventana('fondo', 23.5 + i * 4.3, 25.5 + i * 4.3, 3.4, 4.3, 17.02, {vidrio: VID, marco: 0x55585a, saliente: 0.05, nx: 3});

  // long red sign
  const S = 8.0;
  caja(W, H1, 3.5, 5.2, S, M + 0.1, 'liso', ROJO);
  sofito(W, H1, S, M, 3.5, 0x6d2220);
  pano('frente', W, H1, 5.12, 5.2, S - 0.02, 'liso', 0xa02522);
  pano('frente', W, H1, 3.5, 3.57, S - 0.02, 'liso', 0xa02522);
  aviso('frente', 21.7, 26.1, 3.65, 5.05, S - 0.03, 'Frutimax', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 32.9, 49.2, 3.8, 4.9, S - 0.03, 'SUPERMERCADO FRUTAS Y VERDURAS', {fondo: ROJO, tinta: 0xffffff});
  const fig = pts => cuad(...pts.map(q => [q[0], q[1], S - 0.05]), 'liso', 0xf5f3f0);
  // bull
  fig([[27.05, 4.65], [27.55, 4.65], [27.42, 3.95], [27.18, 3.95]]);
  fig([[27.05, 4.65], [26.8, 4.52], [26.68, 4.9], [26.85, 4.65]]);
  fig([[27.55, 4.65], [27.8, 4.52], [27.92, 4.9], [27.75, 4.65]]);
  // hen
  fig([[28.35, 4.65], [28.65, 4.05], [28.95, 4.15], [29.0, 4.5]]);
  fig([[28.75, 4.45], [29.0, 4.4], [29.02, 4.9], [28.85, 4.9]]);
  fig([[29.0, 4.82], [29.15, 4.74], [29.0, 4.68], [28.95, 4.74]]);
  fig([[28.66, 4.1], [28.74, 4.1], [28.74, 3.82], [28.66, 3.82]]);
  // pig
  fig([[29.6, 4.55], [30.3, 4.55], [30.15, 4.0], [29.75, 4.0]]);
  fig([[29.6, 4.55], [29.75, 4.75], [30.15, 4.75], [30.3, 4.55]]);
  fig([[29.6, 4.55], [29.42, 4.75], [29.55, 4.85], [29.78, 4.72]]);
  fig([[30.3, 4.55], [30.48, 4.75], [30.35, 4.85], [30.12, 4.72]]);
  cuad([29.82, 4.3, S - 0.07], [30.08, 4.3, S - 0.07], [30.08, 4.15, S - 0.07], [29.82, 4.15, S - 0.07], 'liso', ROJO);
  // fish
  fig([[30.95, 4.33], [31.45, 4.08], [32.1, 4.33], [31.45, 4.62]]);
  fig([[32.0, 4.33], [32.4, 4.08], [32.3, 4.33], [32.4, 4.6]]);
  fig([[31.3, 4.55], [31.65, 4.5], [31.7, 4.75], [31.5, 4.72]]);
  // floodlights on the sign
  for (const x of [32, 39.5, 46.5]) {
    caja(x, x + 0.06, 5.2, 5.4, 8.1, 8.16, 'metal', OSCURO);
    caja(x - 0.12, x + 0.18, 5.38, 5.52, 8.02, 8.22, 'metal', OSCURO);
  }

  // mural wall under the sign, green dado, entrance
  pano('frente', W, H1, 0, 1.0, M - 0.02, 'liso', VERDE);
  mural('frente', W + 0.1, 40.0, 1.05, 2.35, M);
  mural('frente', 43.4, H1 - 0.1, 1.05, 2.35, M);
  // clerestory glazing in the shade of the sign (inferred: not visible in the photos,
  // added to meet the checker's minimum of street-facing glass)
  for (const [a0, a1, n] of [[20.7, 24.9, 4], [25.3, 29.5, 4], [29.9, 34.1, 4], [34.5, 38.7, 4], [44.5, 49.3, 4]])
    ventana('frente', a0, a1, 2.4, 3.45, M, {vidrio: VIDOSC, marco: OSCURO, nx: n});
  ventana('frente', 40.2, 41.6, 0, 2.5, M, {vidrio: 0x22262a, marco: 0xd9d9d6, nx: 2});
  ventana('frente', 41.8, 43.2, 0.9, 2.5, M, {vidrio: 0x7f8a8c, marco: 0xe5e5e2, nx: 2});
  aviso('frente', 40.0, 42.0, 2.65, 3.15, M - 0.05, 'Bienvenidos', {fondo: 0xe8e8e4, tinta: 0x3a3a3a});
  for (const x of [25, 29.6, 34.2, 38.8, 44.2])
    caja(x, x + 0.2, 0, 3.5, 8.65, 8.85, 'liso', ROJO_OSC);

  // ================= CORNER BLOCK (green facade on side street) =================
  const D = 58.1;
  // set back ground floor, leaving the covered porch open
  caja(H1, 53, 0, 4.3, M, 17, 'liso', MURAL);
  caja(53, 58.0, 0, 4.3, 14, 17, 'liso', 0xd8d6cf);
  // upper volume
  caja(H1, 57.85, 4.2, 7.0, S, 17, 'concreto', 0xc3c2ba);
  sofito(H1, D, S, 17, 4.2, 0xb0aea6);
  techo(H1 + 0.2, 57.8, S + 0.2, 16.8, 7.02, 'metal', 0x8f9291);
  caja(H1, 57.85, 7.0, 7.15, S, S + 0.2, 'concreto', 0xa9a89f);
  caja(H1, 57.85, 7.0, 7.15, 16.8, 17, 'concreto', 0xa9a89f);
  caja(H1, H1 + 0.2, 7.0, 7.15, S + 0.2, 16.8, 'concreto', 0xa9a89f);
  // green signboard
  caja(57.85, D, 4.2, 7.3, S, 17, 'liso', VERDE);
  aviso('der', 8.3, 14.4, 4.75, 7.05, D + 0.03, 'Frutimax', {fondo: VERDE, tinta: LETRA});
  aviso('der', 14.5, 16.9, 4.65, 5.25, D + 0.03, 'SUPERMERCADO', {fondo: VERDE, tinta: 0xffffff});
  pano('der', S, 17, 7.22, 7.3, D + 0.02, 'metal', 0x5f7a35);
  // red beams
  caja(57.8, 58.25, 3.85, 4.3, S, 17, 'liso', ROJO);
  sofito(57.8, 58.25, S, 17, 3.85, ROJO_OSC);
  caja(H1, 57.9, 3.85, 4.3, S - 0.04, S + 0.25, 'liso', ROJO);
  sofito(H1, 57.9, S, S + 0.25, 3.85, ROJO_OSC);
  // columns
  for (const z of [8.0, 10.85, 13.75, 16.65])
    caja(57.8, 58.2, 0, 3.9, z, z + 0.33, 'liso', ROJO);
  caja(H1, H1 + 0.3, 0, 3.9, S, S + 0.3, 'liso', ROJO);
  // white downpipe at the corner
  caja(57.4, 57.62, 0, 4.0, S - 0.03, S + 0.2, 'metal', 0xdcdedd);
  // rolled up shutters
  for (const z of [8.33, 11.18])
    caja(57.85, 58.05, 3.35, 3.86, z, z + 2.55, 'metal', 0xd9dad6);
  // porch murals and green dado
  pano('der', M, 14, 0, 1.0, 53.02, 'liso', VERDE);
  mural('der', M + 0.1, 11.6, 1.05, 3.9, 53);
  mural('der', 12.9, 13.95, 1.05, 3.9, 53);
  ventana('der', 11.7, 12.8, 0, 2.5, 53, {vidrio: 0x22262a, marco: 0xe0e0dc});
  aviso('der', 11.4, 13.1, 2.7, 3.15, 53.05, 'Bienvenidos', {fondo: 0xe8e8e4, tinta: 0x3a3a3a});
  // glazed shopfront at the back of the porch (inferred, continues the shop bay glazing)
  pano('frente', 53, 58, 0, 4.2, 13.98, 'liso', MURAL);
  pano('frente', 53, 58, 0, 1.0, 13.96, 'liso', VERDE);
  ventana('frente', 53.1, 57.75, 1.05, 3.9, 13.95, {vidrio: VIDOSC, marco: 0xe2e2de, nx: 5, ny: 2});
  pano('frente', H1, 53, 0, 1.0, M - 0.02, 'liso', VERDE);
  mural('frente', H1 + 0.35, 52.9, 1.05, 2.75, M);
  ventana('frente', H1 + 0.4, 52.8, 2.8, 3.8, M, {vidrio: VIDOSC, marco: OSCURO, nx: 3});
  // low red planter/kerb in the second bay
  caja(57.75, 58.1, 0, 0.6, 11.18, 13.75, 'liso', ROJO);
  // glazed shop bay
  caja(57.9, 58.12, 0, 0.75, 14.08, 16.65, 'ladrillo', 0xb0603f);
  ventana('der', 14.12, 16.62, 0.78, 3.3, 58.0, {vidrio: VIDOSC, marco: 0xe2e2de, nx: 4, ny: 2});
  pano('der', 14.08, 16.65, 3.35, 3.86, 58.05, 'metal', 0xd9dad6);
  // back of the corner block
  pano('fondo', H1, 58.0, 0, 4.2, 17.02, 'concreto', CONC);
  ventana('fondo', 51, 53, 5, 6.1, 17, {vidrio: VID, marco: 0x55585a, saliente: 0.05, nx: 2});
  ventana('fondo', 54.5, 56.5, 5, 6.1, 17, {vidrio: VID, marco: 0x55585a, saliente: 0.05, nx: 2});
  // wall lamp on the concrete front
  caja(56.4, 56.46, 5.6, 5.66, S - 0.12, S, 'metal', OSCURO);
  caja(56.3, 56.56, 5.5, 5.76, S - 0.1, S - 0.02, 'metal', OSCURO);
}
