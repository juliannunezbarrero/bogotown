export const medidas = { ancho: 69.8, fondo: 23.8, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e4, BL2 = 0xdcdbd6, NEGRO = 0x1b1b1f;
  const TEJ = [0xb27a5b, 0xa66d50, 0xbb8564, 0x9c6549];
  const N = 11, X0 = 0.1, X1 = 69.7, M = (X1 - X0) / N;
  const ZF = 5, ZB = 16;               // house front and back planes
  const ZE = 4.6, YE = 6.95;           // front eave
  const ZR = 12.5, YR = 10;            // ridge
  const ZT = 16.2, YT = 7.2;           // rear eave

  // Clay tile slope: ridged strips
  const teja = (x0, x1, y0, z0, y1, z1, n, s) => {
    const w = (x1 - x0) / n, h = Math.min(0.1, w * 0.3);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const c = TEJ[(i * 7 + s * 3 + ((i * i) % 5)) % 4];
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  };

  // Water tank, octagonal
  const tanque = (cx, cz, y0, y1, r, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = Math.PI * (i + 0.5) / 4;
      p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < 8; i++) {
      const a = p[i], b = p[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', col);
    }
    const q = i => [p[i][0], y1, p[i][1]];
    cuad(q(0), q(1), q(2), q(3), 'liso', col);
    cuad(q(0), q(3), q(4), q(7), 'liso', col);
    cuad(q(4), q(5), q(6), q(7), 'liso', col);
  };

  // ---------- Main volume and patio floor ----------
  caja(X0, X1, 0, 7.05, ZF, ZB, 'liso', BL);
  caja(X0, X1, 0, 0.08, 0.05, ZF, 'concreto', 0x9a8f86);

  // ---------- Party walls rising above the roofs ----------
  for (let k = 0; k <= N; k++) {
    const c = X0 + k * M;
    const a = Math.max(X0, c - 0.13), b = Math.min(X1, c + 0.13);
    const u = 0.42;
    caja(a, b, 0, 7.0, ZE, ZF, 'liso', BL);
    for (const x of [a, b]) {
      cuad([x, 6.9, ZE], [x, 6.9, ZR], [x, YR + u, ZR], [x, YE + u, ZE], 'liso', BL);
      cuad([x, 6.9, ZR], [x, 6.9, ZT], [x, YT + u, ZT], [x, YR + u, ZR], 'liso', BL);
    }
    inclinado(a, b, YE + u, ZE, YR + u, ZR, 'liso', BL2);
    cuad([a, YR + u, ZR], [b, YR + u, ZR], [b, YT + u, ZT], [a, YT + u, ZT], 'liso', BL2);
    pano('frente', a, b, 6.9, YE + u, ZE, 'liso', BL);
    caja(a, b, 6.7, YT, ZB, ZT, 'liso', BL);
    pano('fondo', a, b, 6.9, YT + u, ZT, 'liso', BL);
  }

  // ---------- Houses ----------
  const vid = [0x8b9493, 0x737d7e, 0x9a9f9b, 0x68736f];
  for (let i = 0; i < N; i++) {
    const x = X0 + i * M, a = x + 0.13, b = x + M - 0.13, m = (a + b) / 2;
    // roof
    teja(a, b, YE, ZE, YR, ZR, 18, i);
    teja(a, b, YT, ZT, YR, ZR, 12, i + 1);
    caja(a, b, 6.8, 6.95, ZE + 0.05, ZF, 'liso', BL2);
    pano('fondo', a, b, 7.0, 7.32, ZB, 'liso', BL);

    // upper floor: two wide windows, nearly party wall to party wall
    ventana('frente', a + 0.15, m - 0.1, 4.95, 6.6, ZF, {vidrio: vid[i % 4], marco: 0xe4e4e0, nx: 2, saliente: 0.08});
    ventana('frente', m + 0.1, b - 0.15, 4.95, 6.6, ZF, {vidrio: vid[(i + 1) % 4], marco: 0xe4e4e0, nx: 2, saliente: 0.08});
    caja(a, b, 4.68, 4.84, ZF - 0.18, ZF, 'liso', BL2);
    // ground floor facing the patio
    ventana('frente', a + 0.4, a + 3.0, 0.7, 2.6, ZF, {vidrio: 0x4d5656, marco: 0xe0e0dc, nx: 2});
    caja(b - 1.8, b - 0.8, 0.08, 2.4, ZF - 0.06, ZF, 'liso', 0x5a3d2b);

    // back
    ventana('fondo', a + 0.5, a + 2.5, 4.4, 5.9, ZB, {vidrio: 0x6d7879, marco: 0xe0e0dc, nx: 2});
    ventana('fondo', b - 2.1, b - 0.6, 4.4, 5.9, ZB, {vidrio: 0x6d7879, marco: 0xe0e0dc, nx: 2});
    ventana('fondo', a + 0.5, a + 3.2, 0.3, 2.5, ZB, {vidrio: 0x566163, marco: 0xe0e0dc, nx: 3});

    // chimney
    const cx = x + 1.35, cz = ZR - 0.3;
    caja(cx - 0.3, cx + 0.3, 9.4, 10.75, cz - 0.3, cz + 0.3, 'liso', BL);
    pano('frente', cx - 0.17, cx + 0.17, 10.35, 10.65, cz - 0.31, 'liso', 0x3a3633);
    pano('der', cz - 0.17, cz + 0.17, 10.35, 10.65, cx + 0.31, 'liso', 0x3a3633);
    caja(cx - 0.4, cx + 0.4, 10.75, 10.88, cz - 0.4, cz + 0.4, 'liso', BL2);

    // water tanks
    if (i === 2 || i === 4 || i === 9 || i === 10) {
      const tx = x + 3.3, tz = 11.6;
      caja(tx - 0.6, tx + 0.6, 9.0, 9.95, tz - 0.6, tz + 0.6, 'liso', BL2);
      const col = i === 10 ? 0x2f66a3 : 0x202226;
      tanque(tx, tz, 9.95, 10.75, 0.55, col);
      tanque(tx, tz, 10.75, 10.9, 0.3, col);
    }
  }

  // ---------- Street wall ----------
  const H = 3.2, E = 0.3;
  let ini = X0;
  for (let i = 0; i < N; i++) {
    const x = X0 + i * M;
    // barred window
    const reja = (w0, w1) => {
      ventana('frente', w0, w1, 0.9, 2.1, 0, {vidrio: 0x17181b, marco: 0x1d1d20, nx: 8, grosor: 0.05});
    };
    reja(x + 0.3, x + 2.35);
    if (i === 0) {
      // left end: blank wall with a second window and the street plaque
      reja(x + 3.9, x + 5.9);
      caja(x + 2.9, x + 3.4, 2.25, 2.5, -0.03, 0, 'liso', 0x2f5f4c);
      continue;
    }
    const g0 = x + 2.75, g1 = x + 5.75;
    caja(ini, g0, 0, H, 0, E, 'liso', BL);
    ini = g1;
    // utility box
    caja(x + 2.1, x + 2.5, 0.15, 0.55, -0.03, 0, 'metal', 0x2b2b2d);

    // recessed gate with raised panels
    const gc = i < 3 ? 0x261d2d : NEGRO, gp = i < 3 ? 0x32273a : 0x29292e;
    caja(g0, g1, 0, 2.9, 0.14, 0.26, 'metal', gc);
    caja(g0, g1, 2.85, H, 0, E, 'liso', BL);
    rejilla(g0 + 0.05, g1 - 0.05, 0.1, 2.8, 6, 5, (a0, a1, y0, y1) => {
      const mx = (a0 + a1) / 2, my = (y0 + y1) / 2, z = 0.135, zp = 0.07;
      cuad([a0 + 0.04, my, z], [mx, y0 + 0.04, z], [mx, my, zp], [a0 + 0.04, my, z], 'metal', gc);
      cuad([a0 + 0.04, my, z], [mx, my, zp], [a1 - 0.04, my, z], [mx, y1 - 0.04, z], 'metal', gp);
    }, {margenX: 0, margenY: 0});
    pano('frente', (g0 + g1) / 2 - 0.02, (g0 + g1) / 2 + 0.02, 0.05, 2.85, 0.06, 'metal', 0x0e0e10);
    caja((g0 + g1) / 2 - 0.03, (g0 + g1) / 2 + 0.03, 0.05, 2.85, 0.065, 0.14, 'metal', 0x0e0e10);

    // tiled canopy over the gate
    const c0 = g0 - 0.25, c1 = g1 + 0.25;
    caja(c0 + 0.08, c1 - 0.08, 2.92, 3.06, -0.55, 0.1, 'liso', 0x6b4a36);
    teja(c0, c1, 3.06, -0.65, 3.72, 0.35, 12, i);
    for (const xx of [c0 + 0.08, c1 - 0.08])
      cuad([xx, 3.04, -0.58], [xx, 3.04, 0.33], [xx, 3.7, 0.33], [xx, 3.08, -0.58], 'liso', BL2);
    pano('fondo', c0, c1, 3.04, 3.72, 0.35, 'liso', BL2);
  }
  caja(ini, X1, 0, H, 0, E, 'liso', BL);

  // tile coping along the wall
  caja(X0, X1, H, 3.27, -0.06, E + 0.04, 'liso', 0x9c6549);
  teja(X0, X1, 3.25, -0.14, 3.42, 0.18, 190, 2);
  inclinado(X0, X1, 3.42, 0.18, 3.27, 0.36, 'liso', TEJ[1]);

  // walls between the patios
  for (let k = 1; k < N; k++) {
    const c = X0 + k * M;
    caja(c - 0.08, c + 0.08, 0, 3.15, E, ZE, 'liso', BL);
  }

  // left side: blank wall
  caja(X0, X0 + 0.25, 0, H, E, ZE, 'liso', BL);
  caja(X0, X0 + 0.32, H, 3.32, E, ZE, 'liso', TEJ[1]);

  // right side: short white wall, then metal fence
  caja(X1 - 0.25, X1, 0, H, E, 1.9, 'liso', BL);
  caja(X1 - 0.32, X1, H, 3.32, E, 1.9, 'liso', TEJ[1]);
  ventana('der', 0.7, 1.5, 1.1, 2.1, X1, {vidrio: 0x1c1d20, marco: 0x2a2a2c, nx: 3, grosor: 0.05});
  caja(X1 - 0.25, X1, 0, 0.45, 1.9, ZE, 'liso', BL);
  baranda('der', 1.9, ZE, 0.45, X1 - 0.12, {alto: 2.2, color: 0x1d1d20, cada: 0.16});

  // right gable windows
  ventana('der', 5.3, 7.3, 4.95, 6.6, X1, {vidrio: 0x6f7a7b, marco: 0xe4e4e0, nx: 2});
  ventana('der', 5.6, 7.2, 1.0, 2.5, X1, {vidrio: 0x4d5656, marco: 0x2a2a2c, nx: 3});
  ventana('der', 11.7, 12.5, 7.7, 8.6, X1, {vidrio: 0x5d6869, marco: 0xe4e4e0});

  // ---------- Patio covers seen above the street wall ----------
  const cubierta = (i, f0, f1, col) => {
    const a = X0 + i * M + f0, b = X0 + i * M + f1;
    inclinado(a, b, 3.3, 0.3, 4.05, ZF, 'metal', col);
    for (const xx of [a, b])
      cuad([xx, 3.15, 0.3], [xx, 3.15, ZF], [xx, 4.05, ZF], [xx, 3.3, 0.3], 'liso', BL2);
  };
  cubierta(9, 0.1, M - 0.1, 0xb9a09a);
  cubierta(8, 3.2, M - 0.1, 0xb9a09a);
  cubierta(5, 0.1, M - 0.1, 0xc9c8c2);
  cubierta(2, 0.1, 3.4, 0xc4bcae);
  teja(X0 + 10 * M + 0.1, X1 - 0.3, 3.3, 0.3, 4.05, ZF, 16, 3);
  teja(X0 + 7 * M + 0.1, X0 + 8 * M - 0.1, 3.3, 0.3, 4.05, ZF, 16, 1);
}
