export const medidas = { ancho: 23.0, fondo: 33.2, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9e6b4e, BRD = 0x6e4632, BRL = 0xa87556, RED = 0xa3282f, REDD = 0x7c2226;
  const FR = 0x5e3428, TEJA = 0xb27c82, TEJAD = 0x8d5a62, LOSA = 0xa39b90, CUB = 0x8a8580;
  const GL = [0xb9c0c4, 0x8d979d, 0xc6cacb, 0x68747c, 0xa9b1b6];
  const Y0 = 3.2, FH = 2.65, EV = 13.8, TOP = 16.0;
  const base = i => Y0 + FH * i;

  // local frame of a wall: a = metres left to right seen from outside, d = metres outwards
  const cara = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
    return { L, P: (a, y, d) => [A[0] + ux * a + uz * d, y, A[1] + uz * a - ux * d] };
  };
  const q = (f, a0, a1, y0, y1, d, m, c) =>
    cuad(f.P(a0, y0, d), f.P(a1, y0, d), f.P(a1, y1, d), f.P(a0, y1, d), m, c);
  const hor = (f, a0, a1, y, d0, d1, m, c) =>
    cuad(f.P(a0, y, d0), f.P(a1, y, d0), f.P(a1, y, d1), f.P(a0, y, d1), m, c);
  const lado = (f, a, y0, y1, d0, d1, m, c) =>
    cuad(f.P(a, y0, d0), f.P(a, y0, d1), f.P(a, y1, d1), f.P(a, y1, d0), m, c);
  const bloque = (f, a0, a1, y0, y1, d0, d1, m, c) => {
    q(f, a0, a1, y0, y1, d1, m, c);
    hor(f, a0, a1, y1, d0, d1, m, c);
    hor(f, a0, a1, y0, d0, d1, m, c);
    lado(f, a0, y0, y1, d0, d1, m, c);
    lado(f, a1, y0, y1, d0, d1, m, c);
  };
  const tri = (a, b, c, m, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], m, col);

  const vent = (f, a0, a1, y0, y1, d, n, col, repisa) => {
    q(f, a0, a1, y0, y1, d + 0.025, 'liso', FR);
    const w = (a1 - a0 - 0.07) / n;
    for (let i = 0; i < n; i++)
      q(f, a0 + 0.07 + i * w, a0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, d + 0.05, 'vidrio', col);
    if (repisa) {
      bloque(f, a0 - 0.18, a1 + 0.18, y0 - 0.14, y0, d, d + 0.18, 'ladrillo', BRD);
      bloque(f, a0 - 0.05, a1 + 0.05, y1, y1 + 0.07, d, d + 0.09, 'liso', 0x80604a);
    }
  };

  // glazed bay with bevelled sides; niveles = [[y0,y1],...], red band under each level
  const mirador = (f, a0, a1, niveles, k) => {
    const S = 0.36, D = 0.48;
    const pts = [[a0, 0], [a0 + S, D], [a1 - S, D], [a1, 0]];
    const faja = (y0, y1, m, c, e) => {
      for (let i = 0; i < 3; i++) {
        const p = pts[i], r = pts[i + 1];
        cuad(f.P(p[0], y0, p[1] + e), f.P(r[0], y0, r[1] + e), f.P(r[0], y1, r[1] + e), f.P(p[0], y1, p[1] + e), m, c);
      }
    };
    const tapa = (y, c) => cuad(...pts.map(p => f.P(p[0], y, p[1])), 'liso', c);
    const yb = niveles[0][0], yt = niveles[niveles.length - 1][1];
    niveles.forEach((n, j) => {
      const g0 = n[0] + 0.38, g1 = n[1], h = g1 - g0;
      faja(n[0], g0, 'liso', RED, 0.02);
      faja(g0, g1, 'vidrio', GL[(k + j * 2) % 5], 0);
      faja(g0 + h * 0.36, g0 + h * 0.36 + 0.06, 'liso', FR, 0.015);
      faja(g0, g0 + 0.05, 'liso', FR, 0.015);
      faja(g1 - 0.05, g1, 'liso', FR, 0.015);
    });
    faja(yt - 0.4, yt, 'liso', RED, 0.02);
    tapa(yb, REDD);
    tapa(yt, REDD);
    for (const a of [a0 + S - 0.035, a1 - S - 0.035]) bloque(f, a, a + 0.07, yb, yt, D - 0.05, D + 0.04, 'liso', FR);
    bloque(f, a0 - 0.1, a0 + 0.02, yb, yt, 0, 0.08, 'liso', FR);
    bloque(f, a1 - 0.02, a1 + 0.1, yb, yt, 0, 0.08, 'liso', FR);
  };
  const pisos = (n0, n1) => {
    const r = [];
    for (let i = n0; i < n1; i++) r.push([base(i), base(i + 1) + (i === 3 ? 0.06 : 0)]);
    return r;
  };

  // brick arch with recessed glazed shopfront
  const arco = (f, a0, a1, hc, d, o) => {
    const N = 12, hs = 0.35, c = (a0 + a1) / 2, r = (a1 - a0) / 2;
    const pt = (i, e) => {
      const t = Math.PI * (1 - i / N);
      return [c + (r + e) * Math.cos(t), hs + (hc - hs + e) * Math.sin(t)];
    };
    for (let i = 0; i < N; i++) {
      const p = pt(i, 0), s = pt(i + 1, 0), P = pt(i, 0.2), S = pt(i + 1, 0.2);
      cuad(f.P(p[0], p[1], d), f.P(s[0], s[1], d), f.P(s[0], Y0, d), f.P(p[0], Y0, d), 'ladrillo', BR);
      cuad(f.P(p[0], p[1], d), f.P(s[0], s[1], d), f.P(s[0], s[1], d - 0.35), f.P(p[0], p[1], d - 0.35), 'ladrillo', BRD);
      cuad(f.P(p[0], p[1], d + 0.03), f.P(s[0], s[1], d + 0.03), f.P(S[0], S[1], d + 0.03), f.P(P[0], P[1], d + 0.03), 'ladrillo', BRD);
    }
    lado(f, a0, 0, hs, d, d - 0.35, 'ladrillo', BRD);
    lado(f, a1, 0, hs, d, d - 0.35, 'ladrillo', BRD);
    const g = d - 0.34;
    q(f, a0, a1, 0, hc, g, 'vidrio', o.vidrio);
    const n = Math.round((a1 - a0) / 0.17);
    if (o.reja) {
      for (let i = 1; i < n; i++) {
        const a = a0 + (a1 - a0) * i / n;
        q(f, a - 0.012, a + 0.012, 0, hc, g + 0.03, 'metal', o.reja);
      }
      for (const y of [0.45, 0.95, 1.45]) q(f, a0, a1, y, y + 0.025, g + 0.035, 'metal', o.reja);
    }
    q(f, a0, a1, 2.02, 2.12, g + 0.06, 'liso', RED);
    q(f, a0, a1, 0, 0.1, g + 0.06, 'liso', REDD);
    for (const t of o.postes) {
      const a = a0 + (a1 - a0) * t;
      bloque(f, a - 0.05, a + 0.05, 0, 2.12, g, g + 0.08, 'liso', RED);
    }
    if (o.puerta) {
      const b0 = a0 + (a1 - a0) * o.puerta[0], b1 = a0 + (a1 - a0) * o.puerta[1];
      q(f, b0, b1, 0.05, 0.5, g + 0.05, 'liso', RED);
      q(f, b0, b1, 1.0, 1.1, g + 0.05, 'liso', RED);
    }
  };
  const planta = (f, a0, a1, d, arcos) => {
    let a = a0;
    for (const v of arcos) {
      q(f, a, v[0], 0, Y0, d, 'ladrillo', BR);
      arco(f, v[0], v[1], v[2], d, v[3]);
      a = v[1];
    }
    q(f, a, a1, 0, Y0, d, 'ladrillo', BR);
  };

  // sign parallel to the street, wedged onto the oblique wall
  const letrero = (f, a0, a1, y0, y1, d, txt, fondo, tinta) => {
    const A = f.P(a0, 0, d), B = f.P(a1, 0, d), z = B[2] - 0.06;
    for (const y of [y0, y1])
      cuad([A[0], y, z], [B[0], y, z], [B[0], y, B[2]], [A[0], y, A[2]], 'liso', fondo);
    cuad([A[0], y0, z], [A[0], y0, A[2]], [A[0], y1, A[2]], [A[0], y1, z], 'liso', fondo);
    cuad([B[0], y0, z], [B[0], y0, B[2]], [B[0], y1, B[2]], [B[0], y1, z], 'liso', fondo);
    aviso('frente', A[0], B[0], y0, y1, z - 0.01, txt, { fondo, tinta });
  };

  // ---------- footprint ----------
  const A = [0.6, 4.64], B = [21.05, 0.55], C = [22.9, 9.65], D = [9.25, 12.38], E = [7.4, 19.35];
  const F = [20.2, 16.75], G = [21.95, 25.7], H = [9.2, 28.25], I = [9.75, 31.2], J = [0.6, 33.0];
  const fr = cara(A, B), iz = cara(J, A), de = cara(B, C);
  const RG = 0.7, RI = 0.65;
  caja(3, 7, 0, 15.9, 8, 30, 'ladrillo', BR);

  // ---------- main facade ----------
  q(fr, 0, fr.L, Y0, EV, 0, 'ladrillo', BR);
  hor(fr, 0, fr.L, Y0, 0, -RG - 0.05, 'concreto', LOSA);
  bloque(fr, 0, fr.L, Y0 - 0.02, Y0 + 0.1, 0, 0.04, 'ladrillo', BRD);
  [[0.4, 2.3], [7.8, 9.85], [10.4, 12.5], [15.85, 17.9]].forEach((b, k) => mirador(fr, b[0], b[1], pisos(0, 4), k));
  [[2.8, 4.75], [5.3, 7.3], [13.05, 15.2], [18.35, 20.3]].forEach((w, k) => {
    for (let i = 0; i < 4; i++) {
      vent(fr, w[0], w[1], base(i) + 1.15, base(i) + 2.38, 0, 2, GL[(k * 3 + i * 2 + 1) % 5], true);
      const v = k === 0 ? w[1] - 0.45 : w[0] + (k === 1 ? 0.1 : 1.4);
      q(fr, v, v + 0.17, base(i) + 0.5, base(i) + 0.67, 0.02, 'liso', 0x2c211c);
    }
  });
  for (const a of [5.0, 15.5]) bloque(fr, a, a + 0.07, Y0, EV - 0.3, 0, 0.08, 'metal', 0x2e2522);
  for (const a of [7.55, 10.08, 12.75]) bloque(fr, a, a + 0.06, Y0, EV, 0, 0.07, 'metal', 0x8a5b45);
  bloque(fr, 0, fr.L, EV - 0.03, EV + 0.13, 0, 0.14, 'liso', TEJAD);
  letrero(fr, 6.42, 7.2, base(0) + 1.22, base(0) + 1.85, 0.05, 'SE VENDE', 0xf2f2f2, 0xc02a2a);

  const rj = 0xb9b4ac;
  planta(fr, 0.52, fr.L, -RG, [
    [1.3, 4.75, 2.6, { vidrio: 0x4b4a4a, reja: 0x7a3a36, postes: [0.22, 0.47, 0.72], puerta: [0.47, 0.72] }],
    [5.65, 9.75, 2.6, { vidrio: 0x5c6062, reja: rj, postes: [0.27, 0.48, 0.53, 0.72], puerta: [0.27, 0.48] }],
    [10.7, 14.9, 2.6, { vidrio: 0x565d5c, reja: 0xd0cec6, postes: [0.24, 0.46, 0.51, 0.72], puerta: [0.51, 0.72] }],
    [15.8, 19.4, 2.85, { vidrio: 0x4a4446, reja: 0x8a4a46, postes: [0.28, 0.5, 0.74], puerta: [0.5, 0.74] }]
  ]);
  letrero(fr, 1.5, 4.75, 2.45, 3.05, -RG + 0.03, 'José A.', 0xd99a55, 0xfff6e6);
  bloque(fr, 5.45, 9.88, 2.2, 3.12, -RG, -RG + 0.08, 'liso', 0xa82536);
  letrero(fr, 6.1, 9.2, 2.42, 3.1, -RG + 0.08, 'envía', 0xa82536, 0xffffff);
  letrero(fr, 6.9, 9.3, 2.21, 2.42, -RG + 0.08, 'Mensajería y Mercancías', 0xa82536, 0xffffff);
  letrero(fr, 10.3, 12.58, 2.2, 3.12, -RG + 0.03, 'SERVIENTREGA', 0x17603a, 0xffffff);
  letrero(fr, 12.6, 14.9, 2.2, 3.12, -RG + 0.03, 'MY DOLLAR', 0x2458a0, 0xf0b070);

  // ---------- long left facade (side street) ----------
  const r0 = 18.8, r1 = 23.6, ry0 = base(2), ry1 = base(3) - 0.2, rd = -1.3;
  q(iz, 0, r0, Y0, EV, 0, 'ladrillo', BR);
  q(iz, r1, iz.L, Y0, EV, 0, 'ladrillo', BR);
  q(iz, r0, r1, Y0, ry0, 0, 'ladrillo', BR);
  q(iz, r0, r1, ry1, EV, 0, 'ladrillo', BR);
  q(iz, r0, r1, ry0, ry1, rd, 'ladrillo', BRL);
  hor(iz, r0, r1, ry0, 0, rd, 'concreto', LOSA);
  hor(iz, r0, r1, ry1, 0, rd, 'concreto', 0xb5aa98);
  lado(iz, r0, ry0, ry1, 0, rd, 'ladrillo', BRD);
  lado(iz, r1, ry0, ry1, 0, rd, 'ladrillo', BRD);
  bloque(iz, r0, r1, ry0 - 0.1, ry0 + 0.12, 0, 0.12, 'ladrillo', BRD);
  bloque(iz, r0, r1, ry1, ry1 + 0.14, 0, 0.25, 'concreto', 0xb5aa98);
  vent(iz, 21.0, 21.9, ry0 + 0.05, ry1 - 0.2, rd, 1, GL[2], false);
  vent(iz, 19.2, 19.9, ry0 + 0.9, ry1 - 0.4, rd, 1, GL[3], false);
  hor(iz, 0, iz.L, Y0, 0, -RI - 0.05, 'concreto', LOSA);
  bloque(iz, 0, iz.L, Y0 - 0.02, Y0 + 0.1, 0, 0.04, 'ladrillo', BRD);

  mirador(iz, 0.3, 2.75, pisos(0, 4), 1);
  mirador(iz, 9.45, 11.75, pisos(0, 4), 3);
  mirador(iz, 15.5, 17.7, pisos(0, 4), 2);
  mirador(iz, 21.6, 23.6, [[base(3) - 0.05, 13.75], [13.75, 15.9]], 3);
  mirador(iz, 22.0, 24.1, [[base(0), base(1) - 0.05], [base(1) - 0.05, base(2) - 0.35]], 4);
  [[3.3, 5.6], [6.4, 8.75], [12.9, 14.95]].forEach((w, k) => {
    for (let i = 0; i < 4; i++)
      vent(iz, w[0], w[1], base(i) + 1.05, base(i) + 2.33, 0, 2, GL[(k * 2 + i * 3) % 5], true);
  });
  for (const i of [0, 3]) {
    vent(iz, 20.0, 20.85, base(i) + 0.3, base(i) + 2.3, 0, 1, GL[2 - (i ? 1 : 0)], false);
    bloque(iz, 19.97, 20.88, base(i) + 2.3, base(i) + 2.55, 0, 0.08, 'liso', RED);
    bloque(iz, 19.97, 20.88, base(i) + 0.08, base(i) + 0.3, 0, 0.08, 'liso', RED);
  }
  // continuous vertical slit beside the corner
  for (let i = 0; i < 4; i++) {
    vent(iz, 25.85, 26.6, base(i) + 0.4, base(i + 1), 0, 1, GL[(i * 2 + 1) % 5], false);
    bloque(iz, 25.82, 26.63, base(i), base(i) + 0.42, 0, 0.07, 'liso', RED);
  }
  bloque(iz, 25.82, 26.63, EV - 0.3, EV, 0, 0.07, 'liso', RED);
  for (const a of [3.02, 6.0, 12.2]) bloque(iz, a, a + 0.07, Y0, EV, 0, 0.08, 'metal', 0x3a2b26);
  bloque(iz, 0, 21.5, EV - 0.03, EV + 0.12, 0, 0.14, 'liso', TEJAD);
  bloque(iz, 25.8, iz.L, EV - 0.03, EV + 0.12, 0, 0.14, 'liso', TEJAD);
  aviso('izq', 15.75, 17.05, base(3) + 0.75, base(3) + 1.6, 0.07, 'VENTA', { fondo: 0xeeeeee, tinta: 0xc0282c });

  planta(iz, 0, 27.78, -RI, [
    [3.1, 6.1, 2.75, { vidrio: 0x4a4547, reja: 0x7a3a36, postes: [0.3, 0.65], puerta: [0.3, 0.65] }],
    [9.4, 12.2, 2.55, { vidrio: 0x3c4244, reja: 0, postes: [0.33, 0.66] }],
    [14.2, 18.4, 2.75, { vidrio: 0x8f979a, reja: 0, postes: [0.25, 0.5, 0.75] }],
    [21.7, 24.2, 2.3, { vidrio: 0x33302f, reja: 0, postes: [0.12, 0.88] }]
  ]);
  // roller shutters of the red shop
  q(iz, 14.25, 15.2, 0, 2.05, -RI - 0.25, 'metal', RED);
  q(iz, 17.4, 18.35, 0, 2.05, -RI - 0.25, 'metal', RED);
  vent(iz, 25.6, 26.8, 0.1, 2.3, -RI, 2, GL[1], false);
  const letI = (a0, a1, y0, y1, txt, fondo, tinta) => {
    bloque(iz, a0, a1, y0, y1, -RI, -RI + 0.12, 'liso', fondo);
    aviso('izq', 33 - a1, 33 - a0, y0, y1, 1.12, txt, { fondo, tinta });
  };
  letI(9.4, 12.2, 2.5, 3.05, 'TIENDA', 0x1f6a4c, 0xffffff);
  letI(14.2, 16.3, 2.6, 3.1, 'PAGOS', 0xb3252c, 0xffffff);
  letI(16.3, 18.4, 2.6, 3.1, 'LA 53', 0x28407c, 0xffffff);
  letI(20.2, 23.6, 2.3, 3.12, 'La Tienda de Jj', 0xe4e2d6, 0x23418a);

  // ---------- party wall, back and courtyards ----------
  q(de, 0, de.L, Y0, EV, 0, 'ladrillo', BR);
  q(de, RG, de.L, 0, Y0, 0, 'ladrillo', BR);
  const muros = [[C, D, 4], [D, E, 2], [E, F, 4], [F, G, 2], [G, H, 4], [H, I, 0]];
  muros.forEach((m, k) => {
    const f = cara(m[0], m[1]);
    q(f, 0, f.L, 0, EV, 0, 'ladrillo', BR);
    for (let j = 0; j < m[2]; j++) {
      const c = f.L * (j + 0.5) / m[2];
      for (let i = 0; i < 4; i++)
        vent(f, c - 0.85, c + 0.85, base(i) + 1.05, base(i) + 2.3, 0, 2, GL[(i + j + k) % 5], false);
    }
  });
  const at = cara(I, J);
  q(at, 0, at.L, Y0, EV, 0, 'ladrillo', BR);
  q(at, 0, at.L - 0.66, 0, Y0, 0, 'ladrillo', BR);

  // ---------- roof ----------
  const v = (p, y) => [p[0], y, p[1]];
  const Ai = [2.6, 6.4], Bi = [19.5, 3.05], Ci = [20.85, 10.06], Ji = [2.6, 32.61];
  const zt0 = 7.2, zt1 = 11.5;
  cuad(v(A, EV), v(B, EV), v(Bi, TOP), v(Ai, TOP), 'liso', TEJA);
  cuad(v(B, EV), v(C, EV), v(Ci, TOP), v(Bi, TOP), 'liso', TEJA);
  cuad(v(A, EV), v(Ai, TOP), [2.6, TOP, zt0], [0.6, EV, zt0], 'liso', TEJA);
  cuad([0.6, EV, zt1], [2.6, TOP, zt1], v(Ji, TOP), v(J, EV), 'liso', TEJA);
  // tile courses
  const mez = (p, r, s, e) => [p[0] + (r[0] - p[0]) * s, EV + (TOP - EV) * s + e, p[1] + (r[1] - p[1]) * s];
  for (let i = 1; i < 8; i++) {
    const s = i / 8, t = s + 0.02;
    cuad(mez(A, Ai, s, 0.03), mez(B, Bi, s, 0.03), mez(B, Bi, t, 0.03), mez(A, Ai, t, 0.03), 'liso', TEJAD);
    const x0 = 0.6 + 2 * s, x1 = 0.6 + 2 * t, y0 = EV + 2.2 * s + 0.03, y1 = EV + 2.2 * t + 0.03;
    for (const z of [[zt1, 32.6], [6.4, zt0]])
      cuad([x0, y0, z[0]], [x0, y0, z[1]], [x1, y1, z[1]], [x1, y1, z[0]], 'liso', TEJAD);
  }
  // attic windows lying in the mansard
  const buhardilla = (z0, z1, n) => {
    const pl = (za, zb, s0, s1, e, m, c) => {
      const X = s => 0.6 + 2 * s - 0.74 * e, Y = s => EV + 2.2 * s + 0.67 * e;
      cuad([X(s0), Y(s0), za], [X(s0), Y(s0), zb], [X(s1), Y(s1), zb], [X(s1), Y(s1), za], m, c);
    };
    pl(z0, z1, 0.2, 0.86, 0.07, 'liso', 0x6a4a48);
    const w = (z1 - z0 - 0.08) / n;
    for (let i = 0; i < n; i++) pl(z0 + 0.08 + i * w, z0 + (i + 1) * w, 0.24, 0.82, 0.1, 'vidrio', GL[(i + n) % 5]);
  };
  buhardilla(29.7, 32.1, 2);
  buhardilla(25.0, 26.7, 2);
  buhardilla(23.3, 24.6, 1);
  buhardilla(18.4, 20.0, 2);
  buhardilla(14.2, 17.0, 3);

  // tall brick block rising through the mansard
  caja(0.6, 4.6, EV - 0.02, 16.4, zt0, zt1, 'ladrillo', BR);
  caja(0.52, 4.65, 16.4, 16.5, zt0 - 0.05, zt1 + 0.05, 'ladrillo', BRD);

  // flat decks
  cuad(v(Ai, TOP), v(Bi, TOP), v(Ci, TOP), v(D, TOP), 'concreto', CUB);
  cuad(v(Ai, TOP), v(D, TOP), v(E, TOP), [2.6, TOP, 19.35], 'concreto', CUB);
  cuad([2.6, TOP, 19.35], v(E, TOP), v(H, TOP), [2.6, TOP, 28.25], 'concreto', CUB);
  cuad([2.6, TOP, 28.25], v(H, TOP), v(I, TOP), v(Ji, TOP), 'concreto', CUB);
  cuad(v(E, EV), v(F, EV), v(G, EV), v(H, EV), 'concreto', CUB);
  // attic walls towards the courtyards and back
  const alza = (p, r) => cuad(v(p, EV), v(r, EV), v(r, TOP), v(p, TOP), 'ladrillo', BR);
  alza(Ci, D); alza(D, E); alza(E, H); alza(H, I); alza(I, Ji);
  tri(v(C, EV), v(Ci, EV), v(Ci, TOP), 'ladrillo', BR);
  tri(v(J, EV), v(Ji, EV), v(Ji, TOP), 'ladrillo', BR);
  // parapet of the rear wing
  for (const m of [[E, F], [F, G], [G, H]]) {
    const f = cara(m[0], m[1]);
    bloque(f, 0, f.L, EV - 0.02, EV + 0.4, -0.18, 0, 'ladrillo', BRD);
  }
  // rooftop vents and aerials
  caja(9.0, 9.7, TOP - 0.02, TOP + 0.3, 5.6, 6.3, 'metal', 0x4a4a4c);
  caja(12.3, 13.0, TOP - 0.02, TOP + 0.3, 5.0, 5.7, 'metal', 0x4a4a4c);
  for (const p of [[7.6, 5.9], [15.6, 4.4]]) {
    caja(p[0], p[0] + 0.06, TOP - 0.02, 17.05, p[1], p[1] + 0.06, 'metal', 0x55504e);
    caja(p[0] - 0.4, p[0] + 0.46, 16.7, 16.75, p[1], p[1] + 0.06, 'metal', 0x55504e);
  }
}
