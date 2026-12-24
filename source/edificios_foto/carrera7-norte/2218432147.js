export const medidas = { ancho: 8.0, fondo: 12.7, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5040, BR2 = 0x74402f, CREMA = 0xb9a48c, BLANCO = 0xdedcd4;
  const NEGRO = 0x25272a, GRIS = 0x85837f, OSC = 0x17181a, PARED = 0x9a8878;
  const F = 0.12;   // upper facade plane
  const G = 0.65;   // recessed ground floor plane

  // ---------- main volumes ----------
  caja(0, 8, 0, 2.7, G, 10.6, 'ladrillo', BR2);
  caja(0, 8, 2.7, 5.5, F, 10.6, 'ladrillo', BR);
  caja(0, 3.9, 0, 5.5, 10.6, 12.7, 'ladrillo', BR);
  techo(0, 3.9, 10.6, 12.7, 5.51, 'concreto', GRIS);
  techo(0, 8, F, 10.6, 5.51, 'concreto', GRIS);
  // side piers of the ground floor
  caja(0, 0.14, 0, 2.7, F, G, 'ladrillo', BR2);
  caja(7.86, 8, 0, 2.7, F, G, 'ladrillo', BR2);
  // plinth
  caja(1.4, 1.75, 0, 0.3, G - 0.04, G, 'concreto', GRIS);

  // ---------- ground floor ----------
  // slab edge
  caja(0, 8, 2.6, 2.82, 0.02, G, 'concreto', CREMA);
  // left roller door
  pano('frente', 0.16, 1.38, 0, 2.45, G - 0.02, 'metal', 0xc9c8c3);
  for (let i = 1; i < 14; i++) {
    caja(0.16, 1.38, i * 0.175, i * 0.175 + 0.025, G - 0.045, G - 0.01, 'metal', 0xa5a5a1);
  }
  // wide open shopfront
  pano('frente', 1.75, 6.2, 0, 2.4, G - 0.02, 'liso', OSC);
  caja(1.75, 6.2, 2.25, 2.5, G - 0.12, G, 'metal', 0x6c6a66);
  caja(1.7, 1.78, 0, 2.4, G - 0.07, G, 'metal', 0x55524e);
  caja(6.17, 6.25, 0, 2.4, G - 0.07, G, 'metal', 0x55524e);
  caja(4.35, 4.45, 0, 2.3, G - 0.08, G, 'metal', 0x4a4845);
  // counter and shelves at the opening
  caja(2.1, 4.1, 0, 0.95, G - 0.1, G, 'liso', 0x5b4a3c);
  caja(4.6, 6.0, 1.1, 1.16, G - 0.08, G, 'liso', 0x8a7a55);
  caja(4.6, 6.0, 1.65, 1.71, G - 0.08, G, 'liso', 0x8a7a55);
  pano('frente', 5.2, 6.0, 1.8, 2.15, G - 0.04, 'liso', 0x2c4c8c);
  // white residential door
  caja(6.85, 7.75, 0, 2.3, G - 0.05, G, 'metal', 0xe4e3de);
  ventana('frente', 7.0, 7.6, 1.15, 2.05, G - 0.05, {vidrio: 0x3a4448, marco: 0xd4d3ce, grosor: 0.05, nx: 2, ny: 2});
  pano('frente', 7.0, 7.6, 0.2, 0.95, G - 0.06, 'liso', 0xc8c7c1);

  // ---------- second floor ----------
  const vent = (a, b) => {
    ventana('frente', a, b, 3.92, 5.08, F, {vidrio: 0x9a9c98, marco: 0x8a857c, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1});
    caja(a - 0.06, b + 0.06, 3.82, 3.92, F - 0.1, F, 'concreto', CREMA);
    // light curtain folds behind the glass, read as thin vertical lines
    const n = 18, w = (b - a) / n;
    for (let i = 1; i < n; i++) {
      if (i % 3 !== 0) pano('frente', a + i * w - 0.02, a + i * w + 0.02, 4.0, 5.0, F - 0.035, 'liso', 0xb9b6ac);
    }
  };
  vent(0.45, 3.4);
  vent(3.85, 7.35);

  // hardware store sign
  caja(2.6, 5.35, 2.92, 3.8, F - 0.1, F, 'metal', 0x2d4a60);
  aviso('frente', 2.64, 5.31, 2.96, 3.76, F - 0.115, 'FERRETERIA VICOM', {fondo: 0x6fa3bd, tinta: 0x1c2340});

  // ---------- terrace parapet with pierced blocks ----------
  caja(0, 8, 5.4, 5.62, -0.13, 0.3, 'concreto', CREMA);
  caja(0, 8, 5.32, 5.4, -0.05, F, 'concreto', 0x8f7765);
  caja(0, 8, 5.62, 5.72, F, 0.3, 'ladrillo', BR);
  caja(0, 0.25, 5.62, 6.72, F, 0.3, 'ladrillo', BR);
  caja(3.4, 3.8, 5.62, 6.72, F, 0.3, 'ladrillo', BR);
  caja(7.4, 8, 5.62, 6.72, F, 0.3, 'ladrillo', BR);
  caja(0, 8, 6.62, 6.74, F - 0.05, 0.33, 'concreto', 0xa08a78);
  const calado = (a, b, nx) => {
    caja(a, b, 5.72, 6.62, F + 0.03, 0.26, 'concreto', BLANCO);
    const ny = 4, w = (b - a) / nx, h = 0.9 / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const cx = a + (i + 0.5) * w, cy = 5.72 + (j + 0.5) * h;
      const rx = w * 0.4, ry = h * 0.4, z = F + 0.018;
      cuad([cx - rx, cy, z], [cx, cy - ry, z], [cx + rx, cy, z], [cx, cy + ry, z], 'liso', 0x3b3936);
      pano('frente', cx - 0.025, cx + 0.025, cy - 0.025, cy + 0.025, F + 0.008, 'liso', BLANCO);
    }
  };
  calado(0.25, 3.4, 14);
  calado(3.8, 7.4, 16);

  // ---------- covered terrace ----------
  // party walls and set-back enclosed rear part
  caja(0, 0.15, 5.5, 7.35, 1.5, 10.6, 'ladrillo', PARED);
  caja(7.85, 8, 5.5, 7.35, 0.3, 10.6, 'concreto', GRIS);
  caja(0.15, 7.85, 5.5, 7.35, 4.2, 10.6, 'ladrillo', 0x5d4a41);
  pano('frente', 0.15, 7.85, 5.52, 7.35, 4.18, 'liso', 0x35322f);
  ventana('frente', 1.0, 3.0, 6.1, 7.1, 4.17, {vidrio: 0x2d3438, marco: 0x6b6964, nx: 3});
  ventana('frente', 4.8, 6.6, 6.1, 7.1, 4.17, {vidrio: 0x2d3438, marco: 0x6b6964, nx: 3});
  pano('frente', 3.5, 4.35, 5.52, 7.2, 4.16, 'metal', 0x55585a);

  // steel posts, beams and dark sheet roof
  for (const x of [0.06, 2.65, 5.25, 7.78]) {
    caja(x, x + 0.08, 5.5, 7.4, 0.36, 0.44, 'metal', NEGRO);
  }
  caja(0, 8, 7.25, 7.42, 0.32, 0.46, 'metal', NEGRO);
  caja(0.15, 7.85, 6.98, 7.03, 0.37, 0.42, 'metal', NEGRO);
  for (let i = 0; i <= 10; i++) {
    const x = 0.02 + i * 0.788;
    caja(x, x + 0.06, 7.3, 7.42, 0.15, 4.3, 'metal', 0x303235);
  }
  caja(0, 8, 7.35, 7.48, 0.15, 10.6, 'metal', NEGRO);
  inclinado(0, 8, 7.49, 0.15, 7.86, 10.6, 'metal', 0x3a3d40);
  cuad([0, 7.48, 0.15], [0, 7.48, 10.6], [0, 7.86, 10.6], [0, 7.49, 0.15], 'metal', NEGRO);
  cuad([8, 7.48, 0.15], [8, 7.48, 10.6], [8, 7.86, 10.6], [8, 7.49, 0.15], 'metal', NEGRO);
  pano('fondo', 0, 8, 7.46, 7.86, 10.6, 'metal', NEGRO);
  // sheet ribs
  for (let i = 0; i <= 16; i++) {
    const x = i * 0.4975;
    inclinado(x, x + 0.04, 7.51, 0.15, 7.88, 10.6, 'metal', 0x54585b);
  }
  caja(0, 8, 7.78, 7.9, 10.45, 10.6, 'metal', NEGRO);

  // ---------- rear ----------
  // low parapet over the rear wing
  caja(0, 3.9, 5.5, 6.1, 12.55, 12.7, 'ladrillo', BR);
  caja(0, 0.15, 5.5, 6.1, 10.6, 12.55, 'ladrillo', BR);
  caja(3.75, 3.9, 5.5, 6.1, 10.6, 12.55, 'ladrillo', BR);
  ventana('fondo', 0.9, 2.9, 3.8, 5.0, 12.7 - 0.07, {vidrio: 0x4b565b, marco: 0x8a857c, saliente: 0.06, nx: 3});
  ventana('fondo', 4.8, 7.1, 3.8, 5.0, 10.6, {vidrio: 0x4b565b, marco: 0x8a857c, nx: 3});
  ventana('fondo', 5.8, 7.2, 1.1, 2.2, 10.6, {vidrio: 0x4b565b, marco: 0x8a857c, nx: 2});
  caja(4.4, 5.3, 0, 2.15, 10.6, 10.65, 'metal', 0x6f7274);
  ventana('fondo', 4.8, 6.8, 6.1, 7.05, 10.6, {vidrio: 0x3b4448, marco: 0x6b6964, nx: 3});
  ventana('der', 11.1, 12.2, 3.8, 4.9, 3.9, {vidrio: 0x4b565b, marco: 0x8a857c, nx: 2});
}
