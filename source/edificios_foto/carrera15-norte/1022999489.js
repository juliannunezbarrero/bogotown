export const medidas = { ancho: 31.1, fondo: 13.0, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa8644e, BRICK2 = 0x96604c, BLACK = 0x1b1d21, FRAME = 0x33363b, GLASS = 0x2b2f36;
  const WHITE = 0xe4e4df, GREY = 0x8b8a85;
  const X1 = 31.0, ZB = 12.9, R = 1.8;      // right end, back plane, recess depth
  const XB = 3.7, XM = 7.2;                 // balconies | glazed bay | main curtain wall
  const F2 = 3.0, F3 = 6.1, FH = 2.9, TOP = 14.9;
  const floors = [F3, F3 + FH, F3 + 2 * FH];
  const soffit = (a, b, y, z0, z1, col) => cuad([a, y, z0], [b, y, z0], [b, y, z1], [a, y, z1], 'liso', col);

  // ---------- main volumes ----------
  caja(0, X1, 0, TOP, R, ZB, 'ladrillo', BRICK2);
  caja(XM, X1, F3, TOP, 0, R, 'liso', BLACK);
  caja(XB, XM, F2, TOP, 0, R, 'liso', BLACK);
  caja(0, X1, 2.72, 3.05, 0, R, 'liso', 0x25272b);
  soffit(0, X1, 2.71, 0, R, 0x55534f);
  caja(XM, 10.6, 3.05, F3, 0, R, 'liso', BLACK);
  caja(27.4, X1, 3.05, F3, 0, R, 'liso', BLACK);
  soffit(10.6, 27.4, F3 - 0.01, 0, R, 0xb9b6ae);
  caja(10.6, 27.4, F3 - 0.22, F3 + 0.02, 0.06, 0.3, 'liso', 0xc9c6be);

  // ---------- brick crown and roof ----------
  caja(0, X1, TOP, 15.85, -0.08, ZB, 'ladrillo', BRICK);
  soffit(0, X1, TOP - 0.01, -0.08, R, 0x77756f);
  caja(0, X1, 15.85, 15.92, -0.13, ZB, 'liso', 0x4a3a35);
  techo(0.1, X1 - 0.1, 0.2, ZB - 0.1, 15.94, 'concreto', GREY);
  caja(8.1, 29.4, 15.9, 16.36, 0.45, 12.4, 'liso', WHITE);
  caja(8.05, 29.45, 16.36, 16.43, 0.38, 12.45, 'liso', 0x55554f);
  techo(8.2, 29.3, 0.6, 12.3, 16.45, 'concreto', 0x85847e);
  // brick pilaster between both halves
  caja(6.95, 8.0, TOP, 17.15, -0.14, 1.3, 'ladrillo', BRICK);
  caja(6.9, 8.05, 17.15, 17.23, -0.18, 1.35, 'liso', 0x4a3a35);
  // low green roof behind the parapet
  const G = 0x5f9078, ga = 13.5, gb = 29, gy = 16.45, gt = 17.35;
  inclinado(ga + 1.5, gb - 1.5, gy, 2.6, gt, 6.6, 'metal', G);
  cuad([ga, gy, 2.6], [ga + 1.5, gy, 2.6], [ga + 1.5, gt, 6.6], [ga + 1.4, gt, 6.6], 'metal', G);
  cuad([gb, gy, 2.6], [gb - 1.5, gy, 2.6], [gb - 1.5, gt, 6.6], [gb - 1.4, gt, 6.6], 'metal', G);
  cuad([ga, gy, 12], [gb, gy, 12], [gb - 1.4, gt, 8], [ga + 1.4, gt, 8], 'metal', G);
  cuad([ga, gy, 2.6], [ga, gy, 12], [ga + 1.4, gt, 8], [ga + 1.4, gt, 6.6], 'metal', G);
  cuad([gb, gy, 2.6], [gb, gy, 12], [gb - 1.4, gt, 8], [gb - 1.4, gt, 6.6], 'metal', G);
  techo(ga + 1.4, gb - 1.4, 6.6, 8, gt, 'metal', G);
  // brick tower, dish and antennas
  caja(19, 22, 16.4, 19.3, 3.6, 6.6, 'ladrillo', 0x9c6351);
  caja(18.94, 22.06, 19.3, 19.4, 3.54, 6.66, 'concreto', 0x77706a);
  caja(21.5, 21.56, 19.4, 21.4, 4, 4.06, 'metal', 0x777a7c);
  for (let i = 0; i < 4; i++) {
    const w = 0.55 - i * 0.09, y = 20.45 + i * 0.25;
    caja(21.53 - w, 21.53 + w, y, y + 0.035, 4, 4.05, 'metal', 0x777a7c);
  }
  caja(19.6, 19.66, 19.4, 19.75, 4, 4.06, 'metal', 0x999999);
  cuad([19.2, 19.7, 3.85], [20.1, 19.8, 3.85], [20.1, 20.0, 4.4], [19.2, 19.9, 4.4], 'metal', 0xd5d6d4);
  caja(18.2, 18.24, 16.4, 18.9, 3.4, 3.44, 'metal', 0x777a7c);
  caja(15, 15.04, 16.4, 18.4, 2, 2.04, 'metal', 0x777a7c);
  for (let i = 0; i < 2; i++) caja(22.6 + i * 1.4, 23.8 + i * 1.4, 16.4, 17.9, 4, 5.2, 'metal', 0x80847f);

  // glazed terrace structure above the left part
  for (let i = 0; i <= 8; i++) {
    const x = 0.02 + i * 0.85;
    caja(x, x + 0.06, 15.9, 16.8, 0.3, 0.36, 'metal', 0x2c2f31);
    caja(x, x + 0.06, 16.74, 16.8, 0.36, 4, 'metal', 0x2c2f31);
  }
  caja(0, 6.95, 16.76, 16.86, 0.26, 0.38, 'metal', 0x25282a);
  caja(0, 6.95, 16.28, 16.33, 0.3, 0.35, 'metal', 0x2c2f31);
  pano('frente', 0.05, 6.9, 15.92, 16.76, 0.35, 'vidrio', 0x4c5558);
  caja(0, 6.95, 15.9, 16.72, 4, 4.2, 'ladrillo', BRICK2);
  inclinado(0, 6.95, 16.81, 0.36, 16.82, 4.1, 'vidrio', 0x59656a);

  // ---------- main curtain wall: 6 wide groups + 5 narrow opening windows ----------
  const NW = 0.65, GW = (X1 - XM - 5 * NW) / 6;
  const tint = [
    [0x2b2e33, 0x776848, 0x82704c, 0x2b2f36, 0x30343a, 0x292d33],
    [0x33343a, 0x363537, 0x2c3037, 0x30353e, 0x2d3036, 0x2a2d33],
    [0x5b574e, 0x4d4a46, 0x514b44, 0x4a4541, 0x4b4740, 0x2f3238]
  ];
  pano('frente', XM, X1, F3, TOP, -0.015, 'vidrio', 0x1d2025);
  for (let g = 0; g < 6; g++) {
    const a = XM + g * (GW + NW);
    for (let k = 0; k <= 3; k++) {
      const x = Math.min(X1 - 0.025, Math.max(XM + 0.025, a + k * GW / 3));
      caja(x - 0.025, x + 0.025, F3, TOP, -0.07, 0, 'metal', FRAME);
    }
    for (let f = 0; f < 3; f++) {
      const y = floors[f];
      for (let k = 0; k < 3; k++) {
        const s = a + k * GW / 3;
        pano('frente', s + 0.03, s + GW / 3 - 0.03, y + 0.72, y + 2.5, -0.03, 'vidrio', tint[f][g]);
      }
      if (g < 5) {
        const n0 = a + GW + 0.04, n1 = a + GW + NW - 0.04;
        ventana('frente', n0, n1, y + 1.45, y + 2.5, -0.03, { vidrio: 0x343a42, marco: 0x55595e, grosor: 0.05, saliente: 0.08 });
        pano('frente', n0, n1, y + 0.72, y + 1.4, -0.03, 'vidrio', GLASS);
        if ((g * 2 + f) % 4 === 1 || (g === 3 && f > 0)) {
          // top-hung sash, pushed open
          cuad([n0, y + 2.45, -0.12], [n1, y + 2.45, -0.12], [n1, y + 1.5, -0.42], [n0, y + 1.5, -0.42], 'vidrio', 0x59616a);
        }
      }
    }
  }
  for (let f = 0; f < 3; f++) {
    for (const h of [0.02, 0.68, 2.5]) {
      caja(XM, X1, floors[f] + h, floors[f] + h + 0.045, -0.075, 0, 'metal', FRAME);
    }
  }
  // notices behind the glass
  aviso('frente', 8.7, 9.75, 7.55, 8.2, -0.04, 'SE ARRIENDA', { fondo: 0xb79a86, tinta: 0xa33428 });

  // glazed return on the right corner
  pano('der', 0.03, R, 3.05, TOP, X1 + 0.012, 'vidrio', 0x4b535b);
  for (const z of [0.0, 0.88, 1.74]) caja(X1, X1 + 0.05, 3.05, TOP, z, z + 0.06, 'metal', FRAME);
  for (const y of [F3, 6.8, 8.6, 9, 9.7, 11.5, 11.9, 12.6, 14.4]) caja(X1, X1 + 0.05, y, y + 0.05, 0, R, 'metal', FRAME);

  // ---------- glazed bay with posters ----------
  pano('frente', XB, XM, F2, TOP, -0.015, 'vidrio', 0x1f2227);
  const bw = (XM - XB) / 3;
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? F2 + 0.1 : floors[f - 1];
    const c = [0x4a4d4c, 0x3a3230, 0x59646c, 0x5c5b58][f];
    for (let k = 0; k < 3; k++) {
      pano('frente', XB + k * bw + 0.04, XB + (k + 1) * bw - 0.04, y + 0.72, y + 2.5, -0.03, 'vidrio', c);
    }
    for (const h of [0.02, 0.68, 2.5]) caja(XB, XM, y + h, y + h + 0.045, -0.075, 0, 'metal', FRAME);
  }
  // Odontologia poster
  pano('frente', XB + 0.05, XM - 0.05, 9.74, 11.48, -0.04, 'liso', 0xd8dde0);
  cuad([XB + 0.05, 11.48, -0.045], [XM - 0.05, 11.48, -0.045], [XM - 0.05, 10.95, -0.045], [XB + 0.05, 11.3, -0.045], 'liso', 0x3f6fae);
  aviso('frente', XB + 0.25, XM - 0.15, 10.5, 11.0, -0.055, 'ODONTOLOGIA', { fondo: 0xd8dde0, tinta: 0x23406f });
  aviso('frente', XB + 1.5, XM - 0.15, 10.12, 10.5, -0.055, 'Integral', { fondo: 0xd8dde0, tinta: 0x2f67a8 });
  aviso('frente', XB + 0.15, XM - 0.15, 9.8, 10.08, -0.055, '3005680242  TEL 6752116  CONS 411', { fondo: 0xd8dde0, tinta: 0x23406f });
  // beauty posters
  pano('frente', XB + 0.05, XB + bw - 0.04, 6.84, 8.58, -0.04, 'liso', 0xb98768);
  pano('frente', XB + bw + 0.04, XB + 2 * bw - 0.04, 6.84, 8.58, -0.04, 'liso', 0x2a211d);
  aviso('frente', XB + bw + 0.12, XB + 2 * bw - 0.12, 7.5, 8.0, -0.05, 'ESTETICA', { fondo: 0x2a211d, tinta: 0xd9b98c });
  pano('frente', XB + 2 * bw + 0.04, XM - 0.05, 6.84, 8.58, -0.04, 'liso', 0xc6a189);
  aviso('frente', XB + 1.0, XB + 1.9, 3.35, 4.05, -0.09, 'SE VENDE', { fondo: 0xe8e4e0, tinta: 0xb03030 });
  aviso('frente', XB + 2.4, XB + 3.3, 4.8, 5.4, -0.05, 'SE ARRIENDA', { fondo: 0xd9d0ca, tinta: 0xb03030 });
  for (let k = 0; k <= 3; k++) {
    const x = Math.min(XM - 0.03, Math.max(XB + 0.03, XB + k * bw));
    caja(x - 0.03, x + 0.03, F2, TOP, -0.08, 0, 'metal', FRAME);
  }

  // ---------- recessed balconies on the left ----------
  for (let f = 0; f < 3; f++) {
    const y = floors[f];
    caja(0, XB, y - 0.1, y + 0.12, 0, R, 'concreto', 0xb5b3ac);
    soffit(0, XB, y - 0.11, 0, R, 0xcfccc4);
    caja(0, XB, y - 0.12, y + 0.55, -0.04, 0.1, 'liso', 0x292b2f);
    for (let k = 1; k < 4; k++) caja(k * XB / 4 - 0.02, k * XB / 4 + 0.02, y - 0.12, y + 0.55, -0.06, 0, 'metal', 0x4a4d51);
    baranda('frente', 0.02, XB, y + 0.55, 0.03, { alto: 0.6, color: 0x5b5f63, vidrio: 0x8fa3a6 });
    caja(0, XB, y + 2.42, y + FH - 0.08, 0.35, R, 'liso', 0xc9c7bf);
    ventana('frente', 0.15, XB - 0.15, y + 0.14, y + 2.4, R, { vidrio: 0x59666a, marco: 0x2b2d30, nx: 4 });
  }
  // second floor of the left part
  ventana('frente', 0.15, XB - 0.15, 3.1, 5.6, R, { vidrio: 0x3e4b49, marco: 0x2b2d30, nx: 3 });
  aviso('frente', 0.3, 2.2, 5.1, 5.5, R - 0.1, 'TIEMPO J.F.', { fondo: 0x27302e, tinta: 0xb9c4bd });
  baranda('frente', 0.02, XB, 3.05, 0.03, { alto: 1.0, color: 0x3a3d41, vidrio: 0x5a6668 });
  // Jubilo sign, fixed to the balcony front
  caja(0.05, 2.65, 5.95, 6.9, -0.14, -0.03, 'liso', 0xf0f0ee);
  aviso('frente', 0.75, 2.6, 6.05, 6.8, -0.15, 'Júbilo', { fondo: 0xf0f0ee, tinta: 0x3b3d45 });
  cuad([0.17, 6.75, -0.15], [0.7, 6.75, -0.15], [0.63, 6.25, -0.15], [0.24, 6.25, -0.15], 'liso', 0x30323b);
  cuad([0.24, 6.25, -0.15], [0.63, 6.25, -0.15], [0.46, 6.08, -0.15], [0.41, 6.08, -0.15], 'liso', 0x30323b);

  // ---------- second floor, main block ----------
  // Ares panels
  aviso('frente', XM + 0.05, 10.55, 5.72, 6.06, -0.05, 'MONEDAS', { fondo: 0x15171a, tinta: 0xf2f2f2 });
  for (let k = 0; k < 2; k++) {
    const a = XM + 0.08 + k * 1.72, b = a + 1.62;
    pano('frente', a, b, 3.75, 5.68, -0.04, 'liso', 0x6b9fd8);
    cuad([a, 3.75, -0.045], [b, 3.75, -0.045], [b, 4.75, -0.045], [a, 4.2, -0.045], 'liso', 0x5a62b8);
    cuad([a + 0.2, 4.35, -0.05], [a + 0.8, 5.05, -0.05], [a + 1.4, 4.55, -0.05], [a + 0.8, 4.2, -0.05], 'liso', 0x9fd0ee);
    aviso('frente', a + 0.08, b - 0.08, 5.15, 5.6, -0.055, 'ARES', { fondo: 0x7fb0e0, tinta: 0x26356e });
    aviso('frente', a + 0.1, b - 0.1, 3.82, 4.08, -0.055, 'MONEY EXCHANGE', { fondo: 0x5a62b8, tinta: 0xffffff });
  }
  // recessed shopfronts
  const loc = [
    [10.7, 13.0, 0x20242a], [13.0, 14.6, 0x39506a], [14.6, 16.6, 0x565b5c],
    [16.6, 19.5, 0x1d1f22], [19.5, 23.2, 0x25272a], [23.2, 27.3, 0x69746f]
  ];
  for (const [a, b, c] of loc) {
    ventana('frente', a + 0.12, b - 0.12, 3.08, 5.7, R, { vidrio: c, marco: 0x2b2d30, nx: b - a > 2.5 ? 3 : 2 });
  }
  pano('frente', 10.6, 27.4, 5.72, F3, R - 0.02, 'liso', 0xb5b2aa);
  for (const x of [14.6, 19.6, 23.2]) caja(x - 0.17, x + 0.17, 3.05, F3, 0.75, 1.1, 'liso', 0x35373a);
  caja(11.2, 12.8, 4.2, 5.75, 1.2, R, 'liso', 0x101214);
  aviso('frente', 11.3, 12.7, 5.0, 5.55, 1.19, 'CASH', { fondo: 0x101214, tinta: 0xffffff });
  aviso('frente', 11.3, 12.7, 4.45, 5.0, 1.19, 'FLOW', { fondo: 0x101214, tinta: 0x6fc3ee });
  caja(16.8, 19.3, 3.05, 5.95, 1.1, R, 'liso', 0x17181a);
  aviso('frente', 16.9, 19.2, 5.45, 5.9, 1.08, 'DÓLAR', { fondo: 0x15172a, tinta: 0x6a78ff });
  // gold emblem: ring made of eight segments
  for (let i = 0; i < 8; i++) {
    const t0 = i * Math.PI / 4, t1 = (i + 1) * Math.PI / 4, cx = 18.05, cy = 4.93;
    const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), 1.08];
    if (i !== 0) cuad(q(0.42, t0), q(0.42, t1), q(0.32, t1), q(0.32, t0), 'liso', 0xd2ac3c);
  }
  caja(18.0, 18.42, 4.87, 4.96, 1.06, 1.1, 'liso', 0xd2ac3c);
  aviso('frente', 17.3, 18.8, 4.08, 4.42, 1.08, 'GOLD', { fondo: 0x17181a, tinta: 0xd2ac3c });
  aviso('frente', 23.6, 24.6, 5.1, 5.65, R - 0.1, 'SE VENDE', { fondo: 0xe9e6e2, tinta: 0xb03030 });
  aviso('frente', 24.8, 26.0, 5.1, 5.65, R - 0.1, 'TE VENDO', { fondo: 0xe9e6e2, tinta: 0xc03030 });
  baranda('frente', 10.6, 27.4, 3.05, 0.04, { alto: 1.0, color: 0x3a3d41, vidrio: 0x3f474b });
  // plant pots by the railing
  for (const x of [15.6, 20.6, 23.7, 26.2]) {
    caja(x - 0.16, x + 0.16, 3.05, 3.95, 0.25, 0.55, 'liso', 0x9a5a3c);
    caja(x - 0.26, x + 0.26, 3.95, 4.35, 0.18, 0.62, 'liso', 0x66733a);
  }
  // right corner panel
  aviso('frente', 27.45, 30.95, 5.62, 6.06, -0.05, 'SEGUNDO PISO', { fondo: 0x11160f, tinta: 0x55e35a });
  pano('frente', 27.5, 30.9, 3.8, 5.58, -0.04, 'vidrio', 0x9cc9d8);
  pano('frente', 27.55, 30.85, 3.85, 4.55, -0.05, 'liso', 0x4e9cc6);
  aviso('frente', 27.7, 30.7, 4.6, 5.3, -0.055, 'COMPRA Y VENTA', { fondo: 0xb5dbe2, tinta: 0x2d7fae });
  for (const [a, b] of [[XM, 10.6], [27.4, X1]]) {
    caja(a, b, 3.68, 3.74, -0.08, 0, 'metal', 0x4a4d51);
    const n = 4;
    for (let k = 0; k <= n; k++) {
      const x = a + 0.03 + k * (b - a - 0.06) / n;
      caja(x - 0.025, x + 0.025, 3.05, 3.7, -0.08, 0, 'metal', 0x4a4d51);
    }
  }

  // ---------- ground floor: shops set back under the slab ----------
  caja(0, X1, 2.15, 2.72, 1.25, R, 'liso', 0x2a2b2d);
  soffit(0, X1, 2.14, 1.25, R, 0x3a3a3a);
  pano('frente', 0, X1, 0, 2.15, R - 0.01, 'liso', 0x303133);
  const shops = [
    [0.1, 3.5, 0x4a5558, 3], [7.4, 10.5, 0x8c8580, 3], [10.9, 14.9, 0x424a4d, 4],
    [15.3, 19.2, 0x55625c, 4], [19.6, 23.1, 0x3b4043, 3], [23.5, 27.1, 0x5e5552, 3], [27.6, 30.7, 0x71808a, 3]
  ];
  for (const [a, b, c, n] of shops) {
    ventana('frente', a, b, 0.12, 2.12, R - 0.02, { vidrio: c, marco: 0x4b4e50, nx: n });
  }
  // dark gate under the glazed bay
  pano('frente', 3.8, 7.1, 0, 2.15, R - 0.03, 'liso', 0x141517);
  for (let k = 0; k <= 12; k++) caja(3.85 + k * 0.265, 3.89 + k * 0.265, 0, 2.15, R - 0.08, R, 'metal', 0x3b3d40);
  for (const y of [0.1, 1.05, 2.05]) caja(3.8, 7.1, y, y + 0.05, R - 0.09, R, 'metal', 0x3b3d40);
  const S = 1.23;
  aviso('frente', 0.1, 3.5, 2.2, 2.68, S, 'CAMBIOS', { fondo: 0x1c2f86, tinta: 0xffffff });
  aviso('frente', 7.4, 10.5, 2.2, 2.68, S, 'BOUTIQUE', { fondo: 0x2a2526, tinta: 0xe6dcd5 });
  aviso('frente', 15.4, 19.1, 2.2, 2.68, S, 'Servientrega', { fondo: 0x1f7a4a, tinta: 0xffffff });
  aviso('frente', 23.5, 27.1, 2.2, 2.68, S, 'CAMBIOS', { fondo: 0x2a1414, tinta: 0xff3b30 });
  aviso('frente', 27.5, 30.9, 2.2, 2.68, S, 'avaloe', { fondo: 0x17277f, tinta: 0xffffff });
  for (const x of [0.25, 3.65, 7.2, 10.7, 15.1, 19.4, 23.3, 27.35, 30.75]) {
    caja(x - 0.2, x + 0.2, 0, 2.72, 0.5, 0.9, 'liso', 0x3a3b3d);
  }

  // ---------- back facade ----------
  for (let f = 0; f < 5; f++) {
    const y = [0, F2, F3, F3 + FH, F3 + 2 * FH][f];
    if (f > 0) caja(0, X1, y - 0.12, y + 0.12, ZB, ZB + 0.05, 'concreto', 0xa09c93);
    for (let i = 0; i < 8; i++) {
      const a = 0.7 + i * 3.8;
      if (f === 0 && i % 3 === 1) pano('fondo', a + 0.6, a + 2.2, 0, 2.3, ZB + 0.02, 'metal', 0x4b4e50);
      else ventana('fondo', a, a + 2.9, y + 1.0, y + 2.4, ZB, { vidrio: 0x3c454b, marco: 0x3a3c3f, nx: 3 });
    }
  }
}
