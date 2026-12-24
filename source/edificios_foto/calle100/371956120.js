export const medidas = { ancho: 8.6, fondo: 24.8, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, D = 17, H = 5.6, R = 7.4, M = D / 2;
  const LAD = 0xb06a48, CREMA = 0xd8cfba, BLANCO = 0xe9e6dc, TEJA = 0x99583f;
  const GRIS = 0x8b8780, VID = 0x4a5a64, MAD = 0x5d3d2a, OSC = 0x3b3b3b;

  // Main two-storey volume: rendered ground floor, brick upper floor
  caja(0, W, 0, 2.8, 0, D, 'liso', CREMA);
  caja(0, W, 2.8, H, 0, D, 'ladrillo', LAD);

  // Plinth and floor band
  caja(0, 0.5, 0, 0.4, -0.06, 0, 'concreto', GRIS);
  caja(3.5, 4.2, 0, 0.4, -0.06, 0, 'concreto', GRIS);
  caja(5.5, W, 0, 0.4, -0.06, 0, 'concreto', GRIS);
  caja(0, W, 2.7, 2.95, -0.1, 0, 'concreto', BLANCO);

  // Garage door with panel ribs
  pano('frente', 0.5, 3.5, 0, 2.4, -0.02, 'metal', BLANCO);
  for (let i = 1; i < 6; i++) {
    caja(0.5, 3.5, i * 0.4 - 0.02, i * 0.4 + 0.02, -0.05, 0, 'metal', 0xb9b6ad);
  }
  caja(0.4, 0.5, 0, 2.5, -0.08, 0, 'liso', GRIS);
  caja(3.5, 3.6, 0, 2.5, -0.08, 0, 'liso', GRIS);
  caja(0.4, 3.6, 2.4, 2.5, -0.08, 0, 'liso', GRIS);

  // Entrance: door, sidelight, step and canopy
  caja(4.2, 5.5, 0, 0.14, -0.5, 0, 'concreto', GRIS);
  caja(4.3, 5.15, 0.14, 2.3, -0.05, 0, 'liso', MAD);
  caja(5.0, 5.06, 1.1, 1.3, -0.1, -0.05, 'metal', 0xc8c0a0);
  ventana('frente', 5.18, 5.48, 0.14, 2.3, 0, {vidrio: VID, marco: BLANCO, grosor: 0.05});
  caja(4.0, 5.7, 2.5, 2.64, -0.8, 0, 'concreto', BLANCO);

  // Ground-floor window with sill and security bars
  ventana('frente', 6.1, 8.1, 0.95, 2.3, 0, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(6.0, 8.2, 0.84, 0.95, -0.15, 0, 'concreto', BLANCO);
  for (let i = 0; i <= 10; i++) {
    const x = 6.12 + i * 0.194;
    caja(x, x + 0.02, 0.95, 2.3, -0.1, -0.05, 'metal', OSC);
  }

  // Upper floor: balcony with glazed door on the left, window on the right
  caja(0.5, 4.0, 2.8, 2.95, -0.9, 0, 'concreto', BLANCO);
  ventana('frente', 1.1, 3.4, 2.97, 5.0, 0, {vidrio: VID, marco: BLANCO, nx: 3});
  baranda('frente', 0.55, 3.95, 2.95, -0.86, {alto: 0.95, color: OSC, cada: 0.14});
  baranda('izq', -0.86, 0, 2.95, 0.55, {alto: 0.95, color: OSC, cada: 0.14});
  baranda('der', -0.86, 0, 2.95, 3.95, {alto: 0.95, color: OSC, cada: 0.14});
  ventana('frente', 5.2, 7.7, 3.7, 5.0, 0, {vidrio: VID, marco: BLANCO, nx: 3});
  caja(5.1, 7.8, 3.58, 3.7, -0.14, 0, 'concreto', BLANCO);
  caja(5.1, 7.8, 5.0, 5.14, -0.08, 0, 'concreto', BLANCO);
  caja(1.0, 3.5, 5.0, 5.14, -0.08, 0, 'concreto', BLANCO);

  // Gabled tile roof, ridge parallel to the street
  const s = (R - H) / M, e = 0.5;
  inclinado(0, W, H + 0.04 - e * s, -e, R + 0.04, M, 'ladrillo', TEJA);
  inclinado(0, W, H + 0.04 - e * s, D + e, R + 0.04, M, 'ladrillo', TEJA);
  for (const x of [0, W]) {
    cuad([x, H, 0], [x, R + 0.04, M], [x, H, D], [x, H, M], 'ladrillo', LAD);
  }
  caja(0, W, 5.36, 5.54, -e, 0, 'liso', BLANCO);
  caja(0, W, 5.36, 5.54, D, D + e, 'liso', BLANCO);
  caja(0, W, R - 0.03, R + 0.12, M - 0.14, M + 0.14, 'ladrillo', 0x874a35);
  // Tile courses
  for (let i = 0; i < 22; i++) {
    const x = 0.1 + i * 0.4;
    if (x + 0.06 > W) break;
    inclinado(x, x + 0.06, H + 0.07 - e * s, -e, R + 0.07, M, 'ladrillo', 0x7f4633);
    inclinado(x, x + 0.06, H + 0.07 - e * s, D + e, R + 0.07, M, 'ladrillo', 0x7f4633);
  }

  // Chimney
  caja(7.2, 7.9, 6.4, 7.75, 10.2, 10.9, 'ladrillo', LAD);
  caja(7.1, 8.0, 7.75, 7.9, 10.1, 11.0, 'concreto', GRIS);

  // Rear upper windows
  rejilla(0.7, 7.9, 3.7, 5.0, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: BLANCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});

  // Single-storey service wing and walled rear patio
  caja(0, 4.4, 0, 2.7, D, 24.6, 'liso', CREMA);
  caja(0, 4.4, 2.7, 2.85, D, 24.6, 'concreto', GRIS);
  caja(4.4, W, 0, 0.06, D, 24.6, 'concreto', GRIS);
  caja(W - 0.15, W, 0, 2.4, D, 24.6, 'ladrillo', LAD);
  caja(4.4, W, 0, 2.4, 24.45, 24.6, 'ladrillo', LAD);
  ventana('fondo', 5.0, 7.8, 0.1, 2.3, D, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('der', 18.2, 20.0, 1.0, 2.2, 4.4, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 21.6, 23.2, 1.0, 2.2, 4.4, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 1.4, 3.0, 1.2, 2.2, 24.6, {vidrio: VID, marco: BLANCO, nx: 2});
}
