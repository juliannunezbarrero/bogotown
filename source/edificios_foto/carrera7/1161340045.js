export const medidas = { ancho: 23.3, fondo: 30.9, alto: 34.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', B = 0xa8623f, BD = 0x8a4c32, M = 0x2b2623, G = 0x77716a;
  const b = 1.3, h = 2.9, S = 0.55, T = 2.25;
  const vid = [0x9db1bd, 0x7f95a4, 0x5f7382, 0xa9b7be, 0x465560, 0x8aa0ae, 0x38434b];
  const vc = (i, j) => vid[(i * 3 + j * 5) % vid.length];
  const Y = i => b + h * i;

  // vertical prism over a convex quadrilateral [[x,z] x4]
  function prisma(q, y0, y1, mat, col, bottom) {
    for (let k = 0; k < 4; k++) {
      const p = q[k], r = q[(k + 1) % 4];
      cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, col);
    if (bottom) cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  }

  // front brick skin with one recessed window per floor
  function muro(xa, xb, z, w0, w1, n, top, narrow, nx, seed) {
    const d = 0.3;
    caja(xa, w0, 0, top, z, z + d, L, B);
    caja(w1, xb, 0, top, z, z + d, L, B);
    for (let i = 0; i <= n; i++) {
      const y0 = i === 0 ? 0 : Y(i - 1) + T;
      const y1 = i === n ? top : Y(i) + S;
      caja(w0, w1, y0, y1, z, z + d, L, B);
      if (i < n) {
        const c = vc(i, seed);
        ventana('frente', w0, w0 + narrow, Y(i) + S, Y(i) + T, z + d, {vidrio: c, marco: M});
        ventana('frente', w0 + narrow, w1, Y(i) + S, Y(i) + T, z + d, {vidrio: c, marco: M, nx: nx, ny: 1});
      }
    }
  }

  // ---------- RIGHT WING ----------
  caja(12.5, 16.65, 0, 27.4, 0.3, 20, L, B);
  caja(16.65, 20.4, 0, 27.4, -0.05, 20, L, B);
  caja(20.4, 23.2, 0, 30.4, 0.7, 20, L, B);
  muro(12.5, 15.6, 0, 13.0, 15.3, 9, 27.9, 0.45, 1, 0);
  muro(16.7, 20.4, -0.35, 16.95, 20.15, 9, 27.8, 0.55, 2, 1);
  muro(20.4, 23.2, 0.4, 20.65, 22.6, 10, 30.9, 0.4, 1, 2);

  // blank oblique wall on the left of the right wing
  prisma([[12.3, 0], [12.5, 0], [12.5, 7], [10.2, 7]], 0, 27.9, L, B);

  // corbelled brick course under the terrace
  caja(12.4, 15.6, 27.25, 27.4, -0.1, 0, L, BD);
  for (let k = 0; k < 11; k++) caja(12.5 + k * 0.28, 12.64 + k * 0.28, 27.05, 27.25, -0.08, 0, L, BD);
  caja(12.4, 15.6, 27.9, 28.0, -0.06, 0.34, L, BD);
  caja(16.7, 20.4, 27.8, 27.9, -0.41, 0, L, BD);

  // set-back penthouse, left of the fin
  caja(12.2, 15.65, 27.4, 31.4, 1.6, 18, L, B);
  caja(12.1, 15.65, 31.4, 31.55, 1.5, 18, L, BD);
  techo(12.4, 15.5, 1.9, 17.8, 31.57, 'concreto', G);
  ventana('frente', 13.1, 15.0, 28.5, 30.3, 1.6, {vidrio: 0x9db1bd, marco: M, nx: 2, ny: 1});
  ventana('izq', 2.0, 3.8, 28.5, 30.5, 12.2, {vidrio: 0x7f95a4, marco: M, nx: 2, ny: 1});

  // set-back tenth floor over the wide bay
  caja(16.65, 20.4, 27.4, 30.9, 1.2, 20, L, B);
  ventana('frente', 16.95, 20.2, 28.0, 29.7, 1.2, {vidrio: 0x5f7382, marco: M, nx: 4, ny: 1});

  // right roof
  caja(22.9, 23.2, 30.4, 30.9, 0.7, 20, L, B);
  caja(20.4, 22.9, 30.4, 30.9, 19.7, 20, L, B);
  techo(20.4, 22.9, 0.7, 19.7, 30.43, 'concreto', G);
  techo(16.7, 20.3, 1.5, 19.7, 30.93, 'concreto', G);
  baranda('frente', 20.45, 23.1, 30.9, 0.55, {alto: 0.8, color: 0x55514d, cada: 0.25});
  baranda('frente', 17.0, 20.4, 30.9, 1.35, {alto: 0.8, color: 0x55514d, cada: 0.25});
  baranda('der', 0.6, 19.8, 30.9, 23.05, {alto: 0.8, color: 0x55514d, cada: 0.5});

  // tall brick fin
  caja(15.6, 16.7, 0, 34.65, -0.7, 3.6, L, B);
  caja(15.54, 16.76, 34.65, 34.8, -0.76, 3.66, L, BD);
  pano('izq', 0.2, 1.1, 33.7, 34.1, 15.58, 'liso', 0x2a201c);
  pano('izq', 1.7, 2.6, 33.7, 34.1, 15.58, 'liso', 0x2a201c);

  // basement openings
  ventana('frente', 17.1, 20.0, 0.15, 1.15, -0.35, {vidrio: 0x20262a, marco: M, nx: 4, ny: 1});
  ventana('frente', 20.8, 22.5, 0.15, 1.15, 0.4, {vidrio: 0x20262a, marco: M, nx: 2, ny: 1});

  // ---------- FACETED BAYS IN THE INNER CORNER ----------
  caja(10.2, 12.5, 0, 30.5, 7, 20, L, B);
  const bay = [[10.2, 7.0], [8.7, 8.6], [8.7, 10.3], [10.2, 10.3]];
  const bayG = [[10.2, 7.22], [8.86, 8.66], [8.86, 10.3], [10.2, 10.3]];
  for (let i = 0; i <= 10; i++) {
    const y0 = i === 0 ? 0 : Y(i - 1) + T;
    const y1 = i === 10 ? 30.7 : Y(i) + S;
    prisma(bay, y0, y1, L, B, true);
    if (i < 10) {
      const a = Y(i) + S, c = Y(i) + T;
      prisma(bayG, a, c, 'vidrio', vc(i, 3));
      caja(8.8, 8.9, a, c, 8.6, 8.7, 'metal', M);
      caja(9.24, 9.32, a, c, 8.1, 8.2, 'metal', M);
      caja(10.08, 10.2, a, c, 7.18, 7.32, 'metal', M);
      caja(8.8, 8.88, a, c, 9.88, 10.0, 'metal', M);
      cuad([10.2, a, 7.19], [8.84, a, 8.65], [8.84, a + 0.08, 8.65], [10.2, a + 0.08, 7.19], 'metal', M);
      cuad([10.2, c - 0.08, 7.19], [8.84, c - 0.08, 8.65], [8.84, c, 8.65], [10.2, c, 7.19], 'metal', M);
    }
  }

  // ---------- MIDDLE WING ----------
  caja(4, 12.5, 0, 30.5, 10.3, 30.8, L, B);
  muro(3.8, 6.25, 10, 4.2, 6.0, 9, 27.6, 0.4, 1, 4);
  muro(6.25, 8.75, 10, 6.5, 8.3, 9, 27.6, 0.4, 1, 6);
  // tenth floor: one long strip window
  caja(3.8, 4.4, 27.6, 31, 10, 10.3, L, B);
  caja(8.2, 8.75, 27.6, 31, 10, 10.3, L, B);
  caja(4.4, 8.2, 27.6, 27.95, 10, 10.3, L, B);
  caja(4.4, 8.2, 29.5, 31, 10, 10.3, L, B);
  ventana('frente', 4.4, 8.2, 27.95, 29.5, 10.3, {vidrio: 0x5f7382, marco: M, nx: 5, ny: 1});
  caja(3.8, 8.75, 30.45, 30.6, 9.92, 10, L, BD);
  caja(3.8, 8.75, 31, 31.1, 9.94, 10.34, L, BD);
  baranda('frente', 3.9, 8.7, 31.1, 10.15, {alto: 0.8, color: 0x3d5145, cada: 0.2});
  techo(4.1, 10, 10.4, 30.6, 30.53, 'concreto', G);
  ventana('frente', 4.4, 8.2, 0.2, 1.05, 10, {vidrio: 0x20262a, marco: M, nx: 5, ny: 1});

  // stepped rooftop volumes
  caja(6, 10, 30.5, 32.6, 14, 25, L, B);
  caja(5.92, 10, 32.6, 32.75, 13.92, 25.08, L, BD);
  caja(9.6, 12.4, 30.5, 33.3, 10.8, 21, L, B);
  caja(9.52, 12.45, 33.3, 33.45, 10.72, 21.08, L, BD);
  techo(6.2, 9.5, 14.2, 24.8, 32.78, 'concreto', G);
  techo(9.8, 12.2, 11, 20.8, 33.48, 'concreto', G);
  ventana('frente', 6.6, 9.2, 31.1, 32.2, 14, {vidrio: 0x5f7382, marco: M, nx: 3, ny: 1});

  // ---------- LEFT WING, OBLIQUE FACADE ----------
  const U = t => [3.8 - 3.7 * t, 10 + 6.8 * t];
  const V = t => [U(t)[0] + 0.24, U(t)[1] + 0.13];
  const W = t => [U(t)[0] + 0.19, U(t)[1] + 0.10];
  const pm = U(0.45);
  prisma([U(0), pm, [4, pm[1]], [4, 10]], 0, 31, L, B);
  prisma([V(0.45), V(1), [4, 16.93], [4, pm[1]]], 0, 27.4, L, B);
  caja(0.1, 4, 0, 27.4, 16.8, 24, L, B);
  const losa = (t0, t1, y0, y1) => prisma([U(t0), U(t1), V(t1), V(t0)], y0, y1, L, B, true);
  losa(0.45, 0.51, 0, 27.9);
  losa(0.93, 1, 0, 29.9);
  const franja = (t0, t1, y0, y1, f, mat, col) => {
    const p = f(t0), q = f(t1);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const X = t => [U(t)[0] + 0.15, U(t)[1] + 0.08];
  for (let i = 0; i <= 9; i++) {
    losa(0.51, 0.93, i === 0 ? 0 : Y(i - 1) + T, i === 9 ? 27.9 : Y(i) + S);
    if (i < 9) {
      const a = Y(i) + S, c = Y(i) + T;
      franja(0.51, 0.93, a, c, W, 'vidrio', vc(i, 1));
      franja(0.51, 0.93, a, a + 0.08, X, 'metal', M);
      franja(0.51, 0.93, c - 0.08, c, X, 'metal', M);
      for (const t of [0.51, 0.60, 0.76, 0.918]) franja(t, t + 0.012, a, c, X, 'metal', M);
    }
  }
  // glazed terrace on top of the left wing
  const vt = 0x71858c;
  prisma([W(0.46), W(0.93), [3.9, 16.7], [3.9, pm[1]]], 27.4, 29.7, 'vidrio', vt);
  for (const t of [0.47, 0.62, 0.77, 0.918]) franja(t, t + 0.012, 27.9, 29.75, X, 'metal', M);
  franja(0.46, 0.93, 28.75, 28.83, X, 'metal', M);
  franja(0.46, 0.93, 29.65, 29.75, X, 'metal', M);
  caja(0.1, 0.4, 27.4, 29.9, 16.8, 18.5, L, B);
  caja(0.1, 0.4, 27.4, 27.9, 18.5, 24, L, B);
  caja(0.4, 4, 27.4, 27.9, 23.7, 24, L, B);
  techo(0.4, 4, 16.9, 23.7, 27.43, 'concreto', G);

  // ---------- ENTRANCE PORTICO ----------
  const C = 0xb9b391;
  caja(0.1, 3.0, 2.85, 3.4, 7.2, 12.9, 'concreto', C);
  caja(0.1, 0.5, 0, 2.85, 7.2, 12.9, 'concreto', C);
  caja(2.6, 3.0, 0, 2.85, 7.2, 11.5, 'concreto', C);
  caja(0.5, 2.6, 0, 2.85, 8.0, 12.6, 'liso', 0x3a3835);
  ventana('frente', 0.5, 2.6, 0.05, 2.8, 8.0, {vidrio: 0x2d373c, marco: M, nx: 3, ny: 1});

  // ---------- SIDES AND BACK (inferred, same rhythm) ----------
  const op = (i, j, nx) => ({vidrio: vc(i, j), marco: M, nx: nx, ny: 1});
  for (let i = 0; i < 10; i++) {
    const a = Y(i) + S, c = Y(i) + T;
    ventana('der', 3, 5.2, a, c, 23.2, op(i, 0, 2));
    ventana('der', 8, 10.6, a, c, 23.2, op(i, 2, 2));
    ventana('der', 14, 16.6, a, c, 23.2, op(i, 4, 2));
    ventana('fondo', 13.6, 15.8, a, c, 20, op(i < 9 ? i : 8, 1, 2)) ;
    ventana('fondo', 17.2, 19.8, a, c, 20, op(i, 3, 3));
    ventana('fondo', 20.8, 22.6, a, c, 20, op(i, 5, 2));
    ventana('fondo', 5, 7.2, a, c, 30.8, op(i, 2, 2));
    ventana('fondo', 8.8, 11.4, a, c, 30.8, op(i, 6, 2));
    ventana('der', 22, 24.2, a, c, 12.5, op(i, 1, 2));
    ventana('der', 26.6, 28.8, a, c, 12.5, op(i, 3, 2));
    ventana('izq', 26, 28.4, a, c, 4, op(i, 5, 2));
    if (i < 9) ventana('izq', 19.2, 21.6, a, c, 0.1, op(i, 4, 2));
  }
  // back wall behind the top floor windows of the right wing
  caja(12.5, 16.65, 27.4, 30.9, 17.9, 20, L, B);
  techo(12.6, 16.6, 18.1, 19.9, 30.93, 'concreto', G);
  // back parapets of the middle wing
  caja(4, 12.5, 30.5, 31, 30.5, 30.8, L, B);
  caja(4, 4.3, 30.5, 31, 13.2, 30.5, L, B);
  caja(12.2, 12.5, 30.5, 31, 21.1, 30.5, L, B);
}
