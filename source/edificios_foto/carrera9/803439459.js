export const medidas = { ancho: 8, fondo: 14, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8714f, BR2 = 0x97634a, CON = 0xb5ad9c, CON2 = 0xa39b8b;
  const NEG = 0x24262a, VID = 0x46535a, VEG = 0x4d6b2f, TEJA = 0x6e6761;
  const X0 = 0.15, X1 = 7.85, ZB = 13.85, H0 = 8.9, H1 = 11.2, R = 0.4;
  const h = x => H0 + (x - X0) * (H1 - H0) / (X1 - X0);

  // main volume, behind the front wall layer
  caja(X0, X1, 0, H0, R, ZB, 'ladrillo', BR);

  // front wall layer, leaving real recesses for the openings
  caja(X0, 0.5, 0, H0, 0, R, 'ladrillo', BR);
  caja(0.5, 3.1, 0, 7.4, 0, R, 'ladrillo', BR);
  caja(0.5, 3.1, 8.5, H0, 0, R, 'ladrillo', BR);
  caja(3.1, 5.1, 0, H0, 0, R, 'ladrillo', BR);
  caja(5.1, 6.7, 0, 4.1, 0, R, 'ladrillo', BR);
  caja(5.1, 6.7, 8.35, H0, 0, R, 'ladrillo', BR);
  caja(6.7, X1, 0, H0, 0, R, 'ladrillo', BR);

  // sloping top: low on the left, high on the right
  cuad([X0, H0, 0], [X1, H0, 0], [X1, H1, 0], [X0, H0, 0], 'ladrillo', BR);
  cuad([X0, H0, ZB], [X1, H0, ZB], [X1, H1, ZB], [X0, H0, ZB], 'ladrillo', BR);
  pano('der', 0, ZB, H0, H1, X1, 'ladrillo', BR);

  // single-pitch roof with thin edge
  const a = h(0) + 0.05, b = h(8) + 0.05, e = 0.12;
  cuad([0, a, -0.06], [8, b, -0.06], [8, b, 14], [0, a, 14], 'liso', TEJA);
  cuad([0, a - e, -0.06], [8, b - e, -0.06], [8, b, -0.06], [0, a, -0.06], 'liso', 0x75503d);
  cuad([0, a - e, 14], [8, b - e, 14], [8, b, 14], [0, a, 14], 'liso', 0x75503d);
  cuad([0, a - e, -0.06], [0, a - e, 14], [0, a, 14], [0, a, -0.06], 'liso', 0x75503d);
  cuad([8, b - e, -0.06], [8, b - e, 14], [8, b, 14], [8, b, -0.06], 'liso', 0x75503d);
  cuad([0, a - e, -0.06], [8, b - e, -0.06], [8, b - e, 0], [0, a - e, 0], 'liso', 0x75503d);

  // upper left window with concrete piece at its left end
  caja(0.5, 0.9, 7.4, 7.95, 0.08, R, 'concreto', CON);
  ventana('frente', 0.5, 0.9, 7.95, 8.5, 0.32, {vidrio: VID, marco: NEG, grosor: 0.05});
  caja(0.5, 3.1, 8.4, 8.5, 0.05, R, 'liso', NEG);
  ventana('frente', 0.9, 3.1, 7.4, 8.42, 0.3, {vidrio: VID, marco: NEG, grosor: 0.07, nx: 2, ny: 1});
  pano('frente', 0.5, 3.1, 8.5, 8.75, -0.01, 'ladrillo', BR2);

  // black round-looking downpipe rising above the roof
  caja(3.55, 3.79, 4.0, 10.45, -0.27, 0, 'metal', NEG);
  caja(3.51, 3.83, 10.4, 10.75, -0.31, 0.02, 'metal', NEG);
  caja(3.51, 3.83, 3.92, 4.12, -0.31, 0, 'metal', NEG);
  for (const y of [5.6, 7.3, 9.0]) caja(3.5, 3.84, y, y + 0.06, -0.29, 0, 'metal', 0x34373b);

  // vertical stack on the right: concrete, window, planter, window
  caja(5.1, 6.7, 4.1, 5.68, 0.03, R, 'concreto', CON);
  ventana('frente', 5.1, 6.7, 5.68, 6.3, 0.3, {vidrio: VID, marco: NEG, nx: 3, ny: 1, grosor: 0.05});
  caja(5.1, 6.6, 6.3, 7.4, -0.35, R, 'concreto', CON);
  caja(6.6, 6.7, 6.3, 7.4, 0.25, R, 'liso', NEG);
  ventana('frente', 5.1, 6.7, 7.4, 8.35, 0.3, {vidrio: VID, marco: NEG, nx: 2, ny: 1, grosor: 0.06});
  caja(5.2, 6.5, 7.38, 7.55, -0.27, 0.1, 'liso', VEG);
  caja(5.35, 5.8, 7.5, 7.75, -0.22, 0.05, 'liso', 0x5d7a38);
  caja(6.05, 6.4, 7.5, 7.68, -0.24, 0.02, 'liso', 0x587236);
  baranda('frente', 5.1, 6.6, 7.4, -0.31, {alto: 0.5, color: NEG, cada: 0.75});

  // left side: glazed bays with concrete spandrel, as seen from the corner
  ventana('izq', 1.8, 6.6, 0.5, 2.75, X0, {vidrio: 0x7d8584, marco: NEG, nx: 3, ny: 1});
  caja(0.03, X0, 2.75, 3.85, 1.7, 6.7, 'concreto', CON);
  ventana('izq', 1.8, 6.6, 3.85, 5.3, X0, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  caja(0.03, X0, 5.3, 5.42, 1.7, 6.7, 'concreto', CON2);
  ventana('izq', 1.2, 3.2, 7.0, 8.2, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('izq', 8.6, 10.6, 3.9, 5.2, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('izq', 8.6, 10.6, 6.9, 8.1, X0, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  ventana('izq', 11.6, 12.8, 0.9, 2.3, X0, {vidrio: VID, marco: NEG});

  // right side: mostly blank brick with a few inferred openings
  for (const y of [3.9, 7.0]) {
    ventana('der', 3.0, 4.8, y, y + 1.2, X1, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    caja(X1, 7.97, y - 0.6, y, 2.9, 4.9, 'concreto', CON);
    ventana('der', 9.0, 10.8, y, y + 1.2, X1, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }

  // back: inferred, same language of bands and dark frames
  for (const y of [3.9, 7.0]) {
    ventana('fondo', 1.0, 3.4, y, y + 1.3, ZB, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    ventana('fondo', 4.8, 7.0, y, y + 1.3, ZB, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    caja(4.7, 7.1, y - 0.7, y, ZB, 13.97, 'concreto', CON);
  }
  ventana('fondo', 1.0, 3.8, 0.1, 2.4, ZB, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
  caja(5.2, 6.2, 0, 2.2, ZB, 13.92, 'metal', NEG);
}
