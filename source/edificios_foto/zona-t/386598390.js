export const medidas = { ancho: 22.8, fondo: 20.0, alto: 17.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9af9b, SOF = 0xaaa294, LAD = 0x9a5a40, ALU = 0xc3c6c8, OSC = 0x3a3d40, GRIS = 0x9fa4a8;
  const X0 = 2.7, XF = 22.6, ZB = 13.3, YS = 5.6, YT = 16.3;
  const PISO = 2.65, YV = 6.2, HV = 2.05;
  const sx = (z, o) => 22.6 - 0.6 * z / 13.3 + o; // slightly oblique right facade

  // ---------- MASSING ----------
  caja(X0, 22.0, YS, YT, 0, ZB, 'concreto', CON);
  // wedge up to the oblique right side
  pano('frente', 22.0, XF, YS, YT, 0, 'concreto', CON);
  cuad([sx(0,0), YS, 0], [sx(ZB,0), YS, ZB], [sx(ZB,0), YT, ZB], [sx(0,0), YT, 0], 'concreto', CON);
  cuad([22.0, YS, 0], [XF, YS, 0], [22.0, YS, ZB], [21.9, YS, ZB], 'concreto', SOF);
  cuad([22.0, YT, 0], [XF, YT, 0], [22.0, YT, ZB], [21.9, YT, ZB], 'concreto', 0x77756f);
  // brick volumes: rear block and left strip
  caja(0.3, 20.3, 0, 16.9, ZB, 19.9, 'ladrillo', LAD);
  caja(0.3, X0, 0, 16.3, 2.7, ZB, 'ladrillo', LAD);
  // ground floor, balcony slab, mezzanine
  caja(4.8, 20.9, 0, 2.8, 1.4, ZB, 'ladrillo', 0x8a4f3b);
  caja(X0, 4.8, 0, 2.8, 4.0, ZB, 'liso', 0x4a4038);
  caja(X0, 21.7, 2.7, 3.3, 0.5, ZB, 'concreto', 0xa39b8d);
  caja(X0, 20.3, 3.3, YS, 2.2, ZB, 'liso', 0x4b4643);

  // ---------- ROOF ----------
  caja(X0, 22.0, YT, 16.42, -0.12, ZB, 'metal', OSC);
  cuad([22.0, 16.42, -0.12], [22.75, 16.42, -0.12], [22.12, 16.42, ZB], [22.0, 16.42, ZB], 'metal', OSC);
  cuad([22.0, YT, -0.12], [22.75, YT, -0.12], [22.75, 16.42, -0.12], [22.0, 16.42, -0.12], 'metal', OSC);
  cuad([22.75, YT, -0.12], [22.12, YT, ZB], [22.12, 16.42, ZB], [22.75, 16.42, -0.12], 'metal', OSC);
  inclinado(X0, 21.9, 16.44, 0.3, 16.88, ZB, 'metal', 0x4d5c6b);
  cuad([21.9, 16.42, 0.3], [21.9, 16.42, ZB], [21.9, 16.88, ZB], [21.9, 16.44, 0.3], 'metal', 0x465360);
  cuad([X0, 16.42, 0.3], [X0, 16.42, ZB], [X0, 16.88, ZB], [X0, 16.44, 0.3], 'metal', 0x465360);
  cuad([20.3, 16.42, ZB], [21.9, 16.42, ZB], [21.9, 16.88, ZB], [20.3, 16.88, ZB], 'metal', 0x465360);
  caja(0.3, 20.36, 16.9, 17.05, ZB, 19.95, 'metal', 0x3d4c5a);
  caja(0.3, X0, 16.3, 16.42, 2.62, ZB, 'concreto', 0x8d877c);

  // ---------- MAIN FACADE, FLOORS 3 TO 6 ----------
  const tonos = [0x56636b, 0x66727a, 0x8b9498, 0x4d5960, 0x7b858a];
  const claros = [0xa9b8bb, 0xb3c0c2, 0x9fb0b4];
  const tono = (i, k) => (k === 2 && i >= 6 && i <= 13) ? claros[(i * 2 + k) % 3] : tonos[(i * 3 + k * 2 + ((i * k) % 3)) % 5];
  const bajo = (i, k) => {
    if (k === 0 && (i === 9 || i === 11 || i === 12)) return 0xd2d5d3;
    if (k === 3 && i === 7) return 0xdfe3e3;
    return ((i + k * 2) % 4 === 0) ? 0x9a9c99 : tono(i + 1, k);
  };
  const NF = 17, wf = (XF - X0) / NF;
  const anchoF = i => i > 0 && i < NF && i % 3 === 0;
  for (let k = 0; k < 4; k++) {
    const y0 = YV + k * PISO, ym = y0 + 0.64, y1 = y0 + HV;
    for (let i = 0; i < NF; i++) {
      const a = X0 + i * wf + (anchoF(i) ? 0.15 : 0.05);
      const b = X0 + (i + 1) * wf - (anchoF(i + 1) ? 0.15 : 0.05);
      ventana('frente', a, b, y0, ym, 0, { vidrio: bajo(i, k), marco: 0x5a5d5e, grosor: 0.045, saliente: 0.05 });
      ventana('frente', a, b, ym, y1, 0, { vidrio: tono(i, k), marco: 0x5a5d5e, grosor: 0.045, saliente: 0.05 });
    }
  }
  for (let i = 0; i <= NF; i++) {
    const x = X0 + i * wf;
    if (anchoF(i)) {
      caja(x - 0.14, x + 0.14, 5.85, YT, -0.12, 0, 'metal', ALU);
      caja(x - 0.14, x - 0.08, 5.78, YT, -0.2, -0.12, 'metal', 0xd3d5d6);
      caja(x + 0.08, x + 0.14, 5.78, YT, -0.2, -0.12, 'metal', 0xd3d5d6);
    } else {
      const c = Math.min(Math.max(x, X0 + 0.04), XF - 0.04);
      caja(c - 0.04, c + 0.04, 5.85, YT, -0.16, 0, 'metal', ALU);
    }
  }
  // rental notices on the 4th floor
  aviso('frente', X0 + 7 * wf + 0.2, X0 + 8 * wf - 0.2, 9.62, 10.1, -0.07, 'SE ARRIENDA', { fondo: 0xf2f0ee, tinta: 0xb03040 });
  aviso('frente', X0 + 8 * wf + 0.2, X0 + 9 * wf - 0.25, 9.65, 10.15, -0.07, 'ARRIENDO', { fondo: 0xf2f0f4, tinta: 0x6a4a9a });

  // ---------- RIGHT FACADE (oblique) ----------
  const ql = (z0, z1, y0, y1, o, m, c) =>
    cuad([sx(z0,o), y0, z0], [sx(z1,o), y0, z1], [sx(z1,o), y1, z1], [sx(z0,o), y1, z0], m, c);
  const aleta = (z0, z1, y0, y1, o) => {
    ql(z0, z1, y0, y1, o, 'metal', ALU);
    cuad([sx(z0,0), y0, z0], [sx(z0,o), y0, z0], [sx(z0,o), y1, z0], [sx(z0,0), y1, z0], 'metal', 0xb0b3b5);
    cuad([sx(z1,0), y0, z1], [sx(z1,o), y0, z1], [sx(z1,o), y1, z1], [sx(z1,0), y1, z1], 'metal', 0xb0b3b5);
    cuad([sx(z0,0), y0, z0], [sx(z0,o), y0, z0], [sx(z1,o), y0, z1], [sx(z1,0), y0, z1], 'metal', 0xb0b3b5);
  };
  const NS = 11, ws = ZB / NS;
  const anchoS = i => i === 2 || i === 5 || i === 8;
  for (let k = 0; k < 4; k++) {
    const y0 = YV + k * PISO, ym = y0 + 0.64, y1 = y0 + HV;
    for (let i = 0; i < NS; i++) {
      const a = i * ws + (anchoS(i) ? 0.15 : 0.05), b = (i + 1) * ws - (anchoS(i + 1) ? 0.15 : 0.05);
      ql(a, b, y0, y1, 0.03, 'metal', 0x5a5d5e);
      ql(a + 0.05, b - 0.05, y0 + 0.05, ym - 0.03, 0.06, 'vidrio', bajo(i + 4, k === 0 ? 1 : k));
      const cl = k === 2 && i < 6;
      ql(a + 0.05, b - 0.05, ym + 0.03, y1 - 0.05, 0.06, 'vidrio', cl ? claros[i % 3] : tonos[(i * 2 + k * 3) % 5]);
    }
  }
  for (let i = 0; i <= NS; i++) {
    const z = i * ws;
    if (anchoS(i)) {
      aleta(z - 0.14, z + 0.14, 5.85, YT, 0.12);
      aleta(z - 0.14, z - 0.08, 5.78, YT, 0.18);
      aleta(z + 0.08, z + 0.14, 5.78, YT, 0.18);
    } else {
      const c = Math.min(Math.max(z, 0.04), ZB - 0.04);
      aleta(c - 0.04, c + 0.04, 5.85, YT, 0.15);
    }
  }
  // brick return at the rear of the glazed block, glazed on the top floor
  pano('fondo', 20.3, 22.0, YS, YT, ZB + 0.02, 'ladrillo', LAD);
  ventana('fondo', 20.5, 21.9, YV + 3 * PISO, YV + 3 * PISO + HV, ZB + 0.02, { vidrio: 0x8b9498, marco: ALU, ny: 2 });

  // ---------- BALCONY RAILING ----------
  for (let r = 0; r < 4; r++) {
    const y = 3.5 + r * 0.25, g = r === 3 ? 0.07 : 0.04;
    caja(X0, 21.65, y, y + g, 0.55, 0.61, 'metal', GRIS);
    caja(21.59, 21.65, y, y + g, 0.61, ZB, 'metal', GRIS);
    caja(X0, X0 + 0.06, y, y + g, 0.61, 2.2, 'metal', GRIS);
  }
  for (let i = 0; i <= 14; i++) {
    const x = X0 + 0.02 + i * (21.57 - X0) / 14;
    caja(x, x + 0.06, 3.3, 4.3, 0.55, 0.61, 'metal', 0xb2b6b9);
  }
  for (let i = 1; i <= 9; i++) {
    const z = 0.55 + i * 1.4;
    caja(21.59, 21.65, 3.3, 4.3, z, z + 0.06, 'metal', 0xb2b6b9);
  }

  // ---------- MEZZANINE SHOPS, FRONT ----------
  const zm = 2.2;
  const vm = (a, b, nx, v) => ventana('frente', a, b, 3.4, 5.3, zm, { vidrio: v, marco: 0x8a8d90, nx: nx, ny: 1 });
  aviso('frente', 2.8, 3.6, 3.4, 5.4, zm - 0.05, 'SEX SHOP', { fondo: 0xe6dcdc, tinta: 0xc0283c });
  vm(3.9, 6.2, 2, 0x4a4648);
  caja(6.3, 7.3, 3.3, 5.5, zm - 0.12, zm, 'liso', 0x1c1a1c);
  aviso('frente', 6.4, 7.2, 3.6, 5.3, zm - 0.15, 'LOVE', { fondo: 0x1c1a1c, tinta: 0xe0627e });
  vm(7.6, 9.4, 2, 0x43393c);
  caja(8.1, 9.35, 4.45, 5.3, zm - 0.2, zm, 'liso', 0xd02a30);
  aviso('frente', 8.17, 9.28, 4.52, 5.23, zm - 0.23, 'TATTOO', { fondo: 0x2a2224, tinta: 0xe8d8d8 });
  aviso('frente', 9.5, 9.85, 3.4, 5.5, zm - 0.05, 'PINK', { fondo: 0x201a1e, tinta: 0xe0407a });
  vm(10.0, 12.1, 2, 0x262a2a);
  aviso('frente', 10.5, 11.7, 4.5, 4.9, zm - 0.09, 'PIERCING', { fondo: 0x202424, tinta: 0xc8ccc8 });
  vm(12.2, 13.0, 1, 0x2c2a26);
  aviso('frente', 12.3, 12.9, 4.4, 5.1, zm - 0.09, 'TATTOO', { fondo: 0x1c1a18, tinta: 0xd88a3a });
  caja(13.05, 13.6, 3.4, 5.5, zm - 0.3, zm, 'liso', 0x171614);
  aviso('frente', 13.08, 13.57, 3.45, 5.45, zm - 0.33, 'FOOLHARDY', { fondo: 0x171614, tinta: 0xd9c45a });
  pano('frente', 13.65, 14.45, 3.3, 5.5, zm - 0.03, 'liso', 0x8b8a88);
  vm(14.5, 19.3, 5, 0x5a5560);
  aviso('frente', 17.5, 18.9, 5.2, 5.5, zm - 0.12, 'SEX SHOP', { fondo: 0x1d1214, tinta: 0xff4030 });
  caja(19.4, 20.3, 3.3, YS, zm - 0.1, zm, 'liso', 0xb8242e);
  aviso('frente', 19.45, 20.25, 3.4, 5.5, zm - 0.13, 'MOULIN ROUGE', { fondo: 0xb8242e, tinta: 0xf4e6e0 });
  // hanging sign under the soffit
  caja(10.9, 11.0, 4.9, YS, 0.9, 1.5, 'liso', 0x222426);

  // ---------- MEZZANINE SHOPS, RIGHT SIDE ----------
  const xm = 20.3;
  aviso('der', 2.25, 3.2, 3.4, 5.5, xm + 0.04, 'MOULIN ROUGE', { fondo: 0xb8242e, tinta: 0xf4e6e0 });
  ventana('der', 3.3, 5.6, 3.4, 5.1, xm, { vidrio: 0x4d4a50, marco: 0x8a8d90, nx: 2 });
  aviso('der', 3.3, 5.6, 5.12, 5.5, xm + 0.06, 'CAFETERIA', { fondo: 0x2a1416, tinta: 0xff5a48 });
  aviso('der', 5.7, 6.5, 3.4, 5.5, xm + 0.04, 'SEX SHOP', { fondo: 0xb8242e, tinta: 0xf4e6e0 });
  ventana('der', 6.7, 9.6, 3.4, 5.4, xm, { vidrio: 0x3f4346, marco: 0x8a8d90, nx: 3 });
  aviso('der', 9.75, 10.5, 3.4, 5.5, xm + 0.04, 'VIDEO', { fondo: 0xa8202c, tinta: 0xf4e6e0 });
  ventana('der', 10.7, 13.1, 3.4, 5.4, xm, { vidrio: 0x4b4548, marco: 0x8a8d90, nx: 2 });

  // ---------- FASCIA SIGNS ----------
  const zf = 0.46;
  pano('frente', X0, 21.7, 2.7, 3.3, 0.48, 'ladrillo', 0x8a4a3a);
  aviso('frente', 2.75, 4.2, 2.72, 3.08, zf, 'SEXO CON AMOR', { fondo: 0xc83a40, tinta: 0x4a4a9a });
  aviso('frente', 4.8, 7.95, 2.7, 3.28, zf, 'KAMASUTRA EROTICA', { fondo: 0xd8486e, tinta: 0xffffff });
  aviso('frente', 8.2, 11.5, 2.7, 3.3, zf, 'TUERÓTICA.COM', { fondo: 0xe9dfe3, tinta: 0xb03468 });
  aviso('frente', 12.5, 19.2, 2.7, 3.28, zf, 'PRACTI TODO', { fondo: 0xb52a4c, tinta: 0xf6e6d0 });
  aviso('frente', 19.2, 21.7, 2.7, 3.28, zf, 'RED BLOC', { fondo: 0x2c4fa8, tinta: 0xffffff });
  const xf = 21.74;
  aviso('der', 0.5, 4.6, 2.7, 3.28, xf, 'PRACTI TODO', { fondo: 0xb52a4c, tinta: 0xf6e6d0 });
  aviso('der', 4.7, 7.2, 2.7, 3.28, xf, 'CAFETERIA', { fondo: 0x2c4fa8, tinta: 0xffffff });
  aviso('der', 7.3, 10.0, 2.7, 3.28, xf, 'ARTESANIAS', { fondo: 0xc23a34, tinta: 0xffffff });
  aviso('der', 10.1, 13.2, 2.7, 3.28, xf, 'BESOS', { fondo: 0xc82f48, tinta: 0xffffff });

  // ---------- GROUND FLOOR, FRONT ----------
  const zg = 1.4;
  // white gate at the left passage
  for (let i = 0; i <= 12; i++) {
    const x = X0 + 0.02 + i * 0.168;
    caja(x, x + 0.04, 0, 2.1, 1.6, 1.64, 'metal', 0xd9dbdc);
  }
  caja(X0, 4.8, 0.1, 0.16, 1.58, 1.66, 'metal', 0xd9dbdc);
  caja(X0, 4.8, 1.1, 1.16, 1.58, 1.66, 'metal', 0xd9dbdc);
  caja(X0, 4.8, 2.06, 2.12, 1.58, 1.66, 'metal', 0xd9dbdc);
  aviso('frente', 4.95, 5.65, 2.0, 2.4, zg - 0.04, 'SEX SHOP', { fondo: 0x3a2440, tinta: 0xff7ab0 });
  // plinths
  caja(5.8, 10.9, 0, 0.22, zg - 0.12, zg, 'concreto', 0x9b9488);
  caja(13.85, 20.9, 0, 0.2, zg - 0.12, zg, 'concreto', 0x9b9488);
  ventana('frente', 5.85, 8.3, 0.22, 2.65, zg, { vidrio: 0x77757c, marco: 0xc9cccd, nx: 2 });
  ventana('frente', 8.35, 10.85, 0.22, 2.65, zg, { vidrio: 0x8a7a7c, marco: 0xc9cccd, nx: 2 });
  aviso('frente', 9.05, 10.15, 1.2, 1.7, zg - 0.09, '20% DCTO', { fondo: 0xd6457e, tinta: 0xffffff });
  pano('frente', 10.95, 12.0, 0, 2.6, zg - 0.03, 'liso', 0x1f1a19);
  caja(10.9, 10.97, 0, 2.7, zg - 0.08, zg, 'metal', 0x8e9193);
  caja(11.98, 12.05, 0, 2.7, zg - 0.08, zg, 'metal', 0x8e9193);
  aviso('frente', 12.08, 12.7, 1.75, 2.1, zg - 0.04, 'DISTRIBUIDOR', { fondo: 0xe0559a, tinta: 0xffffff });
  ventana('frente', 12.8, 13.8, 0.03, 2.6, zg, { vidrio: 0x6d7274, marco: 0xc9cccd, grosor: 0.12 });
  ventana('frente', 13.88, 18.6, 0.2, 2.65, zg, { vidrio: 0x5b4650, marco: 0xaeb1b3, nx: 2 });
  ventana('frente', 18.62, 19.9, 0.2, 2.65, zg, { vidrio: 0x5b4650, marco: 0xaeb1b3 });
  pano('frente', 13.98, 16.15, 1.25, 1.6, zg - 0.08, 'liso', 0xb9b3b6);
  pano('frente', 16.35, 18.5, 1.25, 1.6, zg - 0.08, 'liso', 0xb9b3b6);
  pano('frente', 13.98, 16.15, 0.3, 1.22, zg - 0.08, 'vidrio', 0x4a2f5c);
  pano('frente', 16.35, 18.5, 0.3, 1.22, zg - 0.08, 'vidrio', 0x4a2f5c);
  aviso('frente', 14.9, 15.5, 0.45, 1.15, zg - 0.11, 'TODO', { fondo: 0xb5263c, tinta: 0xffffff });
  aviso('frente', 14.6, 15.6, 1.28, 1.57, zg - 0.11, 'TODO', { fondo: 0xb9b3b6, tinta: 0x7a2a3c });
  aviso('frente', 16.9, 17.9, 1.28, 1.57, zg - 0.11, 'TODO', { fondo: 0xb9b3b6, tinta: 0x7a2a3c });
  // white corner pier with red poster
  caja(19.95, 20.95, 0, 2.7, zg - 0.05, 2.4, 'liso', 0xd8d6d2);
  aviso('frente', 20.05, 20.8, 1.4, 2.6, zg - 0.08, 'PRACTI TODO', { fondo: 0xb5263c, tinta: 0xffffff });
  aviso('der', 1.5, 2.3, 1.4, 2.6, 20.98, 'PRACTI TODO', { fondo: 0xb5263c, tinta: 0xffffff });

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  const xg = 20.9;
  caja(xg, xg + 0.1, 0, 0.2, 2.4, 5.2, 'concreto', 0x9b9488);
  ventana('der', 2.5, 5.1, 0.2, 2.65, xg, { vidrio: 0x5b4650, marco: 0xaeb1b3, nx: 2 });
  ventana('der', 5.2, 6.4, 0.03, 2.6, xg, { vidrio: 0x3b3d40, marco: 0xaeb1b3, grosor: 0.1 });
  ventana('der', 6.9, 9.7, 0.4, 2.6, xg, { vidrio: 0x6a6660, marco: 0xc9cccd, nx: 3 });
  ventana('der', 10.1, 11.9, 0.3, 2.6, xg, { vidrio: 0x7a6a6e, marco: 0xc9cccd, nx: 2 });
  ventana('der', 12.0, 13.1, 0.03, 2.6, xg, { vidrio: 0x3b3336, marco: 0xc9cccd, grosor: 0.1 });

  // ---------- REAR BRICK BLOCK, SIDE STREET FACE ----------
  const xb = 20.3;
  for (let k = 0; k < 4; k++) {
    const y0 = YV + 0.45 + k * PISO, y1 = y0 + 1.35;
    ventana('der', 13.9, 14.25, y0, y1, xb, { vidrio: 0x7d8588, marco: 0xdddcd6, grosor: 0.06 });
    ventana('der', 14.3, 17.7, y0, y1, xb, { vidrio: k === 2 ? 0x9fa8a8 : 0x68747a, marco: 0xdddcd6, nx: 2 });
    ventana('der', 17.75, 18.1, y0, y1, xb, { vidrio: 0x7d8588, marco: 0xdddcd6, grosor: 0.06 });
    caja(xb, xb + 0.07, y0 - 0.1, y0, 13.8, 18.2, 'concreto', 0xb0a593);
  }
  aviso('der', 13.4, 19.8, 5.1, 5.85, xb + 0.06, 'SEXY SHOP', { fondo: 0x1a1816, tinta: 0xd8b85a });
  ventana('der', 13.5, 19.7, 3.45, 5.05, xb, { vidrio: 0x4a4644, marco: 0x2a2a2a, nx: 4 });
  aviso('der', 13.4, 19.8, 2.7, 3.35, xb + 0.06, 'DROGUERIA', { fondo: 0x5b3a86, tinta: 0xffffff });
  ventana('der', 13.6, 15.4, 0.03, 2.6, xb, { vidrio: 0x6f7678, marco: 0xd0d2d2, nx: 2 });
  ventana('der', 15.5, 19.6, 0.3, 2.6, xb, { vidrio: 0x8d9698, marco: 0xd0d2d2, nx: 4 });

  // ---------- LEFT BRICK STRIP ----------
  for (let k = 0; k < 4; k++) {
    const y0 = YV + 0.45 + k * PISO;
    ventana('frente', 1.05, 1.95, y0, y0 + 1.35, 2.7, { vidrio: 0x6a757a, marco: 0xd4d2cb, nx: 2 });
    caja(0.95, 2.05, y0 - 0.1, y0, 2.63, 2.7, 'concreto', 0xb0a593);
  }
  aviso('frente', 0.4, 2.6, 5.0, 5.7, 2.65, 'SEX SHOP', { fondo: 0xe8e2e2, tinta: 0xc4283a });
  aviso('frente', 0.4, 2.6, 4.75, 4.98, 2.65, 'OUTLET EROTICO', { fondo: 0xe8e2e2, tinta: 0xc4283a });
  ventana('frente', 0.45, 2.55, 3.2, 4.7, 2.7, { vidrio: 0x8a6078, marco: 0xe3dfe0, nx: 2 });

  // ---------- BACK ----------
  rejilla(1.2, 19.4, YV, YV + 4 * PISO, 6, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 19.9, { vidrio: 0x66727a, marco: 0xb9bbbb, saliente: 0.05, nx: 2 });
  }, { margenX: 0.6, margenY: 0.62 });
  pano('fondo', 9.0, 10.1, 0, 2.2, 19.93, 'metal', 0x55585a);
}
