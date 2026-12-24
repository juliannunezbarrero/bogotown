export const medidas = { ancho: 26.1, fondo: 13.4, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xe6e4e0, BAND = 0xf0eeea, RED = 0xb8453f, DARKRED = 0x7d2a2a;
  const TILE = 0xa65f48, TILE2 = 0x8c4c3a, BLACK = 0x1b1c1f, GLASS = 0x2b3036, GREY = 0x474a52;
  const L = 0.3, R = 24.65, B = 12.85, H = 6.7;

  // ---------- Main volumes ----------
  caja(L, 11.1, 0, H, 0, B, 'liso', WHITE);
  caja(11.1, 14.9, 0, H, 2.4, B, 'liso', WHITE);
  caja(14.9, R, 0, 3.4, 0.1, 9.0, 'liso', WHITE);
  caja(14.9, 22.9, 3.4, H, 0.1, 9.0, 'liso', WHITE);
  caja(22.9, R, 3.4, H, 1.1, 9.0, 'liso', WHITE);
  caja(24.3, R, 3.4, H, 0.1, 1.1, 'liso', WHITE);
  caja(14.9, 23.25, 0, H, 9.0, B, 'liso', WHITE);

  // Dark plinth
  caja(L, 11.1, 0, 0.45, -0.05, 0.02, 'concreto', 0x77736d);
  caja(14.9, R, 0, 0.45, 0.04, 0.12, 'concreto', 0x77736d);

  // Dark recess at the right end of the upper floor
  pano('frente', 22.9, 24.3, 3.4, H, 1.07, 'liso', GREY);
  ventana('frente', 23.1, 24.1, 4.2, 6.35, 1.05, {vidrio: GLASS, marco: 0x33353b, nx: 2, ny: 1});

  // ---------- Projecting white band between floors ----------
  caja(L, R, 3.1, 4.2, -0.6, 0.15, 'liso', BAND);
  caja(L, R, 4.2, 4.28, -0.66, 0.15, 'liso', 0xd2cfca);
  caja(L, R, 3.04, 3.1, -0.55, 0.15, 'liso', 0xc9c4be);
  caja(11.1, 14.9, 3.1, 3.35, 0.15, 2.4, 'liso', BAND);

  // ---------- Red strip below the eaves and fascia ----------
  caja(L, 11.1, 6.4, H, -0.08, 0.02, 'liso', RED);
  caja(11.1, 14.9, 6.4, H, 2.32, 2.42, 'liso', RED);
  caja(14.9, 22.9, 6.4, H, 0.02, 0.12, 'liso', RED);
  caja(0.25, 24.75, H, 6.95, -0.6, 9.05, 'liso', DARKRED);
  caja(0.25, 23.35, H, 6.95, 9.05, 12.95, 'liso', DARKRED);
  caja(0.25, 24.75, 6.85, 6.97, -0.7, -0.6, 'metal', RED);

  // ---------- Hipped clay tile roof ----------
  const E = 6.96, T = 8.95, zf = -0.6, zb = 12.95, zr = 6.2, xl = 0.25, xr = 24.75, r0 = 6, r1 = 19;
  const mid = (a, b) => [(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2];
  const tri = (a, b, c, col) => cuad(a, mid(a, b), b, c, 'liso', col);
  const P0 = [r0, T, zr], P1 = [r1, T, zr];
  const xc = 23.35, t = (xr - xc) / (xr - r1);
  const yc = E + (T - E) * t, zc = zb + (zr - zb) * t;
  cuad([xl, E, zf], [xr, E, zf], P1, P0, 'liso', TILE);
  tri([xl, E, zf], [xl, E, zb], P0, TILE);
  cuad([xl, E, zb], [xc, E, zb], P1, P0, 'liso', TILE);
  tri([xc, E, zb], [xc, yc, zc], P1, TILE);
  tri([xr, E, zf], [xr, E, 9.05], P1, TILE);
  tri([xr, E, 9.05], [xc, yc, 9.05], P1, TILE);
  tri([xc, yc, 9.05], [xc, yc, zc], P1, TILE);
  tri([xc, E, 9.05], [xr, E, 9.05], [xc, yc, 9.05], WHITE);
  cuad([xc, E, 9.05], [xc, E, zb], [xc, yc, zc], [xc, yc, 9.05], 'liso', WHITE);
  // Ridge and tile courses on the street slope
  caja(r0, r1, T - 0.06, T + 0.1, zr - 0.13, zr + 0.13, 'liso', TILE2);
  for (let x = 0.75; x < 24.5; x += 0.5) {
    let k = 1;
    if (x < r0) k = (x - xl) / (r0 - xl);
    if (x > r1) k = (xr - x) / (xr - r1);
    const y1 = E + (T - E) * k, z1 = zf + (zr - zf) * k;
    inclinado(x - 0.06, x + 0.06, E + 0.03, zf, y1 + 0.03, z1, 'liso', TILE2);
  }
  // Chimney
  caja(8.2, 9.0, 7.5, 9.2, 7.6, 8.3, 'liso', WHITE);
  caja(8.1, 9.1, 9.2, 9.3, 7.5, 8.4, 'liso', TILE2);

  // ---------- Upper-floor windows ----------
  // Group of four upright white-framed windows
  rejilla(1.2, 6.2, 4.5, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2, ny: 2});
  }, {margenX: 0.1, margenY: 0});
  // Dark windows with a security grille
  const grille = (a0, a1, y0, y1, p) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: GLASS, marco: BLACK, grosor: 0.09, nx: 4, ny: 3});
    const n = Math.round((a1 - a0) / 0.3);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.015, x + 0.015, y0, y1, p - 0.065, 'metal', 0x3a3431);
    }
    for (let j = 1; j < 6; j++) {
      const y = y0 + (y1 - y0) * j / 6;
      pano('frente', a0, a1, y - 0.015, y + 0.015, p - 0.065, 'metal', 0x3a3431);
    }
  };
  grille(7.3, 10.3, 4.45, 6.2, 0);
  grille(15.6, 18.7, 4.45, 6.2, 0.1);
  ventana('frente', 11.7, 14.3, 3.5, 6.1, 2.4, {vidrio: GLASS, marco: BLACK, nx: 4, ny: 2});

  // ---------- Ground floor ----------
  grille(1.2, 4.2, 1.0, 2.7, 0);
  ventana('frente', 5.0, 7.4, 0.5, 2.8, 0, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 2});
  ventana('frente', 7.8, 10.5, 0.5, 2.8, 0, {vidrio: GLASS, marco: BLACK, nx: 3, ny: 2});
  // Entrance in the central recess
  ventana('frente', 11.9, 14.1, 0.05, 2.7, 2.4, {vidrio: GLASS, marco: 0x5a3524, grosor: 0.12, nx: 2, ny: 1});
  caja(11.1, 14.9, 0, 0.12, 0.2, 2.4, 'concreto', 0x9a8f84);
  // Restaurant front
  rejilla(15.4, 22.4, 0.5, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.1, {vidrio: GLASS, marco: BLACK, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});
  ventana('frente', 22.8, 24.1, 0.05, 2.7, 0.1, {vidrio: GLASS, marco: 0x5a3524, grosor: 0.1});

  // ---------- Side and rear faces ----------
  ventana('der', 2.0, 3.6, 4.5, 6.0, R, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2});
  ventana('der', 5.4, 7.0, 4.5, 6.0, R, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2});
  ventana('der', 4.0, 5.4, 1.1, 2.5, R, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2});
  for (let i = 0; i < 6; i++) {
    const x = 1.6 + i * 3.7;
    ventana('fondo', x, x + 1.7, 4.5, 6.0, B, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2});
    if (i !== 3) ventana('fondo', x, x + 1.7, 1.1, 2.5, B, {vidrio: GLASS, marco: 0xf4f2ee, nx: 2});
  }
  caja(12.7, 13.7, 0, 2.3, B - 0.02, B + 0.05, 'metal', 0x4b4038);

  // ---------- Black spiked front fence ----------
  const F = -1.3;
  caja(L, R, 0, 0.35, F - 0.08, F + 0.08, 'concreto', 0x8b8680);
  caja(L, L + 0.12, 0, 0.35, F, 0.02, 'concreto', 0x8b8680);
  caja(R - 0.12, R, 0, 0.35, F, 0.12, 'concreto', 0x8b8680);
  for (const y of [0.5, 2.05]) {
    caja(L, R, y, y + 0.06, F - 0.025, F + 0.025, 'metal', BLACK);
    caja(L, L + 0.05, y, y + 0.06, F, 0.02, 'metal', BLACK);
    caja(R - 0.05, R, y, y + 0.06, F, 0.12, 'metal', BLACK);
  }
  for (let i = 0; i <= 134; i++) {
    const x = L + 0.03 + i * (R - L - 0.06) / 134;
    caja(x - 0.016, x + 0.016, 0.33, 2.25, F - 0.016, F + 0.016, 'metal', BLACK);
    cuad([x - 0.04, 2.25, F], [x, 2.2, F], [x + 0.04, 2.25, F], [x, 2.42, F], 'metal', BLACK);
  }
  for (let i = 1; i < 7; i++) {
    const z = F + i * 0.19;
    caja(L, L + 0.03, 0.33, 2.25, z - 0.016, z + 0.016, 'metal', BLACK);
    caja(R - 0.03, R, 0.33, 2.25, z - 0.016, z + 0.016, 'metal', BLACK);
  }
  for (const x of [L + 0.05, 5.6, 11.1, 14.9, 19.8, R - 0.05]) {
    caja(x - 0.05, x + 0.05, 0, 2.4, F - 0.05, F + 0.05, 'metal', BLACK);
  }

  // ---------- Restaurant banners hung on the fence ----------
  const banner = (a0, a1, title, price) => {
    caja(a0, a1, 0.7, 1.95, F - 0.07, F - 0.01, 'liso', 0x211a1a);
    aviso('frente', a0 + 0.08, a1 - 0.08, 1.58, 1.9, F - 0.08, title, {fondo: 0x211a1a, tinta: 0xffffff});
    aviso('frente', a0 + 0.9, a1 - 0.08, 1.3, 1.57, F - 0.08, price, {fondo: 0x211a1a, tinta: 0xf4d95a});
    pano('frente', a0, a1, 0.7, 0.86, F - 0.078, 'liso', 0x6e3026);
    // Plate with chicken, and bottle
    pano('frente', a0 + 0.75, a1 - 0.3, 0.84, 1.02, F - 0.084, 'liso', 0xe2ded6);
    pano('frente', a0 + 0.95, a1 - 0.6, 0.96, 1.25, F - 0.09, 'liso', 0xa9562a);
    pano('frente', a0 + 0.35, a0 + 0.6, 0.85, 1.38, F - 0.084, 'liso', 0xc5652c);
    pano('frente', a0 + 0.42, a0 + 0.53, 1.38, 1.5, F - 0.084, 'liso', 0xc92f2a);
  };
  banner(16.4, 19.2, 'COMBO BROASTED', '$58.900');
  banner(19.35, 22.15, 'COMBO ASADO', '$58.900');
}
