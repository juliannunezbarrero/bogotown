export const medidas = { ancho: 15.4, fondo: 34, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.3, X1 = 15.4, ZB = 33.85, F = 1.15; // F: side bays wall plane
  const C0 = 2.6, C1 = 13.05;                      // projecting centre
  const BRICK = 0xb59b7c, WHITE = 0xd3d3d0, WOOD = 0x5f4a40, WOOD2 = 0x7a6154;
  const BLACK = 0x1d1d20, DARK = 0x2b2c30, GLASS = 0x2c353b, WALL = 0xc4c0b8, GREY = 0x8d8f90;

  // ---------- MAIN VOLUMES ----------
  caja(X0, X1, 0, 3.9, 4, ZB, 'concreto', WALL);
  caja(X0, X1, 3.9, 7, 3.6, ZB, 'concreto', WALL);
  caja(X0, X1, 7, 10.7, F, ZB, 'concreto', WALL);
  caja(X0, C0, 3.9, 7, F, 3.6, 'liso', BLACK);
  caja(C1, X1, 3.9, 7, F, 3.6, 'liso', BLACK);

  // ---------- GROUND FLOOR ----------
  const piers = [[X0, 0.65], [4.2, 4.9], [9.7, 10.45], [14.75, X1]];
  for (const [a, b] of piers) caja(a, b, 0, 3.9, F, 4, 'ladrillo', BRICK);
  const bays = [[0.65, 4.2], [4.9, 9.7], [10.45, 14.75]];
  for (const [a, b] of bays) {
    caja(a, b, 2.95, 3.9, F + 0.05, 4, 'liso', BLACK);
    caja(a, b, 0, 0.05, F + 0.1, 4, 'concreto', 0x77736d);
  }
  aviso('frente', 0.95, 3.95, 3.08, 3.72, F + 0.02, 'TECNO LAGO', {fondo: BLACK, tinta: 0xe2dfdc});
  aviso('frente', 5.7, 8.9, 3.08, 3.72, F + 0.02, 'Kr15N°77-66', {fondo: BLACK, tinta: 0xe2dfdc});
  aviso('frente', 10.75, 14.0, 3.08, 3.72, F + 0.02, 'TECNO LAGO', {fondo: BLACK, tinta: 0xe2dfdc});

  // colourful goods seen in a display window
  const goods = [0x7e8fa0, 0xb9a98e, 0x9a4f58, 0x4e6f94, 0xc8c8c4, 0x5f7f6c];
  function shelves(a, b, y0, y1, p, nx, ny) {
    rejilla(a, b, y0, y1, nx, ny, (x0, x1, q0, q1, i, j) => {
      pano('frente', x0, x1, q0, q1, p, 'liso', goods[(i * 5 + j * 7) % 6]);
    }, {margenX: 0.04, margenY: 0.06});
  }

  // Bay 1: display window + passage into the arcade
  caja(0.65, 2.4, 0, 2.95, 1.6, 4, 'liso', DARK);
  ventana('frente', 0.7, 2.35, 0.75, 2.5, 1.6, {vidrio: 0x4c5b66, marco: BLACK, nx: 2, ny: 1});
  shelves(0.8, 2.25, 0.95, 2.15, 1.57, 7, 4);
  pano('frente', 0.7, 2.35, 0.08, 0.7, 1.58, 'metal', 0x9b9d9e);
  caja(0.68, 2.38, 2.5, 2.93, 1.45, 1.6, 'metal', GREY);
  for (let k = 0; k < 4; k++) caja(0.68, 2.38, 2.54 + k * 0.1, 2.57 + k * 0.1, 1.42, 1.45, 'metal', 0x6d6f70);
  caja(2.4, 2.52, 0, 2.95, 1.4, 1.65, 'metal', BLACK);
  ventana('frente', 2.55, 4.15, 0.05, 2.9, 4, {vidrio: 0x39434a, marco: BLACK, nx: 2, ny: 1});
  for (let k = 0; k < 3; k++) pano('frente', 2.8, 3.9, 2.88, 2.93, 1.7 + k * 0.7, 'liso', 0xf2f2ea);

  // Bay 2: display cabinets + open shop with counter
  caja(4.9, 7.15, 0, 2.95, 1.6, 4, 'liso', DARK);
  ventana('frente', 4.95, 7.1, 0.1, 2.9, 1.6, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 1});
  caja(5.15, 6.95, 0, 1.25, 1.35, 1.6, 'liso', 0xb8a88c);
  pano('frente', 5.2, 6.9, 0.5, 1.2, 1.33, 'vidrio', 0x7d8b90);
  shelves(5.25, 6.85, 0.55, 1.15, 1.31, 8, 2);
  caja(7.15, 7.27, 0, 2.95, 1.4, 1.65, 'metal', BLACK);
  ventana('frente', 7.3, 9.65, 0.05, 2.9, 4, {vidrio: 0x38424a, marco: BLACK, nx: 3, ny: 1});
  caja(7.3, 9.65, 2.3, 2.95, 1.6, 1.75, 'liso', 0x15181f);
  aviso('frente', 7.9, 9.1, 2.36, 2.88, 1.58, 'VS', {fondo: 0x18202e, tinta: 0xcfe2ff});
  caja(7.55, 9.4, 0, 1.15, 1.9, 2.5, 'liso', 0xa2937c);
  caja(7.5, 9.45, 1.15, 1.22, 1.85, 2.55, 'liso', 0xe0dcd2);
  aviso('frente', 8.0, 8.95, 0.35, 0.95, 1.88, 'VS', {fondo: 0xa2937c, tinta: 0xf5f5f2});

  // signs on brick pier 3
  pano('frente', 9.78, 10.37, 1.95, 2.35, F - 0.03, 'liso', 0xe4e4e0);
  aviso('frente', 9.78, 10.37, 1.5, 1.85, F - 0.03, 'mi', {fondo: 0xe9793f, tinta: 0xffffff});
  aviso('frente', 9.75, 10.4, 0.08, 0.95, F - 0.03, 'mi', {fondo: 0xe8683a, tinta: 0xffffff});

  // Bay 3: arcade entrance + black Apple service shop
  ventana('frente', 10.5, 12.75, 0.05, 2.9, 4, {vidrio: 0x39434a, marco: BLACK, nx: 3, ny: 1});
  caja(10.45, 10.95, 0, 2.95, 1.6, 4, 'liso', DARK);
  ventana('frente', 10.48, 10.92, 0.1, 2.9, 1.6, {vidrio: GLASS, marco: BLACK});
  for (let k = 0; k < 3; k++) pano('frente', 11.2, 12.5, 2.88, 2.93, 1.7 + k * 0.7, 'liso', 0xf2f2ea);
  caja(12.75, 14.75, 0, 2.95, 1.45, 4, 'liso', 0x141416);
  ventana('frente', 12.8, 14.7, 0.1, 2.05, 1.45, {vidrio: 0x23282d, marco: BLACK, nx: 3, ny: 1});
  aviso('frente', 12.85, 14.68, 2.5, 2.9, 1.42, 'maxmyapples.com', {fondo: 0x141416, tinta: 0xffffff});
  aviso('frente', 12.95, 14.6, 2.18, 2.42, 1.42, 'Centro de Servicios Apple', {fondo: 0x141416, tinta: 0xd8d8d8});
  shelves(12.88, 13.38, 0.3, 1.3, 1.37, 3, 4);
  // apple logo
  const ax = 13.75, ay = 0.8, az = 1.36;
  cuad([ax - 0.24, ay + 0.12, az], [ax - 0.14, ay - 0.24, az], [ax + 0.14, ay - 0.24, az], [ax + 0.24, ay + 0.12, az], 'liso', 0xf4f4f4);
  cuad([ax - 0.24, ay + 0.12, az], [ax - 0.13, ay + 0.23, az], [ax + 0.13, ay + 0.23, az], [ax + 0.24, ay + 0.12, az], 'liso', 0xf4f4f4);
  cuad([ax, ay + 0.26, az], [ax + 0.02, ay + 0.38, az], [ax + 0.12, ay + 0.43, az], [ax + 0.1, ay + 0.31, az], 'liso', 0xf4f4f4);
  aviso('frente', 14.1, 14.65, 0.9, 1.25, 1.36, 'maxmyapples', {fondo: 0x141416, tinta: 0xe88a3a});

  // ---------- SECOND FLOOR: BRICK BALCONY ----------
  caja(C0, C1, 3.8, 4.1, 0.02, 3.6, 'ladrillo', BRICK);
  caja(C0, C1, 4.1, 5.35, 0.02, 0.22, 'ladrillo', BRICK);
  caja(C0, C0 + 0.2, 4.1, 5.35, 0.22, F, 'ladrillo', BRICK);
  caja(C1 - 0.2, C1, 4.1, 5.35, 0.22, F, 'ladrillo', BRICK);
  // thin brick courses
  for (let k = 1; k < 7; k++) pano('frente', C0, C1, 3.8 + k * 0.22, 3.815 + k * 0.22, 0.008, 'liso', 0x927a60);
  baranda('frente', C0 + 0.05, C1 - 0.05, 5.35, 0.12, {alto: 0.28, color: BLACK, cada: 1.3});
  aviso('frente', 10.6, 11.25, 4.3, 5.35, 0, 'ARRIENDO LOCALES', {fondo: 0xd9d2cc, tinta: 0xc23a35});
  aviso('frente', 3.9, 4.5, 4.2, 5.05, 0, 'ARRIENDO LOCALES', {fondo: 0xc9453f, tinta: 0xf4eeee});

  // recessed terrace glazing and white columns
  rejilla(C0, C1, 4.1, 6.95, 6, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 3.6, {vidrio: GLASS, marco: BLACK, nx: 2, ny: 1});
  }, {margenX: 0.04, margenY: 0.03});
  caja(5.35, 5.8, 4.1, 7, 0.45, 0.9, 'liso', WHITE);
  caja(10.1, 10.6, 4.1, 7, 0.45, 0.9, 'liso', WHITE);
  caja(C0, C0 + 0.18, 5.35, 7, 0.85, F, 'metal', BLACK);
  caja(C1 - 0.18, C1, 5.35, 7, 0.85, F, 'metal', BLACK);

  // side bays: brick spandrel
  caja(X0, C0, 3.9, 4.4, F - 0.04, F, 'ladrillo', BRICK);
  caja(C1, X1, 3.9, 4.4, F - 0.03, F, 'ladrillo', BRICK);
  caja(X0, C0, 3.84, 3.93, F - 0.1, F + 0.1, 'metal', DARK);
  caja(C1, X1, 3.84, 3.93, F - 0.04, F + 0.1, 'metal', DARK);

  // left bay window with lattice and planting film
  ventana('frente', 0.78, 2.5, 4.5, 6.9, F, {vidrio: 0x9db0ad, marco: BLACK, nx: 2, ny: 1, grosor: 0.08});
  const lz = F - 0.05;
  function bar(xa, ya, xb, yb) {
    cuad([xa - 0.02, ya, lz], [xa + 0.02, ya, lz], [xb + 0.02, yb, lz], [xb - 0.02, yb, lz], 'metal', BLACK);
  }
  for (let k = 0; k < 2; k++) {
    const a = 0.86 + k * 0.8, b = a + 0.74;
    bar(a, 6.1, b, 6.82); bar(b, 6.1, a, 6.82);
  }
  pano('frente', 0.86, 2.42, 4.58, 5.3, F - 0.035, 'liso', 0x71856a);

  // right bay: colourful printed panel on black
  const pz = F - 0.03, qz = F - 0.045;
  pano('frente', 13.15, 14.75, 4.55, 6.92, pz, 'liso', 0x17171c);
  const poly = (pts, col) => cuad(...pts.map(q => [13.2 + q[0] * 1.5, 4.6 + q[1] * 2.27, qz]), 'liso', col);
  poly([[0, 0.62], [0, 1], [0.42, 1], [0.5, 0.7]], 0xdcdfe6);
  poly([[0.46, 1], [1, 1], [1, 0.78], [0.55, 0.68]], 0xd8455c);
  poly([[0, 0.3], [0, 0.58], [0.48, 0.66], [0.4, 0.36]], 0xe5a73a);
  poly([[0.53, 0.64], [1, 0.74], [1, 0.4], [0.45, 0.36]], 0x3e86c4);
  poly([[0, 0], [0, 0.26], [0.38, 0.32], [0.55, 0]], 0xc9c3d8);
  poly([[0.44, 0.31], [1, 0.36], [1, 0], [0.6, 0]], 0xd9c43c);
  const dz = F - 0.06;
  const item = (a, b, c, d, col) => pano('frente', 13.2 + a * 1.5, 13.2 + b * 1.5, 4.6 + c * 2.27, 4.6 + d * 2.27, dz, 'liso', col);
  item(0.12, 0.34, 0.78, 0.88, 0x6a4fa3);
  item(0.64, 0.92, 0.83, 0.92, 0x25262c);
  item(0.08, 0.34, 0.42, 0.52, 0xb0355f);
  item(0.62, 0.92, 0.46, 0.58, 0x1f2a48);
  item(0.08, 0.32, 0.08, 0.18, 0x33343a);
  item(0.65, 0.93, 0.1, 0.22, 0x2d2d33);

  // ---------- THIRD FLOOR: WOOD CLADDING AND WHITE FRAME ----------
  caja(X0, C0, 7, 11.3, F - 0.02, F + 0.25, 'liso', WOOD);
  caja(C1, X1, 7, 11.3, F, F + 0.25, 'liso', WOOD);
  for (let x = X0 + 0.04; x < C0 - 0.08; x += 0.17) caja(x, x + 0.07, 7, 11.3, F - 0.07, F, 'liso', WOOD2);
  for (let x = C1 + 0.05; x < X1 - 0.08; x += 0.17) caja(x, x + 0.07, 7, 11.3, F - 0.04, F, 'liso', WOOD2);

  // white portal frame
  caja(C0, C1, 7, 8.1, 0.02, F, 'liso', WHITE);
  caja(C0, C1, 10.75, 11.5, 0.02, F + 0.25, 'liso', WHITE);
  caja(C0, C0 + 0.55, 8.1, 10.75, 0.02, F, 'liso', WHITE);
  caja(C1 - 0.6, C1, 8.1, 10.75, 0.02, F, 'liso', WHITE);
  // recessed wood back panel
  const W0 = C0 + 0.55, W1 = C1 - 0.6;
  pano('frente', W0, W1, 8.1, 10.75, F - 0.04, 'liso', WOOD);
  for (let x = W0 + 0.05; x < W1 - 0.08; x += 0.17) caja(x, x + 0.07, 8.1, 10.75, F - 0.1, F, 'liso', WOOD2);
  caja(4.5, 5.6, 9.42, 9.48, F - 0.12, F, 'liso', BLACK);
  // panel joints
  for (let k = 1; k < 7; k++) {
    const x = C0 + k * (C1 - C0) / 7;
    pano('frente', x, x + 0.018, 10.75, 11.5, 0.008, 'liso', 0xa5a6a5);
  }
  for (const y of [8.1, 9.0, 9.9, 10.75]) {
    pano('frente', C0, W0, y, y + 0.018, 0.008, 'liso', 0xa5a6a5);
    pano('frente', W1, C1, y, y + 0.018, 0.008, 'liso', 0xa5a6a5);
  }
  caja(C0, C1, 11.42, 11.5, 0, 0.02, 'metal', 0xb4b6b7);
  // white relief lettering
  aviso('frente', 4.1, 11.6, 7.1, 8.0, 0.005, 'TECNO LAGO', {fondo: WHITE, tinta: 0x96989a});
  // small floodlights
  for (const x of [4.6, 7.8, 11.0]) caja(x, x + 0.16, 10.65, 10.75, 0.4, 0.55, 'metal', GREY);
  caja(W0, W0 + 0.15, 8.75, 8.9, 0.15, 0.4, 'metal', DARK);

  // ---------- ROOF ----------
  techo(X0 + 0.2, X1 - 0.2, F + 0.25, ZB - 0.2, 10.72, 'concreto', 0x85837f);
  caja(X0, X0 + 0.2, 10.7, 11.2, F + 0.25, ZB, 'concreto', WALL);
  caja(X1 - 0.2, X1, 10.7, 11.2, F + 0.25, ZB, 'concreto', WALL);
  caja(X0 + 0.2, X1 - 0.2, 10.7, 11.2, ZB - 0.2, ZB, 'concreto', WALL);
  // arcade skylight
  caja(6, 9.8, 10.7, 10.95, 9, 23, 'metal', GREY);
  for (let k = 0; k < 7; k++) {
    const a = 9.1 + k * 1.98, b = a + 1.9;
    cuad([6.05, 10.96, a], [6.05, 10.96, b], [7.9, 11.42, b], [7.9, 11.42, a], 'vidrio', 0x8ba0a8);
    cuad([9.75, 10.96, a], [9.75, 10.96, b], [7.9, 11.42, b], [7.9, 11.42, a], 'vidrio', 0x8ba0a8);
  }
  for (const z of [9.1, 22.88]) cuad([6.05, 10.95, z], [9.75, 10.95, z], [7.9, 11.42, z], [7.9, 11.42, z], 'metal', GREY);
  // services
  caja(11.6, 13.8, 10.7, 11.45, 26, 29, 'concreto', 0xaaa69e);
  caja(2, 3.2, 10.7, 11.4, 25, 26.2, 'metal', 0xa9adb0);
  caja(3.8, 5, 10.7, 11.4, 25, 26.2, 'metal', 0xa9adb0);

  // ---------- SIDES (party walls) AND BACK ----------
  for (const y of [3.85, 6.95]) {
    pano('izq', 4.1, ZB, y, y + 0.12, X0 - 0.01, 'concreto', 0xa9a59d);
    pano('der', 4.1, ZB, y, y + 0.12, X1 - 0.001 + 0.001, 'concreto', 0xa9a59d);
    pano('fondo', X0, X1, y, y + 0.12, ZB + 0.01, 'concreto', 0xa9a59d);
  }
  for (const y of [4.8, 8.1]) {
    rejilla(1.2, 14.5, y, y + 1.5, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, ZB, {vidrio: 0x4a5860, marco: 0x55585a, nx: 3, ny: 1, saliente: 0.04});
    }, {margenX: 0.35, margenY: 0});
  }
  caja(6.2, 9.2, 0, 2.8, ZB, ZB + 0.04, 'metal', 0x74787a);
  ventana('fondo', 2, 4.4, 1.2, 2.6, ZB, {vidrio: 0x4a5860, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
  ventana('fondo', 11, 13.4, 1.2, 2.6, ZB, {vidrio: 0x4a5860, marco: 0x55585a, nx: 2, ny: 1, saliente: 0.04});
}
