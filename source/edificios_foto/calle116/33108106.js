export const medidas = { ancho: 13.6, fondo: 25, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd8d6d0, W2 = 0xc9c7c1, DK = 0x2b2624, BL = 0xc6cac6, GL = 0x2c3438, TE = 0xb4623f, GAR = 0x2a2323;
  const C = 'concreto';
  const paso = 2.7;

  // ---------- Main volumes ----------
  caja(3.5, 13.4, 0, 14.0, 3.0, 9.0, C, W);
  caja(3.5, 11.2, 0, 16.2, 9.0, 13.5, C, W);
  caja(2.7, 3.5, 0, 14.0, 9.4, 12.4, C, W);
  caja(0.1, 11.2, 0, 14.0, 12.3, 13.6, C, W2);
  caja(0.1, 13.4, 0, 14.0, 13.6, 24.9, C, W2);

  // ---------- Projecting bay: parapet bands and glazed strips ----------
  // first band, slightly set back, carries the address
  caja(3.6, 10.2, 2.2, 3.2, 0.5, 3.05, C, W);
  aviso('frente', 5.7, 7.4, 2.68, 2.92, 0.47, 'AVE. 128 No 14A-55', {fondo: W, tinta: 0x3a3532});
  for (let i = 1; i <= 4; i++) {
    const y0 = 2.1 + i * paso;
    caja(3.35, 10.5, y0, i === 4 ? 14.1 : y0 + 1.1, 0.06, 3.05, C, W);
    // dark drip line under and over each band
    caja(3.42, 10.43, y0 - 0.06, y0, 0.12, 3.02, 'metal', DK);
  }
  const persiana = [0, 0.3, 0.55, 0]; // dark uncovered share of each strip
  const div = [2, 2, 2, 4];
  for (let i = 0; i < 4; i++) {
    const s = 3.2 + i * paso, t = s + 1.54;
    const zf = i === 0 ? 0.6 : 0.3;
    const xa = i === 0 ? 3.7 : 3.55, xb = i === 0 ? 10.1 : 10.3;
    caja(xa, xb, s, t, zf, 3.05, 'liso', DK);
    caja(xa - 0.08, xb + 0.08, s, s + 0.06, zf - 0.08, 3.02, 'metal', DK);
    const corte = s + 0.06 + (t - s - 0.06) * persiana[i];
    if (persiana[i] > 0) {
      ventana('frente', xa, xb, s + 0.06, corte, zf, {vidrio: GL, marco: DK, grosor: 0.05, nx: 4, ny: 1});
    }
    ventana('frente', xa, xb, corte, t, zf, {vidrio: BL, marco: DK, grosor: 0.05, nx: div[i], ny: 1});
    ventana('der', zf + 0.05, 2.95, s + 0.06, t, xb, {vidrio: 0x59605f, marco: DK, grosor: 0.09, nx: 3, ny: 1});
    ventana('izq', zf + 0.05, 2.95, s + 0.06, t, xa, {vidrio: 0x59605f, marco: DK, grosor: 0.09, nx: 3, ny: 1});
  }

  // ---------- Garage on the ground floor ----------
  pano('frente', 4.3, 12.5, 0.02, 2.2, 2.97, 'metal', GAR);
  caja(4.2, 12.6, 2.14, 2.24, 2.88, 3.0, 'metal', DK);
  for (let k = 0; k <= 3; k++) {
    const x = 4.3 + k * 8.2 / 3;
    caja(x - 0.04, x + 0.04, 0, 2.16, 2.91, 3.0, 'metal', 0x1d1918);
  }
  for (let k = 1; k < 8; k++) {
    caja(4.3, 12.5, k * 0.27, k * 0.27 + 0.025, 2.945, 3.0, 'metal', 0x3a3230);
  }

  // ---------- Small square windows on the right wall ----------
  for (let i = 0; i < 4; i++) {
    const y = 3.6 + i * paso;
    ventana('frente', 11.55, 12.35, y, y + 0.82, 3.0, {vidrio: GL, marco: DK, grosor: 0.07, nx: 2, ny: 1});
    caja(11.48, 12.42, y - 0.08, y, 2.88, 3.0, C, 0x77716b);
  }
  // security camera
  caja(12.95, 13.2, 3.55, 3.65, 2.7, 3.0, 'metal', DK);

  // ---------- Set-back penthouse and terrace ----------
  caja(3.75, 13.4, 14.0, 16.2, 4.6, 9.0, C, W);
  caja(3.75, 13.4, 16.05, 16.4, 4.35, 4.7, C, W2);
  ventana('frente', 4.4, 7.4, 14.1, 15.9, 4.6, {vidrio: 0x7d8786, marco: 0xd0d0cc, nx: 3, ny: 1});
  ventana('frente', 8.0, 10.4, 14.1, 15.9, 4.6, {vidrio: 0x7d8786, marco: 0xd0d0cc, nx: 2, ny: 1});
  ventana('frente', 11.2, 12.8, 14.1, 15.9, 4.6, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  caja(7.6, 7.8, 14.0, 16.1, 3.7, 4.6, C, W);
  caja(10.7, 10.9, 14.0, 16.1, 3.5, 4.6, C, W);
  baranda('frente', 3.4, 10.45, 14.1, 0.14, {alto: 0.5, color: 0x5a5856, cada: 1.2});
  baranda('der', 0.14, 3.0, 14.1, 10.42, {alto: 0.5, color: 0x5a5856, cada: 1.2});
  baranda('izq', 0.14, 3.0, 14.1, 3.43, {alto: 0.5, color: 0x5a5856, cada: 1.2});
  baranda('frente', 10.5, 13.35, 14.0, 3.08, {alto: 0.6, color: 0x5a5856, cada: 1.0});

  // ---------- Clay tile roof ----------
  const yr = 19.4, ye = 16.35;
  cuad([3.75, ye, 4.6], [13.4, ye, 4.6], [13.4, yr, 9.0], [3.75, yr, 9.0], 'ladrillo', TE);
  cuad([3.5, 16.2, 13.5], [11.2, 16.2, 13.5], [11.2, yr, 9.0], [3.5, yr, 9.0], 'ladrillo', TE);
  // gable closures
  cuad([13.4, 16.2, 4.6], [13.4, 16.2, 9.0], [13.4, yr, 9.0], [13.4, ye, 4.6], C, W);
  cuad([11.2, 16.2, 9.0], [11.2, 16.2, 13.5], [11.2, 16.2, 13.5], [11.2, yr, 9.0], C, W);
  cuad([3.5, 16.2, 9.0], [3.5, 16.2, 13.5], [3.5, 16.2, 13.5], [3.5, yr, 9.0], C, W);
  pano('fondo', 11.2, 13.4, 16.2, yr, 9.0, C, W);
  caja(3.75, 13.4, yr - 0.08, yr + 0.08, 8.88, 9.0, 'ladrillo', 0x9c5236);

  // left side wall rising with the roof slope
  const g0 = 14.9, g1 = 19.7;
  for (const x of [3.5, 3.78]) {
    cuad([x, 14.0, 3.0], [x, 14.0, 9.0], [x, g1, 9.0], [x, g0, 3.0], C, W);
  }
  cuad([3.5, g0, 3.0], [3.78, g0, 3.0], [3.78, g1, 9.0], [3.5, g1, 9.0], C, W);
  pano('frente', 3.5, 3.78, 14.0, g0, 3.0, C, W);

  // stair tower by the left wall and chimneys
  caja(3.5, 4.9, 16.0, 20.4, 8.9, 11.2, C, W);
  caja(3.5, 4.9, 20.4, 20.5, 8.9, 11.2, C, W2);
  caja(8.7, 10.0, 16.2, 19.6, 6.2, 7.5, C, W2);
  caja(8.6, 10.1, 19.6, 19.75, 6.1, 7.6, C, 0xa8a49c);
  caja(5.9, 6.7, 16.2, 19.3, 6.8, 7.6, C, W);

  // ---------- Left side: vertical windows ----------
  for (let i = 0; i < 5; i++) {
    const y = 3.2 + i * paso;
    if (i < 4) {
      ventana('izq', 4.6, 5.5, y, y + 1.5, 3.5, {vidrio: GL, marco: DK, nx: 1, ny: 2});
      ventana('izq', 10.3, 11.2, y, y + 1.3, 2.7, {vidrio: GL, marco: DK, nx: 1, ny: 2});
      ventana('frente', 0.9, 1.9, y + 0.2, y + 1.2, 12.3, {vidrio: GL, marco: DK, nx: 2, ny: 1});
    }
    ventana('izq', 7.3, 8.0, y, y + 1.4, 3.5, {vidrio: GL, marco: DK, nx: 1, ny: 2});
  }
  // side entrance
  pano('izq', 6.9, 8.4, 0.02, 2.3, 3.47, 'metal', GAR);
  caja(3.42, 3.5, 2.3, 2.42, 6.8, 8.5, 'metal', DK);

  // ---------- Light well on the right ----------
  for (let i = 0; i < 5; i++) {
    const y = 0.9 + i * paso;
    ventana('der', 10.3, 12.3, y, y + 1.3, 11.2, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  }

  // ---------- Rear volume ----------
  rejilla(0.6, 12.9, 0.3, 13.8, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.7, y1 - 0.4, 24.9, {vidrio: 0x4a5557, marco: DK, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  for (let i = 0; i < 5; i++) {
    const y = 0.9 + i * paso;
    for (const z of [15.2, 18.6, 22.0]) {
      ventana('izq', z, z + 1.3, y, y + 1.3, 0.1, {vidrio: GL, marco: DK, nx: 2, ny: 1});
    }
  }
  // rear roof parapet
  caja(0.1, 13.4, 14.0, 14.6, 24.7, 24.9, C, W2);
  caja(0.1, 0.3, 14.0, 14.6, 12.3, 24.7, C, W2);
  caja(13.2, 13.4, 14.0, 14.6, 13.6, 24.7, C, W2);
  caja(0.3, 3.5, 14.0, 14.6, 12.3, 12.5, C, W2);
  techo(0.3, 13.2, 13.6, 24.7, 14.02, C, 0x8f8b84);
  caja(5.2, 8.2, 14.0, 16.0, 17.0, 20.0, C, W2);
}
