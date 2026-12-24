export const medidas = { ancho: 37.5, fondo: 25, alto: 44 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 37.5, X0 = 1.8, X1 = 35.7, ZF = 1.5, ZB = 24.6;
  const PB = 3.7, H = 3.7, BH = 1.2, NF = 10;
  const wood = 0x9c6b48, woodUp = 0x866450, joint = 0x4e3526, bronze = 0x4a3830;
  const soffit = 0x6b4a36, dark = 0x23282b, stone = 0xd2cfc8;
  const greens = [0x3f5a26, 0x4f6e2d, 0x35501f, 0x5b7a36, 0x466329];
  const glass = [0x4b5a63, 0x55656f, 0x435159, 0x5d6d78, 0x4f5e66];
  const topBody = PB + NF * H + 0.6;
  const under = (a, b, c, d, y, col) =>
    cuad([a, y, c], [b, y, c], [b, y, d], [a, y, d], 'liso', col);

  // ---------- Ground floor ----------
  caja(1.2, 36.3, 0, 0.15, 0.3, 6, 'concreto', stone);
  caja(1.4, 36.1, 0.15, 0.3, 0.65, 6, 'concreto', stone);
  caja(1.6, 35.9, 0.3, 0.45, 1.0, 6, 'concreto', stone);
  caja(X0, 4.4, 0, PB, 4, ZB, 'liso', 0x38392f);
  caja(9.4, X1, 0, PB, 4, ZB, 'liso', 0x38392f);
  caja(4.4, 9.4, 0, PB, 5.6, ZB, 'liso', dark);
  under(X0, X1, ZF, 5.7, PB, 0x8a8580);

  // Living green walls with uneven relief
  const greenWall = (a, b, n) => {
    caja(a, b, 0.4, PB, 3.75, 4.02, 'liso', 0x2c4019);
    rejilla(a, b, 0.45, PB - 0.02, n, 4, (u0, u1, v0, v1, i, j) => {
      const k = (i * 7 + j * 11 + i * j * 3) % 5;
      caja(u0, u1, v0, v1, 3.58 + k * 0.03, 3.8, 'liso', [0x34491d, 0x40582a, 0x2d411b, 0x4b6330, 0x3a4a22][k]);
    }, { margenX: 0, margenY: 0 });
  };
  greenWall(X0, 4.3, 3);
  greenWall(9.5, X1, 25);

  // Recessed glazed entrance
  caja(4.3, 4.5, 0.4, PB, 3.5, 5.7, 'liso', 0x3b2b22);
  caja(9.3, 9.5, 0.4, PB, 3.5, 5.7, 'liso', 0x3b2b22);
  rejilla(4.5, 9.3, 0.45, PB - 0.05, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.58, { vidrio: 0x46545a, marco: 0x30302e, grosor: 0.04, saliente: 0.05 });
  }, { margenX: 0, margenY: 0 });
  caja(5.7, 8.1, 2.75, 2.82, 5.48, 5.6, 'metal', 0x30302e);
  caja(6.78, 6.82, 1.1, 1.9, 5.44, 5.6, 'metal', 0xb8b8b4);
  caja(6.98, 7.02, 1.1, 1.9, 5.44, 5.6, 'metal', 0xb8b8b4);

  // Sign on the green wall
  caja(10.6, 12.5, 1.5, 3.4, 3.42, 3.8, 'metal', 0x35312e);
  aviso('frente', 10.7, 12.4, 2.05, 2.75, 3.4, 'palko', { fondo: 0x35312e, tinta: 0xb9b2a8 });
  aviso('frente', 10.9, 12.2, 1.55, 1.95, 3.4, '9-36', { fondo: 0x35312e, tinta: 0xb9b2a8 });
  for (let i = 0; i < 3; i++)
    caja(10.8 + i * 0.22, 11.65 + i * 0.3, 2.85 + (2 - i) * 0.17, 2.95 + (2 - i) * 0.17, 3.38, 3.45, 'metal', 0x8d8274);

  // Timber bench and low side gate
  caja(1.9, 4.6, 0.4, 0.95, 1.7, 2.35, 'liso', wood);
  caja(0.05, 1.9, 0, 2.7, 6, 6.3, 'liso', 0x8c6246);
  for (let i = 1; i < 5; i++) pano('frente', 0.05, 1.8, i * 0.54, i * 0.54 + 0.03, 5.98, 'liso', joint);

  // ---------- Glazed tower ----------
  caja(X0, X1, PB, topBody, ZF, ZB, 'liso', dark);
  const N = 24, step = (X1 - X0) / N;
  for (let f = 0; f < NF; f++) {
    const y0 = PB + f * H, y1 = y0 + H;
    for (let i = 0; i < N; i++) {
      const c = glass[(i * 3 + f * 7 + (i * f) % 4) % 5];
      pano('frente', X0 + i * step, X0 + (i + 1) * step, y0, y1, ZF - 0.03, 'vidrio', c);
    }
    for (let i = 0; i < 6; i++) {
      const a = ZF + i * 1.5, c = glass[(i * 2 + f * 3) % 5];
      pano('izq', a, a + 1.5, y0, y1, X0 - 0.03, 'vidrio', c);
      pano('der', a, a + 1.5, y0, y1, X1 + 0.03, 'vidrio', c);
    }
    // transoms, visible where a band stops short
    if (f > 0) {
      caja(X0 - 0.06, X1 + 0.06, y0 - 0.04, y0 + 0.04, ZF - 0.08, ZF + 0.05, 'metal', bronze);
      caja(X0 - 0.06, X1 + 0.06, y0 + BH - 0.03, y0 + BH + 0.03, ZF - 0.08, ZF + 0.05, 'metal', bronze);
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * step;
    caja(x - 0.04, x + 0.04, PB, topBody, ZF - 0.12, ZF + 0.02, 'metal', bronze);
  }
  for (let i = 0; i <= 6; i++) {
    const z = ZF + i * 1.5;
    caja(X0 - 0.12, X0 + 0.02, PB, topBody, z - 0.04, z + 0.04, 'metal', bronze);
    caja(X1 - 0.02, X1 + 0.12, PB, topBody, z - 0.04, z + 0.04, 'metal', bronze);
  }

  // ---------- Rear part of the sides, and the back ----------
  const wall = 0x9b8b7c;
  caja(X0 - 0.1, X0 + 0.1, 0, topBody, 10.5, ZB, 'concreto', wall);
  caja(X1 - 0.1, X1 + 0.1, 0, topBody, 10.5, ZB, 'concreto', wall);
  caja(X0 - 0.1, X1 + 0.1, 0, topBody, ZB - 0.1, ZB + 0.1, 'concreto', wall);
  for (let f = 0; f < NF; f++) {
    const y0 = PB + f * H + BH, y1 = PB + (f + 1) * H - 0.15;
    rejilla(11.2, 24, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      const o = { vidrio: 0x4b5a63, marco: bronze };
      ventana('izq', a0, a1, b0, b1, X0 - 0.1, o);
      ventana('der', a0, a1, b0, b1, X1 + 0.1, o);
    }, { margenX: 0.7, margenY: 0 });
    rejilla(X0 + 0.5, X1 - 0.5, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB + 0.1, { vidrio: 0x4b5a63, marco: bronze });
    }, { margenX: 0.4, margenY: 0 });
    caja(X0 - 0.1, X1 + 0.1, PB + f * H, PB + f * H + 0.5, ZB, ZB + 0.25, 'liso', woodUp);
  }

  // ---------- Timber-look horizontal bands ----------
  // [level, start x, end x, wrap depth on left, wrap depth on right]
  const bands = [
    [0, 0, W, 12, 12],
    [1, 0, W, 10.5, 10.5],
    [2, 5, W, 0, 10.5],
    [3, 0, 31.8, 10.5, 0],
    [4, 3.2, W, 0, 10.5],
    [5, 0, W, 10.5, 10.5],
    [6, 4.6, W, 0, 10.5],
    [7, 0, 21.4, 10.5, 0],
    [7, 25.4, W, 0, 10.5],
    [8, 3.2, 28, 0, 0],
    [9, 0, W, 10.5, 10.5],
    [10, 0.6, 36.9, 24.5, 24.5]
  ];
  bands.forEach(([l, a, b, dl, dr]) => {
    const y = PB + l * H, t = y + BH;
    const col = l < 3 ? wood : (l < 6 ? 0x906650 : woodUp);
    caja(a, b, y, t, 0, ZF + 0.1, 'liso', col);
    under(a, b, 0, ZF, y, soffit);
    if (dl > 0) {
      caja(a, X0 + 0.1, y, t, ZF, dl, 'liso', col);
      under(a, X0, ZF, dl, y, soffit);
    }
    if (dr > 0) {
      caja(X1 - 0.1, b, y, t, ZF, dr, 'liso', col);
      under(X1, b, ZF, dr, y, soffit);
    }
    // panel joints and thin metal edge
    const n = Math.max(1, Math.round((b - a) / 4.2));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.015, x + 0.015, y, t, -0.01, 'liso', joint);
    }
    caja(a, b, t - 0.05, t + 0.03, -0.03, 0.1, 'metal', 0x5c4333);
  });

  // ---------- Planting growing from the bands ----------
  const plants = [
    [0, 0.3, 37.2, 0.75], [1, 6, 24.5, 0.7], [2, 5.3, 31.5, 0.65],
    [4, 4, 37, 0.6], [5, 12, 37, 0.6], [6, 6, 22, 0.45],
    [6, 28, 36, 0.4], [7, 3, 20, 0.4], [8, 6, 24, 0.4], [9, 8, 30, 0.35]
  ];
  plants.forEach(([l, a, b, h], q) => {
    const y = PB + l * H + BH - 0.05;
    const n = Math.round((b - a) / 0.95), s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const k = (i * 7 + q * 3 + (i * i) % 11) % 5;
      const hh = h * (0.7 + k * 0.11);
      caja(a + i * s, a + (i + 1) * s, y, y + hh, 0.2 + ((i * 3) % 4) * 0.05, 1.0, 'liso', greens[k]);
      if (l < 3)
        caja(a + (i + 0.2) * s, a + (i + 0.7) * s, y, y + hh + 0.16, 0.35, 0.8, 'liso', greens[(k + 2) % 5]);
    }
  });
  // planting along the left return of the first band
  for (let i = 0; i < 9; i++)
    caja(0.2, 1.1, PB + BH - 0.05, PB + BH + 0.45 + (i * 3 % 4) * 0.08, 1 + i * 1.15, 2.15 + i * 1.15, 'liso', greens[(i * 3) % 5]);

  // ---------- Roof ----------
  const yr = topBody, yt = PB + NF * H + BH;
  techo(X0, X1, ZF, ZB, yr + 0.02, 'concreto', 0x9a9994);
  caja(0.6, 36.9, PB + NF * H, yt, 24.3, 24.9, 'liso', woodUp);
  under(0.6, 36.9, 24.3, 24.9, PB + NF * H, soffit);
  caja(12, 25, yr, 43.7, 11, 19, 'concreto', 0x8f8c86);
  techo(11.9, 25.1, 10.9, 19.1, 43.72, 'concreto', 0xa5a39d);
  for (let i = 0; i < 6; i++)
    pano('frente', 13 + i * 1.9, 14.4 + i * 1.9, 42.1, 43.3, 10.98, 'metal', 0x5b5e5f);
  caja(27, 29.5, yr, 42.6, 13, 15.5, 'metal', 0x8b9092);
  caja(30.3, 32.8, yr, 42.6, 13, 15.5, 'metal', 0x8b9092);
  caja(5.5, 8.5, yr, 42.4, 14, 17, 'metal', 0x9a9d9e);
}
