export const medidas = { ancho: 6.0, fondo: 18.8, alto: 8.8 };
// Note: the photos do not all centre clearly on the same house; this follows photos 1, 3 and 4
// (three-storey unfinished brick house behind the blue fence). Hidden sides are inferred.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb8704f, LAD2 = 0xa96446, GRIS = 0x74736f, BEIGE = 0xb9ae94;
  const CON = 0x98938a, TEJA = 0x9a4f3f, OSC = 0x23282b, MARCO = 0x6d6a64;
  const W = 5.7, B = 18.6, S = 1.6 / 5.7;
  const fz = (x, d) => x * S - d; // oblique facade line

  // flat panel on the oblique facade
  const q = (x0, x1, y0, y1, d, m, c) => cuad(
    [x0, y0, fz(x0, d)], [x1, y0, fz(x1, d)], [x1, y1, fz(x1, d)], [x0, y1, fz(x0, d)], m, c);
  // projecting prism on the oblique facade
  const barra = (x0, x1, y0, y1, d, m, c, b = 0) => {
    q(x0, x1, y0, y1, d, m, c);
    for (const y of [y0, y1]) cuad(
      [x0, y, fz(x0, b)], [x1, y, fz(x1, b)], [x1, y, fz(x1, d)], [x0, y, fz(x0, d)], m, c);
    for (const x of [x0, x1]) cuad(
      [x, y0, fz(x, b)], [x, y0, fz(x, d)], [x, y1, fz(x, d)], [x, y1, fz(x, b)], m, c);
  };
  const vent = (x0, x1, y0, y1, nx, vid, marco) => {
    const g = 0.06;
    q(x0, x1, y0, y1, 0.035, 'vidrio', vid);
    barra(x0 - g, x0, y0 - g, y1 + g, 0.08, 'metal', marco);
    barra(x1, x1 + g, y0 - g, y1 + g, 0.08, 'metal', marco);
    barra(x0, x1, y1, y1 + g, 0.08, 'metal', marco);
    barra(x0 - 0.1, x1 + 0.1, y0 - 0.1, y0, 0.12, 'concreto', CON);
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      barra(x - 0.02, x + 0.02, y0, y1, 0.065, 'metal', marco);
    }
  };

  // ---- main volumes ----
  caja(0, 0.3, 0, 6.9, 1.6, B, 'concreto', GRIS);
  caja(0.3, W, 0, 6.9, 1.6, B, 'ladrillo', LAD2);
  // front wedge: left return and oblique facade
  cuad([0, 0, 0], [0, 0, 1.6], [0, 6.9, 1.6], [0, 6.9, 0], 'concreto', GRIS);
  q(0, W, 0, 7.8, 0, 'ladrillo', LAD);
  cuad([0, 7.8, 0], [W, 7.8, 1.6], [W, 7.96, 1.6], [0, 7.8, 0], 'ladrillo', LAD);

  // gable side walls
  cuad([0, 6.9, 0], [0, 7.8, 0], [0, 8.6, 8], [0, 6.9, B], 'concreto', GRIS);
  cuad([W, 6.9, 1.6], [W, 7.96, 1.6], [W, 8.6, 8], [W, 6.9, B], 'ladrillo', LAD2);

  // ---- pitched sheet roof ----
  cuad([0, 7.83, 0], [W, 7.99, 1.6], [W, 8.63, 8], [0, 8.63, 8], 'metal', TEJA);
  cuad([0, 8.63, 8], [W, 8.63, 8], [W, 6.93, B], [0, 6.93, B], 'metal', TEJA);
  caja(0, W, 8.56, 8.68, 7.88, 8.12, 'metal', 0x84443a);
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    cuad([x - 0.03, 8.67, 8], [x + 0.03, 8.67, 8], [x + 0.03, 6.97, B], [x - 0.03, 6.97, B], 'metal', 0x7f4036);
    if (x < 1.9) cuad([x - 0.03, 7.87 + 0.1 * fz(x, 0), fz(x, 0)], [x + 0.03, 7.87 + 0.1 * fz(x, 0), fz(x, 0)],
      [x + 0.03, 8.67, 8], [x - 0.03, 8.67, 8], 'metal', 0x7f4036);
  }
  barra(0, 1.9, 7.72, 7.84, 0.25, 'metal', 0x84443a);

  // ---- raised box over the centre and right bays ----
  caja(1.9, W, 7.6, 8.5, 1.6, 6.5, 'ladrillo', LAD2);
  q(1.9, W, 7.8, 8.5, 0, 'ladrillo', LAD);
  cuad([1.9, 7.8, fz(1.9, 0)], [1.9, 7.8, 1.6], [1.9, 8.5, 1.6], [1.9, 8.5, fz(1.9, 0)], 'ladrillo', LAD2);
  caja(1.8, W, 8.5, 8.62, 1.6, 6.6, 'metal', 0x5d5b59);
  barra(1.8, W, 8.5, 8.62, 0.3, 'metal', 0x5d5b59, -1.1);

  // ---- plaster on the lower floors, left and centre bays ----
  q(0, 4.05, 0, 5.4, 0.015, 'liso', BEIGE);
  q(4.05, W, 0, 2.85, 0.015, 'liso', 0xaea58f);
  q(0, W, 0, 0.45, 0.025, 'concreto', 0x7d786e);

  // ---- exposed concrete frame ----
  for (const [a, b] of [[0, 0.2], [1.8, 2.02], [4.02, 4.26], [5.48, 5.7]])
    barra(a, b, 0, a > 1 ? 8.5 : 7.72, 0.05, 'concreto', CON);
  barra(0, W, 2.85, 3.07, 0.06, 'concreto', CON);
  barra(0, W, 5.4, 5.62, 0.06, 'concreto', CON);
  barra(1.9, W, 7.82, 7.98, 0.06, 'concreto', CON);

  // ---- third floor ----
  vent(0.55, 1.4, 6.55, 7.55, 2, 0x4b5558, MARCO);
  vent(2.4, 3.5, 6.5, 7.65, 1, OSC, MARCO);
  vent(4.4, 5.38, 6.5, 7.65, 2, OSC, 0x8b8d8c);

  // ---- second floor ----
  vent(0.55, 1.25, 4.05, 5.0, 1, OSC, MARCO);
  vent(2.35, 3.65, 3.85, 5.1, 1, 0x171a1c, 0x57534d);
  vent(4.4, 5.38, 3.85, 5.1, 2, 0x6a7072, 0xa9a69f);
  // security grille on the right bay
  for (let i = 0; i <= 8; i++) {
    const x = 4.4 + i * 0.98 / 8;
    barra(x - 0.012, x + 0.012, 3.85, 5.1, 0.13, 'metal', 0xb5b1a8, 0.03);
  }
  for (const y of [3.9, 4.47, 5.04]) barra(4.38, 5.4, y - 0.012, y + 0.012, 0.14, 'metal', 0xb5b1a8, 0.03);

  // ---- ground floor ----
  vent(0.45, 1.5, 1.35, 2.45, 2, 0x5b6668, 0xc9c7c0);
  vent(2.95, 3.85, 1.35, 2.45, 2, 0x5b6668, 0xc9c7c0);
  vent(4.4, 5.38, 1.35, 2.45, 2, 0x5b6668, 0xc9c7c0);
  // metal entrance door
  barra(2.1, 2.8, 0, 2.3, 0.05, 'metal', 0x4f4b46);
  q(2.18, 2.72, 0.12, 1.55, 0.06, 'metal', 0x6b665f);
  q(2.18, 2.72, 1.68, 2.2, 0.06, 'vidrio', 0x3b4447);
  barra(2.62, 2.68, 1.0, 1.15, 0.1, 'metal', 0xb8b6b0);
  // small green plate
  barra(0.4, 1.3, 2.58, 2.8, 0.06, 'liso', 0x3e7a5c);

  // ---- right side: concrete frame, blank party wall ----
  for (const z of [1.6, 5.7, 9.9, 14.1, 18.35])
    pano('der', z, z + 0.25, 0, 6.9, W + 0.012, 'concreto', CON);
  for (const y of [2.85, 5.4])
    pano('der', 1.6, B, y, y + 0.22, W + 0.014, 'concreto', CON);

  // ---- back ----
  for (const y of [2.85, 5.4])
    pano('fondo', 0, W, y, y + 0.22, B + 0.015, 'concreto', CON);
  for (const y of [3.75, 6.0]) {
    const h = y > 5 ? 0.7 : 1.15;
    ventana('fondo', 0.8, 2.1, y, y + h, B, { vidrio: 0x3b4447, marco: MARCO, nx: 2 });
    ventana('fondo', 3.5, 4.8, y, y + h, B, { vidrio: 0x3b4447, marco: MARCO, nx: 2 });
  }
  ventana('fondo', 3.5, 4.8, 1.2, 2.3, B, { vidrio: 0x3b4447, marco: MARCO, nx: 2 });
  caja(1.0, 1.9, 0, 2.15, B - 0.05, B + 0.03, 'metal', 0x5a5650);
}
