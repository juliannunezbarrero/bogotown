export const medidas = { ancho: 33.5, fondo: 18.8, alto: 35.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5694d, BR2 = 0xb06c4a, GR = 0x5f635a, AL = 0xd3d7d5, VD = 0x71828c, VO = 0x46535a, RF = 0x8b8780;
  const N = 12, H = 2.65, B = 1.1, TOP = 33.6, ROOF = 33.0;
  const F = i => B + i * H;

  // vertical prism with a four-sided plan
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    for (const y of [y0, y1]) {
      cuad([p[0][0], y, p[0][1]], [p[1][0], y, p[1][1]], [p[2][0], y, p[2][1]], [p[3][0], y, p[3][1]], mat, col);
    }
  };

  // window on an oblique wall P-Q; s = side of the outward normal
  const oblicua = (P, Q, s, t0, t1, y0, y1, n) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * s, nz = -ux * s;
    const q = (a, b, c, d, o, mat, col) => {
      const A = [P[0] + ux * a + nx * o, P[1] + uz * a + nz * o];
      const C = [P[0] + ux * b + nx * o, P[1] + uz * b + nz * o];
      cuad([A[0], c, A[1]], [C[0], c, C[1]], [C[0], d, C[1]], [A[0], d, A[1]], mat, col);
    };
    q(t0, t1, y0, y1, 0.02, 'metal', AL);
    const w = (t1 - t0 - 0.06) / n;
    for (let i = 0; i < n; i++) {
      q(t0 + 0.06 + i * w, t0 + (i + 1) * w, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', VD);
    }
  };

  const torre = (T) => {
    const X = u => T.x0 + T.s * u;
    const bx = (u0, u1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, z0, z1, m, c);
    const vt = (u0, u1, y0, y1, p, o) =>
      ventana('frente', Math.min(X(u0), X(u1)), Math.max(X(u0), X(u1)), y0, y1, p, o);
    const W = 12.0 + T.extra;

    // main body
    const c = T.core;
    for (let i = 0; i < 6; i++) {
      const a = c[i], b = c[(i + 1) % 6], h = i === 5 ? ROOF : TOP;
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], 'ladrillo', BR);
    }
    const R = (a, b, d, e) => cuad([a[0], ROOF, a[1]], [b[0], ROOF, b[1]], [d[0], ROOF, d[1]], [e[0], ROOF, e[1]], 'concreto', RF);
    R(c[0], c[1], c[2], c[3]);
    R(c[0], c[3], c[4], c[5]);

    // front piers, floors 1 to 11
    const yT = F(11) - 0.15;
    bx(0, T.l0, 0, yT, 0, 0.7, 'ladrillo', BR);
    bx(T.l1, W, 0, yT, 0, 0.7, 'ladrillo', BR);

    for (let i = 0; i < N - 1; i++) {
      const f = F(i), m = (T.l0 + T.l1) / 2;
      const y0 = f + 0.75, y1 = f + 2.25;
      bx(T.l0, T.l1, i === 0 ? 0 : f - 0.15, y0, 0, 0.7, 'ladrillo', BR2);
      bx(T.l0, T.l1, y1, f + 2.5, 0.03, 0.7, 'liso', GR);
      if (T.cerrado === i) {
        bx(T.l0, T.l1, y0, y1, 0.12, 0.7, 'liso', GR);
        vt(T.l0 + 0.03, m - 0.06, y0 + 0.03, y1 - 0.03, 0.12, { vidrio: VD, marco: AL, nx: 2 });
        vt(m + 0.06, T.l1 - 0.03, y0 + 0.03, y1 - 0.03, 0.12, { vidrio: VD, marco: AL, nx: 2 });
      } else {
        vt(T.l0 + 0.03, m - 0.15, y0, y1, 0.7, { vidrio: VD, marco: AL, nx: 2 });
        vt(m + 0.15, T.l1 - 0.03, y0, y1, 0.7, { vidrio: VD, marco: AL, nx: 2 });
        bx(m - 0.15, m + 0.15, y0, y1, 0.2, 0.7, 'liso', GR);
        bx(T.l0, T.l1, y0 + 0.12, y0 + 0.17, 0.05, 0.1, 'metal', 0xa7adab);
      }
      // paired flush windows
      const wm = (T.w0 + T.w1) / 2;
      vt(T.w0, wm - 0.1, y0, y1, 0, { vidrio: VD, marco: AL, nx: 2 });
      vt(wm + 0.1, T.w1, y0, y1, 0, { vidrio: VD, marco: AL, nx: 2 });
      bx(wm - 0.1, wm + 0.1, y0, y1, -0.03, 0.05, 'liso', GR);
    }

    // top floor: glazed recess, chimney, open terrace, small window
    const f = F(11), s = f + 0.75, h = f + 2.25;
    bx(0, 0.5, yT, TOP, 0, 0.7, 'ladrillo', BR);
    bx(0.5, 3.9, yT, s, 0, 0.7, 'ladrillo', BR2);
    bx(0.5, 3.9, h, h + 0.2, 0.03, 0.7, 'liso', GR);
    bx(0.5, 3.9, h + 0.2, TOP, 0, 0.7, 'ladrillo', BR);
    vt(0.55, 3.85, s, h, 0.7, { vidrio: VD, marco: AL, nx: 4 });
    bx(3.9, 4.4, yT, 34.0, 0, 1.3, 'ladrillo', BR);
    bx(4.4, 7.4, yT, s, 0, 0.7, 'ladrillo', BR2);
    bx(4.4, 7.4, h, ROOF, 0, 0.7, 'liso', GR);
    vt(4.5, 7.3, s, h, 0.7, { vidrio: VO, marco: GR, nx: 3 });
    baranda('frente', Math.min(X(4.4), X(7.4)), Math.max(X(4.4), X(7.4)), ROOF, 0.12, { alto: 0.7, color: 0xb9bebc, cada: 0.6 });
    bx(7.4, W, yT, TOP, 0, 0.7, 'ladrillo', BR);
    vt(9.6, 11.3, s, h - 0.1, 0, { vidrio: VD, marco: AL, nx: 2 });

    // outer side facade: piers and two columns of recessed balconies
    const Q = (z0, z1, y0, y1, fn, mat, col) => prisma([
      [fn(z0), z0], [fn(z1), z1], [T.inn(z1) - T.s * 0.1, z1], [T.inn(z0) - T.s * 0.1, z0]
    ], y0, y1, mat, col);
    Q(0.7, 1.2, 0, TOP, T.outA, 'ladrillo', BR);
    Q(5.0, 5.6, 0, TOP, T.outA, 'ladrillo', BR);
    Q(5.6, 6.3, 0, TOP, T.outB, 'ladrillo', BR);
    Q(10.7, T.zb, 0, TOP, T.outB, 'ladrillo', BR);
    const cols = [[1.2, 5.0, T.outA], [6.3, 10.7, T.outB]];
    for (const [z0, z1, fn] of cols) {
      Q(z0, z1, F(11) + 2.3, TOP, fn, 'ladrillo', BR);
      for (let i = 0; i < N; i++) {
        const g = F(i);
        Q(z0, z1, i === 0 ? 0 : g - 0.35, g + 0.3, fn, 'ladrillo', BR2);
        oblicua([T.inn(z0), z0], [T.inn(z1), z1], T.s, 0.3, z1 - z0 - 0.3, g + 0.3, g + 2.15, 3);
        for (let k = 0; k < 4; k++) {
          const y = g + 0.42 + k * 0.17, d = T.s * 0.1;
          cuad([fn(z0) - d, y, z0], [fn(z1) - d, y, z1], [fn(z1) - d, y + 0.045, z1], [fn(z0) - d, y + 0.045, z0], 'metal', 0x90979a);
        }
      }
    }

    // side windows toward the back, and rear facade
    const P = [T.outB(10.7), 10.7], E = [T.outB(T.zb), T.zb];
    for (let i = 0; i < N; i++) {
      const g = F(i);
      oblicua(P, E, T.s, 1.3, 2.8, g + 0.75, g + 2.25, 2);
      oblicua(P, E, T.s, 4.5, 5.9, g + 0.75, g + 2.25, 2);
      oblicua(T.b0, T.b1, -1, 1.3, 4.7, g + 0.75, g + 2.25, 4);
      oblicua(T.b0, T.b1, -1, 6.8, 10.3, g + 0.75, g + 2.25, 4);
    }
  };

  // left tower
  torre({
    x0: 12.0, s: -1, extra: 0, l0: 2.45, l1: 6.55, w0: 8.0, w1: 11.5, cerrado: -1, zb: 17.5,
    core: [[12.15, 0.7], [13.1, 4.5], [13.9, 13.9], [13.3, 18.1], [2.7, 17.574], [1.6, 0.7]],
    outA: z => z * 1.0 / 5.6,
    outB: z => 0.2 + (z - 5.8) * 1.0 / 11.7,
    inn: z => 1.6 + (z - 0.7) * 1.1 / 16.874,
    b0: [1.2, 17.5], b1: [13.3, 18.1]
  });
  // right tower
  const der = z => 32.3 + 1.2 * z / 18.8;
  torre({
    x0: 20.1, s: 1, extra: 0.2, l0: 1.75, l1: 6.15, w0: 7.7, w1: 11.3, cerrado: 2, zb: 18.8,
    core: [[20.055, 0.7], [19.8, 4.6], [20.5, 14.3], [21.7, 18.3], [32.4, 18.753], [31.245, 0.7]],
    outA: der, outB: der,
    inn: z => 31.245 + (z - 0.7) * 1.155 / 18.053,
    b0: [21.7, 18.3], b1: [33.5, 18.8]
  });

  // recessed central body
  caja(13.12, 20.4, 0, ROOF, 5.1, 13.9, 'ladrillo', BR);
  techo(13.9, 19.8, 5.4, 13.8, ROOF + 0.02, 'concreto', RF);
  caja(14.8, 18.6, ROOF - 0.1, 35.6, 7.5, 12, 'ladrillo', BR);
  techo(14.9, 18.5, 7.6, 11.9, 35.6, 'concreto', RF);

  for (let i = 0; i < N; i++) {
    const f = F(i), y0 = f + 0.8, y1 = f + 2.05;
    // long louvred windows between brick bands
    ventana('frente', 14.05, 18.85, y0, y1, 5.1, { vidrio: VO, marco: GR, nx: 3 });
    for (let k = 0; k < 6; k++) {
      const y = y0 + 0.14 + k * 0.18;
      caja(14.1, 18.8, y, y + 0.05, 5.0, 5.12, 'metal', 0xb4bbbd);
    }
    ventana('fondo', 14.7, 19.7, y0, y1 + 0.2, 13.9, { vidrio: VD, marco: AL, nx: 4 });

    // glazed corner bays with grey slabs
    for (const [a, b] of [[13.08, 14.0], [18.9, 19.84]]) {
      caja(a, b, i === 0 ? 0 : f - 0.4, f + 0.45, 4.35, 5.15, 'liso', GR);
      caja(a, b, f + 0.45, f + 2.25, 4.42, 5.15, 'vidrio', VD);
      ventana('frente', a + 0.03, b - 0.03, f + 0.47, f + 2.23, 4.42, { vidrio: VD, marco: 0x858b87 });
    }
  }
  for (const [a, b] of [[13.08, 14.0], [18.9, 19.84]]) {
    caja(a, b, F(11) + 2.25, 33.35, 4.35, 5.15, 'ladrillo', BR);
  }

  // ground-level terrace with glass balustrade
  caja(14.0, 18.9, 0, 1.5, 4.4, 5.12, 'ladrillo', BR);
  baranda('frente', 14.0, 18.9, 1.5, 4.46, { alto: 0.95, color: AL, vidrio: 0x9fb0ae });

  // for-sale sign in the right ground-floor window
  aviso('frente', 28.3, 29.4, 2.35, 3.2, -0.07, 'VENDO', { fondo: 0xf1efe8, tinta: 0xd9622b });
}
