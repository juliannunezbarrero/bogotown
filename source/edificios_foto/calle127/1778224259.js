export const medidas = { ancho: 12.8, fondo: 23.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CARBON = 0x37383c, AZUL = 0x232c58, ROJO = 0xb8424c, BLANCO = 0xd3d5d6;
  const GRIS = 0x9b9a96, VID = 0x6a6257, MARCO = 0x8f887b, OSC = 0x2b2c30, TINTA = 0xf2f2f4;

  // ---------- main volumes ----------
  caja(0.05, 3.35, 0, 7.6, 0.5, 2.6, 'liso', 0x77736b);
  caja(0.05, 12.6, 0, 7.6, 2.5, 23.4, 'concreto', GRIS);
  techo(0.35, 12.3, 2.6, 23.2, 7.62, 'concreto', 0x85868a);
  techo(0.35, 3.2, 0.6, 2.6, 7.62, 'concreto', 0x85868a);

  // ---------- tall charcoal fascia / parapet ----------
  caja(0.05, 3.5, 6.1, 8.5, 0.12, 0.6, 'liso', CARBON);
  caja(3.2, 3.5, 6.1, 8.5, 0.12, 2.3, 'liso', CARBON);
  caja(3.2, 12.65, 6.1, 8.5, 2.15, 2.6, 'liso', CARBON);
  caja(12.3, 12.65, 6.1, 8.5, 2.15, 9, 'liso', CARBON);
  caja(0.05, 0.35, 6.1, 8.5, 0.12, 9, 'liso', CARBON);
  caja(0.05, 12.65, 7.5, 8.5, 8.8, 9, 'liso', CARBON);
  // lower parapets of the rear volume
  caja(0.05, 0.25, 7.5, 8.0, 9, 23.4, 'concreto', GRIS);
  caja(12.4, 12.6, 7.5, 8.0, 9, 23.4, 'concreto', GRIS);
  caja(0.05, 12.6, 7.5, 8.0, 23.2, 23.4, 'concreto', GRIS);
  // metal coping
  caja(0.05, 3.5, 8.44, 8.5, 0.09, 0.3, 'metal', 0x55565b);
  caja(3.5, 12.65, 8.44, 8.5, 2.12, 2.3, 'metal', 0x55565b);

  // ---------- blue band with the stepped red stripe ----------
  const yb = 6.75, yt = 7.87, g = 0.22;
  pano('frente', 0.05, 3.5, yb, yt, 0.10, 'liso', AZUL);
  pano('der', 0.12, 2.13, yb, yt, 3.52, 'liso', AZUL);
  pano('frente', 3.52, 12.65, yb, yt, 2.13, 'liso', AZUL);
  pano('der', 2.15, 8.9, yb, yt, 12.67, 'liso', AZUL);

  const rojoX = (xa, ya, xb, y2, z) =>
    cuad([xa, ya, z], [xb, y2, z], [xb, y2 + g, z], [xa, ya + g, z], 'liso', ROJO);
  const alto = yt - g;
  // left block: stripe on top, dropping towards the return
  rojoX(0.05, alto, 2.95, alto, 0.085);
  rojoX(2.95, alto, 3.5, 7.4, 0.085);
  cuad([3.535, 7.4, 0.1], [3.535, yb, 1.25], [3.535, yb + g, 1.25], [3.535, 7.4 + g, 0.1], 'liso', ROJO);
  cuad([3.535, yb, 1.25], [3.535, yb, 2.13], [3.535, yb + g, 2.13], [3.535, yb + g, 1.25], 'liso', ROJO);
  // recessed facade: stripe at the bottom, rising at the right
  rojoX(3.52, yb, 9.8, yb, 2.115);
  rojoX(9.8, yb, 10.9, alto, 2.115);
  rojoX(10.9, alto, 12.65, alto, 2.115);
  // right side
  pano('der', 2.15, 8.9, alto, yt, 12.685, 'liso', ROJO);

  // ---------- signs ----------
  aviso('frente', 0.4, 2.75, 6.88, 7.52, 0.08, 'USADOS', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 5.2, 9.2, 7.22, 7.78, 2.105, 'CARLOS ROPERO', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 6.4, 8.0, 7.0, 7.2, 2.105, 'AUTOMÓVILES', {fondo: AZUL, tinta: TINTA});
  aviso('frente', 11.4, 12.4, 6.95, 7.45, 2.105, 'CRA', {fondo: AZUL, tinta: TINTA});
  aviso('der', 1.35, 2.05, 7.3, 7.65, 3.54, 'CRA', {fondo: AZUL, tinta: TINTA});
  aviso('der', 3.4, 6.4, 6.88, 7.52, 12.69, 'USADOS', {fondo: AZUL, tinta: TINTA});

  // ---------- glazing, left block ----------
  ventana('frente', 0.3, 3.2, 3.45, 6.05, 0.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  ventana('frente', 0.3, 3.2, 0.25, 3.2, 0.5, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 0.65, 2.4, 3.45, 6.05, 3.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 0.65, 2.4, 0.25, 3.2, 3.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.05, 0.3, 0, 6.1, 0.3, 0.55, 'liso', BLANCO);
  caja(3.2, 3.42, 0, 6.1, 0.38, 0.6, 'metal', MARCO);
  caja(0.05, 3.4, 3.2, 3.45, 0.38, 0.55, 'metal', MARCO);
  caja(0.05, 3.4, 0, 0.25, 0.4, 0.55, 'concreto', 0x6e6d6a);

  // ---------- glazing, recessed main front ----------
  const xa = 3.5, xb = 12.2, n = 7, paso = (xb - xa) / n;
  rejilla(xa, xb, 3.45, 6.05, n, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.5, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  }, {margenX: 0.05, margenY: 0});
  for (let i = 0; i < n; i++) {
    const a0 = xa + i * paso + 0.05, a1 = xa + (i + 1) * paso - 0.05;
    if (i === 3 || i === 4) {
      ventana('frente', a0, a1, 0.05, 2.5, 2.5, {vidrio: 0x4d4a45, marco: OSC, grosor: 0.09});
      ventana('frente', a0, a1, 2.55, 3.2, 2.5, {vidrio: VID, marco: MARCO});
      const h = i === 3 ? a1 - 0.2 : a0 + 0.14;
      caja(h, h + 0.05, 0.8, 1.7, 2.4, 2.5, 'metal', 0xc4c6c8);
    } else {
      ventana('frente', a0, a1, 0.25, 3.2, 2.5, {vidrio: VID, marco: MARCO});
      caja(a0 - 0.05, a1 + 0.05, 0, 0.25, 2.4, 2.55, 'concreto', 0x6e6d6a);
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = xa + i * paso;
    caja(x - 0.05, x + 0.05, 0, 6.1, 2.3, 2.55, 'metal', MARCO);
  }
  caja(3.4, 12.25, 3.2, 3.45, 2.32, 2.55, 'metal', MARCO);
  caja(12.2, 12.65, 0, 6.1, 2.2, 2.6, 'liso', BLANCO);

  // hanging poster beside the step
  caja(4.0, 5.9, 3.9, 6.1, 2.2, 2.35, 'liso', 0x1d2133);
  ['COMPRAMOS', 'SU VEHÍCULO', 'USADO'].forEach((t, i) => {
    aviso('frente', 4.12, 5.78, 5.35 - i * 0.6, 5.85 - i * 0.6, 2.185, t, {fondo: 0x1d2133, tinta: TINTA});
  });

  // ---------- right side: white cladding, then plain wall ----------
  caja(12.5, 12.65, 0, 6.1, 2.2, 9, 'liso', BLANCO);
  for (let i = 1; i < 5; i++) {
    const z = 2.2 + i * 1.36;
    pano('der', z - 0.015, z + 0.015, 0, 6.1, 12.655, 'liso', 0xa5a7a9);
  }
  for (let j = 1; j < 4; j++) {
    pano('der', 2.2, 9, j * 1.52 - 0.015, j * 1.52 + 0.015, 12.655, 'liso', 0xa5a7a9);
  }
  for (let i = 0; i < 4; i++) {
    const z = 10.3 + i * 3.2;
    ventana('der', z, z + 1.8, 4.6, 5.7, 12.6, {vidrio: 0x59606a, marco: MARCO, nx: 2});
  }

  // ---------- back ----------
  for (let i = 0; i < 4; i++) {
    const x = 0.9 + i * 2.9;
    ventana('fondo', x, x + 2.0, 4.4, 5.8, 23.4, {vidrio: 0x59606a, marco: MARCO, nx: 2});
  }
  pano('fondo', 1.2, 4.8, 0, 3.2, 23.42, 'metal', 0x7d8083);
  for (let j = 1; j < 8; j++) {
    pano('fondo', 1.2, 4.8, j * 0.4 - 0.02, j * 0.4 + 0.02, 23.43, 'metal', 0x5d6063);
  }
  pano('fondo', 7.2, 8.2, 0, 2.2, 23.42, 'metal', 0x4b4d50);
  ventana('fondo', 9.4, 11.6, 1.1, 2.4, 23.4, {vidrio: 0x59606a, marco: MARCO, nx: 2});

  // ---------- roof: skylights and equipment ----------
  for (let i = 0; i < 3; i++) {
    const z = 11 + i * 3.6;
    caja(2.2, 6.2, 7.6, 7.8, z, z + 1.3, 'metal', 0x9a9c9e);
    techo(2.3, 6.1, z + 0.1, z + 1.2, 7.82, 'vidrio', 0x8fa0aa);
  }
  caja(8.6, 10.2, 7.6, 8.4, 11.5, 12.9, 'metal', 0xb4b6b7);
  caja(8.6, 10.2, 7.6, 8.4, 14.2, 15.6, 'metal', 0xb4b6b7);
  caja(9.2, 9.6, 7.6, 7.95, 12.9, 14.2, 'metal', 0xa2a4a6);
}
