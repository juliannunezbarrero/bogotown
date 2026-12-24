export const medidas = { ancho: 13.0, fondo: 25.3, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.9, D = 24.5, G = 5.3, TOP = 11.8, ROOF = 11.4;
  const BROWN = 0x40372f, BROWN2 = 0x4a4037, JOINT = 0x211c18, FRAME = 0x2b2622;
  const PARTY = 0xb3b1aa, DARK = 0x34353a, GLASS = 0x858b84, GLASS2 = 0x747b76, CURTAIN = 0xc9c4b2;
  const GROUND = 0x5f6a63, PINK = 0x9c7265;

  // ---- Massing ----
  caja(0, W, 0, G, 1.6, D, 'concreto', PARTY);
  caja(0, 4.8, 0, G, 0, 1.6, 'liso', FRAME);
  caja(8.6, W, 0, G, 0, 1.6, 'liso', FRAME);
  caja(0, W, G, ROOF, 0, D, 'concreto', PARTY);
  caja(4.8, 8.6, 0, 0.12, 0, 1.6, 'concreto', 0x8a857c);

  // ---- Roof and parapets ----
  techo(0.2, W - 0.2, 0.25, D - 0.2, ROOF + 0.015, 'concreto', 0x77756f);
  caja(0, W, ROOF, TOP, 0, 0.25, 'liso', BROWN);
  caja(0, 0.2, ROOF, TOP, 0.25, D, 'concreto', PARTY);
  caja(W - 0.2, W, ROOF, TOP, 0.25, D, 'liso', DARK);
  caja(0.2, W - 0.2, ROOF, TOP, D - 0.2, D, 'concreto', PARTY);
  caja(5, 7.5, ROOF, 11.7, 9, 12, 'metal', 0x8b9294);
  caja(1.7, 1.77, ROOF, 13.0, 3, 3.07, 'metal', 0x55524e);

  // ---- Undulating upper facade (faceted in plan) ----
  const V = [[0, -0.6], [1.2, -0.9], [2.2, -0.9], [3.3, -0.6], [3.8, -0.3],
             [8.2, -0.3], [8.8, -0.55], [9.7, -1.0], [11.5, -1.25], [W, -1.15]];
  const zf = (x) => {
    for (let i = 0; i < V.length - 1; i++) {
      const a = V[i], b = V[i + 1];
      if (x <= b[0]) return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]);
    }
    return V[V.length - 1][1];
  };
  const X = [0, 0.5, 1.2, 2.2, 3.3, 3.8, 4.25, 5.05, 5.85, 6.65, 7.45, 8.2,
             8.5, 8.8, 9.7, 10.6, 11.5, 12.4, W];
  const front = (a, b, y0, y1, off, m, c) => {
    const za = zf(a) - off, zb = zf(b) - off;
    cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], m, c);
  };
  const shelf = (a, b, y, off0, off1, c) => {
    cuad([a, y, zf(a) - off0], [b, y, zf(b) - off0],
         [b, y, zf(b) - off1], [a, y, zf(a) - off1], 'liso', c);
  };
  const bands = [[G, 6.25], [8.35, 9.15], [10.95, TOP]];
  const rows = [[6.25, 8.35], [9.15, 10.95]];
  const BO = 0.08;

  for (let i = 0; i < X.length - 1; i++) {
    const a = X[i], b = X[i + 1];
    bands.forEach((q, k) => {
      front(a, b, q[0], q[1], BO, 'metal', (i + k) % 3 === 0 ? BROWN2 : BROWN);
      if (k > 0) shelf(a, b, q[0], 0, BO, JOINT);
      if (k < 2) shelf(a, b, q[1], 0, BO, BROWN2);
    });
    rows.forEach((r, k) => {
      const lit = (k === 0 && (i === 8 || i === 14)) || (k === 1 && (i === 7 || i === 9));
      front(a, b, r[0], r[1], 0, 'vidrio', (i + k) % 2 ? GLASS : GLASS2);
      if (lit) front(a + 0.1, a + 0.4, r[0], r[1], 0.015, 'liso', CURTAIN);
      front(a, b, r[0], r[0] + 0.07, 0.05, 'metal', FRAME);
      front(a, b, r[1] - 0.07, r[1], 0.05, 'metal', FRAME);
    });
    // soffit and parapet cap
    cuad([a, G, 0], [b, G, 0], [b, G, zf(b) - BO], [a, G, zf(a) - BO], 'liso', 0x3a3430);
    cuad([a, TOP, 0], [b, TOP, 0], [b, TOP, zf(b) - BO], [a, TOP, zf(a) - BO], 'metal', BROWN2);
  }

  // mullions and cladding joints
  for (let i = 0; i < X.length; i++) {
    const a = Math.max(0, X[i] - 0.035), b = Math.min(W, X[i] + 0.035);
    rows.forEach((r) => {
      front(a, b, r[0], r[1], 0.06, 'metal', FRAME);
      cuad([a, r[0], zf(a)], [a, r[1], zf(a)], [a, r[1], zf(a) - 0.06], [a, r[0], zf(a) - 0.06], 'metal', FRAME);
      cuad([b, r[0], zf(b)], [b, r[1], zf(b)], [b, r[1], zf(b) - 0.06], [b, r[0], zf(b) - 0.06], 'metal', FRAME);
    });
    const c = Math.max(0, X[i] - 0.013), d = Math.min(W, X[i] + 0.013);
    bands.forEach((q) => front(c, d, q[0], q[1], BO + 0.012, 'liso', JOINT));
  }

  // left end of the projecting facade
  pano('izq', -0.68, 0, G, TOP, 0, 'metal', BROWN);

  // right end: glazing and cladding wrap around the corner
  pano('der', -1.23, 1.6, G, TOP, W, 'metal', BROWN);
  bands.forEach((q) => {
    pano('der', -1.23, 1.6, q[0], q[1], W + 0.03, 'metal', BROWN);
    [-0.25, 0.65].forEach((z) => pano('der', z - 0.013, z + 0.013, q[0], q[1], W + 0.04, 'liso', JOINT));
  });
  rows.forEach((r) => ventana('der', -1.14, 1.55, r[0], r[1], W + 0.01,
    { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1, saliente: 0.05 }));

  // dark right-hand party wall
  pano('der', 1.6, D, 0, TOP, W + 0.012, 'liso', DARK);

  // ---- Ground floor: tall glazing and recessed entrance ----
  ventana('frente', 0.08, 4.74, 0.22, 5.2, 0, { vidrio: GROUND, marco: FRAME, nx: 4, ny: 1 });
  ventana('frente', 8.66, 12.82, 0.22, 5.2, 0, { vidrio: 0x4f5853, marco: FRAME, nx: 4, ny: 1 });
  ventana('der', 0.1, 1.5, 0.22, 5.2, W + 0.01, { vidrio: GROUND, marco: FRAME, saliente: 0.05 });
  ventana('der', 0.1, 1.5, 0.22, 5.2, 4.8, { vidrio: GROUND, marco: FRAME });
  ventana('izq', 0.1, 1.5, 0.22, 5.2, 8.6, { vidrio: GROUND, marco: FRAME });
  ventana('frente', 4.88, 8.52, 2.75, 5.2, 1.6, { vidrio: 0x4a524e, marco: FRAME, nx: 4, ny: 1 });
  ventana('frente', 4.88, 5.75, 0.14, 2.7, 1.6, { vidrio: 0x4a524e, marco: FRAME });
  ventana('frente', 5.8, 7.6, 0.14, 2.7, 1.6, { vidrio: 0x3c4441, marco: 0x1e1b19, nx: 2, ny: 1, grosor: 0.09 });
  ventana('frente', 7.65, 8.52, 0.14, 2.7, 1.6, { vidrio: 0x4a524e, marco: FRAME });
  caja(6.58, 6.62, 1.0, 1.5, 1.5, 1.6, 'metal', 0xb0b0ac);
  caja(6.78, 6.82, 1.0, 1.5, 1.5, 1.6, 'metal', 0xb0b0ac);

  // two round pinkish columns
  [5.3, 7.7].forEach((cx) => {
    const n = 14, R = 0.28, cz = 0.4;
    for (let i = 0; i < n; i++) {
      const t0 = 2 * Math.PI * i / n, t1 = 2 * Math.PI * (i + 1) / n;
      const x0 = cx + R * Math.cos(t0), z0 = cz + R * Math.sin(t0);
      const x1 = cx + R * Math.cos(t1), z1 = cz + R * Math.sin(t1);
      cuad([x0, 0, z0], [x1, 0, z1], [x1, G, z1], [x0, G, z0], 'concreto', PINK);
    }
  });

  // ---- Signs ----
  caja(3.7, 8.3, 4.5, 5.55, -0.5, -0.33, 'metal', 0xa5a5a0);
  pano('frente', 3.76, 8.24, 4.56, 5.49, -0.506, 'liso', 0x4b4a48);
  aviso('frente', 5.5, 8.22, 5.02, 5.47, -0.515, 'EDIFICIO 4 PISOS', { fondo: 0x4b4a48, tinta: 0xf0f0ec });
  aviso('frente', 5.5, 8.22, 4.58, 5.02, -0.515, '571 602 8999', { fondo: 0x4b4a48, tinta: 0xf0f0ec });
  // torn white banner hanging across the sign
  cuad([3.72, 5.0, -0.53], [3.6, 3.95, -0.56], [5.8, 4.5, -0.55], [8.0, 5.5, -0.53], 'liso', 0xdedfdc);

  aviso('frente', 1.2, 2.2, 6.95, 7.75, -0.97, 'ARRIENDO', { fondo: 0xe6e5e0, tinta: 0x37383c });
  aviso('frente', 9.74, 10.65, 9.75, 10.55, -1.21, 'ARRIENDO', { fondo: 0xe6e5e0, tinta: 0x37383c });
  aviso('frente', 6.7, 7.4, 7.35, 7.95, -0.33, 'ARRIENDO', { fondo: 0xe3d5d0, tinta: 0xb5473f });
  aviso('frente', 9.85, 10.55, 1.6, 2.3, -0.03, 'ARRIENDO', { fondo: 0xe8e8e4, tinta: 0xb5473f });

  // ---- Back facade (inferred) ----
  [3.3, 6.35, 9.15].forEach((y) => {
    for (let i = 0; i < 4; i++) {
      const a = 0.9 + i * 2.95;
      ventana('fondo', a, a + 2.1, y, y + 1.5, D, { vidrio: GLASS2, marco: FRAME, nx: 3, ny: 1 });
    }
  });
  pano('fondo', 5.2, 7.7, 0, 2.5, D + 0.02, 'metal', 0x55524e);
  ventana('fondo', 0.9, 3.0, 1.0, 2.4, D, { vidrio: GLASS2, marco: FRAME, nx: 2, ny: 1 });
  ventana('fondo', 9.75, 11.85, 1.0, 2.4, D, { vidrio: GLASS2, marco: FRAME, nx: 2, ny: 1 });
}
