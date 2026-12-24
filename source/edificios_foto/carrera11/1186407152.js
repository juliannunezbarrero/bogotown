export const medidas = { ancho: 16.1, fondo: 12.5, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.1, D = 12.5;
  const BL = 0xe6e6e3, BL2 = 0xd6d6d3, SOM = 0x3a3b3c, GR = 0x8f9090;
  const VID = 0x4a565c, MAR = 0xd9dad8, CORT = 0xb9bab4;
  const H1 = 3.3, P = 2.75, HT = H1 + 4 * P; // 14.3
  const CX0 = 3.65, CX1 = 12.1, ZC = -0.7;

  // ---------- ground floor (recessed behind the fascia) ----------
  caja(0, W, 0, 2.65, 3.6, D, 'concreto', BL2);
  caja(3.4, W, 0, 2.65, 0.7, 3.6, 'concreto', BL2);
  caja(0, W, 2.65, H1, 0, D, 'liso', BL);
  // piers
  const pil = [[0, 0.5], [3.1, 3.6], [6.0, 6.4], [7.95, 8.35], [11.95, 12.4], [15.75, W]];
  for (const [a, b] of pil) caja(a, b, 0, 2.65, 0.04, 0.75, 'concreto', BL);
  caja(0, 0.3, 0, 2.65, 0.75, 3.6, 'concreto', BL2);
  // garage entrance
  pano('frente', 0.3, 3.4, 0, 2.65, 3.57, 'metal', SOM);
  for (let i = 1; i < 8; i++) caja(0.3, 3.4, i * 0.33, i * 0.33 + 0.03, 3.5, 3.6, 'metal', 0x57595a);
  caja(3.1, 3.4, 0, 2.65, 0.75, 3.6, 'concreto', BL2);

  // shop with blue awning
  ventana('frente', 3.65, 4.95, 0.35, 2.6, 0.7, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 5.0, 5.95, 0.02, 2.6, 0.7, {vidrio: 0x35404a, marco: MAR, nx: 1});
  inclinado(3.7, 6.1, 2.55, -0.85, 3.12, -0.01, 'liso', 0x2f62ad);
  caja(3.7, 6.1, 2.35, 2.56, -0.87, -0.83, 'liso', 0x2a58a0);
  cuad([3.7, 2.35, -0.85], [3.7, 2.55, -0.85], [3.7, 3.12, 0], [3.7, 2.66, 0], 'liso', 0x2a58a0);
  cuad([6.1, 2.35, -0.85], [6.1, 2.55, -0.85], [6.1, 3.12, 0], [6.1, 2.66, 0], 'liso', 0x2a58a0);

  // residential entrance
  ventana('frente', 6.45, 7.9, 0.02, 2.6, 0.7, {vidrio: 0x2c3236, marco: 0x55585a, nx: 3, ny: 2});

  // Monicana shop
  ventana('frente', 8.4, 10.55, 0.35, 2.6, 0.7, {vidrio: 0x5a4a4a, marco: MAR, nx: 2});
  ventana('frente', 10.65, 11.9, 0.02, 2.6, 0.7, {vidrio: 0x3a3436, marco: MAR, nx: 2});
  caja(8.4, 11.85, 2.72, 3.22, -0.06, 0.02, 'liso', 0xe2dfe0);
  aviso('frente', 8.45, 11.8, 2.75, 3.19, -0.075, 'Monicana', {fondo: 0xe2dfe0, tinta: 0x84737a});

  // Optikos shop
  ventana('frente', 12.45, 13.5, 0.02, 2.6, 0.7, {vidrio: 0x46525a, marco: MAR, nx: 1});
  ventana('frente', 13.6, 15.7, 0.3, 2.6, 0.7, {vidrio: 0x7f9298, marco: MAR, nx: 2});
  caja(12.4, 15.9, 2.6, 3.26, -0.12, 0.02, 'liso', 0xb98247);
  aviso('frente', 12.44, 15.86, 2.64, 3.22, -0.135, 'OPTIKOS', {fondo: 0xb98247, tinta: 0xf7f1e4});

  // ---------- main body ----------
  caja(0, W, H1, HT, 0, D, 'concreto', BL);
  // central projecting volume, floors 3 to 5
  caja(CX0, CX1, H1 + P - 0.1, HT, ZC, 0.05, 'concreto', BL);

  // second floor: long strip of windows
  caja(0.15, W - 0.15, H1 + 0.68, H1 + 0.78, -0.12, 0.02, 'liso', BL2);
  ventana('frente', 0.4, 3.45, H1 + 0.8, H1 + 2.2, 0, {vidrio: CORT, marco: MAR, nx: 3});
  ventana('frente', 3.8, 7.5, H1 + 0.8, H1 + 2.2, 0, {vidrio: CORT, marco: MAR, nx: 4});
  ventana('frente', 7.95, 11.7, H1 + 0.8, H1 + 2.2, 0, {vidrio: VID, marco: MAR, nx: 4});
  ventana('frente', 12.6, 15.6, H1 + 0.8, H1 + 2.2, 0, {vidrio: VID, marco: MAR, nx: 3});

  // floors 3 to 5
  const cols = [[0.55, 3.3, 0, 3], [3.95, 7.55, ZC, 3], [8.0, 11.75, ZC, 4], [12.7, 15.55, 0, 3]];
  for (let f = 1; f < 4; f++) {
    const b = H1 + f * P;
    const y0 = b + 0.85, y1 = b + 2.28;
    for (let c = 0; c < 4; c++) {
      const [a0, a1, p, n] = cols[c];
      ventana('frente', a0, a1, y0, y1, p, {vidrio: (f + c) % 3 === 0 ? 0x5d686c : VID, marco: MAR, nx: n});
    }
    // projecting sills
    caja(0.1, CX0, y0 - 0.12, y0 - 0.02, -0.12, 0.02, 'liso', BL2);
    caja(CX0, CX1, y0 - 0.12, y0 - 0.02, ZC - 0.12, ZC + 0.02, 'liso', BL2);
    caja(CX1, W - 0.1, y0 - 0.12, y0 - 0.02, -0.12, 0.02, 'liso', BL2);
    // shadow joints at slab level
    if (f > 1) {
      pano('frente', CX0, CX1, b - 0.03, b + 0.02, ZC - 0.012, 'liso', 0xbdbdba);
      pano('frente', CX1, W, b - 0.03, b + 0.02, -0.012, 'liso', 0xbdbdba);
      pano('frente', 0, CX0, b - 0.03, b + 0.02, -0.012, 'liso', 0xbdbdba);
    }
  }
  // signs in the windows
  const f3 = H1 + P;
  aviso('frente', 4.25, 5.1, f3 + 1.45, f3 + 2.1, ZC - 0.08, 'SE VENDE', {fondo: 0xeeeeec, tinta: 0xc02a2a});
  aviso('frente', 0.8, 1.55, f3 + 1.45, f3 + 2.1, -0.08, 'SE VENDE', {fondo: 0xeeeeec, tinta: 0xc02a2a});
  pano('frente', 8.9, 9.45, f3 + 1.4, f3 + 1.85, ZC - 0.08, 'liso', 0x6fa3d6);
  pano('frente', 14.2, 14.85, f3 + 1.4, f3 + 1.85, -0.08, 'liso', 0x6fa3d6);
  // planter on the fifth floor
  const f5 = H1 + 3 * P;
  caja(8.1, 11.6, f5 + 0.83, f5 + 1.03, ZC - 0.3, ZC, 'liso', 0x5c7040);
  caja(8.0, 11.7, f5 + 0.62, f5 + 0.84, ZC - 0.32, ZC, 'concreto', BL2);

  // ---------- terrace and parapets ----------
  techo(0, W, 0, D, HT + 0.01, 'concreto', 0x9c9a95);
  techo(CX0, CX1, ZC, 0, HT + 0.01, 'concreto', 0x9c9a95);
  const PT = HT + 0.5;
  caja(0, CX0, HT, PT, 0, 0.15, 'concreto', BL);
  caja(CX1, W, HT, PT, 0, 0.15, 'concreto', BL);
  caja(CX0, CX1, HT, PT, ZC, ZC + 0.15, 'concreto', BL);
  caja(CX0, CX0 + 0.15, HT, PT, ZC + 0.15, 0.15, 'concreto', BL);
  caja(CX1 - 0.15, CX1, HT, PT, ZC + 0.15, 0.15, 'concreto', BL);
  caja(0, 0.15, HT, PT, 0.15, D, 'concreto', BL);
  caja(W - 0.15, W, HT, PT, 0.15, D, 'concreto', BL);
  caja(0.15, W - 0.15, HT, PT, D - 0.15, D, 'concreto', BL);

  // ---------- set-back attic ----------
  const ZA = 2.0, ZB = 10.8, HA = 16.75;
  caja(0.15, W - 0.15, HT, HA, ZA, ZB, 'concreto', BL);
  caja(0, W, HA, HA + 0.22, ZA - 0.35, ZB + 0.15, 'liso', BL2);
  techo(0.1, W - 0.1, ZA - 0.25, ZB + 0.05, HA + 0.23, 'concreto', GR);
  const at = [[0.6, 3.4, 3], [4.1, 7.4, 3], [8.2, 11.5, 3], [12.7, 15.5, 3]];
  for (const [a0, a1, n] of at) {
    ventana('frente', a0, a1, HT + 0.55, HT + 2.15, ZA, {vidrio: VID, marco: MAR, nx: n});
    ventana('fondo', a0, a1, HT + 0.7, HT + 2.1, ZB, {vidrio: VID, marco: MAR, nx: 2});
  }
  // sloping partitions between terraces
  for (const x of [CX0 + 0.1, 7.8, CX1 - 0.1]) {
    for (const d of [-0.07, 0.07])
      cuad([x + d, HT, 0.12], [x + d, HT, ZA], [x + d, HA, ZA], [x + d, PT, 0.12], 'liso', BL);
    cuad([x - 0.07, PT, 0.12], [x + 0.07, PT, 0.12], [x + 0.07, HA, ZA], [x - 0.07, HA, ZA], 'liso', BL2);
    cuad([x - 0.07, HT, 0.12], [x + 0.07, HT, 0.12], [x + 0.07, PT, 0.12], [x - 0.07, PT, 0.12], 'liso', BL);
  }
  // stair and lift core on the roof
  caja(6.6, 9.6, HA + 0.2, 17.8, 6.2, 9.4, 'concreto', BL2);
  caja(6.5, 9.7, 17.78, 17.9, 6.1, 9.5, 'liso', GR);

  // ---------- back facade ----------
  for (let f = 0; f < 4; f++) {
    const b = H1 + f * P;
    for (const [a0, a1, n] of at)
      ventana('fondo', a0 + 0.2, a1 - 0.2, b + 0.95, b + 2.25, D, {vidrio: VID, marco: MAR, nx: n - 1});
    pano('fondo', 0, W, b - 0.03, b + 0.03, D + -0.0 , 'liso', 0xc4c4c1);
  }
  ventana('fondo', 1.2, 3.2, 1.0, 2.3, D, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 12.8, 14.8, 1.0, 2.3, D, {vidrio: VID, marco: MAR, nx: 2});
  caja(7.4, 8.5, 0, 2.2, D - 0.1, D, 'metal', 0x6a6d6e);
}
