export const medidas = { ancho: 9.3, fondo: 19.8, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9a59b, VERDE = 0x16803c, BLANCO = 0xeeeeea, ALU = 0xd4d7d6;
  const VID = 0x46545a, LADR = 0xb5673f, ROJO = 0xc92a35;
  const XR = 8.9, XL = 1.6, ZB = 19.3, ZM = 14.2, XM = 4.98, ZG = 4.9;
  const F = u => 3.4 - u / 3;                       // oblique facade line
  const P = (u, y, d) => [u, y, F(u) - d * 1.054];  // d = distance out of the facade
  const ry = (x, z) => 7.6 - 0.144 * (0.316 * x + 0.949 * (z - 3.4)); // roof underside

  const op = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const ob = (u0, u1, y0, y1, d0, d1, m, c) => {
    op(u0, u1, y0, y1, d1, m, c);
    cuad(P(u0, y1, d0), P(u1, y1, d0), P(u1, y1, d1), P(u0, y1, d1), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d0), P(u1, y0, d1), P(u1, y1, d1), P(u1, y1, d0), m, c);
  };

  // ---- stroke lettering that follows the oblique facade ----
  const G = {
    C: [[1,.85,.7,1,.3,1,0,.75,0,.25,.3,0,.7,0,1,.15]],
    r: [[0,0,0,.7],[0,.45,.3,.7,.8,.7]],
    u: [[0,.7,0,.15,.25,0,.6,0,.9,.2],[.9,.7,.9,0]],
    z: [[0,.7,.9,.7,0,0,.9,0]],
    V: [[0,1,.5,0,1,1]],
    e: [[0,.36,.95,.36,.9,.6,.6,.7,.3,.7,0,.5,0,.2,.3,0,.9,.05]],
    d: [[.9,1,.9,0],[.9,.6,.3,.7,0,.5,0,.2,.3,0,.9,.1]],
    D: [[0,0,0,1,.6,1,1,.7,1,.3,.6,0,0,0]],
    R: [[0,0,0,1,.8,1,1,.75,.8,.5,0,.5],[.5,.5,1,0]],
    O: [[.3,0,0,.3,0,.7,.3,1,.7,1,1,.7,1,.3,.7,0,.3,0]],
    G: [[1,.85,.7,1,.3,1,0,.75,0,.25,.3,0,1,0,1,.45,.6,.45]],
    U: [[0,1,0,.2,.3,0,.7,0,1,.2,1,1]],
    E: [[1,1,0,1,0,0,1,0],[0,.5,.8,.5]],
    I: [[.5,0,.5,1]],
    A: [[0,0,.5,1,1,0],[.2,.35,.8,.35]],
    S: [[1,1,.2,1,0,.75,.2,.5,.8,.5,1,.25,.8,0,0,0]],
    L: [[0,1,0,0,1,0]],
    K: [[0,0,0,1],[1,1,0,.45,1,0]],
    Y: [[0,1,.5,.5,1,1],[.5,.5,.5,0]],
    F: [[0,0,0,1,1,1],[0,.5,.8,.5]],
    0: [[.3,0,0,.3,0,.7,.3,1,.7,1,1,.7,1,.3,.7,0,.3,0]],
    2: [[0,.8,.3,1,.8,1,1,.75,0,0,1,0]],
    3: [[0,1,1,1,.45,.6,1,.4,.9,.1,.5,0,0,.1]],
    5: [[1,1,0,1,0,.55,.7,.6,1,.35,.8,0,0,0]]
  };
  const texto = (s, u0, u1, y, h, t, d0, d1, c) => {
    const paso = (u1 - u0) / s.length, w = paso * 0.7;
    for (let k = 0; k < s.length; k++) {
      const g = G[s[k]];
      if (!g) continue;
      const o = u0 + k * paso + paso * 0.15;
      for (const l of g) for (let i = 0; i + 3 < l.length; i += 2) {
        let ax = o + l[i] * w, ay = y + l[i + 1] * h, bx = o + l[i + 2] * w, by = y + l[i + 3] * h;
        const L = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
        const ex = (bx - ax) / L * t / 2, ey = (by - ay) / L * t / 2;
        ax -= ex * 0.7; ay -= ey * 0.7; bx += ex * 0.7; by += ey * 0.7;
        const q = [[ax - ey, ay + ex], [bx - ey, by + ex], [bx + ey, by - ex], [ax + ey, ay - ex]];
        const f = q.map(p => P(p[0], p[1], d1));
        cuad(f[0], f[1], f[2], f[3], 'liso', c);
        if (d1 - d0 > 0.03) {
          const b = q.map(p => P(p[0], p[1], d0));
          for (let j = 0; j < 4; j++) {
            const n = (j + 1) % 4;
            cuad(b[j], b[n], f[n], f[j], 'liso', 0xc4c4c0);
          }
        }
      }
    }
  };
  const disco = (u, y, r, d, c) => {
    const n = 16, q = i => P(u + r * Math.cos(i * Math.PI * 2 / n), y + r * Math.sin(i * Math.PI * 2 / n), d);
    for (let i = 0; i < n; i += 2) cuad(P(u, y, d), q(i), q(i + 1), q(i + 2), 'liso', c);
  };

  // ---- solid cores ----
  caja(1.75, 8.75, 0, 5.3, 3.9, 14.1, 'concreto', 0x77756f);
  caja(5.1, 8.75, 0, 4.9, 14.1, 19.2, 'concreto', 0x77756f);

  // ---- main front: grey upper wall ----
  op(XL, XR, 5.4, 7.6, 0, 'liso', GRIS);
  for (const u of [2.45, 5.1, 6.4, 7.7]) op(u, u + 0.015, 5.5, 7.58, 0.008, 'liso', 0x8b887f);

  // glazing in four bays, two tiers
  const bays = [[1.6, 3.3], [3.8, 5.35], [5.35, 7.1], [7.1, 8.9]];
  bays.forEach((b, i) => {
    op(b[0], b[1], 3.0, 5.02, 0, 'vidrio', VID);
    op(b[0], b[1], 0, 3.0, 0, 'vidrio', i === 2 ? 0x2c3538 : 0x414e52);
    ob(b[0], b[1], 2.95, 3.07, 0, 0.09, 'metal', BLANCO);
    ob(b[0], b[1], 0, 0.1, 0, 0.07, 'metal', 0x9da09f);
    const m = (b[0] + b[1]) / 2;
    op(m, m + 0.018, 3.07, 5, 0.01, 'metal', 0x7d8788);
    if (i !== 2) op(m, m + 0.018, 0.1, 2.95, 0.01, 'metal', 0x7d8788);
  });
  for (const u of [1.6, 5.31, 7.06, 8.8]) ob(u, u + 0.09, 0, 5.0, 0, 0.1, 'metal', ALU);
  // sliding entrance
  ob(5.4, 7.06, 2.3, 2.38, 0, 0.06, 'metal', ALU);
  for (const u of [5.75, 6.66]) ob(u, u + 0.05, 0.1, 2.3, 0, 0.05, 'metal', ALU);
  // safety strips
  op(1.7, 3.3, 0.98, 1.06, 0.015, 'liso', 0xd5dad8);
  op(7.15, 8.8, 0.98, 1.06, 0.015, 'liso', 0xd5dad8);

  // green frame
  ob(XL, XR + 0.12, 5.0, 5.5, 0, 0.16, 'liso', VERDE);
  ob(3.3, 3.8, 0, 7.58, 0, 0.18, 'liso', VERDE);

  // posters
  ob(2.2, 2.95, 0.75, 2.1, 0, 0.03, 'liso', ROJO);
  texto('30', 2.27, 2.88, 1.2, 0.36, 0.08, 0.04, 0.04, 0xffffff);
  op(2.3, 2.85, 1.76, 1.86, 0.04, 'liso', 0xf0d34a);
  op(2.3, 2.85, 0.85, 0.95, 0.04, 'liso', 0xffffff);
  ob(4.1, 4.85, 0.55, 1.95, 0, 0.03, 'liso', 0x29443a);
  texto('25', 4.2, 4.75, 1.02, 0.3, 0.065, 0.04, 0.04, 0xffffff);
  op(4.2, 4.75, 1.76, 1.84, 0.04, 'liso', 0xe4e8df);
  op(4.2, 4.75, 0.82, 0.88, 0.04, 'liso', 0xe4e8df);
  op(4.2, 4.75, 0.68, 0.74, 0.04, 'liso', 0xe4e8df);
  ob(4.93, 5.25, 1.8, 1.95, 0, 0.03, 'liso', 0x55b948);
  for (let i = 0; i < 3; i++) ob(4.98, 5.22, 0.85 + i * 0.3, 1.07 + i * 0.3, 0, 0.03, 'liso', 0xf2f2ee);
  ob(7.25, 7.9, 0.55, 1.8, 0, 0.03, 'liso', 0x2389bd);
  texto('30', 7.32, 7.83, 0.85, 0.3, 0.065, 0.04, 0.04, 0xffffff);
  op(7.35, 7.8, 1.45, 1.53, 0.04, 'liso', 0xffffff);
  op(7.35, 7.8, 1.3, 1.38, 0.04, 'liso', 0xffffff);
  ob(8.08, 8.6, 0.55, 1.85, 0, 0.03, 'liso', 0x24452b);
  op(8.16, 8.52, 1.35, 1.65, 0.04, 'liso', 0x8dbb3e);
  op(8.16, 8.52, 0.68, 0.8, 0.04, 'liso', 0xf2f2ee);

  // Cruz Verde sign
  texto('CruzVerde', 4.5, 7.1, 6.22, 0.58, 0.115, 0, 0.13, 0xffffff);
  texto('DROGUERIAS', 4.85, 5.85, 6.9, 0.12, 0.026, 0, 0.05, 0xffffff);
  ob(4.52, 7.12, 5.88, 6.06, 0, 0.13, 'liso', 0xdf9d2b);
  op(4.52, 7.12, 5.96, 5.975, 0.135, 'liso', 0xb87a1c);
  // green cross
  ob(7.7, 8.06, 5.9, 7.0, 0, 0.17, 'liso', 0x21935a);
  ob(7.35, 7.7, 6.27, 6.63, 0, 0.17, 'liso', 0x21935a);
  ob(8.06, 8.41, 6.27, 6.63, 0, 0.17, 'liso', 0x21935a);

  // ---- right side: glazed corner bay, then brick ----
  const zc = F(XR);
  cuad([XR, 5.0, zc], [XR, 5.0, ZG], [XR, ry(XR, ZG), ZG], [XR, ry(XR, zc), zc], 'liso', GRIS);
  pano('der', zc, ZG, 0, 5.0, XR, 'liso', 0x8c928f);
  ventana('der', zc + 0.05, ZG - 0.1, 3.05, 5.0, XR, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  ventana('der', zc + 0.05, ZG - 0.1, 0.1, 2.98, XR, {vidrio: 0x414e52, marco: ALU, nx: 3, ny: 1});
  caja(XR, XR + 0.14, 5.0, 5.5, zc - 0.1, ZG, 'liso', VERDE);
  caja(XR, XR + 0.15, 5.85, 6.95, 2.55, 2.91, 'liso', 0x21935a);
  caja(XR, XR + 0.15, 6.22, 6.58, 2.2, 2.55, 'liso', 0x21935a);
  caja(XR, XR + 0.15, 6.22, 6.58, 2.91, 3.26, 'liso', 0x21935a);
  cuad([XR, 0, ZG], [XR, 0, ZB], [XR, ry(XR, ZB), ZB], [XR, ry(XR, ZG), ZG], 'ladrillo', LADR);
  caja(XR, XR + 0.06, 0, 0.25, ZG, ZB, 'concreto', 0x8f8a80);
  ventana('der', 5.6, 9.5, 4.45, 4.95, XR, {vidrio: 0x39444a, marco: 0xb9bab5, nx: 4, ny: 1});
  ventana('der', 10.3, 14.4, 4.45, 4.95, XR, {vidrio: 0x39444a, marco: 0xb9bab5, nx: 4, ny: 1});

  // ---- back and left walls ----
  const PARED = 0xcbc8be;
  cuad([XM, 0, ZB], [XR, 0, ZB], [XR, ry(XR, ZB), ZB], [XM, ry(XM, ZB), ZB], 'ladrillo', LADR);
  cuad([XM, 0, ZM], [XM, 0, ZB], [XM, ry(XM, ZB), ZB], [XM, ry(XM, ZM), ZM], 'concreto', PARED);
  cuad([XL, 0, ZM], [XM, 0, ZM], [XM, ry(XM, ZM), ZM], [XL, ry(XL, ZM), ZM], 'concreto', PARED);
  cuad([XL, 0, F(XL)], [XL, 0, ZM], [XL, ry(XL, ZM), ZM], [XL, 7.6, F(XL)], 'concreto', PARED);
  ventana('fondo', 5.5, 6.9, 2.9, 3.9, ZB, {vidrio: VID, marco: ALU, nx: 2});
  caja(7.4, 8.3, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x6d7472);
  ventana('fondo', 2.3, 4.1, 3.2, 4.3, ZM, {vidrio: VID, marco: ALU, nx: 3});

  // ---- sloping roof slab with white fascia ----
  const RX0 = 1.3, RXM = 4.93, RX1 = 9.28, E = 0.28;
  const zf = x => F(x) - 0.84;
  const R = (x, z, h) => [x, ry(x, z) + h, z];
  const contorno = [[RX0, zf(RX0)], [RX1, zf(RX1)], [RX1, 19.45], [RXM, 19.45], [RXM, 14.35], [RX0, 14.35]];
  for (const q of [
    [[RX0, zf(RX0)], [RXM, zf(RXM)], [RXM, 14.35], [RX0, 14.35]],
    [[RXM, zf(RXM)], [RX1, zf(RX1)], [RX1, 19.45], [RXM, 19.45]]
  ]) {
    cuad(R(q[0][0], q[0][1], E), R(q[1][0], q[1][1], E), R(q[2][0], q[2][1], E), R(q[3][0], q[3][1], E), 'metal', 0xc9ccca);
    cuad(R(q[0][0], q[0][1], 0), R(q[1][0], q[1][1], 0), R(q[2][0], q[2][1], 0), R(q[3][0], q[3][1], 0), 'liso', 0xd9d9d3);
  }
  for (let i = 0; i < contorno.length; i++) {
    const a = contorno[i], b = contorno[(i + 1) % contorno.length];
    cuad(R(a[0], a[1], 0), R(b[0], b[1], 0), R(b[0], b[1], E), R(a[0], a[1], E), 'liso', 0xf3f3ef);
  }
  // standing seams of the metal roof
  for (let x = 1.9; x < 9.2; x += 0.6) {
    const z1 = x < RXM ? 14.3 : 19.4, z0 = zf(x) + 0.15;
    cuad(R(x, z0, E + 0.012), R(x + 0.05, z0, E + 0.012), R(x + 0.05, z1, E + 0.012), R(x, z1, E + 0.012), 'metal', 0xa5aaa8);
  }

  // ---- narrow white stair volume on the left ----
  const S0 = 0.06, SZ = 6.9, SH = 7.0;
  op(S0, XL, 0, SH, 0, 'liso', BLANCO);
  cuad([S0, 0, F(S0)], [S0, 0, SZ], [S0, SH, SZ], [S0, SH, F(S0)], 'liso', 0xe2e2dd);
  cuad([XL, 5, F(XL)], [XL, 5, SZ], [XL, SH, SZ], [XL, SH, F(XL)], 'liso', BLANCO);
  pano('fondo', S0, XL, 0, SH, SZ, 'liso', 0xdcdcd6);
  cuad([S0, SH, F(S0)], [XL, SH, F(XL)], [XL, SH, SZ], [S0, SH, SZ], 'concreto', 0xa9a8a2);
  ob(S0, XL, 6.92, 7.04, 0, 0.06, 'liso', 0xd8d8d3);
  caja(0.13, XL, 0, 4.5, SZ, ZM, 'concreto', 0xd2d0c8);
  // dark clerestory band
  op(S0, XL, 5.95, 6.4, 0.015, 'vidrio', 0x30363a);
  for (const u of [0.55, 1.05]) op(u, u + 0.03, 5.95, 6.4, 0.025, 'metal', 0x202326);
  ob(S0, XL, 5.9, 5.96, 0, 0.05, 'liso', 0xd2d2cc);
  // small vent and house number
  ob(0.6, 0.74, 4.0, 4.25, 0, 0.05, 'liso', 0x5b4035);
  ob(0.14, 0.3, 2.45, 2.52, 0, 0.02, 'liso', 0x303030);
  // glazed door with Lucky Five graphics
  op(0.42, 1.3, 0.03, 2.12, 0.012, 'vidrio', 0x343c3f);
  ob(0.39, 0.44, 0, 2.15, 0, 0.05, 'metal', 0x6f7573);
  ob(1.28, 1.33, 0, 2.15, 0, 0.05, 'metal', 0x6f7573);
  ob(0.39, 1.33, 2.12, 2.17, 0, 0.05, 'metal', 0x6f7573);
  op(0.44, 1.28, 1.28, 1.54, 0.02, 'liso', 0x15382c);
  texto('LUCKY', 0.46, 0.83, 1.35, 0.11, 0.022, 0.03, 0.03, 0xffffff);
  texto('FIVE', 0.96, 1.26, 1.35, 0.11, 0.022, 0.03, 0.03, 0xffffff);
  cuad(P(0.895, 1.33, 0.03), P(0.945, 1.41, 0.03), P(0.895, 1.5, 0.03), P(0.845, 1.41, 0.03), 'liso', 0x4fb543);
  op(0.98, 1.25, 1.92, 2.05, 0.02, 'liso', 0xf2f2ee);
  disco(0.86, 0.78, 0.37, 0.02, 0xe6efe2);
  disco(0.86, 0.78, 0.34, 0.026, 0x2f9a4e);
  disco(0.86, 0.78, 0.25, 0.032, 0xe6efe2);
  disco(0.86, 0.75, 0.13, 0.038, 0xc8743a);
  op(0.74, 0.98, 0.84, 0.88, 0.044, 'liso', 0x1f7a3b);
  op(0.78, 0.94, 0.88, 1.0, 0.044, 'liso', 0x1f7a3b);
  texto('LUCKYFIVE', 0.53, 1.19, 0.55, 0.1, 0.022, 0.05, 0.05, 0x143d25);
}
