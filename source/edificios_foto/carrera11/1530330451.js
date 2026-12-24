export const medidas = { ancho: 15.7, fondo: 28.7, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdee1, SH = 0xd2d5d9, VI = 0x6f8a8c, VD = 0x46555b, MA = 0xc9cdd0, DK = 0x2b2d30;
  const H = 12, ZL = 1.1, ZM = 0.1, X0 = 0.15, X1 = 15.55, ZB = 28.5;

  // ---------- massing ----------
  caja(X0, X1, 0, H, 2.2, 13, 'liso', W);
  caja(X0, 13.7, 0, H, 13, 20.6, 'liso', W);
  caja(X0, X1, 0, H, 20.6, ZB, 'liso', W);
  caja(5.4, 12, 0, H, ZM, 2.2, 'liso', W);          // projecting centre
  caja(1.25, 5.4, 0, 3.4, ZL, 2.2, 'liso', W);      // left wing, ground floor
  caja(1.25, 5.4, 3.4, H, 1.4, 2.2, 'liso', W2);    // left wing, niche backs
  caja(12, X1, 0, H, ZL, 2.2, 'liso', W);           // right wing

  // ---------- arched niches ----------
  // P(u, y, d): point on a facade, d = depth inwards
  const arco = (P, u0, u1, yb, ytop, yw, d) => {
    const r = (u1 - u0) / 2, c = (u0 + u1) / 2, ys = ytop - r, n = 12;
    cuad(P(u0, yb, 0), P(u0, yb, d), P(u0, ys, d), P(u0, ys, 0), 'liso', SH);
    cuad(P(u1, yb, 0), P(u1, yb, d), P(u1, ys, d), P(u1, ys, 0), 'liso', SH);
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
      const ua = c + r * Math.cos(a), ub = c + r * Math.cos(b);
      const ya = ys + r * Math.sin(a), yc = ys + r * Math.sin(b);
      cuad(P(ua, ya, 0), P(ub, yc, 0), P(ub, yw, 0), P(ua, yw, 0), 'liso', W);
      cuad(P(ua, ya, 0), P(ub, yc, 0), P(ub, yc, d), P(ua, ya, d), 'liso', SH);
    }
  };
  const PF = (u, y, d) => [u, y, ZL + d];
  const nichos = [[1.4, 2.6], [2.78, 3.98], [4.12, 5.3]];
  for (const [a, b] of nichos) arco(PF, a, b, 3.4, 11.5, 11.6, 0.3);
  for (const [a, b] of [[1.25, 1.4], [2.6, 2.78], [3.98, 4.12], [5.3, 5.4]])
    caja(a, b, 3.4, 11.6, ZL, 1.4, 'liso', W);
  caja(1.25, 5.4, 11.6, H, ZL, 1.4, 'liso', W);

  const pisos = [[4.05, 5.6], [6.85, 8.4], [9.55, 10.9]];
  // central niche: windows with solid panels between storeys
  for (const [y0, y1] of pisos)
    ventana('frente', 2.8, 3.96, y0, y1, 1.4, {vidrio: VD, marco: MA, nx: 2, ny: 1});
  for (const [y0, y1] of [[3.4, 4.02], [5.63, 6.82], [8.43, 9.52]])
    caja(2.78, 3.98, y0, y1, 1.24, 1.4, 'liso', W);
  pano('frente', 2.95, 3.4, 7.3, 8.0, 1.32, 'liso', 0xd9c93a); // yellow notice

  // ---------- chamfered left corner ----------
  const L = 1.1 * Math.SQRT2, k = Math.SQRT1_2;
  const PC = (u, y, d) => [X0 + u * k + d * k, y, 2.2 - u * k + d * k];
  const qc = (a, b, y0, y1, d, m, c) => cuad(PC(a, y0, d), PC(b, y0, d), PC(b, y1, d), PC(a, y1, d), m, c);
  const ca = 0.2, cb = L - 0.2;
  qc(0, L, 0, 3.4, 0, 'liso', W);
  qc(0, ca, 3.4, 11.6, 0, 'liso', W);
  qc(cb, L, 3.4, 11.6, 0, 'liso', W);
  qc(0, L, 11.6, H, 0, 'liso', W);
  qc(ca, cb, 3.4, 11.55, 0.15, 'liso', W2);
  arco(PC, ca, cb, 3.4, 11.5, 11.6, 0.15);
  for (const [y0, y1] of pisos) {
    qc(ca + 0.02, cb - 0.02, y0, y1, 0.12, 'metal', MA);
    qc(ca + 0.09, L / 2 - 0.03, y0 + 0.07, y1 - 0.07, 0.09, 'vidrio', VI);
    qc(L / 2 + 0.03, cb - 0.09, y0 + 0.07, y1 - 0.07, 0.09, 'vidrio', VI);
  }
  for (const [y0, y1] of [[3.4, 4.02], [5.63, 6.82], [8.43, 9.52]]) qc(ca, cb, y0, y1, 0.04, 'liso', W);
  qc(0.25, L - 0.25, 0.7, 2.45, -0.03, 'metal', MA);
  qc(0.33, L - 0.33, 0.78, 2.37, -0.05, 'vidrio', VD);
  qc(0.1, L - 0.1, 2.8, 3.2, -0.04, 'liso', 0x2f5a50);
  cuad([X0, H, 2.2], [1.25, H, ZL], [1.25, H, 1.65], [1.25, H, 2.2], 'concreto', 0xb5b3ae);

  // ---------- centre: wide window bands ----------
  pisos.forEach(([y0, y1], i) => {
    const t = i === 2 ? 11.1 : y1 + 0.1;
    ventana('frente', 5.75, 8.55, y0, t, ZM, {vidrio: i === 0 ? 0xa9b0b2 : VI, marco: MA, nx: 3, ny: 1});
    ventana('frente', 8.75, 11.6, y0, t, ZM, {vidrio: i === 0 ? 0xa9b0b2 : VI, marco: MA, nx: 3, ny: 1});
    caja(5.6, 11.75, y0 - 0.14, y0 - 0.02, ZM - 0.12, ZM, 'liso', W2);
    caja(5.6, 11.75, t + 0.02, t + 0.12, ZM - 0.1, ZM, 'liso', W);
  });

  // ---------- right wing ----------
  for (let i = 0; i < 2; i++) {
    const [y0, y1] = pisos[i];
    ventana('frente', 12.35, 13.2, y0, y1, ZL, {vidrio: VI, marco: MA});
    ventana('frente', 13.3, 15.05, y0, y1, ZL, {vidrio: VD, marco: MA, nx: 2, ny: 1});
    caja(12.25, 15.15, y0 - 0.12, y0 - 0.02, ZL - 0.1, ZL, 'liso', W2);
  }
  // top storey: arched surround with half-lowered blind
  caja(12.35, 12.6, 9.4, 11.6, 0.9, ZL, 'liso', W);
  caja(14.8, 15.05, 9.4, 11.6, 0.9, ZL, 'liso', W);
  {
    const r = 1.1, c = 13.7, n = 12, ys = 10.75, h = 0.7;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
      const xa = c + r * Math.cos(a), xb = c + r * Math.cos(b);
      const ya = ys + h * Math.sin(a), yb = ys + h * Math.sin(b);
      cuad([xa, ya, 0.9], [xb, yb, 0.9], [xb, 11.6, 0.9], [xa, 11.6, 0.9], 'liso', W);
      cuad([xa, ya, 0.9], [xb, yb, 0.9], [xb, yb, ZL], [xa, ya, ZL], 'liso', SH);
    }
    caja(12.35, 15.05, 11.6, 11.7, 0.9, ZL, 'liso', W);
    ventana('frente', 12.62, 14.78, 9.55, 10.75, ZL, {vidrio: VD, marco: MA, nx: 2, ny: 1});
    pano('frente', 12.7, 14.7, 10.25, 10.68, 1.02, 'liso', 0xd5d6d4);
  }

  // ---------- ground floor ----------
  caja(1.25, 5.4, 2.65, 3.4, 0.95, ZL, 'liso', W);
  caja(5.4, 12, 2.65, 3.4, -0.08, ZM, 'liso', W);
  caja(12, X1, 2.65, 3.4, 0.95, ZL, 'liso', W);
  caja(1.25, 5.4, 0, 0.12, 1.06, ZL, 'concreto', 0x9a9a98);
  caja(5.4, 12, 0, 0.12, 0.06, ZM, 'concreto', 0x9a9a98);
  caja(12, X1, 0, 0.12, 1.06, ZL, 'concreto', 0x9a9a98);

  const puerta = (a, b, z, vid) => {
    caja(a - 0.08, a, 0, 2.5, z - 0.07, z, 'metal', MA);
    caja(b, b + 0.08, 0, 2.5, z - 0.07, z, 'metal', MA);
    caja(a - 0.08, b + 0.08, 2.5, 2.58, z - 0.07, z, 'metal', MA);
    pano('frente', a, b, 0.05, 2.5, z - 0.02, 'liso', DK);
    pano('frente', a + 0.08, (a + b) / 2 - 0.03, 0.15, 2.4, z - 0.04, 'vidrio', vid);
    pano('frente', (a + b) / 2 + 0.03, b - 0.08, 0.15, 2.4, z - 0.04, 'vidrio', vid);
  };
  // pharmacy
  puerta(1.75, 2.75, ZL, 0x39434a);
  ventana('frente', 3.1, 5.0, 0.6, 2.5, ZL, {vidrio: VD, marco: MA, nx: 3, ny: 1});
  const pc = [0xd8dfe2, 0x6fa7b5, 0xc46a86, 0xe6e2cf, 0x7b9f70];
  rejilla(3.2, 4.9, 0.75, 2.1, 6, 3, (a, b, c, d, i, j) => {
    pano('frente', a, b, c, d, ZL - 0.075, 'liso', pc[(i * 2 + j * 3) % 5]);
  }, {margenX: 0.05, margenY: 0.08});
  aviso('frente', 1.3, 4.65, 2.77, 3.27, 0.92, 'Cruz Verde', {fondo: 0x14703c, tinta: 0xffffff});
  pano('frente', 4.65, 5.35, 2.77, 3.27, 0.92, 'liso', 0xf2f4f2);
  pano('frente', 4.8, 5.2, 2.95, 3.09, 0.9, 'liso', 0x2c9a4b);
  pano('frente', 4.93, 5.07, 2.82, 3.22, 0.89, 'liso', 0x2c9a4b);
  // courier shop
  puerta(5.85, 6.95, ZM, 0x30383d);
  ventana('frente', 7.4, 9.8, 0.6, 2.5, ZM, {vidrio: 0x3c464b, marco: DK, nx: 3, ny: 1});
  pano('frente', 7.5, 9.7, 2.1, 2.4, ZM - 0.08, 'liso', 0xc8313a);
  pano('frente', 8.3, 8.9, 1.1, 1.8, ZM - 0.08, 'liso', 0xe4e1da);
  aviso('frente', 5.55, 9.0, 2.75, 3.3, -0.11, 'Mis Envíos', {fondo: 0xd2323a, tinta: 0xffffff});
  // third shop: red doorway and grilled window
  puerta(10.4, 11.4, ZM, 0x5a2a2a);
  caja(10.25, 10.32, 0, 2.6, ZM - 0.08, ZM, 'metal', 0xa8302f);
  caja(11.48, 11.55, 0, 2.6, ZM - 0.08, ZM, 'metal', 0xa8302f);
  ventana('frente', 12.35, 14.6, 0.6, 2.45, ZL, {vidrio: VD, marco: MA, nx: 2, ny: 1});
  pano('frente', 12.5, 13.3, 1.0, 2.2, ZL - 0.075, 'liso', 0xd9c46a);
  pano('frente', 12.65, 13.1, 1.3, 1.9, ZL - 0.085, 'liso', 0x4a78a8);
  for (let i = 0; i <= 14; i++) {
    const x = 12.42 + i * 0.15;
    caja(x, x + 0.02, 0.6, 2.45, ZL - 0.12, ZL - 0.09, 'metal', 0xb9bcbe);
  }
  for (let j = 0; j < 5; j++) caja(12.35, 14.6, 0.62 + j * 0.445, 0.65 + j * 0.445, ZL - 0.12, ZL, 'metal', 0xb9bcbe);
  // striped sign
  pano('frente', 12.05, 15.45, 2.78, 3.24, 0.93, 'liso', 0xf0c22e);
  for (let i = 0; i < 9; i++) {
    const x = 12.08 + i * 0.37;
    cuad([x, 2.78, 0.915], [x + 0.18, 2.78, 0.915], [x + 0.36, 3.24, 0.915], [x + 0.18, 3.24, 0.915], 'liso', 0xc9302c);
  }
  aviso('frente', 13.15, 14.35, 2.8, 3.22, 0.895, 'Tienda', {fondo: 0xf0c22e, tinta: 0xb3231f});

  // ---------- left side ----------
  for (let i = 0; i < 6; i++) {
    const z = 4.0 + i * 4.1;
    for (const [y0, y1] of pisos) {
      ventana('izq', z, z + 2.0, y0, y1, X0, {vidrio: VI, marco: MA, nx: 2, ny: 1});
      caja(0.06, X0, y0 - 0.12, y0 - 0.02, z - 0.1, z + 2.1, 'liso', W2);
    }
    if (i !== 3) ventana('izq', z, z + 2.0, 0.8, 2.5, X0, {vidrio: VD, marco: MA, nx: 2, ny: 1});
    else {
      pano('izq', z + 0.3, z + 1.6, 0.05, 2.5, X0 - 0.03, 'metal', 0x4a4e52);
      caja(0.02, X0, 2.6, 2.72, z, z + 1.9, 'liso', W2);
    }
  }
  caja(0.05, X0, 3.15, 3.35, 2.3, ZB, 'liso', W2);
  caja(0.05, X0, 11.75, H, 2.3, ZB, 'liso', W2);

  // ---------- back and light well ----------
  rejilla(0.8, 15, 3.4, 11.8, 4, 3, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, ZB, {vidrio: VI, marco: MA, nx: 2, ny: 1});
  }, {margenX: 0.7, margenY: 0.65});
  ventana('fondo', 1.5, 4, 0.9, 2.4, ZB, {vidrio: VD, marco: MA, nx: 2});
  ventana('fondo', 10.8, 13.8, 0.9, 2.4, ZB, {vidrio: VD, marco: MA, nx: 2});
  pano('fondo', 6.6, 8.6, 0.05, 2.5, ZB + 0.03, 'metal', 0x5a5e62);
  for (const [y0, y1] of pisos) {
    ventana('der', 14.2, 16.2, y0, y1, 13.7, {vidrio: VI, marco: MA, nx: 2});
    ventana('der', 17.4, 19.4, y0, y1, 13.7, {vidrio: VI, marco: MA, nx: 2});
  }

  // ---------- roof terrace ----------
  const G = 0xb0aea8;
  techo(X0, X1, 2.2, 13, H + 0.02, 'concreto', G);
  techo(X0, 13.7, 13, 20.6, H + 0.02, 'concreto', G);
  techo(X0, X1, 20.6, ZB, H + 0.02, 'concreto', G);
  techo(5.4, 12, ZM, 2.2, H + 0.02, 'concreto', G);
  // low kerbs / parapets
  caja(1.25, 5.4, H, 12.15, ZL, 1.3, 'liso', W);
  caja(5.4, 12, H, 12.15, ZM, 0.3, 'liso', W);
  caja(12, X1, H, 12.15, ZL, 1.3, 'liso', W);
  caja(X0, 0.35, H, 12.6, 2.2, ZB, 'liso', W);
  caja(15.35, X1, H, 12.8, 1.3, 13, 'liso', W);
  caja(15.35, X1, H, 12.6, 20.6, ZB, 'liso', W);
  caja(13.5, 13.7, H, 12.6, 13, 20.6, 'liso', W);
  caja(0.35, 15.35, H, 12.6, ZB - 0.2, ZB, 'liso', W);
  baranda('frente', 1.3, 5.4, 12.15, 1.2, {alto: 0.75, color: 0x55585a, cada: 0.35});
  baranda('frente', 5.4, 12, 12.15, 0.2, {alto: 0.75, color: 0x55585a, cada: 0.35});
  baranda('frente', 12, 15.5, 12.15, 1.2, {alto: 0.85, color: 0xe4e6e8, cada: 0.2});

  // planters with shrubs along the edge
  const verdes = [0x4c6338, 0x5f7a40, 0x3d5430, 0x74874a, 0x566b3a];
  const maceta = (x, z, i) => {
    const w = 0.62, h = 0.35 + ((i * 7) % 5) * 0.13, c = verdes[(i * 3) % 5];
    caja(x, x + w, H, 12.42, z, z + 0.42, 'liso', i % 3 === 1 ? 0xb98a4e : 0xa65f42);
    caja(x + 0.04, x + w - 0.08, 12.42, 12.42 + h, z + 0.05, z + 0.38, 'concreto', c);
    caja(x + 0.18, x + w - 0.02, 12.42, 12.6 + h, z + 0.12, z + 0.32, 'concreto', verdes[(i * 3 + 1) % 5]);
    cuad([x - 0.05, 12.42, z + 0.1], [x + w, 12.42, z + 0.35], [x + w + 0.08, 12.7 + h, z + 0.4], [x + 0.08, 12.62 + h, z + 0.05], 'concreto', c);
  };
  for (let i = 0; i < 5; i++) maceta(1.5 + i * 0.77, 1.5, i);
  for (let i = 0; i < 8; i++) maceta(5.6 + i * 0.78, 0.5, i + 5);
  // tall corner shrub
  caja(0.6, 1.2, H, 12.45, 2.3, 2.9, 'liso', 0xa65f42);
  caja(0.5, 1.3, 12.45, 13.3, 2.25, 3.0, 'concreto', 0x6d8443);
  caja(0.65, 1.15, 13.3, 13.75, 2.4, 2.85, 'concreto', 0x7f9450);

  // set-back penthouse
  caja(1.4, 14.4, H, 14.2, 4.4, 12.8, 'liso', W);
  caja(1.25, 14.55, 14.2, 14.38, 4.2, 12.95, 'liso', W2);
  techo(1.25, 14.55, 4.2, 12.95, 14.4, 'concreto', G);
  ventana('frente', 1.9, 4.0, 12.3, 13.8, 4.4, {vidrio: VD, marco: MA, nx: 2});
  ventana('frente', 6.2, 9.2, 12.1, 13.8, 4.4, {vidrio: VD, marco: MA, nx: 3});
  ventana('frente', 10.2, 13.6, 12.1, 13.8, 4.4, {vidrio: VD, marco: MA, nx: 3});
  ventana('izq', 6, 9, 12.7, 13.8, 1.4, {vidrio: VI, marco: MA, nx: 2});
  ventana('fondo', 4, 7, 12.6, 13.8, 12.8, {vidrio: VI, marco: MA, nx: 2});
  baranda('frente', 10, 14.5, 14.38, 4.4, {alto: 0.7, color: 0xe4e6e8, cada: 0.25});
  // chimney
  caja(4.6, 5.5, H, 15.4, 4.2, 5.1, 'liso', W);
  caja(4.53, 5.57, 15.4, 15.52, 4.13, 5.17, 'liso', W2);
  // water tank, vents and stair head
  caja(8.6, 9.4, 14.38, 15.2, 6, 6.8, 'metal', 0x8d9296);
  caja(11.6, 12.0, 14.38, 15.4, 6, 6.4, 'metal', 0xa9adb0);
  caja(11.5, 12.1, 15.4, 15.52, 5.9, 6.5, 'metal', 0x8d9296);
  caja(6, 9.5, H, 14.2, 21.5, 25.5, 'liso', W2);
  pano('fondo', 7.2, 8.2, 12.05, 13.95, 25.53, 'metal', 0x5a5e62);
}
