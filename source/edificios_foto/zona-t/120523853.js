export const medidas = { ancho: 5.0, fondo: 13.2, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, BLANCO2 = 0xc9cac8, ROJO = 0xb0303a, ROJO2 = 0x982833;
  const BEIGE = 0xb9a98a, MANCHA = 0x9c8b6e, VID = 0x39424a, MARCO = 0x77797a, OSC = 0x2b2d30;
  const XB = 1.6, XR = 4.96, ZB = 13.1, YB = 8.5;

  // ---- Main volumes ----
  caja(1.8, XR, 0, YB, 0.2, ZB, 'concreto', BEIGE);
  caja(0.04, 1.8, 3.2, YB, 0.9, ZB, 'liso', BLANCO);
  caja(0.04, 1.8, 0, 3.2, 2.1, ZB, 'liso', BLANCO);

  // ---- Wedge under the roof, falling toward the back ----
  // projecting bay
  cuad([XR, YB, 0.2], [XR, YB, ZB], [XR, 8.6, ZB], [XR, 9.5, 0.2], 'concreto', BEIGE);
  cuad([1.8, YB, 0.2], [1.8, YB, ZB], [1.8, 8.6, ZB], [1.8, 9.5, 0.2], 'liso', BLANCO2);
  inclinado(1.8, XR, 9.5, 0.2, 8.6, ZB, 'concreto', 0x8b8780);
  pano('fondo', 1.8, XR, YB, 8.6, ZB, 'concreto', BEIGE);
  // recessed left strip
  pano('frente', 0.04, 1.8, YB, 9.0, 0.9, 'liso', BLANCO);
  cuad([0.04, YB, 0.9], [0.04, YB, ZB], [0.04, 8.55, ZB], [0.04, 9.0, 0.9], 'liso', BLANCO);
  inclinado(0.04, 1.8, 9.0, 0.9, 8.55, ZB, 'concreto', 0x8b8780);
  pano('fondo', 0.04, 1.8, YB, 8.55, ZB, 'liso', BLANCO);
  caja(0, 1.6, 8.95, 9.08, 0.84, 1.05, 'liso', BLANCO2);

  // ---- White frame around the red bay ----
  caja(4.72, 5.0, 0, 9.65, 0, 0.5, 'liso', BLANCO);
  caja(XB, 1.8, 0, 9.6, 0, 0.92, 'liso', BLANCO);
  caja(XB, 5.0, 9.6, 9.7, 0, 0.5, 'liso', BLANCO2);

  // ---- Red spandrels ----
  caja(1.8, 4.72, 0, 0.5, 0.02, 0.2, 'liso', BLANCO2);
  caja(1.8, 4.72, 0.5, 1.4, 0.02, 0.2, 'liso', ROJO2);
  caja(1.8, 4.72, 3.3, 4.3, 0.02, 0.2, 'liso', ROJO);
  caja(1.8, 4.72, 6.25, 7.15, 0.02, 0.2, 'liso', ROJO);
  caja(1.8, 4.72, 8.85, 9.6, 0.02, 0.2, 'liso', ROJO);
  // pale sills
  for (const y of [1.4, 4.3, 7.15]) caja(1.8, 4.72, y, y + 0.09, 0, 0.2, 'liso', BLANCO2);

  // ---- Large bay windows, set back behind the bands ----
  ventana('frente', 1.8, 4.72, 1.49, 3.3, 0.2, {vidrio: 0x9aa6ac, marco: BLANCO2, grosor: 0.07, nx: 2, ny: 1});
  for (const [y0, y1] of [[4.39, 6.25], [7.24, 8.85]]) {
    ventana('frente', 1.8, 4.72, y0, y1, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.07});
    caja(1.8, 4.72, y0 + 0.38, y0 + 0.45, 0.12, 0.2, 'metal', BLANCO2);
    caja(4.02, 4.08, y0, y1, 0.13, 0.2, 'metal', MARCO);
    caja(2.72, 2.76, y0, y0 + 0.4, 0.14, 0.2, 'metal', MARCO);
  }

  // ---- Recessed strip: tall windows on the upper floors ----
  ventana('frente', 0.3, 1.52, 4.1, 6.1, 0.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 0.3, 1.52, 6.85, 8.6, 0.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.24, 1.58, 4.0, 4.1, 0.8, 0.9, 'liso', BLANCO2);
  caja(0.24, 1.58, 6.75, 6.85, 0.8, 0.9, 'liso', BLANCO2);

  // ---- Entrance porch: steps, side walls, door, canopy ----
  caja(0.04, 0.2, 0, 3.2, 0.9, 2.1, 'liso', BLANCO);
  caja(1.6, 1.8, 0, 3.2, 0.92, 2.1, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) {
    caja(0.2, 1.6, 0, 0.16 * (i + 1), 0.1 + i * 0.27, i === 4 ? 2.1 : 0.1 + (i + 1) * 0.27, 'concreto', 0xc4c2bc);
  }
  caja(0.04, 0.2, 0, 1.0, 0.1, 0.9, 'liso', BLANCO);
  caja(0.45, 1.4, 0.8, 2.85, 2.03, 2.1, 'metal', 0x54483f);
  ventana('frente', 0.55, 0.88, 1.7, 2.7, 2.03, {vidrio: VID, marco: OSC, grosor: 0.04, saliente: 0.03});
  caja(1.24, 1.28, 1.6, 2.0, 1.97, 2.03, 'metal', 0xb5b5b5);
  caja(0.04, 1.6, 3.2, 3.3, 0.15, 0.95, 'metal', OSC);
  caja(0.04, 1.6, 3.3, 3.36, 0.11, 0.2, 'metal', 0x55585b);

  // ---- Right party wall: weathered plaster and copings ----
  const manchas = [
    [0.9, 2.6, 7.7, 8.25], [2.9, 4.1, 6.7, 7.5], [4.8, 7.0, 7.6, 8.1],
    [7.6, 8.8, 6.6, 7.6], [9.4, 11.8, 7.4, 7.9]
  ];
  for (const [a, b, c, d] of manchas) pano('der', a, b, c, d, 4.975, 'concreto', MANCHA);
  // sloping coping along the party wall
  cuad([4.8, 9.52, 0.5], [5.0, 9.52, 0.5], [5.0, 8.64, ZB], [4.8, 8.64, ZB], 'liso', 0x6f6a62);
  cuad([5.0, 9.36, 0.5], [5.0, 9.52, 0.5], [5.0, 8.64, ZB], [5.0, 8.48, ZB], 'liso', 0x85796a);
  cuad([4.8, 9.52, 0.5], [4.8, 9.4, 0.5], [4.8, 8.55, ZB], [4.8, 8.64, ZB], 'liso', 0x85796a);

  // ---- Back facade ----
  for (const y of [4.2, 6.9]) {
    ventana('fondo', 0.5, 1.6, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 2.4, 4.4, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 2.4, 4.4, 1.1, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.6, 1.5, 0, 2.1, ZB, 13.16, 'metal', 0x5d5a55);
}
