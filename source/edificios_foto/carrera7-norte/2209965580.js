export const medidas = { ancho: 6.4, fondo: 7.4, alto: 3.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a29d, JUNTA = 0x74746f, MARCO = 0x2b3335, VID = 0x71878a;
  const VERDE = 0x5b7a6e, AZUL = 0x123f9e, ALERO = 0x92968f, SOFITO = 0x73756d;
  const BEIGE = 0xa89a80, OSCURO = 0x3a3b38;

  // Sloping roof: high at the front, lower at the back
  const ZF = -1.2, ZB = 7.4, RX0 = 0, RX1 = 5.5;
  const bajo = z => 2.95 - (z - ZF) * 0.058;
  const alto = z => 3.3 - (z - ZF) * 0.066;

  // Closed volume whose top follows the slope of the soffit
  const cuerpo = (x0, x1, z0, z1, mat, col) => {
    const h = bajo(z1) - 0.02;
    caja(x0, x1, 0, h, z0, z1, mat, col);
    pano('frente', x0, x1, h, bajo(z0), z0, mat, col);
    pano('fondo', x0, x1, h, bajo(z1), z1, mat, col);
    for (const x of [x0, x1])
      cuad([x, h, z0], [x, h, z1], [x, bajo(z1), z1], [x, bajo(z0), z0], mat, col);
  };

  // Main glazed booth and recessed blue volume
  cuerpo(0.55, 3.75, 0, 7.0, 'concreto', GRIS);
  cuerpo(3.75, 4.2, 0.9, 6.6, 'liso', AZUL);

  // Dark band and frame around the front glazing
  pano('frente', 0.55, 3.75, 2.68, bajo(0), -0.012, 'metal', MARCO);
  caja(0.55, 3.75, 0.92, 1.0, -0.06, 0.02, 'metal', MARCO);
  caja(0.55, 0.64, 0.92, 2.76, -0.07, 0.03, 'metal', MARCO);
  caja(3.67, 3.75, 0.92, 2.76, -0.07, 0.03, 'metal', MARCO);

  // Front glazing: 3 uneven columns, low upper strip and tall lower panes
  const cols = [[0.62, 1.52], [1.52, 3.16], [3.16, 3.69]];
  for (const [a, b] of cols) {
    ventana('frente', a, b, 1.0, 2.13, 0, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, 2.13, 2.7, 0, {vidrio: VERDE, marco: MARCO, grosor: 0.05});
  }

  // Lettering and emblems on the upper strip
  aviso('frente', 1.6, 2.2, 2.2, 2.63, -0.05, 'CAI', {fondo: VERDE, tinta: 0xf2f5ef});
  aviso('frente', 2.22, 2.42, 2.21, 2.36, -0.05, 'Tel', {fondo: VERDE, tinta: 0xe5ebe3});
  aviso('frente', 2.42, 3.06, 2.47, 2.61, -0.05, 'CARRERA 7a', {fondo: VERDE, tinta: 0xe5ebe3});
  cuad([0.96, 2.5, -0.05], [1.2, 2.5, -0.05], [1.14, 2.3, -0.05], [1.02, 2.3, -0.05], 'liso', 0xd6c766);
  pano('frente', 0.98, 1.18, 2.5, 2.55, -0.05, 'liso', 0xe8ebdf);
  // Round white seal made of two crossed quads
  cuad([3.32, 2.42, -0.05], [3.43, 2.53, -0.05], [3.54, 2.42, -0.05], [3.43, 2.31, -0.05], 'liso', 0xdde5dc);
  pano('frente', 3.35, 3.51, 2.34, 2.5, -0.052, 'liso', 0xdde5dc);
  pano('frente', 3.39, 3.47, 2.38, 2.46, -0.056, 'liso', VERDE);

  // Joints of the concrete base
  for (const x of [1.5, 2.75, 2.86])
    pano('frente', x, x + 0.018, 0, 0.92, -0.008, 'liso', JUNTA);

  // Left side: glazing wraps the corner, then a panelled wall
  for (const [a, b] of [[0.08, 1.35], [1.35, 2.62]]) {
    ventana('izq', a, b, 1.0, 2.1, 0.55, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('izq', a, b, 2.1, 2.62, 0.55, {vidrio: VERDE, marco: MARCO, grosor: 0.05});
  }
  ventana('izq', 4.6, 5.8, 1.75, 2.25, 0.55, {vidrio: VID, marco: MARCO, nx: 2});
  for (const z of [1.35, 2.7, 4.1, 5.5])
    pano('izq', z, z + 0.018, 0, 0.92, 0.542, 'liso', JUNTA);

  // Right side: short glazed return and entrance under the canopy
  ventana('der', 0.1, 0.82, 1.0, 2.62, 3.75, {vidrio: VID, marco: MARCO, grosor: 0.05});
  ventana('der', 1.5, 2.45, 0.1, 2.2, 4.2, {vidrio: 0x3c4a50, marco: MARCO, ny: 2});

  // Back: service door and high window
  pano('fondo', 0.95, 1.85, 0, 2.1, 7.012, 'metal', 0x59605f);
  ventana('fondo', 2.3, 3.4, 1.5, 2.15, 7.0, {vidrio: VID, marco: MARCO, nx: 2});

  // Porch floor and low masonry wall extending to the right
  caja(4.2, 5.5, 0, 0.1, 0.9, 6.6, 'concreto', 0x8d8c86);
  caja(4.2, 5.3, 0, 0.95, 3.2, 3.45, 'concreto', BEIGE);
  caja(5.3, 6.4, 0, 0.98, 3.0, 3.5, 'concreto', 0xb0a78f);
  pano('frente', 4.55, 5.25, 0.1, 0.74, 3.188, 'liso', OSCURO);
  caja(6.32, 6.4, 0, 1.0, 2.97, 3.53, 'concreto', 0x9a9d9b);
  // Blue painted lettering on the low wall
  aviso('frente', 5.38, 6.22, 0.42, 0.88, 2.985, 'PRIME', {fondo: 0xb0a78f, tinta: 0x35598c});

  // Roof: deep fascia, wide soffit, sloped metal deck
  const bf = bajo(ZF), bb = bajo(ZB), tf = alto(ZF), tb = alto(ZB);
  cuad([RX0, bf, ZF], [RX1, bf, ZF], [RX1, bb, ZB], [RX0, bb, ZB], 'liso', SOFITO);
  inclinado(RX0, RX1, tf, ZF, tb, ZB, 'metal', 0x858b89);
  pano('frente', RX0, RX1, bf, tf, ZF, 'liso', ALERO);
  pano('fondo', RX0, RX1, bb, tb, ZB, 'liso', ALERO);
  for (const x of [RX0, RX1])
    cuad([x, bf, ZF], [x, bb, ZB], [x, tb, ZB], [x, tf, ZF], 'liso', ALERO);
  // Metal flashing along the top edge of the fascia
  caja(RX0, RX1, tf - 0.07, tf, ZF - 0.03, ZF + 0.03, 'metal', 0xb4b8b3);

  // Standing seams on the deck
  for (let i = 1; i < 9; i++) {
    const x = RX0 + (RX1 - RX0) * i / 9;
    cuad([x, tf - 0.01, ZF + 0.03], [x, tb - 0.01, ZB], [x, tb + 0.025, ZB], [x, tf - 0.002, ZF + 0.03], 'metal', 0x6f7573);
  }

  // Small recessed lights in the soffit
  for (const z of [-0.6, 2.0]) {
    const y = bajo(z) - 0.012;
    cuad([4.75, y, z], [4.87, y, z], [4.87, y - 0.007, z + 0.12], [4.75, y - 0.007, z + 0.12], 'liso', 0xd9d9cc);
  }
}
