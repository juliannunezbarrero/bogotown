export const medidas = { ancho: 9.3, fondo: 9.4, alto: 4.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4df, GR = 0xb9bbba, AZ = 0x6fa3d6, OSC = 0x34383c, ZOC = 0x8b8f92, LAM = 0xc3c8cb;

  // floor slab (follows the slightly oblique front)
  caja(0, 9.3, 0, 0.06, 0.32, 7.6, 'concreto', 0x99968e);

  // left office volume
  caja(0, 3.6, 0, 3.0, 1.7, 5.6, 'liso', BL);
  // rear volume, full width
  caja(0, 9.3, 0, 3.2, 5.5, 7.65, 'liso', BL);
  // oblique back
  cuad([0, 0, 7.7], [9.3, 0, 9.4], [9.3, 3.25, 9.4], [0, 3.25, 7.7], 'liso', 0xcfcec8);
  pano('der', 7.6, 9.4, 0, 3.25, 9.3, 'liso', BL);
  pano('izq', 7.6, 7.7, 0, 3.25, 0, 'liso', BL);
  cuad([0, 3.25, 5.5], [9.3, 3.25, 5.5], [9.3, 3.25, 9.4], [0, 3.25, 7.7], 'metal', 0xa4a9ab);
  pano('frente', 0, 9.3, 3.0, 3.25, 5.49, 'liso', BL);
  // roof sheet ribs
  for (let i = 1; i < 12; i++) {
    const x = i * 0.775;
    caja(x - 0.03, x + 0.03, 3.2, 3.3, 5.6, 7.65 + 1.6 * x / 9.3, 'metal', 0x8f9598);
  }

  // office front: dark doorway, narrow glazed door, window
  pano('frente', 0, 3.6, 0.06, 0.4, 1.68, 'liso', ZOC);
  ventana('frente', 0.25, 1.25, 0.06, 2.45, 1.67, {vidrio: 0x25292d, marco: 0x73787b, nx: 2, ny: 1});
  ventana('frente', 1.6, 2.5, 0.06, 2.45, 1.67, {vidrio: 0x6d7a82, marco: 0xf0f0ec, nx: 1, ny: 2});
  ventana('frente', 2.75, 3.4, 1.0, 2.3, 1.67, {vidrio: 0x46525a, marco: 0xf0f0ec, nx: 1, ny: 2});
  // office side facing the car bay
  pano('der', 1.7, 5.5, 0.06, 0.9, 3.62, 'liso', GR);
  ventana('der', 2.3, 4.3, 1.1, 2.3, 3.62, {vidrio: 0x46525a, marco: 0xf0f0ec, nx: 3});

  // rear wall of the open car bay
  pano('frente', 3.62, 9.3, 0.06, 0.8, 5.47, 'liso', GR);
  ventana('frente', 4.2, 5.1, 0.06, 2.2, 5.47, {vidrio: OSC, marco: 0x8a8f92});
  ventana('frente', 6.0, 8.4, 1.3, 2.3, 5.47, {vidrio: 0x55636c, marco: 0xf0f0ec, nx: 4});
  for (let i = 0; i < 3; i++) {
    const x = 3.7 + i * 1.85;
    caja(x, x + 0.14, 0, 3.0, 5.36, 5.5, 'liso', 0xf0f0ec);
  }

  // canopy over the office front and the car bay
  caja(0, 9.3, 3.0, 3.1, 0.4, 5.6, 'metal', LAM);
  caja(0, 9.3, 2.98, 3.24, 0.32, 0.42, 'liso', AZ);
  caja(9.2, 9.3, 2.98, 3.24, 0.4, 5.5, 'liso', AZ);
  caja(0, 0.1, 2.98, 3.24, 0.4, 5.5, 'liso', AZ);
  pano('frente', 0, 9.3, 3.17, 3.24, 0.31, 'liso', 0xdfe8ee);
  // white steel beams below the sheet
  caja(0.1, 9.2, 2.82, 3.0, 0.5, 0.62, 'metal', 0xeeeeea);
  caja(3.6, 9.2, 2.82, 3.0, 3.0, 3.12, 'metal', 0xeeeeea);
  for (let i = 0; i < 4; i++) {
    const x = 3.75 + i * 1.77;
    caja(x, x + 0.1, 2.86, 3.0, 0.55, 5.5, 'metal', 0xe2e4e3);
  }
  // corrugation on the canopy
  for (let i = 1; i < 18; i++) {
    const x = i * 0.515;
    caja(x - 0.025, x + 0.025, 3.09, 3.14, 0.42, 5.5, 'metal', 0xaab0b3);
  }
  // front posts
  const postes = [0.12, 3.6, 9.0];
  for (const x of postes) {
    caja(x, x + 0.2, 0, 2.9, 0.46, 0.66, 'liso', 0xf0f0ec);
    caja(x - 0.05, x + 0.25, 0, 0.12, 0.4, 0.72, 'concreto', 0x9b9b96);
  }
  caja(9.05, 9.2, 0, 2.9, 3.0, 3.15, 'liso', 0xf0f0ec);

  // yellow painted sign rising above the canopy
  caja(3.7, 8.7, 3.15, 4.4, 5.5, 5.62, 'liso', 0xe3cf3a);
  aviso('frente', 4.7, 8.6, 3.4, 4.3, 5.47, 'AUTOLAVADO', {fondo: 0xe8d43c, tinta: 0x2459a0});
  pano('frente', 3.75, 4.6, 3.4, 4.3, 5.47, 'liso', 0x3f86b8);
  pano('frente', 3.9, 4.45, 3.6, 4.05, 5.45, 'liso', 0xf0eee0);
  pano('frente', 3.7, 8.7, 3.25, 3.36, 5.47, 'liso', 0x4b9a5a);
  for (let i = 0; i < 3; i++) {
    const x = 4.1 + i * 2.0;
    caja(x, x + 0.08, 3.2, 4.2, 5.6, 5.72, 'metal', 0x7d8285);
  }

  // plausible rear openings, on the straight left party wall and right side
  ventana('der', 6.4, 7.4, 1.7, 2.4, 9.24, {vidrio: 0x46525a, marco: 0xe8e8e4, saliente: 0.05, nx: 2});

  // downpipe beside the office
  caja(3.45, 3.55, 0, 3.0, 1.6, 1.7, 'metal', 0xd5d7d6);
}
