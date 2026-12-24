export const medidas = { ancho: 152.2, fondo: 57.5, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5d6845, VERDE_D = 0x465035, COL = 0x35353b, MURO = 0x8d8a80, GRIS = 0x74746f;
  const TECHO = 0x8b8a84, VID = 0x3d4a50, MARCO = 0xb4b6b4, OSC = 0x2b2c2f, BLANCO = 0xe4e4de;
  const X0 = 78.2, X1 = 152.0, ZL = 8.2, ZB = 57.0, YF = 3.25, YT = 5.25, ZS = 1.3;

  // ---------- Massing ----------
  caja(78.4, 119.8, 0, YF, ZS, ZB, 'concreto', MURO);
  caja(119.8, 125.3, 0, YF, 4, ZB, 'concreto', MURO);
  caja(125.3, 149.5, 0, YF, ZS, ZB, 'concreto', MURO);
  caja(X0 + 0.2, X1 - 0.2, YF, 4.85, 0.2, ZB, 'concreto', TECHO);
  caja(0.3, 78.4, 0, 4.85, ZL + 0.2, ZB, 'concreto', MURO);
  // raised walkway below the overhang
  caja(78.3, 151.9, 0, 0.14, 0, 4, 'concreto', 0x8a7f76);
  caja(149.5, 151.9, 0, 0.14, 4, ZB, 'concreto', 0x8a7f76);

  // ---------- Green fascia / parapet ----------
  caja(X0, X1, YF, YT, 0, 0.25, 'liso', VERDE);
  caja(X1 - 0.25, X1, YF, YT, 0.25, 57.25, 'liso', VERDE);
  caja(X0, X0 + 0.25, YF, YT, 0.25, ZL + 0.25, 'liso', VERDE);
  caja(0.05, X0 + 0.25, YF, YT, ZL, ZL + 0.25, 'liso', VERDE);
  caja(0.05, 0.3, YF, YT, ZL + 0.25, 57.25, 'liso', VERDE);
  caja(0.3, X1 - 0.25, YF, YT, ZB, 57.25, 'liso', VERDE);
  // metal cap
  caja(X0, X1, YT, YT + 0.06, -0.04, 0.29, 'metal', 0x747c62);
  caja(X1 - 0.29, X1 + 0.04, YT, YT + 0.06, 0.29, 57.25, 'metal', 0x747c62);
  caja(0.05, X0, YT, YT + 0.06, ZL - 0.04, ZL + 0.29, 'metal', 0x747c62);
  // panel joints
  for (let x = X0 + 1.55; x < X1 - 0.5; x += 1.55) {
    if (x > 120.1 && x < 125) continue;
    pano('frente', x - 0.02, x + 0.02, YF, YT, -0.012, 'liso', VERDE_D);
  }
  for (let x = 1.6; x < X0; x += 1.55) pano('frente', x - 0.02, x + 0.02, YF, YT, ZL - 0.012, 'liso', VERDE_D);
  for (let z = 1.6; z < 57; z += 1.55) pano('der', z - 0.02, z + 0.02, YF, YT, X1 + 0.012, 'liso', VERDE_D);
  for (let z = 1.6; z < ZL; z += 1.55) pano('izq', z - 0.02, z + 0.02, YF, YT, X0 - 0.012, 'liso', VERDE_D);
  for (let z = ZL + 1.6; z < 57; z += 3.1) pano('izq', z - 0.02, z + 0.02, YF, YT, 0.038, 'liso', VERDE_D);
  for (let x = 3; x < 151; x += 3.1) pano('fondo', x - 0.02, x + 0.02, YF, YT, 57.262, 'liso', VERDE_D);

  // ---------- Dark columns ----------
  const cols = [78.6, 85.2, 91.8, 98.5, 105.5, 112.4, 119.5, 125.6, 131.9, 138.0, 144.1, 150.4];
  for (const c of cols) {
    caja(c - 0.28, c + 0.28, 0, 4.15, -0.32, 0.36, 'liso', COL);
    // party pier between shops
    if (c > 79 && c < 149) caja(c - 0.22, c + 0.22, 0, YF, ZS - 0.15, ZS + 0.1, 'concreto', GRIS);
  }
  for (let z = 6.5; z < 57; z += 6.5) caja(151.35, 152.12, 0, 4.15, z - 0.28, z + 0.28, 'liso', COL);

  // ---------- Shopfronts ----------
  const letrero = (a, b, texto, fondo, tinta, y0 = 2.62, y1 = 3.2) => {
    caja(a, b, y0, y1, ZS - 0.14, ZS, 'liso', fondo);
    aviso('frente', a + 0.05, b - 0.05, y0 + 0.03, y1 - 0.03, ZS - 0.155, texto, { fondo, tinta });
  };
  const puerta = (a, b, p, marco = OSC) => {
    ventana('frente', a, b, 0.16, 2.5, p, { vidrio: 0x2f383d, marco, nx: 2, grosor: 0.08 });
    caja((a + b) / 2 - 0.16, (a + b) / 2 - 0.12, 0.9, 1.5, p - 0.12, p, 'metal', 0xc8c8c8);
    caja((a + b) / 2 + 0.12, (a + b) / 2 + 0.16, 0.9, 1.5, p - 0.12, p, 'metal', 0xc8c8c8);
  };
  const vitrina = (a, b, nx, marco = MARCO, vidrio = VID, y0 = 0.4) =>
    ventana('frente', a, b, y0, 2.55, ZS, { vidrio, marco, nx });

  // Bay 1: dark food shop
  pano('frente', 78.9, 84.95, 0.14, YF, ZS - 0.02, 'liso', 0x3a332c);
  letrero(79.2, 84.7, 'Leche', 0x2a2723, 0xb7cf5a);
  vitrina(79.1, 82.2, 2, 0x4a4034);
  puerta(82.4, 84.7, ZS, 0x4a4034);
  // Bay 2: red and yellow striped shop
  letrero(85.5, 88.6, 'la rebaja', 0xd8b13a, 0xb3261e);
  letrero(88.6, 91.5, 'my pana', 0x34322f, 0xf0ead8);
  for (let i = 0; i < 12; i++) {
    const a = 85.5 + i * 0.5;
    inclinado(a, a + 0.5, 2.62, ZS - 0.5, 2.8, ZS - 0.12, 'liso', i % 2 ? 0xe0b83c : 0xb52f25);
  }
  vitrina(85.5, 87.5, 2, 0xb4402f);
  puerta(87.6, 89.2, ZS, MARCO);
  vitrina(89.3, 91.5, 2);
  // Bay 3: grey glazed shop
  letrero(92.1, 98.2, '', 0x77787a, 0xffffff);
  vitrina(92.1, 94.4, 2, 0x8b8d8e, 0x4b5357);
  puerta(94.5, 96.0, ZS, 0x8b8d8e);
  vitrina(96.1, 98.2, 2, 0x8b8d8e, 0x4b5357);
  // Bay 4: Aviatur
  letrero(98.8, 105.2, 'AVIATUR', 0x24406f, 0xf4f4f4, 2.5, 3.22);
  ventana('frente', 98.9, 101.4, 0.4, 2.45, ZS, { vidrio: VID, marco: 0x2c4a78, nx: 2 });
  puerta(101.5, 103.2, ZS, 0x2c4a78);
  ventana('frente', 103.3, 105.1, 0.4, 2.45, ZS, { vidrio: VID, marco: 0x2c4a78, nx: 2 });
  // Bay 5: red shop and Western Union
  letrero(105.8, 108.6, 'GIROS', 0xa92c2a, 0xf6e4b0);
  letrero(108.6, 112.1, 'Western Union', 0xe2c526, 0x1c1c1c);
  vitrina(105.8, 107.9, 2);
  puerta(108.0, 109.5, ZS);
  vitrina(109.6, 112.1, 2);
  aviso('frente', 105.95, 107.75, 0.5, 1.55, ZS - 0.08, 'W', { fondo: 0xc9d02c, tinta: 0x1d1d1d });
  aviso('frente', 109.75, 111.95, 0.5, 1.55, ZS - 0.08, 'WU', { fondo: 0xd9cf2a, tinta: 0x1d1d1d });
  // Bay 6: Casadiego
  letrero(112.7, 119.2, 'CASADIEGO', 0x1f1e1f, 0xf0ead8);
  vitrina(112.8, 115.2, 2, 0xd9d6cc);
  puerta(115.3, 116.8, ZS, 0xd9d6cc);
  vitrina(116.9, 119.2, 2, 0xd9d6cc);
  // Bay 7: recessed mall entrance
  pano('izq', ZS, 4, 0.14, YF, 125.29, 'liso', 0x6e6257);
  pano('der', ZS, 4, 0.14, YF, 119.81, 'liso', 0x6e6257);
  ventana('frente', 119.95, 121.6, 0.16, 2.6, 4, { vidrio: VID, marco: OSC, nx: 2 });
  puerta(121.7, 123.5, 4);
  ventana('frente', 123.6, 125.15, 0.16, 2.6, 4, { vidrio: VID, marco: OSC, nx: 2 });
  caja(119.9, 125.2, 2.65, 3.2, 3.85, 4, 'liso', 0xd08a34);
  aviso('frente', 120.1, 125.0, 2.68, 3.17, 3.835, 'BIENVENIDOS', { fondo: 0xd08a34, tinta: 0xfff3d5 });
  // Bay 8: chocolate shop
  letrero(125.9, 131.6, 'Chocolates', 0xc7a698, 0xa8322a);
  vitrina(125.9, 127.7, 2);
  puerta(127.8, 129.5, ZS);
  vitrina(129.6, 131.6, 2);
  // Bay 9: drugstore
  letrero(132.2, 137.7, 'DROGAS LA ECONOMIA', 0xd9c9c4, 0x7c2140);
  puerta(132.3, 133.5, ZS);
  vitrina(133.6, 137.7, 4, 0xd8d8d4);
  // Bay 10: restaurant
  letrero(138.3, 143.8, 'Restaurante', 0x5a3a2c, 0xf1dfba);
  vitrina(138.4, 139.9, 1, 0x4b3a2e);
  puerta(140.0, 141.6, ZS, 0x4b3a2e);
  vitrina(141.7, 143.8, 2, 0x4b3a2e);
  // Bay 11: corner shop
  letrero(144.4, 149.3, 'Verde', 0x2f5a35, 0xf2f2ea);
  vitrina(145.7, 147.4, 2);
  puerta(147.5, 149.2, ZS);
  aviso('frente', 144.45, 145.5, 0.5, 2.5, ZS - 0.03, 'SALUD', { fondo: 0xb08a63, tinta: 0xffffff });

  // ---------- Niza logo on the fascia ----------
  aviso('frente', 121.75, 124.6, 3.95, 5.1, -0.025, 'Niza', { fondo: VERDE, tinta: 0xf3f3ee });
  aviso('frente', 122.2, 124.5, 3.5, 3.8, -0.025, 'Centro Comercial', { fondo: VERDE, tinta: 0xf3f3ee });
  pano('frente', 122.0, 124.6, 3.86, 3.91, -0.03, 'liso', 0xf3f3ee);
  const cx = 121.05, cy = 4.45;
  for (let i = 0; i < 8; i++) {
    const t = i * Math.PI / 4 + 0.2, r = i % 2 ? 0.55 : 0.7;
    const P = (d, w) => [cx + Math.cos(t) * d - Math.sin(t) * w, cy + Math.sin(t) * d + Math.cos(t) * w, -0.035];
    cuad(P(0.12, 0), P(0.38, 0.12), P(r, 0), P(0.38, -0.12), 'liso', i === 2 ? 0xc9573a : 0xf3f3ee);
  }

  // ---------- Service wing, set back on the left ----------
  const persiana = (cara, a, b, h, p, s, color) => {
    pano(cara, a, b, 0.02, h, p + s * 0.03, 'metal', color);
    for (let y = 0.35; y < h; y += 0.35) pano(cara, a, b, y, y + 0.04, p + s * 0.04, 'metal', 0x5c5f61);
  };
  const W = ZL + 0.2;
  persiana('frente', 71.8, 76.2, 2.9, W, -1, 0x8d9091);
  caja(67.2, 69.4, 0, 2.4, W - 0.08, W, 'metal', 0x858b8e);
  persiana('frente', 58.5, 65.5, 3.0, W, -1, 0x999b9a);
  persiana('frente', 48.5, 55.5, 3.0, W, -1, 0x8a8d8d);
  pano('frente', 41.5, 45.5, 0, 2.8, W - 0.03, 'metal', 0x2f3432);
  for (let x = 41.9; x < 45.4; x += 0.45) pano('frente', x, x + 0.05, 0.1, 2.7, W - 0.04, 'metal', 0x4b524e);
  caja(31, 39.5, 2.7, 5.4, ZL - 0.1, ZL + 0.3, 'ladrillo', 0x9a5b41);
  pano('frente', 31.5, 39, 0, 2.7, W - 0.03, 'liso', 0x282a2b);
  persiana('frente', 21.5, 27.5, 2.9, W, -1, 0x8d9091);
  for (let i = 0; i < 4; i++) ventana('frente', 3 + i * 4.3, 6 + i * 4.3, 1.1, 2.7, W, { vidrio: VID, marco: 0x6b6e6c, nx: 3 });
  for (const x of [20, 29.5, 40.5, 47, 57, 66.4, 70.6, 77.4]) caja(x - 0.2, x + 0.2, 0, YF, ZL + 0.02, W + 0.1, 'concreto', 0x6c6a64);
  // short return wall beside the plaza
  pano('izq', 2, 7.8, 0.14, YF, 78.38, 'liso', 0x55534e);
  caja(78.28, 78.4, 1.2, 2.4, 3, 5.5, 'liso', 0xd6b62d);

  // ---------- Right side: sheltered shops ----------
  for (let i = 0; i < 8; i++) {
    const z = 2.2 + i * 6.5;
    if (i < 5) {
      ventana('der', z, z + 3.2, 0.4, 2.55, 149.5, { vidrio: VID, marco: MARCO, nx: 3 });
      ventana('der', z + 3.4, z + 5, 0.16, 2.55, 149.5, { vidrio: 0x2f383d, marco: OSC, nx: 2 });
      caja(149.5, 149.62, 2.65, 3.2, z, z + 5, 'liso', [0x2f5a35, 0x7b3029, 0x2d4668, 0xb58a35, 0x4d4a47][i]);
    } else persiana('der', z, z + 4, 2.8, 149.5, 1, 0x8d9091);
  }

  // ---------- Inferred left side and back ----------
  for (let z = 13; z < 54; z += 7) ventana('izq', z, z + 3, 1.6, 2.8, 0.3, { vidrio: VID, marco: 0x6b6e6c, nx: 3 });
  for (let i = 0; i < 20; i++) {
    const x = 3 + i * 7.4;
    if (i % 3 === 1) persiana('fondo', x, x + 4.5, 2.9, ZB, 1, 0x8d9091);
    else ventana('fondo', x, x + 4, 1.5, 2.8, ZB, { vidrio: VID, marco: 0x6b6e6c, nx: 4 });
    caja(x - 1.5, x - 1.1, 0, YF, ZB - 0.1, ZB + 0.18, 'concreto', GRIS);
  }

  // ---------- Roof: long corrugated shed ----------
  const RX0 = 4, RX1 = 112, RZ0 = 14, RZ1 = 50, ZR = 32, RY = 6.2, RH = 7.9;
  caja(RX0 + 0.3, RX1 - 0.2, 4.8, RY, RZ0 + 0.3, RZ1 - 0.3, 'liso', 0x9c5740);
  inclinado(RX0, RX1, RY, RZ0, RH, ZR, 'metal', 0xa5a49d);
  inclinado(RX0, RX1, RY, RZ1, RH, ZR, 'metal', 0xa5a49d);
  caja(RX0, RX1, RY - 0.14, RY, RZ0, RZ0 + 0.35, 'metal', 0x85867f);
  caja(RX0, RX1, RY - 0.14, RY, RZ1 - 0.35, RZ1, 'metal', 0x85867f);
  for (let x = RX0 + 0.6; x < RX1 - 0.4; x += 1.2) {
    inclinado(x, x + 0.22, RY + 0.03, RZ0, RH + 0.03, ZR, 'metal', 0x7d7d77);
    inclinado(x, x + 0.22, RY + 0.03, RZ1, RH + 0.03, ZR, 'metal', 0x7d7d77);
  }
  caja(RX0, RX1, RH - 0.08, RH + 0.08, ZR - 0.25, ZR + 0.25, 'metal', 0x8f8f88);
  for (const [x, c] of [[RX0 + 0.3, 0x9c5740], [RX1 - 0.2, VERDE]])
    cuad([x, RY - 0.05, RZ0 + 0.1], [x, RH - 0.05, ZR], [x, RY - 0.05, RZ1 - 0.1], [x, RY - 0.05, ZR], 'liso', c);
  // pale block near the inner corner
  caja(70, 83, 4.8, 6.35, 9.8, 14.4, 'liso', 0xc6c5bd);

  // Low roof over the right half
  caja(116, 146, 4.8, 5.3, 16, 48, 'concreto', 0x96958e);
  inclinado(115.8, 146.2, 5.3, 16, 6.2, 32, 'metal', 0x9b9b95);
  inclinado(115.8, 146.2, 5.3, 48, 6.2, 32, 'metal', 0x9b9b95);
  for (const x of [116, 146])
    cuad([x, 5.28, 16], [x, 6.2, 32], [x, 5.28, 48], [x, 5.28, 32], 'liso', 0x96958e);

  // White steel equipment frame
  for (const x of [94.4, 98.2, 102]) for (const z of [9.2, 12.2]) caja(x - 0.08, x + 0.08, 4.8, 8.4, z - 0.08, z + 0.08, 'metal', BLANCO);
  for (const y of [7.1, 8.25]) {
    for (const z of [9.2, 12.2]) caja(94.3, 102.1, y, y + 0.16, z - 0.09, z + 0.09, 'metal', BLANCO);
    for (const x of [94.4, 98.2, 102]) caja(x - 0.08, x + 0.08, y, y + 0.16, 9.2, 12.2, 'metal', BLANCO);
  }
  caja(94.4, 102, 7.2, 7.32, 9.2, 12.2, 'metal', 0xc9cac5);
  for (let i = 0; i < 3; i++) caja(95 + i * 2.4, 96.7 + i * 2.4, 7.3, 8.1, 9.8, 11.6, 'metal', 0xd3d4cf);

  // Brick stacks, ducts and mast
  caja(103.5, 104.6, 4.8, 7.1, 12.6, 13.6, 'ladrillo', 0x7d4636);
  caja(121.5, 123.2, 4.8, 6.2, 11, 12.4, 'ladrillo', 0x7d4636);
  caja(127, 128.2, 4.8, 6.0, 12, 13.2, 'ladrillo', 0x7d4636);
  caja(135, 137.5, 4.8, 5.8, 10, 12, 'metal', 0xb3b4af);
  caja(113.8, 113.92, 4.8, 8.6, 14, 14.12, 'metal', 0x9a9a98);
  for (const y of [7.4, 7.9, 8.4]) caja(113.4, 114.32, y, y + 0.06, 14, 14.12, 'metal', 0x9a9a98);
  caja(60, 60.6, 4.8, 7.2, 11, 11.6, 'metal', 0xa9aba8);
  caja(56.5, 60.6, 6.7, 7.2, 11, 11.6, 'metal', 0xa9aba8);
  caja(56.5, 57, 4.8, 6.7, 11, 11.6, 'metal', 0xa9aba8);
}
