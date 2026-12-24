export const medidas = { ancho: 27.8, fondo: 13.8, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The building is turned about 12.85 degrees to the lot axis: (u, v) = its own axes
  const c = 0.975, s = 0.2224;
  const P = (u, y, v) => [c * u - s * v, y, s * u + c * v];
  const BLANCO = 0xe9e9ea, REMATE = 0xd2d2d3, NEGRO = 0x26272b, PORTON = 0x4b4a50;
  const TEJA = 0xbd675d, TEJA2 = 0xa4544c, ROJO = 0xc9503f, VIDRIO = 0x3d4d66, MARCO = 0xdcdee0;

  const F = (u0, u1, y0, y1, v, m, col) =>
    cuad(P(u0, y0, v), P(u1, y0, v), P(u1, y1, v), P(u0, y1, v), m, col);
  const S = (u, v0, v1, y0, y1, m, col) =>
    cuad(P(u, y0, v0), P(u, y0, v1), P(u, y1, v1), P(u, y1, v0), m, col);
  const T = (u0, u1, v0, v1, y, m, col) =>
    cuad(P(u0, y, v0), P(u1, y, v0), P(u1, y, v1), P(u0, y, v1), m, col);
  const B = (u0, u1, y0, y1, v0, v1, m, col) => {
    F(u0, u1, y0, y1, v0, m, col);
    F(u0, u1, y0, y1, v1, m, col);
    S(u0, v0, v1, y0, y1, m, col);
    S(u1, v0, v1, y0, y1, m, col);
    T(u0, u1, v0, v1, y1, m, col);
    T(u0, u1, v0, v1, y0, m, col);
  };
  // Window on a front wall (plane v)
  const W = (u0, u1, y0, y1, v, nx) => {
    const g = 0.07, a = v - 0.07;
    F(u0, u1, y0, y1, v - 0.025, 'vidrio', VIDRIO);
    B(u0 - 0.05, u1 + 0.05, y0 - 0.07, y0 + 0.02, v - 0.11, v, 'liso', MARCO);
    B(u0, u1, y1 - g, y1, a, v, 'metal', MARCO);
    for (let i = 0; i <= nx; i++) {
      const m = u0 + (u1 - u0 - 0.06) * i / nx;
      B(m, m + 0.06, y0, y1, a, v, 'metal', MARCO);
    }
  };
  // Window on a left-facing wall (plane u)
  const WL = (v0, v1, y0, y1, u) => {
    S(u - 0.02, v0, v1, y0, y1, 'vidrio', VIDRIO);
    B(u - 0.05, u, y0 - 0.06, y0, v0, v1, 'metal', MARCO);
    B(u - 0.05, u, y1, y1 + 0.06, v0, v1, 'metal', MARCO);
    for (const v of [v0, (v0 + v1) / 2, v1])
      B(u - 0.05, u, y0, y1, v - 0.03, v + 0.03, 'metal', MARCO);
  };

  // ---------- Garage block ----------
  const U0 = 21.6, U1 = 27.12, V0 = -4.86, V1 = 7.88, H = 7.1;
  const g0 = U0 + 0.3, g1 = U1 - 0.3, gh = 2.75, gv = V0 + 0.2;
  F(U0, g0, 0, H, V0, 'liso', BLANCO);
  F(g1, U1, 0, H, V0, 'liso', BLANCO);
  F(g0, g1, gh, H, V0, 'liso', BLANCO);
  S(g0, V0, gv, 0, gh, 'liso', REMATE);
  S(g1, V0, gv, 0, gh, 'liso', REMATE);
  T(g0, g1, V0, gv, gh, 'liso', REMATE);
  F(g0, g1, 0, gh, gv, 'metal', PORTON);
  for (let i = 0; i <= 24; i++) {
    const u = g0 + (g1 - g0 - 0.04) * i / 24;
    const f = i % 6 === 0 ? 0.05 : 0.025;
    F(u, u + 0.04, 0, gh, gv - f, 'metal', i % 6 === 0 ? 0x2f2f34 : 0x5a5960);
  }
  B(g0, g1, gh - 0.1, gh, gv - 0.06, gv, 'metal', 0x38383d);
  S(U0, V0, V1, 0, H, 'liso', BLANCO);
  S(U1, V0, V1, 0, H, 'liso', BLANCO);
  F(U0, U1, 0, H, V1, 'liso', BLANCO);
  // sunken roof and parapets
  T(U0, U1, V0, V1, 6.7, 'concreto', 0x9b9994);
  B(U0, U1, 6.65, H + 0.05, V0, V0 + 0.18, 'liso', REMATE);
  B(U0, U1, 6.65, H + 0.05, V1 - 0.18, V1, 'liso', REMATE);
  B(U0, U0 + 0.18, 6.65, H + 0.05, V0 + 0.18, V1 - 0.18, 'liso', REMATE);
  B(U1 - 0.18, U1, 6.65, H + 0.05, V0 + 0.18, V1 - 0.18, 'liso', REMATE);
  // intercom by the gate
  B(U0 + 0.08, U0 + 0.24, 1.4, 1.7, V0 - 0.05, V0, 'metal', 0x55565a);

  // black water tank on its plinth
  const tu = 23.4, tv = -2.6;
  B(tu - 0.7, tu + 0.7, 6.7, 7.15, tv - 0.7, tv + 0.7, 'concreto', 0xb9b7b2);
  const N = 12, oct = [];
  for (let i = 0; i < N; i++) {
    const a = 2 * Math.PI * i / N;
    oct.push([Math.cos(a), Math.sin(a)]);
  }
  const Q = (i, r, y) => P(tu + oct[i % N][0] * r, y, tv + oct[i % N][1] * r);
  for (let i = 0; i < N; i++) {
    cuad(Q(i, 0.5, 7.15), Q(i + 1, 0.5, 7.15), Q(i + 1, 0.6, 8.05), Q(i, 0.6, 8.05), 'liso', 0x2c2b2d);
    cuad(Q(i, 0.62, 8.05), Q(i + 1, 0.62, 8.05), Q(i + 1, 0.2, 8.25), Q(i, 0.2, 8.25), 'liso', 0x37363a);
  }
  B(tu - 0.18, tu + 0.18, 8.15, 8.28, tv - 0.18, tv + 0.18, 'liso', 0x2c2b2d);

  // ---------- Stepped two-storey wing, red roof ----------
  const zb = 12.5;
  const vb = u => (zb - s * u) / c;
  const EAVE = 6.3, RIDGE = 7.0;
  // u0, u1, facade v, fence v, back v at u0, back v at u1
  const bays = [
    [15.75, 21.6, 1.2, 0.2, vb(15.75), vb(21.6)],
    [11.25, 15.75, 3.0, 2.02, vb(11.25), vb(15.75)],
    [7.72, 11.25, 4.95, 3.95, 10.8, vb(11.25)],
    [2.52, 7.72, 7.3, 6.3, 10.7, 10.8]
  ];
  const ventanas = [
    [17.2, 20.3, 3],
    [12.0, 14.9, 3],
    [8.0, 10.9, 4],
    [3.2, 4.5, 2]
  ];

  // railing bars along a line between two (u, v) points
  const barras = (ua, va, ub, vb2, y0, y1) => {
    const L = Math.abs(ub - ua) + Math.abs(vb2 - va);
    const n = Math.max(2, Math.round(L / 0.16));
    const du = (ub - ua) / L, dv = (vb2 - va) / L;
    for (let i = 0; i <= n; i++) {
      const t = 0.015 + (L - 0.03) * i / n;
      const a = t - 0.015, b = t + 0.015;
      cuad(P(ua + du * a, y0, va + dv * a), P(ua + du * b, y0, va + dv * b),
           P(ua + du * b, y1, va + dv * b), P(ua + du * a, y1, va + dv * a), 'metal', NEGRO);
    }
  };

  bays.forEach((b, k) => {
    const [a0, a1, v0, vf, b0, b1] = b;
    const m0 = (v0 + b0) / 2, m1 = (v0 + b1) / 2;
    // walls
    F(a0, a1, 0, EAVE, v0, 'liso', BLANCO);
    cuad(P(a1, 0, b1), P(a0, 0, b0), P(a0, EAVE, b0), P(a1, EAVE, b1), 'liso', BLANCO);
    const lado = (u, vm, ve) => {
      cuad(P(u, 0, v0), P(u, 0, vm), P(u, RIDGE, vm), P(u, EAVE, v0), 'liso', BLANCO);
      cuad(P(u, 0, vm), P(u, 0, ve), P(u, EAVE, ve), P(u, RIDGE, vm), 'liso', BLANCO);
    };
    lado(a0, m0, b0);
    lado(a1 - 0.02, m1, b1);
    // red gabled roof
    const e = 0.03;
    cuad(P(a0, EAVE + e, v0), P(a1, EAVE + e, v0), P(a1, RIDGE + e, m1), P(a0, RIDGE + e, m0), 'liso', TEJA);
    cuad(P(a0, RIDGE + e, m0), P(a1, RIDGE + e, m1), P(a1, EAVE + e, b1), P(a0, EAVE + e, b0), 'liso', TEJA);
    const n = Math.round((a1 - a0) / 0.4);
    for (let i = 0; i < n; i++) {
      const t = (i + 0.4) / n, u = a0 + (a1 - a0) * t;
      const m = m0 + (m1 - m0) * t, w = b0 + (b1 - b0) * t, r = 0.055;
      cuad(P(u, EAVE + r, v0), P(u + 0.09, EAVE + r, v0), P(u + 0.09, RIDGE + r, m), P(u, RIDGE + r, m), 'liso', TEJA2);
      cuad(P(u, RIDGE + r, m), P(u + 0.09, RIDGE + r, m), P(u + 0.09, EAVE + r, w), P(u, EAVE + r, w), 'liso', TEJA2);
    }
    // white fascia under the tiles
    B(a0, a1, 6.08, 6.34, v0 - 0.12, v0, 'liso', 0xf1f1f1);
    // upper windows
    const w = ventanas[k];
    W(w[0], w[1], 4.2, 5.6, v0, w[2]);
    // ground floor behind the fence
    if (k === 2) {
      W(9.3, 10.9, 1.0, 2.6, v0, 2);
      F(8.0, 9.0, 0, 2.4, v0 - 0.03, 'metal', 0x34363b);
      F(8.15, 8.85, 1.1, 2.25, v0 - 0.05, 'vidrio', VIDRIO);
      B(7.85, 9.15, 2.5, 2.6, v0 - 0.7, v0, 'liso', REMATE);
    } else {
      const mid = (a0 + a1) / 2, h = Math.min(1.9, (a1 - a0) / 2 - 0.6);
      W(mid - h, mid + h, 1.0, 2.6, v0, 4);
    }
    // paved strip between fence and facade
    T(a0, a1, vf, v0, 0.04, 'concreto', 0x9d9a94);

    // white fence wall with black railing
    const f0 = k === 2 ? 9.05 : a0;
    B(f0, a1, 0, 2.0, vf, vf + 0.15, 'liso', BLANCO);
    B(f0, a1, 2.0, 2.05, vf, vf + 0.17, 'liso', REMATE);
    barras(f0, vf + 0.08, a1, vf + 0.08, 2.04, 3.15);
    B(f0, a1, 2.16, 2.2, vf + 0.06, vf + 0.1, 'metal', NEGRO);
    B(f0, a1, 2.96, 3.0, vf + 0.06, vf + 0.1, 'metal', NEGRO);
    // return of the fence to the facade
    B(a0, a0 + 0.15, 0, 2.05, vf, v0, 'liso', BLANCO);
    barras(a0 + 0.08, vf, a0 + 0.08, v0, 2.04, 3.15);
    B(a0 + 0.06, a0 + 0.1, 2.96, 3.0, vf, v0, 'metal', NEGRO);
    if (k === 2) {
      // pedestrian gate
      B(a0 + 0.15, a0 + 0.23, 0, 3.2, vf + 0.03, vf + 0.12, 'metal', NEGRO);
      B(8.97, 9.05, 0, 3.2, vf + 0.03, vf + 0.12, 'metal', NEGRO);
      for (const y of [0.08, 1.15, 2.2, 3.1])
        B(a0 + 0.2, 9.0, y, y + 0.06, vf + 0.05, vf + 0.1, 'metal', NEGRO);
      barras(a0 + 0.22, vf + 0.08, 8.98, vf + 0.08, 0.08, 3.12);
    }
  });

  // ---------- Red logo and lettering on the left bay ----------
  const lv = 7.3 - 0.03, cu = 5.5, cy = 4.9;
  const ns = 22;
  const arco = (t, r) => {
    const a = (50 + 260 * t) * Math.PI / 180;
    return P(cu + Math.cos(a) * r, cy + Math.sin(a) * r, lv);
  };
  const inner = t => 0.76 - 0.06 - 0.36 * Math.sin(Math.PI * t);
  for (let i = 0; i < ns; i++) {
    const t0 = i / ns, t1 = (i + 1) / ns;
    cuad(arco(t0, 0.76), arco(t1, 0.76), arco(t1, inner(t1)), arco(t0, inner(t0)), 'liso', ROJO);
  }
  const trazo = (ua, ya, ub, yb) => {
    const L = Math.sqrt((ub - ua) * (ub - ua) + (yb - ya) * (yb - ya));
    const nu = -(yb - ya) / L * 0.055, ny = (ub - ua) / L * 0.055;
    cuad(P(ua - nu, ya - ny, lv - 0.01), P(ub - nu, yb - ny, lv - 0.01),
         P(ub + nu, yb + ny, lv - 0.01), P(ua + nu, ya + ny, lv - 0.01), 'liso', ROJO);
  };
  const y0 = 4.62, y1 = 5.18, ym = 4.9;
  trazo(5.55, y0, 5.55, y1);
  trazo(5.57, ym, 5.92, y1);
  trazo(5.57, ym, 5.92, y0);
  trazo(6.05, y1, 6.26, y0);
  trazo(6.26, y0, 6.47, y1);
  for (let i = 0; i < 12; i++) {
    const a = 2 * Math.PI * i / 12, b = 2 * Math.PI * (i + 1) / 12;
    trazo(6.86 + 0.24 * Math.cos(a), ym + 0.26 * Math.sin(a),
          6.86 + 0.24 * Math.cos(b), ym + 0.26 * Math.sin(b));
  }

  // ---------- Left side and back (inferred) ----------
  WL(8.3, 9.7, 4.2, 5.6, 2.52);
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 3 };
  for (const x of [9.4, 14.2, 16.9]) {
    ventana('fondo', x, x + 1.9, 4.2, 5.5, zb, op);
    ventana('fondo', x, x + 1.9, 1.1, 2.4, zb, op);
  }
}
