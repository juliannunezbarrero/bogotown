export const medidas = { ancho: 40.1, fondo: 11.6, alto: 14 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbab8b1, MURO2 = 0xaaa8a1, POST = 0x5a4a40, LAMA = 0x3f332c;
  const TEJA = 0x4f817d, TEJA2 = 0x3c6764, VID = 0x3a444a, MARCO = 0x4a403a;
  const REJA = 0xd6d4cc, NEGRO = 0x2a2a2a;
  const X0 = 1.0, X1 = 39.2, F = 0.05, R = 0.6, B = 10.5, ALERO = 9.6;
  const entradas = [10.1, 30.1], ME = 1.45;
  const filas = [[0.42, 2.0], [2.95, 4.45], [5.42, 6.92], [7.85, 9.2]];

  // ---- Massing: core plus front skin, leaving the two stair bays recessed
  caja(X0, X1, 0, 9.45, R, B, 'ladrillo', MURO);
  const tramos = [
    [X0, entradas[0] - ME],
    [entradas[0] + ME, entradas[1] - ME],
    [entradas[1] + ME, X1]
  ];
  for (const [a, b] of tramos) {
    caja(a, b, 0, 9.45, F, R, 'ladrillo', MURO);
    caja(a, b, 0, 0.18, F - 0.03, F + 0.02, 'concreto', 0x77756e);
    caja(a, b, 2.36, 2.41, F - 0.02, F + 0.02, 'concreto', 0x8b8982);
    caja(a, b, 5.12, 5.18, F - 0.03, F + 0.02, 'concreto', 0x85837c);
  }
  // Side and rear projections that follow the lot outline
  caja(0.45, X0, 0, 9.45, 4.2, 6.8, 'ladrillo', MURO);
  caja(X1, 39.75, 0, 9.45, 5.3, 9.0, 'ladrillo', MURO);
  caja(6.2, 15.4, 0, 9.45, B, 11.5, 'ladrillo', MURO);
  caja(25.3, 30.0, 0, 9.45, B, 11.0, 'ladrillo', MURO);

  // ---- Shuttered windows of the main facade
  const postigo = (a, b, y0, y1) => {
    caja(a, b, y0, y1, F - 0.06, F + 0.01, 'liso', POST);
    const n = 7, h = (y1 - y0 - 0.16) / n;
    for (let k = 0; k < n; k++) {
      const y = y0 + 0.08 + k * h;
      pano('frente', a + 0.06, b - 0.06, y + h * 0.55, y + h * 0.9, F - 0.066, 'liso', LAMA);
    }
  };
  const columnas = [2.25, 5.2, 15.45, 18.35, 21.85, 24.75, 35.0, 37.95];
  for (const c of columnas) {
    for (let j = 0; j < 4; j++) {
      const [y0, y1] = filas[j];
      const m = j < 2 ? 0.52 : 0.62;
      ventana('frente', c - m, c + m, y0, y1, F, {
        vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1
      });
      postigo(c - m - 0.43, c - m - 0.01, y0 - 0.03, y1 + 0.03);
      postigo(c + m + 0.01, c + m + 0.43, y0 - 0.03, y1 + 0.03);
      caja(c - m - 0.05, c + m + 0.05, y0 - 0.09, y0, F - 0.08, F + 0.02, 'concreto', MURO2);
      if (j < 2) {
        // Security bars on the two lower storeys
        for (let k = 0; k < 6; k++) {
          const x = c - m + 0.08 + k * (2 * m - 0.16) / 5;
          caja(x - 0.012, x + 0.012, y0 - 0.02, y1 + 0.05, F - 0.11, F - 0.085, 'metal', NEGRO);
        }
        for (const y of [y0 + 0.1, (y0 + y1) / 2, y1 - 0.1]) {
          caja(c - m, c + m, y - 0.015, y + 0.015, F - 0.11, F + 0.01, 'metal', NEGRO);
        }
      }
    }
  }

  // ---- Recessed entrance bays with tall white grilles
  for (const c of entradas) {
    const a = c - ME, b = c + ME;
    ventana('frente', c - 0.95, c + 0.95, 0.05, 2.25, R, {
      vidrio: 0x2c3336, marco: 0x55504a, grosor: 0.08, saliente: 0.05, nx: 3, ny: 2
    });
    caja(a, b, 2.4, 2.55, 0.3, R, 'concreto', MURO2);
    for (let j = 1; j < 4; j++) {
      const [y0, y1] = filas[j];
      ventana('frente', c - 1.25, c + 0.45, y0, y1, R, {
        vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1
      });
      caja(c + 0.55, c + 1.2, y0 - 0.03, y1 + 0.03, R - 0.07, R + 0.01, 'liso', POST);
      for (let k = 0; k < 7; k++) {
        const y = y0 + 0.1 + k * 0.18;
        pano('frente', c + 0.62, c + 1.13, y, y + 0.06, R - 0.077, 'liso', LAMA);
      }
      caja(c - 1.3, c + 0.5, y0 - 0.09, y0, R - 0.1, R + 0.01, 'concreto', MURO2);
    }
    // Bars over the first window above the entrance
    for (let k = 0; k < 8; k++) {
      const x = c - 1.17 + k * 1.54 / 7;
      caja(x - 0.012, x + 0.012, 2.95, 4.45, R - 0.12, R - 0.095, 'metal', NEGRO);
    }
    for (const y of [3.1, 3.7, 4.3]) {
      caja(c - 1.25, c + 0.45, y - 0.015, y + 0.015, R - 0.12, R + 0.01, 'metal', NEGRO);
    }
    // White grille on the facade plane
    for (let k = 0; k <= 18; k++) {
      const x = a + k * (b - a) / 18;
      caja(x - 0.02, x + 0.02, 0, 2.72, F - 0.06, F - 0.02, 'metal', REJA);
      cuad([x - 0.018, 2.7, F - 0.04], [x + 0.018, 2.7, F - 0.04],
           [x + 0.018, 2.98, F - 0.28], [x - 0.018, 2.98, F - 0.28], 'metal', REJA);
    }
    for (const y of [0.1, 0.95, 1.8, 2.25, 2.66]) {
      caja(a - 0.05, b + 0.05, y - 0.03, y + 0.03, F - 0.07, F + 0.02, 'metal', REJA);
    }
    for (const x of [a, c - 0.5, c + 0.5, b]) {
      caja(x - 0.035, x + 0.035, 0, 2.72, F - 0.075, F + 0.01, 'metal', REJA);
    }
  }

  // ---- Side walls: mostly blank, with narrow windows
  for (let j = 0; j < 4; j++) {
    const y0 = filas[j][0] + 0.3, y1 = y0 + 0.95;
    const op = { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05 };
    ventana('izq', 2.0, 2.5, y0, y1, X0, op);
    ventana('izq', 8.3, 9.1, y0, y1, X0, op);
    ventana('der', 2.0, 2.5, y0, y1, X1, op);
    ventana('der', 6.8, 7.5, y0, y1, 39.75, op);
  }

  // ---- Rear windows
  const traseras = [
    [2.4, B], [4.7, B], [7.6, 11.5], [10.8, 11.5], [14.0, 11.5],
    [18.35, B], [21.85, B], [27.6, 11.0], [32.0, B], [35.0, B], [37.6, B]
  ];
  for (const [c, p] of traseras) {
    for (let j = 0; j < 4; j++) {
      ventana('fondo', c - 0.65, c + 0.65, filas[j][0] + 0.15, filas[j][1], p, {
        vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2
      });
    }
  }

  // ---- Eaves and green pitched roof
  caja(X0, X1, 9.42, ALERO, -0.25, B, 'liso', 0x35504e);
  caja(X0, X1, 9.46, 9.62, -0.33, -0.23, 'metal', 0x2f4745);
  techo(0.45, X0, 4.2, 6.8, 9.46, 'concreto', 0x7d7f7b);
  caja(6.2, 15.4, 9.42, 9.55, B, 11.55, 'liso', TEJA2);
  caja(25.3, 30.0, 9.42, 9.55, B, 11.0, 'liso', TEJA2);
  caja(X1, 39.75, 9.42, 9.55, 5.3, 9.0, 'liso', TEJA2);

  const CY = 13.0, ZA = 5.15, ZB = 5.4, ZF = -0.25;
  cuad([X0, ALERO, ZF], [X1, ALERO, ZF], [X1, CY, ZA], [X0, CY, ZA], 'liso', TEJA);
  cuad([X1, ALERO, B], [X0, ALERO, B], [X0, CY, ZB], [X1, CY, ZB], 'liso', TEJA);
  techo(X0, X1, ZA, ZB, CY, 'liso', TEJA2);
  // Gable ends
  for (const x of [X0, X1]) {
    cuad([x, ALERO, ZF], [x, ALERO, B], [x, CY, ZB], [x, CY, ZA], 'ladrillo', MURO);
  }
  // Tile courses
  for (let k = 1; k < 12; k++) {
    const t = k / 12, y = ALERO + (CY - ALERO) * t;
    const zf = ZF + (ZA - ZF) * t, zb = B + (ZB - B) * t;
    caja(X0, X1, y - 0.05, y + 0.02, zf - 0.05, zf + 0.12, 'liso', TEJA2);
    caja(X0, X1, y - 0.05, y + 0.02, zb - 0.12, zb + 0.05, 'liso', TEJA2);
  }
  caja(X0, X1, CY - 0.08, CY + 0.08, ZA - 0.1, ZB + 0.1, 'liso', TEJA2);

  // Small rooftop dish seen above the ridge
  caja(27.97, 28.03, CY, 13.6, 5.25, 5.31, 'metal', 0x8a8d8e);
  caja(27.65, 28.35, 13.3, 13.98, 5.2, 5.26, 'metal', 0xa5a8a8);
}
