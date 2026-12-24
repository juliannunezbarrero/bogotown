export const medidas = { ancho: 9.1, fondo: 23.5, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, MURO = 0xdcdad4, CREMA = 0xd2cfc7, GRIS = 0x9a9b9a;
  const MARRON = 0x3d2a21, REJA = 0x5b3a2c, MADERA = 0x4e3024;
  const VID = 0x39434a, CORTINA = 0xb9c0bd, PISO = 0x96604f;
  const W = 9.0;

  // ---------- Front yard ----------
  caja(0.02, W, 0, 0.1, 0.12, 5.2, 'ladrillo', PISO);

  // ---------- Main massing ----------
  caja(0.02, W, 0, 2.55, 5.2, 12.35, 'liso', MURO);      // recessed ground floor
  caja(0.02, W, 2.55, 5.6, 4.7, 12.35, 'liso', MURO);    // upper floor
  caja(4.75, W, 2.55, 5.6, 3.8, 4.7, 'liso', BLANCO);    // projecting right bay
  caja(0.02, 5.25, 0, 5.3, 12.35, 23.35, 'liso', CREMA); // rear wing

  // Side party walls framing the ground-floor porch
  caja(0.02, 0.22, 0, 2.55, 3.95, 5.2, 'concreto', BLANCO);
  caja(8.8, W, 0, 2.55, 3.8, 5.2, 'concreto', BLANCO);
  caja(4.75, 5.0, 0, 2.55, 3.85, 5.2, 'concreto', BLANCO);

  // Rough white stucco band / planter parapet
  caja(0.02, 4.75, 2.45, 3.3, 3.95, 4.15, 'concreto', BLANCO);
  caja(0.02, 4.75, 2.45, 2.65, 4.15, 4.7, 'liso', MURO);
  caja(0.02, 0.2, 2.65, 3.3, 4.15, 4.7, 'concreto', BLANCO);
  caja(4.72, W, 2.45, 3.25, 3.68, 3.8, 'concreto', BLANCO);
  caja(4.75, W, 2.45, 2.55, 3.8, 5.2, 'liso', MURO);
  caja(0.02, 4.72, 3.3, 3.36, 3.91, 4.19, 'liso', CREMA);
  caja(4.68, W, 3.25, 3.31, 3.62, 3.8, 'liso', CREMA);
  // planter soil and plants behind the parapet
  caja(0.2, 4.75, 2.65, 3.15, 4.15, 4.5, 'liso', 0x5a4a38);
  for (const [x, h] of [[0.35, 0.65], [0.6, 0.8], [0.85, 0.55], [4.2, 0.4], [4.45, 0.5]]) {
    caja(x, x + 0.22, 3.15, 3.15 + h, 4.22, 4.44, 'liso', 0x64803a);
  }

  // ---------- Roof ----------
  caja(0.02, W, 5.55, 5.98, 3.2, 12.38, 'concreto', BLANCO);
  caja(0.02, W, 5.98, 6.1, 3.1, 12.38, 'concreto', GRIS);
  techo(0.2, 8.8, 3.4, 12.2, 6.11, 'concreto', 0x85837e);
  caja(0.02, 0.17, 6.1, 6.25, 3.3, 12.35, 'concreto', GRIS);
  caja(8.85, W, 6.1, 6.25, 3.3, 12.35, 'concreto', GRIS);
  caja(0.02, W, 6.1, 6.25, 12.2, 12.35, 'concreto', GRIS);
  caja(2.0, 3.3, 6.1, 6.6, 8.8, 10.1, 'concreto', CREMA);
  caja(0.02, 5.28, 5.3, 5.45, 12.38, 23.38, 'concreto', GRIS);
  techo(0.15, 5.1, 12.5, 23.2, 5.46, 'concreto', 0x85837e);

  // ---------- Upper left window ----------
  ventana('frente', 0.95, 4.2, 3.35, 4.95, 4.7, {vidrio: VID, marco: MARRON, grosor: 0.08, nx: 5, ny: 1});
  ventana('frente', 0.95, 4.2, 4.95, 5.4, 4.7, {vidrio: 0x656a68, marco: MARRON, grosor: 0.07, nx: 9, ny: 1});

  // ---------- Upper right window with white shutters ----------
  ventana('frente', 5.05, 8.88, 3.36, 3.76, 3.8, {vidrio: VID, marco: MARRON, grosor: 0.08, nx: 7, ny: 1});
  ventana('frente', 5.05, 8.88, 3.76, 5.0, 3.8, {vidrio: VID, marco: MARRON, grosor: 0.09, nx: 4, ny: 1});
  ventana('frente', 5.05, 8.88, 5.0, 5.42, 3.8, {vidrio: 0x777a76, marco: MARRON, grosor: 0.08, nx: 9, ny: 1});
  for (const x of [4.95, 6.72]) {
    caja(x, x + 0.5, 3.74, 5.04, 3.67, 3.8, 'liso', 0xc4c4c0);
    caja(x, x + 0.05, 3.74, 5.04, 3.63, 3.67, 'liso', 0xf4f4f1);
    caja(x + 0.45, x + 0.5, 3.74, 5.04, 3.63, 3.67, 'liso', 0xf4f4f1);
    for (let i = 0; i < 11; i++) {
      const y = 3.76 + i * 0.115;
      caja(x + 0.05, x + 0.45, y, y + 0.07, 3.635, 3.67, 'liso', 0xf4f4f1);
    }
  }

  // ---------- Ground floor ----------
  // wooden garage door
  caja(0.4, 3.2, 0.1, 2.35, 5.12, 5.2, 'liso', MADERA);
  for (let i = 0; i < 15; i++) {
    const x = 0.44 + i * 0.185;
    caja(x, x + 0.13, 0.15, 2.3, 5.08, 5.12, 'liso', 0x633f2f);
  }
  // entrance door with sidelight
  caja(3.4, 4.3, 0.1, 2.3, 5.12, 5.2, 'liso', 0x452a20);
  caja(3.5, 4.2, 0.3, 1.1, 5.09, 5.12, 'liso', 0x5d3b2c);
  caja(3.5, 4.2, 1.25, 2.15, 5.09, 5.12, 'liso', 0x5d3b2c);
  caja(4.15, 4.2, 1.05, 1.25, 5.04, 5.12, 'metal', 0xb5a578);
  ventana('frente', 4.35, 4.7, 0.2, 2.3, 5.2, {vidrio: VID, marco: MARRON, ny: 3});
  // living room window with pale curtains
  ventana('frente', 5.15, 8.65, 0.45, 2.0, 5.2, {vidrio: CORTINA, marco: MARRON, grosor: 0.08, nx: 5, ny: 1});
  ventana('frente', 5.15, 8.65, 2.0, 2.4, 5.2, {vidrio: VID, marco: MARRON, grosor: 0.07, nx: 8, ny: 1});

  // ---------- Front fence: brown gates and planter wall ----------
  caja(5.4, W, 0.1, 0.6, 0.12, 0.3, 'concreto', BLANCO);
  caja(5.4, W, 0.1, 0.5, 0.9, 1.05, 'concreto', BLANCO);
  caja(5.4, 5.55, 0.1, 0.5, 0.3, 0.9, 'concreto', BLANCO);
  caja(5.55, W, 0.1, 0.45, 0.3, 0.9, 'liso', 0x5a4a38);
  for (let i = 0; i < 7; i++) {
    const x = 5.7 + i * 0.46, h = 0.3 + (i * 3 % 4) * 0.12;
    caja(x, x + 0.3, 0.45, 0.45 + h, 0.42, 0.75, 'liso', i % 2 ? 0x74853f : 0x566f35);
  }
  for (const x of [0.03, 2.65, 5.3, 8.88]) {
    caja(x, x + 0.1, 0, 2.4, 0.14, 0.24, 'metal', REJA);
  }
  for (const y of [0.22, 1.15, 2.1]) {
    caja(0.05, 5.35, y, y + 0.07, 0.16, 0.22, 'metal', REJA);
  }
  for (const y of [0.72, 2.1]) {
    caja(5.35, 8.95, y, y + 0.07, 0.16, 0.22, 'metal', REJA);
  }
  for (let i = 1; i < 68; i++) {
    const x = 0.05 + i * 0.131;
    caja(x, x + 0.03, x < 5.35 ? 0.15 : 0.58, 2.32, 0.15, 0.18, 'metal', REJA);
  }

  // ---------- Rear facades and patio side ----------
  ventana('fondo', 5.8, 8.5, 3.4, 5.0, 12.35, {vidrio: VID, marco: MARRON, nx: 4, ny: 2});
  ventana('fondo', 5.8, 8.5, 0.15, 2.3, 12.35, {vidrio: VID, marco: MARRON, nx: 4, ny: 1});
  for (let i = 0; i < 3; i++) {
    const z = 13.6 + i * 3.2;
    ventana('der', z, z + 1.8, 3.4, 4.8, 5.25, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
    ventana('der', z, z + 1.8, 0.9, 2.2, 5.25, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  }
  ventana('fondo', 1.3, 3.9, 3.4, 4.8, 23.35, {vidrio: VID, marco: MARRON, nx: 4, ny: 1});
  ventana('fondo', 1.3, 3.9, 0.9, 2.2, 23.35, {vidrio: VID, marco: MARRON, nx: 4, ny: 1});
}
