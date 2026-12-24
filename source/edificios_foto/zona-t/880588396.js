export const medidas = { ancho: 10, fondo: 12.8, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, CREMA = 0xc9b78c, NEGRO = 0x24272a, MARCO = 0x2b2e31;
  const VID = 0x7d8a8e, VIDOSC = 0x39434a, TEJA = 0x3d4543, TEJA2 = 0x323937, ZOCALO = 0x8d8168;
  const R = 0.7; // ground floor recess under the upper storey

  // ---- Massing ----
  caja(0, 10, 0, 3.1, R, 12.8, 'liso', CREMA);
  caja(0, 10, 3.1, 6.4, 0, 12.8, 'liso', BLANCO);
  cuad([0, 3.1, 0], [10, 3.1, 0], [10, 3.1, R], [0, 3.1, R], 'liso', 0xd2d0c8);

  // Ground floor piers carrying the projecting upper storey
  caja(0, 0.25, 0, 3.1, 0.02, R, 'liso', CREMA);
  caja(3.2, 3.55, 0, 3.1, 0.08, R, 'liso', CREMA);
  caja(6.35, 6.75, 0, 3.1, 0.08, R, 'liso', CREMA);
  caja(9.75, 10, 0, 3.1, 0.02, R, 'liso', NEGRO);

  // Base course, leaving the door free
  caja(0.25, 3.2, 0, 0.35, R - 0.05, R, 'concreto', ZOCALO);
  caja(3.55, 4.55, 0, 0.35, R - 0.05, R, 'concreto', ZOCALO);
  caja(5.75, 6.35, 0, 0.35, R - 0.05, R, 'concreto', ZOCALO);
  caja(6.75, 9.75, 0, 0.35, R - 0.05, R, 'concreto', ZOCALO);

  // ---- Upper storey: three wide windows ----
  const altas = [[0.5, 3.15], [3.65, 6.35], [6.85, 9.6]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 4.2, 6.02, 0, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 3, ny: 1});
    caja(a + 0.05, b - 0.05, 5.43, 5.49, -0.06, 0, 'metal', MARCO);
    caja(a - 0.06, b + 0.06, 4.12, 4.2, -0.1, 0, 'liso', 0xf0f0ec);
  }
  // Shadow line at the bottom edge of the white band
  caja(0, 10, 3.1, 3.18, -0.03, 0, 'liso', 0xbcbcb6);

  // ---- Ground floor openings with security bars ----
  const reja = (a, b, y0, y1) => {
    const n = Math.round((b - a) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, R - 0.1, R - 0.05, 'metal', 0xb8b6aa);
    }
    for (const t of [0.04, 0.35, 0.67, 0.96]) {
      const y = y0 + (y1 - y0) * t;
      caja(a - 0.02, b + 0.02, y - 0.015, y + 0.015, R - 0.1, R, 'metal', 0xb8b6aa);
    }
  };
  ventana('frente', 0.5, 2.4, 0.95, 2.75, R, {vidrio: VIDOSC, marco: 0xd8d6cc, nx: 3, ny: 2});
  reja(0.5, 2.4, 0.95, 2.75);
  ventana('frente', 7.0, 9.6, 0.85, 2.8, R, {vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 2});
  reja(7.0, 9.6, 0.85, 2.8);

  // Entrance door with transom and glazed sidelight
  caja(4.6, 5.7, 0, 0.12, 0.2, R, 'concreto', 0x9a9489);
  caja(4.65, 5.45, 0.12, 2.2, R - 0.05, R, 'metal', 0x4a3a2c);
  for (let i = 0; i < 3; i++) {
    caja(4.75, 5.35, 0.3 + i * 0.62, 0.8 + i * 0.62, R - 0.07, R - 0.05, 'liso', 0x5b4836);
  }
  caja(5.33, 5.38, 1.05, 1.25, R - 0.11, R - 0.05, 'metal', 0xb9b4a4);
  ventana('frente', 4.6, 5.45, 2.2, 2.75, R, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  ventana('frente', 5.45, 5.72, 0.12, 2.75, R, {vidrio: VIDOSC, marco: MARCO, grosor: 0.05});

  // ---- Dark eave, gutter and downpipe ----
  caja(0, 10, 6.2, 6.42, -0.35, 0, 'liso', NEGRO);
  cuad([0, 6.195, -0.35], [10, 6.195, -0.35], [10, 6.195, 0], [0, 6.195, 0], 'liso', 0x303336);
  caja(0, 10, 6.33, 6.42, -0.42, -0.35, 'metal', 0x1b1e20);
  caja(9.82, 9.93, 3.1, 6.2, -0.1, 0, 'metal', NEGRO);
  caja(9.82, 9.93, 0, 3.1, -0.08, 0.02, 'metal', NEGRO);

  // ---- Low pitched corrugated roof ----
  const zR = 6.4, yF = 6.42, yR = 7.1, yB = 6.42;
  inclinado(0, 10, yF, -0.35, yR, zR, 'metal', TEJA);
  cuad([0, yR, zR], [10, yR, zR], [10, yB, 12.8], [0, yB, 12.8], 'metal', TEJA);
  for (let i = 0; i < 25; i++) {
    const x = 0.1 + i * 0.4;
    cuad([x, yF + 0.02, -0.35], [x + 0.14, yF + 0.02, -0.35], [x + 0.14, yR + 0.02, zR], [x, yR + 0.02, zR], 'metal', TEJA2);
    cuad([x, yR + 0.02, zR], [x + 0.14, yR + 0.02, zR], [x + 0.14, yB + 0.02, 12.8], [x, yB + 0.02, 12.8], 'metal', TEJA2);
  }
  caja(0, 10, 7.04, 7.15, zR - 0.12, zR + 0.12, 'metal', TEJA2);
  // Gable ends
  for (const x of [0, 10]) {
    cuad([x, 6.38, 0], [x, 6.38, 12.8], [x, yR, zR], [x, yF + 0.035, 0], 'liso', 0xcfcfc9);
  }

  // Small white rooftop structure with tilted panels
  caja(7.0, 8.6, 6.65, 7.5, 4.0, 5.3, 'liso', 0xdcdcd4);
  caja(8.6, 9.3, 6.65, 7.25, 4.2, 5.2, 'liso', 0xc9c9c0);
  caja(7.1, 7.18, 7.5, 7.88, 5.12, 5.2, 'metal', 0x8b9190);
  caja(8.42, 8.5, 7.5, 7.88, 5.12, 5.2, 'metal', 0x8b9190);
  cuad([6.9, 7.5, 3.95], [8.7, 7.5, 3.95], [8.7, 7.94, 5.3], [6.9, 7.94, 5.3], 'metal', 0x53665f);
  cuad([8.6, 7.25, 4.15], [9.4, 7.25, 4.15], [9.4, 7.55, 5.2], [8.6, 7.55, 5.2], 'metal', 0x53665f);
  caja(8.9, 8.96, 7.2, 7.5, 4.95, 5.01, 'metal', 0x8b9190);

  // ---- Back facade (inferred); sides are blank party walls ----
  // Window frames are kept within the lot by using slim wall-plane panes.
  for (const [a, b] of [[0.8, 2.9], [4.0, 6.0], [7.1, 9.2]]) {
    caja(a - 0.06, b + 0.06, 4.14, 5.76, 12.74, 12.79, 'metal', MARCO);
    pano('fondo', a, b, 4.2, 5.7, 12.8, 'vidrio', VID);
  }
  for (const [a, b] of [[0.8, 2.9], [7.1, 9.2]]) {
    pano('fondo', a, b, 1.0, 2.5, 12.8, 'vidrio', VIDOSC);
  }
  pano('fondo', 4.5, 5.5, 0, 2.2, 12.8, 'metal', 0x5a5148);
}
