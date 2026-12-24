export const medidas = { ancho: 10.8, fondo: 31.5, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e3df, BL2 = 0xd2d1cc, TEJA = 0x65564d, TEJA2 = 0x51443d;
  const SAL = 0xb9705c, ROJO = 0xcf2f2c, AMA = 0xf0b83c, OSC = 0x2b2a2b, GRIS = 0x9b9890;
  const W = 7.7, UX = 1.1;

  // ---------- ground floor, front body ----------
  caja(0, W, 0, 3.0, 0.6, 9, 'liso', BL);
  caja(0, W, 2.72, 3.95, 0, 9, 'liso', BL);
  techo(0, W, 0, 1.0, 3.96, 'concreto', GRIS);
  techo(0, UX, 1.0, 9, 3.96, 'concreto', GRIS);
  // piers of the shopfront
  caja(0, 0.5, 0, 2.72, 0, 0.6, 'liso', BL);
  caja(1.72, 1.88, 0, 2.72, 0, 0.6, 'liso', BL);
  caja(4.5, 4.68, 0, 2.72, 0.02, 0.6, 'liso', BL);
  caja(6.38, 6.62, 0, 2.72, 0, 0.6, 'liso', BL);
  caja(7.5, W, 0, 2.72, 0, 0.6, 'liso', BL);
  caja(0.5, 7.5, 0, 0.08, 0.03, 0.6, 'concreto', GRIS);

  // left white metal door with barred window
  caja(0.5, 1.72, 0.08, 2.72, 0.06, 0.6, 'metal', 0xe9e9e6);
  ventana('frente', 0.68, 1.54, 1.15, 2.55, 0.06, {vidrio: 0x4b555b, marco: 0xf0f0ed, grosor: 0.05, saliente: 0.04, nx: 1, ny: 3});
  for (let i = 1; i < 7; i++) {
    const x = 0.68 + i * 0.86 / 7;
    caja(x - 0.013, x + 0.013, 1.15, 2.55, 0.02, 0.07, 'metal', 0xf0f0ed);
  }
  pano('frente', 0.66, 1.56, 0.25, 1.0, 0.05, 'metal', 0xdadad6);

  // recessed shop openings
  const vitrina = (a, b, n) => {
    ventana('frente', a, b, 0.08, 2.72, 0.6, {vidrio: 0x33363b, marco: 0x77756f, grosor: 0.06, saliente: 0.05, nx: n, ny: 1});
    // rolled-up shutter box
    caja(a, b, 2.5, 2.72, 0.15, 0.6, 'metal', 0x8d8c88);
  };
  vitrina(1.88, 4.5, 3);
  vitrina(4.68, 6.38, 2);
  // merchandise and posters at the glass
  const cols = [0xb63a44, 0xd9d4c8, 0x4a68a0, 0xd8a23c, 0x8c3f63, 0xc8c6c0, 0x5d8a68];
  rejilla(1.98, 4.4, 1.45, 2.4, 9, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.53, 'liso', cols[(i * 3 + j * 2) % 7]);
  }, {margenX: 0.04, margenY: 0.07});
  rejilla(4.78, 6.28, 1.45, 2.4, 6, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.53, 'liso', cols[(i * 2 + j * 3 + 1) % 7]);
  }, {margenX: 0.04, margenY: 0.07});
  // counters with posters
  caja(1.95, 3.15, 0.08, 1.15, 0.3, 0.6, 'liso', 0x3b3a4a);
  rejilla(1.98, 3.12, 0.18, 1.1, 3, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.29, 'liso', cols[(i + j * 3) % 7]);
  }, {margenX: 0.04, margenY: 0.04});
  caja(4.72, 6.0, 0.08, 1.05, 0.3, 0.6, 'liso', 0xc9c5bd);
  rejilla(4.75, 5.97, 0.18, 1.0, 3, 1, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.29, 'liso', cols[(i * 2) % 7]);
  }, {margenX: 0.05, margenY: 0.05});

  // right white grille door
  ventana('frente', 6.62, 7.5, 0.08, 2.72, 0.3, {vidrio: 0x3c4145, marco: 0xeeeeea, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
  caja(6.62, 7.5, 0.08, 2.72, 0.3, 0.6, 'liso', OSC);
  for (let i = 1; i < 8; i++) {
    const x = 6.62 + i * 0.11;
    caja(x - 0.014, x + 0.014, 0.08, 2.72, 0.2, 0.31, 'metal', 0xeeeeea);
  }
  for (const y of [0.1, 0.95, 1.85, 2.62])
    caja(6.62, 7.5, y, y + 0.05, 0.19, 0.31, 'metal', 0xeeeeea);
  pano('frente', 6.75, 7.3, 1.35, 2.15, 0.18, 'liso', 0xe6dcdc);
  pano('frente', 6.8, 7.25, 1.85, 2.08, 0.17, 'liso', 0xc4475a);

  // ---------- sign band ----------
  const S0 = 0.08, S1 = 7.5, Y0 = 3.02, Y1 = 3.85, ZS = -0.3;
  caja(S0, S1, Y0, Y1, ZS, 0, 'liso', AMA);
  const franja = (x, w) => {
    const d = 0.3;
    cuad([x, Y0, ZS - 0.02], [x + w, Y0, ZS - 0.02], [x + w + d, Y1, ZS - 0.02], [x + d, Y1, ZS - 0.02], 'liso', ROJO);
  };
  for (let i = 0; i < 4; i++) franja(0.12 + i * 0.55, 0.28);
  for (let i = 0; i < 3; i++) franja(5.95 + i * 0.5, 0.25);
  aviso('frente', 2.35, 5.88, 3.24, 3.83, ZS - 0.03, 'la rebaja plus', {fondo: AMA, tinta: 0xc9202f});
  aviso('frente', 2.6, 5.6, 3.04, 3.23, ZS - 0.03, 'DROGUERIAS Y MINIMARKET', {fondo: AMA, tinta: 0x7d2430});

  // ---------- upper volume, set back ----------
  const E = 4.6, R = 8.9, ZR = 8, ZB = 13, EB = 5.6;
  caja(UX, W, 3.9, E, 1.0, ZR, 'liso', BL);
  caja(UX, W, 0, EB, ZR, ZB, 'liso', BL);
  // gables
  for (const x of [UX, W]) {
    cuad([x, E, 1], [x, E, ZR], [x, R, ZR], [x, (E + R) / 2, 4.5], 'liso', x === W ? BL : BL2);
    cuad([x, EB, ZR], [x, EB, ZB], [x, (EB + R) / 2, 10.5], [x, R, ZR], 'liso', x === W ? BL : BL2);
  }

  // corrugated front slope
  const m = (R - E) / (ZR - 1), ze = 0.75;
  const yf = z => E + (z - 1) * m + 0.05;
  const n = 34, X1 = W - 0.18, dx = (X1 - UX) / n;
  for (let i = 0; i < n; i++) {
    const a = UX + i * dx, b = a + dx / 2, c = a + dx, h = 0.06;
    cuad([a, yf(ze), ze], [b, yf(ze) + h, ze], [b, yf(ZR) + h, ZR], [a, yf(ZR), ZR], 'liso', TEJA);
    cuad([b, yf(ze) + h, ze], [c, yf(ze), ze], [c, yf(ZR), ZR], [b, yf(ZR) + h, ZR], 'liso', TEJA2);
  }
  // overlap lines between sheets
  for (let k = 1; k < 7; k++) {
    const z = ze + k * (ZR - ze) / 7;
    inclinado(UX, X1, yf(z) + 0.065, z, yf(z + 0.07) + 0.065, z + 0.07, 'liso', 0x40362f);
  }
  // eave board
  caja(UX, X1, yf(ze) - 0.1, yf(ze) + 0.01, ze, 1.02, 'liso', 0x8b8178);

  // rear slope and ridge cap
  inclinado(UX, W, R + 0.05, ZR, EB - 0.08, ZB + 0.2, 'liso', TEJA);
  for (let k = 1; k < 4; k++) {
    const t = k / 4, z = ZR + t * 5.2, y = R + 0.05 + t * (EB - 0.13 - R);
    inclinado(UX, W, y + 0.02, z, y - 0.03, z + 0.08, 'liso', TEJA2);
  }
  caja(UX, W, R - 0.05, R + 0.14, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);

  // right parapet following the slope, with salmon coping
  const pa = W - 0.18, ph = 0.24, zp = 1.0;
  cuad([W, E, zp], [W, R, ZR], [W, R + ph + 0.05, ZR], [W, yf(zp) + ph, zp], 'liso', SAL);
  cuad([pa, E, zp], [pa, R, ZR], [pa, R + ph + 0.05, ZR], [pa, yf(zp) + ph, zp], 'liso', SAL);
  inclinado(pa, W, yf(zp) + ph, zp, yf(ZR) + ph, ZR, 'liso', SAL);
  pano('frente', pa, W, E, yf(zp) + ph, zp, 'liso', SAL);
  pano('fondo', pa, W, R, yf(ZR) + ph, ZR, 'liso', SAL);

  // ---------- rear single-storey body ----------
  caja(0, 10.75, 0, 3.2, 9.02, 19.55, 'liso', BL2);
  techo(0, 10.75, 9.02, 19.55, 3.21, 'concreto', GRIS);
  // parapets
  caja(0, 0.15, 3.2, 3.5, 9.02, 19.55, 'liso', BL2);
  caja(10.6, 10.75, 3.2, 3.5, 9.02, 19.55, 'liso', BL2);
  caja(0.15, 10.6, 3.2, 3.5, 19.4, 19.55, 'liso', BL2);
  caja(7.85, 10.6, 3.2, 3.5, 9.02, 9.17, 'liso', BL2);
  // narrow rear wing
  caja(0, 2.95, 0, 2.8, 19.5, 31.45, 'liso', BL2);
  techo(0, 2.95, 19.55, 31.45, 2.81, 'liso', 0x8a8780);
  caja(0, 2.95, 2.8, 2.95, 31.3, 31.45, 'concreto', GRIS);

  // rear and courtyard openings
  const vo = {vidrio: 0x56646c, marco: 0xe8e8e4, nx: 2, ny: 1};
  ventana('fondo', 1.7, 3.5, 3.95, 5.05, ZB, vo);
  ventana('fondo', 5.2, 7.0, 3.95, 5.05, ZB, vo);
  ventana('der', 9.8, 11.4, 3.95, 5.05, W, vo);
  ventana('fondo', 4.0, 5.8, 1.0, 2.3, 19.55, vo);
  ventana('fondo', 8.2, 10.0, 1.0, 2.3, 19.55, vo);
  caja(6.5, 7.4, 0, 2.15, 19.5, 19.6, 'metal', 0x77736c);
  ventana('der', 21.5, 23.0, 1.0, 2.1, 2.95, vo);
  ventana('der', 26.5, 28.0, 1.0, 2.1, 2.95, vo);
}
