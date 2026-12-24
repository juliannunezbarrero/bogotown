export const medidas = { ancho: 8.0, fondo: 11.8, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, CREMA = 0xe4dcc3, NEGRO = 0x24221f, MADERA = 0x4a3527;
  const VID = 0x59646a, CORTINA = 0xb9bcb8;
  const TEJAS = [0xa4735a, 0x93644d, 0xb08468, 0x9c6e52, 0x87604c];

  // Clay tile slope: ridged columns running from (ya, za) to (yb, zb)
  function teja(x0, x1, ya, za, yb, zb, alto) {
    const n = Math.max(1, Math.round((x1 - x0) / 0.24));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      const c = TEJAS[(i * 3 + (i % 4)) % TEJAS.length];
      cuad([a, ya, za], [m, ya + alto, za], [m, yb + alto, zb], [a, yb, zb], 'liso', c);
      cuad([m, ya + alto, za], [b, ya, za], [b, yb, zb], [m, yb + alto, zb], 'liso', c);
    }
  }

  // ---------- Volumes ----------
  caja(0.05, 7.7, 0, 2.9, 0.15, 8.0, 'concreto', BLANCO);    // ground floor
  caja(0.05, 5.2, 2.9, 5.2, 0.9, 8.0, 'concreto', BLANCO);   // upper floor, left
  caja(5.2, 7.7, 2.9, 4.9, 1.9, 8.0, 'concreto', BLANCO);    // upper floor, recessed right
  caja(0.05, 6.9, 0, 3.85, 8.0, 11.6, 'concreto', BLANCO);   // rear wing

  // Cream party wall on the left side
  pano('izq', 0.15, 8.0, 0, 2.9, 0.035, 'concreto', CREMA);
  pano('izq', 0.9, 8.0, 2.9, 5.2, 0.035, 'concreto', CREMA);
  pano('izq', 8.0, 11.6, 0, 3.85, 0.035, 'concreto', CREMA);

  // Gables
  cuad([0.035, 5.2, 0.9], [0.035, 5.28, 0.9], [0.035, 7.47, 5], [0.035, 5.2, 8.0], 'concreto', CREMA);
  cuad([5.2, 5.2, 0.9], [5.2, 5.28, 0.9], [5.2, 7.47, 5], [5.2, 5.2, 8.0], 'concreto', BLANCO);
  cuad([7.7, 4.9, 1.9], [7.7, 5.43, 1.9], [7.7, 7.12, 5], [7.7, 4.9, 8.0], 'concreto', BLANCO);
  pano('frente', 0.05, 5.2, 5.2, 5.29, 0.9, 'concreto', BLANCO);
  pano('frente', 5.2, 7.7, 4.9, 5.43, 1.9, 'concreto', BLANCO);
  cuad([0.035, 3.85, 8.0], [0.035, 4.68, 8.0], [0.035, 3.88, 11.6], [0.035, 3.85, 11.6], 'concreto', CREMA);
  cuad([6.9, 3.85, 8.0], [6.9, 4.68, 8.0], [6.9, 3.88, 11.6], [6.9, 3.85, 11.6], 'concreto', BLANCO);

  // ---------- Tile roofs ----------
  teja(0.0, 5.3, 5.2, 0.7, 7.5, 5.0, 0.07);
  teja(0.0, 5.3, 5.2, 8.1, 7.5, 5.0, 0.07);
  teja(5.2, 7.9, 4.9, 0.9, 7.15, 5.0, 0.07);
  teja(5.2, 7.9, 4.9, 8.1, 7.15, 5.0, 0.07);
  teja(0.0, 6.98, 4.7, 8.0, 3.88, 11.68, 0.07);
  // Ridge caps
  caja(0.0, 5.3, 7.44, 7.62, 4.9, 5.1, 'liso', 0x9a6a50);
  caja(5.2, 7.9, 7.09, 7.27, 4.9, 5.1, 'liso', 0x9a6a50);
  // Eave boards
  caja(0.02, 5.2, 5.1, 5.2, 0.76, 0.92, 'liso', MADERA);
  caja(5.2, 7.75, 4.8, 4.92, 0.98, 1.1, 'liso', MADERA);
  // Verge tiles along the right gable
  cuad([7.9, 4.8, 0.9], [7.9, 4.95, 0.9], [7.9, 7.2, 5], [7.9, 7.05, 5], 'liso', 0x8a5f4a);
  cuad([7.9, 4.8, 8.1], [7.9, 4.95, 8.1], [7.9, 7.2, 5], [7.9, 7.05, 5], 'liso', 0x8a5f4a);
  // Chimney
  caja(1.7, 2.3, 6.0, 7.78, 5.7, 6.2, 'concreto', BLANCO);
  caja(1.62, 2.38, 7.78, 7.9, 5.62, 6.28, 'liso', 0x9a6a50);

  // ---------- Front: upper floor, four windows ----------
  rejilla(0.2, 5.1, 3.6, 4.85, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: NEGRO, grosor: 0.07, nx: 2, ny: 1});
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.1, y0, 0.78, 0.92, 'liso', BLANCO);
    if (i === 0 || i === 2) {
      aviso('frente', a0 + 0.1, a1 - 0.1, y0 + 0.2, y1 - 0.2, 0.82, 'VENDE', {fondo: 0x2f73b5, tinta: 0xffffff});
    }
  }, {margenX: 0.17, margenY: 0});

  // Tile skirt over the projecting ground floor
  teja(0.0, 5.2, 2.84, -0.15, 3.25, 0.9, 0.06);
  cuad([0.035, 2.85, 0.15], [0.035, 2.96, 0.15], [0.035, 3.25, 0.9], [0.035, 2.85, 0.9], 'concreto', CREMA);
  cuad([5.2, 2.85, 0.15], [5.2, 2.96, 0.15], [5.2, 3.25, 0.9], [5.2, 2.85, 0.9], 'concreto', BLANCO);

  // Recessed balcony on the right
  techo(5.2, 7.7, 0.15, 1.9, 2.92, 'liso', 0x9b7060);
  teja(5.2, 7.85, 2.78, -0.2, 3.0, 0.3, 0.06);
  baranda('frente', 5.25, 7.65, 2.9, 0.4, {alto: 1.0, color: NEGRO, cada: 0.14});
  baranda('der', 0.4, 1.9, 2.9, 7.62, {alto: 1.0, color: NEGRO, cada: 0.14});
  caja(7.5, 7.64, 2.9, 4.95, 1.0, 1.14, 'liso', MADERA);
  caja(5.22, 5.34, 2.9, 4.95, 1.0, 1.14, 'liso', MADERA);
  ventana('frente', 5.45, 6.35, 2.95, 4.75, 1.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 3});
  ventana('frente', 6.6, 7.45, 3.6, 4.75, 1.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // ---------- Front: ground floor ----------
  ventana('frente', 0.6, 2.2, 0.95, 2.3, 0.15, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 2.8, 4.4, 0.95, 2.3, 0.15, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  caja(0.52, 2.28, 0.83, 0.95, 0.03, 0.17, 'liso', BLANCO);
  caja(2.72, 4.48, 0.83, 0.95, 0.03, 0.17, 'liso', BLANCO);
  caja(4.92, 6.08, 0, 2.4, 0.07, 0.17, 'liso', NEGRO);
  caja(5.0, 6.0, 0.05, 2.32, 0.03, 0.1, 'liso', 0x5b3d29);
  caja(5.12, 5.88, 1.3, 2.1, 0.0, 0.05, 'liso', 0x6d4a33);
  caja(5.12, 5.88, 0.25, 1.1, 0.0, 0.05, 'liso', 0x6d4a33);
  ventana('frente', 6.45, 7.35, 0.95, 2.3, 0.15, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});

  // ---------- Right gable: wide window, tiled canopy, white bay sill ----------
  ventana('der', 4.2, 6.9, 3.6, 5.0, 7.7, {vidrio: CORTINA, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 1, ny: 1});
  caja(7.7, 7.8, 3.6, 5.0, 4.72, 4.79, 'liso', NEGRO);
  caja(7.68, 7.94, 3.46, 3.6, 4.1, 7.0, 'liso', BLANCO);
  cuad([7.94, 3.46, 4.1], [7.94, 3.46, 7.0], [7.7, 3.15, 6.7], [7.7, 3.15, 4.4], 'liso', BLANCO);
  caja(7.68, 7.92, 5.04, 5.12, 4.0, 7.1, 'liso', MADERA);
  for (let i = 0; i < 13; i++) {
    const w = 3.2 / 13, a = 3.95 + i * w, m = a + w / 2, b = a + w;
    const c = TEJAS[(i * 2) % TEJAS.length];
    cuad([7.99, 5.1, a], [7.99, 5.17, m], [7.69, 5.35, m], [7.69, 5.28, a], 'liso', c);
    cuad([7.99, 5.17, m], [7.99, 5.1, b], [7.69, 5.28, b], [7.69, 5.35, m], 'liso', c);
  }
  ventana('der', 4.4, 6.6, 0.95, 2.3, 7.7, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  // Downpipe at the back corner
  caja(7.68, 7.78, 0, 4.95, 7.85, 7.95, 'metal', 0xd8d8d4);

  // ---------- Rear wing ----------
  ventana('der', 9.0, 10.6, 1.0, 2.3, 6.9, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 0.8, 2.4, 1.0, 2.3, 11.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 4.6, 6.2, 1.0, 2.3, 11.6, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(3.0, 3.9, 0, 2.15, 11.55, 11.66, 'liso', 0x5b3d29);
}
