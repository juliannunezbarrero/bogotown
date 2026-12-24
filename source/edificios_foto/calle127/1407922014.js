export const medidas = { ancho: 20.2, fondo: 18.8, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeec, CREMA = 0xd6d1c2, MAR = 0x4b2d25, MAD = 0x3f2c24;
  const TEJA = 0xa8694c, TEJA2 = 0xbd8162, TEJA3 = 0x8f563f;
  const GRIS = 0x8d9696, CORT = 0xc9cecf, OSC = 0x3a4143, BL = 0xf4f4f2;
  const X0 = 0.04, EY = 6.88, RY = 8.35, RX = 15, RZ = 5;
  const tri = (a, b, c, m, col) =>
    cuad(a, b, [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2], c, m, col);

  // ---------- main volumes ----------
  caja(X0, 15.6, 0, 6.8, 2, 9.9, 'concreto', W);
  caja(15.6, 16.8, 0, 6.8, 2, 6.9, 'concreto', W);
  caja(16.8, 19.2, 0, 4.1, 2, 5.7, 'concreto', W);
  // raised main floor, set back under the upper storey
  caja(X0, 13.5, 1.8, 4.1, 1, 2, 'concreto', W);
  caja(16.3, 19.2, 1.8, 4.1, 1, 2, 'concreto', W);
  // semi-basement and its parapet
  caja(X0, 10.8, 0, 2.42, 0.6, 1.99, 'concreto', W);
  caja(10.8, 13.4, 0, 1.8, 0.9, 1.99, 'concreto', 0xd2c9b6);
  caja(13.4, 16.3, 0, 1.8, 0.6, 1.99, 'concreto', W);
  caja(13.4, 16.3, 1.8, 2.42, 0.6, 0.72, 'concreto', W);
  caja(16.3, 19.2, 0, 2.42, 0.6, 1.99, 'concreto', W);
  // overhanging upper storey
  caja(X0, 19.1, 4.1, 6.8, 0, 2, 'concreto', W);
  caja(16.8, 19.75, 4.1, 6.8, 1, 5.7, 'concreto', W);
  cuad([19.1, 4.1, 0], [19.75, 4.1, 1], [19.75, 6.8, 1], [19.1, 6.8, 0], 'concreto', W);
  // soffits of the overhang
  cuad([X0, 4.09, 0], [19.1, 4.09, 0], [19.1, 4.09, 2], [X0, 4.09, 2], 'liso', 0xd8d8d4);
  cuad([19.1, 4.09, 1], [19.75, 4.09, 1], [19.75, 4.09, 5.7], [19.1, 4.09, 5.7], 'liso', 0xd8d8d4);
  tri([19.1, 4.09, 0], [19.75, 4.09, 1], [19.1, 4.09, 1], 'liso', 0xd8d8d4);
  // oblique rear-right walls
  cuad([19.2, 0, 5.7], [16.8, 0, 6.9], [16.8, 4.1, 6.9], [19.2, 4.1, 5.7], 'concreto', W);
  cuad([19.75, 4.1, 5.7], [16.8, 4.1, 6.9], [16.8, 6.8, 6.9], [19.75, 6.8, 5.7], 'concreto', W);
  cuad([16.8, 0, 6.9], [15.6, 0, 9.9], [15.6, 6.8, 9.9], [16.8, 6.8, 6.9], 'concreto', W);

  // left party wall and gable
  pano('izq', 0, 9.9, 4.1, 6.8, 0.01, 'concreto', CREMA);
  pano('izq', 1, 9.9, 0, 4.1, 0.01, 'concreto', CREMA);
  tri([0.01, 6.78, -0.1], [0.01, RY - 0.03, RZ], [0.01, 6.78, 10], 'concreto', CREMA);

  // ---------- tiled roof ----------
  const R = [RX, RY, RZ];
  const E = [[0, EY, -0.4], [19.4, EY, -0.4], [20, EY, 1], [20, EY, 5.8], [16.85, EY, 7], [15.7, EY, 10], [0, EY, 10]];
  cuad(E[0], E[1], R, [0, RY, RZ], 'liso', TEJA);
  tri(E[1], E[2], R, 'liso', TEJA);
  tri(E[2], E[3], R, 'liso', TEJA);
  tri(E[3], E[4], R, 'liso', TEJA);
  tri(E[4], E[5], R, 'liso', TEJA);
  cuad(E[5], E[6], [0, RY, RZ], R, 'liso', TEJA);
  // eave edge
  for (let i = 0; i < 6; i++) {
    const a = E[i], b = E[i + 1];
    cuad([a[0], EY - 0.1, a[2]], [b[0], EY - 0.1, b[2]], b, a, 'liso', TEJA3);
  }
  // eave underside
  const S = EY - 0.09;
  cuad([0, S, -0.4], [19.4, S, -0.4], [19.4, S, 0.4], [0, S, 0.4], 'liso', 0x7a5c49);
  cuad([19.1, S, -0.1], [19.4, S, -0.4], [20, S, 1], [19.7, S, 1], 'liso', 0x7a5c49);
  cuad([19.7, S, 1], [20, S, 1], [20, S, 5.8], [19.7, S, 5.7], 'liso', 0x7a5c49);
  // rows of curved tiles, front and back
  for (let i = 0; i < 53; i++) {
    const x = 0.04 + i * 0.36, w = 0.22, c = x + w / 2;
    const zt = c > RX ? -0.4 + (19.4 - c) / 4.4 * 5.4 : RZ;
    const yt = EY + (zt + 0.4) / 5.4 * (RY - EY);
    const col = i % 3 === 0 ? TEJA2 : (i % 3 === 1 ? 0xb27455 : 0xc48c6c);
    if (zt > -0.2) {
      cuad([x, EY, -0.4], [c, EY + 0.09, -0.4], [c, yt + 0.09, zt], [x, yt, zt], 'liso', col);
      cuad([c, EY + 0.09, -0.4], [x + w, EY, -0.4], [x + w, yt, zt], [c, yt + 0.09, zt], 'liso', TEJA2);
    }
    if (x + w < RX) {
      cuad([x, EY + 0.02, 10], [x + w, EY + 0.02, 10], [x + w, RY + 0.02, RZ], [x, RY + 0.02, RZ], 'liso', col);
    }
  }
  // rows on the right-hand hip
  for (let i = 0; i < 11; i++) {
    const z = 1.05 + i * 0.36, w = 0.22, c = z + w / 2;
    const t = Math.min(1, (z - 1) / 4);
    const xt = 20 - 5 * t, yt = EY + (RY - EY) * t;
    if (t > 0.03) {
      cuad([20, EY, z], [20, EY + 0.09, c], [xt, yt + 0.09, c], [xt, yt, z], 'liso', TEJA2);
      cuad([20, EY + 0.09, c], [20, EY, z + w], [xt, yt, z + w], [xt, yt + 0.09, c], 'liso', 0xb27455);
    }
  }
  caja(0, RX, RY - 0.05, RY + 0.12, RZ - 0.12, RZ + 0.12, 'liso', TEJA3);
  // timber rafter tails
  for (let i = 0; i < 40; i++) {
    const x = 0.15 + i * 0.48;
    if (x < 19) caja(x, x + 0.13, 6.62, S, -0.34, 0.02, 'liso', MAD);
  }
  for (let i = 0; i < 10; i++) {
    const z = 1.15 + i * 0.48;
    caja(19.72, 19.96, 6.62, S, z, z + 0.13, 'liso', MAD);
  }
  // antenna
  caja(9.98, 10.03, RY, 11.25, RZ - 0.025, RZ + 0.025, 'metal', 0x6b6b6b);
  caja(9.3, 10.1, 11.15, 11.2, RZ - 0.025, RZ + 0.025, 'metal', 0x6b6b6b);
  for (let i = 0; i < 4; i++) caja(9.35 + i * 0.18, 9.38 + i * 0.18, 11.14, 11.18, RZ - 0.25, RZ + 0.25, 'metal', 0x6b6b6b);

  // ---------- upper storey windows ----------
  const alum = { vidrio: 0x7f8a8b, marco: 0xaeb3b2, grosor: 0.05 };
  ventana('frente', 0.5, 1.8, 5.75, 6.42, 0, { ...alum, nx: 3, ny: 2 });
  ventana('frente', 2.75, 5.05, 5.2, 6.45, 0, { ...alum, nx: 8, ny: 3 });
  ventana('frente', 6.1, 7.5, 5.75, 6.42, 0, { ...alum, nx: 3, ny: 2 });
  const celos = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: 0x9a9d99, marco: MAR, grosor: 0.09, saliente: 0.09, nx, ny });
  const lisa = (cara, a0, a1, y0, y1, p) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: CORT, marco: MAR, grosor: 0.06, saliente: 0.07 });
  celos('frente', 7.75, 8.85, 5.2, 6.47, 0, 3, 4);
  lisa('frente', 8.85, 10.7, 5.2, 6.47, 0);
  lisa('frente', 11.7, 13.6, 5.2, 6.47, 0);
  celos('frente', 13.6, 14.7, 5.2, 6.47, 0, 3, 4);
  caja(7.7, 10.75, 5.12, 5.2, -0.1, 0.02, 'liso', MAR);
  caja(11.65, 14.75, 5.12, 5.2, -0.1, 0.02, 'liso', MAR);
  ventana('frente', 17.9, 18.95, 5.75, 6.45, 0, { vidrio: 0x747d7e, marco: MAR, nx: 2 });
  // window on the chamfered corner
  const ch = (t0, t1, y0, y1, d, m, col) => {
    const P = (t, y) => [19.1 + 0.65 * t + 0.838 * d, y, t - 0.545 * d];
    cuad(P(t0, y0), P(t1, y0), P(t1, y1), P(t0, y1), m, col);
  };
  ch(0.08, 0.92, 5.2, 6.47, 0.02, 'liso', MAR);
  ch(0.15, 0.85, 5.27, 6.4, 0.04, 'vidrio', 0x8d9696);
  ch(0.48, 0.52, 5.27, 6.4, 0.06, 'liso', MAR);
  // street-name plate
  pano('frente', 18.25, 18.9, 4.25, 4.52, -0.02, 'liso', 0x2f7a5a);

  // ---------- main floor ----------
  const reja = { vidrio: 0x59615f, marco: 0xd5d6d2, grosor: 0.05 };
  const arco = (xa, xb, y0, y1, p, col) => {
    const r = (xb - xa) / 2, c = (xa + xb) / 2, yc = y1 - r, n = 8;
    pano('frente', xa, xb, y0, yc, p, 'liso', col);
    for (let i = 0; i < n / 2; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const h0 = yc + r * Math.sin(a), h1 = yc + r * Math.sin(b);
      const w0 = r * Math.cos(a), w1 = Math.max(0.01, r * Math.cos(b));
      cuad([c - w0, h0, p], [c + w0, h0, p], [c + w1, h1, p], [c - w1, h1, p], 'liso', col);
    }
  };
  ventana('frente', 0.7, 2.45, 2.5, 3.98, 1, { ...reja, nx: 8, ny: 2 });
  arco(2.95, 3.45, 2.6, 3.9, 0.98, 0xd5d6d2);
  arco(3.01, 3.39, 2.66, 3.84, 0.96, 0x59615f);
  ventana('frente', 4.5, 7.5, 2.5, 4.0, 1, { ...reja, nx: 12, ny: 4 });
  celos('frente', 7.8, 8.6, 2.5, 4.03, 1, 2, 5);
  ventana('frente', 8.6, 10.35, 2.5, 4.03, 1, { vidrio: OSC, marco: MAR, nx: 6, ny: 4, saliente: 0.08 });
  celos('frente', 10.35, 11.15, 2.5, 4.03, 1, 2, 5);
  caja(7.75, 10.8, 2.42, 2.6, 0.62, 0.86, 'liso', 0x6a3a2d);
  // entrance: two latticed white leaves
  ventana('frente', 11.4, 12.35, 1.82, 4.03, 1, { vidrio: 0x23272a, marco: BL, grosor: 0.06, nx: 5, ny: 10 });
  ventana('frente', 12.35, 13.3, 1.82, 4.03, 1, { vidrio: 0x23272a, marco: BL, grosor: 0.06, nx: 5, ny: 10 });
  // recessed porch with arched niche
  arco(13.98, 14.72, 2.45, 3.88, 1.98, MAR);
  arco(14.06, 14.64, 2.52, 3.8, 1.96, 0x24211f);
  caja(13.9, 14.8, 2.36, 2.46, 1.85, 2, 'liso', 0x7a4032);
  ventana('frente', 15.05, 16.1, 2.5, 3.85, 2, { vidrio: 0x7c8584, marco: BL, nx: 2 });
  // right-hand room
  celos('frente', 16.6, 17.2, 2.5, 4.03, 1, 2, 5);
  lisa('frente', 17.2, 18.4, 2.5, 4.03, 1);
  celos('frente', 18.4, 19.0, 2.5, 4.03, 1, 2, 5);

  // ---------- semi-basement garages ----------
  const garaje = (a, b) => {
    pano('frente', a, b, 0.05, 1.72, 0.58, 'liso', 0x858b8d);
    const n = Math.round((b - a) / 0.3);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.025, x + 0.025, 0.05, 1.72, 0.54, 0.6, 'metal', 0xdedfdd);
    }
    caja(a, b, 1.68, 1.76, 0.53, 0.6, 'metal', 0xdedfdd);
    caja(a, b, 0.86, 0.92, 0.53, 0.6, 'metal', 0xdedfdd);
  };
  garaje(0.5, 2.8);
  garaje(3.2, 5.8);
  garaje(7.1, 9.9);
  garaje(13.65, 16.05);

  // ---------- forecourt, steps and fence ----------
  caja(X0, 19.35, 0, 0.05, -1.45, 0.62, 'concreto', 0xb5b0a6);
  for (let i = 0; i < 10; i++) {
    caja(10.95, 13.2, 0, 0.18 * (i + 1), -1.1 + i * 0.2, 0.92, 'concreto', i % 2 ? 0xc9bea6 : 0xd3c9b3);
  }
  // sloped stair cheeks
  for (const x of [10.8, 13.2]) {
    for (const xx of [x, x + 0.15]) {
      cuad([xx, 0, -1.2], [xx, 0, 0.92], [xx, 2.3, 0.92], [xx, 0.45, -1.2], 'liso', 0x7a4a3c);
    }
    inclinado(x, x + 0.15, 0.45, -1.2, 2.3, 0.92, 'liso', 0x8a5645);
    pano('frente', x, x + 0.15, 0, 0.45, -1.2, 'liso', 0x7a4a3c);
  }
  // planted bed on a brick base, right-hand side
  caja(16.1, 19.35, 0, 0.7, -1.45, 0.62, 'ladrillo', 0x6e3b31);
  techo(16.2, 19.25, -1.3, 0.58, 0.72, 'liso', 0x5c6b3c);
  cuad([16.3, 0.72, 0.56], [19.2, 0.72, 0.56], [19.2, 1.2, 0.56], [16.3, 1.9, 0.56], 'liso', 0x7a4a3c);
  const fz = -1.38;
  const poste = (x, y0, y1) => caja(x - 0.05, x + 0.05, y0, y1, fz - 0.05, fz + 0.05, 'metal', BL);
  const tramo = (a, b, y, alto) => {
    baranda('frente', a, b, y, fz, { alto, color: BL, cada: 0.17 });
    caja(a, b, y + 0.12, y + 0.18, fz - 0.025, fz + 0.025, 'metal', BL);
    poste(a, y, y + alto + 0.05);
    poste(b, y, y + alto + 0.05);
  };
  tramo(0.12, 3, 0.05, 2.1);
  tramo(3, 6, 0.05, 2.1);
  tramo(6.1, 8.4, 0.05, 1.95);
  tramo(8.4, 10.7, 0.05, 1.95);
  tramo(10.8, 13.3, 0.05, 1.95);
  tramo(13.4, 16, 0.05, 1.95);
  tramo(16.15, 19.28, 0.7, 1.4);
  baranda('der', -1.38, 0.6, 0.7, 19.28, { alto: 1.4, color: BL, cada: 0.17 });
  baranda('izq', -1.38, 0.6, 0.05, 0.12, { alto: 2.1, color: BL, cada: 0.17 });
  // top rail of the sliding gate
  caja(0.07, 6.1, 2.12, 2.3, fz - 0.07, fz + 0.07, 'metal', BL);

  // ---------- right side ----------
  ventana('der', 1.4, 2.9, 2.5, 4.0, 19.2, { vidrio: CORT, marco: MAR, nx: 3, ny: 1, grosor: 0.09 });
  ventana('der', 4.2, 5.3, 5.2, 6.45, 19.75, { vidrio: 0x8d9696, marco: MAR, nx: 2, ny: 3, grosor: 0.09 });

  // ---------- rear ----------
  caja(X0, 10.3, 0, 3.2, 9.9, 14, 'concreto', 0xe2e0da);
  techo(X0, 10.3, 9.9, 14, 3.22, 'concreto', 0x9b8f84);
  caja(X0, 0.2, 0, 2.4, 14, 18.7, 'concreto', CREMA);
  caja(10.15, 10.3, 0, 2.4, 14, 18.7, 'concreto', CREMA);
  caja(X0, 10.3, 0, 2.4, 18.55, 18.7, 'concreto', CREMA);
  rejilla(0.8, 15, 4.9, 6.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 9.9, { vidrio: GRIS, marco: 0xaeb3b2, nx: 3 });
  }, { margenX: 0.55, margenY: 0.05 });
  ventana('fondo', 1.2, 4.2, 0.9, 2.5, 14, { vidrio: GRIS, marco: 0xaeb3b2, nx: 4 });
  ventana('fondo', 5.6, 8.8, 0.1, 2.5, 14, { vidrio: GRIS, marco: 0xaeb3b2, nx: 4 });
  ventana('fondo', 11.5, 14.2, 1.9, 3.6, 9.9, { vidrio: GRIS, marco: 0xaeb3b2, nx: 3 });
}
