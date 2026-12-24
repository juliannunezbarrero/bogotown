export const medidas = { ancho: 12.7, fondo: 18.8, alto: 4.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.7, D = 18.8, X0 = 0.15, X1 = 12.55, ZB = 18.65;
  const B = 0.7, YL = 4.0, YP = 4.8, YR = 4.05, XP = 8.9;
  const verde = 0x6f8f35, verdeOsc = 0x2f4a26, verdeCl = 0xa9b765, crema = 0xc9c88c;
  const azul = 0x4f86a0, blanco = 0xe6e6e0, negro = 0x1c1b1d, terracota = 0xb5603f;
  const ry = x => x < XP ? YL + (YP - YL) * x / XP : YP + (YR - YP) * (x - XP) / (W - XP);

  // ---------- massing ----------
  caja(X0, X1, 0, B, 0, ZB, 'concreto', 0x8b8478);
  caja(X0, X1, B, 3.9, 0, ZB, 'liso', verde);
  // gables under the low pitched roof
  for (const [z, c] of [[0, verde], [ZB, 0xb9b8a8]]) {
    cuad([X0, 3.9, z], [XP, 3.9, z], [XP, YP - 0.03, z], [X0, ry(X0) - 0.03, z], 'liso', c);
    cuad([XP, 3.9, z], [X1, 3.9, z], [X1, ry(X1) - 0.03, z], [XP, YP - 0.03, z], 'liso', c);
  }
  // roof slopes, with overhang and white edge
  const zf = -0.25;
  cuad([0, YL, zf], [XP, YP, zf], [XP, YP, D], [0, YL, D], 'metal', 0xb9bab5);
  cuad([XP, YP, zf], [W, YR, zf], [W, YR, D], [XP, YP, D], 'metal', 0xb9bab5);
  for (const z of [zf, D]) {
    cuad([0, YL - 0.14, z], [XP, YP - 0.14, z], [XP, YP, z], [0, YL, z], 'liso', blanco);
    cuad([XP, YP - 0.14, z], [W, YR - 0.14, z], [W, YR, z], [XP, YP, z], 'liso', blanco);
  }
  cuad([0, YL - 0.14, zf], [XP, YP - 0.14, zf], [XP, YP - 0.14, 0], [0, YL - 0.14, 0], 'liso', 0xcfcfc8);
  cuad([XP, YP - 0.14, zf], [W, YR - 0.14, zf], [W, YR - 0.14, 0], [XP, YP - 0.14, 0], 'liso', 0xcfcfc8);
  caja(0, X0, YL - 0.16, YL - 0.01, zf, D, 'liso', blanco);
  caja(X1, W, YR - 0.16, YR - 0.01, zf, D, 'liso', blanco);
  for (let i = 1; i < 19; i++) {
    const z = i * 0.98;
    cuad([0.02, YL - 0.002, z], [XP, YP - 0.002, z], [XP, YP - 0.002, z + 0.05], [0.02, YL + 0.004, z + 0.05], 'metal', 0x999b98);
  }

  // ---------- long concrete steps below the mural ----------
  for (let i = 0; i < 3; i++) {
    const y = B - i * 0.23, z = -0.5 * (i + 1);
    caja(X0, X1, 0, y, z, z + 0.5, 'concreto', 0x857c70);
    pano('frente', X0, X1, y - 0.06, y, z - 0.01, 'concreto', 0xa39788);
    techo(X0, X1, z + 0.02, z + 0.4, y + 0.008, 'ladrillo', 0x98705f);
  }

  // ---------- mural drawing helpers ----------
  const P = (cara, a, y, k) => {
    const o = 0.012 * k;
    return cara === 'frente' ? [a, y, -o] : cara === 'der' ? [X1 + o, y, a] : [X0 - o, y, a];
  };
  const q = (cara, pts, color, k) => cuad(P(cara, pts[0][0], pts[0][1], k), P(cara, pts[1][0], pts[1][1], k),
    P(cara, pts[2][0], pts[2][1], k), P(cara, pts[3][0], pts[3][1], k), 'liso', color);
  const elipse = (cara, cx, cy, rx, r2, color, k, n = 8, rot = 0) => {
    const c = Math.cos(rot), s = Math.sin(rot);
    const T = (u, v) => [cx + u * c - v * s, cy + u * s + v * c];
    for (let i = 0; i < n; i++) {
      const a = 0.12 + (Math.PI - 0.24) * i / n, b = 0.12 + (Math.PI - 0.24) * (i + 1) / n;
      const ua = rx * Math.cos(a), va = r2 * Math.sin(a), ub = rx * Math.cos(b), vb = r2 * Math.sin(b);
      q(cara, [T(ua, -va), T(ub, -vb), T(ub, vb), T(ua, va)], color, k);
    }
  };
  const hoja = (cara, x, y, ang, len, w, color, k) => {
    const c = Math.cos(ang), s = Math.sin(ang), m = len * 0.42;
    q(cara, [[x, y], [x + c * m + s * w, y + s * m - c * w], [x + c * len, y + s * len], [x + c * m - s * w, y + s * m + c * w]], color, k);
  };
  const F = 'frente';

  // ---------- jungle background ----------
  pano(F, X0, X1, 3.62, 3.9, -0.008, 'liso', 0x84a044);
  const fondoHojas = [
    [3.9, 1.0, 1.9], [4.1, 1.7, 0.6], [4.6, 1.0, 1.2], [3.9, 2.5, 1.1], [4.7, 2.3, 2.2], [4.3, 3.0, 0.5],
    [5.0, 3.0, 1.2], [3.6, 0.8, 0.8], [5.1, 0.85, 1.9], [7.6, 0.8, 1.1], [7.8, 1.3, 0.5], [8.1, 0.8, 1.9],
    [7.75, 2.1, 1.3], [7.6, 3.0, 0.7], [8.2, 3.2, 1.3], [10.6, 0.8, 1.2], [11.0, 0.85, 0.7], [11.5, 0.8, 1.9],
    [11.7, 0.8, 1.0], [12.1, 0.8, 1.5], [10.7, 3.5, 0.2], [11.6, 3.5, 0.3], [0.5, 3.2, 1.6], [0.4, 2.7, 1.1]
  ];
  fondoHojas.forEach((h, i) => {
    hoja(F, h[0] + 0.08, h[1] - 0.04, h[2] + 0.25, 0.72, 0.17, verdeOsc, 1);
    hoja(F, h[0], h[1], h[2], 0.66, 0.12, i % 3 === 0 ? crema : i % 3 === 1 ? verdeCl : 0x50752f, 2);
  });

  // ---------- small bird, left ----------
  elipse(F, 1.45, 1.65, 1.2, 0.93, 0x9a8a80, 3, 12);
  elipse(F, 1.85, 1.55, 0.95, 0.82, 0xc9744a, 4, 12);
  elipse(F, 2.0, 2.9, 1.25, 0.9, 0xb09a88, 5, 14);
  elipse(F, 1.75, 2.55, 0.95, 0.6, 0xc99a7c, 6, 12);
  elipse(F, 2.5, 3.45, 0.75, 0.27, 0x8a7d78, 6, 8, -0.2);
  elipse(F, 0.7, 2.1, 0.45, 0.95, 0x8d8b90, 6, 8, -0.25);
  for (let i = 0; i < 9; i++) hoja(F, 0.9 + (i % 3) * 0.5, 2.6 + Math.floor(i / 3) * 0.3, 3.5, 0.32, 0.05, i % 2 ? 0xddc6ae : 0x7d6d66, 7);
  for (let i = 0; i < 8; i++) hoja(F, 1.2 + (i % 4) * 0.38, 2.1 - Math.floor(i / 4) * 0.45, -1.8, 0.42, 0.07, i % 2 ? 0xe08a55 : 0xa9573a, 7);
  elipse(F, 2.42, 3.2, 0.24, 0.22, 0xd8c8b4, 7, 8);
  elipse(F, 2.42, 3.2, 0.17, 0.17, 0x17171b, 8, 8);
  elipse(F, 2.48, 3.26, 0.045, 0.045, 0xffffff, 9, 4);
  q(F, [[2.8, 2.72], [3.1, 2.98], [3.4, 2.85], [3.65, 2.35]], 0x3a4152, 8);
  q(F, [[2.8, 2.72], [3.1, 2.55], [3.45, 2.45], [3.2, 2.74]], 0x737b8d, 9);
  [[0.5, 1.6], [0.9, 1.2], [1.35, 1.9], [1.9, 1.3], [2.4, 1.8], [2.8, 1.2], [3.1, 1.7]].forEach((h, i) =>
    hoja(F, h[0], 0.74, h[1], 0.85, 0.17, i % 2 ? verdeOsc : crema, 9));

  // ---------- parrot, centre ----------
  elipse(F, 6.95, 2.0, 0.65, 1.22, 0xb8503f, 3, 12, -0.12);
  elipse(F, 6.65, 3.25, 0.82, 0.58, 0x3f7a35, 4, 12);
  elipse(F, 7.15, 3.05, 0.42, 0.52, 0xc9745c, 5, 10);
  elipse(F, 6.55, 3.1, 0.36, 0.27, 0xddd8cc, 6, 8, -0.3);
  q(F, [[6.25, 3.2], [6.0, 2.95], [6.15, 2.7], [6.5, 2.95]], 0x2a2a2c, 7);
  elipse(F, 6.95, 3.28, 0.09, 0.09, 0xe9d9a0, 7, 6);
  elipse(F, 6.95, 3.28, 0.05, 0.05, negro, 8, 5);
  elipse(F, 6.05, 1.95, 0.8, 1.05, 0x1d2c46, 5, 12, -0.35);
  const plumas = [0x2f5f9c, 0x24447c, 0x3d7fae, 0x1f3560];
  for (let f = 0; f < 4; f++) for (let i = 0; i < 7; i++) {
    const x = 5.72 + i * 0.23 - f * 0.1, y = 2.72 - f * 0.36;
    hoja(F, x, y, -1.95 + i * 0.05, f === 3 ? 0.85 : 0.68, 0.1, f === 0 ? (i % 2 ? 0x3e8060 : 0x74906b) : plumas[(i + f) % 4], 6 + f);
  }
  for (let i = 0; i < 4; i++) hoja(F, 5.65 + i * 0.2, 2.98 - i * 0.04, -2.2, 0.38, 0.07, i % 2 ? 0xd4d6cd : 0x35383c, 10);

  // ---------- woman with headdress ----------
  const cx = 9.5;
  elipse(F, cx, 3.2, 0.98, 0.72, 0xc98d35, 3, 14);
  for (let i = 0; i < 9; i++) {
    const a = 0.35 + i * 0.305;
    hoja(F, cx + 0.35 * Math.cos(a), 3.2 + 0.22 * Math.sin(a), a, 0.48, 0.09, i % 2 ? 0xe5bd58 : 0xa95a2c, 4);
  }
  elipse(F, cx, 2.1, 0.88, 1.32, negro, 5, 14);
  q(F, [[8.72, 0.72], [10.28, 0.72], [10.3, 2.0], [8.7, 2.0]], negro, 5);
  q(F, [[9.25, 0.74], [9.75, 0.74], [9.8, 1.5], [9.2, 1.5]], 0x8a5a40, 6);
  elipse(F, cx, 2.1, 0.62, 0.98, 0xb98262, 7, 14);
  elipse(F, 9.72, 2.0, 0.34, 0.78, 0xcf9c78, 8, 8);
  for (const s of [-1, 1]) {
    elipse(F, cx + s * 0.3, 2.45, 0.29, 0.2, 0x9c3a35, 9, 8, s * 0.15);
    elipse(F, cx + s * 0.28, 2.45, 0.17, 0.085, 0xe8e4da, 10, 6);
    elipse(F, cx + s * 0.28, 2.45, 0.07, 0.08, 0x3d5a55, 11, 6);
    q(F, [[cx + s * 0.1, 2.64], [cx + s * 0.5, 2.72], [cx + s * 0.52, 2.76], [cx + s * 0.1, 2.7]], negro, 11);
    for (let i = 0; i < 4; i++) {
      hoja(F, cx + s * 0.86, 2.15 - i * 0.3, -Math.PI / 2 + s * 0.22, 0.55, 0.13, i % 2 ? 0xe0a93a : 0xd9d2b8, 8 + (i % 2));
      hoja(F, cx + s * 0.86, 1.88 - i * 0.3, -Math.PI / 2 + s * 0.22, 0.24, 0.07, i % 2 ? 0x8c2f28 : negro, 10);
    }
  }
  q(F, [[cx - 0.05, 2.4], [cx + 0.05, 2.4], [cx + 0.12, 1.88], [cx - 0.12, 1.88]], 0xe0b592, 9);
  elipse(F, cx, 1.58, 0.22, 0.09, 0x9d3038, 9, 8);
  q(F, [[cx - 0.2, 1.575], [cx + 0.2, 1.575], [cx + 0.2, 1.59], [cx - 0.2, 1.59]], 0x4a1518, 10);
  // patterned headband
  for (let i = 0; i < 8; i++) {
    const a = cx - 0.88 + i * 0.22, b = a + 0.22;
    const h = x => 2.84 + 0.22 * (1 - Math.pow((x - cx) / 0.88, 2));
    q(F, [[a, h(a)], [b, h(b)], [b, h(b) + 0.28], [a, h(a) + 0.28]], negro, 10);
    q(F, [[a + 0.02, h(a) + 0.05], [a + 0.06, h(a) + 0.04], [b - 0.02, h(b) + 0.23], [b - 0.06, h(b) + 0.24]], 0xf0ede2, 11);
    q(F, [[a + 0.02, h(a) + 0.23], [a + 0.06, h(a) + 0.24], [b - 0.02, h(b) + 0.05], [b - 0.06, h(b) + 0.04]], 0xf0ede2, 11);
  }

  // ---------- red graffiti and flowers by the windows ----------
  for (const x0 of [10.75, 11.7]) for (let i = 0; i < 4; i++) {
    const x = x0 + i * 0.15;
    q(F, [[x, 3.5], [x + 0.12, 3.53], [x + 0.13, 3.75], [x + 0.01, 3.72]], 0xa8322f, 3);
    q(F, [[x + 0.045, 3.57], [x + 0.08, 3.58], [x + 0.085, 3.67], [x + 0.05, 3.66]], 0xe3c9b0, 4);
  }
  [[10.95, 1.45], [11.55, 1.3], [12.2, 1.4]].forEach(f => {
    for (let i = 0; i < 5; i++) hoja(F, f[0], f[1], i * 1.257 + 0.3, 0.22, 0.06, 0xc77968, 4);
    elipse(F, f[0], f[1], 0.05, 0.05, 0xe5c86a, 5, 4);
  });

  // ---------- barred windows of the main facade ----------
  const reja = { vidrio: 0x46525a, marco: 0xc9cbc6, grosor: 0.05, saliente: 0.08 };
  ventana(F, 7.88, 8.4, 2.4, 3.5, -0.03, { ...reja, marco: 0x3d423d, nx: 4, ny: 4 });
  ventana(F, 10.6, 11.42, 1.9, 3.4, -0.03, { ...reja, nx: 6, ny: 8 });
  ventana(F, 11.58, 12.38, 1.9, 3.4, -0.03, { ...reja, nx: 6, ny: 8 });

  // ---------- left side: blue wall, wide barred windows, painted diamonds ----------
  pano('izq', 0.12, ZB, B, 3.84, X0 - 0.006, 'liso', azul);
  pano('izq', 0.12, ZB, B, 1.35, X0 - 0.012, 'liso', 0x35505f);
  for (let i = 0; i < 6; i++) {
    const z = 0.75 + i * 3.02;
    ventana('izq', z, z + 1.95, 1.6, 3.35, X0 - 0.015, { ...reja, saliente: 0.06, marco: 0xd9dcd8, nx: 8, ny: 6 });
    if (i < 5) {
      const m = z + 2.48;
      q('izq', [[m - 0.32, 2.5], [m, 1.75], [m + 0.32, 2.5], [m, 3.25]], 0xd2ad45, 2);
      q('izq', [[m - 0.19, 2.5], [m, 2.05], [m + 0.19, 2.5], [m, 2.95]], i % 2 ? 0xb4583e : 0x2f6d86, 3);
    }
    hoja('izq', z + 0.3, 0.8, 1.1, 0.7, 0.13, verde, 2);
    hoja('izq', z + 1.3, 0.8, 1.9, 0.7, 0.13, verdeCl, 2);
  }
  // terracotta downpipes, the first one at the street corner
  for (const z of [0.12, 6.45, 12.5]) {
    caja(0.03, X0, 0.75, YL - 0.15, z, z + 0.12, 'liso', terracota);
    caja(0.0, X0, 0.6, 0.78, z - 0.02, z + 0.14, 'liso', 0xb6a15a);
  }
  caja(0.0, X0, 3.62, 3.86, 0.08, 0.3, 'liso', terracota);

  // ---------- right side: green door, steps and leopard mural ----------
  const R = 'der';
  elipse(R, 1.45, 2.35, 1.2, 1.42, 0xd9d6c9, 1, 14);
  pano(R, 0.3, 2.6, B, 2.2, X1 + 0.012, 'liso', 0xd9d6c9);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 7; i++) {
    const z = 0.48 + i * 0.32 + (j % 2) * 0.12, y = 0.88 + j * 0.32;
    if (z > 2.5 || (y > 3.2 && (z < 0.85 || z > 2.1))) continue;
    elipse(R, z, y, 0.085, 0.06, 0x242322, 2, 4, (i + j) * 0.7);
  }
  elipse(R, 0.95, 2.95, 0.26, 0.15, negro, 3, 8, -0.3);
  elipse(R, 0.95, 2.95, 0.17, 0.1, 0x7fae4e, 4, 6, -0.3);
  elipse(R, 0.95, 2.95, 0.05, 0.08, negro, 5, 5);
  elipse(R, 0.9, 1.75, 0.48, 0.6, negro, 3, 10);
  elipse(R, 0.88, 1.6, 0.3, 0.42, 0xbd6675, 4, 8);
  q(R, [[0.65, 2.25], [0.8, 2.28], [0.76, 1.85], [0.72, 1.85]], 0xf0ead6, 5);
  q(R, [[1.05, 2.25], [1.2, 2.2], [1.12, 1.82], [1.08, 1.82]], 0xf0ead6, 5);
  pano(R, 2.85, 3.95, B, 2.95, X1 + 0.012, 'metal', 0x4c6a2f);
  pano(R, 2.95, 3.37, B + 0.1, 2.85, X1 + 0.024, 'metal', 0x65853a);
  pano(R, 3.43, 3.85, B + 0.1, 2.85, X1 + 0.024, 'metal', 0x65853a);
  caja(X1, W, 0, 0.55, 2.75, 4.05, 'concreto', 0x7a5c50);
  for (let i = 0; i < 5; i++) {
    const z = 4.4 + i * 0.5;
    hoja(R, z, 0.8, 1.2 + (i % 3) * 0.35, 1.2, 0.2, i % 2 ? crema : verdeOsc, 1);
    if (i % 2 === 0) for (let k = 0; k < 5; k++) hoja(R, z + 0.2, 2.4, k * 1.257, 0.36, 0.1, 0xc4624e, 2);
  }
  pano(R, 7.2, ZB, B, 3.88, X1 + 0.006, 'liso', 0xc3bfae);

  // ---------- back ----------
  pano('fondo', X0, X1, B, 3.9, ZB + 0.006, 'liso', 0xb9b8a8);
  for (const x of [1.6, 5.0, 9.6]) {
    ventana('fondo', x, x + 1.5, 1.8, 3.2, ZB + 0.01, { ...reja, nx: 4, ny: 4 });
  }
  pano('fondo', 7.6, 8.55, B, 2.85, ZB + 0.015, 'metal', 0x4a5a55);
}
