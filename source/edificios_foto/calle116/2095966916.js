export const medidas = { ancho: 9.6, fondo: 22.2, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd5, BL2 = 0xcfccc4, TEJA = 0xa8694c, TEJA2 = 0xbd7e5e, CAB = 0x945a42;
  const NEGRO = 0x1d1d20, VID = 0x38434a, MARCO = 0x3a3431, MAD = 0x5b4638;

  // ---------- Main volumes ----------
  caja(0, 9.5, 0, 5.6, 0.5, 4, 'liso', BL);
  caja(0, 7.6, 0, 5.6, 4, 12.2, 'liso', BL);
  caja(0, 9.6, 0, 5.3, 12.2, 22.2, 'liso', BL2);

  // ---------- Main facade: upper floor ----------
  caja(0, 9.5, 2.85, 3.55, 0, 0.5, 'liso', BL);
  caja(0, 9.5, 3.5, 3.6, -0.08, 0.5, 'concreto', 0xc9c5bb);
  caja(0, 9.5, 5.3, 5.6, 0, 0.5, 'liso', BL);
  const pil = [[0, 0.35], [2.4, 2.65], [4.68, 4.93], [6.96, 7.21], [9.2, 9.5]];
  for (const [a, b] of pil) caja(a, b, 3.55, 5.35, 0, 0.5, 'liso', 0xe6e4de);
  for (let i = 0; i < 4; i++) {
    ventana('frente', pil[i][1], pil[i + 1][0], 3.62, 5.28, 0.5,
      { vidrio: VID, marco: MARCO, nx: 3, ny: 1, grosor: 0.08 });
  }

  // ---------- Main facade: ground floor ----------
  caja(0, 0.35, 0, 2.9, 0, 0.5, 'liso', BL);
  caja(2.4, 2.65, 0, 2.9, 0, 0.5, 'liso', BL);
  caja(9.2, 9.5, 0, 2.9, 0, 0.5, 'liso', BL);
  // left entrance bay
  ventana('frente', 0.5, 1.5, 0.02, 2.4, 0.5, { vidrio: 0x2b3236, marco: MAD, nx: 1, ny: 2 });
  pano('frente', 1.68, 2.25, 0.7, 2.2, 0.47, 'liso', 0x9a4634);
  caja(1.66, 2.27, 0.66, 2.24, 0.48, 0.5, 'liso', NEGRO);
  // dark shopfront
  caja(2.65, 9.2, 0, 0.3, 0.35, 0.5, 'concreto', 0x4a4744);
  for (let i = 0; i < 3; i++) {
    const w = 6.55 / 3, a = 2.65 + i * w;
    ventana('frente', a + 0.05, a + w - 0.05, 0.3, 2.6, 0.5,
      { vidrio: 0x22292d, marco: NEGRO, nx: 3, ny: 2 });
  }
  // black security grille
  for (let i = 0; i <= 26; i++) {
    const x = 2.68 + i * 0.249;
    caja(x, x + 0.03, 0, 2.6, 0.08, 0.11, 'metal', NEGRO);
  }
  caja(2.65, 9.2, 0.15, 0.2, 0.07, 0.12, 'metal', NEGRO);
  caja(2.65, 9.2, 1.25, 1.3, 0.07, 0.12, 'metal', NEGRO);
  caja(2.65, 9.2, 2.2, 2.25, 0.07, 0.12, 'metal', NEGRO);
  // black canopy
  caja(2.4, 9.5, 2.55, 2.95, -1.1, 0.15, 'liso', NEGRO);
  cuad([2.4, 2.95, -1.1], [9.5, 2.95, -1.1], [9.5, 3.3, 0], [2.4, 3.3, 0], 'liso', 0x27272a);
  cuad([2.4, 2.9, -1.1], [2.4, 2.95, -1.1], [2.4, 3.3, 0], [2.4, 2.9, 0], 'liso', NEGRO);
  cuad([9.5, 2.9, -1.1], [9.5, 2.95, -1.1], [9.5, 3.3, 0], [9.5, 2.9, 0], 'liso', NEGRO);
  pano('frente', 5.7, 8.1, 2.66, 2.84, -1.11, 'liso', 0xd8d8d4);

  // ---------- Front tiled roof, ridge parallel to the street ----------
  const yF = z => 5.7 + (z + 0.6) * 2 / 6.6;
  const yB = z => 5.7 + (12.2 - z) * 2 / 6.2;
  caja(0, 9.5, 5.55, 5.69, -0.6, 0.5, 'liso', MAD);
  cuad([0, yF(-0.6), -0.6], [9.5, yF(-0.6), -0.6], [9.5, yF(4), 4], [0, yF(4), 4], 'liso', TEJA);
  cuad([0, yF(4), 4], [7.6, yF(4), 4], [7.6, 7.7, 6], [0, 7.7, 6], 'liso', TEJA);
  cuad([0, 5.7, 12.2], [7.6, 5.7, 12.2], [7.6, 7.7, 6], [0, 7.7, 6], 'liso', TEJA);
  // raised tile courses
  const teja = (x, w, y0, z0, y1, z1) => {
    const m = x + w / 2, h = 0.06;
    cuad([x, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [x, y1, z1], 'liso', TEJA2);
    cuad([m, y0 + h, z0], [x + w, y0, z0], [x + w, y1, z1], [m, y1 + h, z1], 'liso', CAB);
  };
  for (let i = 0; i < 38; i++) {
    const x = 0.03 + i * 0.25;
    const zt = x + 0.17 <= 7.6 ? 6 : 4;
    teja(x, 0.17, yF(-0.6), -0.6, yF(zt), zt);
    if (zt === 6) teja(x, 0.17, 5.7, 12.2, 7.7, 6);
  }
  caja(0, 7.6, 7.62, 7.8, 5.88, 6.12, 'liso', CAB);
  // gable walls
  cuad([0, 5.55, -0.6], [0, 5.7, -0.6], [0, 7.7, 6], [0, 5.55, 6], 'liso', BL);
  cuad([0, 5.55, 6], [0, 7.7, 6], [0, 5.7, 12.2], [0, 5.55, 12.2], 'liso', BL);
  cuad([9.5, 5.55, -0.6], [9.5, 5.7, -0.6], [9.5, yF(4), 4], [9.5, 5.55, 4], 'liso', BL);
  cuad([7.6, 5.55, 4], [9.5, 5.55, 4], [9.5, yF(4), 4], [7.6, yF(4), 4], 'liso', BL);
  cuad([7.6, 5.55, 4], [7.6, yF(4), 4], [7.6, 7.7, 6], [7.6, 5.55, 6], 'liso', BL);
  cuad([7.6, 5.55, 6], [7.6, 7.7, 6], [7.6, yB(12.2), 12.2], [7.6, 5.55, 12.2], 'liso', BL);
  cuad([0, 5.25, 12.2], [7.6, 5.25, 12.2], [7.6, 5.7, 12.2], [0, 5.7, 12.2], 'liso', BL);

  // ---------- Rear volume roof ----------
  cuad([0, 5.3, 12.2], [9.6, 5.3, 12.2], [9.6, 6.8, 17.2], [0, 6.8, 17.2], 'liso', TEJA);
  cuad([0, 5.3, 22.2], [9.6, 5.3, 22.2], [9.6, 6.8, 17.2], [0, 6.8, 17.2], 'liso', TEJA);
  for (let i = 0; i < 19; i++) {
    const x = 0.1 + i * 0.5;
    teja(x, 0.22, 5.3, 12.2, 6.8, 17.2);
    teja(x, 0.22, 5.3, 22.2, 6.8, 17.2);
  }
  caja(0, 9.6, 6.72, 6.9, 17.08, 17.32, 'liso', CAB);
  for (const x of [0, 9.6]) {
    cuad([x, 5.25, 12.2], [x, 5.3, 12.2], [x, 6.8, 17.2], [x, 5.25, 17.2], 'liso', BL2);
    cuad([x, 5.25, 17.2], [x, 6.8, 17.2], [x, 5.3, 22.2], [x, 5.25, 22.2], 'liso', BL2);
  }

  // ---------- Side patio (lot notch) ----------
  for (const z of [5, 7.4, 9.8]) {
    ventana('der', z, z + 1.4, 3.7, 4.9, 7.6, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    ventana('der', z, z + 1.4, 1, 2.2, 7.6, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }
  ventana('fondo', 8, 9.1, 3.7, 4.9, 4, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 8, 9.2, 3.6, 4.8, 12.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });

  // ---------- Back facade ----------
  rejilla(0.5, 9.1, 3.5, 4.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0 });
  ventana('fondo', 0.9, 2.6, 1, 2.2, 22.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  ventana('fondo', 6.9, 8.6, 1, 2.2, 22.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  caja(4.2, 5.2, 0, 2.2, 22.14, 22.2, 'metal', 0x6a625a);
  pano('fondo', 4.2, 5.2, 0, 2.2, 22.2, 'metal', 0x6a625a);
}
