export const medidas = { ancho: 34.2, fondo: 16.0, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb0765a, YEL = 0xd9a93a, BLUE = 0x7487a3, ORG = 0xc2563a;
  const SLAB = 0xc9c8c4, GLASS = 0x55636b, ROOF = 0xb4babd, WHITE = 0xd8d4c4;

  // Oblique wall helper: point at u metres along the wall, height y, d metres outwards
  function muro(a, b, c) {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    let nx = uz, nz = -ux;
    if ((a[0] - c[0]) * nx + (a[1] - c[1]) * nz < 0) { nx = -nx; nz = -nz; }
    return { L: L, P: (u, y, d) => [a[0] + ux * u + nx * d, y, a[1] + uz * u + nz * d] };
  }
  function barra(w, u0, u1, y0, y1, d, mat, col) {
    const P = w.P;
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), mat, col);
    cuad(P(u0, y0, 0), P(u0, y0, d), P(u0, y1, d), P(u0, y1, 0), mat, col);
    cuad(P(u1, y0, 0), P(u1, y0, d), P(u1, y1, d), P(u1, y1, 0), mat, col);
    cuad(P(u0, y1, 0), P(u1, y1, 0), P(u1, y1, d), P(u0, y1, d), mat, col);
    cuad(P(u0, y0, 0), P(u1, y0, 0), P(u1, y0, d), P(u0, y0, d), mat, col);
  }
  function vent(w, u0, u1, y0, y1, nx, ny, col) {
    const g = 0.08, P = w.P;
    cuad(P(u0, y0, 0.025), P(u1, y0, 0.025), P(u1, y1, 0.025), P(u0, y1, 0.025), 'vidrio', GLASS);
    for (let i = 0; i <= nx; i++) {
      const u = u0 + (u1 - u0 - g) * i / nx;
      barra(w, u, u + g, y0, y1, 0.08, 'metal', col);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - g) * j / ny;
      barra(w, u0, u1, y, y + g, 0.075, 'metal', col);
    }
  }

  // Brick classroom wing with a single-pitch roof: A = street corner, B = right, C = back, D = left
  function ala(A, B, C, D) {
    const q = (s, t) => [0, 1].map(k =>
      A[k] * (1 - s) * (1 - t) + B[k] * s * (1 - t) + C[k] * s * t + D[k] * (1 - s) * t);
    const h = (s, t) => 8.6 - 3.6 * s - 0.6 * t;
    const R = (s, t, e) => { const p = q(s, t); return [p[0], h(s, t) + e, p[1]]; };
    const i = 0.026, j = 1 - i, cen = q(0.5, 0.5);
    const lado = (s0, t0, s1, t1) => {
      const a = q(s0, t0), b = q(s1, t1);
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h(s1, t1) + 0.02, b[1]], [a[0], h(s0, t0) + 0.02, a[1]], 'ladrillo', BRICK);
      return muro(a, b, cen);
    };
    const w = {
      der: lado(i, i, j, i),
      izq: lado(i, i, i, j),
      baja: lado(j, i, j, j),
      fondo: lado(i, j, j, j)
    };
    // roof slab, yellow fascia and soffit
    const e = 0.003, f = 1 - e;
    cuad(R(e, e, 0.3), R(f, e, 0.3), R(f, f, 0.3), R(e, f, 0.3), 'metal', ROOF);
    cuad(R(e, e, 0), R(f, e, 0), R(f, f, 0), R(e, f, 0), 'liso', YEL);
    [[e, e, f, e], [f, e, f, f], [f, f, e, f], [e, f, e, e]].forEach(v => {
      cuad(R(v[0], v[1], 0), R(v[2], v[3], 0), R(v[2], v[3], 0.3), R(v[0], v[1], 0.3), 'liso', YEL);
    });
    for (let k = 1; k < 16; k++) {
      const t = k / 16;
      cuad(R(0.02, t, 0.29), R(f, t, 0.29), R(f, t, 0.35), R(0.02, t, 0.35), 'metal', 0x9da4a8);
    }
    return w;
  }

  const izq = ala([6.8, 1.3], [14.6, 8.0], [7.9, 16.0], [0.0, 9.1]);
  const der = ala([26.2, 0.9], [34.2, 7.9], [27.2, 15.8], [19.3, 8.9]);

  [izq, der].forEach((w, n) => {
    // upper floor of the high side: solid brick, tall window, short window, ribbon
    const a = w.izq, L = a.L;
    vent(a, L * 0.41, L * 0.51, 4.1, 6.7, 1, 2, WHITE);
    vent(a, L * 0.56, L * 0.66, 4.1, 6.0, 1, 2, WHITE);
    vent(a, L * 0.70, L * 0.97, 4.1, 5.6, 4, 1, YEL);
    if (n === 0) {
      for (let k = 0; k < 4; k++) vent(a, 1.0 + k * 2.25, 2.6 + k * 2.25, 1.0, 2.7, 2, 2, YEL);
    }
    // sloping side facing the street
    const b = w.der;
    vent(b, 0.5, 1.15, 0.15, 1.5, 1, 1, YEL);
    if (n === 0) {
      vent(b, 1.8, 2.7, 0.9, 2.7, 1, 2, YEL);
    } else {
      vent(b, 2.6, 3.6, 0.9, 2.7, 1, 2, YEL);
      vent(b, 4.0, 5.2, 0.9, 2.7, 2, 2, YEL);
      vent(b, 5.9, 7.0, 0.05, 2.5, 2, 1, YEL);
      vent(b, 7.7, 9.3, 0.9, 2.7, 2, 2, YEL);
    }
    // rear sides
    for (let k = 0; k < 4; k++) {
      vent(w.baja, 0.9 + k * 2.3, 2.5 + k * 2.3, 1.0, 2.7, 2, 2, YEL);
      vent(w.fondo, 0.9 + k * 2.3, 2.5 + k * 2.3, 1.0, 2.7, 2, 2, YEL);
    }
    vent(w.fondo, 0.9, 2.5, 4.1, 5.6, 2, 1, YEL);
    vent(w.fondo, 3.2, 4.8, 4.1, 5.6, 2, 1, YEL);
  });

  // ---- Low central block with flat slab ----
  const T = 3.5, S = 3.2;
  const quads = [
    [[14.4, 0.02], [12.3, 0.72], [9.2, 4.2], [14.1, 8.0]],
    [[14.4, 0.02], [14.1, 8.0], [18.7, 7.5], [22.1, 0.02]],
    [[22.1, 0.02], [18.7, 7.5], [19.9, 8.9], [25.4, 2.7]]
  ];
  quads.forEach(c => {
    [T, S].forEach(y => {
      cuad([c[0][0], y, c[0][1]], [c[1][0], y, c[1][1]], [c[2][0], y, c[2][1]], [c[3][0], y, c[3][1]], 'concreto', y === T ? 0xa9a8a3 : SLAB);
    });
  });
  const tira = (pts, y0, y1, mat, col) => {
    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k], b = pts[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  tira([[9.2, 4.2], [12.3, 0.72], [14.4, 0.02], [22.1, 0.02], [25.4, 2.7]], S, T, 'concreto', SLAB);
  tira([[14.1, 8.0], [18.7, 7.5], [19.9, 8.9]], S, T, 'concreto', SLAB);
  // mural wall
  tira([[9.4, 4.4], [12.45, 0.98], [14.5, 0.3], [20.2, 0.3], [20.2, 1.6]], 0, S, 'liso', BLUE);
  // recessed entrance
  tira([[20.2, 1.6], [23.9, 1.6], [25.3, 2.8]], 0, S, 'ladrillo', BRICK);
  ventana('frente', 20.45, 21.95, 0.05, 2.7, 1.6, { vidrio: GLASS, marco: YEL, nx: 2, ny: 2 });
  ventana('frente', 22.2, 23.7, 0.05, 2.7, 1.6, { vidrio: GLASS, marco: YEL, nx: 2, ny: 2 });
  caja(21.85, 22.0, 0, S, 0.15, 0.3, 'metal', YEL);
  // back wall
  tira([[14.1, 7.95], [18.65, 7.45], [19.9, 8.85]], 0, S, 'ladrillo', BRICK);
  const atras = muro([14.7, 7.884], [18.65, 7.45], [16, 3]);
  vent(atras, 0.4, 1.8, 1.0, 2.6, 2, 2, YEL);
  vent(atras, 2.1, 3.5, 1.0, 2.6, 2, 2, YEL);

  // ---- Orange mural figures ----
  const z = 0.27;
  const fig = (x0, x1, y0, y1) => pano('frente', x0, x1, y0, y1, z, 'liso', ORG);
  // sun
  const sx = 17.0, sy = 2.35;
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
    cuad([sx, sy, z], [sx + 0.3 * c - 0.16 * s, sy + 0.3 * s + 0.16 * c, z],
      [sx + 0.65 * c, sy + 0.65 * s, z], [sx + 0.3 * c + 0.16 * s, sy + 0.3 * s - 0.16 * c, z], 'liso', ORG);
  }
  // small flower
  fig(15.32, 15.4, 0.3, 1.2);
  cuad([15.36, 0.95, z], [15.7, 1.3, z], [15.36, 1.65, z], [15.02, 1.3, z], 'liso', ORG);
  // seated animal
  cuad([18.3, 0.3, z], [19.3, 0.3, z], [19.05, 1.3, z], [18.55, 1.35, z], 'liso', ORG);
  cuad([18.35, 1.25, z], [18.95, 1.25, z], [18.9, 1.85, z], [18.4, 1.85, z], 'liso', ORG);
  fig(19.2, 19.5, 0.35, 0.5);
  // figures on the oblique wall sections
  const m1 = muro([12.45, 0.98], [14.5, 0.3], [16, 5]);
  const m2 = muro([9.4, 4.4], [12.45, 0.98], [16, 5]);
  const forma = (w, p) => cuad(w.P(p[0], p[1], 0.03), w.P(p[2], p[3], 0.03), w.P(p[4], p[5], 0.03), w.P(p[6], p[7], 0.03), 'liso', ORG);
  forma(m1, [0.35, 0.3, 1.6, 0.3, 1.35, 1.5, 0.6, 1.5]);
  forma(m1, [0.6, 1.45, 1.4, 1.45, 1.5, 2.3, 0.75, 2.4]);
  forma(m1, [1.4, 0.7, 1.85, 1.1, 1.8, 1.25, 1.35, 0.95]);
  // tree
  forma(m2, [2.2, 0.2, 2.5, 0.2, 2.42, 1.5, 2.28, 1.5]);
  forma(m2, [2.28, 1.2, 2.4, 1.35, 1.65, 2.3, 1.55, 2.2]);
  forma(m2, [2.3, 1.35, 2.42, 1.2, 3.15, 2.2, 3.05, 2.3]);
  forma(m2, [2.29, 1.4, 2.41, 1.4, 2.45, 2.6, 2.35, 2.6]);
  forma(m2, [1.9, 1.85, 1.98, 1.95, 1.95, 2.55, 1.85, 2.55]);
  forma(m2, [2.75, 1.9, 2.85, 1.8, 2.92, 2.55, 2.82, 2.55]);
}
