export const medidas = { ancho: 7.1, fondo: 17.6, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa0705a, LAD2 = 0x94685a, BANDA = 0xcfc4b2, CREMA = 0xd8d0c0;
  const TEJA = 0x9c5a40, VID = 0x4a5a64, MARCO = 0xe4e0d8, OSC = 0x3a3431, PISO = 0x8d8a84;
  const H = 8.1;

  // Front volume
  caja(0, 7.1, 0, H, 0, 7.6, 'ladrillo', LAD);
  // Connector between the light wells
  caja(1.8, 4.1, 0, 7.8, 7.6, 10.6, 'ladrillo', LAD2);
  caja(0.3, 1.8, 0, 7.8, 7.6, 9.8, 'ladrillo', LAD2);
  // Rear volume with an oblique back wall
  const HB = 7.8;
  caja(1.8, 7.1, 0, HB, 10.6, 16.4, 'ladrillo', LAD2);
  cuad([7.1, 0, 17.55], [1.8, 0, 16.4], [1.8, HB, 16.4], [7.1, HB, 17.55], 'ladrillo', LAD2);
  cuad([7.1, 0, 16.4], [7.1, 0, 17.55], [7.1, HB, 17.55], [7.1, HB, 16.4], 'ladrillo', LAD2);
  cuad([1.8, HB, 16.4], [7.1, HB, 16.4], [7.1, HB, 17.55], [1.81, HB, 16.41], 'concreto', PISO);
  // Low patio walls
  caja(0, 0.15, 0, 2.6, 7.6, 15.8, 'ladrillo', LAD2);
  caja(6.95, 7.1, 0, 2.6, 7.6, 10.6, 'ladrillo', LAD2);

  // Facade: plinth and slab bands
  caja(0, 0.45, 0, 0.45, -0.05, 0, 'concreto', 0x8f8880);
  caja(3.55, 3.95, 0, 0.45, -0.05, 0, 'concreto', 0x8f8880);
  caja(5.1, 7.1, 0, 0.45, -0.05, 0, 'concreto', 0x8f8880);
  caja(0, 7.1, 2.65, 2.9, -0.12, 0, 'concreto', BANDA);
  caja(0, 7.1, 5.3, 5.5, -0.08, 0, 'concreto', BANDA);
  // Fine horizontal joints in the brickwork
  for (const y of [3.2, 4.95, 5.8, 7.6]) {
    pano('frente', 0, 7.1, y, y + 0.05, -0.012, 'liso', 0x7d5545);
  }

  // Ground floor: garage, entrance and window
  caja(0.45, 3.55, 0, 2.45, -0.04, 0, 'metal', 0x6b5a4c);
  for (let i = 1; i < 10; i++) {
    const x = 0.45 + i * 0.31;
    caja(x - 0.015, x + 0.015, 0.05, 2.4, -0.065, -0.04, 'metal', OSC);
  }
  caja(0.45, 3.55, 1.95, 2.0, -0.07, -0.04, 'metal', OSC);
  caja(3.95, 5.1, 0, 2.45, -0.03, 0, 'liso', MARCO);
  caja(4.03, 4.75, 0, 2.1, -0.07, -0.03, 'liso', 0x5b3b28);
  ventana('frente', 4.79, 5.05, 0.1, 2.1, -0.03, {vidrio: VID, marco: MARCO, grosor: 0.04});
  ventana('frente', 4.03, 5.05, 2.14, 2.42, -0.03, {vidrio: VID, marco: MARCO, grosor: 0.04});
  caja(4.62, 4.68, 0.95, 1.15, -0.11, -0.07, 'metal', 0xc0b8a8);
  ventana('frente', 5.4, 6.75, 0.95, 2.35, 0, {vidrio: VID, marco: MARCO, nx: 2});
  caja(5.3, 6.85, 0.83, 0.95, -0.12, 0, 'concreto', BANDA);
  for (let i = 0; i < 9; i++) {
    const x = 5.44 + i * 0.158;
    caja(x - 0.01, x + 0.01, 0.95, 2.35, -0.1, -0.05, 'metal', OSC);
  }
  // Entrance canopy
  caja(3.8, 5.25, 2.5, 2.65, -0.7, 0, 'concreto', BANDA);

  // Upper floors
  for (const y of [2.9, 5.5]) {
    ventana('frente', 0.55, 3.35, y + 0.75, y + 2.0, 0, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('frente', 4.15, 6.55, y + 0.75, y + 2.0, 0, {vidrio: VID, marco: MARCO, nx: 3});
    caja(0.45, 3.45, y + 0.63, y + 0.75, -0.13, 0, 'concreto', BANDA);
    caja(4.05, 6.65, y + 0.63, y + 0.75, -0.13, 0, 'concreto', BANDA);
    caja(0.45, 3.45, y + 2.0, y + 2.1, -0.09, 0, 'concreto', BANDA);
    caja(4.05, 6.65, y + 2.0, y + 2.1, -0.09, 0, 'concreto', BANDA);
  }

  // Pitched clay tile roof over the front volume
  const E = 8.22, R = 9.3, ZR = 3.7;
  caja(0, 7.1, H, E, -0.4, 7.6, 'liso', CREMA);
  inclinado(0, 7.1, E, -0.4, R, ZR, 'ladrillo', TEJA);
  cuad([0, E, 7.6], [7.1, E, 7.6], [7.1, R, ZR], [0, R, ZR], 'ladrillo', TEJA);
  for (const x of [0, 7.1]) {
    cuad([x, E, -0.4], [x, E, 7.6], [x, R, ZR + 0.02], [x, R, ZR - 0.02], 'ladrillo', LAD);
  }
  caja(0, 7.1, R - 0.08, R + 0.06, ZR - 0.12, ZR + 0.12, 'liso', 0x87482f);
  // Tile ribs on the street slope
  for (let i = 0; i < 24; i++) {
    const x = 0.1 + i * 0.295;
    cuad([x, E + 0.02, -0.4], [x + 0.07, E + 0.02, -0.4], [x + 0.07, R + 0.02, ZR], [x, R + 0.02, ZR], 'liso', 0x87482f);
  }
  caja(0, 7.1, E - 0.12, E + 0.02, -0.48, -0.4, 'metal', 0x7a746c);
  caja(6.92, 7.02, 0, H, -0.1, 0, 'metal', 0x9a9288);

  // Flat rear roofs with parapets
  techo(1.8, 7.1, 10.6, 16.4, HB + 0.02, 'concreto', PISO);
  caja(1.8, 1.95, HB, HB + 0.4, 10.6, 16.4, 'ladrillo', LAD2);
  caja(6.95, 7.1, HB, HB + 0.4, 10.6, 16.4, 'ladrillo', LAD2);
  caja(4.1, 7.1, HB, HB + 0.4, 10.6, 10.75, 'ladrillo', LAD2);
  cuad([1.8, HB, 16.4], [7.1, HB, 17.55], [7.1, HB + 0.4, 17.55], [1.8, HB + 0.4, 16.4], 'ladrillo', LAD2);
  cuad([7.1, HB, 16.4], [7.1, HB, 17.55], [7.1, HB + 0.4, 17.55], [7.1, HB + 0.4, 16.4], 'ladrillo', LAD2);
  // Water tank on its base
  caja(2.5, 3.9, HB, HB + 0.2, 12.2, 13.6, 'concreto', PISO);
  caja(2.65, 3.75, HB + 0.2, HB + 1.2, 12.35, 13.45, 'liso', 0x4b5052);

  // Light-well and rear windows
  for (let f = 0; f < 3; f++) {
    const y = f * 2.6;
    ventana('fondo', 4.7, 6.4, y + 1.0, y + 2.2, 7.6, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 4.7, 6.4, y + 1.0, y + 2.2, 10.6, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 8.3, 9.9, y + 1.0, y + 2.2, 4.1, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 11.4, 12.8, y + 1.0, y + 2.2, 1.8, {vidrio: VID, marco: MARCO, nx: 2});
    // Glazing parallel to the oblique rear wall
    const zAt = x => 16.4 + (x - 1.8) * 1.15 / 5.3;
    for (const [a, b] of [[2.4, 4.0], [4.8, 6.4]]) {
      cuad([a - 0.07, y + 0.93, zAt(a - 0.07) + 0.015], [b + 0.07, y + 0.93, zAt(b + 0.07) + 0.015],
           [b + 0.07, y + 2.27, zAt(b + 0.07) + 0.015], [a - 0.07, y + 2.27, zAt(a - 0.07) + 0.015], 'liso', MARCO);
      cuad([a, y + 1.0, zAt(a) + 0.03], [b, y + 1.0, zAt(b) + 0.03],
           [b, y + 2.2, zAt(b) + 0.03], [a, y + 2.2, zAt(a) + 0.03], 'vidrio', VID);
    }
  }
}
