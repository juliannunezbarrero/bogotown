export const medidas = { ancho: 20, fondo: 22.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x5e3d37, WHITE = 0xe6e6e3, SHADE = 0xcfd0ce, TILE = 0x8a5a45, TILE2 = 0xb8683f;
  const GLASS = 0x39444a, DARK = 0x2b2a2b, STONE = 0xb3ab9b;

  // ---------- terrace floor ----------
  caja(0.02, 13.0, 0, 0.12, 0.05, 13.2, 'concreto', 0x8f8b85);

  // ---------- two-storey brick house ----------
  caja(0.6, 7.6, 0, 5.9, 4.2, 15.5, 'ladrillo', BRICK);
  // white eave slab
  caja(0.05, 8.0, 5.9, 6.4, 3.6, 16.0, 'liso', WHITE);
  caja(0.03, 8.02, 6.34, 6.42, 3.57, 16.03, 'liso', SHADE);
  // hipped clay tile roof
  const e = 6.42, r = 7.5;
  cuad([0.05, e, 3.6], [8.0, e, 3.6], [4.0, r, 7.6], [4.0, r, 7.6], 'ladrillo', TILE);
  cuad([0.05, e, 16.0], [8.0, e, 16.0], [4.0, r, 12.0], [4.0, r, 12.0], 'ladrillo', TILE);
  cuad([0.05, e, 3.6], [0.05, e, 16.0], [4.0, r, 12.0], [4.0, r, 7.6], 'ladrillo', TILE);
  cuad([8.0, e, 3.6], [8.0, e, 16.0], [4.0, r, 12.0], [4.0, r, 7.6], 'ladrillo', TILE);
  caja(3.9, 4.1, 7.4, 7.56, 7.6, 12.0, 'ladrillo', 0x74493a);
  // tile ends along the visible eaves
  for (let i = 0; i < 26; i++) {
    const x = 0.12 + i * 0.3;
    caja(x, x + 0.18, 6.4, 6.52, 3.62, 4.0, 'ladrillo', i % 3 === 0 ? 0x6d4a3d : TILE);
  }
  for (let i = 0; i < 40; i++) {
    const z = 3.7 + i * 0.3;
    caja(7.65, 7.98, 6.4, 6.52, z, z + 0.18, 'ladrillo', i % 3 === 0 ? 0x6d4a3d : TILE);
  }
  // roof vent
  caja(1.9, 2.15, 6.4, 6.95, 4.6, 4.85, 'metal', 0x55565a);
  caja(1.8, 2.25, 6.95, 7.05, 4.5, 4.95, 'metal', 0x3f4043);

  // front of the house: blank brick upper floor, downpipe, ground floor glazing
  caja(3.45, 3.53, 4.5, 5.9, 4.12, 4.22, 'metal', 0x3d2b28);
  ventana('frente', 1.2, 4.1, 0.75, 2.7, 4.2, {vidrio: GLASS, marco: DARK, nx: 3, ny: 1});
  // slim joints of the upper brick panels behind the railing
  for (const x of [5.9, 6.7]) caja(x, x + 0.05, 4.05, 5.9, 4.15, 4.22, 'liso', 0xb9aaa4);

  // left side: white projecting bay and windows
  caja(0.1, 0.62, 3.0, 4.9, 4.6, 8.0, 'liso', WHITE);
  ventana('izq', 5.0, 7.6, 3.5, 4.6, 0.1, {vidrio: GLASS, marco: WHITE, saliente: 0.04, nx: 3, ny: 1});
  ventana('izq', 9.2, 11.0, 3.7, 5.1, 0.6, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  ventana('izq', 12.4, 14.2, 3.7, 5.1, 0.6, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  for (const z of [5.0, 8.6, 12.0])
    ventana('izq', z, z + 2.2, 0.9, 2.5, 0.6, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});

  // right side, upper floor over the low roof
  ventana('der', 4.7, 6.1, 4.75, 5.75, 7.6, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  ventana('der', 6.4, 7.8, 4.75, 5.75, 7.6, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});

  // ---------- low front wing with white tiled roof ----------
  caja(4.6, 12.9, 0, 3.1, 3.3, 13.2, 'ladrillo', BRICK);
  caja(4.4, 13.0, 3.1, 3.55, 2.9, 13.2, 'liso', WHITE);
  // glazed front between brick piers
  rejilla(4.8, 12.8, 0.3, 2.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.3, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }, {margenX: 0.18, margenY: 0});
  rejilla(3.6, 12.8, 0.8, 2.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 12.9, {vidrio: GLASS, marco: DARK, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  // corrugated white roof, alternating strips
  const n1 = 20, w1 = 3.2 / n1;
  for (let i = 0; i < n1; i++)
    inclinado(4.4 + i * w1, 4.4 + (i + 1) * w1, 3.56, 2.9, 4.0, 4.2, 'liso', i % 2 ? 0xe9e9e7 : 0xbfc1c2);
  const n2 = 34, w2 = 5.4 / n2;
  for (let i = 0; i < n2; i++) {
    const a = 7.6 + i * w2, c = i % 2 ? 0xe9e9e7 : 0xbfc1c2;
    inclinado(a, a + w2, 3.56, 2.9, 4.68, 6.2, 'liso', c);
    inclinado(a, a + w2, 4.68, 6.2, 3.56, 13.2, 'liso', c);
  }
  cuad([13.0, 3.55, 2.9], [13.0, 3.55, 13.2], [13.0, 4.68, 6.2], [13.0, 4.68, 6.2], 'liso', WHITE);
  cuad([4.4, 3.55, 2.9], [4.4, 3.55, 4.2], [4.4, 4.0, 4.2], [4.4, 4.0, 4.2], 'liso', WHITE);

  // tall white security railing on the edge of the low roof
  const RAIL = 0xdcdcd8;
  baranda('frente', 4.45, 12.95, 3.55, 3.0, {alto: 2.3, color: RAIL, cada: 0.17});
  baranda('izq', 3.0, 4.2, 3.55, 4.45, {alto: 2.3, color: RAIL, cada: 0.17});
  baranda('der', 3.0, 13.1, 3.55, 12.95, {alto: 2.3, color: RAIL, cada: 0.2});
  caja(4.45, 12.95, 4.65, 4.69, 2.98, 3.02, 'metal', RAIL);
  // outward-bent tips
  for (let i = 0; i <= 50; i++) {
    const x = 4.45 + i * 0.169;
    cuad([x, 5.8, 3.0], [x + 0.03, 5.8, 3.0], [x + 0.03, 6.08, 2.72], [x, 6.08, 2.72], 'metal', RAIL);
  }

  // white stair volume beside the brick house
  caja(7.6, 8.9, 0, 5.7, 8.2, 13.3, 'liso', WHITE);
  caja(7.6, 9.0, 5.7, 5.82, 8.1, 13.3, 'liso', SHADE);

  // ---------- white rear volume with clay gable roof ----------
  const bx0 = 7.6, bx1 = 19.7, bz0 = 13.3, bz1 = 22.1, ey = 5.2, ry = 7.3, mx = 13.8;
  caja(bx0, bx1, 0, ey, bz0, bz1, 'liso', WHITE);
  for (const z of [bz0, bz1])
    cuad([bx0, ey, z], [bx1, ey, z], [mx, ry, z], [mx, ry, z], 'liso', WHITE);
  cuad([bx0, ey, bz0 - 0.15], [mx, ry, bz0 - 0.15], [mx, ry, bz1 + 0.15], [bx0, ey, bz1 + 0.15], 'ladrillo', TILE2);
  cuad([bx1 + 0.15, ey - 0.05, bz0 - 0.15], [mx, ry, bz0 - 0.15], [mx, ry, bz1 + 0.15], [bx1 + 0.15, ey - 0.05, bz1 + 0.15], 'ladrillo', TILE2);
  caja(mx - 0.12, mx + 0.12, ry - 0.1, ry + 0.08, bz0 - 0.15, bz1 + 0.15, 'ladrillo', 0x9c5636);
  // white rake boards
  const zr = bz0 - 0.16;
  cuad([bx0, ey - 0.22, zr], [mx, ry - 0.22, zr], [mx, ry, zr], [bx0, ey, zr], 'liso', SHADE);
  cuad([bx1 + 0.15, ey - 0.27, zr], [mx, ry - 0.22, zr], [mx, ry, zr], [bx1 + 0.15, ey - 0.05, zr], 'liso', SHADE);
  // dark ribbon window and other openings
  ventana('frente', 10.6, 13.2, 4.75, 5.4, bz0, {vidrio: 0x30383d, marco: 0x55585a, nx: 4, ny: 1});
  ventana('frente', 14.6, 18.8, 3.4, 4.7, bz0, {vidrio: GLASS, marco: 0x55585a, nx: 4, ny: 1});
  ventana('frente', 14.6, 16.8, 0.8, 2.5, bz0, {vidrio: GLASS, marco: 0x55585a, nx: 2, ny: 1});
  caja(17.6, 18.7, 0, 2.3, bz0 - 0.05, bz0 + 0.02, 'metal', 0x4a4b4c);
  rejilla(14.0, 21.6, 3.3, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, bx1, {vidrio: GLASS, marco: 0x55585a, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  rejilla(8.2, 19.2, 0.9, 4.6, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, bz1, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.25});

  // ---------- low service block at the back left ----------
  caja(0.4, 7.6, 0, 3.3, 15.5, 22.2, 'liso', 0xd9d7d1);
  caja(0.3, 7.6, 3.3, 3.5, 15.5, 22.3, 'concreto', 0xa9a7a2);
  ventana('fondo', 1.4, 3.2, 1.2, 2.4, 22.2, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  ventana('fondo', 4.6, 6.4, 1.2, 2.4, 22.2, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});
  ventana('fondo', 2.6, 5.2, 4.0, 5.2, 15.5, {vidrio: GLASS, marco: WHITE, nx: 2, ny: 1});

  // ---------- terrace planters and hedge ----------
  caja(0.05, 11.6, 0, 0.36, 0.1, 0.8, 'concreto', 0x302f31);
  const np = 9, pw = 11.5 / np;
  for (let i = 0; i < np; i++) {
    const a = 0.08 + i * pw;
    caja(a, a + pw - 0.04, 0.36, 0.98, 0.05, 0.85, 'concreto', STONE);
    for (let k = 1; k < 4; k++)
      pano('frente', a, a + pw - 0.04, 0.36 + k * 0.155, 0.375 + k * 0.155, 0.04, 'liso', 0x827b6e);
  }
  for (let i = 0; i < 23; i++) {
    const a = 0.1 + i * 0.5, h = 2.0 + ((i * 7) % 5) * 0.045, d = ((i * 3) % 4) * 0.03;
    caja(a, a + 0.5, 0.95, h, 0.1 + d, 0.82 - d * 0.5, 'concreto', [0x3c4a2a, 0x46532f, 0x354226][i % 3]);
  }

  // ---------- terrace umbrellas ----------
  const sombrilla = (cx, cz, s, y, h, c1, c2) => {
    caja(cx - 0.035, cx + 0.035, 0.1, y + h, cz - 0.035, cz + 0.035, 'metal', 0x4c4a4b);
    const t = [cx, y + h, cz];
    const p = [[cx - s, y, cz - s], [cx + s, y, cz - s], [cx + s, y, cz + s], [cx - s, y, cz + s]];
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad(a, b, t, t, 'liso', i % 2 ? c2 : c1);
      cuad([a[0], y - 0.12, a[2]], [b[0], y - 0.12, b[2]], b, a, 'liso', c2);
    }
  };
  sombrilla(2.4, 2.2, 1.35, 2.5, 0.7, 0xaaa8a6, 0x969492);
  sombrilla(7.3, 1.55, 1.3, 2.5, 0.65, 0x5b4c57, 0x4b3e48);
  sombrilla(10.5, 1.55, 1.3, 2.5, 0.65, 0x5b4c57, 0x4b3e48);
}
