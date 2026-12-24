// NOTE: the building is not actually visible in any of the 5 photos: trees and the grass
// mound hide it (only slivers of brick-toned wall show under the canopy in photos 1-2).
// The footprint follows the cadastre. The 3 storeys, height, window rhythm, entrance,
// roof, side/back faces and colours are INFERRED (typical Bogota brick walk-up), not observed.
export const medidas = { ancho: 19.0, fondo: 16.8, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x8f5a42, CONC = 0xb0a797, GLASS = 0x3d4a52, FRAME = 0x2e2e2e;
  const DOOR = 0x3b3029, ROOF = 0x77736b;
  const X0 = 0.1, X1 = 18.8, XA = 4.8, XB = 14.9;
  const ZR = 1.9, ZB = 16.7;
  const FLOORS = 3, H = 2.9, BASE = 0.3, TOP = BASE + FLOORS * H;
  const PAR = TOP + 0.7;

  // Massing: main body plus two front wings around the recessed centre
  caja(X0, X1, 0, TOP, ZR, ZB, 'ladrillo', BRICK);
  caja(X0, XA, 0, TOP, 0, ZR, 'ladrillo', BRICK);
  caja(XB, X1, 0, TOP, 0, ZR, 'ladrillo', BRICK);

  // Concrete plinth and slab bands on the front
  const bands = [[0, BASE]];
  for (let f = 1; f <= FLOORS; f++) bands.push([BASE + f * H - 0.22, BASE + f * H]);
  for (const [b0, b1] of bands) {
    caja(X0, XA, b0, b1, -0.04, 0.1, 'concreto', CONC);
    caja(XB, X1, b0, b1, -0.04, 0.1, 'concreto', CONC);
    caja(XA, XB, b0, b1, ZR - 0.05, ZR + 0.1, 'concreto', CONC);
    pano('izq', 0, ZB, b0, b1, X0 - 0.02, 'concreto', CONC);
    pano('der', 0, ZB, b0, b1, X1 + 0.02, 'concreto', CONC);
    pano('fondo', X0, X1, b0, b1, ZB + 0.02, 'concreto', CONC);
  }

  for (let f = 0; f < FLOORS; f++) {
    const y = BASE + f * H;

    // Front wings: one wide living-room window each
    for (const [a, b] of [[X0 + 0.8, XA - 0.8], [XB + 0.7, X1 - 0.7]]) {
      ventana('frente', a, b, y + 0.75, y + 2.3, 0, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
      caja(a - 0.1, b + 0.1, y + 0.63, y + 0.75, -0.1, 0.05, 'concreto', CONC);
      if (f === 0) baranda('frente', a, b, y + 0.75, -0.08, {alto: 1.5, color: FRAME, cada: 0.16});
    }

    // Recessed centre: windows either side of the stair axis
    for (const [a, b] of [[5.4, 7.9], [11.8, 14.3]]) {
      ventana('frente', a, b, y + 0.85, y + 2.3, ZR, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
      caja(a - 0.08, b + 0.08, y + 0.75, y + 0.85, ZR - 0.1, ZR + 0.05, 'concreto', CONC);
    }
    if (f > 0) {
      ventana('frente', 9.0, 10.7, y + 0.5, y + 2.4, ZR, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 3});
    }

    // Side facades
    for (const [a, b] of [[3.2, 4.6], [7.6, 8.4], [11.6, 13.2]]) {
      ventana('izq', a, b, y + 0.95, y + 2.2, X0, {vidrio: GLASS, marco: FRAME, nx: 2});
      ventana('der', a, b, y + 0.95, y + 2.2, X1, {vidrio: GLASS, marco: FRAME, nx: 2});
    }

    // Back facade
    rejilla(X0 + 0.6, X1 - 0.6, y + 0.9, y + 2.25, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: FRAME, nx: 2});
    }, {margenX: 0.75, margenY: 0});
  }

  // Entrance in the recess
  caja(8.7, 11.0, 0, 0.15, ZR - 0.15, ZR + 0.1, 'concreto', CONC);
  caja(8.75, 10.95, BASE, 2.65, ZR - 0.06, ZR + 0.1, 'concreto', CONC);
  ventana('frente', 8.95, 9.85, BASE, 2.45, ZR - 0.06, {vidrio: GLASS, marco: DOOR, ny: 2});
  ventana('frente', 9.85, 10.75, BASE, 2.45, ZR - 0.06, {vidrio: GLASS, marco: DOOR, ny: 2});
  caja(8.5, 11.2, 2.7, 2.85, ZR - 0.15, ZR + 0.1, 'concreto', CONC);

  // Flat roof and parapet following the recessed outline
  const T = 0.2;
  techo(X0, X1, ZR, ZB, TOP + 0.03, 'concreto', ROOF);
  techo(X0, XA, 0, ZR, TOP + 0.03, 'concreto', ROOF);
  techo(XB, X1, 0, ZR, TOP + 0.03, 'concreto', ROOF);
  const walls = [
    [X0, XA, 0, T], [XB, X1, 0, T],
    [XA - T, XB + T, ZR, ZR + T],
    [XA - T, XA, T, ZR], [XB, XB + T, T, ZR],
    [X0, X0 + T, T, ZB - T], [X1 - T, X1, T, ZB - T],
    [X0, X1, ZB - T, ZB]
  ];
  for (const [a, b, c, d] of walls) {
    caja(a, b, TOP, PAR - 0.1, c, d, 'ladrillo', BRICK);
    caja(a, b, PAR - 0.1, PAR, c, d, 'concreto', CONC);
  }

  // Stair bulkhead and water tank
  caja(8.3, 11.4, TOP, 11.4, 7.0, 11.0, 'ladrillo', BRICK);
  caja(8.15, 11.55, 11.4, 11.6, 6.85, 11.15, 'concreto', CONC);
  pano('frente', 9.4, 10.3, TOP + 0.05, TOP + 2.0, 6.97, 'metal', 0x55585a);
  caja(13.0, 14.6, TOP, TOP + 0.3, 9.0, 10.6, 'concreto', CONC);
  caja(13.15, 14.45, TOP + 0.3, TOP + 1.5, 9.15, 10.45, 'liso', 0x3a3f45);
}
