export const medidas = { ancho: 8.9, fondo: 24, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xf4f4f3, SH = 0xd3d4d6, BE = 0xd2cbbd, GR = 0x8b8d8e;
  const GL = 0x46525c, MA = 0xdfe0df, DK = 0x55585a, ROOF = 0x92918c;

  // ---------- massing ----------
  // ground floor, recessed under the projecting upper storey
  caja(0, 5.7, 0, 2.7, 1.1, 24, 'liso', W);
  caja(5.7, 8.85, 0, 2.7, 1.5, 12, 'liso', W);
  caja(5.7, 8.8, 0, 2.7, 12, 24, 'liso', W);
  // upper floor
  caja(0, 5.7, 2.7, 5.6, 0.06, 20, 'liso', W);
  caja(5.7, 8.85, 2.7, 5.5, 1.5, 12, 'liso', W);
  caja(5.7, 8.8, 2.7, 5.5, 12, 20, 'liso', W);
  // side wall closing the left end of the garage recess
  caja(0, 0.18, 0, 2.7, 0.12, 1.1, 'liso', BE);

  // ---------- plinth ----------
  caja(3.95, 4.2, 0, 0.3, 1.06, 1.1, 'concreto', GR);
  caja(5.7, 8.85, 0, 0.35, 1.46, 1.5, 'concreto', GR);

  // ---------- upper left volume: two wide windows in a framed band ----------
  caja(0, 5.7, 2.7, 2.82, 0.02, 0.06, 'liso', SH);
  caja(0.45, 5.2, 3.74, 3.86, 0, 0.06, 'liso', W2);
  caja(0.45, 5.2, 5.2, 5.28, 0, 0.06, 'liso', W2);
  const frontWin = [[0.6, 2.65], [3.0, 5.05]];
  for (const [a, b] of frontWin) {
    ventana('frente', a, b, 3.86, 5.2, 0.06, {vidrio: GL, marco: MA, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
    // security bars
    for (let i = 1; i < 14; i++) {
      const x = a + (b - a) * i / 14;
      caja(x - 0.009, x + 0.009, 3.88, 5.18, 0.015, 0.06, 'metal', 0xb9bcbd);
    }
  }
  // thin downpipe at the left edge
  caja(0.04, 0.12, 2.7, 5.6, 0, 0.06, 'metal', 0xb5b6b5);

  // small window in the return wall
  ventana('der', 0.55, 1.0, 3.95, 4.55, 5.7, {vidrio: 0x30363a, marco: MA, grosor: 0.05, saliente: 0.04});

  // ---------- upper right, set back: two windows ----------
  caja(5.95, 8.75, 3.66, 3.78, 1.42, 1.5, 'liso', W2);
  const rightWin = [[6.1, 7.25], [7.45, 8.65]];
  for (const [a, b] of rightWin) {
    ventana('frente', a, b, 3.78, 5.1, 1.5, {vidrio: GL, marco: MA, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    for (let i = 1; i < 8; i++) {
      const x = a + (b - a) * i / 8;
      caja(x - 0.009, x + 0.009, 3.8, 5.08, 1.455, 1.5, 'metal', 0xb9bcbd);
    }
  }
  caja(5.7, 8.85, 2.66, 2.8, 1.44, 1.5, 'liso', SH);

  // ---------- ground floor: garage door ----------
  caja(0.35, 3.85, 0, 2.45, 1.04, 1.1, 'metal', 0xc3beb2);
  for (let i = 0; i <= 20; i++) {
    const x = 0.38 + i * 0.172;
    caja(x - 0.02, x + 0.02, 0.05, 2.4, 1.01, 1.04, 'metal', 0xd9d5ca);
  }
  for (const x of [0.35, 1.5, 2.66, 3.79]) {
    caja(x, x + 0.06, 0, 2.45, 0.99, 1.04, 'metal', 0xa9a69c);
  }
  caja(0.3, 3.9, 2.45, 2.55, 1.0, 1.1, 'liso', W2);

  // entrance: glazed door with grille and a step
  caja(4.2, 5.6, 0, 0.14, 0.75, 1.1, 'concreto', 0xa19e97);
  ventana('frente', 4.35, 5.4, 0.14, 2.4, 1.1, {vidrio: 0x3b4245, marco: 0xc9c9c5, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const x = 4.35 + 1.05 * i / 9;
    caja(x - 0.01, x + 0.01, 0.2, 2.35, 1.04, 1.1, 'metal', 0xc4c5c2);
  }
  caja(4.4, 5.35, 0.95, 1.03, 1.03, 1.1, 'metal', 0xc4c5c2);

  // ground-floor window with square grille
  caja(6.3, 8.4, 1.02, 1.12, 1.4, 1.5, 'liso', W2);
  ventana('frente', 6.4, 8.3, 1.12, 2.4, 1.5, {vidrio: 0x4a4f50, marco: W2, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  for (let i = 1; i < 10; i++) {
    const x = 6.4 + 1.9 * i / 10;
    caja(x - 0.011, x + 0.011, 1.15, 2.37, 1.43, 1.5, 'metal', 0xdcdcd8);
  }
  for (let j = 1; j < 6; j++) {
    const y = 1.12 + 1.28 * j / 6;
    caja(6.43, 8.27, y - 0.011, y + 0.011, 1.43, 1.5, 'metal', 0xdcdcd8);
  }

  // ---------- roof: parapets with thin coping ----------
  techo(0.15, 5.6, 0.2, 19.85, 5.62, 'concreto', ROOF);
  techo(5.7, 8.7, 1.65, 19.85, 5.52, 'concreto', ROOF);
  caja(0, 5.7, 5.6, 5.8, 0.06, 0.22, 'liso', W);
  caja(0, 5.74, 5.8, 5.87, 0, 0.26, 'concreto', 0xc4c5c4);
  caja(5.54, 5.7, 5.5, 5.8, 0.22, 20, 'liso', W);
  caja(5.5, 5.74, 5.8, 5.87, 0.26, 20, 'concreto', 0xc4c5c4);
  caja(0, 0.16, 5.6, 5.8, 0.22, 20, 'liso', W);
  caja(5.7, 8.85, 5.5, 5.68, 1.5, 1.66, 'liso', W);
  caja(5.74, 8.86, 5.68, 5.75, 1.44, 1.7, 'concreto', 0xc4c5c4);
  caja(8.64, 8.8, 5.5, 5.7, 1.66, 20, 'liso', W);
  caja(0, 5.7, 5.6, 5.8, 19.84, 20, 'liso', W);
  caja(5.7, 8.8, 5.5, 5.7, 19.84, 20, 'liso', W);
  // low stairwell skylight
  caja(3.2, 4.8, 5.6, 5.92, 9, 11, 'liso', SH);
  techo(3.3, 4.7, 9.1, 10.9, 5.94, 'vidrio', 0x71828b);
  caja(3.2, 4.8, 5.92, 6.0, 8.95, 9.08, 'metal', DK);

  // rear ground-floor terrace
  techo(0.15, 8.65, 20, 23.85, 2.72, 'concreto', ROOF);
  caja(0, 8.8, 2.7, 3.5, 23.85, 24, 'liso', W);
  caja(0, 0.15, 2.7, 3.5, 20, 23.85, 'liso', W);
  caja(8.65, 8.8, 2.7, 3.5, 20, 23.85, 'liso', W);

  // ---------- back facade ----------
  ventana('fondo', 0.8, 2.9, 3.8, 5.1, 20, {vidrio: GL, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 3.7, 4.7, 2.75, 5.0, 20, {vidrio: GL, marco: MA, nx: 1, ny: 2});
  ventana('fondo', 5.9, 8.0, 3.8, 5.1, 20, {vidrio: GL, marco: MA, nx: 3, ny: 1});
  ventana('fondo', 1.0, 3.2, 1.0, 2.3, 24, {vidrio: GL, marco: MA, nx: 3, ny: 1});
  caja(4.1, 5.0, 0, 2.2, 23.96, 24, 'metal', 0xa9a69c);
  ventana('fondo', 5.9, 8.0, 1.0, 2.3, 24, {vidrio: GL, marco: MA, nx: 3, ny: 1});
}
