export const medidas = { ancho: 8.3, fondo: 15.2, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xddd0ae, WHITE = 0xe6e3da, WOOD = 0x8a5a36, GLASS = 0x87908f;
  const DARKGLASS = 0x4b5657, PLASTER = 0xcfc5aa, ROOF = 0x6a5b51, STEEL = 0x55585a;
  const F = 0.3;    // facade plane
  const C = 0.45;   // core plane, behind the facade skin
  const W = 0.44;   // window plane, inside the reveals

  // ---------- main volumes ----------
  caja(0, 8.3, 2.55, 5.55, C, 8.9, 'ladrillo', BRICK);
  caja(0, 4.95, 0, 2.55, C, 8.9, 'ladrillo', BRICK);
  caja(4.95, 8.3, 0, 2.55, 1.4, 8.9, 'liso', PLASTER);
  caja(8.1, 8.3, 0, 2.55, C, 1.4, 'ladrillo', BRICK);
  // rear wing beside the patio, and back volume
  caja(4.4, 8.3, 0, 5.3, 8.9, 12.9, 'liso', PLASTER);
  caja(0, 8.3, 0, 5.3, 12.9, 15.0, 'liso', PLASTER);

  // ---------- brick facade skin with real openings ----------
  const skin = (x0, x1, y0, y1) => caja(x0, x1, y0, y1, F, C, 'ladrillo', BRICK);
  // ground floor
  skin(0, 0.75, 0, 2.55);
  skin(0.75, 4.15, 0, 0.65);
  skin(4.15, 4.95, 0, 2.55);
  skin(8.1, 8.3, 0, 2.55);
  // band between storeys
  skin(0, 8.3, 2.55, 3.87);
  // upper floor piers
  skin(0, 0.75, 3.87, 5.2);
  skin(2.15, 2.55, 3.87, 5.2);
  skin(3.95, 5.0, 3.87, 5.2);
  skin(7.3, 8.3, 3.87, 5.2);
  skin(0, 8.3, 5.2, 5.55);

  // ---------- upper windows ----------
  ventana('frente', 0.75, 2.15, 3.87, 5.2, W, {vidrio: GLASS, marco: WOOD, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 2.55, 3.95, 3.87, 5.2, W, {vidrio: GLASS, marco: WOOD, grosor: 0.08, nx: 2, ny: 1});
  ventana('frente', 5.0, 7.3, 3.87, 5.2, W, {vidrio: GLASS, marco: WOOD, grosor: 0.08, nx: 2, ny: 1});
  caja(5.0, 7.3, 4.8, 4.87, 0.37, C, 'liso', WOOD);
  // white sills
  caja(0.68, 4.2, 3.79, 3.87, 0.2, C, 'liso', WHITE);
  caja(4.9, 7.42, 3.79, 3.87, 0.2, C, 'liso', WHITE);

  // ---------- ground floor picture window ----------
  ventana('frente', 0.75, 4.15, 0.65, 2.55, W, {vidrio: DARKGLASS, marco: WOOD, grosor: 0.09, nx: 3, ny: 1});
  caja(0.75, 4.15, 2.03, 2.1, 0.37, C, 'liso', WOOD);
  rejilla(0.84, 4.06, 0.74, 1.3, 3, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.4, 'vidrio', 0xb4c6c4);
  }, {margenX: 0.04, margenY: 0});
  caja(0.68, 4.22, 0.57, 0.65, 0.22, C, 'liso', WHITE);

  // ---------- recessed entrance behind the white grille ----------
  caja(4.95, 8.1, 0, 0.1, 0.32, 1.4, 'concreto', 0x9b8f84);
  caja(5.65, 6.6, 0.1, 2.3, 1.34, 1.4, 'liso', WHITE);
  pano('frente', 5.78, 6.47, 1.15, 2.15, 1.33, 'vidrio', DARKGLASS);
  ventana('frente', 6.85, 7.95, 0.8, 2.3, 1.4, {vidrio: DARKGLASS, marco: WHITE, nx: 2, ny: 1});
  const n = 25;
  for (let i = 0; i <= n; i++) {
    const x = 4.97 + i * (3.07 / n);
    caja(x, x + 0.04, 0.1, 2.55, 0.35, 0.39, 'metal', WHITE);
  }
  for (const y of [0.16, 1.2, 2.47]) {
    caja(4.95, 8.1, y, y + 0.06, 0.33, 0.4, 'metal', WHITE);
  }
  // gate leaf frame and lock
  caja(5.56, 5.66, 0.1, 2.5, 0.31, 0.4, 'metal', WHITE);
  caja(6.54, 6.64, 0.1, 2.5, 0.31, 0.4, 'metal', WHITE);
  caja(5.56, 6.64, 2.2, 2.28, 0.31, 0.4, 'metal', WHITE);
  caja(6.36, 6.54, 1.08, 1.34, 0.31, 0.4, 'metal', 0xc9c8c2);
  // house number plaque and worn bricks over the entrance
  caja(6.45, 6.7, 2.65, 2.8, 0.28, 0.31, 'liso', 0x35574c);
  const worn = [[7.0, 2.62], [7.3, 2.7], [7.55, 2.62], [7.75, 2.78], [7.2, 2.86]];
  for (const [x, y] of worn) {
    pano('frente', x, x + 0.22, y, y + 0.07, 0.293, 'liso', 0xb08a60);
  }

  // ---------- eaves, gutter and downpipes ----------
  caja(0, 8.3, 5.55, 5.7, -0.12, C, 'liso', WHITE);
  caja(0, 8.3, 5.7, 5.86, -0.25, 0.3, 'liso', 0xd5d2c9);
  caja(0, 8.3, 5.84, 5.89, -0.28, -0.12, 'metal', 0xa5a49e);
  caja(0.04, 0.15, 0, 5.56, 0.19, F, 'metal', WHITE);
  caja(8.15, 8.26, 0, 5.56, 0.19, F, 'metal', WHITE);
  for (const y of [1.4, 3.2, 4.9]) {
    caja(0.01, 0.18, y, y + 0.05, 0.17, F, 'metal', 0xbdbbb3);
    caja(8.12, 8.29, y, y + 0.05, 0.17, F, 'metal', 0xbdbbb3);
  }

  // ---------- low pitched main roof ----------
  inclinado(0, 8.3, 5.8, 0.2, 6.35, 4.6, 'liso', ROOF);
  inclinado(0, 8.3, 6.35, 4.6, 5.6, 8.9, 'liso', ROOF);
  for (const x of [0.01, 8.29]) {
    cuad([x, 5.8, 0.2], [x, 6.35, 4.6], [x, 5.6, 8.9], [x, 5.5, 4.6], 'liso', PLASTER);
    cuad([x, 5.8, 0.2], [x, 5.5, 0.45], [x, 5.5, 4.6], [x, 5.55, 4.6], 'liso', PLASTER);
  }
  caja(0, 8.3, 6.28, 6.41, 4.5, 4.7, 'liso', 0x574a42);
  caja(0, 8.3, 5.5, 5.64, 8.75, 8.9, 'liso', WHITE);

  // ---------- flat rear roofs with low parapets ----------
  techo(4.4, 8.3, 8.9, 12.9, 5.32, 'concreto', 0x8b8780);
  techo(0, 8.3, 12.9, 15.0, 5.32, 'concreto', 0x8b8780);
  caja(4.4, 4.52, 5.3, 5.5, 8.9, 13.02, 'liso', PLASTER);
  caja(8.18, 8.3, 5.3, 5.5, 8.9, 15.0, 'liso', PLASTER);
  caja(0, 8.18, 5.3, 5.5, 14.88, 15.0, 'liso', PLASTER);
  caja(0, 0.12, 5.3, 5.5, 12.9, 14.88, 'liso', PLASTER);
  caja(0.12, 4.4, 5.3, 5.5, 12.9, 13.02, 'liso', PLASTER);

  // ---------- security wire above the front eave ----------
  for (const x of [4.0, 6.0, 7.7]) {
    caja(x, x + 0.04, 5.8, 6.75, 0.1, 0.14, 'metal', STEEL);
  }
  cuad([7.2, 5.85, 0.12], [7.24, 5.85, 0.12], [7.74, 6.6, 0.12], [7.7, 6.6, 0.12], 'metal', STEEL);
  for (const y of [6.0, 6.25, 6.6]) {
    caja(4.0, 7.74, y, y + 0.012, 0.114, 0.126, 'metal', 0x858886);
  }
  for (let i = 0; i < 22; i++) {
    const x = 4.03 + i * 0.165;
    const a = i % 2 ? 6.255 : 6.005, b = i % 2 ? 6.005 : 6.255;
    cuad([x, a, 0.12], [x + 0.165, b, 0.12], [x + 0.165, b + 0.014, 0.12], [x, a + 0.014, 0.12], 'metal', 0x9a9d9b);
  }

  // ---------- patio and back elevations (inferred) ----------
  const plain = {vidrio: GLASS, marco: WOOD, nx: 2, ny: 1};
  ventana('fondo', 0.7, 2.0, 3.8, 5.0, 8.9, plain);
  ventana('fondo', 2.5, 3.8, 3.8, 5.0, 8.9, plain);
  ventana('fondo', 0.7, 2.6, 0.9, 2.3, 8.9, plain);
  caja(3.0, 3.85, 0, 2.15, 8.9, 8.95, 'liso', WOOD);
  ventana('izq', 9.7, 11.9, 3.8, 5.0, 4.4, plain);
  ventana('izq', 9.7, 11.9, 0.9, 2.3, 4.4, plain);
  ventana('frente', 1.2, 2.8, 3.8, 5.0, 12.9, plain);
  ventana('frente', 1.2, 2.8, 0.9, 2.3, 12.9, plain);
  for (const y of [0.95, 3.8]) {
    ventana('fondo', 1.0, 2.5, y, y + 1.2, 15.0, plain);
    ventana('fondo', 3.6, 4.4, y + 0.5, y + 1.2, 15.0, {vidrio: GLASS, marco: WOOD});
    ventana('fondo', 5.6, 7.3, y, y + 1.2, 15.0, plain);
  }
}
