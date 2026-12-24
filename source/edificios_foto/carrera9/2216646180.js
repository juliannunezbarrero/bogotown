export const medidas = { ancho: 1.7, fondo: 15.9, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 1.7, D = 15.9;
  const BR = 0xa5644a, BR2 = 0x94573f, BEIGE = 0xd0ab72, BLANCO = 0xdedfdc;
  const CEM = 0x6f685d, MARCO = 0xb9bab4, CORTINA = 0xc3c6c1, OSC = 0x4a5254;
  const G = 0.22; // ground floor set back below the upper floor

  // ---- massing ----
  caja(0, W, 0, 2.53, G, D, 'ladrillo', BR);
  caja(0, W, 2.53, 5.0, 0, D, 'ladrillo', BR);
  cuad([0, 2.53, 0], [W, 2.53, 0], [W, 2.53, G], [0, 2.53, G], 'liso', 0xb8975f);

  // beige band between floors
  caja(0, W, 2.53, 2.77, -0.04, 0.02, 'liso', BEIGE);

  // weathered concrete eave and parapets
  caja(0, W, 5.0, 5.13, -0.2, 0.3, 'concreto', CEM);
  caja(0, W, 5.13, 5.26, -0.15, 0.25, 'concreto', 0x5c564d);
  cuad([0, 5.0, -0.2], [W, 5.0, -0.2], [W, 5.0, 0], [0, 5.0, 0], 'concreto', 0x5a544b);
  techo(0, W, 0.25, D, 5.02, 'concreto', 0x7d786f);
  caja(0, 0.12, 5.0, 5.26, 0.25, D, 'ladrillo', BR2);
  caja(W - 0.12, W, 5.0, 5.26, 0.25, D, 'ladrillo', BR2);
  caja(0.12, W - 0.12, 5.0, 5.26, D - 0.12, D, 'ladrillo', BR2);

  // ---- upper window: wide curtained pane + narrow pane with transom ----
  ventana('frente', 0, 1.27, 3.72, 4.96, 0, {vidrio: CORTINA, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});
  ventana('frente', 1.27, 1.66, 3.72, 4.74, 0, {vidrio: 0xa9afac, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 1.27, 1.66, 4.74, 4.96, 0, {vidrio: 0x7d8686, marco: MARCO, grosor: 0.04, saliente: 0.05, nx: 1, ny: 1});
  caja(0, W, 3.65, 3.72, -0.07, 0.02, 'concreto', 0x8f6a55);

  // ---- ground floor: barred window at the left ----
  ventana('frente', 0, 0.34, 0.82, 2.48, G, {vidrio: OSC, marco: BLANCO, grosor: 0.04, saliente: 0.04, nx: 1, ny: 1});
  for (let i = 0; i < 4; i++) {
    const x = 0.03 + i * 0.087;
    caja(x, x + 0.02, 0.82, 2.48, G - 0.07, G - 0.03, 'metal', BLANCO);
  }
  for (const y of [0.86, 1.3, 1.95, 2.42]) {
    caja(0.01, 0.33, y, y + 0.025, G - 0.075, G - 0.03, 'metal', BLANCO);
  }
  // wrought-iron ornament
  cuad([0.17, 1.42, G - 0.072], [0.27, 1.63, G - 0.072], [0.17, 1.84, G - 0.072], [0.15, 1.63, G - 0.072], 'metal', BLANCO);

  // concrete plinth below window and pier
  caja(0, 0.61, 0, 0.12, G - 0.03, G + 0.02, 'concreto', 0x85807a);

  // ---- white metal door and garage gate ----
  caja(0.61, W, 0, 0.09, G - 0.05, G + 0.02, 'concreto', 0x8f8c86);
  // lower solid sheet
  pano('frente', 0.63, W, 0.09, 1.2, G - 0.02, 'metal', BLANCO);
  for (let x = 0.7; x < 1.66; x += 0.09) {
    if (x > 1.36 && x < 1.52) continue;
    caja(x, x + 0.025, 0.12, 1.15, G - 0.04, G - 0.015, 'metal', 0xcdcfcc);
  }
  // glazing
  pano('frente', 0.63, W, 1.2, 2.38, G - 0.015, 'vidrio', 0x56605f);
  // frames
  caja(0.61, 0.67, 0.09, 2.45, G - 0.07, G + 0.01, 'metal', BLANCO);
  caja(1.38, 1.44, 0.09, 2.38, G - 0.06, G + 0.01, 'metal', BLANCO);
  caja(1.46, 1.52, 0.09, 2.38, G - 0.07, G + 0.01, 'metal', BLANCO);
  caja(0.61, W, 2.37, 2.45, G - 0.07, G + 0.01, 'metal', BLANCO);
  caja(0.63, W, 1.16, 1.22, G - 0.06, G + 0.01, 'metal', BLANCO);
  // bars
  for (let x = 0.75; x < 1.36; x += 0.1) {
    caja(x, x + 0.022, 1.2, 2.38, G - 0.05, G - 0.01, 'metal', BLANCO);
  }
  caja(1.59, 1.612, 1.2, 2.38, G - 0.05, G - 0.01, 'metal', BLANCO);
  caja(0.65, 1.4, 1.62, 1.64, G - 0.05, G - 0.01, 'metal', BLANCO);
  caja(0.65, 1.4, 1.98, 2.0, G - 0.05, G - 0.01, 'metal', BLANCO);
  for (const c of [0.9, 1.16]) {
    cuad([c, 1.66, G - 0.052], [c + 0.07, 1.81, G - 0.052], [c, 1.96, G - 0.052], [c - 0.07, 1.81, G - 0.052], 'metal', 0xd2d4d0);
  }
  // lock plate and handle
  caja(1.25, 1.36, 0.8, 0.98, G - 0.06, G - 0.01, 'metal', 0xb4b5b0);
  caja(1.29, 1.32, 0.86, 0.91, G - 0.08, G - 0.05, 'metal', 0x3c3c3a);
  caja(1.38, 1.43, 1.02, 1.12, G - 0.09, G - 0.05, 'metal', 0x5b5550);

  // ---- rooftop clutter seen above the eave ----
  // low shed with corrugated roof
  caja(0.12, 1.58, 5.0, 5.42, 1.3, 5.2, 'ladrillo', 0x7a5644);
  inclinado(0.08, 1.62, 5.42, 1.15, 5.66, 5.25, 'metal', 0x6d6a66);
  cuad([0.12, 5.42, 1.3], [0.12, 5.42, 5.2], [0.12, 5.655, 5.2], [0.12, 5.43, 1.3], 'metal', 0x65605a);
  cuad([1.58, 5.42, 1.3], [1.58, 5.42, 5.2], [1.58, 5.655, 5.2], [1.58, 5.43, 1.3], 'metal', 0x65605a);
  pano('fondo', 0.12, 1.58, 5.42, 5.655, 5.2, 'metal', 0x65605a);
  // stacked old roof tiles
  for (let i = 0; i < 7; i++) {
    const x = 0.14 + i * 0.13;
    caja(x, x + 0.12, 5.0, 5.36 + ((i * 3) % 4) * 0.04, 0.5, 0.85, 'concreto', i % 2 ? 0x4d3f37 : 0x5e4a3e);
  }
  // yellow container
  caja(0.12, 0.27, 5.0, 5.66, 0.32, 0.48, 'liso', 0xd9b62c);
  // satellite dish on a mast
  caja(1.07, 1.1, 5.0, 5.7, 0.42, 0.45, 'metal', 0x8a8c8c);
  const cx = 1.085, cy = 5.68, rx = 0.13, ry = 0.24, zd = 0.415;
  const pt = (k) => {
    const a = k * Math.PI / 6;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), zd];
  };
  for (let k = 0; k < 12; k += 2) {
    cuad([cx, cy, zd + 0.015], pt(k), pt(k + 1), pt(k + 2), 'metal', 0xa9adad);
  }
  // cream plastic tank
  caja(1.23, 1.56, 5.0, 5.82, 0.4, 0.75, 'liso', 0xd6cc98);
  caja(1.21, 1.58, 5.82, 5.87, 0.38, 0.77, 'liso', 0xc6bc88);
  // blue barrels on the terrace
  for (let i = 0; i < 3; i++) {
    const z = 6.0 + i * 0.7;
    caja(0.16, 0.62, 5.0, 5.75, z, z + 0.48, 'liso', i === 1 ? 0x4f8a86 : 0x2c5688);
    caja(0.2, 0.58, 5.75, 5.8, z + 0.04, z + 0.44, 'liso', 0x23344c);
  }
  // rear shed
  caja(0.12, 1.58, 5.0, 5.7, 10.2, 13.6, 'ladrillo', 0xb08a62);
  caja(0.06, 1.64, 5.7, 5.76, 10.05, 13.75, 'metal', 0x85827c);
  ventana('frente', 0.4, 1.3, 5.2, 5.6, 10.2, {vidrio: OSC, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});

  // ---- side walls: blank party walls with exposed slab edge ----
  pano('izq', 0.02, D, 2.53, 2.77, -0 + 0.0, 'concreto', 0x9a8b78);
  pano('der', 0.02, D, 2.53, 2.77, W, 'concreto', 0x9a8b78);

  // ---- back ----
  caja(0, W, 2.53, 2.72, D - 0.05, D, 'concreto', 0x8f867a);
  ventana('fondo', 0.35, 1.35, 3.6, 4.7, D - 0.06, {vidrio: OSC, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  pano('fondo', 0.35, 1.35, 3.6, 4.7, D, 'vidrio', OSC);
  pano('fondo', 0.4, 1.25, 0.05, 2.15, D, 'metal', 0xc4c6c2);
}
