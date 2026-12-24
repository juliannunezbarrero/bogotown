export const medidas = { ancho: 5.9, fondo: 11.7, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 5.9, ZB = 11.5, H = 5.3, ZR = 5.85, YR = 6.88;
  const MURO = 0xdedbd2, LAD = 0x9a5a44, TEJA = 0x8f4f3b, TEJA2 = 0x74402f;
  const BLANCO = 0xf0efea, VID = 0x39464d, GRIS = 0x8b8780;

  // Main volume
  caja(0, W, 0, H, 0, ZB, 'liso', MURO);

  // Plinth, floor band and brick party-wall edges
  caja(0, W, 0, 0.3, -0.04, 0.02, 'concreto', GRIS);
  caja(0, W, 2.62, 2.84, -0.1, 0.02, 'concreto', 0xcac6bc);
  caja(0, 0.22, 0.3, H, -0.08, 0.02, 'ladrillo', LAD);
  caja(W - 0.22, W, 0.3, H, -0.08, 0.02, 'ladrillo', LAD);

  // Gable ends
  for (const x of [0.01, W - 0.01]) {
    cuad([x, H, 0], [x, YR, ZR], [x, H, ZB], [x, H, ZR], 'ladrillo', LAD);
  }

  // Tiled gable roof, ridge parallel to the street
  const yF = 5.2, zF = -0.4, yB = 5.31, zB = 11.7;
  cuad([0, yF, zF], [W, yF, zF], [W, YR, ZR], [0, YR, ZR], 'liso', TEJA);
  cuad([0, YR, ZR], [W, YR, ZR], [W, yB, zB], [0, yB, zB], 'liso', TEJA);
  for (let i = 0; i < 20; i++) {
    const a = 0.06 + i * 0.3, b = a + 0.09;
    cuad([a, yF + 0.03, zF], [b, yF + 0.03, zF], [b, YR + 0.03, ZR], [a, YR + 0.03, ZR], 'liso', TEJA2);
    cuad([a, YR + 0.03, ZR], [b, YR + 0.03, ZR], [b, yB + 0.03, zB], [a, yB + 0.03, zB], 'liso', TEJA2);
  }
  caja(0, W, YR - 0.08, 7.0, ZR - 0.12, ZR + 0.12, 'liso', TEJA2);
  // Front eave: soffit, fascia and gutter
  caja(0, W, 5.08, 5.2, -0.4, 0.02, 'liso', BLANCO);
  caja(0, W, 5.1, 5.22, -0.48, -0.38, 'metal', 0xc9c8c4);
  // Rear eave
  caja(0, W, 5.2, 5.31, ZB - 0.02, 11.7, 'liso', BLANCO);

  // Ground floor: white garage gate
  caja(0.4, 3.0, 0.02, 2.4, -0.06, 0.02, 'metal', BLANCO);
  for (let i = 0; i <= 13; i++) {
    const x = 0.4 + i * (2.54 / 13);
    caja(x, x + 0.06, 0.05, 2.4, -0.11, -0.05, 'metal', 0xffffff);
  }
  for (const y of [0.08, 1.2, 2.32]) {
    caja(0.4, 3.0, y, y + 0.08, -0.12, -0.05, 'metal', 0xffffff);
  }
  ventana('frente', 0.5, 2.9, 1.75, 2.28, -0.065, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03, nx: 4});

  // Entrance door with step and transom
  caja(3.2, 4.15, 0, 0.14, -0.35, 0.02, 'concreto', GRIS);
  caja(3.25, 4.1, 0.14, 2.1, -0.06, 0.02, 'metal', 0xe3e1da);
  caja(3.36, 3.99, 0.3, 1.0, -0.08, -0.05, 'metal', 0xcfcdc6);
  ventana('frente', 3.4, 3.95, 1.15, 1.95, -0.065, {vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03});
  ventana('frente', 3.25, 4.1, 2.12, 2.45, 0, {vidrio: VID, marco: BLANCO, grosor: 0.05});

  // Ground-floor window with white security grille
  ventana('frente', 4.35, 5.55, 0.95, 2.35, 0, {vidrio: VID, marco: BLANCO, nx: 2});
  caja(4.28, 5.62, 0.83, 0.95, -0.15, 0.02, 'concreto', 0xcac6bc);
  caja(4.28, 5.62, 2.35, 2.43, -0.15, 0.02, 'metal', BLANCO);
  for (let i = 0; i <= 8; i++) {
    const x = 4.33 + i * 0.151;
    caja(x, x + 0.025, 0.94, 2.36, -0.14, -0.11, 'metal', BLANCO);
  }
  caja(4.33, 5.565, 1.64, 1.67, -0.14, -0.1, 'metal', BLANCO);

  // Upper floor: two wide windows, sills and lintels
  for (const [a, b] of [[0.6, 2.65], [3.25, 5.3]]) {
    ventana('frente', a, b, 3.5, 4.75, 0, {vidrio: VID, marco: BLANCO, nx: 3});
    caja(a - 0.08, b + 0.08, 3.38, 3.5, -0.14, 0.02, 'concreto', 0xcac6bc);
    caja(a - 0.08, b + 0.08, 4.75, 4.87, -0.09, 0.02, 'ladrillo', LAD);
  }

  // Party walls: blank, with a slim slab line
  pano('izq', 0, ZB, 2.62, 2.8, -0.0 + 0.0, 'concreto', 0xcac6bc);
  pano('der', 0, ZB, 2.62, 2.8, W, 'concreto', 0xcac6bc);

  // Back facade
  caja(0, W, 2.62, 2.8, ZB - 0.02, ZB + 0.05, 'concreto', 0xcac6bc);
  caja(0.6, 1.5, 0, 2.15, ZB - 0.02, ZB + 0.05, 'metal', 0xd8d6cf);
  ventana('fondo', 2.3, 5.2, 0.9, 2.3, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.7, 2.4, 3.5, 4.7, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 3.5, 5.2, 3.5, 4.7, ZB, {vidrio: VID, marco: BLANCO, nx: 2});
}
