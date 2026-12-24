export const medidas = { ancho: 28, fondo: 16, alto: 7.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4df, ROJO = 0xa8483c, BEIGE = 0xc6b59b, ZOCALO = 0x9b9a94;
  const VID = 0x46525a, MARCO = 0xf0efea, OSC = 0x4a4a48;
  const W = 28, ZB = 15.6, MID = 7.8, YE = 3.85, YR = 7.4;
  const m = (YR - YE) / (MID + 0.4);
  const yT = z => z <= MID ? YE + (z + 0.4) * m : YR - (z - MID) * m;

  // Main single-storey hall
  caja(0, W, 0, 3.9, 0, ZB, 'liso', BLANCO);

  // Plinth
  caja(0, W, 0, 0.3, -0.04, 0, 'concreto', ZOCALO);
  caja(0, W, 0, 0.3, ZB, ZB + 0.04, 'concreto', ZOCALO);
  pano('izq', 0, ZB, 0, 0.3, 0, 'concreto', ZOCALO);
  pano('der', 0, ZB, 0, 0.3, W, 'concreto', ZOCALO);

  // Red band below the eaves
  caja(0, W, 3.36, 3.7, -0.07, 0, 'liso', ROJO);
  caja(0, W, 3.36, 3.7, ZB, ZB + 0.07, 'liso', ROJO);
  // The gable-end bands lie almost flush to stay inside the lot
  cuad([0, 3.36, 0], [0, 3.36, ZB], [0, 3.7, ZB], [0, 3.7, 0], 'liso', ROJO);
  cuad([W, 3.36, 0], [W, 3.36, ZB], [W, 3.7, ZB], [W, 3.7, 0], 'liso', ROJO);

  // Eaves and gutters
  caja(0, W, 3.7, 3.86, -0.42, 0, 'metal', 0xb9bab7);
  caja(0, W, 3.7, 3.86, ZB, 16, 'metal', 0xb9bab7);

  // Corrugated roof: alternating sheet strips on both slopes
  const n = 74, x0 = 0.25, dx = (W - 0.5) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * dx, b = a + dx;
    const c = i % 2 ? 0x8f9190 : (i % 6 === 0 ? 0xa9aaa6 : 0xa1a3a1);
    inclinado(a, b, YE, -0.4, YR, MID, 'metal', c);
    inclinado(a, b, YE, 16, YR, MID, 'metal', c);
  }
  // Horizontal overlaps between roof sheets
  for (const z of [1.7, 3.8, 5.9]) {
    inclinado(x0, W - x0, yT(z) + 0.02, z, yT(z + 0.08) + 0.02, z + 0.08, 'metal', 0x777a79);
    const q = 2 * MID - z;
    inclinado(x0, W - x0, yT(q) + 0.02, q, yT(q - 0.08) + 0.02, q - 0.08, 'metal', 0x777a79);
  }
  // Weathered, darker sheets
  for (const [a, z] of [[4.2, 4.2], [11.6, 5.9], [17.9, 4.4], [22.6, 5.6]]) {
    inclinado(a, a + 0.75, yT(z) + 0.025, z, yT(z + 1.1) + 0.025, z + 1.1, 'metal', 0x6d706f);
  }
  // Ridge cap
  caja(x0, W - x0, YR - 0.12, YR + 0.08, MID - 0.18, MID + 0.18, 'metal', 0xb2b4b1);

  // White gable walls, slightly higher than the roof
  const up = 0.2, yb = 3.8;
  for (const [a, b] of [[0, 0.25], [W - 0.25, W]]) {
    for (const [z0, z1] of [[0, MID], [ZB, MID]]) {
      const h0 = yT(z0) + up, h1 = yT(z1) + up;
      for (const x of [a, b]) {
        cuad([x, yb, z0], [x, yb, z1], [x, h1, z1], [x, h0, z0], 'liso', BLANCO);
      }
      cuad([a, h0, z0], [b, h0, z0], [b, h1, z1], [a, h1, z1], 'liso', 0xcacac4);
      cuad([a, yb, z0], [b, yb, z0], [b, h0, z0], [a, h0, z0], 'liso', BLANCO);
    }
  }

  // Entrance porch: beige backing and folded, zigzag canopy
  const c0 = 6, c1 = 19.8, picos = 3, paso = (c1 - c0) / picos;
  const zc = -1.25, bajo = 2.72, alto = 3.3;
  pano('frente', c0, c1, 0.3, 2.75, -0.015, 'liso', 0xd8d0c0);
  for (let i = 0; i < picos; i++) {
    const a = c0 + i * paso, c = a + paso / 2, b = a + paso;
    for (const [p, q, hp, hq] of [[a, c, bajo, alto], [c, b, alto, bajo]]) {
      cuad([p, hp, zc], [q, hq, zc], [q, hq, 0], [p, hp, 0], 'liso', BEIGE);
      cuad([p, hp - 0.14, zc], [q, hq - 0.14, zc], [q, hq - 0.14, 0], [p, hp - 0.14, 0], 'liso', 0xa6947b);
      cuad([p, hp - 0.14, zc], [q, hq - 0.14, zc], [q, hq, zc], [p, hp, zc], 'liso', 0xd2c2a8);
    }
  }
  for (let i = 0; i <= picos; i++) {
    const x = Math.min(c1 - 0.12, Math.max(c0, c0 + i * paso - 0.06));
    caja(x, x + 0.12, 0, bajo, zc + 0.03, zc + 0.15, 'metal', 0xd9d8d2);
  }

  // Main windows with white security bars
  const reja = (a, b, y0, y1) => {
    ventana('frente', a, b, y0, y1, -0.02, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    const k = Math.round((b - a) / 0.3);
    for (let i = 1; i < k; i++) {
      const x = a + (b - a) * i / k;
      caja(x - 0.012, x + 0.012, y0, y1, -0.1, -0.02, 'metal', 0xdededa);
    }
    caja(a - 0.1, b + 0.1, y0 - 0.1, y0, -0.14, 0, 'concreto', 0xbdbcb5);
  };
  reja(1.6, 4.6, 1.05, 2.6);
  reja(8.3, 12.1, 0.95, 2.55);

  // Glazed entrance with dark doors
  ventana('frente', 16.1, 18.9, 0.05, 2.5, -0.03, {vidrio: 0x30383c, marco: OSC, nx: 3, ny: 1, saliente: 0.08});
  caja(16.1, 18.9, 2.02, 2.1, -0.12, -0.03, 'metal', OSC);
  caja(17.42, 17.46, 0.9, 1.4, -0.16, -0.03, 'metal', 0xb8b8b4);
  caja(15.8, 19.2, 0, 0.1, -0.9, 0, 'concreto', 0xa8a59c);
  // Dark cabinet beside the entrance
  caja(20.1, 20.9, 0, 1.45, -0.3, 0, 'metal', 0x4b4036);

  // Downpipes
  for (const x of [0.35, 21.6, 27.5]) {
    caja(x, x + 0.1, 0, 3.75, -0.12, 0, 'metal', 0xd0d0cb);
  }

  // Inferred sides: high windows and a service door
  for (const z of [2.2, 6.6, 11]) {
    pano('izq', z, z + 2.2, 1.7, 2.7, 0, 'vidrio', VID);
  }
  pano('der', 2.2, 4.4, 1.7, 2.7, W, 'vidrio', VID);
  pano('der', 11, 13.2, 1.7, 2.7, W, 'vidrio', VID);
  pano('der', 7.2, 8.3, 0.05, 2.2, W, 'metal', 0x858986);

  // Inferred back
  rejilla(1, 27, 1.3, 2.6, 6, 1, (a, b, y0, y1, i) => {
    if (i === 3) {
      caja(a + 0.8, b - 0.8, 0.05, 2.4, ZB, ZB + 0.07, 'metal', 0x858986);
    } else {
      ventana('fondo', a, b, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }
  }, {margenX: 0.7, margenY: 0});
}
