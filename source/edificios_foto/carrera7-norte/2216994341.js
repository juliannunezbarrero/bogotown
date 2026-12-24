export const medidas = { ancho: 3.6, fondo: 13.6, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa38a79, PLASTER = 0xb0957c, SIDE = 0xa98f76, BAND = 0x35323b;
  const DARK = 0x2b2a33, WHITE = 0xdcdde2, STONE = 0x95856f, RED = 0x9a4f3c;
  const GATE = 0x34304a, BLUE = 0x2d417f, GREEN = 0x5d7040, ROOF = 0x81766b;

  // Outline helpers: oblique front, slightly oblique right side
  const S = 1.1 / 3.6;
  const fz = (x, o) => 0.1 + S * x - o;
  const rx = (z, o) => 3.54 - 0.024 * (z - 1.18) + o;
  const H = (x, z) => 3.9 + 0.17 * x - 0.06 * z;   // roof plane
  const W = (z) => 4.9 - 0.1 * (z - 1.18);         // top of the side wall

  // Vertical prism over a 4-point plan, with a top height per corner
  function prisma(p, y0, y1, mat, col, tapa) {
    const t = Array.isArray(y1) ? y1 : [y1, y1, y1, y1];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad([p[i][0], y0, p[i][1]], [p[j][0], y0, p[j][1]],
           [p[j][0], t[j], p[j][1]], [p[i][0], t[i], p[i][1]], mat, col);
    }
    cuad([p[0][0], t[0], p[0][1]], [p[1][0], t[1], p[1][1]],
         [p[2][0], t[2], p[2][1]], [p[3][0], t[3], p[3][1]], mat, tapa === undefined ? col : tapa);
    if (y0 > 0) cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]],
                     [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // Block attached to the front wall, projecting o
  const fb = (x0, x1, y0, y1, o, mat, col) =>
    prisma([[x0, fz(x0, o)], [x1, fz(x1, o)], [x1, fz(x1, -0.02)], [x0, fz(x0, -0.02)]], y0, y1, mat, col);
  // Block along the right side, from inner offset oi to outer offset oo
  const sb = (z0, z1, y0, y1, oi, oo, mat, col) =>
    prisma([[rx(z0, oo), z0], [rx(z1, oo), z1], [rx(z1, oi), z1], [rx(z0, oi), z0]],
      y0, Array.isArray(y1) ? [y1[0], y1[1], y1[1], y1[0]] : y1, mat, col);

  // ---------- MAIN VOLUME ----------
  caja(0.1, 3.2, 0, 3.2, 1.3, 10.35, 'liso', PLASTER);
  const zb = 10.4, xl = 0.02;
  // front wall with raking top
  cuad([xl, 0, fz(xl, 0)], [3.54, 0, fz(3.54, 0)],
       [3.54, H(3.54, fz(3.54, 0)), fz(3.54, 0)], [xl, H(xl, fz(xl, 0)), fz(xl, 0)], 'ladrillo', BRICK);
  // left party wall
  cuad([xl, 0, fz(xl, 0)], [xl, 0, zb], [xl, H(xl, zb), zb], [xl, H(xl, fz(xl, 0)), fz(xl, 0)], 'ladrillo', BRICK);
  // rear wall towards the yard
  cuad([xl, 0, zb], [rx(zb, 0), 0, zb], [rx(zb, 0), H(rx(zb, 0), zb), zb], [xl, H(xl, zb), zb], 'liso', SIDE);
  ventana('fondo', 1.75, 2.75, 1.2, 2.3, zb, {vidrio: 0x3a4550, marco: DARK, nx: 2});

  // ---------- ROOF: overlapping corrugated sheets ----------
  const nT = 5, xr = 3.34;
  for (let i = 0; i < nT; i++) {
    const a = xl + (xr - xl) * i / nT, b = xl + (xr - xl) * (i + 1) / nT;
    const za = fz(a, 0.09), zc = fz(b, 0.09), e0 = 0.03, e1 = 0.08;
    const c = i % 2 ? ROOF : 0x776b60;
    cuad([a, H(a, za) + e0, za], [b, H(b, zc) + e1, zc], [b, H(b, zb) + e1, zb], [a, H(a, zb) + e0, zb], 'metal', c);
    cuad([a, H(a, za) - 0.04, za], [b, H(b, zc) - 0.01, zc], [b, H(b, zc) + e1, zc], [a, H(a, za) + e0, za], 'liso', 0x6a5d50);
    cuad([a, H(a, za) - 0.04, za], [b, H(b, zc) - 0.01, zc],
         [b, H(b, zc) - 0.01, fz(b, 0)], [a, H(a, za) - 0.04, fz(a, 0)], 'liso', 0x574c43);
    cuad([b, H(b, zc) - 0.02, zc], [b, H(b, zb) - 0.02, zb], [b, H(b, zb) + e1, zb], [b, H(b, zc) + e1, zc], 'liso', 0x5f544a);
  }

  // ---------- FRONT DETAILS ----------
  // plaster pilaster and low plaster panel by the corner
  fb(2.25, 2.8, 0, 4.15, 0.05, 'liso', PLASTER);
  fb(2.8, 3.54, 0, 1.28, 0.03, 'liso', PLASTER);
  fb(3.44, 3.54, 1.28, 4.3, 0.03, 'liso', PLASTER);
  // dark horizontal band
  fb(xl, 3.54, 2.27, 2.56, 0.065, 'liso', BAND);

  // window glass on the oblique facade, with projecting frame
  function vano(x0, x1, y0, y1, col) {
    cuad([x0, y0, fz(x0, 0.012)], [x1, y0, fz(x1, 0.012)], [x1, y1, fz(x1, 0.012)], [x0, y1, fz(x0, 0.012)], 'vidrio', col);
    fb(x0, x1, y0, y0 + 0.05, 0.055, 'metal', DARK);
    fb(x0, x1, y1 - 0.05, y1, 0.055, 'metal', DARK);
    fb(x0, x0 + 0.05, y0 + 0.05, y1 - 0.05, 0.055, 'metal', DARK);
    fb(x1 - 0.05, x1, y0 + 0.05, y1 - 0.05, 0.055, 'metal', DARK);
  }
  // upper louvred window
  vano(0.72, 2.12, 3.18, 3.76, 0x2c2d36);
  for (let k = 0; k < 7; k++) {
    const y = 3.245 + k * 0.067;
    cuad([0.77, y, fz(0.77, 0.045)], [2.07, y, fz(2.07, 0.045)],
         [2.07, y + 0.042, fz(2.07, 0.018)], [0.77, y + 0.042, fz(0.77, 0.018)], 'metal', 0x6d625f);
  }
  fb(1.4, 1.44, 3.23, 3.71, 0.05, 'metal', DARK);
  // lower dark window
  vano(0.06, 0.82, 0.7, 1.4, 0x25242e);
  fb(0.42, 0.45, 0.75, 1.35, 0.035, 'metal', DARK);
  // small vent hole
  fb(0.93, 1.08, 2.79, 2.91, 0.008, 'liso', 0x2a2422);
  // street name plate
  prisma([[1.17, 0.445], [1.73, 0.445], [1.73, fz(1.73, 0)], [1.17, fz(1.17, 0)]], 2.9, 3.15, 'liso', 0x2f6350);
  aviso('frente', 1.18, 1.72, 2.91, 3.14, 0.438, 'AV CARRERA 7 CALLE 173', {fondo: 0x2f6350, tinta: 0xe8eee8});

  // ---------- RIGHT SIDE WALL ----------
  sb(1.18, 6.0, 0, [W(1.18), W(6.0)], -0.2, 0, 'ladrillo', SIDE);
  sb(6.0, 9.8, 0, [W(6.0), W(9.8)], -0.2, 0.012, 'liso', 0xb39a7b);
  // exposed red brick teeth at the corner
  for (let k = 0; k < 6; k++) {
    const y = 4.42 + k * 0.08;
    caja(3.33 + (k % 2) * 0.03, 3.5, y, y + 0.06, 1.13, 1.2, 'liso', RED);
  }
  // rubble stone base
  sb(1.7, 9.8, 0, 0.9, -0.02, 0.025, 'concreto', STONE);
  const tones = [0xa39480, 0x84745f, 0x9a8770, 0x776954, 0xb0a08a];
  for (let r = 0; r < 3; r++) {
    for (let k = 0; k < 18; k++) {
      const z0 = 1.74 + k * 0.445 + (r % 2) * 0.1, z1 = Math.min(z0 + 0.33 + ((k * 3 + r) % 4) * 0.025, 9.78);
      const y0 = 0.03 + r * 0.29, y1 = y0 + 0.21 + ((k + r) % 3) * 0.02;
      cuad([rx(z0, 0.034), y0, z0], [rx(z1, 0.034), y0 + 0.02, z1],
           [rx(z1, 0.034), y1, z1], [rx(z0, 0.034), y1 - 0.02, z0], 'concreto', tones[(k * 2 + r * 3) % 5]);
    }
  }
  // graffiti
  const g = [[6.35, 1.1, 6.45, 1.95], [6.45, 1.95, 6.7, 1.75], [6.7, 1.75, 6.45, 1.5], [6.75, 1.05, 6.85, 1.8],
             [6.85, 1.8, 7.05, 1.3], [7.05, 1.3, 7.15, 1.85], [7.15, 1.85, 7.35, 1.6], [7.35, 1.6, 7.2, 1.05], [6.3, 1.35, 7.4, 1.5]];
  for (const [z0, y0, z1, y1] of g) {
    const L = Math.hypot(z1 - z0, y1 - y0), nz = -(y1 - y0) / L * 0.016, ny = (z1 - z0) / L * 0.016;
    cuad([rx(z0, 0.018), y0 - ny, z0 - nz], [rx(z1, 0.018), y1 - ny, z1 - nz],
         [rx(z1, 0.018), y1 + ny, z1 + nz], [rx(z0, 0.018), y0 + ny, z0 + nz], 'liso', 0x25232a);
  }

  // ---------- GATE PIER, YARD AND GATE ----------
  sb(9.8, 10.42, 0, 4.9, -0.5, 0.03, 'liso', 0xb59b78);
  caja(1.42, 3.2, 0, 0.06, 10.35, 13.0, 'concreto', 0x99938a);
  // yard walls following the lot
  prisma([[0.02, 10.38], [0.14, 10.38], [0.14, 10.9], [0.02, 10.85]], 0, 3.2, 'liso', WHITE);
  prisma([[0.02, 10.75], [1.54, 11.4], [1.54, 11.5], [0.02, 10.87]], 0, 3.2, 'liso', WHITE);
  prisma([[1.42, 11.4], [1.54, 11.4], [1.54, 13.0], [1.42, 12.96]], 0, 3.2, 'liso', WHITE);
  prisma([[1.42, 12.84], [3.2, 13.4], [3.2, 13.53], [1.42, 12.97]], 0, 3.2, 'liso', WHITE);
  // white far pier
  sb(12.95, 13.42, 0, 3.7, -0.3, 0, 'liso', WHITE);
  sb(12.93, 13.43, 3.7, 3.76, -0.32, 0.01, 'liso', 0xc9c6c0);

  // arched double gate
  const g0 = 10.42, g1 = 12.95, gm = (g0 + g1) / 2;
  const arco = (z) => {
    const u = (z - gm) / ((g1 - g0) / 2);
    return 3.2 + 0.75 * Math.sqrt(Math.max(0, 1 - u * u));
  };
  sb(g0, g1, 0.06, 1.15, -0.1, -0.07, 'metal', GATE);
  sb(g0, g1, 1.15, 1.22, -0.12, -0.04, 'metal', GATE);
  sb(g0, g1, 3.1, 3.17, -0.12, -0.04, 'metal', GATE);
  const nb = 18;
  for (let k = 0; k <= nb; k++) {
    const z = g0 + 0.03 + (g1 - g0 - 0.06) * k / nb;
    sb(z - 0.014, z + 0.014, 0.06, arco(z), -0.1, -0.065, 'metal', GATE);
    if (k > 0 && k < nb) {
      const y = arco(z) - 0.02;
      cuad([rx(z, -0.08), y, z - 0.03], [rx(z, -0.08), y, z + 0.03],
           [rx(z, -0.08), y + 0.2, z + 0.004], [rx(z, -0.08), y + 0.2, z - 0.004], 'metal', GATE);
    }
  }
  sb(gm - 0.04, gm + 0.04, 0.06, 4.12, -0.12, -0.04, 'metal', GATE);
  sb(g0, g0 + 0.07, 0, 3.3, -0.13, -0.03, 'metal', GATE);
  sb(g1 - 0.07, g1, 0, 3.3, -0.13, -0.03, 'metal', GATE);
  for (let k = 0; k < 14; k++) {
    const z0 = g0 + (g1 - g0) * k / 14, z1 = g0 + (g1 - g0) * (k + 1) / 14;
    sb(z0, z1, 3.15 + (arco(z0) - 3.2) * 0 , 3.18, -0.11, -0.05, 'metal', GATE);
    cuad([rx(z0, -0.055), arco(z0) - 0.07, z0], [rx(z1, -0.055), arco(z1) - 0.07, z1],
         [rx(z1, -0.055), arco(z1), z1], [rx(z0, -0.055), arco(z0), z0], 'metal', GATE);
  }

  // no-parking signs, one per leaf
  for (const zc of [gm - 0.62, gm + 0.62]) {
    sb(zc - 0.36, zc + 0.36, 1.75, 3.05, -0.09, -0.04, 'liso', 0xe9e7e4);
    const cy = 2.55, ox = -0.03, N = 14;
    const P = (r, a) => {
      const z = zc + r * Math.cos(a);
      return [rx(z, ox), cy + r * Math.sin(a), z];
    };
    for (let k = 0; k < N; k++) {
      const a = 2 * Math.PI * k / N, b = 2 * Math.PI * (k + 1) / N;
      cuad(P(0.22, a), P(0.22, b), P(0.3, b), P(0.3, a), 'liso', 0xc23a3e);
    }
    const d = 0.13;
    cuad(P(0.25, Math.PI * 0.25 - d), P(0.25, Math.PI * 0.25 + d),
         P(0.25, Math.PI * 1.25 - d), P(0.25, Math.PI * 1.25 + d), 'liso', 0xc23a3e);
    // black letter E
    const E = (a0, a1, y0, y1) => cuad([rx(a0, -0.034), y0, a0], [rx(a1, -0.034), y0, a1],
      [rx(a1, -0.034), y1, a1], [rx(a0, -0.034), y1, a0], 'liso', 0x222222);
    E(zc + 0.05, zc + 0.09, 2.42, 2.68);
    E(zc - 0.08, zc + 0.05, 2.42, 2.46);
    E(zc - 0.06, zc + 0.05, 2.53, 2.57);
    E(zc - 0.08, zc + 0.05, 2.64, 2.68);
    aviso('der', zc - 0.33, zc + 0.33, 1.82, 2.14, rx(zc, -0.028), 'NO PARQUEAR', {fondo: 0xe9e7e4, tinta: 0xb5363a});
  }

  // blue flower pots on both piers
  function matera(x, y, z, h) {
    caja(x - 0.14, x + 0.14, y, y + 0.34, z - 0.14, z + 0.14, 'liso', BLUE);
    caja(x - 0.17, x + 0.17, y + 0.34, y + 0.4, z - 0.17, z + 0.17, 'liso', BLUE);
    for (let k = 0; k < 8; k++) {
      const a = Math.PI * 2 * k / 8, c = Math.cos(a), s = Math.sin(a), q = 0.03;
      const top = y + 0.4 + h * (0.65 + 0.35 * ((k * 3) % 4) / 3);
      cuad([x - s * q, y + 0.38, z + c * q], [x + s * q, y + 0.38, z - c * q],
           [x + c * 0.17 + s * 0.008, top, z + s * 0.17 - c * 0.008],
           [x + c * 0.17 - s * 0.008, top, z + s * 0.17 + c * 0.008], 'liso', k % 2 ? GREEN : 0x71834c);
    }
  }
  matera(3.1, 4.9, 10.11, 0.68);
  matera(3.07, 3.76, 13.18, 0.5);
}
