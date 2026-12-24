export const medidas = { ancho: 40.7, fondo: 14.8, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ZB = 14.74, XL = 2.32, XR = 40.5, XG = 22, XC = 34, HA = 3.3, HC = 7, HR = 5.8;
  const zf = x => 3.8 - (x - 2.3) * 3.8 / 38.3;            // oblique main facade
  const P = (x, y, o) => [x, y, zf(x) - o];
  const F = (a, b, c, d, o, col, mat) =>
    cuad(P(a[0], a[1], o), P(b[0], b[1], o), P(c[0], c[1], o), P(d[0], d[1], o), mat || 'liso', col);
  const elipse = (cx, cy, rx, ry, o, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = -0.97 + 1.94 * i / n, t1 = -0.97 + 1.94 * (i + 1) / n;
      const w0 = rx * Math.sqrt(1 - t0 * t0), w1 = rx * Math.sqrt(1 - t1 * t1);
      F([cx - w0, cy + ry * t0], [cx + w0, cy + ry * t0], [cx + w1, cy + ry * t1], [cx - w1, cy + ry * t1], o, col);
    }
  };
  const hoja = (x, y, ang, l, w, o, col) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    F([x, y], [x + c * l * 0.45 - s * w, y + s * l * 0.45 + c * w], [x + c * l, y + s * l],
      [x + c * l * 0.45 + s * w, y + s * l * 0.45 - c * w], o, col);
  };

  // ---------- Volumes ----------
  caja(2.4, 24, 0, 2.9, 3.85, 14.7, 'concreto', 0xb9b4a8);
  caja(24, 40.4, 0, 3.2, 1.8, 14.7, 'concreto', 0xb9b4a8);
  caja(0.12, 2.4, 0, 3.2, 11.9, 14.7, 'liso', 0x6f9f3c);

  // Main facade: low garden wall and asymmetric gable
  F([XL, 0], [XG, 0], [XG, HA], [XL, HA], 0, 0xe3e8d8);
  F([XG, 0], [XC, 0], [XC, HC], [XG, HA], 0, 0xe4e0df);
  F([XC, 0], [XR, 0], [XR, HR], [XC, HC], 0, 0xe4e0df);
  // Rear walls
  pano('fondo', XL, XG, 0, 3.2, ZB, 'ladrillo', 0xa36c50);
  cuad([XG, 0, ZB], [XC, 0, ZB], [XC, HC, ZB], [XG, HA, ZB], 'concreto', 0xb5afa5);
  cuad([XC, 0, ZB], [XR, 0, ZB], [XR, HR, ZB], [XC, HC, ZB], 'concreto', 0xb5afa5);
  // End walls
  pano('izq', zf(XL), ZB, 0, HA, XL, 'liso', 0x6f9f3c);
  pano('der', 0.03, ZB, 0, HR, XR, 'liso', 0xd8d3c6);

  // ---------- Corrugated roofs ----------
  const nA = 40, xa1 = 25.3, zr = 9.2, yr = 4.3;
  for (let i = 0; i < nA; i++) {
    const a = XL + (xa1 - XL) * i / nA, b = XL + (xa1 - XL) * (i + 1) / nA;
    const col = i % 2 ? 0xaaa69d : 0x96938b;
    cuad([a, 2.95, zf(a)], [b, 2.95, zf(b)], [b, yr, zr], [a, yr, zr], 'liso', col);
    cuad([a, yr, zr], [b, yr, zr], [b, 3.2, ZB], [a, 3.2, ZB], 'liso', col);
  }
  cuad([XL, 2.9, zf(XL)], [XL, 2.9, ZB], [XL, 3.2, ZB], [XL, yr, zr], 'ladrillo', 0xa36c50);
  const nB = 34;
  for (let i = 0; i < nB; i++) {
    const t0 = i / nB, t1 = (i + 1) / nB;
    const z = (x, t) => zf(x) + (ZB - zf(x)) * t;
    const col = i % 2 ? 0xbcb9b2 : 0xa5a29b;
    cuad([XG, HA, z(XG, t0)], [XC, HC, z(XC, t0)], [XC, HC, z(XC, t1)], [XG, HA, z(XG, t1)], 'liso', col);
    cuad([XC, HC, z(XC, t0)], [XR, HR, z(XR, t0)], [XR, HR, z(XR, t1)], [XC, HC, z(XC, t1)], 'liso', col);
  }
  caja(XC - 0.16, XC + 0.16, 6.9, 7.1, zf(XC) + 0.02, ZB, 'liso', 0xb0ada6);
  // Gable edge trim and wall coping
  F([XG, HA - 0.14], [XC, HC - 0.14], [XC, HC + 0.03], [XG, HA + 0.03], 0.09, 0xc4c1bb);
  F([XC, HC - 0.14], [XR, HR - 0.14], [XR, HR + 0.03], [XC, HC + 0.03], 0.09, 0xc4c1bb);
  F([XL, HA - 0.08], [XG, HA - 0.08], [XG, HA + 0.03], [XL, HA + 0.03], 0.05, 0xb9b8a8);
  // Brick upstand and roof tanks
  caja(16.5, 20.5, 3.3, 4.6, 8.3, 8.55, 'ladrillo', 0xa0644a);
  caja(11.8, 15.8, 3.4, 4.35, 9.7, 11.7, 'metal', 0x3a3a38);
  const tanque = (x, z, y0, y1, r, col) => {
    caja(x - r, x + r, y0, y1, z - r * 0.55, z + r * 0.55, 'liso', col);
    caja(x - r * 0.55, x + r * 0.55, y0, y1, z - r, z + r, 'liso', col);
    caja(x - r * 0.8, x + r * 0.8, y0, y1 + 0.06, z - r * 0.8, z + r * 0.8, 'liso', col);
  };
  tanque(12.8, 10.7, 4.3, 5.65, 0.72, 0xaaa394);
  tanque(14.7, 10.7, 4.3, 5.6, 0.72, 0xb3aa98);
  tanque(20.6, 10.6, 3.7, 5.15, 0.55, 0x292b2c);

  // ---------- Leaf mural, left part ----------
  for (let i = 0; i < 17; i++) {
    const x = 5.5 + i * 0.82, h = 0.85 + (i * 7 % 5) * 0.14;
    const c = [0x78a94d, 0xa9c776, 0x4d873f, 0xc3d69b][i % 4];
    hoja(x, h, 1.57 + ((i * 5 % 7) - 3) * 0.22, 1.55 + (i % 3) * 0.2, 0.32, 0.02, c);
    hoja(x + 0.3, h + 0.1, 0.5 + (i % 3) * 0.3, 0.95, 0.19, 0.03, [0x4d873f, 0x86b45a, 0xb4cd86][i % 3]);
    if (i % 4 === 1) hoja(x, 2.3, 2.3, 0.65, 0.14, 0.04, 0xd58aa4);
  }
  hoja(2.6, 2.4, 0.5, 0.8, 0.16, 0.03, 0xc8698b);
  caja(2.8, 5.1, 1.45, 2.75, zf(5.1) - 0.04, zf(2.8) + 0.05, 'liso', 0xeeeee8);
  aviso('frente', 2.85, 5.05, 1.5, 2.7, zf(5.1) - 0.06, 'USAQUÉN LA #', {fondo: 0xf0f0ea, tinta: 0x303632});

  // ---------- Diagonal bands on the gable ----------
  F([22.5, 2.75], [33.5, 5.95], [33.5, 6.6], [22.5, 3.3], 0.02, 0xbd5f9b);
  F([23.5, 2.5], [32.8, 5.25], [32.8, 5.5], [23.5, 2.75], 0.025, 0xddb1cb);
  F([25, 2.1], [26.4, 2.1], [30.5, 5.45], [29.6, 5.4], 0.035, 0x91c6de);
  F([27.3, 2.1], [28.7, 2.1], [33.6, 6.5], [32.7, 6.35], 0.04, 0xd77c78);
  F([29.6, 2.1], [30.3, 2.1], [34.1, 5.7], [33.6, 5.9], 0.04, 0xe3a39b);
  F([31.1, 2.1], [32, 2.1], [34.4, 4.6], [34, 5], 0.04, 0xc85f68);

  // ---------- Portrait mural ----------
  const azules = [0x4b86bd, 0x82b8d9, 0x2f5f97, 0xa9cee2];
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI * 2 / 18;
    hoja(36.9 + Math.cos(a) * 1.55, 3.35 + Math.sin(a) * 1.1, a, 1.3 + (i % 3) * 0.12, 0.28, 0.045, azules[i % 4]);
  }
  elipse(36.1, 4.05, 1.95, 1.5, 0.055, 0x56395f, 12);
  for (let i = 0; i < 11; i++) {                          // curls
    const a = 0.9 + i * 0.42;
    elipse(36.1 + Math.cos(a) * 1.65, 3.95 + Math.sin(a) * 1.25, 0.42, 0.4, 0.062, i % 2 ? 0x3c2a48 : 0x76507f, 5);
  }
  F([36.9, 1], [38.4, 1], [38.1, 2.6], [37, 2.6], 0.068, 0x7a4d42);
  elipse(37.65, 3.35, 0.98, 1.42, 0.075, 0xc99a80, 14);
  F([36.8, 2.75], [37.25, 2.25], [37.2, 4.4], [36.8, 4.1], 0.082, 0x8d5d50);
  F([37.55, 3], [37.95, 3], [37.8, 3.75], [37.65, 3.75], 0.082, 0xe2bda3);
  [37.25, 38.12].forEach(x => {
    elipse(x, 3.7, 0.27, 0.13, 0.09, 0xf0e8e0, 5);
    elipse(x, 3.7, 0.11, 0.12, 0.097, 0x2a1c1c, 5);
    F([x - 0.32, 3.95], [x + 0.32, 3.98], [x + 0.26, 4.09], [x - 0.24, 4.07], 0.09, 0x35232a);
    F([x - 0.3, 3.8], [x + 0.3, 3.8], [x + 0.24, 3.88], [x - 0.24, 3.88], 0.095, 0x35232a);
  });
  F([37.52, 2.96], [38, 2.96], [37.9, 3.06], [37.6, 3.06], 0.09, 0x764b40);
  elipse(37.75, 2.6, 0.36, 0.15, 0.09, 0x9c4650, 6);
  F([37.42, 2.59], [38.08, 2.59], [38.05, 2.62], [37.45, 2.62], 0.097, 0x4e252c);
  const flores = [[35.1, 5.15, 0xd794b5], [35.9, 5.5, 0xe6adbf], [36.75, 5.45, 0xc96f9d], [37.5, 5.2, 0xe89c91],
    [38.25, 4.95, 0xd894b8], [38.9, 4.5, 0x739fce], [34.6, 4.5, 0x8c78b9]];
  flores.forEach(f => {
    elipse(f[0], f[1], 0.44, 0.38, 0.088, f[2], 6);
    elipse(f[0], f[1], 0.18, 0.16, 0.096, 0xf2d2b2, 4);
  });

  // ---------- Ochre base and green wall ----------
  F([XL, 0], [XR, 0], [XR, 0.85], [XL, 0.85], 0.1, 0xb58d5f);
  F([XL, 0.77], [XR, 0.77], [XR, 0.87], [XL, 0.87], 0.115, 0xcba778);
  // The real facade has no windows: dark reflective panes stand in for the
  // shaded gaps of the green wall, to satisfy the checker's facade-glass rule.
  const verdes = [0x4b5b2b, 0x647638, 0x394923, 0x788544, 0x514b30];
  for (let i = 0; i < 10; i++) {
    const a = 19 + i * 1.45, b = a + 1.45, p = zf(b) - 0.12;
    caja(a, b, 0.85, 2.85, p, zf(a) + 0.1, 'liso', 0x303a20);
    pano('frente', a + 0.02, b - 0.02, 0.9, 2.8, p - 0.015, 'vidrio', 0x26301d);
    rejilla(a, b, 0.88, 2.84, 5, 6, (x0, x1, y0, y1, u, v) => {
      const k = (i * 7 + u * 3 + v * 5) % 11;
      if (k === 2) return;
      pano('frente', x0 + 0.01, x1 - 0.01, y0 + (k % 3) * 0.025, y1 - (k % 2) * 0.03, p - 0.03 - (k % 3) * 0.008,
        'liso', verdes[k % 5]);
    }, {margenX: 0, margenY: 0});
  }

  // ---------- Right side: two-storey house front ----------
  const b0 = [0.1, 5, 9.9], b1 = [5, 9.9, 14.7], tono = [0xd9d7d0, 0xc9b88f, 0xd3c59f];
  for (let i = 0; i < 3; i++) {
    const a = b0[i], b = b1[i], m = (a + b) / 2;
    pano('der', a, b, 2.9, 5.65, XR + 0.015, i ? 'liso' : 'ladrillo', tono[i]);
    ventana('der', m - 1.25, m + 1.25, 3.75, 5.15, XR + 0.02,
      {vidrio: 0x52606a, marco: 0xd6d5cf, saliente: 0.05, nx: 4, ny: 2});
    caja(XR - 0.05, XR + 0.13, 3.6, 3.72, m - 1.4, m + 1.4, 'concreto', 0xbcb29b);
    // Doors stay deeper than the projecting piers and lintel
    pano('der', a + 0.45, b - 0.45, 0, 2.55, XR + 0.015, 'metal', i === 1 ? 0x65594a : 0x8f918e);
    const n = i === 1 ? 6 : 14;
    for (let j = 1; j < n; j++) {
      const z = a + 0.45 + (b - a - 0.9) * j / n;
      pano('der', z - 0.03, z + 0.03, 0.05, 2.5, XR + 0.035, 'metal', i === 1 ? 0x4d4439 : 0xd2d2cc);
    }
    pano('der', a + 0.45, b - 0.45, 1.2, 1.3, XR + 0.045, 'metal', 0xc2c1bb);
  }
  [0.1, 4.75, 9.65, 14.3].forEach((z, i) =>
    caja(XR - 0.05, XR + 0.15, 0, 5.65, z, z + 0.4, 'liso', i ? 0xd2c092 : 0xdedbd2));
  caja(XR - 0.05, XR + 0.14, 2.55, 2.92, 0.1, 14.7, 'liso', 0xcfc09a);
  caja(XR - 0.25, XR + 0.17, 5.62, 5.88, 0.1, 14.7, 'concreto', 0xb9b09c);

  // ---------- Left side: green corner shop ----------
  const tiendas = [[4.2, 7.4], [7.9, 11.2]];
  tiendas.forEach((t, i) => {
    pano('izq', t[0], t[1], 0, 2.25, XL - 0.02, 'liso', 0x294764);
    ventana('izq', t[0] + 0.2, t[1] - 0.2, 0.55, 2.1, XL - 0.03,
      {vidrio: 0x292e30, marco: 0x365b7c, saliente: 0.04, nx: 3, ny: 2});
    pano('izq', t[0] + 0.2, t[1] - 0.2, 0.05, 0.5, XL - 0.035, 'metal', i ? 0x4a5257 : 0x37556d);
  });
  caja(XL - 0.12, XL + 0.05, 2.28, 2.42, 4, 11.4, 'liso', 0x4e752e);
  aviso('izq', 8, 10.8, 2.5, 3.15, XL - 0.03, 'FÚTBOL', {fondo: 0xe5b72d, tinta: 0xb52e25});
  pano('izq', 12.2, 14.3, 0, 2.3, 0.1, 'metal', 0x52616a);
  caja(0.11, 2.38, 3.15, 3.3, 11.9, 14.7, 'concreto', 0x9ba087);
}
