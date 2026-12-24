export const medidas = { ancho: 26.1, fondo: 14.9, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcd9d1, W2 = 0xc9c5bb, GR = 0x9a958b, BLK = 0x1d1e25, GL = 0x3b454c, MR = 0xb9b7ae;
  const GOLD = 0xb7a26a, SKIN = 0x64778a, ROOF = 0x8d8982;
  const XL = 6.2, XR = 17.8, ZF = 1.2, ZB = 9, EAVE = 10.5;

  // ---------- Massing: T plan, central body + rear bar + corner bays ----------
  caja(XL, XR, 0, EAVE, ZF, ZB + 0.1, 'liso', W);
  caja(0.15, 25.95, 0, EAVE, ZB, 14.7, 'liso', W);
  caja(XR - 0.05, 21.2, 0, 10.25, 7.6, ZB + 0.05, 'liso', W);
  caja(2.8, XL + 0.05, 0, 10.25, 7.6, ZB + 0.05, 'liso', W);

  // Eaves and bay cornices
  caja(XL - 0.25, XR + 0.25, EAVE - 0.05, EAVE + 0.1, ZF + 0.3, ZB, 'liso', W2);
  caja(0, 26, EAVE - 0.05, EAVE + 0.1, ZB - 0.25, 14.88, 'liso', W2);
  caja(XR, 21.26, 10.2, 10.36, 7.55, ZB, 'liso', W2);
  caja(2.74, XL, 10.2, 10.36, 7.55, ZB, 'liso', W2);

  // Low pitched roofs
  const e = EAVE + 0.1, r = 11.15, xm = 12, zm = 11.8;
  cuad([XL - 0.25, e, ZF + 0.3], [xm, r, ZF + 0.3], [xm, r, zm], [XL - 0.25, e, ZB - 0.25], 'concreto', ROOF);
  cuad([XR + 0.25, e, ZF + 0.3], [xm, r, ZF + 0.3], [xm, r, zm], [XR + 0.25, e, ZB - 0.25], 'concreto', ROOF);
  inclinado(3, 23, e, ZB - 0.25, r, zm, 'concreto', ROOF);
  inclinado(3, 23, e, 14.88, r, zm, 'concreto', ROOF);
  for (const [xa, xb] of [[0, 3], [26, 23]]) {
    cuad([xa, e, ZB - 0.25], [xb, e, ZB - 0.25], [xb, r, zm], [xa, e, zm], 'concreto', ROOF);
    cuad([xa, e, 14.88], [xb, e, 14.88], [xb, r, zm], [xa, e, zm], 'concreto', ROOF);
  }

  // Brick chimney
  caja(18.0, 18.9, 10.3, 12.1, 9.3, 10.1, 'ladrillo', 0x9a5540);
  caja(17.88, 19.02, 11.75, 11.9, 9.18, 10.22, 'ladrillo', 0x84452f);
  caja(18.12, 18.78, 12.1, 12.4, 9.42, 9.98, 'ladrillo', 0x74402f);
  caja(17.9, 19.0, 12.4, 12.5, 9.2, 10.2, 'concreto', 0x5d5650);

  // ---------- Stepped and wavy mural parapet ----------
  const pts = [[6.2, 10.45], [6.6, 10.6], [7.0, 10.95], [7.5, 11.08], [8.2, 11.05], [8.8, 10.95],
    [9.3, 10.92], [9.8, 11.05], [10.3, 11.2], [10.8, 11.22], [11.4, 11.3]];
  const strip = (a, b) => {
    const y0 = 10.35, z0 = ZF - 0.02, z1 = ZF + 0.35;
    cuad([a[0], y0, z0], [b[0], y0, z0], [b[0], b[1], z0], [a[0], a[1], z0], 'liso', BLK);
    cuad([a[0], y0, z1], [b[0], y0, z1], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', W2);
    cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', 0x34343a);
  };
  for (let i = 0; i < pts.length - 1; i++) strip(pts[i], pts[i + 1]);
  strip([11.4, 11.85], [17.8, 11.1]);
  pano('izq', ZF - 0.02, ZF + 0.35, 10.35, 11.85, 11.4, 'liso', BLK);
  pano('izq', ZF - 0.02, ZF + 0.35, 10.35, 10.45, XL, 'liso', BLK);
  pano('der', ZF - 0.02, ZF + 0.35, 10.35, 11.1, XR, 'liso', W);

  // ---------- Mural ----------
  pano('frente', XL, XR, 0, 10.36, ZF - 0.02, 'liso', BLK);
  const Q = (a, b, c, d, k, col) => {
    const z = ZF - 0.02 - 0.012 * k;
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  };
  const disc = (cx, cy, rx, ry, k, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      const y0 = cy + ry * Math.sin(t0), y1 = cy + ry * Math.sin(t1);
      Q([cx - w0, y0], [cx + w0, y0], [cx + w1, y1], [cx - w1, y1], k, col);
    }
  };
  // blue and violet background around the hair
  Q([6.2, 3], [8.6, 3], [7.0, 5.6], [6.2, 7.4], 1, 0x4b4f86);
  Q([6.2, 3], [9.6, 3], [8.6, 4.3], [6.2, 5.0], 2, 0x3f7f9c);
  Q([14.6, 3], [17.8, 3], [17.8, 6.6], [16.2, 5.4], 1, 0x4d4a7c);
  Q([14.0, 3], [17.8, 3], [17.8, 5.2], [15.8, 4.6], 2, 0x37788c);
  Q([15.4, 4.9], [17.8, 5.7], [17.8, 6.1], [16.4, 5.7], 3, 0x5f9db0);
  // neck and face
  Q([10.9, 3], [13.2, 3], [13.0, 5.4], [11.0, 5.4], 1, 0x465666);
  disc(12.0, 6.9, 1.95, 2.35, 2, SKIN, 14);
  Q([12.9, 5.0], [13.6, 5.8], [13.85, 7.4], [13.2, 7.0], 3, 0x4d5d6e);
  Q([10.4, 5.8], [11.0, 5.2], [10.8, 6.8], [10.2, 7.2], 3, 0x73889a);
  Q([11.75, 6.45], [12.3, 6.45], [12.15, 7.7], [11.9, 7.7], 3, 0x8296a6);
  Q([11.6, 6.35], [12.45, 6.35], [12.3, 6.55], [11.75, 6.55], 4, 0x374452);
  for (const s of [-1, 1]) {
    const cx = 12.02 + s * 0.85;
    disc(cx, 7.45, 0.46, 0.2, 4, 0x222831, 6);
    disc(cx, 7.45, 0.38, 0.14, 5, 0xd5d2c4, 6);
    disc(cx, 7.45, 0.15, 0.15, 6, 0xa8672f, 6);
    disc(cx, 7.45, 0.06, 0.06, 7, 0x111111, 4);
    Q([cx - 0.55, 7.8], [cx + 0.55, 7.8], [cx + 0.42, 7.98], [cx - 0.42, 7.98], 4, 0x28303a);
  }
  disc(12.02, 5.8, 0.62, 0.23, 4, 0x35313e, 8);
  Q([11.45, 5.79], [12.6, 5.79], [12.6, 5.83], [11.45, 5.83], 5, 0x17171d);
  // gold crown
  Q([9.9, 8.35], [12, 8.75], [12, 10.1], [10.0, 9.95], 5, GOLD);
  Q([12, 8.75], [14.3, 8.6], [14.8, 10.1], [12, 10.1], 5, GOLD);
  Q([10.7, 10.0], [14.4, 10.0], [14.2, 10.6], [11.4, 10.6], 5, GOLD);
  Q([11.42, 10.55], [14.2, 10.55], [13.9, 11.5], [11.42, 11.8], 5, GOLD);
  Q([14.2, 9.6], [15.2, 9.3], [15.25, 9.9], [14.6, 10.15], 6, GOLD);
  Q([14.1, 10.3], [14.9, 10.1], [14.7, 10.75], [14.2, 11.0], 6, GOLD);
  Q([14.6, 9.65], [15.0, 9.55], [15.0, 9.8], [14.65, 9.92], 7, BLK);
  disc(12.1, 9.95, 0.6, 0.68, 7, 0x75653c, 10);
  disc(12.1, 9.95, 0.48, 0.55, 8, 0xc9b67d, 10);
  disc(12.0, 8.45, 0.36, 0.4, 7, 0xd0b86f, 8);
  disc(12.0, 8.45, 0.2, 0.23, 8, 0x7c683a, 6);
  // earring
  disc(9.8, 5.5, 0.2, 0.45, 5, 0xc5b06e, 6);

  // ---------- Windows ----------
  const F = [[2.6, 4.2], [5.6, 7.1], [8.2, 9.7]];
  const V = (c, a0, a1, y0, y1, p, nx, ny) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: GL, marco: MR, grosor: 0.06, saliente: 0.05, nx, ny });
    const s0 = a0 - 0.08, s1 = a1 + 0.08, t = y0 - 0.1;
    if (c === 'frente') caja(s0, s1, t, y0, p - 0.09, p + 0.02, 'liso', W2);
    else if (c === 'fondo') caja(s0, s1, t, y0, p - 0.02, p + 0.09, 'liso', W2);
    else if (c === 'izq') caja(p - 0.09, p + 0.02, t, y0, s0, s1, 'liso', W2);
    else caja(p - 0.02, p + 0.09, t, y0, s0, s1, 'liso', W2);
  };
  for (const [y0, y1] of F) {
    // sides of the central body
    for (const [c, p] of [['der', XR], ['izq', XL]]) {
      V(c, 1.75, 3.85, y0, y1, p, 4, 3);
      V(c, 5.1, 7.1, y0, y1, p, 4, 3);
    }
    // wide windows of the corner bays and their narrow returns
    const top = y0 > 8;
    V('frente', 18.1, 20.95, y0, y1 + 0.05, 7.6, top ? 3 : 5, top ? 1 : 3);
    V('frente', 3.05, 5.9, y0, y1 + 0.05, 7.6, top ? 3 : 5, top ? 1 : 3);
    V('der', 7.85, 8.75, y0, y1, 21.2, 2, 3);
    V('izq', 7.85, 8.75, y0, y1, 2.8, 2, 3);
    // rear bar, street side
    V('frente', 22.4, 24.6, y0, y1, ZB, 4, 3);
    V('frente', 0.6, 2.2, y0, y1, ZB, 3, 3);
    // rear elevation (inferred)
    for (let i = 0; i < 7; i++) {
      const a = 1.2 + i * 3.6;
      V('fondo', a, a + 2.1, y0, y1, 14.7, 4, 3);
    }
  }
  // Bay string courses and vents
  for (const y of [5.15, 7.75]) {
    caja(XR, 21.24, y, y + 0.1, 7.56, ZB, 'liso', W2);
    caja(2.76, XL, y, y + 0.1, 7.56, ZB, 'liso', W2);
  }
  for (const y of [4.8, 7.4]) {
    pano('frente', 18.4, 18.75, y, y + 0.25, 7.585, 'liso', 0x6b6055);
    pano('frente', 5.25, 5.6, y, y + 0.25, 7.585, 'liso', 0x6b6055);
  }
  // Downpipes
  for (const z of [1.45, 4.45]) {
    caja(XR - 0.01, XR + 0.1, 0, EAVE, z, z + 0.11, 'metal', W2);
    caja(XL - 0.1, XL + 0.01, 0, EAVE, z, z + 0.11, 'metal', W2);
  }
  caja(21.45, 21.56, 0, EAVE, ZB - 0.1, ZB + 0.01, 'metal', W2);
  caja(2.44, 2.55, 0, EAVE, ZB - 0.1, ZB + 0.01, 'metal', W2);

  // ---------- Street enclosure wall with lettered lattice panels ----------
  const H = 3.6, PW = 26 / 7;
  caja(0, 26, 0, H - 0.3, 0, 0.25, 'ladrillo', 0xc9c7c0);
  caja(0, 26, H - 0.3, H, -0.06, 0.3, 'concreto', GR);
  caja(XL, XR, 0, 3.3, 0.2, ZF + 0.05, 'concreto', GR);
  caja(0, 0.2, 0, H - 0.1, 0.2, ZB + 0.05, 'concreto', GR);
  caja(25.8, 26, 0, H - 0.1, 0.2, 6.5, 'concreto', GR);
  for (let i = 0; i <= 7; i++) {
    const c = Math.min(25.8, Math.max(0.2, i * PW));
    caja(c - 0.2, c + 0.2, 0, H + 0.2, -0.16, 0.32, 'concreto', 0x938b7d);
  }
  const RED = 0x7c2f35, INK = 0x1b1a1b;
  for (let i = 0; i < 7; i++) {
    const x0 = i * PW + 0.55, x1 = (i + 1) * PW - 0.55, y0 = 0.65, y1 = 2.9;
    pano('frente', x0, x1, y0, y1, -0.012, 'liso', 0x35332f);
    rejilla(x0, x1, y0, y1, 14, 16, (a0, a1, b0, b1, cx, cy) => {
      if ((cx + cy) % 2) return;
      const u = (((a0 + a1) / 2) - x0) / (x1 - x0), v = (((b0 + b1) / 2) - y0) / (y1 - y0);
      let col = i === 4 ? 0x99958b : 0xcfccc3;
      if (i === 5) {
        const d = Math.abs(u - 0.5);
        if (d > 0.29 || Math.abs(v - (0.38 + d * 1.25)) < 0.19) col = 0xa0454a;
      }
      if (i === 6 && (u < 0.3 || (u > 0.68 && v > 0.2))) col = 0xa0454a;
      pano('frente', a0, a1, b0, b1, -0.024, 'liso', col);
    }, { margenX: 0, margenY: 0 });
    // solid black painted letters: E S T A
    const L = (a, b, c, d) => {
      const g = q => [x0 - 0.2 + q[0] * (x1 - x0 + 0.4), 0.55 + q[1] * 2.65, -0.04];
      cuad(g(a), g(b), g(c), g(d), 'liso', INK);
    };
    const B = (a, b, c, d) => L([a, c], [b, c], [b, d], [a, d]);
    if (i === 0) { B(0.02, 0.24, 0.3, 0.95); B(0.24, 0.95, 0.76, 0.95); B(0.24, 0.6, 0.48, 0.6); }
    if (i === 1) {
      B(0.25, 0.8, 0.83, 1);
      L([0.05, 0.62], [0.3, 0.66], [0.3, 0.86], [0.08, 0.9]);
      L([0.08, 0.9], [0.3, 0.83], [0.3, 1], [0.2, 1]);
      L([0.8, 0.72], [0.97, 0.72], [0.93, 0.92], [0.8, 1]);
      L([0.05, 0.62], [0.7, 0.36], [0.95, 0.46], [0.3, 0.72]);
      L([0.7, 0.14], [0.92, 0.12], [0.97, 0.42], [0.7, 0.42]);
      L([0.2, 0.02], [0.8, 0.02], [0.92, 0.14], [0.1, 0.18]);
      B(0.02, 0.2, 0.08, 0.32);
    }
    if (i === 2) { B(0.02, 0.98, 0.8, 1); B(0.36, 0.64, 0.1, 0.8); }
    if (i === 3) {
      L([0, 0.05], [0.24, 0.05], [0.6, 1], [0.38, 1]);
      L([0.76, 0.05], [1, 0.05], [0.62, 1], [0.4, 1]);
      B(0.2, 0.8, 0.26, 0.42);
    }
    // graffiti at the foot of the wall
    const gc = [0x8fb4c4, 0xb9b8bd, 0xd0ac2c, 0xa9a8ac, 0x3a3838, 0xa87f7d, 0x4a4748][i];
    for (let k = 0; k < 6; k++) {
      const a = x0 + k * (x1 - x0) / 6, w = (x1 - x0) / 6;
      const h = 0.62 + 0.14 * ((k * 3 + i) % 3);
      cuad([a + 0.02, 0.18, -0.052], [a + w - 0.02, 0.14, -0.052], [a + w - 0.06, h, -0.052], [a + 0.07, h + 0.08, -0.052], 'liso', gc);
      cuad([a + 0.14, 0.3, -0.06], [a + w - 0.14, 0.3, -0.06], [a + w - 0.16, h - 0.14, -0.06], [a + 0.16, h - 0.1, -0.06], 'liso', i === 2 ? 0x4a3a18 : 0x5c5a5e);
    }
  }
  aviso('frente', 5 * PW + 0.4, 6 * PW - 0.4, 2.93, 3.27, -0.03, 'BTA SOY', { fondo: 0xc9c7c0, tinta: 0x63a893 });
  aviso('frente', 6 * PW + 0.4, 7 * PW - 0.5, 2.93, 3.27, -0.03, 'BOGOTA SOY', { fondo: 0xc9c7c0, tinta: 0x2f7fa8 });
}
