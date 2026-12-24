// Modelled: the five-storey brick building with the "D'Cortinas" and "Portal Norte" shopfronts.
// The red marks straddle it and its right-hand neighbour, which is mostly hidden by the tree.
export const medidas = { ancho: 6.1, fondo: 17, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1, ZB = 14.5, R = 0.16;
  const LAD = 0x9a5a44, LAD2 = 0xb08468, LADL = 0xa67c64, CON = 0xa39a8e;
  const MARCO = 0x2b2826, OSC = 0x1b1a19, VID = 0x4a4642;

  // ---------- Main volumes ----------
  caja(0, W, 3.5, 13.3, R, ZB, 'ladrillo', LADL);
  caja(0, W, 0, 3.5, 0.9, ZB, 'ladrillo', LADL);
  caja(0, W, 0, 2.9, ZB, 17, 'ladrillo', LADL);
  techo(0, W, ZB, 17, 2.92, 'concreto', 0x8b8780);

  // ---------- Facade skin: spandrels and piers in front of the recessed glazing ----------
  caja(0, W, 2.65, 3.7, 0, 0.9, 'ladrillo', LAD);
  caja(0, W, 5.35, 6.4, 0, R, 'ladrillo', LAD);
  caja(0, W, 8.05, 9.2, 0, R, 'ladrillo', LAD);
  caja(0, W, 10.7, 11.8, 0, R, 'ladrillo', LAD2);
  caja(0, W, 13.05, 13.3, 0, R, 'ladrillo', LAD2);
  const pisos = [[3.7, 5.35], [6.4, 8.05], [9.2, 10.7]];
  for (const [y0, y1] of pisos) {
    caja(0, 0.12, y0, y1, 0, R, 'ladrillo', LAD);
    caja(5.7, W, y0, y1, 0, R, 'ladrillo', LAD);
    caja(0.06, 5.76, y0 - 0.08, y0, -0.05, R, 'concreto', CON);
    caja(0, W, y1, y1 + 0.16, -0.025, 0.05, 'ladrillo', LAD2);
  }
  // fifth floor piers
  caja(0, 0.2, 11.8, 13.05, 0, R, 'ladrillo', LAD2);
  caja(2.65, 3.2, 11.8, 13.05, 0, R, 'ladrillo', LAD2);
  caja(5.8, W, 11.8, 13.05, 0, R, 'ladrillo', LAD2);

  // ---------- Windows ----------
  // 2nd floor: dark glazing behind vertical security bars
  ventana('frente', 0.12, 2.9, 3.7, 5.35, R, {vidrio: 0x3a2f2a, marco: MARCO, nx: 3});
  ventana('frente', 2.9, 5.7, 3.7, 5.35, R, {vidrio: 0x3a2f2a, marco: MARCO, nx: 3});
  for (let i = 0; i <= 30; i++) {
    const x = 0.17 + i * 0.182;
    caja(x - 0.012, x + 0.012, 3.7, 5.35, 0.03, 0.055, 'metal', 0x3b2a24);
  }
  for (const y of [3.95, 5.1]) caja(0.12, 5.7, y, y + 0.03, 0.025, 0.06, 'metal', 0x3b2a24);

  // 3rd floor: curtains behind glass
  ventana('frente', 0.12, 1.95, 6.4, 8.05, R, {vidrio: 0x625a52, marco: MARCO, nx: 2});
  ventana('frente', 1.95, 2.9, 6.4, 8.05, R, {vidrio: 0x5a524b, marco: MARCO});
  ventana('frente', 2.9, 3.85, 6.4, 8.05, R, {vidrio: 0x6a625a, marco: MARCO});
  ventana('frente', 3.85, 5.7, 6.4, 8.05, R, {vidrio: 0x5f574f, marco: MARCO, nx: 2});

  // 4th floor: pale central post, dark sliding panes at the edges
  ventana('frente', 0.12, 2.35, 9.2, 10.7, R, {vidrio: 0x5d5650, marco: MARCO, nx: 3});
  ventana('frente', 2.35, 2.88, 9.2, 10.7, R, {vidrio: 0x2c2d2f, marco: MARCO});
  caja(2.88, 2.98, 9.2, 10.7, 0.04, R, 'liso', 0xd2cec6);
  ventana('frente', 2.98, 3.4, 9.2, 10.7, R, {vidrio: 0x2c2d2f, marco: MARCO});
  ventana('frente', 3.4, 5.15, 9.2, 10.7, R, {vidrio: 0x81776d, marco: MARCO, nx: 2});
  ventana('frente', 5.15, 5.7, 9.2, 10.7, R, {vidrio: 0x2c2d2f, marco: MARCO});

  // 5th floor: two separate windows
  ventana('frente', 0.2, 2.65, 11.8, 13.05, R, {vidrio: 0x34383b, marco: MARCO, nx: 3});
  ventana('frente', 3.2, 3.55, 11.8, 13.05, R, {vidrio: 0x25292c, marco: 0x171717});
  ventana('frente', 3.55, 5.45, 11.8, 13.05, R, {vidrio: 0x2b3034, marco: 0x171717, nx: 2});
  ventana('frente', 5.45, 5.8, 11.8, 13.05, R, {vidrio: 0x25292c, marco: 0x171717});
  caja(0.15, 2.7, 11.73, 11.8, -0.04, R, 'concreto', CON);
  caja(3.15, 5.85, 11.73, 11.8, -0.04, R, 'concreto', CON);

  // ---------- Ground floor ----------
  caja(0, 0.3, 0, 2.65, 0, 0.9, 'ladrillo', LAD);
  caja(2.15, 2.35, 0, 2.65, 0, 0.9, 'concreto', 0x77705f);
  caja(3.05, 3.15, 0, 2.65, 0, 0.9, 'metal', 0x4b463c);
  caja(5.6, W, 0, 2.65, 0, 0.9, 'ladrillo', LAD);
  caja(0, W, 0, 0.06, -0.05, 0.9, 'concreto', 0x9b958a);

  // Left shop (curtains): dark opening, glass display case, rolls of fabric
  pano('frente', 0.3, 2.15, 0.06, 2.65, 0.89, 'liso', OSC);
  caja(0.35, 1.5, 0.06, 1.1, 0.12, 0.55, 'liso', 0x4a4844);
  ventana('frente', 0.37, 1.48, 0.12, 1.05, 0.12, {vidrio: 0x8b9190, marco: 0xc9c7c0, grosor: 0.04, saliente: 0.03, nx: 4, ny: 3});
  const telas = [0x8b2e25, 0xd8cbb2, 0x6f4a34, 0xb8402e, 0xe3ddd0, 0x54372a, 0xa8752e];
  for (let i = 0; i < 7; i++) {
    caja(0.03, 0.29, 0.2 + i * 0.32, 0.46 + i * 0.32, -0.07, 0, 'liso', telas[i]);
  }
  caja(1.62, 2.1, 0.06, 2.3, 0.6, 0.89, 'liso', 0x35302b);
  ventana('frente', 0.45, 1.5, 1.35, 2.5, 0.89, {vidrio: 0x39403d, marco: 0x4a4a40, nx: 2});

  // Greenish metal door with a barred window
  caja(2.35, 3.05, 0.06, 2.65, 0.1, 0.9, 'metal', 0x6d6a50);
  ventana('frente', 2.45, 2.95, 1.2, 2.3, 0.1, {vidrio: 0x34362f, marco: 0x55523f, nx: 3, ny: 2, grosor: 0.04});
  pano('frente', 2.45, 2.95, 0.2, 1.05, 0.085, 'metal', 0x7b775b);

  // Right shop (hardware store): stocked shelves behind a grille
  pano('frente', 3.15, 5.6, 0.06, 2.65, 0.89, 'liso', 0x25201a);
  const cosas = [0xd9a520, 0xb93a26, 0xd8d2c0, 0x3b6a9a, 0xe0b93a, 0x5a5a58, 0xc96f26];
  for (let j = 0; j < 5; j++) {
    const y = 0.3 + j * 0.45;
    caja(3.2, 5.55, y - 0.05, y, 0.5, 0.89, 'metal', 0xb58f2a);
    for (let i = 0; i < 10; i++) {
      const x = 3.24 + i * 0.23, h = 0.17 + ((i * 3 + j * 5) % 4) * 0.045;
      caja(x, x + 0.17, y, y + h, 0.56, 0.89, 'liso', cosas[(i * 2 + j * 3) % 7]);
    }
  }
  for (let i = 0; i <= 16; i++) {
    const x = 3.17 + i * 0.15;
    caja(x - 0.011, x + 0.011, 0.06, 2.65, 0.08, 0.105, 'metal', 0x2a2723);
  }
  for (const y of [0.12, 0.9, 1.75, 2.55]) caja(3.15, 5.6, y, y + 0.04, 0.07, 0.11, 'metal', 0x2a2723);
  // yellow goods hanging beside the entrance
  caja(3.2, 3.48, 0.75, 2.2, 0.0, 0.08, 'liso', 0xc99a24);

  // ---------- Signs ----------
  caja(0.04, 2.45, 2.68, 3.52, -0.12, 0, 'metal', 0x3d5142);
  aviso('frente', 0.06, 2.43, 2.96, 3.5, -0.13, "D'CORTINAS", {fondo: 0x4c6552, tinta: 0xf0eee2});
  aviso('frente', 0.06, 2.43, 2.7, 2.95, -0.13, 'DE FABRICA', {fondo: 0x3f5545, tinta: 0xe9e4d2});
  caja(2.62, 5.62, 2.68, 3.34, -0.12, 0, 'metal', 0x8d8d8d);
  pano('frente', 2.64, 3.5, 2.7, 3.32, -0.13, 'liso', 0x27408f);
  // tool icons on the blue panel: hammer and plug
  cuad([2.76, 2.82, -0.14], [2.82, 2.78, -0.14], [3.02, 3.09, -0.14], [2.96, 3.13, -0.14], 'liso', 0xf2f2f2);
  cuad([2.86, 3.15, -0.14], [3.06, 3.01, -0.14], [3.12, 3.1, -0.14], [2.92, 3.24, -0.14], 'liso', 0xf2f2f2);
  pano('frente', 3.2, 3.4, 2.93, 3.09, -0.14, 'liso', 0xf2f2f2);
  pano('frente', 3.22, 3.26, 3.09, 3.21, -0.14, 'liso', 0xf2f2f2);
  pano('frente', 3.34, 3.38, 3.09, 3.21, -0.14, 'liso', 0xf2f2f2);
  pano('frente', 3.28, 3.32, 2.78, 2.93, -0.14, 'liso', 0xf2f2f2);
  aviso('frente', 3.5, 5.6, 3.1, 3.32, -0.13, 'FERRETERIA', {fondo: 0xc9453d, tinta: 0xf6e9df});
  aviso('frente', 3.5, 5.6, 2.7, 3.1, -0.13, 'Portal Norte', {fondo: 0xc9453d, tinta: 0xffffff});
  caja(5.74, 6.0, 2.72, 3.12, -0.06, 0, 'liso', 0x17181c);
  pano('frente', 5.79, 5.95, 2.85, 2.93, -0.07, 'liso', 0xd8d2b8);

  // ---------- Party walls: exposed slab edges ----------
  for (const y of [3.45, 6.05, 8.8, 11.4]) {
    pano('izq', R, ZB, y, y + 0.22, -0.0, 'concreto', 0x9b9186);
    pano('der', R, ZB, y, y + 0.22, W, 'concreto', 0x9b9186);
  }

  // ---------- Back (inferred) ----------
  const atras = [[4.2, 5.4], [6.9, 8.1], [9.6, 10.75], [11.95, 13.0]];
  for (const [y0, y1] of atras) {
    ventana('fondo', 0.6, 2.6, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.5, 5.5, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    caja(0.55, 2.65, y0 - 0.08, y0, ZB, ZB + 0.08, 'concreto', CON);
    caja(3.45, 5.55, y0 - 0.08, y0, ZB, ZB + 0.08, 'concreto', CON);
  }
  ventana('fondo', 3.6, 5.2, 1.1, 2.2, 16.93, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05});
  pano('fondo', 1, 1.95, 0, 2.15, 17, 'metal', 0x5c5a52);

  // ---------- Roof: thin projecting slab with dark metal edge ----------
  caja(0, W, 13.3, 13.42, -0.25, ZB + 0.15, 'concreto', 0x8f8a82);
  caja(0, W, 13.36, 13.5, -0.3, -0.2, 'metal', 0x4b4e4c);
  techo(0, W, -0.2, ZB + 0.15, 13.44, 'metal', 0x858783);
  for (let i = 0; i <= 10; i++) {
    const x = 0.02 + i * 0.6;
    caja(x, x + 0.05, 13.42, 13.48, -0.2, ZB + 0.15, 'metal', 0x767975);
  }
}
