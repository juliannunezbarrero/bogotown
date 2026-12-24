export const medidas = { ancho: 37.4, fondo: 46.2, alto: 25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb8a586, BRICK2 = 0xa8957a, DARK = 0x2c2e32, STONE = 0x383a3e, BLACK = 0x1b1c1f;
  const GLASS = 0x4c626c, GLASSD = 0x27323b, RAIL = 0x8fa9b3, SLAT = 0x2b2725, WHITE = 0xe4e2dc;
  const BROWN = 0x4b352d, ORANGE = 0xd9532c, ROOF = 0x77756f, GREEN = 0x55702f;
  let i, k;

  // ---------- GROUND FLOOR ----------
  caja(0, 37.4, 0, 0.15, -1.4, 14, 'concreto', 0x9b968c);
  caja(0, 10.5, 0, 4.2, 1, 22, 'liso', STONE);
  caja(10.5, 16, 0, 4.2, 5, 22, 'liso', BLACK);
  caja(16, 37.1, 0, 4.2, 1, 22, 'liso', STONE);
  // brick band / first floor slab
  caja(0, 37.4, 4.2, 5.6, 0, 14, 'ladrillo', BRICK);
  caja(0, 36, 4.2, 5.6, 14, 22, 'ladrillo', BRICK);
  cuad([0, 4.19, 0], [37.4, 4.19, 0], [37.4, 4.19, 5], [0, 4.19, 5], 'liso', 0x4a4640);
  caja(0, 37.4, 5.6, 5.66, 0, 0.3, 'concreto', 0x8d8371);

  // left restaurant (Mazaleem)
  ventana('frente', 0.4, 3.6, 0.3, 3.9, 1, {vidrio: GLASSD, marco: BLACK, nx: 3, ny: 2});
  ventana('frente', 3.9, 7.1, 0.3, 3.9, 1, {vidrio: GLASSD, marco: BLACK, nx: 3, ny: 2});
  ventana('frente', 7.4, 10.2, 0.3, 3.9, 1, {vidrio: GLASSD, marco: BLACK, nx: 3, ny: 2});
  cuad([1.5, 3.75, 0.98], [10.3, 3.75, 0.98], [10.3, 3.0, -1.45], [1.5, 3.0, -1.45], 'liso', WHITE);
  caja(1.5, 10.3, 2.65, 3.02, -1.5, -1.43, 'liso', WHITE);
  for (i = 0; i < 4; i++) {
    const x = 1.55 + i * 2.88;
    caja(x, x + 0.06, 0.15, 3.0, -1.44, -1.38, 'metal', 0xd8d8d6);
  }
  for (i = 0; i < 9; i++) {
    const x = 1.9 + i * 0.92;
    if (i === 4) continue;
    caja(x, x + 0.6, 0.15, 0.85, -1.15, -0.65, 'concreto', 0xb3ada0);
    caja(x + 0.1, x + 0.5, 0.85, 1.25, -1.05, -0.75, 'liso', GREEN);
  }
  aviso('frente', 4.9, 7.9, 4.5, 5.25, -0.03, 'MAZALEEM', {fondo: BRICK, tinta: ORANGE});

  // main entrance recess
  ventana('frente', 11, 15.5, 0.15, 3.2, 5, {vidrio: 0x1d252b, marco: 0x111214, nx: 4, ny: 2});
  caja(10.5, 16, 3.55, 4.2, 0.8, 1.1, 'liso', BLACK);
  aviso('frente', 11.3, 15.2, 3.65, 4.05, 0.77, 'Calle 116 No. 17 A 28', {fondo: BLACK, tinta: 0xd5d0c5});

  // shop glazing behind the awnings
  for (i = 0; i < 6; i++) {
    const a = 16.4 + i * 3.42;
    ventana('frente', a, a + 3.2, 0.4, 3.9, 1, {vidrio: GLASSD, marco: BLACK, nx: 2, ny: 1});
  }
  // two large awnings
  const toldo = (a, b, col, val) => {
    cuad([a, 4.18, -0.01], [b, 4.18, -0.01], [b, 2.98, -1.45], [a, 2.98, -1.45], 'liso', col);
    caja(a, b, 2.9, 3.0, -1.5, -1.4, 'metal', WHITE);
    caja(a, b, 2.62, 2.9, -1.47, -1.43, 'liso', val);
  };
  toldo(16, 25, 0x222428, 0x1c1d20);
  toldo(25, 37.4, BROWN, 0x3b2a24);
  const postes = [16.05, 19.6, 23.4, 25.05, 31.4, 37.25];
  for (i = 0; i < postes.length; i++)
    caja(postes[i], postes[i] + 0.07, 0.15, 2.95, -1.45, -1.38, 'metal', 0xdadad8);

  // Buffalo Wings terrace
  caja(18.1, 24.7, 0.15, 0.95, -1.2, -0.75, 'liso', 0x26282d);
  caja(16.2, 17, 0.15, 0.95, -1.2, -0.75, 'liso', 0x26282d);
  for (k = 0; k < 3; k++) caja(18.1, 24.7, 0.35 + k * 0.22, 0.38 + k * 0.22, -1.23, -1.2, 'liso', 0x44474d);
  for (i = 0; i < 11; i++) {
    const x = 18.15 + i * 0.59;
    caja(x, x + 0.56, 0.95, 1.45 + (i % 3) * 0.07, -1.15, -0.8, 'liso', i % 2 ? 0x5d7a33 : 0x4c682b);
  }
  caja(16.25, 16.95, 0.95, 1.5, -1.15, -0.8, 'liso', GREEN);
  caja(17, 18.1, 0.15, 2.35, -1.12, -1.04, 'liso', 0xd6d6d2);
  ventana('frente', 17.12, 17.98, 1.0, 2.25, -1.12, {vidrio: 0x6d7a80, marco: 0xe6e6e2, nx: 2, ny: 2});
  caja(21.9, 23.4, 0.95, 2.75, -1.32, -1.2, 'liso', 0xb9b6b0);
  aviso('frente', 22.0, 23.3, 1.45, 2.65, -1.34, 'BW', {fondo: 0x2a2a2c, tinta: ORANGE});
  aviso('frente', 22.0, 23.3, 1.05, 1.42, -1.34, 'BUFFALO WINGS', {fondo: 0x2a2a2c, tinta: WHITE});
  aviso('frente', 19, 20.75, 4.5, 5.2, -0.03, 'BUFFALO', {fondo: BRICK, tinta: ORANGE});
  caja(20.85, 21.35, 4.65, 5.05, -0.08, 0, 'liso', 0xb8402a);
  caja(21.2, 21.5, 4.75, 5.15, -0.08, 0, 'liso', 0xb8402a);
  aviso('frente', 21.6, 23, 4.5, 5.2, -0.03, 'WINGS', {fondo: BRICK, tinta: ORANGE});

  // Cuadros Expres terrace
  const cierre = (a, b) => {
    caja(a, b, 0.15, 0.8, -1.2, -1.12, 'metal', 0x4a4845);
    pano('frente', a, b, 0.8, 2.75, -1.14, 'vidrio', 0x3b464a);
    caja(a, b, 2.68, 2.78, -1.2, -1.1, 'metal', BLACK);
    caja(a, a + 0.08, 0.15, 2.95, -1.22, -1.1, 'metal', BLACK);
    caja(b - 0.08, b, 0.15, 2.95, -1.22, -1.1, 'metal', BLACK);
    caja(a + 0.15, b - 0.15, 0.8, 1.1, -1.32, -1.12, 'concreto', 0x9a958a);
    caja(a + 0.2, b - 0.2, 1.1, 1.5, -1.3, -1.12, 'liso', 0x6f8166);
    caja(a + 0.2, b - 0.2, 2.3, 2.48, -1.27, -1.12, 'liso', 0xb8432c);
  };
  cierre(24.8, 27.8); cierre(27.8, 30.8); cierre(30.8, 33.8); cierre(35.4, 37.3);
  caja(37.2, 37.3, 0.15, 0.8, -1.15, 1, 'metal', 0x4a4845);
  pano('der', -1.15, 1, 0.8, 2.75, 37.25, 'vidrio', 0x3b464a);
  aviso('frente', 30.1, 31.2, 4.6, 5.15, -0.05, 'Cuadros', {fondo: 0xcf3f3d, tinta: WHITE});
  caja(31.2, 31.95, 4.5, 5.4, -0.1, 0, 'liso', 0xe6ddd2);
  aviso('frente', 31.28, 31.87, 4.65, 5.25, -0.12, 'C', {fondo: 0xcf3f3d, tinta: WHITE});
  aviso('frente', 31.95, 33.1, 4.6, 5.15, -0.05, 'EXPRÉS', {fondo: 0xcf3f3d, tinta: WHITE});

  // right side, ground floor
  for (i = 0; i < 3; i++) {
    const a = 4.2 + i * 3.2;
    ventana('der', a, a + 3, 0.5, 3.9, 37.1, {vidrio: GLASSD, marco: BLACK, nx: 2});
  }
  caja(37.1, 37.2, 0.75, 0.95, 4.2, 13.6, 'liso', 0xa52a2a);
  for (i = 1; i < 4; i++) pano('der', 1, 4, i, i + 0.03, 37.11, 'liso', 0x202124);

  // ---------- SECOND FLOOR ----------
  caja(0.6, 17.5, 5.6, 8.4, 4, 22, 'liso', DARK);
  caja(17.5, 36.9, 5.6, 8.4, 0.5, 14, 'liso', DARK);
  caja(17.5, 35.5, 5.6, 8.4, 14, 22, 'liso', DARK);
  cuad([0.6, 8.38, 0.2], [27.2, 8.38, 0.2], [27.2, 8.38, 4], [0.6, 8.38, 4], 'liso', 0x8c8375);
  for (i = 0; i < 4; i++) ventana('frente', 0.9 + i * 2.3, 3.1 + i * 2.3, 5.7, 8.1, 4, {vidrio: GLASSD, marco: 0x55585c, nx: 2});
  ventana('frente', 13, 17.2, 5.7, 8.0, 4, {vidrio: GLASSD, marco: BLACK, nx: 3});
  caja(10.6, 11.2, 5.6, 8.4, 2.4, 3.0, 'concreto', 0x6f6a62);
  baranda('frente', 0, 17.5, 5.6, 0.12, {alto: 1.25, vidrio: RAIL, color: 0x9aa5a8});
  baranda('izq', 0.12, 4, 5.6, 0.1, {alto: 1.25, vidrio: RAIL, color: 0x9aa5a8});
  for (i = 0; i < 10; i++) {
    const a = 17.5 + i * 1.94;
    ventana('frente', a, a + 1.94, 5.62, 8.3, 0.5, {vidrio: 0x5a707c, marco: 0x59646a, grosor: 0.03, saliente: 0.03});
  }
  for (i = 0; i < 7; i++) {
    const a = 0.5 + i * 1.92;
    ventana('der', a, a + 1.92, 5.62, 8.3, 36.9, {vidrio: 0x5a707c, marco: 0x59646a, grosor: 0.03, saliente: 0.03});
  }
  ventana('izq', 0.6, 3.8, 5.65, 8.3, 17.5, {vidrio: 0x5a707c, marco: 0x59646a, grosor: 0.03, saliente: 0.03, nx: 2});
  baranda('der', 0.1, 13.9, 5.6, 37.25, {alto: 1.2, vidrio: RAIL, color: 0x9aa5a8});
  for (i = 0; i < 7; i++) {
    const a = 18.1 + i * 2.65;
    aviso('frente', a, a + 0.85, 6.65, 6.98, 0.44, 'FIDÈLE', {fondo: 0x35424d, tinta: 0xe8e8e8});
  }
  // Fidele banner under the glass box
  caja(20, 26.7, 7.5, 8.38, 0.34, 0.5, 'liso', BLACK);
  aviso('frente', 20.2, 22.2, 7.65, 8.2, 0.32, 'BARBERÍA', {fondo: BLACK, tinta: 0xdedede});
  aviso('frente', 22.4, 24.3, 7.52, 8.36, 0.32, 'FIDÈLE', {fondo: BLACK, tinta: 0xffffff});
  aviso('frente', 24.5, 26.6, 7.65, 8.2, 0.32, 'PELUQUERÍA', {fondo: BLACK, tinta: 0xdedede});
  // corner awning
  cuad([27.2, 9.2, 1.49], [35.1, 9.2, 1.49], [37.38, 8.4, -0.4], [27.2, 8.4, -0.4], 'liso', 0x6d6e70);
  cuad([35.11, 9.2, 1.49], [35.11, 9.2, 10], [37.38, 8.4, 10], [37.38, 8.4, -0.4], 'liso', 0x66676a);
  cuad([27.2, 8.39, -0.4], [37.38, 8.39, -0.4], [37.38, 8.39, 0.6], [27.2, 8.39, 0.6], 'liso', 0x333436);
  cuad([36.8, 8.39, 0.5], [37.38, 8.39, 0.5], [37.38, 8.39, 10], [36.8, 8.39, 10], 'liso', 0x333436);
  caja(27.2, 37.38, 7.98, 8.42, -0.42, -0.36, 'liso', BLACK);
  caja(37.3, 37.38, 7.98, 8.42, -0.4, 10, 'liso', BLACK);
  const letras = ['BARBERÍA', 'FIDÈLE', 'PELUQUERÍA', 'SPA'];
  for (i = 0; i < 8; i++) {
    const a = 27.4 + i * 1.24;
    aviso('frente', a, a + 1.05, 8.05, 8.35, -0.44, letras[i % 4], {fondo: BLACK, tinta: 0xe6e6e6});
  }
  for (i = 0; i < 6; i++) {
    const a = 0 + i * 1.6;
    aviso('der', a, a + 1.2, 8.05, 8.35, 37.39, letras[i % 4], {fondo: BLACK, tinta: 0xe6e6e6});
  }

  // ---------- FLOORS 3 TO 5 ----------
  caja(1.4, 35.1, 8.4, 19.9, 1.5, 22, 'liso', DARK);
  // brick frame box
  caja(2.8, 27.2, 8.4, 19.9, 0.6, 1.7, 'ladrillo', BRICK);
  caja(2.8, 27.2, 8.4, 10.1, 0.2, 0.6, 'ladrillo', BRICK);
  caja(2.8, 27.2, 19.1, 19.9, 0.2, 0.6, 'ladrillo', BRICK);
  caja(2.8, 4.1, 10.1, 19.1, 0.2, 0.6, 'ladrillo', BRICK);
  caja(26.3, 27.2, 10.1, 19.1, 0.2, 0.6, 'ladrillo', BRICK);
  pano('frente', 2.8, 27.2, 9.0, 9.06, 0.19, 'liso', 0x6b5f4e);
  // curtain wall, 11 x 8
  const tonos = [0x587079, 0x526a74, 0x5d757d, 0x4e656f];
  const cw = 22.2 / 11, ch = 9 / 8;
  for (i = 0; i < 11; i++) for (k = 0; k < 8; k++)
    pano('frente', 4.1 + i * cw, 4.1 + (i + 1) * cw, 10.1 + k * ch, 10.1 + (k + 1) * ch, 0.45, 'vidrio', tonos[(i * 3 + k * 5 + ((i * k) % 3)) % 4]);
  for (i = 0; i <= 11; i++) {
    const x = Math.min(4.1 + i * cw, 26.26);
    caja(x - 0.02, x + 0.03, 10.1, 19.1, 0.38, 0.6, 'metal', 0x20272c);
  }
  for (k = 0; k <= 8; k++) {
    const y = 10.1 + k * ch;
    caja(4.1, 26.3, y - 0.025, y + 0.025, 0.39, 0.6, 'metal', 0x20272c);
  }
  // tilted-open panes
  const abiertas = [[0, 7], [3, 4], [8, 7], [7, 4], [9, 5]];
  for (i = 0; i < abiertas.length; i++) {
    const a = 4.1 + abiertas[i][0] * cw, y = 10.1 + abiertas[i][1] * ch;
    cuad([a + 0.04, y + ch, 0.4], [a + cw - 0.04, y + ch, 0.4], [a + cw - 0.04, y + 0.04, 0.12], [a + 0.04, y + 0.04, 0.12], 'vidrio', 0x71878c);
    cuad([a + 0.04, y + 0.04, 0.12], [a + cw - 0.04, y + 0.04, 0.12], [a + cw - 0.04, y + 0.04, 0.42], [a + 0.04, y + 0.04, 0.42], 'liso', 0x15181a);
  }
  // dark glazed strip left of the box and left side
  for (k = 0; k < 3; k++) {
    const y = 9.9 + k * 3.2;
    ventana('frente', 1.5, 2.75, y, y + 2.7, 1.5, {vidrio: 0x2f414f, marco: 0x1c2024, ny: 2});
    for (i = 0; i < 4; i++)
      ventana('izq', 1.8 + i * 5, 6.4 + i * 5, y, y + 2.7, 1.4, {vidrio: 0x2f414f, marco: 0x1c2024, nx: 3, ny: 2});
  }

  // louvred corner volume
  for (k = 0; k < 3; k++) {
    const y = 10.2 + k * 3;
    for (i = 0; i < 4; i++) ventana('frente', 27.6 + i * 1.86, 29.3 + i * 1.86, y, y + 2, 1.5, {vidrio: 0x2a343b, marco: 0x18191b, saliente: 0.03});
    for (i = 0; i < 3; i++) ventana('der', 1.8 + i * 1.7, 3.3 + i * 1.7, y, y + 2, 35.1, {vidrio: 0x2a343b, marco: 0x18191b, saliente: 0.03});
  }
  for (i = 0; i < 5; i++) {
    const x = 27.4 + i * 1.92;
    caja(x, x + 0.06, 9.8, 19, 1.24, 1.5, 'metal', SLAT);
  }
  for (i = 0; i < 4; i++) {
    const z = 1.4 + i * 1.83;
    caja(35.1, 35.36, 9.8, 19, z, z + 0.06, 'metal', SLAT);
  }
  for (i = 0; i < 46; i++) {
    const y = 9.8 + i * 0.2;
    caja(27.35, 35.42, y, y + 0.09, 1.18, 7, 'metal', SLAT);
  }
  for (i = 0; i < 6; i++) {
    const x = 27.7 + i * 1.4;
    caja(x, x + 0.4, 9.5, 9.6, 0.95, 1.5, 'metal', 0x111214);
    caja(x + 0.15, x + 0.25, 9.25, 9.5, 1.1, 1.5, 'metal', 0x111214);
  }
  aviso('frente', 28.1, 34.7, 19.02, 19.86, 1.46, 'Terra 116', {fondo: 0x3a3c41, tinta: 0xf2f2f2});

  // right side: dark core, brick frame with balconies
  caja(31, 35.4, 8.4, 22.9, 7, 14, 'liso', 0x33363b);
  caja(35.4, 36.7, 8.4, 19.3, 8.4, 9.8, 'ladrillo', BRICK);
  caja(35.4, 36.7, 8.4, 10, 9.8, 14, 'ladrillo', BRICK);
  caja(35.4, 36.7, 18, 19.3, 9.8, 14, 'ladrillo', BRICK);
  for (k = 0; k < 3; k++) {
    const y = 10 + k * 2.7;
    if (k) caja(35.4, 36.6, y - 0.2, y, 9.8, 14, 'concreto', 0x55534f);
    ventana('der', 10, 13.8, y + 0.05, y + 2.3, 35.4, {vidrio: GLASSD, marco: BLACK, nx: 3});
    baranda('der', 9.8, 14, y, 36.55, {alto: 1, vidrio: RAIL, color: 0x777d80});
  }

  // side tower with second sign
  caja(29, 36.9, 0, 23, 14, 24, 'liso', 0x3a3d43);
  for (k = 0; k < 5; k++)
    ventana('der', 17.2, 21.8, 7 + k * 2.8, 9.2 + k * 2.8, 36.9, {vidrio: 0x2a343b, marco: BLACK, nx: 3, saliente: 0.03});
  for (i = 0; i < 48; i++) {
    const y = 6.8 + i * 0.3;
    caja(36.9, 37.25, y, y + 0.13, 17, 22, 'metal', SLAT);
  }
  for (i = 0; i < 3; i++) caja(36.9, 37.18, 6.8, 21.1, 17 + i * 2.47, 17.06 + i * 2.47, 'metal', SLAT);
  aviso('der', 15.6, 22.8, 21.5, 22.6, 36.93, 'Terra 116', {fondo: 0x3a3d43, tinta: 0xf2f2f2});
  ventana('der', 14.5, 18, 0.2, 4.2, 36.9, {vidrio: 0x1d252b, marco: BLACK, nx: 3, ny: 2});
  caja(36.9, 37.35, 4.4, 4.6, 14.2, 23.8, 'metal', BLACK);
  pano('der', 18.6, 23.4, 0.05, 3.6, 36.92, 'metal', 0x25272a);
  for (k = 1; k < 7; k++) pano('der', 18.6, 23.4, k * 0.5, k * 0.5 + 0.04, 36.94, 'liso', 0x4a4d51);

  // ---------- TOP FLOOR (set back) ----------
  caja(3.8, 32, 19.9, 22.5, 3.6, 20, 'liso', DARK);
  for (i = 0; i < 10; i++) {
    const a = 3.9 + i * 2.8;
    ventana('frente', a, a + 2.7, 20, 22.4, 3.6, {vidrio: 0x354955, marco: 0x1d2226, nx: 2});
  }
  for (i = 0; i < 5; i++) ventana('izq', 4 + i * 3.1, 6.8 + i * 3.1, 20, 22.4, 3.8, {vidrio: 0x354955, marco: 0x1d2226, nx: 2});
  ventana('der', 3.9, 6.8, 20, 22.4, 32, {vidrio: 0x354955, marco: 0x1d2226, nx: 2});
  baranda('frente', 2.8, 27.2, 19.9, 0.35, {alto: 1, vidrio: RAIL, color: 0x9aa5a8});
  baranda('frente', 27.2, 35.1, 19.9, 1.6, {alto: 1, vidrio: RAIL, color: 0x9aa5a8});
  baranda('der', 1.6, 7, 19.9, 35, {alto: 1, vidrio: RAIL, color: 0x9aa5a8});
  baranda('izq', 1.6, 21.9, 19.9, 1.5, {alto: 1, vidrio: RAIL, color: 0x9aa5a8});
  for (i = 0; i < 9; i++) {
    const x = 3.2 + i * 2.6;
    caja(x, x + 1.3, 19.9, 20.3, 0.7, 1.1, 'concreto', 0x77716a);
    caja(x + 0.1, x + 1.2, 20.3, 20.7 + (i % 3) * 0.15, 0.75, 1.05, 'liso', GREEN);
  }
  // overhanging roof slab
  caja(2.6, 34.2, 22.5, 23.15, 1.2, 20.5, 'concreto', BRICK2);
  cuad([2.6, 22.49, 1.2], [34.2, 22.49, 1.2], [34.2, 22.49, 20.5], [2.6, 22.49, 20.5], 'liso', 0x7c6b55);
  for (i = 0; i < 11; i++) {
    const x = 3 + i * 3.05;
    caja(x, x + 0.3, 22.25, 22.5, 1.5, 3.7, 'concreto', 0x8c7a62);
  }
  caja(2.5, 34.3, 23.15, 23.27, 1.1, 20.6, 'metal', 0x39445c);
  techo(2.7, 34.1, 1.3, 20.4, 23.29, 'concreto', ROOF);
  // rooftop glazed volume and machine room
  caja(10.5, 30, 23.2, 24.2, 4.5, 13, 'liso', 0x3b4148);
  for (i = 0; i < 6; i++) ventana('frente', 10.6 + i * 3.23, 13.7 + i * 3.23, 23.35, 24.1, 4.5, {vidrio: 0x5d7784, marco: 0x2c3238, nx: 2});
  caja(10.3, 30.2, 24.2, 24.32, 4.2, 13.2, 'metal', 0x39445c);
  caja(22, 28, 23.2, 25, 14, 19, 'concreto', 0x6a6863);
  caja(6, 7.8, 23.2, 24.3, 12, 13.8, 'metal', 0x9a9c9c);
  caja(8.6, 10.4, 23.2, 24.3, 14.5, 16.3, 'metal', 0x9a9c9c);

  // ---------- REAR WING ----------
  caja(19.4, 36.6, 0, 19.4, 22, 46.2, 'ladrillo', BRICK);
  caja(19.4, 36.6, 19.4, 19.9, 22, 22.3, 'ladrillo', BRICK2);
  caja(19.4, 36.6, 19.4, 19.9, 45.9, 46.2, 'ladrillo', BRICK2);
  caja(19.4, 19.7, 19.4, 19.9, 22, 46.2, 'ladrillo', BRICK2);
  caja(36.3, 36.6, 19.4, 19.9, 22, 46.2, 'ladrillo', BRICK2);
  techo(19.7, 36.3, 22.3, 45.9, 19.43, 'concreto', ROOF);
  caja(25, 30, 19.4, 21.6, 32, 37, 'concreto', 0x7a766e);
  for (k = 0; k < 6; k++) {
    const y = k === 0 ? 0.5 : 1 + k * 3.15;
    for (i = 0; i < 5; i++) {
      const a = 24.8 + i * 4.25;
      ventana('der', a, a + 3.4, y, y + 2.1, 36.6, {vidrio: 0x34454f, marco: 0x24272a, nx: 3});
      if (k > 0 && i % 2 === 0) {
        caja(36.6, 37.3, y - 0.25, y - 0.1, a - 0.1, a + 3.5, 'concreto', 0x8f8674);
        baranda('der', a - 0.1, a + 3.5, y - 0.1, 37.22, {alto: 0.95, vidrio: RAIL, color: 0x6f7578});
      }
    }
    for (i = 0; i < 4; i++)
      ventana('fondo', 20.3 + i * 4.1, 23.2 + i * 4.1, y, y + 1.9, 46.2 - 0.07, {vidrio: 0x34454f, marco: 0x24272a, nx: 2, saliente: 0.05});
    if (k > 0) for (i = 0; i < 4; i++)
      ventana('izq', 24 + i * 5.4, 27 + i * 5.4, y, y + 1.8, 19.4, {vidrio: 0x34454f, marco: 0x24272a, nx: 2});
  }
  // rear face of the front body
  for (k = 0; k < 4; k++) {
    const y = k === 0 ? 6 : 7.2 + k * 3.1;
    for (i = 0; i < 4; i++)
      ventana('fondo', 2.4 + i * 4.2, 5.6 + i * 4.2, y, y + 1.9, 22, {vidrio: 0x34454f, marco: 0x1c2024, nx: 2});
  }
}
