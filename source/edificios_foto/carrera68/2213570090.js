export const medidas = { ancho: 13.9, fondo: 8.3, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdedcd3, VERDE = 0x9db98a, GRIS = 0x8f8d86, OSC = 0x2c2b2b;
  const VID = 0x46525a, MARCO = 0xe8e8e2, LAD = 0xa06a50, PERS = 0xa9aaa8;
  const X0 = 0.2, X1 = 11.3, F = 0.1, B = 8.3, R = 9.7, T = 10.1;

  // ---- main volumes (ground floor set back behind piers) ----
  caja(X0, X1, 0, 2.85, 0.5, B, 'liso', BL);
  caja(X0, X1, 2.85, R, F, B, 'liso', BL);

  // oblique wedge on the right, following the lot
  cuad([X1, 0, F], [13.9, 0, B], [13.9, T, B], [X1, T, F], 'ladrillo', LAD);
  cuad([X1, 0, B], [13.9, 0, B], [13.9, T, B], [X1, T, B], 'ladrillo', LAD);
  cuad([X1, R, F], [13.9, R, B], [X1, R, B], [X1, R, 4], 'concreto', GRIS);

  // roof slab finish and parapets
  techo(X0, X1, F, B, R + 0.01, 'concreto', GRIS);
  caja(X0, X1, R, T, F, F + 0.15, 'liso', BL);
  caja(X0, X1, R, T, B - 0.15, B, 'ladrillo', LAD);
  caja(X0, X0 + 0.15, R, T, F + 0.15, B - 0.15, 'ladrillo', LAD);
  caja(X0, X1, T - 0.08, T, F - 0.08, F, 'concreto', 0xb9b6ad);

  // blank party wall on the left, brick back
  pano('izq', F, B, 0, R, X0 - 0.01, 'ladrillo', LAD);
  pano('fondo', X0, X1, 0, R, B - 0.001, 'ladrillo', LAD);

  // ---- upper floors: three bays with green vertical panels ----
  const bays = [[2.35, 4.4], [5.45, 7.5], [8.5, 10.55]];
  const floors = [[4.2, 6.15, 3.05, 6.75], [7.45, 9.2, 6.95, 9.65]];
  floors.forEach(([s, t, lo, hi], k) => {
    bays.forEach(([a, b], i) => {
      // green band above and below each window
      caja(a - 0.05, b + 0.05, t, hi, F - 0.03, F, 'liso', VERDE);
      caja(a - 0.05, b + 0.05, lo, s, F - 0.03, F, 'liso', VERDE);
      ventana('frente', a, b, s, t, F, { vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 3, ny: 2 });
      caja(a - 0.1, b + 0.1, s - 0.08, s, F - 0.13, F, 'concreto', 0xc9c6bd);
      // white security grille
      for (let n = 1; n < 9; n++) {
        const x = a + (b - a) * n / 9;
        caja(x - 0.012, x + 0.012, s, t, F - 0.1, F - 0.07, 'metal', MARCO);
      }
      for (let n = 0; n < 4; n++) {
        const y = s + 0.05 + (t - s - 0.1) * n / 3;
        caja(a, b, y - 0.015, y + 0.015, F - 0.1, F, 'metal', MARCO);
      }
    });
  });
  // slab line between second and third floors
  caja(X0, X1, 6.78, 6.92, F - 0.06, F, 'concreto', 0xc4c1b8);

  // blue and orange sign below the first window
  caja(2.35, 4.6, 3.1, 4.08, F - 0.1, F, 'liso', 0x5f9fc9);
  caja(2.35, 4.6, 3.1, 3.36, F - 0.12, F, 'liso', 0xd9793a);
  caja(2.55, 3.5, 3.55, 3.88, F - 0.12, F, 'liso', 0xe9eef0);

  // ---- concrete canopy over the ground floor ----
  caja(X0, X1, 2.85, 3.02, -0.5, F, 'concreto', 0x9b9992);

  // ---- ground floor: piers and lintel ----
  [[0.2, 2.1], [5.7, 5.95], [7.5, 7.75], [9.3, 9.55], [10.6, 11.3]].forEach(([a, b]) => {
    caja(a, b, 0, 2.85, F, 0.5, 'liso', BL);
    caja(a, b, 0, 0.45, F - 0.03, F, 'concreto', GRIS);
  });
  caja(2.1, 10.6, 2.5, 2.85, F, 0.5, 'liso', BL);

  // open shop on the left
  pano('frente', 2.1, 5.7, 0, 2.5, 0.49, 'liso', OSC);
  ventana('frente', 2.2, 3.35, 0.6, 2.4, 0.48, { vidrio: 0x39434a, marco: 0xb0b0aa, nx: 2 });
  caja(2.2, 3.35, 0, 0.6, 0.38, 0.5, 'liso', 0xa8483a);
  ventana('frente', 4.5, 5.6, 0.6, 2.4, 0.48, { vidrio: 0x39434a, marco: 0xb0b0aa, nx: 2 });
  caja(4.5, 5.6, 0, 0.6, 0.38, 0.5, 'liso', 0xc9c5b8);
  caja(2.15, 5.65, 2.48, 2.83, F - 0.06, F, 'liso', 0xb23a32);
  caja(2.35, 3.7, 2.56, 2.75, F - 0.08, F, 'liso', 0xe8e2d4);

  // rolling shutters
  [[5.95, 7.5], [7.75, 9.3]].forEach(([a, b]) => {
    pano('frente', a, b, 0, 2.5, 0.48, 'metal', PERS);
    for (let y = 0.12; y < 2.4; y += 0.16)
      caja(a, b, y, y + 0.05, 0.44, 0.5, 'metal', 0x8e908f);
    caja(a, b, 2.28, 2.5, 0.3, 0.5, 'metal', 0x9b9d9b);
  });

  // white entrance door with glazed upper half
  caja(9.55, 10.6, 0, 2.5, 0.42, 0.5, 'metal', 0xe2e2dc);
  ventana('frente', 9.72, 10.43, 1.1, 2.3, 0.42, { vidrio: VID, marco: 0xc8c8c2, nx: 2, ny: 2, saliente: 0.04 });
  caja(10.38, 10.44, 0.9, 1.02, 0.36, 0.42, 'metal', 0x4a4a4a);

  // ---- back facade ----
  rejilla(1.0, 10.8, 3.6, 9.4, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B - 0.07, { vidrio: VID, marco: 0xc8c8c2, nx: 2, saliente: 0.06 });
  }, { margenX: 0.9, margenY: 0.7 });
  caja(1.5, 2.5, 0, 2.1, B - 0.06, B, 'metal', 0x6b6f70);

  // ---- rooftop: stair head and water tank ----
  caja(1.2, 3.9, R, 11.75, 5.0, 7.6, 'ladrillo', LAD);
  caja(1.1, 4.0, 11.75, 11.9, 4.9, 7.7, 'concreto', GRIS);
  caja(2.0, 2.85, R, 11.6, 4.95, 5.0, 'metal', 0x6b6f70);
  caja(7.6, 9.0, R, 10.2, 5.6, 7.0, 'concreto', GRIS);
  caja(7.75, 8.85, 10.2, 11.3, 5.75, 6.85, 'liso', 0x2f3438);
}
