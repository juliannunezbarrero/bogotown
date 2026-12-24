export const medidas = { ancho: 6, fondo: 14.2, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcfc8b8, LADR = 0x9a5f48, TEJA = 0x9c5a42, TEJA2 = 0x7f4735;
  const BLANCO = 0xe4e1d8, GRIS = 0x8d8a82, VID = 0x3c4a52, OSC = 0x4a4038;

  // Main two-storey volume and lower rear volume
  caja(0, 6, 0, 5.5, 0, 11, 'liso', MURO);
  caja(0, 6, 0, 2.75, 11, 14.2, 'liso', 0xbfb8a8);
  caja(0, 6, 2.75, 2.9, 11, 14.2, 'concreto', GRIS);

  // Plinth, floor slab band and brick facing on the facade
  caja(0, 6, 0, 0.35, -0.05, 0, 'concreto', GRIS);
  caja(0, 6, 2.6, 2.82, -0.12, 0, 'concreto', BLANCO);
  pano('frente', 0.12, 5.88, 2.82, 5.3, -0.015, 'ladrillo', LADR);
  caja(0, 0.14, 0, 5.4, -0.08, 0, 'liso', BLANCO);
  caja(5.86, 6, 0, 5.4, -0.08, 0, 'liso', BLANCO);

  // Garage door
  caja(0.35, 3.05, 0, 2.35, -0.07, 0, 'metal', 0xd2d0c8);
  for (let i = 1; i < 9; i++) {
    const x = 0.35 + i * 0.3;
    caja(x - 0.015, x + 0.015, 0.05, 2.3, -0.09, -0.07, 'metal', 0x99968e);
  }
  caja(0.35, 3.05, 1.15, 1.2, -0.095, -0.07, 'metal', 0x99968e);

  // Entrance door with transom and step
  caja(3.4, 4.35, 0, 0.12, -0.35, 0, 'concreto', GRIS);
  caja(3.4, 4.35, 0.12, 2.1, -0.07, 0, 'metal', OSC);
  caja(4.2, 4.25, 1.0, 1.2, -0.12, -0.07, 'metal', 0xc0b080);
  ventana('frente', 3.4, 4.35, 2.12, 2.45, 0, {vidrio: VID, marco: BLANCO, grosor: 0.05});

  // Ground-floor window with security bars
  ventana('frente', 4.65, 5.65, 0.95, 2.35, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 2});
  caja(4.58, 5.72, 0.85, 0.95, -0.14, 0, 'concreto', BLANCO);
  for (let i = 1; i < 7; i++) {
    const x = 4.65 + i / 7;
    caja(x - 0.01, x + 0.01, 0.95, 2.35, -0.1, -0.05, 'metal', BLANCO);
  }

  // Canopy over the entrance
  caja(3.2, 4.55, 2.5, 2.62, -0.6, 0, 'concreto', BLANCO);

  // Upper windows
  const alta = [[0.55, 2.65], [3.35, 5.45]];
  for (const [a, b] of alta) {
    ventana('frente', a, b, 3.55, 4.9, -0.015, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    caja(a - 0.1, b + 0.1, 3.43, 3.55, -0.16, 0, 'concreto', BLANCO);
    caja(a - 0.1, b + 0.1, 4.9, 5.02, -0.1, 0, 'concreto', BLANCO);
  }

  // Gabled tile roof, ridge parallel to the street
  const yE = 5.4, yC = 7, zF = -0.4, zC = 5.5, zB = 11.4;
  inclinado(0, 6, yE, zF, yC, zC, 'liso', TEJA);
  inclinado(0, 6, yE, zB, yC, zC, 'liso', TEJA);
  for (let i = 0; i < 20; i++) {
    const x = 0.1 + i * 0.3;
    inclinado(x, x + 0.1, yE + 0.025, zF, yC + 0.025, zC, 'liso', TEJA2);
    inclinado(x, x + 0.1, yE + 0.025, zB, yC + 0.025, zC, 'liso', TEJA2);
  }
  caja(0, 6, 6.95, 7.1, 5.38, 5.62, 'liso', TEJA2);

  // Eaves: soffits and gutters
  caja(0, 6, 5.3, 5.4, -0.4, 0, 'liso', BLANCO);
  caja(0, 6, 5.3, 5.4, 11, 11.4, 'liso', BLANCO);
  caja(0, 6, 5.33, 5.45, -0.48, -0.39, 'metal', GRIS);

  // Gable ends
  for (const x of [0, 6]) {
    cuad([x, 5.5, 0], [x, 5.5, 11], [x, 6.97, 5.6], [x, 6.97, 5.4], 'ladrillo', LADR);
  }

  // Downpipe
  caja(5.72, 5.8, 0.1, 5.35, -0.12, 0, 'metal', GRIS);

  // Party walls: slab line only
  pano('izq', 0, 11, 2.6, 2.8, -0.0, 'concreto', GRIS);
  pano('der', 0, 11, 2.6, 2.8, 6, 'concreto', GRIS);

  // Back facade
  ventana('fondo', 0.7, 2.4, 3.6, 4.8, 11, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 3.6, 5.3, 3.6, 4.8, 11, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('fondo', 0.7, 2.7, 1, 2.2, 14.13, {vidrio: VID, marco: BLANCO, nx: 2});
  pano('fondo', 0.7, 2.7, 1, 2.2, 14.2, 'vidrio', VID);
  pano('fondo', 3.9, 4.8, 0.05, 2.1, 14.2, 'metal', OSC);

  // Skylight on the rear flat roof
  caja(2, 4, 2.9, 3.1, 11.9, 13.2, 'metal', GRIS);
  techo(2.1, 3.9, 12, 13.1, 3.11, 'vidrio', 0x7d929a);
}
