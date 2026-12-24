export const medidas = { ancho: 38.1, fondo: 17.4, alto: 30.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ST = 0x5d5f64, ST2 = 0x6d6f74, ST3 = 0x505257, DARK = 0x24272c, GL = 0x61758a, GLD = 0x3a4650, ROOF = 0x77777a;
  const Y0 = 4.1, FL = 3.4, YS = 24.5, YP = 27.6, YR = 28.2, YT = 29;
  // chamfered corner frame: u = left to right along the chamfer, d = depth inwards
  const P = (u, d) => [0.3 + 0.678 * u + 0.735 * d, 8.88 - 0.735 * u + 0.678 * d];
  const v = (q, y) => [q[0], y, q[1]];
  const wall = (a, b, y0, y1, m, c) => cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
  const prism = (q, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) wall(q[i], q[(i + 1) % 4], y0, y1, m, c);
    cuad(v(q[0], y1), v(q[1], y1), v(q[2], y1), v(q[3], y1), m, c);
    if (y0 > 0) cuad(v(q[0], y0), v(q[1], y0), v(q[2], y0), v(q[3], y0), m, c);
  };
  const block = (u0, u1, d0, d1, y0, y1, m, c) => prism([P(u0, d0), P(u1, d0), P(u1, d1), P(u0, d1)], y0, y1, m, c);
  // curtain wall: dark backing plus one glass pane per cell, some panes tilted open
  const grid = (F, a0, a1, y0, y1, nx, ny, open, out, col) => {
    const da = (a1 - a0) / nx, dy = (y1 - y0) / ny, g = 0.025;
    for (let i = 0; i < nx; i++) {
      const a = a0 + i * da, b = a + da;
      wall(F(a, 0), F(b, 0), y0, y1, 'liso', 0x1b2026);
      for (let j = 0; j < ny; j++) {
        const lo = y0 + j * dy + g, hi = y0 + (j + 1) * dy - g;
        const o = open.indexOf(i + ',' + j) >= 0 ? out : 0.04;
        cuad(v(F(a + g, o), lo), v(F(b - g, o), lo), v(F(b - g, 0.04), hi), v(F(a + g, 0.04), hi), 'vidrio', col);
      }
    }
  };
  // slate cladding: scattered lighter and darker slabs
  const slate = (F, a0, a1, y0, y1, nx, ny) => {
    const da = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const h = (i * 7 + j * 13 + i * j * 3) % 5;
      if (h > 1) continue;
      wall(F(a0 + i * da, 0.015), F(a0 + (i + 1) * da, 0.015), y0 + j * dy, y0 + (j + 1) * dy, 'concreto', h ? ST2 : ST3);
    }
  };

  // ---------- MASSING ----------
  caja(10.2, 31.65, 0, 3.7, 0.9, 17.35, 'concreto', ST3);
  caja(10.2, 31.65, 3.7, YS, 0.5, 17.35, 'concreto', ST);
  caja(10.2, 31.65, YS, YR, 2.3, 17.35, 'concreto', ST);
  caja(0.5, 10.2, 0, YS, 10.1, 17.35, 'concreto', ST);
  caja(1.9, 10.2, YS, YR, 10.1, 17.35, 'concreto', ST);
  // right stone wing with the garage passage under it
  caja(31.6, 37.95, 3.7, YR, 0.35, 10.95, 'concreto', ST);
  caja(31.6, 33.6, 0, 3.7, 0.35, 10.95, 'concreto', ST);
  caja(37.3, 37.95, 0, 3.7, 0.35, 5.5, 'concreto', ST);
  caja(33.6, 37.95, 0, 3.7, 5.5, 10.95, 'concreto', 0x8a8a88);

  // ---------- CORNER PIERS ----------
  prism([[0.3, 8.88], P(2.2, 0), P(2.2, 1.2), [0.3, 11]], 0, 29.5, 'concreto', ST);
  caja(0.31, 2, 0, 29.45, 10, 11, 'concreto', ST);
  prism([P(9.4, 0), [8.17, 0.35], [11.2, 0.35], P(9.4, 1.2)], 0, 29.5, 'concreto', ST);
  caja(10, 11.2, 0, 29.45, 0.36, 2.4, 'concreto', ST);
  caja(0.31, 1.95, 0, YT, 16.8, 17.35, 'concreto', ST);
  const FC = (u, o) => P(u, -o);
  const FF = (x, o) => [x, 0.35 - o];
  const FL0 = (z, o) => [0.3 - o, z];
  slate(FC, 0, 2.2, 0, 29.4, 2, 32);
  slate(FC, 9.4, 11.6, 0, 29.4, 2, 32);
  slate(FF, 8.2, 11.2, 0, 29.4, 3, 32);
  slate(FL0, 8.9, 11, 0, 29.4, 2, 32);
  slate(FF, 31.6, 32.8, 0, 28.8, 1, 31);

  // ---------- MAIN CURVED CURTAIN WALL ----------
  const X0 = 11.2, X1 = 31.6, NC = 15;
  const zc = x => { const t = (x - 21.4) / 10.2; return 0.35 - 0.4 * (1 - t * t); };
  const FM = (x, o) => [x, zc(x) - o];
  const openMain = ['0,2', '1,2', '3,2', '5,2', '7,2',
    '3,8', '5,8', '7,8', '8,8', '9,8', '10,8', '13,8',
    '0,11', '1,11', '5,11', '7,11', '12,11', '13,11',
    '1,14', '5,14', '7,14',
    '1,17', '2,17', '3,17', '5,17', '6,17', '7,17', '13,17'];
  grid(FM, X0, X1, Y0, YS, NC, 18, openMain, 0.36, GL);
  caja(X0, X1, 3.7, Y0, -0.1, 0.9, 'liso', DARK);
  for (let i = 0; i < NC; i++) {
    const a = X0 + (X1 - X0) * i / NC, b = X0 + (X1 - X0) * (i + 1) / NC;
    const A = FM(a, 0.05), B = FM(b, 0.05), A2 = [a, A[1] + 0.35], B2 = [b, B[1] + 0.35];
    cuad(v(A, YS), v(B, YS), [b, YS, 2.3], [a, YS, 2.3], 'liso', 0x3b3e43);
    cuad(v(A, YP), v(B, YP), [b, YP, 2.3], [a, YP, 2.3], 'liso', 0x33363b);
    cuad(v(A, YR), v(B, YR), [b, YR, 2.3], [a, YR, 2.3], 'liso', ROOF);
    wall(A, B, YP, YT, 'concreto', i % 3 === 1 ? ST2 : ST);
    wall(A2, B2, YR, YT, 'concreto', ST);
    cuad(v(A, YT), v(B, YT), v(B2, YT), v(A2, YT), 'concreto', ST2);
  }
  // recessed top-floor terrace
  ventana('frente', 11.3, 31.5, 24.6, 27.5, 2.3, {vidrio: GLD, marco: DARK, nx: 15, ny: 2});

  // ---------- MAIN GROUND FLOOR: SHOPS ----------
  [[16.9, 17.5], [22.2, 22.8], [27.4, 28.2], [31.35, 31.6]].forEach(q =>
    caja(q[0], q[1], 0, 3.7, 0.3, 0.95, 'liso', 0x36383d));
  caja(X0, X1, 0, 0.15, 0.55, 0.95, 'liso', 0x2c2e32);
  const shops = [
    [11.2, 16.9, 4, 'DUNKIN\'', 0x2a2422, 0xff5a1f, 12.2, 15.9],
    [17.5, 22.2, 4, 'Dermatodo', 0xe9e6e8, 0xd6457f, 18.2, 21.6],
    [22.8, 27.4, 4, 'Centro Óptico Óptimo', 0x15181a, 0xf2f2f2, 23.9, 27.2],
    [28.2, 31.35, 3, 'Portada INMOBILIARIA', 0x15171c, 0xffffff, 29.4, 31.2]
  ];
  shops.forEach(s => {
    ventana('frente', s[0], s[1], 0.15, 2.85, 0.9, {vidrio: 0x3d4549, marco: 0x1c1e21, nx: s[2], ny: 1});
    caja(s[0], s[1], 2.85, 3.7, 0.6, 0.95, 'liso', s[4]);
    aviso('frente', s[6], s[7], 2.93, 3.62, 0.58, s[3], {fondo: s[4], tinta: s[5]});
  });
  // doors: handles and frames
  [14.7, 20.0, 24.9, 30.3].forEach(x => {
    caja(x - 0.05, x + 0.05, 0.15, 2.85, 0.76, 0.92, 'metal', 0x17191c);
    caja(x + 0.12, x + 0.17, 0.8, 1.8, 0.74, 0.9, 'metal', 0xb9bcc0);
  });
  // shop logos
  const dia = (x, y, r, c) => cuad([x - r, y, 0.56], [x, y - r, 0.56], [x + r, y, 0.56], [x, y + r, 0.56], 'liso', c);
  dia(28.65, 3.38, 0.24, 0xd9322e); dia(29.02, 3.42, 0.24, 0xf4c81e); dia(28.9, 3.1, 0.22, 0x2f6fc4);
  dia(23.4, 3.28, 0.3, 0xdfe8e2); dia(23.45, 3.25, 0.18, 0x1f6b4a);
  // round promotion sticker on Dermatodo
  dia(18.1, 1.7, 0.45, 0x3b86cf);
  cuad([17.78, 1.38, 0.57], [18.42, 1.38, 0.57], [18.42, 2.02, 0.57], [17.78, 2.02, 0.57], 'liso', 0x3b86cf);
  caja(17.75, 18.45, 1.35, 2.05, 0.58, 0.92, 'liso', 0x3b86cf);

  // ---------- RIGHT WING ----------
  for (let k = 0; k < 7; k++) {
    const c = 6.5 + FL * k;
    ventana('frente', 32.9, 37.1, c - 1, c + 1, 0.35, {vidrio: GL, marco: 0x23262b, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
    slate(FF, 32.8, 37.9, c + 1.1, c + 2.3, 4, 2);
  }
  [[1, 0], [1, 2], [2, 0], [3, 0], [3, 1], [5, 0], [5, 2]].forEach(q => {
    const c = 6.5 + FL * q[0], a = 32.95 + 1.4 * q[1];
    cuad([a, c - 0.95, 0.08], [a + 1.3, c - 0.95, 0.08], [a + 1.3, c - 0.35, 0.3], [a, c - 0.35, 0.3], 'vidrio', GLD);
  });
  // garage passage
  caja(33.55, 37.35, 3.45, 3.72, 0.33, 5.5, 'liso', 0x3a3c40);
  pano('frente', 33.6, 34.9, 0, 3.45, 5.47, 'liso', 0xd4d5d2);
  pano('frente', 34.9, 37.3, 0, 3.45, 5.47, 'liso', 0x2b2e31);
  for (let i = 0; i <= 8; i++) caja(34.9 + i * 0.29, 34.96 + i * 0.29, 0, 3.4, 5.36, 5.5, 'metal', 0x17191b);
  for (let j = 0; j < 8; j++) caja(34.9, 37.3, 0.2 + j * 0.43, 0.25 + j * 0.43, 5.34, 5.5, 'metal', 0x17191b);
  // right side: mostly blank stone with small rear windows
  for (let k = 1; k < 7; k++) {
    const c = 6.5 + FL * k;
    ventana('der', 7.2, 9.6, c - 0.8, c + 0.8, 37.95, {vidrio: GL, marco: 0x23262b, saliente: 0.03, nx: 2, ny: 1});
  }

  // ---------- LEFT FACADE ----------
  const FI = (z, o) => [0.36 - o, z];
  grid(FI, 11, 16.8, Y0, YS, 5, 18, ['3,4', '1,10', '2,13', '3,14', '1,15', '2,17'], 0.26, GL);
  caja(0.36, 0.6, 3.95, Y0, 11, 16.8, 'liso', DARK);
  caja(0.36, 2, YS - 0.1, YS, 11, 16.8, 'liso', 0x3b3e43);
  caja(0.31, 2, YP, YR, 11, 16.8, 'concreto', ST);
  caja(0.31, 0.65, YR, YT, 11, 16.8, 'concreto', ST);
  ventana('izq', 11.05, 16.75, 24.6, 27.5, 1.9, {vidrio: GLD, marco: DARK, nx: 5, ny: 2});
  // Bolder shop
  caja(0.36, 0.55, 0, 3.15, 11, 14.6, 'liso', 0x1d1e21);
  aviso('izq', 11.3, 14.3, 1.3, 2.7, 0.34, '¡PRÓXIMAMENTE!', {fondo: 0x1d1e21, tinta: 0xf0f0f0});
  ventana('izq', 14.6, 16.8, 0.05, 3.15, 0.5, {vidrio: GLD, marco: 0x1c1e21, nx: 2, ny: 1});
  caja(0.36, 0.55, 3.15, 3.95, 11, 16.8, 'liso', 0x2a2f35);
  aviso('izq', 12.6, 15, 3.2, 3.9, 0.34, 'Bolder', {fondo: 0x2a2f35, tinta: 0xffffff});

  // ---------- CHAMFER: UPPER GLASS BOX ----------
  const U0 = 2.2, U1 = 9.4, SB = 15.7, ST0 = 27.4;
  const FB = (u, o) => P(u, 0.2 - o);
  grid(FB, U0, U1, SB, ST0, 7, 10, ['1,1', '3,1', '3,7', '0,8', '5,9'], 0.24, 0x7488a0);
  block(U0, U1, 0.08, 0.3, SB - 0.15, SB + 0.06, 'liso', DARK);
  block(U0, U1, 0.1, 0.3, 20.3, 20.46, 'liso', DARK);
  block(U0, U1, 0.05, 0.4, ST0, 28.9, 'concreto', ST);
  // soffit of the great void
  cuad(v(P(U0, 0.2), SB), v(P(U1, 0.2), SB), v(P(U1, 4), SB), v(P(U0, 4), SB), 'liso', 0x2c3138);
  // roof of the corner
  cuad([0.3, YR, 8.88], [8.17, YR, 0.35], [8.17, YR, 10.1], [0.3, YR, 10.1], 'liso', ROOF);
  techo(8.17, 10.2, 0.35, 10.1, YR, 'liso', ROOF);

  // ---------- CHAMFER: GREAT VOID ----------
  grid((d, o) => P(U0 + o, d), 1.2, 3.4, 0, SB, 2, 13, [], 0.04, GLD);
  grid((d, o) => P(U1 - o, d), 1.2, 3.4, 0, SB, 2, 13, [], 0.04, GLD);
  block(U0, 3.2, 3.3, 4, 0, SB, 'concreto', ST3);
  block(8.4, U1, 3.3, 4, 0, SB, 'concreto', ST3);
  grid((u, o) => P(u, 3.95 - o), 3.2, 8.4, 0, SB, 5, 13, ['3,9', '4,9'], 0.25, GL);
  block(3.2, 8.4, 3.75, 3.95, 14.9, SB, 'liso', DARK);
  // glazed entrance hall
  grid((u, o) => P(u, 1.3 - o), 2.35, 9.25, 0, 6.5, 5, 3, [], 0.04, 0x55656c);
  cuad(v(P(U0, 1), 6.55), v(P(U1, 1), 6.55), v(P(U1, 3.95), 6.9), v(P(U0, 3.95), 6.9), 'vidrio', 0x6f8086);
  block(U0, U1, 1.0, 1.35, 6.45, 6.6, 'metal', 0x6d7377);
  block(U0, 2.4, 0.95, 1.35, 0, 6.6, 'metal', 0x7d8387);
  block(9.2, U1, 0.95, 1.35, 0, 6.6, 'metal', 0x7d8387);
  for (let i = 1; i < 5; i++) {
    const u = 2.35 + 6.9 * i / 5;
    block(u - 0.03, u + 0.03, 1.12, 1.3, 0, 6.5, 'metal', 0x8d9397);
  }
  // tapered entrance portal
  const C = 5.9, d0 = 0.6, d1 = 1.3, PC = 0x6a6863;
  [-1, 1].forEach(s => {
    const ob = C + s * 1.7, ib = C + s * 1.3, ot = C + s * 1.2, it = C + s * 0.95, h = 4.4;
    cuad(v(P(ob, d0), 0), v(P(ib, d0), 0), v(P(it, d0), h), v(P(ot, d0), h), 'metal', PC);
    cuad(v(P(ob, d0), 0), v(P(ob, d1), 0), v(P(ot, d1), h), v(P(ot, d0), h), 'metal', 0x55534f);
    cuad(v(P(ib, d0), 0), v(P(ib, d1), 0), v(P(it, d1), h), v(P(it, d0), h), 'metal', 0x4b4946);
  });
  block(C - 1.2, C + 1.2, d0, d1, 4.15, 4.42, 'metal', PC);
  block(C - 1.08, C + 1.08, 0.85, 0.95, 2.5, 4.15, 'liso', 0x59666b);
  block(C - 0.03, C + 0.03, 1.1, 1.3, 0, 2.5, 'metal', 0x25282b);

  // block digits
  const SEG = {1: 'bc', 5: 'afgcd', 9: 'abcdfg', 2: 'abged'};
  const digit = (n, u, y, w, h, t, d, c) => {
    const r = {
      a: [0, w, h - t, h], g: [0, w, (h - t) / 2, (h + t) / 2], d: [0, w, 0, t],
      f: [0, t, h / 2, h], e: [0, t, 0, h / 2], b: [w - t, w, h / 2, h], c: [w - t, w, 0, h / 2]
    };
    SEG[n].split('').forEach(s => {
      const q = r[s];
      wall(P(u + q[0], d), P(u + q[1], d), y + q[2], y + q[3], 'liso', c);
    });
  };
  digit(1, C - 0.6, 3.36, 0.4, 0.68, 0.13, 0.84, 0xdfe6e6);
  digit(5, C + 0.08, 3.36, 0.42, 0.68, 0.13, 0.84, 0xdfe6e6);
  digit(9, C - 0.5, 2.58, 0.42, 0.68, 0.13, 0.84, 0xdfe6e6);
  digit(2, C + 0.08, 2.58, 0.42, 0.68, 0.13, 0.84, 0xdfe6e6);
  // big 15 92 numerals in front of a low planter
  block(2.6, 6.7, 0.16, 0.55, 0, 0.25, 'concreto', 0xa3a4a2);
  block(2.7, 6.6, 0.3, 0.52, 0.25, 1.3, 'liso', 0x4c6a2c);
  [[1, 2.5], [5, 3.6], [9, 4.75], [2, 5.7]].forEach(q => digit(q[0], q[1], 0.2, 0.78, 1.1, 0.22, 0.2, 0xd9dadb));

  // ---------- BACK ----------
  for (let k = 0; k < 7; k++) {
    const c = 6.5 + FL * k;
    for (let i = 0; i < 7; i++) {
      const a = 2.6 + i * 4.1;
      ventana('fondo', a, a + 2.8, c - 0.8, c + 0.8, 17.35, {vidrio: GL, marco: 0x23262b, saliente: 0.04, nx: 2, ny: 1});
    }
    ventana('fondo', 33.2, 36.6, c - 0.8, c + 0.8, 10.95, {vidrio: GL, marco: 0x23262b, saliente: 0.04, nx: 2, ny: 1});
  }

  // ---------- ROOF ----------
  techo(1.95, 31.6, 11, 17.05, YR + 0.02, 'liso', ROOF);
  techo(11.2, 31.6, 2.3, 11, YR + 0.02, 'liso', ROOF);
  techo(31.6, 37.65, 0.65, 10.65, YR + 0.02, 'liso', ROOF);
  caja(1.9, 31.65, YR, YT, 17.05, 17.35, 'concreto', ST);
  caja(31.35, 31.65, YR, YT, 10.95, 17.05, 'concreto', ST);
  caja(31.6, 37.95, YR, YT, 0.35, 0.65, 'concreto', ST);
  caja(37.65, 37.95, YR, YT, 0.65, 10.95, 'concreto', ST);
  caja(31.35, 37.65, YR, YT, 10.65, 10.95, 'concreto', ST);
  caja(18, 25, YR, 30.5, 8.5, 14, 'concreto', 0x6a6b6e);
  caja(17.9, 25.1, 30.4, 30.6, 8.4, 14.1, 'liso', 0x55575b);
  caja(27, 29, YR, 29.3, 9.5, 11.5, 'metal', 0x9a9da0);
}
