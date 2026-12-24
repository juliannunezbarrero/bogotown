export const medidas = { ancho: 15.7, fondo: 9.2, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.2, B = 9.1, XR = 15.5, ZN = 5.8;
  const BRICK = 0x8a4a36, YEL = 0xc49a55, GRIS = 0x9c9a95, CLARO = 0xb9b6ae;
  const LOSA = 0xb0a48e, OSC = 0x3b403d, VID = 0x50606a, MAR = 0x85898a, NEGRO = 0x2a2928;
  const op = (nx, ny) => ({ vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.06, nx: nx, ny: ny });

  // ---------- main volumes ----------
  caja(0, W, 0, 10.2, 0, B, 'ladrillo', BRICK);
  caja(W, XR, 0, 10.2, ZN, B, 'liso', CLARO);
  // floor slab under the top storey
  caja(0, W + 0.08, 10.2, 10.4, -0.12, B, 'concreto', LOSA);
  caja(W, XR, 10.2, 10.4, ZN - 0.06, B, 'concreto', LOSA);
  // top storey
  caja(0, 8.1, 10.4, 11.65, 0, B, 'liso', GRIS);
  caja(8.1, W, 10.4, 11.9, 0, B, 'liso', OSC);
  caja(W, XR, 10.4, 11.55, ZN, B, 'liso', CLARO);
  // roofs
  caja(0, 8.1, 11.65, 11.75, -0.12, B, 'metal', 0x7d807e);
  caja(8.1, W + 0.1, 11.9, 12.0, -0.16, B, 'metal', 0x39443e);
  caja(W, XR, 11.55, 11.65, ZN - 0.1, B, 'metal', 0x858784);
  for (let i = 0; i < 9; i++) caja(0.5 + i * 0.88, 0.56 + i * 0.88, 11.75, 11.79, -0.1, B, 'metal', 0x6d706e);
  for (let i = 0; i < 6; i++) caja(8.5 + i * 0.85, 8.56 + i * 0.85, 12.0, 12.04, -0.14, B, 'metal', 0x303a35);

  // ---------- front: finishes ----------
  caja(0, 3.0, 2.75, 10.2, -0.04, 0.3, 'liso', GRIS);
  caja(3.0, 3.75, 0, 10.2, -0.08, 0.3, 'liso', YEL);
  caja(8.1, 8.8, 0, 10.2, -0.08, 0.3, 'liso', YEL);
  caja(11.8, W, 0, 10.2, -0.08, 0.3, 'liso', YEL);

  // ---------- front: storeys 2 and 3 ----------
  const pisos = [[5.35, 6.6], [7.7, 8.95]];
  for (const [y0, y1] of pisos) {
    ventana('frente', 0.5, 2.6, y0, y1, -0.04, op(3, 1));
    ventana('frente', 3.85, 5.8, y0, y1, 0, op(3, 1));
    ventana('frente', 6.0, 8.0, y0, y1, 0, op(3, 1));
    ventana('frente', 8.9, 11.7, y0, y1, 0, op(3, 1));
    caja(3.75, 8.1, y0 - 0.1, y0, -0.06, 0.1, 'concreto', LOSA);
    caja(8.8, 11.8, y0 - 0.1, y0, -0.06, 0.1, 'concreto', LOSA);
    caja(0.4, 2.7, y0 - 0.1, y0, -0.1, 0.1, 'concreto', 0xaaa79f);
  }
  // low windows above the shopfronts
  ventana('frente', 0.5, 2.6, 2.95, 4.05, -0.04, op(3, 1));
  ventana('frente', 3.85, 5.8, 2.95, 4.05, 0, op(3, 1));
  ventana('frente', 6.0, 8.0, 2.95, 4.05, 0, op(3, 1));
  ventana('frente', 8.9, 11.7, 2.95, 4.05, 0, op(3, 1));
  baranda('frente', 8.9, 11.7, 2.95, -0.09, { alto: 1.05, color: 0xc9c9c4, cada: 0.2 });

  // ---------- front: top storey ----------
  ventana('frente', 0.5, 2.65, 10.6, 11.45, 0, op(3, 1));
  pano('frente', 0.57, 1.15, 10.67, 11.38, -0.07, 'liso', 0x4577a5);
  ventana('frente', 3.6, 5.4, 10.6, 11.45, 0, op(3, 1));
  ventana('frente', 5.75, 7.9, 10.6, 11.45, 0, op(3, 1));
  ventana('frente', 8.3, 10.6, 10.6, 11.65, 0, { vidrio: 0x3a4548, marco: 0x596059, nx: 3, ny: 1 });
  ventana('frente', 10.75, 13.0, 10.6, 11.65, 0, { vidrio: 0x3a4548, marco: 0x596059, nx: 3, ny: 1 });
  pano('frente', 9.35, 10.0, 10.75, 11.4, -0.08, 'liso', 0xc5cfcb);

  // ---------- front: signs ----------
  caja(3.8, 8.05, 4.15, 5.2, -0.12, 0.1, 'liso', 0xe9e8e3);
  aviso('frente', 3.85, 8.0, 4.2, 5.15, -0.14, 'pre unal·icfes', { fondo: 0xf0efea, tinta: 0x1c1c1c });
  caja(1.4, 4.7, 2.95, 3.85, -0.16, 0.1, 'liso', 0x1f5f9c);
  aviso('frente', 1.45, 2.7, 3.0, 3.8, -0.18, 'icfes', { fondo: 0xe6e8e8, tinta: 0x1d3f70 });
  aviso('frente', 2.75, 4.65, 3.0, 3.8, -0.18, 'PRE UNAL', { fondo: 0x1f5f9c, tinta: 0xf2d43c });

  // ---------- front: ground floor ----------
  caja(0, W, 0, 0.12, -0.1, 0.1, 'concreto', 0x77736c);
  caja(0.25, 2.8, 0.12, 1.6, -0.05, 0.1, 'metal', 0x9a9c9b);
  for (let i = 0; i < 8; i++) caja(0.25, 2.8, 0.24 + i * 0.17, 0.27 + i * 0.17, -0.07, 0, 'metal', 0x74777a);
  // white door with meter panels
  caja(5.65, 6.45, 0.12, 2.4, -0.06, 0.1, 'liso', 0xc9cac5);
  rejilla(5.7, 6.4, 1.1, 2.3, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.08, 'metal', 0x8d9291);
  }, { margenX: 0.06, margenY: 0.06 });
  // dark shopfront
  caja(6.6, 8.1, 0.12, 2.75, -0.03, 0.1, 'liso', NEGRO);
  ventana('frente', 6.7, 8.0, 0.2, 2.1, -0.03, { vidrio: 0x30373a, marco: 0x3b3b3a, nx: 2, ny: 1 });
  aviso('frente', 6.65, 8.05, 2.15, 2.6, -0.06, 'PIZZA LOCA', { fondo: 0x2a2928, tinta: 0xc8c4b8 });
  caja(8.8, 11.8, 0.12, 2.75, -0.03, 0.1, 'liso', NEGRO);
  ventana('frente', 8.85, 9.8, 0.15, 2.4, -0.03, { vidrio: 0x30373a, marco: 0x3b3b3a, nx: 1, ny: 1 });
  ventana('frente', 9.9, 11.75, 0.5, 2.4, -0.03, { vidrio: 0x39464a, marco: 0x3b3b3a, nx: 1, ny: 1 });
  // white graffiti cloud and lettering
  pano('frente', 10.1, 11.55, 1.2, 2.05, -0.11, 'liso', 0xdfe5df);
  pano('frente', 10.3, 11.35, 2.05, 2.25, -0.11, 'liso', 0xdfe5df);
  aviso('frente', 10.25, 11.4, 0.7, 1.2, -0.11, 'PIZZA', { fondo: 0x2f3838, tinta: 0xf0f0ea });

  // ---------- canopy, front and right side ----------
  const TOL = 0x8b7a68, xc = W + 0.75;
  cuad([6.6, 2.85, 0], [W, 2.85, 0], [xc, 2.6, -1.15], [6.6, 2.6, -1.15], 'metal', TOL);
  cuad([W, 2.85, 0], [W, 2.85, 5.0], [xc, 2.6, 5.0], [xc, 2.6, -1.15], 'metal', TOL);
  caja(6.6, xc, 2.52, 2.61, -1.18, -1.12, 'metal', 0x5b5048);
  caja(xc - 0.05, xc, 2.52, 2.61, -1.15, 5.0, 'metal', 0x5b5048);
  for (const x of [6.63, 9.0, 11.4, xc - 0.07]) caja(x, x + 0.06, 0, 2.6, -1.17, -1.11, 'metal', 0x4c4c4a);
  for (const x of [6.6, 8.4, 10.2, 12.0]) caja(x, x + 0.05, 2.52, 2.58, -1.15, 0.05, 'metal', 0x5b5048);

  // ---------- right side: brick part ----------
  caja(W - 0.3, W + 0.06, 0, 10.2, 4.6, ZN, 'liso', YEL);
  for (const [y0, y1] of [[2.95, 4.05], pisos[0], pisos[1]]) {
    ventana('der', 0.2, 2.15, y0, y1, W, op(2, 1));
    ventana('der', 2.35, 4.45, y0, y1, W, op(3, 1));
    caja(W - 0.1, W + 0.06, y0 - 0.1, y0, 0.1, 4.6, 'concreto', LOSA);
  }
  baranda('der', 0.2, 4.45, 2.95, W + 0.09, { alto: 1.05, color: 0x55524d, cada: 0.22 });
  caja(W - 0.1, W + 0.12, 6.65, 7.65, 0.1, 4.7, 'liso', 0xe9e8e3);
  aviso('der', 0.15, 4.65, 6.7, 7.6, W + 0.14, 'pre unal·icfes', { fondo: 0xf0efea, tinta: 0x1c1c1c });
  // top storey glazing
  ventana('der', 0.15, 2.7, 10.55, 11.7, W, { vidrio: 0x66757a, marco: 0x8b8f8d, nx: 3, ny: 2 });
  ventana('der', 2.85, 5.6, 10.55, 11.7, W, { vidrio: 0x7d898b, marco: 0x8b8f8d, nx: 4, ny: 2 });
  // ground floor
  caja(W - 0.1, W + 0.03, 0.12, 2.75, 0.1, 4.6, 'liso', NEGRO);
  ventana('der', 0.25, 1.5, 0.15, 2.4, W + 0.03, { vidrio: 0x30373a, marco: 0x3b3b3a, nx: 1, ny: 1 });
  ventana('der', 1.65, 4.4, 0.5, 2.4, W + 0.03, { vidrio: 0x39464a, marco: 0x3b3b3a, nx: 2, ny: 1 });
  pano('der', 2.0, 3.9, 1.2, 2.2, W + 0.11, 'liso', 0xdfe5df);
  aviso('der', 2.2, 3.7, 0.7, 1.2, W + 0.11, 'PIZZA', { fondo: 0x2f3838, tinta: 0xf0f0ea });

  // metal extraction duct
  caja(W, W + 0.42, 2.9, 12.6, 5.2, 5.62, 'metal', 0x9b9e9e);
  for (let y = 4; y < 12.5; y += 1.4) caja(W, W + 0.46, y, y + 0.07, 5.16, 5.66, 'metal', 0x7c8080);
  caja(W + 0.08, W + 0.34, 12.6, 12.85, 5.28, 5.54, 'metal', 0x5e6262);
  caja(W - 0.12, W + 0.54, 12.85, 12.95, 5.08, 5.74, 'metal', 0x6c7070);
  caja(W + 0.05, W + 0.37, 12.95, 13.08, 5.25, 5.57, 'metal', 0x6c7070);

  // ---------- rear right wing ----------
  for (const [y0, y1] of [[2.95, 4.05], pisos[0], pisos[1]]) {
    ventana('frente', 13.8, 15.2, y0, y1, ZN, op(2, 1));
    ventana('der', 6.4, 8.5, y0, y1, XR, op(3, 1));
    caja(XR - 0.1, XR + 0.06, y0 - 0.1, y0, 6.3, 8.6, 'concreto', LOSA);
  }
  ventana('frente', 13.8, 15.3, 10.6, 11.4, ZN, op(2, 1));
  ventana('der', 6.1, 8.8, 10.6, 11.4, XR, op(4, 1));
  caja(13.9, 14.9, 0, 2.2, ZN - 0.04, ZN + 0.1, 'metal', 0x5f6566);
  caja(XR - 0.1, XR + 0.04, 0, 2.4, 6.2, 8.7, 'metal', 0x7f8585);
  for (let i = 0; i < 6; i++) caja(XR, XR + 0.07, 0.05, 2.35, 6.3 + i * 0.45, 6.34 + i * 0.45, 'metal', 0x666b6b);

  // ---------- left party wall and back ----------
  pano('izq', 0, B, 0, 10.2, -0.01, 'concreto', 0xa3a19b);
  pano('fondo', 0, W, 0, 10.2, B + 0.01, 'concreto', 0xa9a59c);
  for (const [y0, y1] of [[2.95, 4.05], pisos[0], pisos[1], [10.6, 11.4]]) {
    ventana('fondo', 1.2, 2.8, y0, y1, B + 0.01, op(2, 1));
    ventana('fondo', 5.2, 6.8, y0, y1, B + 0.01, op(2, 1));
    ventana('fondo', 9.6, 11.2, y0, y1, B + 0.01, op(2, 1));
  }
}
