export const medidas = { ancho: 4.0, fondo: 9.4, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4.0, D = 9.4;
  const BRICK = 0x9b7364, PALE = 0xc3c1ba, CONC = 0x99958c, DARK = 0x4a4c4e;
  const GLASS = 0x5d6d78, FRAME = 0xd6d6d2;

  // Main volumes: pale ground floor, slab band, exposed brick upper floor
  caja(0, W, 0, 2.7, 0, D, 'liso', PALE);
  caja(0, W, 2.7, 2.95, 0, D, 'concreto', CONC);
  caja(0, W, 2.95, 5.55, 0, D, 'ladrillo', BRICK);

  // Projecting floor slab and plinth
  caja(0, W, 2.68, 2.9, -0.35, 0, 'concreto', CONC);
  caja(0, 0.35, 0, 0.35, -0.05, 0, 'concreto', CONC);
  caja(1.4, W, 0, 0.35, -0.05, 0, 'concreto', CONC);

  // Roof and parapet
  techo(0.15, W - 0.15, 0.15, D - 0.15, 5.56, 'concreto', 0x85827b);
  caja(0, W, 5.55, 5.92, 0, 0.15, 'ladrillo', BRICK);
  caja(0, W, 5.55, 5.92, D - 0.15, D, 'ladrillo', BRICK);
  caja(0, 0.15, 5.55, 5.92, 0.15, D - 0.15, 'ladrillo', BRICK);
  caja(W - 0.15, W, 5.55, 5.92, 0.15, D - 0.15, 'ladrillo', BRICK);
  caja(0, W, 5.92, 6.0, -0.06, 0.18, 'concreto', CONC);
  caja(0, W, 5.92, 6.0, D - 0.18, D, 'concreto', CONC);
  caja(0, 0.18, 5.92, 6.0, 0.18, D - 0.18, 'concreto', CONC);
  caja(W - 0.18, W, 5.92, 6.0, 0.18, D - 0.18, 'concreto', CONC);
  // Rooftop hatch
  caja(2.3, 3.4, 5.55, 6.1, 6.2, 7.5, 'concreto', 0x8d8a83);

  // Ground floor: metal door with transom, and a wide window
  caja(0.42, 1.32, 0, 2.05, -0.04, 0, 'metal', DARK);
  pano('frente', 0.5, 0.85, 0.15, 1.95, -0.045, 'metal', 0x5c5f61);
  pano('frente', 0.89, 1.24, 0.15, 1.95, -0.045, 'metal', 0x5c5f61);
  caja(1.12, 1.17, 0.95, 1.15, -0.09, -0.04, 'metal', 0xb5b5b0);
  ventana('frente', 0.42, 1.32, 2.08, 2.5, 0, {vidrio: GLASS, marco: DARK});
  ventana('frente', 1.75, 3.6, 0.95, 2.3, 0, {vidrio: GLASS, marco: FRAME, nx: 3});
  caja(1.65, 3.7, 0.85, 0.95, -0.12, 0, 'concreto', CONC);

  // Upper floor: two windows with sills and lintels
  for (const [a, b] of [[0.45, 1.75], [2.25, 3.55]]) {
    ventana('frente', a, b, 3.8, 5.05, 0, {vidrio: GLASS, marco: FRAME, nx: 2});
    caja(a - 0.08, b + 0.08, 3.7, 3.8, -0.1, 0, 'concreto', CONC);
    caja(a - 0.08, b + 0.08, 5.05, 5.2, -0.04, 0, 'concreto', CONC);
  }

  // Side walls: mostly blank brick, with exposed concrete frame
  for (const z of [0.05, 3.1, 6.2, 9.1]) {
    pano('izq', z, z + 0.25, 2.95, 5.55, -0.005 + 0.005, 'concreto', CONC);
    pano('der', z, z + 0.25, 2.95, 5.55, W, 'concreto', CONC);
  }

  // Back: service door and windows
  pano('fondo', 0.5, 1.4, 0, 2.1, D + 0.005, 'metal', DARK);
  ventana('fondo', 2.1, 3.4, 1.0, 2.2, D, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.03});
  ventana('fondo', 0.5, 1.6, 3.9, 5.0, D, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.03});
  ventana('fondo', 2.4, 3.5, 3.9, 5.0, D, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.03});
}
