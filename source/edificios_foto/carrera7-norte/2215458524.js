export const medidas = { ancho: 10.6, fondo: 6.6, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb57f60, BRICK2 = 0xa66f52, BRICK3 = 0xc39273;
  const CONC = 0xa89a89, WHITE = 0xdfe0df, GLASS = 0x59656d;
  const FRAME = 0xd5d3cc, DARK = 0x4b4744;
  const X0 = 0.1, X1 = 10.5, ZB = 6.5, XG = 0.6;

  // Massing: recessed ground floor on the left, two cantilevered upper floors
  caja(XG, X1, 0, 2.8, 0, ZB, 'ladrillo', BRICK);
  caja(X0, X1, 2.8, 7.9, 0, ZB, 'ladrillo', BRICK);
  cuad([X0, 2.8, 0], [XG, 2.8, 0], [XG, 2.8, ZB], [X0, 2.8, ZB], 'concreto', CONC);

  // Concrete footing
  caja(XG - 0.04, X1 + 0.03, 0, 0.3, -0.05, ZB + 0.04, 'concreto', 0x91877b);

  // White painted left side
  pano('izq', 0, ZB, 0.3, 2.8, XG - 0.015, 'liso', WHITE);
  pano('izq', 0, ZB, 2.8, 7.9, X0 - 0.015, 'liso', WHITE);
  pano('frente', X0, X0 + 0.16, 2.8, 7.9, -0.015, 'liso', WHITE);
  // Projecting bands and stepped bays on the white side
  caja(0.03, 0.2, 2.72, 2.95, -0.03, ZB, 'liso', 0xcfd0cf);
  caja(0.03, 0.2, 5.2, 5.4, -0.03, ZB, 'liso', 0xcfd0cf);

  // Exposed concrete frame on the front
  const cols = [3.72, 7.35, 10.28];
  for (const x of cols) caja(x, x + 0.2, 0.3, 7.9, -0.03, 0.1, 'concreto', CONC);
  caja(XG, X1, 2.7, 2.88, -0.025, 0.1, 'concreto', CONC);
  caja(X0 + 0.16, X1, 5.2, 5.36, -0.025, 0.1, 'concreto', CONC);

  // Uneven brick patches
  const patches = [
    [0.4, 1.0, 5.7, 7.2, BRICK2], [2.4, 3.6, 5.5, 6.3, BRICK3],
    [2.7, 3.6, 3.2, 4.6, BRICK2], [0.4, 1.4, 3.0, 3.6, BRICK3],
    [5.4, 7.2, 3.1, 4.3, BRICK3], [6.75, 7.3, 5.6, 7.1, BRICK2],
    [7.65, 8.2, 5.6, 6.8, BRICK3], [9.4, 10.2, 3.2, 4.9, BRICK2],
    [0.8, 2.2, 0.5, 1.5, BRICK2], [7.6, 8.2, 0.5, 2.0, BRICK2],
    [5.3, 6.0, 1.0, 2.4, BRICK3], [9.45, 10.2, 5.7, 6.6, BRICK3]
  ];
  for (const [a, b, c, d, col] of patches) pano('frente', a, b, c, d, -0.012, 'ladrillo', col);

  // Front windows, irregular from floor to floor
  const win = (a, b, c, d, nx, ny, marco) => {
    ventana('frente', a, b, c, d, 0, {vidrio: GLASS, marco, grosor: 0.06, saliente: 0.05, nx, ny});
    caja(a - 0.08, b + 0.08, c - 0.1, c, -0.09, 0.05, 'concreto', 0xb7aa98);
    caja(a - 0.1, b + 0.1, d, d + 0.13, -0.03, 0.05, 'concreto', CONC);
  };
  // Top floor
  win(1.04, 2.2, 6.3, 7.0, 3, 1, DARK);
  win(4.1, 4.95, 6.2, 7.1, 4, 3, FRAME);
  win(5.03, 5.88, 6.2, 7.1, 4, 3, FRAME);
  win(5.96, 6.6, 6.2, 7.1, 3, 3, FRAME);
  win(8.4, 9.25, 6.25, 7.1, 3, 2, FRAME);
  // Middle floor
  win(1.5, 2.55, 3.7, 4.75, 2, 1, FRAME);
  win(4.1, 5.1, 3.7, 4.75, 2, 2, FRAME);
  win(8.2, 9.15, 3.75, 4.7, 4, 3, FRAME);
  // Ground floor
  win(2.5, 3.5, 1.2, 2.2, 4, 3, DARK);
  win(6.15, 7.1, 1.2, 2.2, 4, 3, FRAME);
  win(8.35, 9.4, 1.2, 2.2, 3, 2, 0x6b3b31);

  // Entrance, inferred: hidden by the wall in the photos
  caja(4.25, 5.2, 0.3, 2.4, -0.04, 0.05, 'metal', 0x77736d);
  pano('frente', 4.33, 4.69, 0.4, 2.3, -0.055, 'metal', 0x5a5d5e);
  pano('frente', 4.76, 5.12, 0.4, 2.3, -0.055, 'metal', 0x5a5d5e);
  caja(4.1, 5.35, 0, 0.15, -0.4, 0, 'concreto', CONC);

  // Left side windows
  const side = [[0.7, 1.9], [2.8, 3.9], [4.8, 5.8]];
  for (const [a, b] of side) {
    ventana('izq', a, b, 6.1, 7.1, X0 - 0.015, {vidrio: GLASS, marco: 0x8b8d8d, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    ventana('izq', a, b, 3.6, 4.7, X0 - 0.015, {vidrio: GLASS, marco: 0x8b8d8d, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
  }
  ventana('izq', 0.8, 1.8, 1.2, 2.2, XG - 0.015, {vidrio: GLASS, marco: 0x8b8d8d, nx: 2, ny: 2});
  ventana('izq', 4.6, 5.6, 1.2, 2.2, XG - 0.015, {vidrio: GLASS, marco: 0x8b8d8d, nx: 2, ny: 2});

  // Right side: blank party wall with exposed frame
  for (const z of [0, 3.15, 6.3]) caja(X1 - 0.1, X1 + 0.025, 0.3, 7.9, z, z + 0.2, 'concreto', CONC);
  for (const y of [2.7, 5.2]) caja(X1 - 0.1, X1 + 0.02, y, y + 0.17, 0, ZB, 'concreto', CONC);

  // Back: plain brick with small windows
  for (const y of [2.7, 5.2]) caja(XG, X1, y, y + 0.17, ZB - 0.1, ZB + 0.025, 'concreto', CONC);
  for (const y of [1.3, 3.8, 6.3]) {
    for (const x of [1.8, 5.0, 8.2]) {
      ventana('fondo', x, x + 0.9, y, y + 0.8, ZB, {vidrio: GLASS, marco: 0x8b8d8d, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
    }
  }

  // Flat roof: slab edge, low parapet and membrane
  caja(0.03, 10.56, 7.82, 7.96, -0.1, 6.56, 'concreto', 0xb3aca1);
  techo(0.2, 10.4, 0.1, 6.4, 7.975, 'concreto', 0x8f8c86);
  caja(X0, X1, 7.96, 8.14, 0, 0.14, 'ladrillo', BRICK2);
  caja(X0, X1, 7.96, 8.14, ZB - 0.14, ZB, 'ladrillo', BRICK2);
  caja(X0, X0 + 0.14, 7.96, 8.14, 0.14, ZB - 0.14, 'liso', WHITE);
  caja(X1 - 0.14, X1, 7.96, 8.14, 0.14, ZB - 0.14, 'ladrillo', BRICK2);
  caja(0.06, 10.54, 8.14, 8.2, -0.04, 0.18, 'concreto', 0xb9b2a7);
  caja(0.06, 10.54, 8.14, 8.2, ZB - 0.18, ZB + 0.04, 'concreto', 0xb9b2a7);
  caja(0.06, 0.28, 8.14, 8.2, 0.18, ZB - 0.18, 'concreto', 0xb9b2a7);
  caja(10.32, 10.54, 8.14, 8.2, 0.18, ZB - 0.18, 'concreto', 0xb9b2a7);

  // Rainwater pipe
  caja(7.62, 7.7, 0.3, 7.85, -0.08, 0.02, 'metal', 0x8d8a84);
}
