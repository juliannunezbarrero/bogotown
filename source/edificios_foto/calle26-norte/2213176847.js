export const medidas = { ancho: 56.1, fondo: 60.6, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb68c66, BR2 = 0xa67c59, CAP = 0x75583f, SOF = 0x8d877c;
  const GL = 0x46525a, MA = 0x4a4540, MB = 0xc9c8c0, YE = 0xd3a02e, ROOF = 0x857f76;
  const S = 2.5, F0 = 2.7, H = 2.6, TOP = 13.55, YR = 13.1;

  // Wall from A to B; the outside is on the right-hand side of the path
  function muro(A, B) {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [A[0] + ux * s + nx * o, y, A[1] + uz * s + nz * o];
    const q = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
    return { L, P, q };
  }
  function vano(w, s0, s1, y0, y1, marco, n) {
    w.q(s0 - 0.07, s1 + 0.07, y0 - 0.07, y1 + 0.07, 0.04, 'metal', marco);
    w.q(s0, s1, y0, y1, 0.07, 'vidrio', GL);
    for (let k = 1; k < n; k++) {
      const s = s0 + (s1 - s0) * k / n;
      w.q(s - 0.03, s + 0.03, y0, y1, 0.1, 'metal', marco);
    }
    // projecting brick sill
    cuad(w.P(s0 - 0.1, y0 - 0.07, 0), w.P(s1 + 0.1, y0 - 0.07, 0),
         w.P(s1 + 0.1, y0 - 0.12, 0.14), w.P(s0 - 0.1, y0 - 0.12, 0.14), 'ladrillo', BR2);
  }
  // Repeated module: two large windows and one small one
  function serie(L) {
    const n = Math.max(1, Math.round(L / 6.4)), m = L / n, r = [];
    for (let i = 0; i < n; i++) {
      const b = i * m;
      r.push(['W', b + m * 0.09, b + m * 0.37]);
      r.push(['W', b + m * 0.46, b + m * 0.74]);
      r.push(['S', b + m * 0.82, b + m * 0.94]);
    }
    return r;
  }

  // Vertex, open ground floor?, window columns of the edge starting there
  // 'F' = large street-front windows
  const E = [
    [[47.6, 0.5], 0, [['F', 0.25, 2.0], ['F', 2.2, 3.95]]],
    [[51.6, 1.8], 0, [['S', 0.5, 1.3]]],
    [[51.5, 3.6], 0, [['F', 0.35, 2.9]]],
    [[54.6, 4.6], 0, [['S', 0.8, 1.7], ['W', 3.0, 4.9], ['W', 5.7, 7.5], ['S', 8.2, 9.0]]],
    [[54.0, 14], 0, []],
    [[53.0, 14], 0, [['S', 0.5, 1.4], ['Y', 1.8, 3.6], ['W', 4.1, 5.5]]],
    [[52.7, 20], 0, []],
    [[53.6, 20], 1, [['W', 0.7, 2.5], ['W', 3.3, 5.1], ['S', 5.8, 6.7], ['W', 7.5, 9.3]]],
    [[53.1, 30], 1, []],
    [[52.1, 30], 1, [['S', 0.5, 1.4], ['Y', 2.0, 4.0], ['W', 4.5, 6.0]]],
    [[52.1, 36.5], 1, []],
    [[53.0, 36.5], 1, [['W', 0.8, 2.7], ['W', 3.9, 5.8]]],
    [[55.4, 42.8], 0, null],
    [[54.7, 54.5], 0, [['W', 0.8, 2.6], ['W', 3.6, 5.4]]],
    [[49.9, 58.5], 0, null],
    [[35, 56.9], 0, null],
    [[16.7, 57.3], 0, [['S', 1.4, 2.4]]],
    [[14, 60.1], 0, null],
    [[1.3, 57.9], 0, [['S', 2.2, 3.1]]],
    [[1.3, 52.6], 1, null],
    [[19, 49.25], 1, null],
    [[46.35, 50.95], 1, null],
    [[44.5, 33.6], 1, [['W', 0.7, 2.5], ['W', 3.3, 5.1], ['S', 5.8, 6.7], ['W', 7.3, 9.0]]],
    [[45.3, 24], 0, []],
    [[46.3, 24], 0, [['W', 0.6, 2.1], ['Y', 2.6, 4.5], ['S', 5.2, 6.2]]],
    [[46.6, 17], 0, []],
    [[45.95, 17], 0, [['W', 0.7, 2.5], ['W', 3.3, 5.1], ['S', 6.0, 7.0]]],
    [[46.7, 8], 0, []],
    [[47.6, 8], 0, [['W', 0.8, 2.6], ['S', 3.8, 4.7]]]
  ];

  // Solid cores behind the open parking level
  caja(47.6, 51.0, 0, 12.9, 20.5, 48, 'ladrillo', BR2);
  caja(7, 45, 0, 12.9, 53.4, 56, 'ladrillo', BR2);
  caja(48.2, 51, 0, 12.9, 5, 20.5, 'ladrillo', BR2);

  for (let i = 0; i < E.length; i++) {
    const A = E[i][0], B = E[(i + 1) % E.length][0], open = E[i][1];
    const w = muro(A, B), L = w.L;
    const cols = E[i][2] || serie(L);
    w.q(0, L, open ? S : 0, TOP, 0, 'ladrillo', BR);
    // parapet coping
    w.q(-0.03, L + 0.03, 13.3, TOP, 0.07, 'liso', CAP);
    cuad(w.P(-0.03, TOP, 0.07), w.P(L + 0.03, TOP, 0.07),
         w.P(L, TOP, -0.22), w.P(0, TOP, -0.22), 'liso', CAP);
    if (open) {
      w.q(0, L, S, S + 0.22, 0.04, 'concreto', SOF);
      if (L > 2) {
        const n = Math.max(1, Math.round(L / 4.6));
        for (let k = 0; k <= n; k++) {
          const s = 0.45 + (L - 0.9) * k / n, c = w.P(s, 0, -0.42);
          caja(c[0] - 0.24, c[0] + 0.24, 0, S + 0.1, c[2] - 0.24, c[2] + 0.24, 'ladrillo', BR);
        }
      }
    } else {
      w.q(0, L, 0, 0.35, 0.03, 'concreto', 0x8a8071);
    }
    for (const c of cols) {
      for (let f = 0; f < 4; f++) {
        const y = F0 + f * H;
        if (c[0] === 'F') {
          vano(w, c[1], c[2], y + 0.75, y + 2.2, MB, i === 0 ? 2 : 3);
        } else if (c[0] === 'W') {
          vano(w, c[1], c[2], y + 0.85, y + 2.15, MA, 2);
        } else if (c[0] === 'S') {
          vano(w, c[1], c[2], y + 1.35, y + 1.95, MA, 1);
        } else {
          // stairwell bays with yellow panels
          w.q(c[1], c[2], y + 0.05, y + 1.05, 0.05, 'liso', YE);
          vano(w, c[1] + 0.1, c[2] - 0.1, y + 1.25, y + 2.2, MA, 2);
        }
      }
    }
  }

  // Ground-floor windows on the street front
  const g5 = muro([47.6, 0.5], [51.6, 1.8]);
  vano(g5, 0.25, 2.0, 0.7, 2.15, MB, 2);
  vano(g5, 2.2, 3.95, 0.7, 2.15, MB, 2);
  const g6 = muro([51.5, 3.6], [54.6, 4.6]);
  vano(g6, 0.35, 2.9, 0.7, 2.15, MB, 3);

  // Ground-floor openings in the closed blocks
  const g1 = muro([45.95, 17], [46.7, 8]);
  vano(g1, 0.7, 2.7, 0.7, 2.1, MB, 2);
  vano(g1, 3.5, 5.5, 0.7, 2.1, MB, 2);
  const g2 = muro([47.6, 8], [47.6, 0.5]);
  vano(g2, 0.8, 2.6, 0.7, 2.1, MB, 2);
  const g3 = muro([46.3, 24], [46.6, 17]);
  g3.q(2.5, 4.6, 0, 2.4, 0.05, 'metal', MA);
  g3.q(2.6, 3.5, 0.1, 2.3, 0.08, 'vidrio', GL);
  g3.q(3.6, 4.5, 0.1, 2.3, 0.08, 'vidrio', GL);
  const g4 = muro([53, 14], [52.7, 20]);
  g4.q(1.8, 3.6, 0, 2.4, 0.05, 'metal', MA);
  g4.q(1.9, 2.66, 0.1, 2.3, 0.08, 'vidrio', GL);
  g4.q(2.74, 3.5, 0.1, 2.3, 0.08, 'vidrio', GL);

  // Roof and parking soffit, following the stepped plan
  function losa(a, b, c, d) {
    const p = (v, y) => [v[0], y, v[1]];
    cuad(p(a, YR), p(b, YR), p(c, YR), p(d, YR), 'concreto', ROOF);
    cuad(p(a, S), p(b, S), p(c, S), p(d, S), 'concreto', SOF);
  }
  losa([47.6, 0.5], [51.6, 1.8], [51.5, 3.6], [47.6, 3.6]);
  losa([47.6, 3.6], [51.5, 3.6], [54.6, 4.6], [47.6, 4.6]);
  const LI = [[0.5, 8, 47.6, 47.6], [8, 17, 46.7, 45.95], [17, 24, 46.6, 46.3],
    [24, 33.6, 45.3, 44.5], [33.6, 50.95, 44.5, 46.35]];
  const LD = [[4.6, 14, 54.6, 54], [14, 20, 53, 52.7], [20, 30, 53.6, 53.1],
    [30, 36.5, 52.1, 52.1], [36.5, 42.8, 53, 55.4], [42.8, 50.95, 55.4, 54.91]];
  const enX = (T, zm, z) => {
    for (const t of T) {
      if (zm > t[0] && zm < t[1]) return t[2] + (t[3] - t[2]) * (z - t[0]) / (t[1] - t[0]);
    }
    return 50;
  };
  const Z = [4.6, 8, 14, 17, 20, 24, 30, 33.6, 36.5, 42.8, 50.95];
  for (let i = 0; i < Z.length - 1; i++) {
    const a = Z[i], b = Z[i + 1], m = (a + b) / 2;
    losa([enX(LI, m, a), a], [enX(LD, m, a), a], [enX(LD, m, b), b], [enX(LI, m, b), b]);
  }
  losa([46.35, 50.95], [54.91, 50.95], [54.7, 54.5], [49.9, 58.5]);
  losa([46.35, 50.95], [49.9, 58.5], [35, 56.9], [35, 50.245]);
  losa([35, 50.245], [35, 56.9], [16.7, 57.3], [19, 49.25]);
  losa([19, 49.25], [16.7, 57.3], [14, 60.1], [1.3, 52.6]);
  losa([1.3, 52.6], [14, 60.1], [7.65, 59], [1.3, 57.9]);

  // Low roof hatches and vents
  caja(48.6, 50.6, 12.9, 13.9, 16.5, 19, 'ladrillo', BR2);
  caja(48, 50, 12.9, 13.9, 38, 40.5, 'ladrillo', BR2);
  caja(24, 26.5, 12.9, 13.9, 53, 55, 'ladrillo', BR2);
  caja(9, 11, 12.9, 13.9, 54.5, 56.5, 'ladrillo', BR2);

  // TV antenna visible above the roof line
  caja(51.5, 51.56, 13, 15.1, 24, 24.06, 'metal', 0x77797a);
  caja(50.7, 52.4, 14.9, 14.95, 24, 24.05, 'metal', 0x77797a);
  for (let k = 0; k < 5; k++) {
    const x = 50.75 + k * 0.4;
    caja(x, x + 0.04, 14.9, 14.95, 23.6, 24.45, 'metal', 0x77797a);
  }
}
