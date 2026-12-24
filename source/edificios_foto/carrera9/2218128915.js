export const medidas = { ancho: 36.9, fondo: 22.8, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc27c58, BR2 = 0xb06a49, AZ = 0x63779a, AZ2 = 0x4d5f80, CR = 0xd8d0c0;
  const GL = 0x5d6b78, GC = 0xb9c4c8, MA = 0xc9ccce, GR = 0x8b8d8c, RF = 0x66716f;
  const S = 2.75, H = 2.7, BZ = 19.85, BT = 21.95, TOP = 22.75, WT = 12.25;
  const F = k => S + H * (k - 1);

  // ---------- upper volumes ----------
  const muro = (x0, x1, z0, z1, parapeto) => {
    caja(x0, x1, S, BZ, z0, z1, 'ladrillo', BR);
    caja(x0, x1, BZ, BT, z0, z1, 'liso', AZ);
    if (parapeto) caja(x0, x1, BT, TOP, z0, z1, 'ladrillo', BR);
  };
  muro(3, 8.9, 0, 1.5, true);
  muro(12.6, 19.8, 0, 1.5, true);
  muro(23.5, 30.9, 0, 1.5, true);
  muro(3, 30.9, 1.5, 2.2, false);
  muro(0.15, 30.9, 2.2, 13, false);
  muro(0.15, 14, 13, 22.6, false);
  // parapets
  caja(0.15, 0.4, BT, TOP, 2.2, 22.6, 'ladrillo', BR);
  caja(30.65, 30.9, BT, TOP, 1.5, 13, 'ladrillo', BR);
  caja(14, 30.65, BT, TOP, 12.75, 13, 'ladrillo', BR);
  caja(13.75, 14, BT, TOP, 12.75, 22.6, 'ladrillo', BR);
  caja(0.4, 13.75, BT, TOP, 22.35, 22.6, 'ladrillo', BR);
  // metal coping along the front
  caja(3, 30.9, TOP, TOP + 0.08, -0.05, 0.3, 'metal', 0x6b5a55);
  // roof surface
  techo(0.4, 30.65, 2.2, 12.75, BT + 0.02, 'concreto', GR);
  techo(0.4, 13.75, 12.75, 22.35, BT + 0.02, 'concreto', GR);

  // low right wing
  caja(30.9, 36.8, S, 11.65, 1.5, 13, 'ladrillo', BR);
  caja(34.6, 36.8, S, WT, 0, 1.5, 'ladrillo', BR);
  caja(30.9, 34.6, F(4), WT, 0, 1.5, 'ladrillo', BR);
  cuad([30.9, F(4) - 0.01, 0], [34.6, F(4) - 0.01, 0], [34.6, F(4) - 0.01, 1.5], [30.9, F(4) - 0.01, 1.5], 'liso', CR);
  caja(36.55, 36.8, 11.65, WT, 1.5, 13, 'ladrillo', BR);
  caja(30.9, 36.55, 11.65, WT, 12.75, 13, 'ladrillo', BR);
  techo(30.9, 36.55, 1.5, 12.75, 11.67, 'concreto', GR);

  // caps over the top balconies
  [[8.9, 12.6], [19.8, 23.5]].forEach(([a, b]) => {
    caja(a, b, F(8), BT, 0, 1.5, 'liso', AZ);
    caja(a, b, BT, TOP, 0, 1.5, 'ladrillo', BR);
    cuad([a, F(8) - 0.01, 0], [b, F(8) - 0.01, 0], [b, F(8) - 0.01, 1.5], [a, F(8) - 0.01, 1.5], 'liso', CR);
  });

  // ---------- ground floor, set back ----------
  caja(0.9, 36.8, 0, S, 2.2, 13, 'ladrillo', BR2);
  caja(0.9, 14, 0, S, 13, 22.6, 'ladrillo', BR2);
  caja(0.9, 12.9, 0, S, 1.1, 2.2, 'ladrillo', BR2);
  caja(16.7, 36.8, 0, S, 1.1, 2.2, 'ladrillo', BR2);
  caja(0.85, 12.9, 0, 0.25, 1.04, 1.1, 'liso', AZ);
  caja(16.7, 36.8, 0, 0.25, 1.04, 1.1, 'liso', AZ);
  caja(0.84, 0.9, 0, 0.25, 1.04, 22.6, 'liso', AZ);
  // soffits
  cuad([0.15, S - 0.01, 0], [36.8, S - 0.01, 0], [36.8, S - 0.01, 2.2], [0.15, S - 0.01, 2.2], 'liso', CR);
  cuad([0.15, S - 0.01, 2.2], [0.9, S - 0.01, 2.2], [0.9, S - 0.01, 22.6], [0.15, S - 0.01, 22.6], 'liso', CR);
  // soldier course at the base of the brick
  [[3, 8.9], [12.6, 19.8], [23.5, 30.9], [34.6, 36.8]].forEach(([a, b]) =>
    caja(a, b, S, S + 0.27, -0.025, 0, 'ladrillo', 0xb9704c));
  // blue columns
  [2.6, 12.3, 16.7, 19.6, 25.0, 30.95, 35.9].forEach(x =>
    caja(x, x + 0.5, 0, S, 0.15, 1.1, 'liso', AZ2));
  [6.4, 12, 17.6, 21.9].forEach(z =>
    caja(0.25, 0.9, 0, S, z, z + 0.5, 'liso', AZ2));
  // ventilation louvres
  const louvre = (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, 1.08, 'metal', 0x4a4d50);
    caja(a, b, y0 - 0.06, y0, 1.02, 1.1, 'metal', MA);
    caja(a, b, y1 - 0.06, y1, 1.02, 1.1, 'metal', MA);
    [a, (a + b) / 2 - 0.03, b - 0.06].forEach(x => caja(x, x + 0.06, y0, y1, 1.02, 1.1, 'metal', MA));
    for (let i = 1; i < 8; i++) {
      const y = y0 + (y1 - y0) * i / 8;
      pano('frente', a, b, y - 0.03, y + 0.02, 1.05, 'metal', 0x9a9da0);
    }
  };
  louvre(9.6, 12.2, 1.75, 2.68);
  louvre(31.5, 34.0, 1.8, 2.68);
  // entrance
  pano('frente', 12.9, 16.7, 0, S, 2.18, 'liso', AZ2);
  ventana('frente', 14.2, 16.4, 0.05, 2.4, 2.17, {vidrio: 0x3e4850, marco: MA, nx: 3, ny: 2});
  caja(12.8, 14, 0, S, 1.05, 2.2, 'liso', AZ2);
  baranda('frente', 14, 16.7, 0, 1.25, {alto: 2.4, color: 0x8e969c, cada: 0.18});
  [14, 15.3, 16.62].forEach(x => caja(x, x + 0.08, 0, 2.5, 1.2, 1.28, 'metal', 0x9aa1a6));
  caja(14, 16.7, 2.42, 2.5, 1.2, 1.28, 'metal', 0x9aa1a6);
  // left side ground strip window
  ventana('izq', 2.2, 6.2, 1.65, 2.45, 0.9, {vidrio: GL, marco: MA, nx: 4});
  ventana('izq', 7.2, 11.7, 1.65, 2.45, 0.9, {vidrio: GL, marco: MA, nx: 4});

  // ---------- front windows ----------
  const vf = (a, b, k) => {
    const y0 = F(k) + 1.4, y1 = F(k) + 2.7;
    ventana('frente', a, b, y0, y1, 0, k === 1
      ? {vidrio: GC, marco: MA, grosor: 0.05, saliente: 0.04, ny: 3}
      : {vidrio: k % 3 === 0 ? 0x8d9ba5 : GL, marco: MA, grosor: 0.05, saliente: 0.04});
    const m = a + (b - a) * 0.79;
    caja(m, m + 0.06, y0, y1, -0.05, 0, 'metal', MA);
    caja(a - 0.03, b + 0.03, y0 - 0.06, y0, -0.06, 0, 'concreto', 0x8a7f78);
  };
  for (let k = 1; k <= 7; k++) {
    ventana('frente', 5.75, 6.7, F(k) + 1.25, F(k) + 2.7, 0,
      {vidrio: k % 2 ? GL : 0x9eabb2, marco: MA, grosor: 0.05, saliente: 0.04});
    vf(14.05, 15.5, k);
    vf(16.8, 18.3, k);
    vf(24.95, 26.45, k);
    vf(27.95, 29.5, k);
  }
  [[25.1, 26.05], [28.1, 29.1]].forEach(([a, b]) =>
    aviso('frente', a, b, F(2) + 1.72, F(2) + 2.35, -0.06, 'SE ARRIENDA 635 4522', {fondo: 0xf2f2f2, tinta: 0xc02a35}));

  // ---------- balconies ----------
  // railing along an oblique segment
  const reja = (p, q, y, posts) => {
    for (let i = 0; i < 5; i++) {
      const yy = y + 0.12 + i * 0.155, h = i === 4 ? 0.06 : 0.025;
      cuad([p[0], yy, p[1]], [q[0], yy, q[1]], [q[0], yy + h, q[1]], [p[0], yy + h, p[1]], 'metal', 0xd0d3d5);
    }
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]), w = 0.04 / L;
    for (let i = 0; i <= posts; i++) {
      const t = (1 - w) * i / posts, u = t + w;
      const a = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
      const b = [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y + 0.8, b[1]], [a[0], y + 0.8, a[1]], 'metal', 0xc3c7ca);
    }
  };
  const faja = (p, q, y0, y1, c) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'liso', c);

  const balcon = (a, b, k) => {
    const y = F(k), t = y + 0.85, top = y + H;
    const A = [a, 0], B = [b - 0.35, -0.6], C = [b, 0];
    caja(a, b, y, y + 0.8, 0, 1.5, 'liso', AZ);
    faja(A, B, y, t, AZ);
    faja(B, C, y, t, AZ2);
    const m = (a + b) / 2;
    cuad([B[0], y + 0.8, B[1]], [b, y + 0.8, 0], [m, y + 0.8, 0], [a, y + 0.8, 0], 'concreto', 0xa39c93);
    cuad([B[0], y, B[1]], [b, y, 0], [m, y, 0], [a, y, 0], 'liso', CR);
    cuad([a, y - 0.005, 0], [b, y - 0.005, 0], [b, y - 0.005, 1.5], [a, y - 0.005, 1.5], 'liso', CR);
    reja(A, B, t, 6);
    reja(B, C, t, 1);
    // slanted glazing: deep on the left, almost at the facade on the right
    const g0 = [a + 0.8, 1.35], g1 = [b - 0.3, 0.2];
    const yb = y + 0.8;
    const dx = g1[0] - g0[0], dz = g1[1] - g0[1], L = Math.hypot(dx, dz);
    const nx = dz / L * 0.04, nz = -dx / L * 0.04;
    cuad([g0[0], yb, g0[1]], [g1[0], yb, g1[1]], [g1[0], top, g1[1]], [g0[0], top, g0[1]], 'vidrio', k === 1 ? 0xa9b5ba : GL);
    const marco = (t0, t1, y0, y1) => {
      const p = [g0[0] + dx * t0 + nx, g0[1] + dz * t0 + nz], q = [g0[0] + dx * t1 + nx, g0[1] + dz * t1 + nz];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], 'metal', MA);
    };
    marco(0, 0.03, yb, top);
    marco(0.38, 0.405, yb, top);
    marco(0.97, 1, yb, top);
    marco(0, 1, top - 0.07, top);
    marco(0, 1, yb, yb + 0.07);
    cuad([a, yb, 1.35], [g0[0], yb, 1.35], [g0[0], top, 1.35], [a, top, 1.35], 'ladrillo', BR2);
    cuad([g1[0], yb, 0.2], [b, yb, 0.2], [b, top, 0.2], [g1[0], top, 0.2], 'ladrillo', BR);
    // small floodlight under the lip
    caja(m - 0.08, m + 0.08, y + 0.6, y + 0.72, -0.48, -0.2, 'metal', 0x2c3036);
  };
  for (let k = 1; k <= 7; k++) {
    balcon(8.9, 12.6, k);
    balcon(19.8, 23.5, k);
    if (k <= 3) balcon(30.9, 34.6, k);
  }
  aviso('frente', 10.5, 12.25, F(1) + 0.9, F(1) + 1.6, -0.62, 'SE VENDE', {fondo: 0xc4303a, tinta: 0xffffff});

  // corner balconies, chamfered
  const P = [[0.1, 2.2], [0.1, 0.55], [0.85, -0.5], [2.35, -0.5], [3, 0]];
  const planta = (y, mat, c) => {
    cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]], [3, y, 0], [3, y, 2.2], mat, c);
    cuad([P[1][0], y, P[1][1]], [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], [P[4][0], y, P[4][1]], mat, c);
  };
  for (let k = 1; k <= 7; k++) {
    const y = F(k);
    for (let i = 0; i < 4; i++) {
      faja(P[i], P[i + 1], y, y + 0.85, i === 2 ? AZ : AZ2);
      reja(P[i], P[i + 1], y + 0.85, i === 3 ? 1 : 3);
    }
    planta(y, 'liso', CR);
    planta(y + 0.8, 'concreto', 0xa39c93);
    // relief on the front panel
    caja(1.0, 2.2, y - 0.02, y + 0.95, -0.58, -0.5, 'liso', AZ);
    caja(1.2, 2.0, y + 0.3, y + 0.36, -0.64, -0.58, 'liso', AZ2);
    caja(1.2, 2.0, y + 0.14, y + 0.2, -0.64, -0.58, 'liso', AZ2);
    caja(1.52, 1.68, y + 0.6, y + 0.72, -0.68, -0.58, 'metal', 0x2c3036);
    ventana('frente', 0.4, 2.55, y + 0.8, y + 2.66, 2.2, {vidrio: k === 1 ? 0x93a4ae : GL, marco: 0xdfe1e1, nx: 3});
  }
  // corner crown
  for (let i = 0; i < 4; i++) {
    faja(P[i], P[i + 1], F(8), F(8) + 0.75, AZ);
    cuad([P[i][0], F(8) + 0.75, P[i][1]], [P[i + 1][0], F(8) + 0.75, P[i + 1][1]],
      [P[i + 1][0], TOP + 0.25, P[i + 1][1]], [P[i][0], TOP + 0.25, P[i][1]], 'ladrillo', BR);
  }
  planta(F(8), 'liso', CR);
  planta(TOP + 0.25, 'concreto', GR);
  cuad([0.1, BT, 2.2], [3, BT, 2.2], [3, TOP + 0.25, 2.2], [0.1, TOP + 0.25, 2.2], 'ladrillo', BR);
  cuad([3, BT, 0], [3, BT, 2.2], [3, TOP + 0.25, 2.2], [3, TOP + 0.25, 0], 'ladrillo', BR);
  caja(1.1, 2.1, F(8) + 0.25, F(8) + 0.33, -0.56, -0.5, 'liso', AZ2);
  caja(1.1, 2.1, F(8) + 0.45, F(8) + 0.53, -0.56, -0.5, 'liso', AZ2);

  // ---------- left side ----------
  caja(0.08, 0.15, F(2) + 1.0, BT, 6.6, 18.6, 'liso', AZ);
  for (let k = 1; k <= 7; k++) {
    const y0 = F(k) + 1.25, y1 = F(k) + 2.7;
    const o = {vidrio: k % 3 === 1 ? 0x93a1aa : GL, marco: MA, grosor: 0.06, saliente: 0.05, nx: 2};
    const pl = k === 1 ? 0.15 : 0.08;
    ventana('izq', 3.6, 5.4, y0, y1, 0.15, o);
    ventana('izq', 7.9, 9.4, y0, y1, pl, o);
    ventana('izq', 11.6, 13.1, y0, y1, pl, o);
    ventana('izq', 15.3, 16.8, y0, y1, pl, o);
    ventana('izq', 19.7, 21.2, y0, y1, 0.15, o);
  }

  // ---------- right side above the low wing, back and courtyard ----------
  for (let k = 1; k <= 7; k++) {
    const y0 = F(k) + 1.4, y1 = F(k) + 2.7;
    const o = {vidrio: GL, marco: MA, grosor: 0.06, saliente: 0.05, nx: 2};
    if (k >= 5) [4, 9].forEach(z => ventana('der', z, z + 1.5, y0, y1, 30.9, o));
    [16, 19.7, 23.4, 27.1].forEach(x => ventana('fondo', x, x + 1.5, y0, y1, 13, o));
    [2, 6.3, 10.6].forEach(x => ventana('fondo', x, x + 1.5, y0, y1, 22.6, o));
    [15.2, 19].forEach(z => ventana('der', z, z + 1.5, y0, y1, 14, o));
    if (k <= 3) ventana('fondo', 33, 34.6, y0, y1, 13, o);
  }
  ventana('fondo', 21, 22.2, 0.05, 2.2, 13, {vidrio: 0x4a555c, marco: MA});

  // ---------- set-back metal roof ----------
  const yb = BT, yt = 24.5;
  const a = [[1.2, 2.3], [29.6, 2.3], [29.6, 12], [1.2, 12]];
  const b = [[3.6, 4.6], [27.2, 4.6], [27.2, 9.6], [3.6, 9.6]];
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([a[i][0], yb, a[i][1]], [a[j][0], yb, a[j][1]], [b[j][0], yt, b[j][1]], [b[i][0], yt, b[i][1]], 'metal', RF);
  }
  techo(3.6, 27.2, 4.6, 9.6, yt, 'metal', 0x737d7b);
  // dormers with glass
  [5, 10.5, 16, 21.5].forEach(x => {
    caja(x, x + 2.2, BT, 23.9, 2.9, 5, 'metal', RF);
    ventana('frente', x + 0.2, x + 2, 22.85, 23.75, 2.9, {vidrio: GL, marco: 0x59635f, nx: 2});
  });
  // roof over the rear left wing
  inclinado(1.2, 13, BT, 21.6, 23.9, 17.5, 'metal', RF);
  inclinado(1.2, 13, 23.9, 17.5, BT, 13.4, 'metal', RF);
  cuad([1.2, BT, 13.4], [1.2, BT, 21.6], [1.2, 23.9, 17.5], [1.2, 22.925, 15.45], 'metal', RF);
  cuad([13, BT, 13.4], [13, BT, 21.6], [13, 23.9, 17.5], [13, 22.925, 15.45], 'metal', RF);
  // lift and stair head
  caja(13.5, 17.5, BT, 25.4, 6, 9.4, 'liso', 0x6d7682);
}
