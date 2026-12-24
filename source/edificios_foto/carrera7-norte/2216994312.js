export const medidas = { ancho: 55.8, fondo: 9.7, alto: 17.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 55.8, FL = 6, H = 2.5, B = 0.25;
  const E = 15.35, R = 16.9, ZF = -0.45, ZB = 9.0, ZM = (ZF + ZB) / 2;
  const BRICK = 0xab5f42, CREAM = 0xd2c199, GREEN = 0x6c6d48, WHITE = 0xe4e1d6;
  const TILE = 0x9c5a47, TILE2 = 0x84483a, GLASS = 0x8b9ca4, DARK = 0x35383a;
  const GW = 3.2, MW = (W - 2 * GW) / 3;
  const WALL = 15.22, BACK = 8.7;

  // small round-arched stair window
  const arched = (cx, y0, p) => {
    const r = 0.5, h = 0.85, n = 6;
    ventana('frente', cx - r, cx + r, y0, y0 + h, p, {vidrio: GLASS, marco: WHITE, ny: 2});
    const cy = y0 + h;
    for (let k = 0; k < n; k++) {
      const a = Math.PI * k / n, b = Math.PI * (k + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, cy + r * sa, p - 0.05], [cx + r * cb, cy + r * sb, p - 0.05],
           [cx + 0.42 * cb, cy + 0.42 * sb, p - 0.05], [cx + 0.42 * ca, cy + 0.42 * sa, p - 0.05], 'liso', WHITE);
    }
    for (let k = 0; k < 3; k++) {
      const a = Math.PI / 2 * k / 3, b = Math.PI / 2 * (k + 1) / 3;
      const xa = 0.46 * Math.cos(a), xb = Math.max(0.02, 0.46 * Math.cos(b));
      const ya = cy + 0.46 * Math.sin(a), yb = cy + 0.46 * Math.sin(b);
      cuad([cx - xa, ya, p - 0.025], [cx + xa, ya, p - 0.025],
           [cx + xb, yb, p - 0.025], [cx - xb, yb, p - 0.025], 'vidrio', GLASS);
    }
  };

  // three apartment blocks: brick piers alternating with cream window strips
  const piers = [[-MW / 2, -7.5], [-5.3, -3.15], [-1.05, 1.05], [3.15, 5.3], [7.5, MW / 2]];
  const strips = [[-7.5, -5.3], [-3.15, -1.05], [1.05, 3.15], [5.3, 7.5]];
  for (let m = 0; m < 3; m++) {
    const x0 = m * (MW + GW), x1 = x0 + MW, c = (x0 + x1) / 2;
    caja(Math.max(0.1, x0), Math.min(W - 0.1, x1), 0, WALL, 0.15, BACK, 'liso', CREAM);
    for (const [a, b] of piers) {
      const pa = Math.max(0, c + a), pb = Math.min(W, c + b);
      caja(pa, pb, 0, WALL, 0, 0.2, 'ladrillo', BRICK);
      caja(pa, pb, 0, WALL, BACK - 0.05, BACK + 0.12, 'ladrillo', BRICK);
    }
    for (let f = 0; f < FL; f++) {
      const y = B + f * H;
      for (const [a, b] of strips) {
        ventana('frente', c + a + 0.1, c + b - 0.1, y + 0.85, y + 2.2, 0.15,
          {vidrio: GLASS, marco: WHITE, nx: 3});
        // projecting sill under each wide window
        pano('frente', c + a, c + b, y + 0.74, y + 0.83, 0.12, 'concreto', 0xb9ad8f);
        ventana('fondo', c + a + 0.2, c + b - 0.2, y + 0.9, y + 2.2, BACK,
          {vidrio: GLASS, marco: WHITE});
      }
      for (const s of [-4.25, 4.25]) {
        ventana('frente', c + s - 0.48, c + s + 0.48, y + 1.05, y + 2.2, 0,
          {vidrio: GLASS, marco: WHITE, nx: 2});
        ventana('fondo', c + s - 0.4, c + s + 0.4, y + 1.2, y + 2.2, BACK + 0.12,
          {vidrio: GLASS, marco: WHITE});
      }
    }
  }

  // recessed olive stair cores with brick entrance porches
  for (let g = 0; g < 2; g++) {
    const x0 = MW + g * (MW + GW), x1 = x0 + GW, c = (x0 + x1) / 2;
    caja(x0 - 0.02, x1 + 0.02, 0, WALL, 1.0, BACK - 0.3, 'liso', GREEN);
    // visible returns of the recess
    pano('der', 0.15, 1.0, 0, WALL, x0 + 0.01, 'ladrillo', BRICK);
    pano('izq', 0.15, 1.0, 0, WALL, x1 - 0.01, 'ladrillo', BRICK);
    for (let f = 1; f < FL; f++) {
      const y = B + f * H;
      arched(c, y + 0.75, 1.0);
      ventana('fondo', c - 0.6, c + 0.6, y + 0.9, y + 2.1, BACK - 0.3,
        {vidrio: GLASS, marco: WHITE, nx: 2});
    }
    // porch
    caja(x0, c - 0.75, 0, 2.55, 0.05, 1.05, 'ladrillo', BRICK);
    caja(c + 0.75, x1, 0, 2.55, 0.05, 1.05, 'ladrillo', BRICK);
    caja(c - 0.76, c + 0.76, 2.2, 2.55, 0.05, 1.05, 'ladrillo', BRICK);
    caja(x0, x1, 2.55, 2.67, -0.05, 1.05, 'concreto', 0xc9bd9f);
    // haunches forming the arch
    for (const s of [-1, 1]) {
      cuad([c + s * 0.75, 1.65, 0.06], [c + s * 0.75, 2.21, 0.06],
           [c + s * 0.2, 2.21, 0.06], [c + s * 0.53, 2.02, 0.06], 'ladrillo', BRICK);
    }
    caja(c - 0.75, c + 0.75, 0, 0.12, 0.05, 1.05, 'concreto', 0x9d978a);
    ventana('frente', c - 0.7, c + 0.7, 0.12, 2.18, 1.0, {vidrio: 0x4b5559, marco: DARK, nx: 2, ny: 2});
    baranda('frente', c - 0.75, c + 0.75, 0.12, 0.45, {alto: 1.85, color: DARK, cada: 0.17});
    // rear service door
    ventana('fondo', c - 0.55, c + 0.55, 0.05, 2.15, BACK - 0.3, {vidrio: 0x4b5559, marco: DARK});
    // white downpipes flanking the core
    for (const px of [x0 - 0.18, x1 + 0.06]) {
      caja(px, px + 0.12, 0, WALL, -0.11, 0.02, 'liso', WHITE);
    }
  }
  // end downpipes
  caja(0.04, 0.16, 0, WALL, -0.11, 0.02, 'liso', WHITE);
  caja(W - 0.16, W - 0.04, 0, WALL, -0.11, 0.02, 'liso', WHITE);

  // side facades: brick with small windows
  caja(0, 0.15, 0, WALL, 0.1, BACK + 0.05, 'ladrillo', BRICK);
  caja(W - 0.15, W, 0, WALL, 0.1, BACK + 0.05, 'ladrillo', BRICK);
  for (let f = 0; f < FL; f++) {
    const y = B + f * H;
    for (const z of [2.6, 6.2]) {
      // set within the lot: frames recessed flush with the wall
      ventana('izq', z - 0.45, z + 0.45, y + 1.05, y + 2.2, 0, {vidrio: GLASS, marco: WHITE, saliente: 0.02});
      ventana('der', z - 0.45, z + 0.45, y + 1.05, y + 2.2, W, {vidrio: GLASS, marco: WHITE, saliente: 0.02});
    }
  }

  // eaves slab and gutters
  caja(0, W, WALL - 0.04, E, ZF + 0.05, ZB - 0.05, 'liso', WHITE);
  caja(0, W, E - 0.12, E + 0.03, ZF, ZF + 0.12, 'metal', 0xc9c5ba);
  caja(0, W, E - 0.12, E + 0.03, ZB - 0.12, ZB, 'metal', 0xc9c5ba);

  // low-pitched clay tile roof
  cuad([0, E, ZF], [W, E, ZF], [W, R, ZM], [0, R, ZM], 'liso', TILE);
  cuad([W, E, ZB], [0, E, ZB], [0, R, ZM], [W, R, ZM], 'liso', TILE);
  const n = 93;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * W / n;
    cuad([x - 0.1, E + 0.035, ZF], [x + 0.1, E + 0.035, ZF],
         [x + 0.1, R + 0.035, ZM], [x - 0.1, R + 0.035, ZM], 'liso', TILE2);
    cuad([x + 0.1, E + 0.035, ZB], [x - 0.1, E + 0.035, ZB],
         [x - 0.1, R + 0.035, ZM], [x + 0.1, R + 0.035, ZM], 'liso', TILE2);
  }
  caja(0, W, R - 0.08, R + 0.08, ZM - 0.14, ZM + 0.14, 'liso', TILE2);

  // gable ends
  for (const x of [0.04, W - 0.04]) {
    cuad([x, E - 0.02, ZF + 0.1], [x, E - 0.02, ZB - 0.1],
         [x, R - 0.03, ZM + 0.08], [x, R - 0.03, ZM - 0.08], 'ladrillo', BRICK);
  }

  // small dark satellite dish near the right end of the roof
  caja(46.0, 46.08, E + 0.2, 16.55, 1.5, 1.58, 'metal', DARK);
  cuad([45.75, 16.3, 1.47], [46.3, 16.3, 1.47], [46.3, 16.8, 1.6], [45.75, 16.8, 1.6], 'metal', DARK);
}
