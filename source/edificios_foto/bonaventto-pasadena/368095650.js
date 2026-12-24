export const medidas = { ancho: 26.7, fondo: 30.8, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdcd8, YEL = 0xb39a45, WOOD = 0x6b4128, DARKW = 0x4a2d1e;
  const GL = 0x39434a, CUR = 0x868d8b, ROOF = 0x69645f, TILE = 0xb5694a, TILE2 = 0x8c4a34, IRON = 0x2a2523;
  const ZU = 3.7, ZL = 4.3, ZB = 16.35, ZR = 3.2;

  // ---------- helpers ----------
  const P = (c, u, y, p, o) => c === 'frente' ? [u, y, p - o] : c === 'fondo' ? [u, y, p + o]
    : c === 'der' ? [p + o, y, u] : [p - o, y, u];
  const box = (c, a0, a1, y0, y1, p, o, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - o, p + 0.02, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + o, mat, col);
    else if (c === 'der') caja(p - 0.02, p + o, y0, y1, a0, a1, mat, col);
    else caja(p - o, p + 0.02, y0, y1, a0, a1, mat, col);
  };
  // wooden window with narrow casements at the sides ('l', 'r', 'lr' or '')
  const win = (c, a0, a1, y0, y1, p, cas, nx, vid) => {
    const w = Math.min(0.45, (a1 - a0) * 0.27);
    let b0 = a0, b1 = a1;
    if (cas.indexOf('l') >= 0) {
      ventana(c, a0, a0 + w, y0, y1, p, {vidrio: vid, marco: WOOD, grosor: 0.06, nx: 2, ny: 4});
      b0 = a0 + w;
    }
    if (cas.indexOf('r') >= 0) {
      ventana(c, a1 - w, a1, y0, y1, p, {vidrio: vid, marco: WOOD, grosor: 0.06, nx: 2, ny: 4});
      b1 = a1 - w;
    }
    ventana(c, b0, b1, y0, y1, p, {vidrio: vid, marco: WOOD, grosor: 0.07, nx: nx, ny: 1});
    box(c, a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, p, 0.1, 'liso', DARKW);
  };
  // diagonal security lattice in front of a window
  const lattice = (c, a0, a1, y0, y1, p, s, col) => {
    const L = a1 - a0, H = y1 - y0, t = 0.018;
    for (let k = s / 2; k < L + H; k += s) {
      const u0 = Math.max(0, k - H), u1 = Math.min(L, k);
      if (u1 - u0 < 0.08) continue;
      const v0 = k - u0, v1 = k - u1;
      cuad(P(c, a0 + u0, y0 + v0 - t, p, 0.055), P(c, a0 + u1, y0 + v1, p, 0.055),
           P(c, a0 + u1, y0 + v1 + t, p, 0.055), P(c, a0 + u0, y0 + v0, p, 0.055), 'metal', col);
      cuad(P(c, a1 - u0, y0 + v0 - t, p, 0.055), P(c, a1 - u1, y0 + v1, p, 0.055),
           P(c, a1 - u1, y0 + v1 + t, p, 0.055), P(c, a1 - u0, y0 + v0, p, 0.055), 'metal', col);
    }
  };
  const bars = (c, a0, a1, y0, y1, p, s, col) => {
    for (let u = a0 + s; u < a1 - 0.03; u += s) pano(c, u - 0.012, u + 0.012, y0, y1,
      (c === 'der' || c === 'fondo') ? p + 0.055 : p - 0.055, 'metal', col);
  };

  // ---------- main wing massing (split level) ----------
  caja(0.5, 12.1, 0, 3.2, ZL, ZB, 'concreto', W);
  caja(0.2, 12.1, 3.2, 5.98, ZU, ZB, 'concreto', W);
  caja(12.1, 26.0, 0, 5.2, ZL, ZB, 'concreto', W);
  caja(12.1, 26.5, 5.2, 8.2, ZU, ZB, 'concreto', W);
  caja(24.0, 26.7, 0, 8.2, 16.0, 16.4, 'concreto', W);

  // ---------- double gable roof ----------
  const R = [[0, 6.4], [9, 9.5], [14.2, 8.8], [17.1, 9.5], [26.7, 8.6]];
  const h = x => {
    for (let i = 0; i < 4; i++) if (x <= R[i + 1][0])
      return R[i][1] + (R[i + 1][1] - R[i][1]) * (x - R[i][0]) / (R[i + 1][0] - R[i][0]);
    return 8.6;
  };
  const F = 0.4;
  [[0.2, 9, 5.98], [9, 12.1, 5.98], [12.1, 14.2, 8.2], [14.2, 17.1, 8.2], [17.1, 26.5, 8.2]].forEach(g => {
    const a = g[0], b = g[1], y = g[2];
    [ZU, ZB].forEach(z => cuad([a, y, z], [b, y, z], [b, h(b) - F + 0.02, z], [a, h(a) - F + 0.02, z], 'concreto', W));
  });
  for (let i = 0; i < 4; i++) {
    const a = R[i][0], ya = R[i][1], b = R[i + 1][0], yb = R[i + 1][1];
    cuad([a, ya, ZR], [b, yb, ZR], [b, yb, 16.4], [a, ya, 16.4], 'concreto', ROOF);
    cuad([a, ya - F, ZR], [b, yb - F, ZR], [b, yb, ZR], [a, ya, ZR], 'concreto', W2);
    cuad([a, ya - F, 16.4], [b, yb - F, 16.4], [b, yb, 16.4], [a, ya, 16.4], 'concreto', W2);
    cuad([a, ya - F, ZR], [b, yb - F, ZR], [b, yb - F, ZU], [a, ya - F, ZU], 'liso', W2);
    cuad([a, ya - F, ZR - 0.02], [b, yb - F, ZR - 0.02], [b, yb - F + 0.05, ZR - 0.02], [a, ya - F + 0.05, ZR - 0.02], 'liso', YEL);
    cuad([a, ya - 0.06, ZR - 0.02], [b, yb - 0.06, ZR - 0.02], [b, yb + 0.02, ZR - 0.02], [a, ya + 0.02, ZR - 0.02], 'liso', 0x4b4947);
    // roof sheet joints
    const n = Math.max(2, Math.round((b - a) / 1.1));
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n, y = h(x) + 0.02, y2 = h(x + 0.06) + 0.02;
      cuad([x, y, ZR], [x + 0.06, y2, ZR], [x + 0.06, y2, 16.4], [x, y, 16.4], 'liso', 0x55514d);
    }
  }
  caja(0, 0.2, 6.0, 6.38, ZR, 16.4, 'concreto', W2);
  caja(26.5, 26.7, 8.2, 8.58, ZR, 16.4, 'concreto', W2);
  caja(26.5, 26.69, 8.17, 8.22, ZR, 16.4, 'liso', YEL);
  // ridge caps
  [9, 17.1].forEach(x => caja(x - 0.1, x + 0.1, 9.42, 9.55, ZR, 16.4, 'liso', 0x514b47));

  // ---------- yellow mouldings ----------
  box('frente', 0.2, 12.1, 3.68, 3.73, ZU, 0.03, 'liso', YEL);
  box('frente', 12.1, 26.5, 5.58, 5.63, ZU, 0.03, 'liso', YEL);
  box('der', ZU, 16.0, 5.58, 5.63, 26.5, 0.03, 'liso', YEL);
  box('izq', ZU, ZB, 3.68, 3.73, 0.2, 0.03, 'liso', YEL);
  caja(26.44, 26.53, 5.2, 8.2, ZU - 0.03, ZU + 0.06, 'liso', YEL);
  caja(26.6, 26.7, 0, 8.2, 15.97, 16.06, 'liso', YEL);

  // ---------- main facade, left half ----------
  win('frente', 0.3, 2.3, 4.6, 5.92, ZU, 'r', 1, CUR);
  win('frente', 4.07, 6.6, 4.6, 5.98, ZU, 'lr', 1, CUR);
  win('frente', 7.5, 9.85, 4.6, 6.0, ZU, 'l', 1, CUR);
  win('frente', 10.15, 12.0, 4.6, 6.0, ZU, 'r', 1, CUR);
  win('frente', 0.8, 2.95, 1.65, 3.1, ZL, 'lr', 1, CUR);
  win('frente', 3.9, 4.85, 1.65, 3.1, ZL, '', 1, GL);
  win('frente', 5.75, 7.85, 1.65, 3.1, ZL, 'lr', 1, CUR);
  win('frente', 8.2, 9.9, 1.65, 3.1, ZL, 'l', 1, GL);
  bars('frente', 0.8, 2.95, 1.65, 3.1, ZL, 0.16, IRON);
  bars('frente', 5.75, 7.85, 1.65, 3.1, ZL, 0.16, IRON);
  bars('frente', 8.2, 9.9, 1.65, 3.1, ZL, 0.16, IRON);

  // ---------- main facade, right half ----------
  win('frente', 12.6, 13.95, 7.15, 7.65, ZU, '', 1, CUR);
  win('frente', 14.75, 16.5, 6.55, 7.75, ZU, 'lr', 1, CUR);
  win('frente', 17.0, 20.9, 6.65, 7.85, ZU, 'lr', 2, GL);
  win('frente', 24.2, 26.4, 6.75, 8.0, ZU, 'l', 1, GL);
  win('frente', 12.5, 13.9, 4.45, 5.0, ZL, 'l', 1, GL);
  win('frente', 14.65, 16.45, 3.7, 5.05, ZL, 'lr', 1, CUR);
  win('frente', 16.95, 20.9, 3.7, 5.05, ZL, 'lr', 2, CUR);
  win('frente', 23.4, 25.5, 3.7, 5.05, ZL, 'l', 1, CUR);
  lattice('frente', 12.9, 13.85, 4.5, 4.95, ZL, 0.25, 0xb9b3a6);
  lattice('frente', 15.12, 15.98, 3.77, 4.98, ZL, 0.28, 0xb9b3a6);
  lattice('frente', 17.42, 20.42, 3.77, 4.98, ZL, 0.28, 0xb9b3a6);
  lattice('frente', 23.88, 25.43, 3.77, 4.98, ZL, 0.28, 0xb9b3a6);
  // street plate
  pano('frente', 25.57, 25.95, 4.0, 4.22, ZL - 0.02, 'liso', 0x24564e);

  // garage doors, reddish wood
  box('frente', 15.3, 20.6, 0, 2.15, ZL, 0.03, 'liso', DARKW);
  rejilla(15.4, 20.5, 0, 2.05, 4, 1, (a0, a1, y0, y1) => {
    box('frente', a0 + 0.02, a1 - 0.02, 0.03, y1, ZL, 0.07, 'liso', 0x7c2a20);
    for (let k = 1; k < 7; k++) {
      const x = a0 + (a1 - a0) * k / 7;
      pano('frente', x - 0.012, x + 0.012, 0.05, 1.68, ZL - 0.08, 'liso', 0x4d1712);
    }
    for (let k = 0; k < 4; k++) {
      const x = a0 + 0.08 + (a1 - a0 - 0.16) * k / 4;
      pano('frente', x + 0.03, x + (a1 - a0 - 0.16) / 4 - 0.03, 1.76, 1.96, ZL - 0.08, 'vidrio', 0x20262a);
    }
  }, {margenX: 0, margenY: 0});

  // ---------- entrance porch with clay tile roof ----------
  caja(10.9, 14.1, 0, 3.15, 3.5, ZL + 0.02, 'concreto', W);
  caja(10.5, 14.4, 3.05, 3.2, 3.12, ZL, 'liso', DARKW);
  const eL = [10.5, 3.2, 3.1], eR = [14.4, 3.2, 3.1], rL = [11.9, 3.98, ZL], rR = [13.2, 3.98, ZL];
  cuad(eL, eR, rR, rL, 'liso', TILE);
  cuad(eL, [10.5, 3.2, ZL], rL, rL, 'liso', TILE);
  cuad(eR, [14.4, 3.2, ZL], rR, rR, 'liso', TILE);
  for (let k = 0; k <= 18; k++) {
    const x = 10.5 + 3.84 * k / 18;
    const t = Math.min(1, x < 11.9 ? (x - 10.5) / 1.4 : x > 13.2 ? (14.4 - x) / 1.2 : 1);
    if (t < 0.05) continue;
    const y = 3.2 + 0.78 * t, z = 3.1 + 1.2 * t;
    cuad([x, 3.225, 3.1], [x + 0.06, 3.225, 3.1], [x + 0.06, y + 0.025, z], [x, y + 0.025, z], 'liso', TILE2);
  }
  win('frente', 11.05, 12.35, 1.1, 2.75, 3.5, '', 3, GL);
  ventana('frente', 12.55, 13.0, 0.1, 2.75, 3.5, {vidrio: GL, marco: WOOD, nx: 1, ny: 4});
  box('frente', 13.0, 13.95, 0, 2.75, 3.5, 0.06, 'liso', WOOD);
  pano('frente', 13.12, 13.83, 1.5, 2.6, 3.43, 'vidrio', GL);
  pano('frente', 13.12, 13.83, 0.2, 1.35, 3.43, 'liso', DARKW);

  // ---------- right side of the main wing ----------
  [[3.8, 6.0, 'r'], [7.4, 9.4, 'lr'], [10.4, 12.4, 'lr'], [13.4, 15.8, 'r']].forEach(v =>
    win('der', v[0], v[1], 6.75, 8.0, 26.5, v[2], 1, GL));
  [[4.6, 6.6], [7.8, 9.6], [10.8, 12.4], [13.6, 15.7]].forEach(v => {
    win('der', v[0], v[1], 3.7, 5.05, 26.0, 'l', 1, CUR);
    bars('der', v[0], v[1], 3.7, 5.05, 26.0, 0.18, IRON);
  });
  [[5.0, 8.6], [11.2, 15.6]].forEach(v => {
    win('der', v[0], v[1], 1.0, 1.95, 26.0, '', 3, GL);
    bars('der', v[0], v[1], 1.0, 1.95, 26.0, 0.15, IRON);
  });

  // ---------- left side ----------
  [[3.8, 5.8], [7.2, 9.0], [10.4, 12.2], [13.4, 15.2]].forEach(v => {
    win('izq', v[0], v[1], 4.6, 5.9, 0.2, 'r', 1, CUR);
    win('izq', v[0] + 0.7, v[1], 1.65, 3.0, 0.5, '', 2, GL);
  });

  // ---------- rear wings ----------
  const flat = (x0, x1, z0, z1, y) => {
    caja(x0, x1, 0, y, z0, z1, 'concreto', W2);
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, y + 0.02, 'concreto', 0x85817b);
  };
  flat(0.1, 5.7, 16.3, 30.65, 5.9);
  flat(5.7, 8.9, 16.3, 22.4, 5.9);
  flat(8.9, 11.3, 16.3, 25.1, 5.9);
  [18.5, 22, 25.5].forEach(z => {
    win('izq', z, z + 1.6, 4.3, 5.4, 0.1, '', 2, GL);
    win('izq', z, z + 1.6, 1.4, 2.6, 0.1, '', 2, GL);
  });
  [[1, 2.6], [3.4, 5]].forEach(v => {
    win('fondo', v[0], v[1], 4.3, 5.4, 30.65, '', 2, GL);
    win('fondo', v[0], v[1], 1.2, 2.5, 30.65, '', 2, GL);
  });
  [4.2, 1.2].forEach(y => win('fondo', 6.4, 8.2, y, y + 1.2, 22.4, '', 2, GL));

  // ---------- shop wing on the side street ----------
  const XS = 23.8, XG = 23.4;
  caja(11.3, XG, 0, 2.85, 16.3, 30.75, 'concreto', W2);
  caja(11.3, XS, 2.85, 6.6, 16.3, 30.75, 'concreto', W);
  techo(11.4, XS, 16.4, 30.65, 6.62, 'concreto', 0x85817b);
  caja(XS - 0.2, 24.0, 5.5, 6.7, 16.4, 30.75, 'concreto', W2);
  caja(XS - 0.1, 23.99, 5.44, 5.5, 16.4, 30.75, 'liso', YEL);
  caja(XS - 0.25, 24.0, 6.7, 6.76, 16.4, 30.75, 'liso', 0x77736d);
  // piers and plinth
  [[16.4, 16.55], [20.6, 21.0], [25.45, 25.75], [30.55, 30.75]].forEach(v => {
    caja(XG - 0.02, XS, 0, 2.85, v[0], v[1], 'concreto', W);
    caja(XG, XS + 0.02, 0, 0.18, v[0], v[1], 'liso', 0x8a4a38);
  });
  // upper windows
  win('der', 16.5, 19.1, 4.15, 5.36, XS, 'lr', 1, GL);
  win('der', 19.9, 20.55, 4.15, 5.36, XS, 'r', 1, CUR);
  win('der', 20.85, 22.15, 4.15, 5.36, XS, 'r', 1, CUR);
  win('der', 22.27, 23.3, 4.85, 5.36, XS, 'r', 1, GL);
  win('der', 23.5, 25.2, 4.15, 5.36, XS, 'lr', 1, CUR);
  win('der', 25.4, 26.9, 4.15, 5.36, XS, 'r', 1, GL);
  win('der', 27.2, 30.1, 4.15, 5.36, XS, 'lr', 1, CUR);
  lattice('der', 23.98, 24.73, 4.22, 5.29, XS, 0.25, 0xc8c4ba);
  lattice('der', 25.47, 26.45, 4.22, 5.29, XS, 0.25, 0xc8c4ba);
  lattice('der', 27.67, 29.63, 4.22, 5.29, XS, 0.25, 0xc8c4ba);
  bars('der', 19.9, 20.55, 4.15, 5.36, XS, 0.15, IRON);
  // interlaced ring grille over the cafe
  for (let j = 0; j < 2; j++) for (let i = 0; i < 6; i++) {
    const cz = 17.02 + i * 0.31, cy = 4.49 + j * 0.53, n = 12, r = 0.25, q = 0.225;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      cuad(P('der', cz + r * Math.cos(a), cy + r * Math.sin(a), XS, 0.055),
           P('der', cz + r * Math.cos(b), cy + r * Math.sin(b), XS, 0.055),
           P('der', cz + q * Math.cos(b), cy + q * Math.sin(b), XS, 0.055),
           P('der', cz + q * Math.cos(a), cy + q * Math.sin(a), XS, 0.055), 'metal', 0xb5aea2);
    }
  }

  // Cafe
  const BLK = 0x25211f, SHOP = 0x2b3236;
  ventana('der', 16.55, 19.5, 0.45, 2.3, XG, {vidrio: SHOP, marco: BLK, nx: 2, ny: 1});
  box('der', 16.55, 19.5, 0, 0.45, XG, 0.08, 'liso', W2);
  ventana('der', 19.5, 20.6, 0.02, 2.3, XG, {vidrio: 0x1d2224, marco: BLK, nx: 2, ny: 1});
  aviso('der', 17.0, 18.0, 0.75, 1.15, XG + 0.09, 'ICE CREAM', {fondo: SHOP, tinta: 0xf0f0f0});
  aviso('der', 18.2, 19.35, 1.8, 2.05, XG + 0.09, 'COFFE & PASTRY', {fondo: SHOP, tinta: 0xf0f0f0});
  caja(XG - 0.02, 23.92, 2.3, 2.85, 16.45, 20.65, 'liso', 0x4d2a1c);
  for (let k = 1; k < 4; k++) pano('der', 16.45, 20.65, 2.3 + k * 0.137, 2.315 + k * 0.137, 23.925, 'liso', 0x2f1810);
  aviso('der', 16.75, 17.85, 2.36, 2.8, 23.94, 'Café', {fondo: 0x4d2a1c, tinta: 0xffffff});
  aviso('der', 19.0, 20.4, 2.36, 2.8, 23.94, 'Helado', {fondo: 0x4d2a1c, tinta: 0xffffff});
  // round cafe logo
  const disc = (z, y, r, x, col) => {
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
      cuad([x, y, z], [x, y + r * Math.sin(a), z + r * Math.cos(a)],
           [x, y + r * Math.sin(b), z + r * Math.cos(b)], [x, y + r * Math.sin(c), z + r * Math.cos(c)], 'liso', col);
    }
  };
  disc(18.45, 2.58, 0.27, 23.94, 0x6fb5a0);
  disc(18.45, 2.64, 0.12, 23.955, 0xf0dcc0);
  pano('der', 18.25, 18.65, 2.4, 2.5, 23.96, 'liso', 0xb8453c);

  // D'carnes Club
  box('der', 21.0, 21.8, 0, 2.3, XG, 0.1, 'metal', BLK);
  for (let k = 1; k < 12; k++) pano('der', 21.03, 21.77, k * 0.19, k * 0.19 + 0.025, XG + 0.105, 'liso', 0x4b4745);
  ventana('der', 21.8, 22.6, 0.02, 2.3, XG, {vidrio: SHOP, marco: 0xc9c9c6});
  pano('der', 21.9, 22.5, 0.65, 1.95, XG + 0.07, 'liso', 0x9cba8b);
  disc(22.2, 0.98, 0.2, XG + 0.08, 0xc33630);
  ventana('der', 22.6, 25.45, 0.02, 2.3, XG, {vidrio: 0x23282a, marco: 0xb5b5b2, nx: 3, ny: 1});
  caja(XG - 0.02, 23.92, 2.3, 2.85, 21.0, 25.5, 'liso', 0x5b4538);
  aviso('der', 21.75, 24.7, 2.34, 2.82, 23.94, "D' carnes Club", {fondo: 0x7c3029, tinta: 0xffffff});
  aviso('der', 24.75, 25.45, 2.36, 2.6, 23.94, 'PASADENA', {fondo: 0x5b4538, tinta: 0xffffff});
  disc(21.4, 2.58, 0.23, 23.94, 0xc92f2c);

  // Supertienda Lisboa
  ventana('der', 25.75, 26.9, 0.45, 2.3, XG, {vidrio: 0x59666a, marco: 0xb5b5b2});
  box('der', 25.75, 26.9, 0, 0.45, XG, 0.08, 'liso', W2);
  ventana('der', 26.9, 30.55, 0.02, 2.3, XG, {vidrio: SHOP, marco: BLK, nx: 4, ny: 1});
  caja(XG - 0.02, 23.92, 2.3, 2.85, 25.7, 30.75, 'liso', 0xa82632);
  aviso('der', 26.0, 30.5, 2.54, 2.83, 23.94, 'SUPERTIENDA LISBOA', {fondo: 0xa82632, tinta: 0xffffff});
  aviso('der', 26.0, 30.5, 2.32, 2.53, 23.94, 'DROGUERÍA - CIGARRERÍA - PAPELERÍA', {fondo: 0xa82632, tinta: 0xffffff});

  // back face of the shop wing
  [12.4, 15.2, 18, 20.8].forEach(x => {
    win('fondo', x, x + 1.7, 4.15, 5.35, 30.75, '', 2, GL);
    win('fondo', x, x + 1.7, 1.2, 2.3, 30.75, '', 2, GL);
  });

  // ---------- rooftop: tank room, water tank, aerial ----------
  caja(18.4, 21.2, 6.6, 8.0, 18.0, 20.6, 'concreto', 0xc4c3bd);
  caja(18.35, 21.25, 8.0, 8.06, 17.95, 20.65, 'concreto', 0x8f8d87);
  caja(19.6, 20.5, 8.06, 8.5, 19.1, 20.0, 'liso', 0x24262a);
  caja(19.5, 20.6, 8.5, 8.6, 19.0, 20.1, 'liso', 0x191b1e);
  caja(20.9, 20.94, 8.0, 9.4, 18.15, 18.19, 'metal', 0x777777);
  caja(20.9, 20.93, 9.25, 9.28, 17.85, 18.5, 'metal', 0x777777);
  caja(20.9, 20.93, 9.05, 9.08, 17.95, 18.4, 'metal', 0x777777);
}
