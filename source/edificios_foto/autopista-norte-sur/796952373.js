export const medidas = { ancho: 13.9, fondo: 25.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const A = 13.9, W = 4.6, C = W + 0.25, M = 17, B = 25.0;
  const H = 7.1, R = 6.75, HR = 5.4;
  const BL = 0xe9eaec, GR = 0x747a84, NAVY = 0x222c3b, NAVY2 = 0x2c384a;
  const VID = 0x46525c, MARCO = 0x57564f, LOSA = 0xb9b6ae, LADO = 0xd9d9d6;

  // ---------- main volumes ----------
  caja(0, A, 0, R, C, M, 'liso', BL);
  caja(0, A, 0, HR, M, B, 'concreto', LADO);
  techo(0.2, A - 0.2, C, M - 0.2, R + 0.01, 'concreto', 0x8f8e8a);
  techo(0.2, A - 0.2, M, B - 0.2, HR + 0.01, 'concreto', 0x8a8985);
  // parapets
  caja(0, 0.2, R, H, C, M, 'liso', BL);
  caja(A - 0.2, A, R, H, C, M, 'liso', BL);
  caja(0.2, A - 0.2, R, H, M - 0.2, M, 'liso', BL);
  caja(0, 0.2, HR, HR + 0.3, M, B, 'concreto', LADO);
  caja(A - 0.2, A, HR, HR + 0.3, M, B, 'concreto', LADO);
  caja(0.2, A - 0.2, HR, HR + 0.3, B - 0.2, B, 'concreto', LADO);

  // ---------- facade skin, upper floor ----------
  const Y0 = 4.5, Y1 = 6.2;
  const altas = [[0.45, 3.25], [3.65, 6.45], [6.85, 9.65], [10.05, 13.6]];
  caja(0, A, Y1, H, W, C, 'liso', BL);
  caja(0, A, 2.75, Y0, W, C, 'liso', BL);
  let x = 0;
  for (const [a, b] of altas) {
    caja(x, a, Y0, Y1, W, C, 'liso', BL);
    x = b;
  }
  caja(x, A, Y0, Y1, W, C, 'liso', BL);
  altas.forEach(([a, b], i) => {
    const n = i === 3 ? 4 : 3;
    // fixed panes with blinds above, low strip of small vents below
    ventana('frente', a, b, Y0 + 0.4, Y1, C, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: n, ny: 1 });
    ventana('frente', a, b, Y0 + 0.04, Y0 + 0.4, C, { vidrio: 0x38424b, marco: MARCO, grosor: 0.07, saliente: 0.09, nx: n, ny: 1 });
    // blind lines
    for (let k = 1; k < 10; k++) {
      const y = Y0 + 0.46 + k * 0.118;
      pano('frente', a + 0.07, b - 0.07, y, y + 0.022, C - 0.035, 'liso', 0x77818a);
    }
    // sill
    caja(a - 0.04, b + 0.04, Y0 - 0.05, Y0 + 0.04, W - 0.06, C, 'concreto', 0x7d7e7e);
  });

  // ---------- facade skin, ground floor ----------
  const D = 1.6, T = 2.75;
  const bajos = [[0.6, 2.6], [3.1, 5.9], [6.3, 7.5], [9.9, 12.8]];
  const muro = (a, b) => {
    caja(a, b, 0, D, W, C, 'liso', GR);
    caja(a, b, D, T, W, C, 'liso', BL);
  };
  x = 0;
  for (const [a, b] of bajos) { muro(x, a); x = b; }
  muro(x, A);

  // left window
  caja(0.6, 2.6, 0, 1.15, W, C, 'liso', GR);
  ventana('frente', 0.6, 2.6, 1.15, T, C, { vidrio: 0x333d46, marco: NAVY, grosor: 0.07, saliente: 0.08, nx: 3, ny: 2 });
  for (let k = 1; k < 12; k++) {
    const u = 0.6 + k * 2 / 12;
    caja(u - 0.012, u + 0.012, 1.15, T, W + 0.08, W + 0.105, 'metal', NAVY);
  }
  caja(0.55, 2.65, 1.09, 1.15, W - 0.05, C, 'concreto', 0x7d7e7e);

  // louvred opening
  caja(3.1, 5.9, 0, 0.3, W, C, 'liso', GR);
  ventana('frente', 3.1, 5.9, 0.3, T, C, { vidrio: 0x27313b, marco: NAVY, grosor: 0.09, saliente: 0.1, nx: 3, ny: 1 });
  for (let k = 0; k < 16; k++) {
    const y = 0.42 + k * 0.142;
    caja(3.18, 5.82, y, y + 0.05, C - 0.09, C, 'metal', NAVY2);
  }

  // entrance door
  caja(6.3, 7.5, 0, T, C - 0.08, C, 'metal', NAVY);
  caja(6.42, 7.38, 0.15, 1.15, C - 0.11, C - 0.08, 'metal', NAVY2);
  caja(6.42, 7.38, 1.3, 2.25, C - 0.11, C - 0.08, 'metal', NAVY2);
  pano('frente', 6.42, 7.38, 2.38, 2.67, C - 0.09, 'vidrio', 0x3b4650);
  caja(7.22, 7.28, 1.1, 1.3, C - 0.17, C - 0.08, 'metal', 0xb5b8ba);
  caja(6.3, 7.5, 0, 0.1, W - 0.15, C, 'concreto', 0xa3a19b);

  // garage door
  caja(9.9, 12.8, 0, T, C - 0.08, C, 'metal', NAVY);
  for (let k = 0; k < 4; k++) {
    const a = 9.98 + k * 0.7;
    caja(a, a + 0.64, 0.12, 2.3, C - 0.11, C - 0.08, 'metal', NAVY2);
    for (let j = 1; j < 9; j++) {
      const y = 0.12 + j * 0.24;
      pano('frente', a + 0.03, a + 0.61, y, y + 0.02, C - 0.115, 'metal', 0x18202c);
    }
  }
  caja(9.98, 12.72, 2.4, 2.67, C - 0.1, C - 0.08, 'metal', NAVY2);

  // house numbers, lamps, small fixtures
  aviso('frente', 8.2, 8.95, 2.3, 2.55, W - 0.012, '133  137', { fondo: BL, tinta: 0x33373d });
  caja(8.75, 8.95, 2.78, 2.88, W - 0.16, W, 'metal', 0x3a3d42);
  caja(10.0, 10.3, 2.82, 2.94, W - 0.1, W, 'metal', 0x4a4d50);
  caja(6.6, 6.72, 6.28, 6.4, W - 0.12, W, 'metal', 0x2e3135);
  caja(13.5, 13.68, 4.12, 4.26, W - 0.18, W, 'metal', 0x26292d);
  caja(6.62, 6.66, 2.75, 4.4, W - 0.03, W, 'liso', 0xd4d5d7);

  // ---------- front yard ----------
  caja(0, A, 0, 0.06, 0, W, 'concreto', LOSA);
  // low party wall on the left
  caja(0, 0.15, 0.06, 2.4, 0.12, W, 'concreto', 0xb4b1aa);

  // ---------- steel fence on the street line ----------
  const FB = 2.6, FT = 3.9;
  for (const p of [0.0, 3.6, 7.6, A - 0.14]) {
    caja(p, p + 0.14, 0.0, FT, 0, 0.12, 'metal', NAVY);
  }
  caja(0, A, FT, FT + 0.12, 0, 0.12, 'metal', NAVY);
  caja(0.14, A - 0.14, FB - 0.1, FB - 0.04, 0.03, 0.09, 'metal', NAVY);
  caja(0.14, A - 0.14, 0.14, 0.2, 0.03, 0.09, 'metal', NAVY);
  caja(0.14, A - 0.14, 1.3, 1.35, 0.035, 0.085, 'metal', NAVY);
  for (const p of [5.6, 9.1, 10.7, 12.3]) {
    caja(p, p + 0.07, 0.06, FT, 0.02, 0.1, 'metal', NAVY);
  }
  for (let k = 1; k < 80; k++) {
    const u = k * A / 80;
    caja(u - 0.015, u + 0.015, 0.1, FB, 0.045, 0.075, 'metal', NAVY);
  }
  // return fence on the right, tied to the facade
  caja(A - 0.1, A, FT, FT + 0.12, 0.12, W, 'metal', NAVY);
  caja(A - 0.09, A - 0.03, FB - 0.1, FB - 0.04, 0.12, W, 'metal', NAVY);
  caja(A - 0.09, A - 0.03, 0.14, 0.2, 0.12, W, 'metal', NAVY);
  caja(A - 0.1, A - 0.02, 0.06, FT, 2.3, 2.38, 'metal', NAVY);
  for (let k = 1; k < 26; k++) {
    const v = 0.12 + k * (W - 0.12) / 26;
    caja(A - 0.075, A - 0.045, 0.1, FB, v - 0.015, v + 0.015, 'metal', NAVY);
  }
  // left top beam back to the facade
  caja(0, 0.1, FT, FT + 0.12, 0.12, W, 'metal', NAVY);

  // ---------- back facade ----------
  rejilla(0.8, A - 0.8, 3.3, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.5, margenY: 0 });
  rejilla(4.0, A - 0.8, 1.0, 2.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }, { margenX: 0.5, margenY: 0 });
  caja(1.4, 2.4, 0, 2.2, B - 0.02, B + 0.05, 'metal', NAVY);

  // ---------- roof equipment: blue water tank on the rear roof ----------
  const cx = 1.7, cz = 19.2, y0 = HR + 0.2, y1 = HR + 1.4, n = 12;
  caja(cx - 0.7, cx + 0.7, HR, y0, cz - 0.7, cz + 0.7, 'concreto', 0x9a9893);
  for (let k = 0; k < n; k++) {
    const t0 = k * 2 * Math.PI / n, t1 = (k + 1) * 2 * Math.PI / n;
    const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(p(0.55, t0, y0), p(0.55, t1, y0), p(0.66, t1, y1), p(0.66, t0, y1), 'liso', 0x2f62a0);
    cuad(p(0.66, t0, y1), p(0.66, t1, y1), p(0.15, t1, y1 + 0.16), p(0.15, t0, y1 + 0.16), 'liso', 0x274f85);
  }
  techo(cx - 0.15, cx + 0.15, cz - 0.15, cz + 0.15, y1 + 0.16, 'liso', 0x274f85);
  // roof access hatch
  caja(9.5, 10.7, R, R + 0.3, 11, 12.2, 'concreto', 0xb5b3ad);
}
