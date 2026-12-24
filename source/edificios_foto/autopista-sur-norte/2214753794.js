export const medidas = { ancho: 52.7, fondo: 12.1, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd3cdbb, CREMA2 = 0xc6bfac, ZOCALO = 0xaaa491, JUNTA = 0xb3ac9a;
  const VID = 0x39424a, MARCO = 0x3b3531, CUB = 0x8a8780, REMATE = 0x8f897c;
  const H1 = 3.5, PISO = 2.5, HT = 13.0, ALTO = 13.5;
  const F = 0.95, FB = 1.3, R = 2.05, B = 11.15;

  // Massing: [x0, x1, upper front, ground front, back]
  const vols = [
    [0.1, 11.9, F, FB, B],
    [11.9, 14.3, F, FB, 7.6],
    [14.3, 32.6, F, FB, B],
    [32.6, 38.2, R, R, B],
    [38.2, 40.7, R, R, 7.6],
    [40.7, 42.2, R, R, B],
    [42.2, 52.55, F, FB, B]
  ];
  for (const [x0, x1, zu, zg, zb] of vols) {
    caja(x0, x1, 0, H1, zg, zb, 'liso', CREMA2);
    caja(x0, x1, H1, HT, zu, zb, 'liso', CREMA);
    techo(x0, x1, zu, zb, HT + 0.02, 'concreto', CUB);
    // parapets with coping
    caja(x0, x1, HT, ALTO - 0.08, zu, zu + 0.2, 'liso', CREMA);
    caja(x0, x1, ALTO - 0.08, ALTO, zu - 0.04, zu + 0.24, 'concreto', REMATE);
    caja(x0, x1, HT, ALTO - 0.08, zb - 0.2, zb, 'liso', CREMA);
    caja(x0, x1, ALTO - 0.08, ALTO, zb - 0.24, zb + 0.03, 'concreto', REMATE);
    // plinth
    caja(x0, x1, 0, 0.4, zg - 0.05, zg + 0.1, 'concreto', ZOCALO);
    // horizontal joints of the facade
    for (let k = 0; k < 4; k++) {
      const y = H1 + k * PISO;
      if (k > 0) pano('frente', x0, x1, y, y + 0.05, zu - 0.012, 'liso', JUNTA);
      pano('frente', x0, x1, y + 0.3, y + 0.33, zu - 0.012, 'liso', JUNTA);
      pano('fondo', x0, x1, y, y + 0.05, zb + 0.012, 'liso', JUNTA);
    }
  }

  // Side parapets, including the returns at steps and rear notches
  const lados = [
    [0.1, 0.3, F, B], [52.35, 52.55, F, B],
    [11.7, 11.9, 7.6, B], [14.3, 14.5, 7.6, B],
    [38.0, 38.2, 7.6, B], [40.7, 40.9, 7.6, B],
    [32.4, 32.6, F, R + 0.2], [42.2, 42.4, F, R + 0.2]
  ];
  for (const [x0, x1, z0, z1] of lados) {
    caja(x0, x1, HT, ALTO - 0.08, z0, z1, 'liso', CREMA);
    caja(x0, x1, ALTO - 0.08, ALTO - 0.01, z0, z1, 'concreto', REMATE);
  }

  // Blank projecting piers down to the ground
  for (const [x0, x1] of [[19.9, 21.1], [42.2, 42.9]]) {
    caja(x0, x1, 0, HT, 0.9, FB + 0.1, 'liso', CREMA);
  }

  // Main facade: W = wide, S = small high window, T = narrow stair window
  const vanos = [
    [1.2, 4.5, 'W', 0], [5.8, 9.1, 'W', 0], [10.0, 11.4, 'S', 0],
    [12.3, 12.95, 'T', 0], [13.8, 15.2, 'S', 0], [16.1, 19.4, 'W', 0],
    [21.6, 25.0, 'W', 0], [26.2, 29.5, 'W', 0], [30.4, 31.8, 'S', 0],
    [33.4, 34.05, 'T', 1], [35.1, 38.0, 'W', 1], [39.2, 40.6, 'S', 1],
    [43.5, 46.8, 'W', 0], [48.1, 51.4, 'W', 0]
  ];
  for (const [a0, a1, t, rec] of vanos) {
    const p = rec ? R : F, g = rec ? R : FB;
    for (let k = 0; k < 4; k++) {
      const y = H1 + k * PISO;
      if (t === 'W') {
        ventana('frente', a0, a1, y + 0.45, y + 2.1, p, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
        caja(a0 - 0.08, a1 + 0.08, y + 0.34, y + 0.45, p - 0.08, p + 0.05, 'concreto', ZOCALO);
      } else if (t === 'S') {
        ventana('frente', a0, a1, y + 1.2, y + 2.1, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      } else {
        ventana('frente', a0, a1, y + 0.5, y + 2.1, p, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
      }
    }
    // Barred ground floor windows and low semi-basement windows
    if (t === 'W') {
      ventana('frente', a0, a1, 1.75, 3.25, g, {vidrio: VID, marco: MARCO, nx: 8, ny: 2});
      caja(a0 - 0.05, a1 + 0.05, 1.65, 1.75, g - 0.08, g + 0.05, 'concreto', ZOCALO);
    } else if (t === 'S') {
      ventana('frente', a0 - 0.3, a1 + 0.3, 2.45, 3.25, g, {vidrio: VID, marco: MARCO, nx: 6, ny: 1});
      ventana('frente', a0 - 0.2, a1 + 0.2, 0.75, 1.4, g, {vidrio: VID, marco: 0x6d6251, nx: 5, ny: 1});
    } else if (!rec) {
      ventana('frente', a0 - 0.1, a1 + 0.1, 0.8, 1.35, g, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // Discreet entrance in the recessed section
  ventana('frente', 33.1, 34.4, 0.05, 2.45, R - 0.06, {vidrio: 0x2c3236, marco: MARCO, nx: 2, ny: 1});
  caja(32.8, 34.7, 2.65, 2.8, 1.25, R + 0.05, 'concreto', CREMA2);

  // Left side: three columns of small windows and a tall slit near the back
  for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * PISO;
    for (const z of [2.7, 4.9, 7.1]) {
      ventana('izq', z, z + 0.85, y + 1.2, y + 2.0, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    if (k > 0) {
      ventana('izq', 9.5, 9.95, y + 0.45, y + 2.05, 0.1, {vidrio: VID, marco: MARCO});
    }
  }

  // Right side: inferred, same small window rhythm
  for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * PISO;
    for (const z of [3.2, 7.4]) {
      ventana('der', z, z + 0.85, y + 1.2, y + 2.0, 52.55, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // Back: inferred, regular windows on each wing
  const atras = [
    [1.4, 4.2], [5.4, 8.2], [9.4, 10.8],
    [15.4, 18.2], [19.4, 22.2], [23.4, 26.2], [27.4, 30.2], [31.6, 33.0], [34.4, 37.2],
    [42.0, 43.4], [44.6, 47.4], [48.6, 51.4]
  ];
  for (let k = 0; k < 5; k++) {
    const y = 1.0 + k * PISO;
    for (const [a0, a1] of atras) {
      const ancha = a1 - a0 > 2;
      ventana('fondo', a0, a1, y + (ancha ? 0.6 : 1.15), y + 2.05, B, {vidrio: VID, marco: MARCO, nx: ancha ? 3 : 2, ny: 1});
    }
    for (const x of [12.7, 39.0]) {
      ventana('fondo', x, x + 0.85, y + 0.8, y + 2.05, 7.6, {vidrio: VID, marco: MARCO});
    }
  }
}
