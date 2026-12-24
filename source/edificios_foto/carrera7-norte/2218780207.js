export const medidas = { ancho: 65.4, fondo: 23.8, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xb39a7e, TAN2 = 0xa58c71, OSC = 0x40393a, JUNTA = 0x2b2627, VERDE = 0x7fb02c;
  const GRIS = 0x8d8b86, NEGRO = 0x24252a, MARCO = 0x2c3034, VID = 0x5c6d78, VIDOSC = 0x2f383f;
  const ESM = 0xbccaca, BLANCO = 0xe4e6e6, ROJO = 0xa81f26, NAVY = 0x14233f, AZUL = 0x2f6fd0;
  const X0 = 0.1, X1 = 65.3, XA = 5.5, XB = 55.8, ZF = 6.12, ZC = 6.5, ZE = 7.0, ZG = 7.6, ZB = 23.7;
  const YB0 = 4.5, YB1 = 5.9, YG = 11.9, YF = 12.9, YT = 14.1, YR = 13.4;

  // ---------- massing ----------
  caja(0.9, XB, 0, YB0, ZG, ZB, 'concreto', GRIS);
  caja(0.9, XB, YB0, YR, ZE, ZB, 'concreto', TAN2);
  caja(XB, X1, 0, YB0, ZG, 10.2, 'liso', NEGRO);
  caja(XB, X1, YB0, YR, ZE, 10.2, 'liso', TAN);
  caja(XB, X1, 0, YR, 13.15, ZB, 'concreto', TAN2);
  caja(0.18, 0.9, 0, YB0, ZG, 7.8, 'liso', NEGRO);
  caja(0.16, 0.9, YB0, YR, ZE, 7.2, 'liso', TAN);

  // oblique left party wall
  const lx = z => 0.1 + (z - 6) * 0.0452;
  const izq = (za, zb, y0, y1, o, m, c) =>
    cuad([lx(za) - o, y0, za], [lx(zb) - o, y0, zb], [lx(zb) - o, y1, zb], [lx(za) - o, y1, za], m, c);
  izq(ZF, ZB, YB0, YT, 0, 'concreto', TAN);
  izq(ZG, ZB, 0, YB0, 0, 'concreto', TAN2);
  cuad([lx(7), YR, 7], [0.95, YR, 7], [0.95, YR, ZB], [lx(ZB), YR, ZB], 'concreto', 0x8f8d88);
  cuad([lx(ZB), 0, ZB], [0.95, 0, ZB], [0.95, YT, ZB], [lx(ZB), YT, ZB], 'concreto', TAN2);
  izq(8.2, 11.2, 0.3, 2.9, 0.03, 'vidrio', VIDOSC);
  izq(8.2, 11.2, 2.95, 3.65, 0.03, 'liso', NAVY);
  for (let i = 0; i < 4; i++) izq(8.2 + i * 3.8, 10.8 + i * 3.8, 10.4, 11.8, 0.03, 'vidrio', VID);
  izq(ZF, ZB, 5.86, 5.94, 0.02, 'liso', 0x80705d);

  // central dark body, slightly in front of the corner glazing
  caja(XA, XB, YB1, YF, ZC, ZE, 'liso', OSC);
  // tan frame: first-floor band, roof fascia, end fins
  caja(X0, X1, YB0, YB1, ZF, ZG, 'liso', TAN);
  caja(X0, X1, YF, YT, ZF, 7.3, 'liso', TAN);
  caja(X0, X1, YT, YT + 0.07, ZF - 0.05, 7.35, 'metal', 0x4b4641);
  caja(X0, 0.7, YB1, YF, ZF, ZE, 'liso', TAN);
  caja(64.75, X1, YB1, YF, ZF, ZE, 'liso', TAN);
  for (let x = 5.5; x < 64; x += 5.03) {
    pano('frente', x, x + 0.03, YF, YT, ZF - 0.015, 'liso', 0x8c7862);
    pano('frente', x, x + 0.03, YB0, YB1, ZF - 0.015, 'liso', 0x9a846b);
  }

  // ---------- central body: dark cladding joints ----------
  for (const y of [6.85, 7.75, 8.68]) pano('frente', XA, 49, y, y + 0.035, ZC - 0.015, 'liso', JUNTA);
  for (let x = 8.6; x < 48.5; x += 3.1) pano('frente', x, x + 0.03, YB1, 9.6, ZC - 0.012, 'liso', JUNTA);

  // continuous strip: frosted spandrels, balustrade glass, windows, green fascia
  const n = 33, w = (XB - XA) / n;
  caja(XA, XB, 9.56, 9.63, ZC - 0.08, ZC, 'metal', MARCO);
  for (let i = 0; i < n; i++) {
    const a = XA + i * w, b = a + w;
    pano('frente', a + 0.02, b - 0.02, 9.64, 10.33, ZC - 0.03, 'liso', i % 5 === 2 ? 0xb1c1c2 : ESM);
    pano('frente', a + 0.02, b - 0.02, 10.42, 11.05, ZC - 0.03, 'vidrio', 0x9fb0b4);
    ventana('frente', a, b, 11.08, YG, ZC, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
  }
  caja(XA, XB, 10.34, 10.41, ZC - 0.1, ZC, 'metal', MARCO);
  caja(XA, XB, YG, YF, ZC - 0.07, ZC, 'liso', VERDE);
  for (let x = XA + 3 * w; x < XB - 1; x += 3 * w)
    pano('frente', x, x + 0.025, YG, YF, ZC - 0.085, 'liso', 0x688f26);

  // white panel field beside the right corner
  pano('frente', 49, XB, YB1, 9.56, ZC - 0.03, 'liso', BLANCO);
  for (let j = 1; j < 5; j++) caja(49, XB, YB1 + j * 0.74 - 0.03, YB1 + j * 0.74 + 0.03, ZC - 0.09, ZC, 'metal', MARCO);
  for (const x of [49, 51.25, 53.5, 55.74]) pano('frente', x, x + 0.04, YB1, 9.56, ZC - 0.045, 'liso', 0x8b9092);
  for (const x of [49.6, 52.6]) {
    pano('frente', x + 1.3, x + 1.36, YB1, 8.3, ZC - 0.05, 'liso', 0x7d8486);
    pano('frente', x, x + 1.36, 8.28, 8.33, ZC - 0.05, 'liso', 0x9ba1a3);
  }

  // ---------- left glazed corner ----------
  const filas = [ESM, 0, 0, VIDOSC, ESM, VID, VIDOSC];
  const hl = (YG + 0.1 - YB1) / 7;
  for (let j = 0; j < 7; j++) for (let i = 0; i < 2; i++) {
    const a = 0.7 + i * 2.4, y = YB1 + j * hl;
    if (filas[j]) ventana('frente', a, a + 2.4, y, y + hl, ZE, {vidrio: filas[j], marco: MARCO, grosor: 0.05});
  }
  const cart = [['Sweet Club', 0x3c3c3c], ['Nebo', 0x7da52a], ['ArteGel', 0x2d86c4], ['market', 0x36a5a0]];
  for (let k = 0; k < 4; k++) {
    const a = 0.7 + (k % 2) * 2.4, y = YB1 + (1 + (k >> 1)) * hl;
    caja(a, a + 2.4, y, y + hl, ZE - 0.04, ZE, 'metal', MARCO);
    aviso('frente', a + 0.06, a + 2.34, y + 0.05, y + hl - 0.05, ZE - 0.06, cart[k][0], {fondo: 0xdfe9ea, tinta: cart[k][1]});
  }
  caja(0.7, XA, YG + 0.1, YF, ZE - 0.12, ZE, 'liso', VERDE);

  // ---------- right glazed corner ----------
  ventana('frente', XB, 64.75, YB1, 11.3, ZE, {vidrio: 0x5f7890, marco: MARCO, grosor: 0.08, nx: 7, ny: 6});
  caja(XB, 64.75, 11.3, YF, ZE - 0.12, ZE, 'liso', VERDE);
  pano('frente', 60.2, 60.23, 11.3, YF, ZE - 0.135, 'liso', 0x688f26);
  ventana('der', 7.2, 10.0, YB1, 11.3, X1, {vidrio: 0x5f7890, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 2, ny: 6});
  pano('der', 7.35, 10.2, 11.35, YF, X1 + 0.02, 'liso', VERDE);

  // ---------- BELAIRE PLAZA sign and emblem ----------
  const zl = ZC - 0.1, cx = 10, cy = 7.62;
  caja(cx - 0.035, cx + 0.035, 6.1, 9.15, zl, ZC, 'metal', 0xd8d8d6);
  caja(7.5, 17.4, 7.52, 7.58, zl, ZC, 'metal', 0xd8d8d6);
  const anillo = (x, y, r, g, c) => {
    const N = 10;
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, q = r - g, z = zl - 0.02;
      cuad([x + r * Math.cos(a), y + r * Math.sin(a), z], [x + r * Math.cos(b), y + r * Math.sin(b), z],
           [x + q * Math.cos(b), y + q * Math.sin(b), z], [x + q * Math.cos(a), y + q * Math.sin(a), z], 'liso', c);
    }
  };
  for (const s of [-1, 1]) for (const t of [-1, 1]) {
    anillo(cx + s * 0.46, cy + t * 0.42, 0.47, 0.13, 0xc3d64a);
    anillo(cx + s * 0.32, cy + t * 0.98, 0.34, 0.11, 0xb58fc0);
  }
  cuad([cx - 0.28, cy, zl - 0.04], [cx, cy - 0.28, zl - 0.04], [cx + 0.28, cy, zl - 0.04], [cx, cy + 0.28, zl - 0.04], 'liso', 0xf0eee0);
  aviso('frente', 11.6, 19.1, 7.68, 8.85, ZC - 0.04, 'BELAIRE', {fondo: OSC, tinta: 0xf1f1ee});
  aviso('frente', 19.6, 25.0, 6.4, 7.4, ZC - 0.04, 'PLAZA', {fondo: OSC, tinta: 0xf1f1ee});

  // ---------- tenants billboard ----------
  caja(38.3, 46.5, 6.2, 9.15, ZC - 0.22, ZC, 'liso', 0xdcdedd);
  const zb = ZC - 0.24, cw = 2.05;
  aviso('frente', 38.4, 42.3, 8.25, 9.05, zb, 'Centro Médico', {fondo: 0xe6e9e7, tinta: 0x8a9694});
  const tab = [
    ['BBC', 0x35343a, 0xf0f0f0, 0, 0], ['Fritz', 0xe2e4e2, 0xb0453a, 1, 1], ['QBANO', 0xb5764f, 0xffffff, 2, 1],
    ['EL CORRAL', 0x3a2a2c, 0xf0e6dc, 3, 1], ['TEATRO BELARTE', 0xe6e8e6, 0x55585a, 2, 0], ['IMPULSA TU AQUÍ', 0xe6e8e6, 0x4a4d50, 3, 0]
  ];
  for (const [t, f, c, i, j] of tab)
    aviso('frente', 38.3 + i * cw + 0.03, 38.3 + (i + 1) * cw - 0.03, 6.23 + j * 0.99, 7.17 + j * 0.99, zb, t, {fondo: f, tinta: c});
  for (let i = 1; i < 4; i++) pano('frente', 38.3 + i * cw - 0.015, 38.3 + i * cw + 0.015, 6.2, 9.15, zb + 0.005, 'liso', 0x9a9c9c);

  // ---------- TEATRO BELARTE on the band ----------
  aviso('frente', 57.5, 63.7, 4.82, 5.6, ZF - 0.04, 'TEATRO BELARTE', {fondo: TAN, tinta: 0xeeeeea});
  const masc = (x, y, c, z) => {
    cuad([x, y + 0.7, z], [x + 0.5, y + 0.62, z], [x + 0.48, y + 0.25, z], [x + 0.03, y + 0.25, z], 'liso', c);
    cuad([x + 0.03, y + 0.25, z], [x + 0.48, y + 0.25, z], [x + 0.3, y, z], [x + 0.2, y, z], 'liso', c);
    for (const e of [0.1, 0.3]) pano('frente', x + e, x + e + 0.1, y + 0.42, y + 0.49, z - 0.01, 'liso', 0x7c6a55);
    pano('frente', x + 0.16, x + 0.36, y + 0.17, y + 0.22, z - 0.01, 'liso', 0x7c6a55);
  };
  masc(56.35, 4.9, 0xe9e7e0, ZF - 0.03);
  masc(56.75, 4.8, 0xcfcac0, ZF - 0.05);

  // ---------- ground floor ----------
  caja(X0 + 0.1, 0.7, 0, YB0, 6.4, ZG, 'liso', TAN2);
  caja(64.8, X1, 0, YB0, 6.4, ZG, 'liso', NEGRO);
  const zs = ZG - 0.18;
  // upper transom glazing
  const trans = (a, b, k, c) => { for (let i = 0; i < k; i++) {
    const d = (b - a) / k;
    ventana('frente', a + i * d, a + (i + 1) * d, 3.68, YB0, ZG, {vidrio: c, marco: MARCO, grosor: 0.05});
  } };
  trans(0.7, 15.5, 5, VID); trans(15.5, 43, 10, 0x737b80); trans(43, XB, 6, VIDOSC); trans(XB, 64.8, 4, VIDOSC);

  // Banco de Occidente
  caja(0.7, 15.5, 2.9, 3.68, zs, ZG, 'liso', NAVY);
  cuad([10.6, 2.92, zs - 0.02], [15.5, 2.92, zs - 0.02], [15.5, 3.66, zs - 0.02], [11.5, 3.66, zs - 0.02], 'liso', AZUL);
  aviso('frente', 5.0, 10.5, 2.98, 3.6, zs - 0.03, 'Banco de Occidente', {fondo: NAVY, tinta: 0xffffff});
  cuad([4.1, 3.29, zs - 0.03], [4.45, 2.97, zs - 0.03], [4.8, 3.29, zs - 0.03], [4.45, 3.61, zs - 0.03], 'liso', AZUL);
  cuad([4.3, 3.29, zs - 0.04], [4.45, 3.15, zs - 0.04], [4.6, 3.29, zs - 0.04], [4.45, 3.43, zs - 0.04], 'liso', NAVY);
  ventana('frente', 0.7, 4.2, 0.1, 2.9, ZG, {vidrio: 0x9caab0, marco: MARCO, nx: 2});
  pano('frente', 4.2, 4.75, 0, 2.9, ZG - 0.03, 'liso', 0x3a86cc);
  ventana('frente', 4.75, 6.4, 0.1, 2.9, ZG, {vidrio: VIDOSC, marco: MARCO});
  ventana('frente', 6.4, 9.2, 0.02, 2.9, ZG, {vidrio: VIDOSC, marco: 0xaeb4b6, nx: 2});
  pano('frente', 6.5, 9.1, 1.0, 1.08, ZG - 0.08, 'metal', 0xd0d4d5);
  ventana('frente', 9.2, 15.2, 0.1, 2.9, ZG, {vidrio: 0x82929a, marco: MARCO, nx: 3});
  pano('frente', 9.9, 11.1, 0.2, 2.2, ZG - 0.03, 'liso', 0xcfd5d5);

  // red bank branch
  caja(15.5, 43, 2.8, 3.68, zs, ZG, 'liso', ROJO);
  for (const x of [15.3, 42.4]) caja(x, x + 0.6, 0, 2.8, zs, ZG, 'liso', ROJO);
  const m = 12, dw = (42.4 - 15.9) / m;
  for (let i = 0; i < m; i++) {
    const a = 15.9 + i * dw, puerta = i === 9;
    ventana('frente', a, a + dw, puerta ? 0.02 : 0.15, 2.8, ZG, {vidrio: i < 8 ? 0x9ba6aa : 0x46535a, marco: puerta ? NEGRO : 0x6d7478, grosor: 0.05, nx: puerta ? 2 : 1});
    if (i < 8) for (let k = 0; k < 4; k++) pano('frente', a + 0.06, a + dw - 0.06, 1.85 + k * 0.2, 1.95 + k * 0.2, ZG - 0.03, 'liso', 0xdfe3e3);
    else pano('frente', a + 0.06, a + dw - 0.06, 0.85, 1.05, ZG - 0.03, 'liso', 0xd9bd86);
  }
  caja(32.6, 33.3, 2.88, 3.58, zs - 0.06, zs, 'liso', 0xe9e4e0);
  cuad([32.7, 3.15, zs - 0.08], [33.2, 3.15, zs - 0.08], [33.2, 3.32, zs - 0.08], [32.95, 3.5, zs - 0.08], 'liso', ROJO);
  pano('frente', 32.75, 33.15, 2.95, 3.15, zs - 0.08, 'liso', ROJO);

  // Buffalo Wings
  caja(43, 49.4, 2.85, 3.68, zs, ZG, 'liso', 0x29282b);
  aviso('frente', 43.7, 48.7, 2.92, 3.62, zs - 0.03, 'BUFFALO WINGS', {fondo: 0x29282b, tinta: 0xe0803a});
  for (let i = 0; i < 4; i++)
    ventana('frente', 43 + i * 1.6, 44.6 + i * 1.6, i === 2 ? 0.02 : 0.1, 2.85, ZG, {vidrio: VIDOSC, marco: NEGRO, nx: i === 2 ? 2 : 1});
  aviso('frente', 43.2, 44.4, 1.5, 2.0, ZG - 0.08, 'got wings?', {fondo: 0x2b3136, tinta: 0xf0f0f0});

  // BBC
  caja(49.4, XB, 2.85, 3.68, zs, ZG, 'liso', 0x687278);
  aviso('frente', 51.8, 53.9, 2.92, 3.62, zs - 0.03, 'BBC', {fondo: 0x687278, tinta: 0xffffff});
  for (let i = 0; i < 4; i++)
    ventana('frente', 49.4 + i * 1.6, 51 + i * 1.6, i === 2 ? 0.02 : 0.1, 2.85, ZG, {vidrio: 0x262d32, marco: NEGRO, nx: i === 2 ? 2 : 1});
  aviso('frente', 49.6, 50.9, 1.6, 2.1, ZG - 0.08, 'CERVEZAS ARTESANALES', {fondo: 0x262d32, tinta: 0xe8e8e8});
  aviso('frente', 54.4, 55.6, 1.6, 2.1, ZG - 0.08, 'HANDCRAFTED BEERS', {fondo: 0x262d32, tinta: 0xe8e8e8});

  // theatre / mall entrance
  caja(XB, 64.8, 2.85, 3.68, zs, ZG, 'liso', 0xe8eae4);
  aviso('frente', 55.9, 58.4, 2.92, 3.62, zs - 0.03, 'BELAIRE PLAZA', {fondo: 0xe8eae4, tinta: 0x4a5236});
  aviso('frente', 58.4, 61.2, 2.87, 3.66, zs - 0.03, 'ENTRADA 1', {fondo: 0x9cc63c, tinta: 0x26301a});
  aviso('frente', 61.4, 64.7, 2.9, 3.64, zs - 0.03, 'UN LUGAR IDEAL DE CULTURA Y ENTRETENIMIENTO', {fondo: 0xe8eae4, tinta: 0x6d8a2c});
  ventana('frente', XB, 57.0, 0.05, 2.85, ZG, {vidrio: VIDOSC, marco: MARCO});
  ventana('frente', 57.0, 60.2, 0.02, 2.85, ZG, {vidrio: 0x55636a, marco: 0x99a0a2, nx: 4});
  pano('frente', 57.1, 60.1, 1.35, 1.45, ZG - 0.08, 'liso', 0xd8dcdc);
  ventana('frente', 60.2, 61.4, 0.05, 2.85, ZG, {vidrio: VIDOSC, marco: MARCO});
  ventana('frente', 61.4, 64.8, 0.15, 2.85, ZG, {vidrio: 0x7f9bb0, marco: MARCO, nx: 2});
  caja(0.7, 64.8, 0, 0.06, 6.9, ZG, 'concreto', 0xa3a19b);

  // ---------- right side, notch and back ----------
  pano('der', 13.2, ZB, 0, YB0, X1 + 0.02, 'liso', 0x35343a);
  pano('der', ZG, 10.2, 0, YB0, X1 + 0.02, 'liso', 0x35343a);
  for (let i = 0; i < 3; i++)
    ventana('der', 14.4 + i * 3.1, 16.6 + i * 3.1, 10.4, 11.8, X1, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2});
  ventana('der', 10.6, 12.8, 6.2, 11.6, XB, {vidrio: VID, marco: MARCO, nx: 2, ny: 5});
  ventana('der', 10.8, 12.4, 0.02, 2.5, XB, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  rejilla(2, 64, 6.4, 12.2, 14, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.9, margenY: 0.7});
  pano('fondo', 0.95, X1, YB0, YB0 + 0.25, ZB + 0.02, 'liso', 0x8c7862);
  for (const x of [8, 30, 52]) {
    pano('fondo', x, x + 3.2, 0, 3.1, ZB + 0.03, 'metal', 0x6e7376);
    pano('fondo', x + 4, x + 5, 0, 2.2, ZB + 0.03, 'metal', 0x4c5154);
  }

  // ---------- roof ----------
  caja(0.95, X1, YR, YT, ZB - 0.25, ZB, 'concreto', TAN2);
  caja(X1 - 0.25, X1, YR, YT, 7.3, 10.2, 'liso', TAN);
  caja(X1 - 0.25, X1, YR, YT, 13.15, ZB - 0.25, 'liso', TAN);
  caja(XB, X1 - 0.25, YR, YT, 9.95, 10.2, 'liso', TAN);
  caja(XB, X1 - 0.25, YR, YT, 13.15, 13.4, 'liso', TAN);
  caja(XB - 0.25, XB, YR, YT, 9.95, 13.4, 'liso', TAN);
  techo(1, XB - 0.3, 7.4, ZB - 0.3, YR + 0.03, 'concreto', 0x8f8d88);
  techo(XB, X1 - 0.3, 13.45, ZB - 0.3, YR + 0.03, 'concreto', 0x8f8d88);
  // low stair head, skylights and air handling units, set back from the street
  caja(26, 31, YR, 14.85, 18, 22.5, 'concreto', 0xa19a8f);
  for (let i = 0; i < 3; i++) {
    const x = 9 + i * 5;
    caja(x, x + 3, YR, YR + 0.35, 13.5, 17, 'liso', 0xb9bab6);
    techo(x + 0.15, x + 2.85, 13.65, 16.85, YR + 0.38, 'vidrio', 0x7d95a0);
  }
  for (let i = 0; i < 4; i++) {
    const x = 36 + i * 4.2;
    caja(x, x + 2.4, YR, YR + 1.2, 16.5, 18.6, 'metal', 0xb4b8b8);
    techo(x + 0.5, x + 1.9, 16.9, 18.2, YR + 1.23, 'metal', 0x4c5154);
  }
}
