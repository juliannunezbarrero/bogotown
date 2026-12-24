export const medidas = { ancho: 124.7, fondo: 54.2, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, GRIS = 0x555a61, GRISOSC = 0x3a3d42, NEGRO = 0x1c1d20;
  const ROJO = 0xb3262b, TOLDO = 0xc93a42, BEIGE = 0x8f8b80, TECHO = 0x8b8d8e, VID = 0x26313a;

  // ---------- oblique frame of the right wing: u along its front, w inwards ----------
  const F = (u, y, w) => [92.7 + u * 0.9672 + w * 0.254, y, 4.7 - u * 0.254 + w * 0.9672];
  const obox = (u0, u1, y0, y1, w0, w1, m, c) => {
    cuad(F(u0, y0, w0), F(u1, y0, w0), F(u1, y1, w0), F(u0, y1, w0), m, c);
    cuad(F(u1, y0, w1), F(u0, y0, w1), F(u0, y1, w1), F(u1, y1, w1), m, c);
    cuad(F(u0, y0, w1), F(u0, y0, w0), F(u0, y1, w0), F(u0, y1, w1), m, c);
    cuad(F(u1, y0, w0), F(u1, y0, w1), F(u1, y1, w1), F(u1, y1, w0), m, c);
    cuad(F(u0, y1, w0), F(u1, y1, w0), F(u1, y1, w1), F(u0, y1, w1), m, c);
    cuad(F(u0, y0, w0), F(u0, y0, w1), F(u1, y0, w1), F(u1, y0, w0), m, c);
  };
  const G = {
    A: [[0,0,0,3],[0,3,1,4],[1,4,2,3],[2,3,2,0],[0,2,2,2]],
    V: [[0,4,1,0],[1,0,2,4]],
    L: [[0,4,0,0],[0,0,2,0]],
    T: [[0,4,2,4],[1,4,1,0]],
    R: [[0,0,0,4],[0,4,2,4],[2,4,2,2],[2,2,0,2],[1,2,2,0]],
    C: [[2,4,0,4],[0,4,0,0],[0,0,2,0]],
    O: [[2,4,0,4],[0,4,0,0],[0,0,2,0],[2,0,2,4]],
    M: [[0,0,0,4],[0,4,1,2],[1,2,2,4],[2,4,2,0]],
    E: [[2,4,0,4],[0,4,0,0],[0,0,2,0],[0,2,1.6,2]],
    I: [[1,0,1,4]],
    N: [[0,0,0,4],[0,4,2,0],[2,0,2,4]],
    U: [[0,4,0,0],[0,0,2,0],[2,0,2,4]],
    S: [[2,4,0,4],[0,4,0,2],[0,2,2,2],[2,2,2,0],[2,0,0,0]],
    H: [[0,0,0,4],[2,0,2,4],[0,2,2,2]],
    '2': [[0,4,2,4],[2,4,2,2],[2,2,0,2],[0,2,0,0],[0,0,2,0]],
    '4': [[0,4,0,2],[0,2,2,2],[2,4,2,0]],
    '0': [[2,4,0,4],[0,4,0,0],[0,0,2,0],[2,0,2,4]]
  };
  const letrero = (txt, u0, u1, y0, y1, w, color, g) => {
    const paso = (u1 - u0) / txt.length, an = paso * 0.68;
    for (let i = 0; i < txt.length; i++) {
      const segs = G[txt[i]];
      if (!segs) continue;
      const b = u0 + i * paso + paso * 0.16;
      for (const s of segs) {
        const ax = b + s[0] * an / 2, ay = y0 + s[1] * (y1 - y0) / 4;
        const bx = b + s[2] * an / 2, by = y0 + s[3] * (y1 - y0) / 4;
        const l = Math.hypot(bx - ax, by - ay);
        const dx = (bx - ax) / l * g / 2, dy = (by - ay) / l * g / 2;
        cuad(F(ax - dx + dy, ay - dy - dx, w), F(bx + dx + dy, by + dy - dx, w),
             F(bx + dx - dy, by + dy + dx, w), F(ax - dx - dy, ay - dy + dx, w), 'liso', color);
      }
    }
  };

  // ---------- RIGHT WING: Valtra / Tractocomercial ----------
  obox(0.95, 15.45, 0, 3.5, 1.0, 32, 'liso', BLANCO);
  obox(16.75, 18.3, 0, 3.5, 1.0, 32, 'liso', BLANCO);
  obox(15.45, 16.75, 0, 3.5, 3.2, 31.9, 'liso', 0x24221f);
  obox(0.05, 18.3, 3.5, 5.1, 0.4, 32, 'metal', GRIS);
  cuad(F(0.35, 5.12, 0.7), F(18, 5.12, 0.7), F(18, 5.12, 31.7), F(0.35, 5.12, 31.7), 'metal', TECHO);
  for (let i = 1; i < 30; i++) { // fascia panel joints
    const u = 0.05 + i * 18.25 / 30;
    obox(u - 0.012, u + 0.012, 3.52, 5.08, 0.385, 0.42, 'metal', 0x474c53);
  }
  obox(0.05, 18.3, 5.02, 5.14, 0.36, 0.6, 'metal', 0x6c7178);

  const vitrina = (us, y0, y1, trans, marco) => {
    const a = us[0], b = us[us.length - 1];
    obox(a, b, y0, y1, 0.95, 1.02, 'vidrio', VID);
    for (const u of us) obox(u - 0.04, u + 0.04, y0, y1, 0.87, 1.02, 'metal', marco);
    for (const y of [y0 + 0.03, y1 - 0.03].concat(trans)) obox(a, b, y - 0.035, y + 0.035, 0.88, 1.02, 'metal', marco);
  };
  vitrina([1.28, 2.57, 4.19, 5.6, 7.12], 0.35, 3.48, [2.95], 0xd8d8d6);
  obox(1.32, 7.08, 1.05, 1.25, 0.93, 0.96, 'liso', 0x7f8a8e);
  // white entrance portal
  obox(7.2, 7.65, 0, 3.5, 0.65, 1.05, 'liso', 0xe6e6e4);
  obox(9.55, 10.05, 0, 3.5, 0.65, 1.05, 'liso', 0xe6e6e4);
  obox(7.65, 9.55, 3.0, 3.5, 0.65, 1.05, 'liso', 0xe6e6e4);
  vitrina([7.68, 8.6, 9.52], 0.1, 3.0, [2.7], 0xb9bbbb);
  // display windows with printed vinyl
  vitrina([10.1, 11.8, 13.6, 15.35], 0.35, 3.48, [3.0], 0xd8d8d6);
  const vin = [[10.16, 11.74], [11.86, 13.54], [13.66, 15.29]];
  vin.forEach((v, i) => {
    obox(v[0], v[1], 1.75, 2.94, 0.925, 0.95, 'liso', 0x4d79a8);
    obox(v[0], v[1], 0.42, 0.85, 0.925, 0.95, 'liso', 0x77735a);
    obox(v[0], v[1], 0.85, 1.75, 0.925, 0.95, 'liso', i === 0 ? 0x596b45 : 0x5c5a3f);
  });
  obox(12.0, 13.4, 1.25, 1.8, 0.905, 0.93, 'liso', 0xd29a26);
  obox(12.7, 13.3, 1.8, 2.4, 0.905, 0.93, 'liso', 0x2a2c2c);
  obox(13.8, 14.9, 1.5, 2.1, 0.905, 0.93, 'liso', 0xd29a26);
  obox(12.0, 13.45, 3.04, 3.42, 0.86, 0.95, 'liso', ROJO);
  letrero('VALTRA', 12.12, 13.33, 3.13, 3.34, 0.85, 0xf2f2f2, 0.045);
  // workshop doorway frame and white door
  obox(15.38, 15.48, 0, 3.5, 0.9, 1.1, 'metal', 0xbfc0c0);
  obox(16.72, 16.82, 0, 3.5, 0.9, 1.1, 'metal', 0xbfc0c0);
  obox(16.88, 18.0, 0.05, 3.05, 0.93, 1.02, 'metal', 0xc9cccd);
  obox(16.95, 17.93, 0.9, 2.95, 0.9, 0.94, 'liso', 0xd9dadb);
  for (let i = 0; i < 4; i++) {
    cuad(F(17.1 + i * 0.12, 2.0 - i * 0.17, 0.89), F(17.75, 2.2 - i * 0.2, 0.89),
         F(17.75, 2.08 - i * 0.2, 0.89), F(17.15 + i * 0.12, 1.88 - i * 0.17, 0.89), 'liso', 0xcf6f86);
  }
  // fascia signs
  obox(1.42, 3.56, 3.7, 4.78, 0.2, 0.42, 'liso', ROJO);
  letrero('VALTRA', 1.58, 3.42, 4.03, 4.48, 0.18, 0xf4f4f4, 0.09);
  letrero('TRACTOCOMERCIAL', 10.6, 14.2, 4.17, 4.6, 0.37, 0xf0f0f0, 0.055);
  obox(15.8, 18.05, 3.62, 5.12, 0.25, 0.42, 'liso', 0xa3a7a9);
  letrero('MONTALLANTAS', 15.88, 17.97, 4.68, 5.0, 0.235, 0xf5f5f5, 0.04);
  letrero('AUTOMATICO', 15.88, 17.97, 4.21, 4.53, 0.235, 0xf5f5f5, 0.045);
  letrero('24 HORAS', 16.1, 17.75, 3.74, 4.06, 0.235, 0xf5f5f5, 0.045);
  // left flank of the wing (towards the service station)
  for (let i = 0; i < 6; i++) {
    const a = 1.4 + i * 4.1, b = a + 3.6;
    obox(0.9, 0.97, 0.35, 3.3, a, b, 'vidrio', VID);
    for (let k = 0; k <= 3; k++) {
      const w = a + k * 1.2;
      obox(0.84, 0.97, 0.35, 3.3, w - 0.035, w + 0.035, 'metal', 0xd0d1d0);
    }
    obox(0.84, 0.97, 2.85, 2.92, a, b, 'metal', 0xd0d1d0);
    obox(0.84, 0.97, 0.3, 0.38, a, b, 'metal', 0xd0d1d0);
  }
  // rooftop units
  obox(5, 6.4, 5.1, 5.9, 12, 13.2, 'metal', 0xa9acad);
  obox(11, 12.4, 5.1, 5.9, 18, 19.2, 'metal', 0xa9acad);

  // ---------- REAR RIGHT BLOCK (behind the wing) ----------
  const q = [[99.4, 30.95], [118.4, 30.95], [124.35, 54.1], [99.4, 54.1]];
  for (let i = 0; i < 4; i++) {
    const a = q[i], b = q[(i + 1) % 4];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 4.7, b[1]], [a[0], 4.7, a[1]], 'concreto', 0xc4c4c0);
  }
  cuad([q[0][0], 4.7, q[0][1]], [q[1][0], 4.7, q[1][1]], [q[2][0], 4.7, q[2][1]], [q[3][0], 4.7, q[3][1]], 'metal', TECHO);

  // ---------- GREY COMMERCIAL BLOCK ----------
  caja(72, 99.4, 0, 3.3, 32.3, 54.1, 'liso', 0xb9b9b5);
  caja(72, 99.45, 3.3, 4.7, 30.85, 54.1, 'metal', GRIS);
  techo(72.3, 99.2, 31.2, 53.8, 4.72, 'metal', 0xb4b7b8);
  caja(72, 99.45, 4.62, 4.78, 30.8, 31.1, 'metal', 0xc9cccd);
  for (let i = 0; i <= 6; i++) {
    const x = 72.05 + i * 4.5;
    caja(x, x + 0.32, 0, 3.3, 30.95, 31.3, 'liso', 0x75797d);
  }
  rejilla(72.2, 99.2, 0, 3.2, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.2, a1 - 0.2, 0.2, 3.1, 32.3, {vidrio: VID, marco: GRISOSC, nx: 3, ny: 2});
  });
  caja(72.35, 73.75, 3.5, 4.5, 30.74, 30.9, 'liso', ROJO);
  aviso('frente', 72.4, 73.7, 3.6, 4.4, 30.72, 'altoque', {fondo: ROJO, tinta: 0xffffff});
  for (let i = 0; i < 4; i++) caja(76 + i * 6, 77.4 + i * 6, 4.7, 5.4, 40, 41.2, 'metal', 0xa9acad);

  // ---------- ALTOQUE SHOP ----------
  caja(56.35, 72, 0, 4.5, 31.3, 54.1, 'concreto', BEIGE);
  caja(56.32, 72.05, 3.8, 4.9, 31.05, 40, 'liso', ROJO);
  techo(56.6, 71.8, 31.4, 39.8, 4.92, 'metal', 0xc3c5c5);
  caja(56.32, 72.05, 4.82, 4.98, 31.0, 31.3, 'metal', 0x8f2226);
  inclinado(60, 71, 4.92, 33, 5.5, 38, 'metal', 0xd2d4d4);
  caja(60, 71, 4.9, 5.5, 38, 38.15, 'metal', 0xb7baba);
  cuad([60, 4.9, 33], [60, 4.9, 38], [60, 5.5, 38], [60, 4.93, 33], 'metal', 0xb7baba);
  cuad([71, 4.9, 33], [71, 4.9, 38], [71, 5.5, 38], [71, 4.93, 33], 'metal', 0xb7baba);
  caja(56.35, 58.1, 0, 3.8, 31.05, 31.35, 'concreto', 0x77756e);
  // awning
  inclinado(58.2, 71.9, 2.65, 30.25, 3.85, 31.04, 'liso', TOLDO);
  cuad([58.2, 2.65, 30.25], [71.9, 2.65, 30.25], [71.9, 3.84, 31.03], [58.2, 3.84, 31.03], 'liso', TOLDO);
  caja(58.2, 71.9, 2.35, 2.66, 30.23, 30.28, 'liso', 0xa82a31);
  for (const x of [58.2, 71.9]) {
    cuad([x, 2.4, 30.25], [x, 2.4, 31.3], [x, 3.85, 31.3], [x, 2.65, 30.25], 'liso', 0xa82a31);
  }
  for (let i = 1; i < 6; i++) {
    const x = 58.2 + i * 13.7 / 6;
    cuad([x - 0.02, 2.66, 30.23], [x + 0.02, 2.66, 30.23], [x + 0.02, 3.86, 31.02], [x - 0.02, 3.86, 31.02], 'liso', 0xa32931);
  }
  // shopfront
  rejilla(58.3, 71.8, 0.5, 3.1, 5, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.06, a1 - 0.06, i === 2 ? 0.05 : y0, y1, 31.3, {vidrio: VID, marco: 0x8f2226, nx: 2});
  });
  // side wall with mural
  aviso('izq', 31.6, 36.3, 0.3, 2.8, 56.3, 'Aquí encuentras aroma de cambio que sabe a casa', {fondo: 0xe9ebea, tinta: 0xc23a30});
  pano('izq', 31.6, 33.0, 2.3, 2.8, 56.28, 'liso', 0xe08a3c);
  pano('izq', 33.0, 34.6, 2.45, 2.8, 56.28, 'liso', 0x6fb3a8);
  pano('izq', 34.6, 36.3, 2.3, 2.8, 56.28, 'liso', 0xd9574a);
  ventana('izq', 33.6, 34.3, 3.05, 3.6, 56.35, {vidrio: VID, marco: GRISOSC});

  // ---------- LONG WHITE BUILDING ----------
  caja(5.0, 21.15, 0, 3.05, 37.6, 47.2, 'liso', 0xc9c9c6);
  caja(21.15, 46, 0, 3.05, 38.4, 47.5, 'liso', 0x5a5b5d);
  caja(46, 56.35, 0, 3.05, 37.3, 48.2, 'liso', BLANCO);
  caja(5.0, 21.15, 3.05, 5.0, 36.05, 47.2, 'liso', BLANCO);
  caja(21.15, 56.35, 3.05, 5.0, 37.0, 47.55, 'liso', BLANCO);
  caja(48.9, 56.35, 0, 4.4, 47.5, 54.1, 'concreto', 0xbdbdb8);
  techo(49.1, 56.3, 47.7, 53.9, 4.42, 'metal', TECHO);
  // dark eave
  caja(5.0, 21.15, 4.93, 5.1, 35.98, 36.3, 'metal', GRISOSC);
  caja(21.15, 56.35, 4.93, 5.1, 36.95, 37.3, 'metal', GRISOSC);
  // low-pitched metal roof
  inclinado(5.0, 56.3, 5.02, 37.3, 5.75, 42.2, 'metal', TECHO);
  cuad([5.0, 5.75, 42.2], [56.3, 5.75, 42.2], [56.3, 5.02, 47.2], [5.0, 5.02, 47.2], 'metal', TECHO);
  for (const x of [5.0, 56.3]) {
    cuad([x, 5.0, 37.3], [x, 5.0, 42.2], [x, 5.0, 47.2], [x, 5.75, 42.2], 'liso', BLANCO);
  }
  for (let i = 0; i < 8; i++) { // translucent roof sheets
    const x = 10 + i * 5.6;
    inclinado(x, x + 0.9, 5.17, 38.2, 5.69, 41.7, 'liso', 0xc8d0d2);
  }
  // blue water tanks
  for (const x of [6.0, 8.0]) {
    caja(x, x + 1.7, 4.98, 6.2, 36.6, 38.2, 'liso', 0x2b63a5);
    caja(x + 0.3, x + 1.4, 6.2, 6.38, 36.9, 37.9, 'liso', 0x23548d);
  }
  // porch columns
  for (const x of [5.0, 10.3, 15.6, 20.75]) caja(x, x + 0.35, 0, 3.05, 36.1, 36.45, 'liso', 0xb8b8b5);
  for (const x of [21.3, 27, 32.6, 38.2, 43.7]) caja(x, x + 0.3, 0, 3.05, 37.1, 37.4, 'metal', GRISOSC);
  // shopfronts
  rejilla(5.2, 21, 0, 3, 3, 1, (a0, a1) => {
    ventana('frente', a0 + 0.3, a1 - 0.3, 0.3, 2.85, 37.6, {vidrio: VID, marco: 0x8d9092, nx: 3, ny: 2});
  });
  rejilla(21.4, 45.8, 0, 3, 5, 1, (a0, a1) => {
    ventana('frente', a0 + 0.15, a1 - 0.15, 0.1, 2.95, 38.4, {vidrio: 0x1d252c, marco: NEGRO, nx: 4});
  });
  rejilla(46.4, 56.0, 0, 3, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0 + 0.15, a1 - 0.15, i === 1 ? 0.1 : 1.2, 2.85, 37.3, {vidrio: 0x35434b, marco: 0xe4e4e2, nx: 3});
  });
  // black brand sign and RS sign
  caja(27, 43.7, 3.12, 4.72, 36.86, 37.05, 'liso', NEGRO);
  aviso('frente', 35.2, 43.4, 3.45, 4.35, 36.84, 'SHAPING YOUR DREAMS', {fondo: NEGRO, tinta: 0xe8e8e8});
  for (let i = 0; i < 8; i++) { // swoosh emblem
    const a = Math.PI * (0.1 + i * 0.1), b = Math.PI * (0.1 + (i + 1) * 0.1);
    const pt = (t, r) => [29.8 + Math.cos(t) * r * 1.6, 3.5 + Math.sin(t) * r, 36.84];
    cuad(pt(a, 0.78), pt(b, 0.78), pt(b, 0.98), pt(a, 0.98), 'liso', i < 4 ? 0xc9502b : 0xb9bcbe);
  }
  caja(43.7, 46, 3.12, 4.82, 36.84, 37.05, 'liso', 0x1f4f9c);
  aviso('frente', 43.85, 45.85, 3.5, 4.5, 36.8, 'RS', {fondo: 0x1f4f9c, tinta: 0xffffff});
  cuad([44.6, 3.13, 36.82], [46, 3.13, 36.82], [46, 3.5, 36.82], [44.9, 3.5, 36.82], 'liso', 0xd0282e);
  cuad([45.2, 4.5, 36.82], [46, 4.5, 36.82], [46, 4.81, 36.82], [45.5, 4.81, 36.82], 'liso', 0xd0282e);
  // left end wall and rear windows
  ventana('izq', 39.5, 41.5, 1.2, 2.6, 5.0, {vidrio: VID, marco: 0x8d9092, nx: 2});
  ventana('izq', 43.5, 45.5, 1.2, 2.6, 5.0, {vidrio: VID, marco: 0x8d9092, nx: 2});
  rejilla(22, 48, 3.3, 4.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1, a1 - 1, y0, y1, 47.55, {vidrio: VID, marco: 0x8d9092, nx: 2});
  });

  // ---------- REAR SERVICE STRIP ----------
  caja(0.15, 48.95, 0, 2.9, 51.3, 54.1, 'concreto', 0xb3b2ac);
  techo(0.3, 48.8, 51.45, 53.95, 2.93, 'metal', TECHO);
  rejilla(1, 48, 0, 2.9, 8, 1, (a0, a1) => {
    ventana('frente', a0 + 1.8, a1 - 1.8, 1.2, 2.3, 51.3, {vidrio: VID, marco: 0x8d9092, nx: 2});
  });
  // high windows along the back of the main blocks
  rejilla(58, 122, 2.6, 3.6, 12, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 1.4, a1 - 1.4, y0, y1, 54.1, {vidrio: VID, marco: 0x8d9092, nx: 2});
  });
}
