export const medidas = { ancho: 16.1, fondo: 22.1, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeceae5, W2 = 0xdedcd6, WOOD = 0x7a4a28, WOOD2 = 0x51301b, GL = 0x2b3338;
  const DARK = 0x2a2c2e, STEEL = 0x55595b, TILE = 0x8b6652, TILE2 = 0x664637, BRICK = 0x9a5f45, GREEN = 0x47662f;
  const X0 = 3.3, X1 = 12.0, Z0 = 3.4, Z1 = 17.2, EAVE = 6.2;

  // ---------- helpers ----------
  const tri = (a, b, c, m, col) => {
    const mid = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2];
    cuad(a, b, mid, c, m, col);
  };
  // louvred shutter leaf on the left or front face
  const postigo = (cara, a0, a1, y0, y1, p, col, col2) => {
    if (cara === 'izq') caja(p - 0.07, p, y0, y1, a0, a1, 'liso', col);
    else caja(a0, a1, y0, y1, p - 0.07, p, 'liso', col);
    const n = Math.max(4, Math.round((y1 - y0) / 0.16));
    const h = (y1 - y0 - 0.16) / n;
    for (let i = 0; i < n; i++) {
      pano(cara, a0 + 0.07, a1 - 0.07, y0 + 0.08 + i * h, y0 + 0.08 + i * h + h * 0.5, p - 0.085, 'liso', col2);
    }
  };
  const disco = (zc, yc, r, x, m, col) => {
    const n = 16, pt = i => [x, yc + r * Math.sin(i * 2 * Math.PI / n), zc + r * Math.cos(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) cuad([x, yc, zc], pt(i), pt(i + 1), pt(i + 2), m, col);
  };

  // ---------- main two-storey house ----------
  caja(X0, X1, 0, EAVE, Z0, Z1, 'liso', W);
  caja(X0 - 0.04, X1 + 0.03, 0, 0.35, Z0 - 0.04, Z1, 'liso', W2);
  caja(X0 - 0.05, X1 + 0.03, 3.1, 3.2, Z0 - 0.05, Z1, 'liso', W2);
  // cornice and eave
  caja(X0 - 0.1, X1 + 0.06, 5.8, 5.98, Z0 - 0.1, Z1 + 0.06, 'liso', W2);
  const ex0 = 2.75, ex1 = 12.4, ez0 = 2.85, ez1 = 17.7, ey = 6.42;
  caja(ex0, ex1, EAVE, ey, ez0, ez1, 'liso', W);
  caja(ex0 - 0.05, ex1, 6.34, 6.44, ez0 - 0.05, ez1, 'liso', 0xc9c6bf);
  for (let i = 0; i < 13; i++) {
    const z = 3.6 + i * 1.11;
    caja(ex0 + 0.06, X0, 6.06, EAVE, z - 0.05, z + 0.05, 'liso', W2);
  }
  for (let i = 0; i < 9; i++) {
    const x = 3.5 + i * 1.03;
    caja(x - 0.05, x + 0.05, 6.06, EAVE, ez0 + 0.06, Z0, 'liso', W2);
  }
  // downpipes
  caja(X0 - 0.1, X0, 0, EAVE, 4.05, 4.15, 'liso', W2);
  caja(X0 - 0.1, X0, 0, EAVE, 16.4, 16.5, 'liso', W2);
  caja(11.2, 11.3, 0, EAVE, Z0 - 0.1, Z0, 'liso', W2);

  // hipped tile roof
  const xm = (ex0 + ex1) / 2, r0 = 7.6, r1 = 12.95, ry = 8.3, y0r = 6.44;
  cuad([ex0, y0r, ez0], [ex0, y0r, ez1], [xm, ry, r1], [xm, ry, r0], 'ladrillo', TILE);
  cuad([ex1, y0r, ez0], [ex1, y0r, ez1], [xm, ry, r1], [xm, ry, r0], 'ladrillo', TILE);
  tri([xm, ry, r0], [ex0, y0r, ez0], [ex1, y0r, ez0], 'ladrillo', TILE);
  tri([xm, ry, r1], [ex0, y0r, ez1], [ex1, y0r, ez1], 'ladrillo', TILE);
  const up = 0.035;
  for (let z = ez0 + 0.2; z < ez1 - 0.15; z += 0.27) {
    const t = Math.min(1, (z - ez0) / (r0 - ez0), (ez1 - z) / (ez1 - r1));
    const yt = y0r + (ry - y0r) * t + up;
    for (const e of [ex0, ex1]) {
      const xt = e + (xm - e) * t;
      cuad([e, y0r + up, z - 0.06], [e, y0r + up, z + 0.06], [xt, yt, z + 0.06], [xt, yt, z - 0.06], 'liso', TILE2);
    }
  }
  for (let x = ex0 + 0.2; x < ex1 - 0.15; x += 0.27) {
    const t = 1 - Math.abs(x - xm) / (xm - ex0);
    const yt = y0r + (ry - y0r) * t + up;
    const zf = ez0 + (r0 - ez0) * t, zb = ez1 + (r1 - ez1) * t;
    cuad([x - 0.06, y0r + up, ez0], [x + 0.06, y0r + up, ez0], [x + 0.06, yt, zf], [x - 0.06, yt, zf], 'liso', TILE2);
    cuad([x - 0.06, y0r + up, ez1], [x + 0.06, y0r + up, ez1], [x + 0.06, yt, zb], [x - 0.06, yt, zb], 'liso', TILE2);
  }
  caja(xm - 0.1, xm + 0.1, ry - 0.08, ry + 0.08, r0, r1, 'liso', 0x94705c);
  for (const [cx, cz, rz] of [[ex0, ez0, r0], [ex1, ez0, r0], [ex0, ez1, r1], [ex1, ez1, r1]]) {
    cuad([cx, y0r + 0.07, cz - 0.1], [cx, y0r + 0.07, cz + 0.1], [xm, ry + 0.07, rz + 0.1], [xm, ry + 0.07, rz - 0.1], 'liso', 0x94705c);
  }

  // brick chimney against the back wall
  caja(5.1, 6.0, 0, 8.05, 17.15, 17.8, 'ladrillo', BRICK);
  caja(5.02, 6.08, 8.05, 8.2, 17.07, 17.88, 'ladrillo', BRICK);
  caja(4.94, 6.16, 8.2, 8.5, 16.99, 17.96, 'ladrillo', 0x87533d);
  caja(5.1, 6.0, 8.5, 8.65, 17.15, 17.8, 'ladrillo', 0x6e4433);

  // ---------- LONG LEFT FACADE ----------
  for (const [a, b] of [[5.2, 6.4], [13.85, 15.1]]) {
    ventana('izq', a, b, 4.15, 5.3, X0, {vidrio: GL, marco: WOOD2, grosor: 0.1, nx: 2});
    caja(X0 - 0.12, X0, 4.05, 4.14, a - 0.08, b + 0.08, 'liso', W2);
  }
  // central balcony door with louvred leaves
  ventana('izq', 9.4, 10.65, 3.3, 5.4, X0, {vidrio: GL, marco: WOOD2, grosor: 0.09, nx: 2, ny: 4});
  postigo('izq', 9.5, 10.0, 3.35, 5.3, X0 - 0.03, WOOD, WOOD2);
  postigo('izq', 10.05, 10.55, 3.35, 5.3, X0 - 0.03, WOOD, WOOD2);
  // central balcony
  caja(2.4, X0, 3.14, 3.3, 8.5, 11.85, 'liso', W2);
  caja(2.55, X0, 3.02, 3.14, 8.65, 11.7, 'liso', W);
  baranda('izq', 8.5, 11.85, 3.3, 2.44, {alto: 0.95, color: 0x1c1c1c, cada: 0.13});
  baranda('frente', 2.44, X0, 3.3, 8.54, {alto: 0.95, color: 0x1c1c1c, cada: 0.13});
  baranda('fondo', 2.44, X0, 3.3, 11.81, {alto: 0.95, color: 0x1c1c1c, cada: 0.13});
  for (let i = 0; i < 4; i++) {
    const z = 8.7 + i * 0.78;
    caja(2.36, 2.56, 4.05, 4.22, z, z + 0.62, 'liso', 0x33291f);
    caja(2.32, 2.6, 4.22, 4.38, z + 0.03, z + 0.59, 'liso', GREEN);
    caja(2.36, 2.55, 4.38, 4.5, z + 0.15, z + 0.42, 'liso', 0x5b7a3a);
  }
  // main entrance with projecting white portal
  caja(X0 - 0.22, X0, 0, 2.6, 8.85, 9.2, 'liso', W);
  caja(X0 - 0.22, X0, 0, 2.6, 11.2, 11.55, 'liso', W);
  caja(X0 - 0.22, X0, 2.6, 3.02, 8.85, 11.55, 'liso', W);
  caja(X0 - 0.28, X0, 2.88, 2.98, 8.8, 11.6, 'liso', W2);
  caja(X0 - 0.6, X0, 0, 0.15, 8.85, 11.55, 'concreto', 0x9a958c);
  ventana('izq', 9.2, 9.75, 0.15, 2.55, X0, {vidrio: GL, marco: WOOD, grosor: 0.1, ny: 4});
  ventana('izq', 9.75, 10.65, 0.15, 2.55, X0, {vidrio: 0x1d2224, marco: WOOD, grosor: 0.12, nx: 2});
  ventana('izq', 10.65, 11.2, 0.15, 2.55, X0, {vidrio: GL, marco: WOOD, grosor: 0.1, ny: 4});
  pano('izq', 8.92, 9.12, 1.75, 2.2, X0 - 0.24, 'liso', 0xd2b52c);
  // portholes
  for (const z of [7.95, 12.45]) {
    disco(z, 1.45, 0.58, X0 - 0.03, 'liso', W2);
    disco(z, 1.45, 0.5, X0 - 0.05, 'liso', WOOD2);
    disco(z, 1.45, 0.38, X0 - 0.07, 'vidrio', GL);
  }
  // ground floor windows with shutters
  for (const [a, b] of [[4.4, 6.9], [13.75, 16.25]]) {
    ventana('izq', a + 0.6, b - 0.6, 0.7, 2.35, X0, {vidrio: GL, marco: WOOD, grosor: 0.09, nx: 3, ny: 3});
    postigo('izq', a, a + 0.57, 0.7, 2.35, X0, WOOD, WOOD2);
    postigo('izq', b - 0.57, b, 0.7, 2.35, X0, WOOD, WOOD2);
    caja(X0 - 0.12, X0, 0.6, 0.7, a, b, 'liso', W2);
  }

  // ---------- MAIN (SHORT) FACADE ----------
  for (const [a, b] of [[5.0, 6.15], [9.2, 10.35]]) {
    ventana('frente', a, b, 3.3, 5.45, Z0, {vidrio: GL, marco: WOOD, grosor: 0.12, nx: 2, ny: 4});
    pano('frente', a + 0.1, b - 0.1, 3.36, 3.85, Z0 - 0.07, 'liso', WOOD);
    caja(a + 0.54, b - 0.54, 3.3, 5.4, Z0 - 0.09, Z0, 'liso', WOOD);
  }
  // long balcony
  const bz = 2.55;
  caja(3.55, 10.55, 3.14, 3.3, bz, Z0, 'liso', W2);
  baranda('frente', 3.55, 10.55, 3.3, bz + 0.04, {alto: 0.95, color: 0x1c1c1c, cada: 0.14});
  baranda('izq', bz + 0.04, Z0, 3.3, 3.59, {alto: 0.95, color: 0x1c1c1c, cada: 0.14});
  baranda('der', bz + 0.04, Z0, 3.3, 10.51, {alto: 0.95, color: 0x1c1c1c, cada: 0.14});
  for (let i = 0; i < 7; i++) {
    const x = 3.8 + i * 0.95;
    caja(x, x + 0.8, 4.05, 4.22, bz - 0.04, bz + 0.16, 'liso', 0x33291f);
    caja(x + 0.02, x + 0.78, 4.22, 4.4, bz - 0.08, bz + 0.2, 'liso', GREEN);
    caja(x + 0.2, x + 0.55, 4.4, 4.52, bz - 0.03, bz + 0.14, 'liso', 0x5b7a3a);
  }
  // ground floor: wide timber glazing behind the terrace
  ventana('frente', 4.0, 6.7, 0.3, 2.5, Z0, {vidrio: GL, marco: WOOD, grosor: 0.1, nx: 4, ny: 3});
  ventana('frente', 7.7, 10.4, 0.3, 2.5, Z0, {vidrio: GL, marco: WOOD, grosor: 0.1, nx: 4, ny: 3});
  postigo('frente', 6.72, 7.17, 0.3, 2.5, Z0, WOOD, WOOD2);
  postigo('frente', 7.23, 7.68, 0.3, 2.5, Z0, WOOD, WOOD2);

  // ---------- TERRACE CANOPIES ----------
  const arco = t => 2.6 + 0.4 * Math.sin(Math.PI * (0.08 + 0.8 * t));
  const NS = 7;
  const words = ['PAIN   CROQUE MONSIEUR   FINANCIER   MACARON', 'BAGUETTE   ECLAIR   CROISSANT   MADELEINE'];
  const pergolaIzq = (z0, z1, k) => {
    const xa = 0.3, xb = X0;
    caja(xa, xb, 0, 0.12, z0, z1, 'concreto', 0x8d8880);
    for (let i = 0; i < NS; i++) {
      const t0 = i / NS, t1 = (i + 1) / NS;
      const a = xa + (xb - xa) * t0, b = xa + (xb - xa) * t1;
      cuad([a, arco(t0), z0], [a, arco(t0), z1], [b, arco(t1), z1], [b, arco(t1), z0], 'metal', DARK);
      for (const z of [z0, z1]) {
        cuad([a, arco(t0) - 0.12, z], [b, arco(t1) - 0.12, z], [b, arco(t1) + 0.02, z], [a, arco(t0) + 0.02, z], 'metal', STEEL);
      }
    }
    caja(xa, xa + 0.1, 2.5, arco(0) + 0.02, z0, z1, 'metal', STEEL);
    const n = 3;
    for (let i = 0; i <= n; i++) {
      const z = z0 + 0.06 + (z1 - z0 - 0.12) * i / n;
      caja(xa, xa + 0.11, 0, 2.6, z - 0.055, z + 0.055, 'metal', STEEL);
      caja(xa, xb, 2.45, 2.55, z - 0.04, z + 0.04, 'liso', WOOD2);
    }
    baranda('izq', z0, z1, 0.12, xa + 0.05, {alto: 1.1, color: DARK, vidrio: 0x7d8a8c});
    aviso('izq', z0 + 0.1, z1 - 0.1, 1.3, 1.56, xa - 0.01, words[k], {fondo: 0x3a3f40, tinta: 0xf2f2f2});
    caja(xa, xa + 0.06, 1.56, 1.6, z0, z1, 'metal', DARK);
  };
  pergolaIzq(3.7, 9.3, 0);
  pergolaIzq(11.3, 17.1, 1);

  // canopy of the main facade
  {
    const za = 0.3, zb = Z0, xa = 3.3, xb = 11.6;
    caja(xa, xb, 0, 0.12, za, zb, 'concreto', 0x8d8880);
    for (let i = 0; i < NS; i++) {
      const t0 = i / NS, t1 = (i + 1) / NS;
      const a = za + (zb - za) * t0, b = za + (zb - za) * t1;
      cuad([xa, arco(t0), a], [xb, arco(t0), a], [xb, arco(t1), b], [xa, arco(t1), b], 'metal', DARK);
      for (const x of [xa, xb]) {
        cuad([x, arco(t0) - 0.12, a], [x, arco(t1) - 0.12, b], [x, arco(t1) + 0.02, b], [x, arco(t0) + 0.02, a], 'metal', STEEL);
      }
    }
    caja(xa, xb, 2.5, arco(0) + 0.02, za, za + 0.1, 'metal', STEEL);
    for (let i = 0; i <= 4; i++) {
      const x = xa + 0.06 + (xb - xa - 0.12) * i / 4;
      caja(x - 0.055, x + 0.055, 0, 2.6, za, za + 0.11, 'metal', STEEL);
      caja(x - 0.04, x + 0.04, 2.45, 2.55, za, zb, 'liso', WOOD2);
    }
    baranda('frente', xa, xb, 0.12, za + 0.05, {alto: 1.1, color: DARK, vidrio: 0x7d8a8c});
    aviso('frente', xa + 0.1, xb - 0.1, 1.3, 1.56, za - 0.01, 'SOUPE DE CEBOLLA   FINANCIER   MACARON   BAGUETTE   ECLAIR   CROISSANT   MADELEINE', {fondo: 0x3a3f40, tinta: 0xf2f2f2});
    caja(xa, xb, 1.56, 1.6, za, za + 0.06, 'metal', DARK);
  }

  // ---------- RIGHT SIDE OF THE HOUSE ----------
  ventana('der', 4.3, 5.1, 4.1, 5.4, X1, {vidrio: GL, marco: WOOD2, nx: 2});
  ventana('der', 8.0, 9.2, 4.5, 5.5, X1, {vidrio: GL, marco: WOOD2, nx: 2});
  ventana('der', 12.6, 13.8, 4.5, 5.5, X1, {vidrio: GL, marco: WOOD2, nx: 2});

  // ---------- LOW SERVICE WING (right, set back) ----------
  const S0 = 6.25, S1 = 9.6;
  caja(X1, 16.1, 0, 3.0, S0, S1, 'liso', W);
  caja(X1, 16.1, 0, 4.3, S1, Z1, 'liso', W2);
  inclinado(X1, 16.1, 3.0, 5.95, 4.35, S1, 'ladrillo', TILE);
  for (let x = X1 + 0.15; x < 16.0; x += 0.27) {
    inclinado(x - 0.06, x + 0.06, 3.035, 5.95, 4.385, S1, 'liso', TILE2);
  }
  tri([16.1, 4.3, S1], [16.1, 3.0, S0], [16.1, 3.0, S1], 'liso', W);
  caja(X1, 16.1, 2.88, 3.0, 5.95, S0, 'liso', W2);
  postigo('frente', 13.7, 14.2, 0.1, 2.6, S0, 0x72777a, 0x4e5356);
  postigo('frente', 14.24, 14.74, 0.1, 2.6, S0, 0x72777a, 0x4e5356);
  caja(12.15, 13.5, 0, 1.95, S0 - 0.3, S0, 'liso', 0xd8d8d4);
  caja(12.1, 13.55, 1.95, 2.02, S0 - 0.3, S0, 'metal', 0xb5b5b0);
  pano('frente', 12.81, 12.84, 0.1, 1.9, S0 - 0.31, 'liso', 0x8c8c88);
  for (const x of [12.65, 13.05]) pano('frente', x, x + 0.24, 2.2, 2.44, S0 - 0.02, 'liso', 0x222222);
  caja(X1, 16.1, 4.3, 4.42, S1, S1 + 0.15, 'liso', W);
  caja(15.95, 16.1, 4.3, 4.42, S1, Z1, 'liso', W);
  // black water tanks
  for (const [x, z] of [[13.2, 14.6], [14.6, 14.6], [14.6, 16.1]]) {
    caja(x - 0.5, x + 0.5, 4.3, 5.4, z - 0.32, z + 0.32, 'liso', 0x1d1e20);
    caja(x - 0.32, x + 0.32, 4.3, 5.4, z - 0.5, z + 0.5, 'liso', 0x1d1e20);
    caja(x - 0.25, x + 0.25, 5.4, 5.52, z - 0.25, z + 0.25, 'liso', 0x26282a);
  }

  // ---------- "MAGNIFIQUE" ANNEX ----------
  const A = 3.75, AZ = 21.3;
  caja(A, 8.3, 0, 3.85, Z1, AZ, 'liso', W);
  caja(A - 0.08, 8.3, 3.62, 3.72, Z1, AZ + 0.05, 'liso', W2);
  caja(A - 0.12, A + 0.2, 3.85, 3.98, Z1, AZ + 0.05, 'liso', W);
  caja(A, 8.3, 3.85, 3.98, AZ - 0.2, AZ + 0.05, 'liso', W);
  techo(A + 0.2, 8.3, Z1, AZ - 0.2, 3.87, 'concreto', 0x99958d);
  caja(A - 0.07, A, 0, 3.62, 20.95, AZ, 'liso', W);
  aviso('izq', 17.55, 20.6, 2.5, 3.15, A - 0.03, 'MAGNIFIQUE', {fondo: W, tinta: 0x151515});
  // entrance
  ventana('izq', 18.4, 19.9, 0.05, 2.25, A, {vidrio: 0x23282a, marco: WOOD, grosor: 0.12, nx: 2, ny: 3});
  postigo('izq', 17.85, 18.38, 0.7, 2.25, A, WOOD, WOOD2);
  postigo('izq', 19.92, 20.45, 0.7, 2.25, A, WOOD, WOOD2);
  // gooseneck lamps
  for (const z of [18.3, 19.9]) {
    caja(A - 0.45, A, 3.42, 3.46, z - 0.02, z + 0.02, 'metal', 0x151515);
    caja(A - 0.47, A - 0.43, 3.3, 3.46, z - 0.02, z + 0.02, 'metal', 0x151515);
    caja(A - 0.58, A - 0.32, 3.2, 3.31, z - 0.13, z + 0.13, 'metal', 0x151515);
  }
  // parking signs on the side wall
  aviso('fondo', 4.2, 5.7, 2.75, 3.45, AZ + 0.03, 'PARQUEADERO PUBLICO', {fondo: 0xe0a12b, tinta: 0x1a1a1a});
  aviso('fondo', 4.3, 5.0, 1.5, 2.6, AZ + 0.03, 'TARIFAS', {fondo: 0x25508c, tinta: 0xffffff});

  // ---------- REAR TWO-STOREY VOLUME ----------
  const B0 = 8.3, B1 = 16.1, BZ = 21.4, bm = 12.1, be = 5.25, br = 6.15;
  caja(B0, B1, 0, be, Z1, BZ, 'liso', W);
  cuad([7.8, be, Z1], [7.8, be, BZ + 0.15], [bm, br, BZ + 0.15], [bm, br, Z1], 'ladrillo', TILE);
  cuad([B1, be, Z1], [B1, be, BZ + 0.15], [bm, br, BZ + 0.15], [bm, br, Z1], 'ladrillo', TILE);
  for (let z = Z1 + 0.15; z < BZ + 0.1; z += 0.27) {
    for (const e of [7.8, B1]) {
      cuad([e, be + up, z - 0.06], [e, be + up, z + 0.06], [bm, br + up, z + 0.06], [bm, br + up, z - 0.06], 'liso', TILE2);
    }
  }
  tri([bm, br, BZ], [B0, be, BZ], [B1, be, BZ], 'liso', W);
  tri([bm, br, Z1 + 0.02], [B0, be, Z1 + 0.02], [B1, be, Z1 + 0.02], 'liso', W);
  caja(7.8, B0, be - 0.12, be, Z1, BZ + 0.15, 'liso', 0x4a3a30);
  ventana('izq', 17.9, 21.1, 4.05, 5.05, B0, {vidrio: GL, marco: DARK, nx: 4});
  rejilla(8.9, 15.7, 3.6, 4.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BZ, {vidrio: GL, marco: DARK, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  rejilla(8.9, 15.7, 0.9, 2.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, BZ, {vidrio: GL, marco: DARK, nx: 2});
  }, {margenX: 0.3, margenY: 0.05});
  // upper back window of the main house, over the annex roof
  ventana('fondo', 6.6, 7.6, 4.3, 5.4, Z1, {vidrio: GL, marco: WOOD2, nx: 2});
}
