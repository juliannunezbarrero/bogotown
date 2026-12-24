export const medidas = { ancho: 4.6, fondo: 15.2, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2b2d, NEGRO2 = 0x232325, JUNTA = 0x171719, REMATE = 0x38383a;
  const MADERA = 0x8f5f3c, MARCO = 0x18181a, VID = 0x2c3338, OSC = 0x1b1e21;
  const X = 4.4;            // right wall plane (leaves room for the fascia sign)
  const R = 4.3, H = 4.7;   // roof slab and parapet top
  const S0 = 2.8, S1 = 9.6; // shopfront recess, along the depth
  const XR = 3.85;          // back plane of the recess

  // --- Massing ---
  caja(0, XR, 0, R, 0, 15.2, 'concreto', NEGRO);
  caja(XR, X, 0, R, 0, S0, 'concreto', NEGRO);
  caja(XR, X, 0, R, S1, 15.2, 'concreto', NEGRO);
  caja(XR, X, 3.1, R, S0, S1, 'concreto', NEGRO);

  // --- Parapet and roof ---
  caja(0, X, R, H, 0, 0.18, 'concreto', NEGRO);
  caja(0, X, R, H, 15.02, 15.2, 'concreto', NEGRO);
  caja(0, 0.18, R, H, 0.18, 15.02, 'concreto', NEGRO);
  caja(X - 0.18, X, R, H, 0.18, 15.02, 'concreto', NEGRO);
  techo(0.18, X - 0.18, 0.18, 15.02, R + 0.02, 'concreto', 0x6d6c69);
  caja(0, X, H, H + 0.05, -0.04, 0.2, 'metal', REMATE);
  caja(X - 0.2, X + 0.04, H, H + 0.05, 0.2, 15.2, 'metal', REMATE);
  caja(0, 0.2, H, H + 0.05, 0.2, 15.2, 'metal', REMATE);

  // Black water tank on the roof
  caja(2.5, 3.9, R, R + 0.2, 9.8, 11.2, 'concreto', 0x4a4a4a);
  caja(2.6, 3.8, R + 0.2, 5.25, 10.0, 11.0, 'liso', 0x161618);
  caja(2.7, 3.7, R + 0.2, 5.25, 9.9, 11.1, 'liso', 0x161618);
  caja(2.95, 3.45, 5.25, 5.4, 10.25, 10.75, 'liso', 0x202022);

  // --- Main facade: black wall, pilasters, service door ---
  caja(0, 0.12, 0, H, -0.07, 0, 'concreto', NEGRO2);
  caja(0.72, 0.86, 0, H, -0.08, 0, 'concreto', NEGRO2);
  caja(1.95, 2.08, 0, H, -0.08, 0, 'concreto', NEGRO2);
  caja(3.2, X, 0, H, -0.14, 0, 'concreto', NEGRO);
  pano('frente', 3.78, 3.81, 0, H, -0.145, 'liso', JUNTA);
  pano('frente', 0.4, 0.42, 0, H, -0.01, 'liso', JUNTA);
  // smoked, almost black bay
  ventana('frente', 0.92, 1.89, 0.6, 3.9, 0, {vidrio: OSC, marco: NEGRO2, grosor: 0.05, saliente: 0.03, nx: 1, ny: 3});
  // door
  ventana('frente', 2.18, 3.04, 0.04, 2.6, 0, {vidrio: OSC, marco: 0x3b3b3d, grosor: 0.07, saliente: 0.05, nx: 1, ny: 1});
  caja(2.9, 2.94, 1.05, 1.3, -0.09, 0, 'metal', 0x8b8b8b);
  // wall lamp
  caja(3.9, 4.02, 3.35, 3.5, -0.24, -0.14, 'metal', 0x9a9a98);
  // base course
  caja(0.12, 0.72, 0, 0.25, -0.04, 0, 'concreto', JUNTA);
  caja(0.86, 1.95, 0, 0.25, -0.04, 0, 'concreto', JUNTA);

  // --- Right side: panelled black wall ---
  for (const z of [0.9, 1.85, 10.9, 12.0, 13.1, 14.2]) {
    pano('der', z, z + 0.03, 0, H, X + 0.01, 'liso', JUNTA);
  }
  caja(X, X + 0.04, 0, 0.22, 0, S0, 'concreto', JUNTA);
  caja(X, X + 0.04, 0, 0.22, S1, 15.2, 'concreto', JUNTA);

  // Timber fascia with the shop name
  caja(X, X + 0.14, 2.95, 3.75, S0 - 0.1, S1 + 0.1, 'liso', MADERA);
  for (let k = 1; k < 5; k++) {
    const y = 2.95 + k * 0.16;
    pano('der', S0 - 0.1, 4.2, y, y + 0.015, X + 0.145, 'liso', 0x6d452a);
    pano('der', 8.2, S1 + 0.1, y, y + 0.015, X + 0.145, 'liso', 0x6d452a);
  }
  aviso('der', 4.2, 8.2, 3.02, 3.68, X + 0.15, 'SU BATERÍA', {fondo: MADERA, tinta: 0xffffff});
  // warm light strip below the fascia
  caja(X - 0.12, X, 3.04, 3.1, S0 + 0.2, S1 - 0.2, 'liso', 0xffe2b0);

  // Recessed shopfront
  pano('der', S0, S1, 0, 3.1, XR + 0.01, 'liso', 0x1d1d1f);
  ventana('der', 4.05, 5.55, 0.12, 2.95, XR + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 5.6, 7.3, 0.03, 2.95, XR + 0.01, {vidrio: 0x3b3a36, marco: 0x3a3a3c, nx: 2, ny: 1});
  ventana('der', 7.35, 8.3, 0.12, 2.95, XR + 0.01, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  caja(XR, XR + 0.1, 0.95, 1.45, 6.32, 6.36, 'metal', 0xb0b0b0);
  caja(XR, XR + 0.1, 0.95, 1.45, 6.54, 6.58, 'metal', 0xb0b0b0);
  // threshold
  caja(XR, X, 0, 0.03, S0, S1, 'concreto', 0x77736c);

  // Graphic panels either side of the entrance
  caja(XR, XR + 0.12, 0.1, 2.95, 2.9, 3.95, 'liso', 0x20243a);
  aviso('der', 2.95, 3.9, 1.75, 2.3, XR + 0.13, 'BATERÍAS', {fondo: 0x20243a, tinta: 0xffffff});
  pano('der', 2.95, 3.9, 0.2, 0.6, XR + 0.13, 'liso', 0xd9822b);
  caja(XR, XR + 0.12, 0.1, 2.95, 8.4, 9.5, 'liso', 0x151517);
  aviso('der', 8.5, 9.4, 2.2, 2.6, XR + 0.13, 'BATERÍAS', {fondo: 0x151517, tinta: 0xf0f0ee});
  rejilla(8.55, 9.35, 0.5, 2.0, 1, 4, (a0, a1, y0, y1, i, j) => {
    pano('der', a0, a1, y0, y1, XR + 0.13, 'liso', j % 2 ? 0xc9c9c6 : 0xa8322c);
  }, {margenX: 0.08, margenY: 0.1});

  // Service door in the rear stretch of the side wall
  caja(X, X + 0.05, 0, 2.3, 12.2, 13.0, 'metal', 0x3d3d40);
  caja(X + 0.05, X + 0.09, 1.0, 1.15, 12.85, 12.92, 'metal', 0x9a9a9a);

  // --- Back: plain wall with a door and a high window ---
  ventana('fondo', 0.7, 1.9, 2.1, 3.0, 15.2, {vidrio: VID, marco: MARCO, saliente: 0, nx: 2, ny: 1});
  pano('fondo', 2.8, 3.7, 0, 2.2, 15.2, 'metal', 0x404043);
}
