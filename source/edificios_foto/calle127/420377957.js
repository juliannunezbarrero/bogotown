export const medidas = { ancho: 7.6, fondo: 15.8, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x96563f, BRICK2 = 0x84493a, COPING = 0x9a8f84;
  const GREEN = 0x9fb08a, GREEN_D = 0x74856a, ROOF = 0xb9bab4, ROOF_D = 0x9b9d98;
  const IRON = 0x25292b, GLASS = 0x35454b, FRAME = 0xd9dad2, SLAB = 0x8d8780;
  const W = 7.6, D = 15.8;

  // ---------- plot slab ----------
  caja(0, W, 0, 0.06, 0, D, 'concreto', SLAB);

  // ---------- brick street wall with barred gate ----------
  const H = 2.3, g0 = 2.1, g1 = 5.1;
  caja(0, g0, 0, H, 0.05, 0.25, 'ladrillo', BRICK);
  caja(g1, W, 0, H, 0.05, 0.25, 'ladrillo', BRICK);
  for (const x of [0, g0 - 0.35, g1, W - 0.35]) {
    caja(x, x + 0.35, 0, H + 0.06, 0, 0.32, 'ladrillo', BRICK2);
    caja(x, x + 0.35, H + 0.06, H + 0.13, 0, 0.34, 'concreto', COPING);
  }
  caja(0.35, g0 - 0.35, H, H + 0.06, 0.02, 0.28, 'concreto', COPING);
  caja(g1 + 0.35, W - 0.35, H, H + 0.06, 0.02, 0.28, 'concreto', COPING);

  // gate: frame, rails, bars and diagonal braces
  const zg0 = 0.12, zg1 = 0.17;
  const mid = (g0 + g1) / 2;
  for (const y of [0.1, 1.1, 2.14]) {
    caja(g0, g1, y, y + 0.06, zg0, zg1, 'metal', IRON);
  }
  for (const x of [g0, mid - 0.04, g1 - 0.08]) {
    caja(x, x + 0.08, 0, 2.25, zg0 - 0.02, zg1 + 0.02, 'metal', IRON);
  }
  const nb = 22;
  for (let i = 1; i < nb; i++) {
    const x = g0 + (g1 - g0) * i / nb;
    caja(x - 0.012, x + 0.012, 0.1, 2.2, zg0 + 0.01, zg1 - 0.01, 'metal', IRON);
  }
  const diag = (xa, ya, xb, yb) => cuad(
    [xa, ya, zg0], [xb, yb, zg0], [xb, yb + 0.07, zg0], [xa, ya + 0.07, zg0], 'metal', IRON);
  diag(g0 + 0.08, 0.12, mid - 0.04, 1.1);
  diag(mid + 0.04, 1.1, g1 - 0.08, 0.12);
  diag(g0 + 0.08, 2.1, mid - 0.04, 1.12);
  diag(mid + 0.04, 1.12, g1 - 0.08, 2.1);

  // side walls of the front yard
  caja(0, 0.2, 0, H, 0.25, 3.0, 'ladrillo', BRICK);
  caja(W - 0.2, W, 0, H, 0.25, 3.0, 'ladrillo', BRICK);

  // ---------- single-storey house ----------
  const x0 = 0.1, x1 = 7.5, z0 = 3.0, z1 = 15.5, yw = 2.75;
  caja(x0, x1, 0, yw, z0, z1, 'liso', GREEN);
  // plinth
  caja(x0 + 0.1, x1 - 0.1, 0, 0.35, z0 - 0.04, z0, 'concreto', GREEN_D);
  pano('izq', z0, z1, 0, 0.35, x0 - 0.01, 'concreto', GREEN_D);
  pano('der', z0, z1, 0, 0.35, x1 + 0.01, 'concreto', GREEN_D);
  pano('fondo', x0, x1, 0, 0.35, z1 + 0.01, 'concreto', GREEN_D);

  // front windows with sills and security bars
  const winF = [[0.6, 2.4], [5.0, 6.9]];
  for (const [a, b] of winF) {
    ventana('frente', a, b, 0.95, 2.25, z0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
    caja(a - 0.08, b + 0.08, 0.86, 0.95, z0 - 0.12, z0, 'concreto', COPING);
    for (let i = 1; i < 9; i++) {
      const x = a + (b - a) * i / 9;
      caja(x - 0.01, x + 0.01, 0.95, 2.25, z0 - 0.09, z0 - 0.07, 'metal', IRON);
    }
    caja(a, b, 1.58, 1.61, z0 - 0.1, z0, 'metal', IRON);
  }
  // front door with side light
  caja(3.0, 3.95, 0.06, 2.25, z0 - 0.05, z0, 'metal', 0x4b4f4c);
  caja(3.1, 3.85, 1.2, 2.1, z0 - 0.07, z0 - 0.05, 'metal', 0x5d625e);
  caja(3.78, 3.84, 1.0, 1.12, z0 - 0.1, z0 - 0.05, 'metal', FRAME);
  ventana('frente', 3.98, 4.5, 0.4, 2.25, z0, {vidrio: GLASS, marco: FRAME, ny: 2});
  caja(2.8, 4.7, 0.06, 0.18, z0 - 0.6, z0, 'concreto', COPING);

  // side windows
  for (const zc of [6.0, 9.3, 12.6]) {
    ventana('izq', zc - 0.6, zc + 0.6, 1.1, 2.2, x0, {vidrio: GLASS, marco: FRAME, nx: 2});
    ventana('der', zc - 0.6, zc + 0.6, 1.1, 2.2, x1, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  // back windows and door
  ventana('fondo', 0.8, 2.4, 1.0, 2.2, z1, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 5.2, 6.8, 1.0, 2.2, z1, {vidrio: GLASS, marco: FRAME, nx: 2});
  caja(3.35, 4.25, 0.06, 2.2, z1, z1 + 0.05, 'metal', 0x4b4f4c);

  // ---------- low gabled sheet roof ----------
  const zr = 9.3, yr = 4.2, ye = 2.7, ze0 = 2.5, ze1 = D - 0.02;
  for (const x of [x0, x1]) {
    cuad([x, yw, z0], [x, yr - 0.02, zr], [x, yw, z1], [x, yw, zr], 'liso', GREEN);
  }
  cuad([0, ye, ze0], [W, ye, ze0], [W, yr, zr], [0, yr, zr], 'metal', ROOF);
  cuad([0, ye, ze1], [W, ye, ze1], [W, yr, zr], [0, yr, zr], 'metal', ROOF);

  // sheet ribs
  const ribs = 19;
  for (let i = 0; i <= ribs; i++) {
    const a = 0.02 + (W - 0.1) * i / ribs, b = a + 0.06;
    inclinado(a, b, ye + 0.025, ze0, yr + 0.025, zr, 'metal', ROOF_D);
    inclinado(a, b, yr + 0.025, zr, ye + 0.025, ze1, 'metal', ROOF_D);
  }
  // ridge cap
  caja(0, W, yr - 0.06, yr + 0.06, zr - 0.15, zr + 0.15, 'metal', ROOF_D);
  // eaves: soffits, fascias and gutter
  caja(0, W, ye - 0.1, ye + 0.02, ze0, ze0 + 0.08, 'metal', 0xd0d1ca);
  caja(0, W, ye - 0.1, ye + 0.02, ze1 - 0.08, ze1, 'metal', 0xd0d1ca);
  caja(0, W, ye - 0.06, ye, ze0 + 0.08, z0, 'liso', 0xc9cabf);
  caja(0, W, ye - 0.06, ye, z1, ze1 - 0.08, 'liso', 0xc9cabf);
  // verge boards on both gables
  for (const x of [0, W]) {
    cuad([x, ye - 0.1, ze0], [x, ye + 0.03, ze0], [x, yr + 0.03, zr], [x, yr - 0.1, zr], 'metal', 0xd0d1ca);
    cuad([x, ye - 0.1, ze1], [x, ye + 0.03, ze1], [x, yr + 0.03, zr], [x, yr - 0.1, zr], 'metal', 0xd0d1ca);
  }
  // downpipe
  caja(7.3, 7.38, 0.06, ye - 0.06, z0 - 0.08, z0, 'metal', 0xb5b7b0);
}
