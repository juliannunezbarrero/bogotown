export const medidas = { ancho: 10.2, fondo: 13.7, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 13.7;
  const BLANCO = 0xe6e4de, CREMA = 0xd9c79c, CREMA2 = 0xc9b585, MARCO = 0xeeeae0;
  const VID = 0x3d474d, GRIS = 0x8d8b86, MADERA = 0x6d4a30;
  const R = 1.1;   // ground floor setback under the upper storey
  const M = 0.6;   // depth of the recessed middle bay

  // ---------- massing ----------
  caja(0, W, 0, 2.75, R, D, 'liso', CREMA);
  caja(0, W, 2.65, 6.0, M, D, 'liso', BLANCO);
  caja(0, 3.75, 2.9, 5.75, 0, M, 'liso', BLANCO);
  caja(6.3, W, 2.9, 5.75, 0, M, 'liso', BLANCO);

  // slab band between storeys and its soffit
  caja(0, W, 2.62, 2.98, -0.22, R, 'liso', CREMA);
  cuad([0, 2.615, -0.22], [W, 2.615, -0.22], [W, 2.615, R], [0, 2.615, R], 'liso', BLANCO);
  caja(0, W, 2.98, 3.04, -0.27, M, 'liso', CREMA2);

  // roof eave / fascia and its soffit
  caja(0, W, 5.7, 6.15, -0.4, M + 0.1, 'liso', CREMA);
  cuad([0, 5.695, -0.4], [W, 5.695, -0.4], [W, 5.695, M], [0, 5.695, M], 'liso', BLANCO);
  caja(0, W, 6.15, 6.22, -0.45, M + 0.1, 'liso', CREMA2);

  // ---------- upper floor windows ----------
  function reja(a0, a1, y0, y1, z, n) {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z - 0.09, z, 'metal', MARCO);
    }
    for (let j = 1; j < 4; j++) {
      const y = y0 + (y1 - y0) * j / 4;
      caja(a0, a1, y - 0.012, y + 0.012, z - 0.095, z, 'metal', MARCO);
    }
  }
  function marcoCrema(a0, a1, y0, y1, z) {
    const g = 0.14, s = 0.16;
    caja(a0 - g, a0, y0 - g, y1 + g, z - s, z, 'liso', CREMA);
    caja(a1, a1 + g, y0 - g, y1 + g, z - s, z, 'liso', CREMA);
    caja(a0, a1, y1, y1 + g, z - s, z, 'liso', CREMA);
    caja(a0 - g, a1 + g, y0 - g, y0, z - s - 0.06, z, 'liso', CREMA);
  }
  const altas = [[1.05, 3.05], [7.2, 9.3]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 3.75, 5.45, 0, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    reja(a, b, 3.75, 5.45, 0, 9);
    marcoCrema(a, b, 3.75, 5.45, 0);
    pano('frente', a - 0.14, b + 0.14, 3.04, 3.6, -0.015, 'liso', CREMA);
  }

  // recessed middle bay with planter
  ventana('frente', 4.25, 5.8, 3.75, 5.45, M, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  reja(4.25, 5.8, 3.75, 5.45, M, 7);
  caja(4.05, 6.0, 3.04, 3.42, -0.12, M, 'liso', BLANCO);
  caja(3.97, 6.08, 3.42, 3.52, -0.2, M, 'liso', MARCO);
  techo(4.15, 5.9, -0.05, M - 0.03, 3.53, 'liso', 0x5a5145);

  // ---------- ground floor ----------
  // pillars and side walls carrying the overhang
  caja(0, 0.22, 0, 2.65, 0, R, 'liso', CREMA);
  caja(W - 0.22, W, 0, 2.65, 0, R, 'liso', CREMA);
  caja(3.75, 4.15, 0, 2.65, 0.05, R, 'liso', CREMA);
  // stone plinth
  caja(0.22, 3.75, 0, 0.45, R - 0.05, R, 'concreto', 0xb8aa8c);
  caja(6.25, 7.9, 0, 0.45, R - 0.05, R, 'concreto', 0xb8aa8c);

  // left wide window with white grille
  ventana('frente', 0.65, 3.4, 0.8, 2.35, R, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  reja(0.65, 3.4, 0.8, 2.35, R, 12);
  // entrance door
  caja(4.45, 5.85, 0, 0.12, R - 0.35, R, 'concreto', GRIS);
  pano('frente', 4.6, 5.5, 0.12, 2.3, R - 0.02, 'liso', MADERA);
  caja(4.5, 4.6, 0.12, 2.4, R - 0.07, R, 'liso', MARCO);
  caja(5.5, 5.6, 0.12, 2.4, R - 0.07, R, 'liso', MARCO);
  caja(4.6, 5.5, 2.3, 2.4, R - 0.07, R, 'liso', MARCO);
  ventana('frente', 4.75, 5.35, 1.2, 2.1, R - 0.02, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2, ny: 3 });
  caja(5.36, 5.42, 0.95, 1.1, R - 0.08, R, 'metal', 0xb8b0a0);
  // middle-right window
  ventana('frente', 6.35, 7.8, 0.8, 2.35, R, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  reja(6.35, 7.8, 0.8, 2.35, R, 8);
  // right glazed door with ornamental white ironwork
  ventana('frente', 8.2, 9.8, 0.08, 2.4, R, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  reja(8.2, 9.8, 0.08, 2.4, R, 8);
  rejilla(8.28, 9.72, 0.2, 2.3, 4, 5, (a0, a1, y0, y1) => {
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2, z = R - 0.07, t = 0.025;
    cuad([a0, cy - t, z], [cx, y1 - t, z], [cx, y1 + t, z], [a0, cy + t, z], 'metal', MARCO);
    cuad([cx, y1 - t, z], [a1, cy - t, z], [a1, cy + t, z], [cx, y1 + t, z], 'metal', MARCO);
    cuad([a0, cy - t, z], [cx, y0 - t, z], [cx, y0 + t, z], [a0, cy + t, z], 'metal', MARCO);
    cuad([cx, y0 - t, z], [a1, cy - t, z], [a1, cy + t, z], [cx, y0 + t, z], 'metal', MARCO);
  });
  // small white and red notice on the slab band (lettering not legible)
  caja(5.9, 7.1, 2.64, 2.96, -0.26, -0.22, 'liso', 0xf2f0ec);
  pano('frente', 5.95, 7.05, 2.69, 2.79, -0.265, 'liso', 0xb8322c);

  // ---------- roof ----------
  techo(0.15, W - 0.15, M + 0.1, D - 0.15, 6.01, 'concreto', 0x9a958c);
  caja(0, 0.15, 6.0, 6.18, M + 0.1, D, 'liso', BLANCO);
  caja(W - 0.15, W, 6.0, 6.18, M + 0.1, D, 'liso', BLANCO);
  caja(0.15, W - 0.15, 6.0, 6.18, D - 0.15, D, 'liso', BLANCO);
  // stair skylight and water tank, set back out of street view
  caja(4.2, 6.0, 6.0, 6.3, 6.4, 8.4, 'liso', BLANCO);
  inclinado(4.2, 6.0, 6.31, 6.4, 6.6, 7.4, 'vidrio', 0x74858c);
  inclinado(4.2, 6.0, 6.6, 7.4, 6.31, 8.4, 'vidrio', 0x74858c);
  cuad([4.2, 6.3, 6.4], [4.2, 6.3, 8.4], [4.2, 6.6, 7.4], [4.2, 6.6, 7.4], 'liso', BLANCO);
  cuad([6.0, 6.3, 6.4], [6.0, 6.3, 8.4], [6.0, 6.6, 7.4], [6.0, 6.6, 7.4], 'liso', BLANCO);
  caja(7.7, 8.9, 6.0, 6.9, 10.6, 11.8, 'liso', 0x77797a);

  // ---------- back ----------
  caja(0, W, 2.65, 2.85, D - 0.04, D, 'liso', CREMA2);
  for (const [a, b] of [[1.0, 2.9], [4.3, 5.9], [7.3, 9.2]]) {
    ventana('fondo', a, b, 3.75, 5.35, D - 0.07, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    pano('fondo', a, b, 3.75, 5.35, D - 0.001, 'vidrio', VID);
  }
  pano('fondo', 1.0, 3.6, 0.8, 2.3, D - 0.001, 'vidrio', VID);
  pano('fondo', 4.6, 5.5, 0, 2.2, D - 0.001, 'liso', MARCO);
  pano('fondo', 6.6, 9.2, 0.1, 2.3, D - 0.001, 'vidrio', VID);
}
