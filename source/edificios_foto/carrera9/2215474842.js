export const medidas = { ancho: 11.9, fondo: 13.3, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb3a78f, CREMA_LAT = 0xc4b391, PALIDO = 0x93a5b5, AZUL = 0x1f5fa8;
  const AZUL_OSC = 0x194a85, MARRON = 0x3b2c28, LILA = 0x8d899c, TEJA = 0x5a5653;
  const VID = 0x55636c, BLANCO = 0xc9ccca, NEGRO = 0x24262a;
  const W = 11.78, D = 13.3, XM = 5.0, ZG = 0.6, H1 = 2.6, H = 8.4;
  const ZR = 6.8, YR = 9.6;

  // Main volumes: recessed ground floor, two overhanging upper floors
  caja(0, W, 0, H1, ZG, D, 'liso', AZUL);
  caja(0, XM, H1, H, 0, D, 'concreto', PALIDO);
  caja(XM, W, H1, H, 0, D, 'concreto', CREMA);

  // Smooth side wall and tall blue base on the right side
  pano('der', 0.02, D, H1, H, W + 0.01, 'liso', CREMA_LAT);
  caja(W, 11.86, 0, 3.8, ZG, D, 'liso', AZUL);
  caja(W, 11.89, 3.75, 3.83, ZG, D, 'liso', AZUL_OSC);

  // Overhang edge and dark base strip
  caja(0, W, H1 - 0.04, H1 + 0.06, -0.03, 0.05, 'concreto', 0x81796c);
  caja(0, W, 0, 0.18, ZG - 0.04, ZG + 0.02, 'liso', AZUL_OSC);

  // Joint between the two painted houses
  caja(XM - 0.03, XM + 0.03, H1, H, -0.03, 0.02, 'concreto', 0x77756f);

  // Brown corner trim and downpipe
  caja(W - 0.17, W + 0.05, H1, H, -0.06, 0.12, 'metal', MARRON);
  caja(W - 0.12, W + 0.03, 0, H1, ZG - 0.09, ZG + 0.04, 'metal', MARRON);

  // Upper front windows
  const cols = [[0.45, 2.15], [2.85, 4.55], [6.25, 8.04], [9.02, 10.81]];
  for (const [a, b] of cols) {
    // third floor: pale frames
    ventana('frente', a, b, 6.2, 7.55, 0, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1});
    caja(a - 0.07, b + 0.07, 6.1, 6.2, -0.1, 0.02, 'concreto', 0x9a9180);
    // second floor: dark frames with security bars
    ventana('frente', a, b, 3.7, 5.03, 0, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    caja(a - 0.07, b + 0.07, 3.6, 3.7, -0.12, 0.02, 'concreto', 0x9a9180);
    const n = 10;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      caja(x - 0.011, x + 0.011, 3.7, 5.03, -0.1, -0.03, 'metal', NEGRO);
    }
    for (const y of [3.78, 4.36, 4.92]) {
      caja(a, b, y, y + 0.03, -0.11, -0.03, 'metal', NEGRO);
    }
  }

  // Ground floor windows, with pale curtains behind the glass
  const bajos = [[0.5, 2.3], [7.1, 9.0], [9.75, 11.45]];
  for (const [a, b] of bajos) {
    ventana('frente', a, b, 0.95, 2.35, ZG, {vidrio: 0x8b8474, marco: MARRON, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
    caja(a - 0.06, b + 0.06, 0.86, 0.95, ZG - 0.1, ZG + 0.02, 'liso', AZUL_OSC);
    for (let i = 1; i < 12; i++) {
      const x = a + (b - a) * i / 12;
      caja(x - 0.01, x + 0.01, 0.95, 2.35, ZG - 0.07, ZG + 0.01, 'metal', 0xa49c88);
    }
  }

  // Entrance doors and meter cabinet
  for (const [a, b] of [[2.75, 3.6], [5.4, 6.3]]) {
    caja(a - 0.07, b + 0.07, 0, 2.3, ZG - 0.05, ZG + 0.02, 'metal', AZUL_OSC);
    pano('frente', a, b, 0.05, 2.22, ZG - 0.06, 'metal', NEGRO);
    caja(b - 0.14, b - 0.09, 1.0, 1.15, ZG - 0.1, ZG - 0.04, 'metal', BLANCO);
  }
  caja(4.0, 5.0, 0.55, 1.95, ZG - 0.07, ZG + 0.02, 'metal', 0x292b2e);
  rejilla(4.04, 4.96, 0.6, 1.9, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, ZG - 0.08, 'metal', 0x514e49);
  }, {margenX: 0.05, margenY: 0.05});

  // Right side: lilac vertical strip with two small windows
  caja(W, 11.82, 3.8, 8.05, 6.3, 7.5, 'liso', LILA);
  for (const y of [4.35, 6.85]) {
    ventana('der', 6.6, 7.2, y, y + 0.7, 11.82, {vidrio: 0x7c8b95, marco: BLANCO, grosor: 0.05, saliente: 0.04});
    // half-open hopper sash
    cuad([11.83, y + 0.66, 6.65], [11.83, y + 0.66, 7.15], [11.89, y + 0.28, 7.15], [11.89, y + 0.28, 6.65], 'metal', 0xc3cbd0);
  }

  // Lighter repaired plaster near the front corner
  cuad([W + 0.02, 3.83, 0.5], [W + 0.02, 3.83, 4.6], [W + 0.02, 5.0, 4.1], [W + 0.02, 5.4, 0.9], 'liso', 0xcdc3aa);

  // Dark metal door in the blue side wall
  caja(11.84, 11.88, 0, 2.5, 8.5, 11.1, 'metal', MARRON);
  pano('der', 8.6, 11.0, 0.05, 2.4, 11.89, 'metal', 0x282625);
  for (let i = 1; i < 6; i++) {
    const z = 8.6 + i * 0.4;
    caja(11.87, 11.9, 0.05, 2.4, z - 0.015, z + 0.015, 'metal', 0x443d39);
  }

  // Gable ends under the low pitched roof
  for (const [x, c] of [[0.01, PALIDO], [W, CREMA_LAT]]) {
    cuad([x, H, 0], [x, H, D], [x, YR - 0.02, ZR], [x, (H + YR) / 2 - 0.01, ZR / 2], 'liso', c);
  }

  // Corrugated roof, two slopes
  const ZF = -0.3, YF = 8.4, YB = 8.42;
  inclinado(0, 11.9, YF + 0.03, ZF, YR, ZR, 'concreto', TEJA);
  cuad([0, YR, ZR], [11.9, YR, ZR], [11.9, YB, D], [0, YB, D], 'concreto', TEJA);
  caja(0, 11.9, YF - 0.06, YF + 0.04, ZF, 0.05, 'concreto', 0x474440);
  caja(0, 11.9, YR - 0.08, YR + 0.08, ZR - 0.14, ZR + 0.14, 'concreto', 0x625e59);
  for (let i = 0; i < 40; i++) {
    const x = 0.05 + i * 0.3;
    const x1 = Math.min(x + 0.13, 11.9);
    caja(x, x1, YF, YF + 0.1, ZF, ZF + 0.22, 'concreto', 0x67625c);
    cuad([x, YF + 0.07, ZF], [x1, YF + 0.07, ZF], [x1, YR + 0.04, ZR], [x, YR + 0.04, ZR], 'concreto', 0x716c65);
    cuad([x, YR + 0.04, ZR], [x1, YR + 0.04, ZR], [x1, YB + 0.04, D], [x, YB + 0.04, D], 'concreto', 0x716c65);
  }

  // Dark verge flashing along the visible gable
  cuad([11.88, YF - 0.04, ZF], [11.88, YF + 0.08, ZF], [11.88, YR + 0.04, ZR], [11.88, YR - 0.08, ZR], 'metal', MARRON);
  cuad([11.88, YR - 0.08, ZR], [11.88, YR + 0.04, ZR], [11.88, YB + 0.04, D], [11.88, YB - 0.08, D], 'metal', MARRON);

  // Inferred rear elevation, with modest service windows
  // Frames remain inside the lot by using slim recessed-looking panels.
  for (const [a, b] of [[0.8, 2.2], [3.0, 4.2], [6.2, 7.6], [9.1, 10.5]]) {
    for (const y of [3.8, 6.3]) {
      pano('fondo', a - 0.06, b + 0.06, y - 0.06, y + 1.21, D - 0.001 + 0.001, 'metal', BLANCO);
      pano('fondo', a, b, y, y + 1.15, D + 0.005, 'vidrio', VID);
    }
  }
  for (const a of [2.4, 8.0]) {
    pano('fondo', a, a + 0.9, 0, 2.15, D + 0.005, 'metal', NEGRO);
  }
}
