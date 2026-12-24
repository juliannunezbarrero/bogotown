export const medidas = { ancho: 16.9, fondo: 35.4, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.9, X0 = 0.03, X1 = 16.87, ZB = 35.2;
  const BLANCO = 0xdcdcda, GRIS = 0x8f8d87, GRISO = 0x6f6e6a, JUNTA = 0x9fa09f;
  const VID = 0x4f7478, MARCO = 0xd5d8d8, OSC = 0x24262a, TEAL = 0x5f948c;
  const H = 8.0;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.0, 0.8, ZB, 'liso', 0xcfcecb);
  caja(X0, X1, 3.0, 7.0, 0.3, ZB, 'liso', BLANCO);
  caja(X0, X1, 7.0, 7.7, 0.3, ZB, 'concreto', GRIS);
  techo(X0, X1, 0.3, ZB, 7.71, 'concreto', 0x85837e);
  // parapets
  caja(X0, X1, 6.95, H, 0, 0.35, 'concreto', GRIS);
  caja(X0, X0 + 0.2, 7.6, H, 0.35, ZB, 'concreto', GRIS);
  caja(X1 - 0.2, X1, 7.6, H, 0.35, ZB, 'concreto', GRIS);
  caja(X0, X1, 7.6, H, ZB - 0.2, ZB, 'concreto', GRIS);
  caja(X0, X1, H, H + 0.05, -0.04, 0.4, 'metal', 0x777671);

  // ---------- upper front: white bands, side panels, column ----------
  caja(X0, X1, 2.95, 4.15, 0, 0.85, 'liso', BLANCO);
  cuad([X0, 2.94, 0], [X1, 2.94, 0], [X1, 2.94, 0.82], [X0, 2.94, 0.82], 'liso', 0xb8b8b5);
  caja(X0, 2.75, 4.15, 6.95, 0, 0.35, 'liso', BLANCO);
  caja(14.5, X1, 4.15, 6.95, 0, 0.35, 'liso', BLANCO);
  caja(8.35, 9.0, 4.15, 6.95, 0.05, 0.35, 'concreto', 0x8b877d);
  for (const y of [4.85, 5.55, 6.25]) {
    pano('frente', X0, 2.75, y, y + 0.03, -0.015, 'liso', JUNTA);
    pano('frente', 14.5, X1, y, y + 0.03, -0.015, 'liso', JUNTA);
  }
  pano('frente', X0, X1, 6.93, 6.97, -0.015, 'liso', GRISO);
  pano('frente', X0, X1, 7.5, 7.53, -0.015, 'liso', 0x76746f);

  // ventilation louvre, upper right
  pano('frente', 15.8, 16.4, 6.45, 6.8, -0.02, 'metal', 0x8a8c8c);
  for (let i = 0; i < 4; i++) {
    pano('frente', 15.84, 16.36, 6.49 + i * 0.075, 6.52 + i * 0.075, -0.03, 'metal', 0x4c4e4f);
  }

  // second floor glazing: 4 + 4 tall panes
  const paños = (a, b) => rejilla(a, b, 4.15, 6.93, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.28, { vidrio: VID, marco: MARCO, grosor: 0.055, saliente: 0.07 });
  }, { margenX: 0, margenY: 0 });
  paños(2.75, 8.35);
  paños(9.0, 14.5);

  // ---------- balcony and glass balustrade ----------
  const BZ = -0.75, BA = 2.45, BB = 15.25;
  caja(BA, BB, 3.98, 4.13, BZ, 0.05, 'liso', 0xd2d3d1);
  cuad([BA, 3.975, BZ], [BB, 3.975, BZ], [BB, 3.975, 0], [BA, 3.975, 0], 'liso', 0xb5b6b3);
  baranda('frente', BA, BB, 4.13, BZ + 0.05, { alto: 1.05, color: 0x9db5b0, vidrio: TEAL });
  baranda('izq', BZ + 0.05, 0, 4.13, BA + 0.04, { alto: 1.05, color: 0x9db5b0, vidrio: TEAL });
  baranda('der', BZ + 0.05, 0, 4.13, BB - 0.04, { alto: 1.05, color: 0x9db5b0, vidrio: TEAL });

  // ---------- canopy ----------
  const CA = 2.6, CB = 15.3, CZ = -1.4;
  caja(CA, CB, 7.2, 7.29, CZ, 0.05, 'metal', 0x9a9890);
  cuad([CA, 7.19, CZ], [CB, 7.19, CZ], [CB, 7.19, 0], [CA, 7.19, 0], 'metal', 0x77736a);
  caja(CA, CB, 7.15, 7.34, CZ - 0.04, CZ + 0.04, 'metal', 0xb9b6aa);
  for (let i = 0; i <= 11; i++) {
    const x = CA + 0.05 + i * (CB - CA - 0.1) / 11;
    cuad([x, 7.2, CZ + 0.05], [x, 7.2, 0.02], [x, 6.86, 0.02], [x, 7.12, CZ + 0.05], 'metal', 0x65625b);
  }
  for (let i = 0; i < 24; i++) {
    const x = CA + 0.1 + i * (CB - CA - 0.2) / 24;
    pano('frente', x, x + 0.03, 7.16, 7.33, CZ - 0.05, 'metal', 0x858278);
  }
  for (const x of [4.3, 6.7, 10.2, 12.6]) {
    caja(x - 0.11, x + 0.11, 7.05, 7.2, -0.75, -0.53, 'metal', 0xdedbd0);
  }

  // ---------- ground floor piers ----------
  const pilar = (a, b, c) => caja(a, b, 0, 2.95, 0, 0.85, 'liso', c);
  pilar(X0, 0.95, BLANCO);
  pilar(6.4, 6.6, 0xc9c9c6);
  pilar(9.35, 9.5, 0x2a2648);
  pilar(11.5, 12.05, 0xd9d6cc);
  pilar(15.8, X1, BLANCO);
  pano('frente', X0, 0.95, 0, 0.3, -0.015, 'liso', 0x8d8c88);
  pano('frente', 15.8, X1, 0, 0.3, -0.015, 'liso', 0x8d8c88);

  // OSTU: wide shop window with raised shutter box
  caja(0.95, 6.4, 2.6, 2.95, 0.3, 0.82, 'metal', 0x8f9191);
  for (let i = 0; i < 4; i++) pano('frente', 0.95, 6.4, 2.64 + i * 0.08, 2.66 + i * 0.08, 0.285, 'metal', 0x65676a);
  ventana('frente', 0.95, 2.7, 0.1, 2.6, 0.78, { vidrio: 0x3a3230, marco: OSC, nx: 2 });
  ventana('frente', 2.7, 4.5, 0.02, 2.6, 0.78, { vidrio: 0x2c2a2c, marco: OSC, nx: 2 });
  ventana('frente', 4.5, 6.4, 0.1, 2.6, 0.78, { vidrio: 0x3a3230, marco: OSC, nx: 2 });
  pano('frente', 1.15, 1.75, 0.8, 1.7, 0.7, 'liso', 0xa3262b);

  // MUY RELLENITOS cafeteria: purple front
  caja(6.6, 9.35, 2.1, 2.95, 0.05, 0.82, 'liso', 0x2a2456);
  aviso('frente', 6.75, 9.2, 2.2, 2.75, 0.03, 'Cafetería', { fondo: 0x211c49, tinta: 0xd9d5e6 });
  caja(6.6, 7.05, 0, 2.1, 0.1, 0.82, 'liso', 0x2f2861);
  caja(8.95, 9.35, 0, 2.1, 0.1, 0.82, 'liso', 0x2f2861);
  ventana('frente', 7.05, 8.0, 0.02, 2.1, 0.76, { vidrio: 0x26262e, marco: 0x1d1a35 });
  ventana('frente', 8.0, 8.95, 0.5, 2.1, 0.76, { vidrio: 0x3c3a40, marco: 0x1d1a35 });
  caja(8.0, 8.95, 0, 0.5, 0.4, 0.82, 'liso', 0x2f2861);

  // rolling shutter with graffiti
  pano('frente', 9.5, 11.5, 0, 2.95, 0.3, 'metal', 0xa6a8a8);
  caja(9.5, 11.5, 0, 2.95, 0.32, 0.82, 'metal', 0x9a9c9c);
  for (let i = 1; i < 20; i++) pano('frente', 9.5, 11.5, i * 0.145, i * 0.145 + 0.025, 0.285, 'metal', 0x6c6f70);
  const graf = (x0, y0, x1, y1, g, c) => cuad([x0, y0, 0.27], [x1, y1, 0.27], [x1, y1 + g, 0.27], [x0, y0 + g, 0.27], 'liso', c);
  graf(9.65, 0.8, 10.3, 1.5, 0.35, 0x33302f);
  graf(10.3, 1.5, 10.9, 1.1, 0.35, 0x9a5a3c);
  graf(10.9, 1.1, 11.4, 1.6, 0.3, 0x33302f);
  graf(9.7, 0.55, 11.35, 0.7, 0.2, 0x4d5b70);

  // PATPRIMO shop
  caja(12.05, 15.8, 2.4, 2.95, 0.1, 0.82, 'liso', 0xcfc8b6);
  ventana('frente', 12.05, 13.35, 0.15, 2.4, 0.78, { vidrio: 0x4a3f38, marco: 0x3a332d });
  ventana('frente', 13.35, 14.6, 0.02, 2.4, 0.78, { vidrio: 0x37302c, marco: 0x3a332d, nx: 2 });
  ventana('frente', 14.6, 15.8, 0.15, 2.4, 0.78, { vidrio: 0x4a3f38, marco: 0x3a332d });
  pano('frente', 12.7, 13.15, 0.5, 1.9, 0.7, 'liso', 0xb0322c);

  // ---------- signs ----------
  // OSTU red logo: 2 x 2 petals
  caja(1.95, 3.05, 3.02, 4.1, -0.1, 0.02, 'liso', 0xc4202f);
  rejilla(2.0, 3.0, 3.06, 4.06, 2, 2, (a0, a1, y0, y1, i, j) => {
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2, r = 0.2, z = -0.115;
    cuad([cx - r, cy, z], [cx, cy - r, z], [cx + r, cy, z], [cx, cy + r, z], 'liso', 0xf3eeee);
    const s = 0.09;
    cuad([cx - s, cy, z - 0.01], [cx, cy - s, z - 0.01], [cx + s, cy, z - 0.01], [cx, cy + s, z - 0.01], 'liso', 0xc4202f);
  }, { margenX: 0, margenY: 0 });
  aviso('frente', 3.2, 5.3, 3.15, 3.95, -0.03, 'OSTU', { fondo: BLANCO, tinta: 0xa9a9b2 });
  // yellow light box
  caja(7.05, 9.25, 2.9, 4.2, -0.9, 0.02, 'liso', 0x2a2456);
  cuad([7.05, 2.895, -0.9], [9.25, 2.895, -0.9], [9.25, 2.895, 0], [7.05, 2.895, 0], 'liso', 0x2a2456);
  aviso('frente', 7.1, 9.2, 2.95, 4.15, -0.92, 'MUY RELLENITOS', { fondo: 0xf4c51c, tinta: 0x27235a });
  // PATPRIMO gold letters
  aviso('frente', 12.4, 15.7, 3.05, 3.65, -0.03, 'PATPRIMO', { fondo: 0xd8d3c6, tinta: 0xa08a5c });
  // small yellow notices
  pano('frente', 0.35, 0.6, 1.9, 2.2, -0.02, 'liso', 0xe2c437);
  pano('frente', 11.65, 11.9, 2.1, 2.4, -0.02, 'liso', 0xe2c437);

  // ---------- set-back upper volume (white box) ----------
  const RX = 9.3, RZ = 9.5, RF = 24;
  caja(RX, X1, 7.6, 12.0, RZ, RF, 'liso', 0xe6e7e7);
  caja(RX - 0.04, X1, 12.0, 12.1, RZ - 0.04, RF + 0.04, 'metal', 0xc4c6c6);
  for (const y of [8.7, 9.8, 10.9]) {
    pano('frente', RX, X1, y, y + 0.03, RZ - 0.015, 'liso', 0xb9bbbb);
    pano('izq', RZ, RF, y, y + 0.03, RX - 0.015, 'liso', 0xb9bbbb);
  }
  rejilla(RX + 0.4, X1 - 0.4, 8.6, 11.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, RF, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.25, margenY: 0.1 });

  // sloping teal glass roof leaning on the white box
  const SX = 5.6, SY0 = 7.95, SY1 = 9.9, SZ1 = 19;
  cuad([SX, SY0, RZ], [RX, SY1, RZ], [RX, SY1, SZ1], [SX, SY0, SZ1], 'vidrio', TEAL);
  cuad([SX, 7.7, RZ], [RX, 7.7, RZ], [RX, SY1, RZ], [SX, SY0, RZ], 'vidrio', TEAL);
  cuad([SX, 7.7, SZ1], [RX, 7.7, SZ1], [RX, SY1, SZ1], [SX, SY0, SZ1], 'vidrio', TEAL);
  pano('izq', RZ, SZ1, 7.7, SY0, SX, 'metal', MARCO);
  for (let i = 0; i <= 6; i++) {
    const z = RZ + i * (SZ1 - RZ - 0.08) / 6;
    cuad([SX, SY0 + 0.02, z], [RX, SY1 + 0.02, z], [RX, SY1 + 0.02, z + 0.08], [SX, SY0 + 0.02, z + 0.08], 'metal', MARCO);
  }

  // ---------- roof equipment ----------
  caja(1.6, 3.4, 7.7, 8.7, 20, 22, 'metal', 0xa9acac);
  caja(4.4, 5.6, 7.7, 8.5, 24, 25.4, 'metal', 0x9da0a0);
  caja(1.5, 4.5, 7.7, 9.9, 28, 32, 'liso', 0xcdccc8);
  pano('frente', 2.5, 3.4, 7.75, 9.7, 27.98, 'metal', 0x66696a);

  // ---------- party walls: panel joints ----------
  for (const y of [1.5, 3.0, 4.4, 5.7]) {
    pano('izq', 0.9, ZB, y, y + 0.03, 0.015, 'liso', JUNTA);
    pano('der', 0.9, ZB, y, y + 0.03, 16.885, 'liso', JUNTA);
  }

  // ---------- back facade ----------
  rejilla(0.6, 16.3, 4.4, 6.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 3 });
  }, { margenX: 0.3, margenY: 0.1 });
  rejilla(4.0, 16.3, 1.0, 2.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.4, margenY: 0.05 });
  pano('fondo', 1.2, 3.4, 0, 2.6, ZB + 0.02, 'metal', 0x84888a);
  pano('fondo', X0, X1, 3.4, 3.46, ZB + 0.015, 'liso', JUNTA);
}
