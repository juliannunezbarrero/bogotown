export const medidas = { ancho: 7.0, fondo: 19.3, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const muro = 0xe2ded3, blanco = 0xf0efea, ladr = 0x9a5f48, teja = 0x8a5140;
  const zocalo = 0x8b867c, vid = 0x3d4a52, gris = 0xb9b5aa;
  const F = 13.9, yA = 5.4, yC = 7.0, zC = 7.0;

  // Main two-storey volume and lower rear wing
  caja(0, 7, 0, yA, 0, F, 'liso', muro);
  caja(0, 3.8, 0, 2.9, F, 19.0, 'liso', muro);

  // Pitched tile roof, ridge parallel to the street
  inclinado(0, 7, 5.3, -0.4, yC, zC, 'ladrillo', teja);
  inclinado(0, 7, yC, zC, yA, F, 'ladrillo', teja);
  caja(0, 7, 5.18, 5.3, -0.4, 0, 'liso', blanco);
  for (const x of [0, 7]) {
    cuad([x, yA, 0], [x, yA, F], [x, yC, zC + 0.02], [x, yC, zC - 0.02], 'liso', muro);
  }
  caja(0, 7, yC - 0.08, yC + 0.06, zC - 0.12, zC + 0.12, 'ladrillo', 0x74412f);
  // Chimney
  caja(5.6, 6.2, 5.6, 7.3, 8.6, 9.2, 'ladrillo', ladr);

  // Rear wing flat roof with parapet
  techo(0, 3.8, F, 19.0, 2.92, 'concreto', gris);
  caja(0, 0.15, 2.9, 3.2, F, 19.0, 'liso', muro);
  caja(3.65, 3.8, 2.9, 3.2, F, 19.0, 'liso', muro);
  caja(0.15, 3.65, 2.9, 3.2, 18.85, 19.0, 'liso', muro);

  // Front facade: plinth, brick piers and slab band
  caja(3.35, 7, 0, 0.45, -0.05, 0, 'concreto', zocalo);
  caja(0, 0.25, 0, 5.18, -0.1, 0, 'ladrillo', ladr);
  caja(6.75, 7, 0, 5.18, -0.1, 0, 'ladrillo', ladr);
  caja(0, 7, 2.62, 2.84, -0.25, 0, 'liso', blanco);

  // Garage gate, white metal
  pano('frente', 0.4, 3.0, 0.02, 2.4, -0.02, 'metal', 0xd4d4cf);
  caja(0.32, 0.4, 0, 2.48, -0.09, 0, 'metal', blanco);
  caja(3.0, 3.08, 0, 2.48, -0.09, 0, 'metal', blanco);
  caja(0.32, 3.08, 2.4, 2.48, -0.09, 0, 'metal', blanco);
  for (let i = 0; i <= 16; i++) {
    const x = 0.45 + i * 0.153;
    caja(x, x + 0.04, 0.02, 2.4, -0.07, 0, 'metal', blanco);
  }
  caja(0.4, 3.0, 1.15, 1.23, -0.085, 0, 'metal', blanco);

  // Entrance door
  caja(3.4, 4.4, 0, 0.12, -0.35, 0, 'concreto', zocalo);
  caja(3.42, 4.38, 0.12, 2.4, -0.07, 0, 'liso', blanco);
  pano('frente', 3.5, 4.3, 0.14, 2.05, -0.08, 'liso', 0x5b3b2a);
  pano('frente', 3.5, 4.3, 2.1, 2.34, -0.08, 'vidrio', vid);
  caja(4.16, 4.21, 0.95, 1.2, -0.12, -0.07, 'metal', 0xb8b4a8);

  // Ground-floor window with white security grille
  ventana('frente', 4.75, 6.5, 0.9, 2.25, 0, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
  caja(4.65, 6.6, 0.8, 0.9, -0.15, 0, 'concreto', gris);
  for (let i = 0; i <= 12; i++) {
    const x = 4.77 + i * 0.141;
    caja(x, x + 0.025, 0.88, 2.27, -0.12, -0.05, 'metal', blanco);
  }
  caja(4.75, 6.5, 2.22, 2.27, -0.12, 0, 'metal', blanco);

  // Upper-floor windows
  for (const [a, b] of [[0.7, 3.0], [4.1, 6.4]]) {
    ventana('frente', a, b, 3.5, 4.85, 0, {vidrio: vid, marco: blanco, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.38, 3.5, -0.15, 0, 'concreto', gris);
  }

  // Back facade
  ventana('fondo', 0.7, 2.9, 3.6, 4.8, F, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 4.4, 6.4, 3.6, 4.8, F, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 4.4, 6.4, 0.1, 2.3, F, {vidrio: vid, marco: blanco, nx: 2});
  ventana('fondo', 1.0, 2.8, 1.0, 2.2, 19.0, {vidrio: vid, marco: blanco, nx: 2});

  // Rear wing, side facing the patio
  ventana('der', 14.7, 16.2, 1.0, 2.2, 3.8, {vidrio: vid, marco: blanco, nx: 2});
  ventana('der', 17.0, 18.3, 1.0, 2.2, 3.8, {vidrio: vid, marco: blanco, nx: 2});
}
