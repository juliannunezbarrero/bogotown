export const medidas = { ancho: 8.6, fondo: 15.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, D = 15.1;
  const STONE = 0xcdb07a, STONE2 = 0xc2a26a, JOINT = 0xa88a58, SIDE = 0xb9a27a;
  const DARK = 0x25272a, ALU = 0xc9c8c2, WHITE = 0xe9e9e6, BLACK = 0x17171a;
  const F = -0.25; // plane of the projecting top storey

  // ---------- MASSING ----------
  caja(0, W, 0, 2.6, 2.5, D, 'concreto', SIDE);
  caja(0, W, 2.6, 7.5, 0, D, 'concreto', STONE);
  // ground floor front: piers, lintels and right-hand block
  caja(0, 0.25, 0, 2.6, 0, 2.5, 'concreto', STONE);
  caja(0.25, 4.4, 2.2, 2.6, 0, 2.5, 'concreto', STONE);
  caja(4.4, W, 0, 2.6, 0.14, 2.5, 'concreto', STONE);
  caja(4.4, 4.6, 0, 2.6, 0, 0.14, 'concreto', STONE);
  caja(5.48, 5.62, 0, 2.15, 0, 0.14, 'concreto', STONE);
  caja(8.32, W, 0, 2.6, 0, 0.14, 'concreto', STONE);
  caja(4.6, 8.32, 2.15, 2.6, 0, 0.14, 'concreto', STONE);
  caja(4.6, 8.32, 0, 0.08, 0, 0.14, 'concreto', 0x9a5a44);

  // projecting top storey, built around its two window openings
  caja(0, W, 5.0, 5.72, F, 0, 'concreto', STONE);
  caja(0, W, 7.57, 8.08, F, 0.2, 'concreto', STONE2);
  caja(0, 0.36, 5.72, 7.57, F, 0, 'concreto', STONE);
  caja(3.92, 4.44, 5.72, 7.57, F, 0, 'concreto', STONE);
  caja(8.18, W, 5.72, 7.57, F, 0, 'concreto', STONE);
  caja(0, W, 7.5, 7.57, 0, 0.2, 'concreto', STONE2);
  // weathered coping
  caja(0, W, 8.08, 8.2, F - 0.08, 0.26, 'concreto', 0x6f6248);

  // ---------- ROOF ----------
  inclinado(0, W, 7.95, 0.2, 7.55, D, 'concreto', 0x86857f);
  for (const x of [0, W])
    cuad([x, 7.5, 0.2], [x, 7.95, 0.2], [x, 7.55, D], [x, 7.5, D], 'concreto', SIDE);
  cuad([0, 7.5, D], [W, 7.5, D], [W, 7.55, D], [0, 7.55, D], 'concreto', SIDE);
  for (let i = 1; i < 9; i++) {
    const x = i * W / 9;
    inclinado(x - 0.03, x + 0.03, 7.965, 0.2, 7.565, D, 'concreto', 0x6d6c67);
  }

  // ---------- STONE CLADDING JOINTS ----------
  const hj = (a0, a1, y, p) => pano('frente', a0, a1, y - 0.008, y + 0.008, p - 0.006, 'liso', JOINT);
  const vj = (x, y0, y1, p) => pano('frente', x - 0.008, x + 0.008, y0, y1, p - 0.006, 'liso', JOINT);
  hj(0, W, 5.36, F);
  hj(0, W, 7.82, F);
  for (let i = 1; i < 10; i++) {
    const x = i * 0.86;
    vj(x, 5.0, 5.36, F);
    if (i < 9) vj(x + 0.43, 5.36, 5.72, F);
    vj(x, 7.57, 8.08, F);
    vj(x, 2.6, 5.0, 0);
  }
  for (const y of [6.2, 6.7, 7.2]) {
    hj(0, 0.36, y, F); hj(3.92, 4.44, y, F); hj(8.18, W, y, F);
  }
  for (const y of [3.0, 3.55, 4.1, 4.65]) hj(0, W, y, 0);

  // ---------- WINDOWS ----------
  const bar = (x0, x1, y0, y1, p, c, d) => caja(x0, x1, y0, y1, p - d, p, 'metal', c);

  // third floor: large dark frames, fixed panes above and a row of small ones
  const top = (xs) => {
    const a = xs[0], b = xs[xs.length - 1], y0 = 5.72, y1 = 7.57, ym = 6.25, p = -0.04;
    caja(a, b, y0, y1, p, 0, 'liso', DARK);
    pano('frente', a, b, y0, y1, p - 0.015, 'vidrio', 0x59646c);
    bar(a, b, y0, y0 + 0.07, p, DARK, 0.08);
    bar(a, b, y1 - 0.07, y1, p, DARK, 0.08);
    bar(a, b, ym - 0.035, ym + 0.035, p, DARK, 0.08);
    xs.forEach((x, i) => {
      const x0 = i === 0 ? x : (i === xs.length - 1 ? x - 0.07 : x - 0.035);
      bar(x0, x0 + 0.07, y0, y1, p, DARK, 0.08);
    });
    for (let i = 1; i < 8; i++) {
      const x = a + (b - a) * i / 8;
      bar(x - 0.022, x + 0.022, y0, ym, p, DARK, 0.06);
    }
    // pale curtains behind the narrow side panes
    pano('frente', xs[0] + 0.07, xs[1] - 0.04, ym + 0.04, y1 - 0.07, p - 0.02, 'vidrio', 0x8d9294);
    pano('frente', xs[3] + 0.04, xs[4] - 0.07, ym + 0.04, y1 - 0.07, p - 0.02, 'vidrio', 0x8d9294);
  };
  top([0.36, 0.73, 2.04, 3.43, 3.92]);
  top([4.44, 4.84, 6.24, 7.73, 8.18]);

  // second floor: aluminium frames with curtains
  const mid = (xs) => {
    const a = xs[0], b = xs[3], y0 = 3.64, y1 = 4.77;
    pano('frente', a, b, y0, y1, -0.015, 'vidrio', 0x8b8d8a);
    for (let x = a + 0.16; x < b - 0.1; x += 0.16)
      pano('frente', x, x + 0.035, y0 + 0.06, y1 - 0.06, -0.02, 'vidrio', 0x6c6f6e);
    bar(a, b, y0, y0 + 0.06, 0, ALU, 0.07);
    bar(a, b, y1 - 0.06, y1, 0, ALU, 0.07);
    xs.forEach((x, i) => {
      const x0 = i === 0 ? x : (i === 3 ? x - 0.06 : x - 0.03);
      bar(x0, x0 + 0.06, y0, y1, 0, ALU, 0.07);
    });
    caja(a - 0.06, b + 0.06, y0 - 0.07, y0, -0.1, 0, 'concreto', 0xb79a66);
  };
  mid([0.52, 0.97, 3.1, 3.6]);
  mid([5.0, 5.42, 7.52, 7.98]);

  // ---------- SHOP (left) ----------
  pano('frente', 0.25, 4.4, 0, 2.2, 2.48, 'liso', BLACK);
  pano('der', 0, 2.5, 0, 2.2, 0.26, 'liso', 0x1f3a26);
  pano('izq', 0.14, 2.5, 0, 2.2, 4.39, 'liso', 0x1f3a26);
  techo(0.25, 4.4, 0, 2.5, 0.02, 'liso', 0x6d4a3d);
  caja(0.25, 0.5, 0, 2.2, 0.1, 0.22, 'liso', 0x23452c);
  caja(4.15, 4.4, 0, 2.2, 0.1, 0.22, 'liso', 0x23452c);
  // rolled-up shutter housing
  caja(0.25, 4.4, 2.05, 2.2, 0.04, 0.3, 'metal', 0x55534e);
  // flooring samples standing at the back of the shop
  caja(1.0, 1.55, 0, 1.45, 2.1, 2.48, 'liso', 0x8a6b4c);
  caja(3.2, 3.8, 0, 1.6, 2.1, 2.48, 'liso', 0x77736c);

  // main sign
  caja(0.27, 4.52, 2.62, 3.52, -0.12, 0, 'liso', 0xe8e9e8);
  const s = -0.125;
  cuad([1.05, 2.62, s], [2.75, 2.62, s], [3.15, 3.52, s], [1.45, 3.52, s], 'liso', 0xe6d93a);
  aviso('frente', 0.65, 4.15, 2.98, 3.44, -0.135, 'TODO PISOS', {fondo: 0xe8e9e8, tinta: 0x26282a});
  aviso('frente', 1.35, 2.75, 2.7, 2.9, -0.135, 'PISOS LAMINADOS - SPC', {fondo: 0xe6d93a, tinta: 0x3a3a30});
  aviso('frente', 3.45, 4.2, 2.68, 2.88, -0.135, 'CALYPSO', {fondo: 0xe8e9e8, tinta: 0xb98a3c});
  // phone strip under the sign
  aviso('frente', 0.27, 4.38, 2.26, 2.54, -0.015, 'DOMICILIOS 322 345 2297', {fondo: 0xd2bd92, tinta: 0x2a2622});
  // small blue and red plate, house number
  pano('frente', 4.6, 4.98, 3.27, 3.42, -0.015, 'liso', 0x3f74b5);
  pano('frente', 4.6, 4.98, 3.2, 3.27, -0.015, 'liso', 0xb8483f);
  aviso('frente', 4.88, 5.2, 2.28, 2.42, -0.015, '78', {fondo: 0x44617c, tinta: 0xffffff});

  // ---------- WHITE METAL DOORS (right) ----------
  const leaf = (a0, a1, gx) => {
    const y0 = 0.08, y1 = 2.15, g0 = 0.68, g1 = 2.03, z = 0.09;
    caja(a0, a1, y0, y1, z, 0.14, 'metal', WHITE);
    const x0 = a0 + gx, x1 = a1 - gx;
    pano('frente', x0, x1, g0, g1, z - 0.006, 'vidrio', 0x3a3d3f);
    // diamond lattice
    const nx = 2, ny = 6, t = 0.011, q = z - 0.014;
    const dx = (x1 - x0) / nx, dy = (g1 - g0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const l = x0 + i * dx, r = l + dx, b = g0 + j * dy, u = b + dy;
      cuad([l, b, q], [l + t * 2, b, q], [r, u, q], [r - t * 2, u, q], 'liso', WHITE);
      cuad([r - t * 2, b, q], [r, b, q], [l + t * 2, u, q], [l, u, q], 'liso', WHITE);
    }
    // raised frame of the grille and lower panel
    caja(x0 - 0.03, x1 + 0.03, g0 - 0.03, g0, z - 0.03, z, 'metal', WHITE);
    caja(x0 - 0.03, x1 + 0.03, g1, g1 + 0.03, z - 0.03, z, 'metal', WHITE);
    caja(x0 - 0.03, x0, g0, g1, z - 0.03, z, 'metal', WHITE);
    caja(x1, x1 + 0.03, g0, g1, z - 0.03, z, 'metal', WHITE);
    caja(x0, x1, 0.2, 0.55, z - 0.015, z, 'metal', 0xdcdcd8);
    // leaf joint
    pano('frente', a1 - 0.015, a1, y0, y1, z - 0.005, 'liso', 0x8f8f8c);
  };
  leaf(4.6, 5.48, 0.08);
  for (let i = 0; i < 4; i++) {
    const w = (8.32 - 5.62) / 4;
    leaf(5.62 + i * w, 5.62 + (i + 1) * w, 0.07);
  }
  caja(5.36, 5.41, 1.0, 1.12, 0.03, 0.09, 'metal', 0x55565a);

  // ---------- BACK (inferred) ----------
  for (const y of [3.6, 6.0]) {
    ventana('fondo', 0.8, 3.4, y, y + 1.2, D, {vidrio: 0x59646c, marco: ALU, nx: 3});
    ventana('fondo', 5.2, 7.8, y, y + 1.2, D, {vidrio: 0x59646c, marco: ALU, nx: 3});
  }
  ventana('fondo', 5.2, 7.8, 1.0, 2.1, D, {vidrio: 0x59646c, marco: ALU, nx: 3});
  pano('fondo', 1.6, 2.6, 0, 2.1, D + 0.02, 'metal', 0x8b8d8c);

  // floor slab lines on the blank party walls
  for (const y of [2.6, 5.0]) {
    pano('izq', 0, D, y - 0.1, y + 0.1, -0.005, 'concreto', 0xa39274);
    pano('der', 0, D, y - 0.1, y + 0.1, W + 0.005, 'concreto', 0xa39274);
  }
}
