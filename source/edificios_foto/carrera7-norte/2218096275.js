// The target is read as the low grey and brick block seen between the towers in photo 1.
// The towers hide it in the other photos, so its sides and back are inferred.
export const medidas = { ancho: 33.6, fondo: 47.8, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x77736e, GRIS2 = 0x8b8780, LAD = 0x9a5a40, LAD2 = 0x87492f;
  const OSC = 0x3a2520, MARCO = 0x2d2f31, VID = 0x46535c, LOSA = 0x99958d;
  const BLANCO = 0xd3d3ce, ROJO = 0x9c3f35, TECHO = 0x77766f;

  // ---------- Grey front block, four levels ----------
  const H = 13, R = 12.55;
  caja(20.7, 28, 0, R, 0.3, 8.1, 'concreto', GRIS);
  // Oblique left wall following the lot line
  cuad([19.46, 0, 0.3], [20.7, 0, 8.1], [20.7, H, 8.1], [19.46, H, 0.3], 'concreto', GRIS);
  cuad([19.46, R, 0.3], [20.7, R, 0.3], [20.7, R, 8.1], [20.08, R, 4.2], 'concreto', TECHO);
  // Front piers and bands leave the lattice panels recessed
  const px0 = 21.35, px1 = 25.65;
  caja(19.46, px0, 0, H, 0, 0.3, 'concreto', GRIS);
  caja(px1, 28, 0, H, 0, 0.3, 'concreto', GRIS);
  const niveles = [[0.45, 2.75], [3.55, 6.0], [6.8, 9.2], [10.0, 12.35]];
  let previo = 0;
  for (const [b, t] of niveles) {
    caja(px0, px1, previo, b, 0, 0.3, 'concreto', GRIS2);
    previo = t;
  }
  caja(px0, px1, previo, H, 0, 0.3, 'concreto', GRIS2);
  // Perforated brick panels
  for (const [b, t] of niveles) {
    pano('frente', px0, px1, b, t, 0.28, 'ladrillo', LAD);
    rejilla(px0 + 0.1, px1 - 0.1, b + 0.08, t - 0.08, 10, 8, (a0, a1, y0, y1, i, j) => {
      const w = a1 - a0, s = (j % 2) * w * 0.38;
      pano('frente', a0 + 0.04 + s, a0 + w * 0.56 + s, y0 + 0.06, y1 - 0.06, 0.265, 'liso', OSC);
    }, { margenX: 0, margenY: 0 });
    pano('frente', (px0 + px1) / 2 - 0.05, (px0 + px1) / 2 + 0.05, b, t, 0.25, 'ladrillo', LAD2);
  }
  // Parapet
  caja(27.75, 28, R, H, 0.3, 8.1, 'concreto', GRIS);
  caja(20.7, 27.75, R, H, 7.85, 8.1, 'concreto', GRIS);
  // Roof access and hatch
  caja(23.6, 26.4, R, 13.8, 4.2, 7.2, 'concreto', GRIS2);
  caja(23.5, 26.5, 13.8, 13.9, 4.1, 7.3, 'concreto', LOSA);
  pano('frente', 24.5, 25.4, R, 13.7, 4.18, 'metal', 0x55585a);
  // Upper openings on the sides and back of the grey block
  for (let k = 0; k < 3; k++) {
    const y = 4.4 + k * 3.2;
    if (y > 8.2) {
      ventana('der', 2.4, 4.0, y, y + 1.4, 28, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('der', 5.2, 6.8, y, y + 1.4, 28, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('fondo', 22.2, 23.8, y, y + 1.4, 8.1, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('fondo', 25.0, 26.6, y, y + 1.4, 8.1, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }

  // ---------- Brick volume on the right ----------
  const B = 7.6, BP = 8.1;
  caja(28, 32.2, 0, B, 0.9, 8.1, 'ladrillo', LAD);
  caja(28, 32.2, B, BP, 0.9, 1.15, 'ladrillo', LAD);
  caja(28, 32.2, BP, BP + 0.12, 0.82, 1.2, 'concreto', LOSA);
  caja(31.95, 32.2, B, BP, 1.15, 8.1, 'ladrillo', LAD);
  // Tall dark glazed opening
  ventana('frente', 28.2, 30.7, 2.55, 5.3, 0.9, { vidrio: VID, marco: MARCO, nx: 4, ny: 3, grosor: 0.09 });
  ventana('frente', 28.2, 30.7, 0.12, 2.5, 0.9, { vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.09 });
  caja(28.05, 30.85, 5.32, 5.5, 0.65, 0.9, 'concreto', LOSA);
  caja(29.35, 29.4, 1.0, 1.5, 0.78, 0.9, 'metal', 0xb0b0ac);
  pano('frente', 30.85, 32.2, 3.65, 3.85, 0.88, 'concreto', LOSA);

  // ---------- Long body behind, two tall levels ----------
  caja(20.7, 32.4, 0, B, 8.1, 23.5, 'ladrillo', LAD);
  caja(20.7, 32.9, 0, B, 23.5, 38.95, 'ladrillo', LAD);
  // Oblique left wall towards the rear
  cuad([20.6, 0, 23.7], [19.35, 0, 32.8], [19.35, BP, 32.8], [20.6, BP, 23.7], 'ladrillo', LAD);
  cuad([20.7, B, 23.7], [20.7, B, 32.8], [19.35, B, 32.8], [20.0, B, 28.25], 'concreto', TECHO);
  caja(19.35, 20.7, 0, B, 32.8, 38.95, 'ladrillo', LAD);
  // Parapets
  caja(20.7, 20.95, B, BP, 8.1, 23.7, 'ladrillo', LAD);
  caja(32.15, 32.4, B, BP, 8.1, 23.5, 'ladrillo', LAD);
  caja(32.65, 32.9, B, BP, 23.5, 38.95, 'ladrillo', LAD);
  caja(19.35, 32.65, B, BP, 38.7, 38.95, 'ladrillo', LAD);
  caja(19.35, 19.6, B, BP, 32.8, 38.7, 'ladrillo', LAD);
  techo(20.95, 32.15, 8.1, 23.5, B + 0.02, 'concreto', TECHO);
  techo(20.7, 32.65, 23.5, 38.7, B + 0.02, 'concreto', TECHO);

  // Slab bands and window rhythm along both sides
  for (const y of [3.65, 7.3]) {
    pano('izq', 8.1, 23.7, y, y + 0.25, 20.68, 'concreto', LOSA);
    pano('der', 0.9, 8.1, y, y + 0.25, 32.22, 'concreto', LOSA);
    pano('der', 8.1, 23.5, y, y + 0.25, 32.42, 'concreto', LOSA);
    pano('der', 23.5, 38.95, y, y + 0.25, 32.92, 'concreto', LOSA);
    pano('fondo', 19.35, 32.9, y, y + 0.25, 38.97, 'concreto', LOSA);
  }
  for (let f = 0; f < 2; f++) {
    const y0 = 1.1 + f * 3.65, y1 = y0 + 1.75;
    const op = { vidrio: VID, marco: MARCO, nx: 3 };
    for (let i = 0; i < 4; i++) {
      const z = 8.8 + i * 3.75;
      ventana('izq', z, z + 2.6, y0, y1, 20.7, op);
      ventana('der', z, z + 2.6, y0, y1, 32.4, op);
      ventana('der', z + 15.5, z + 18.1, y0, y1, 32.9, op);
    }
    ventana('der', 2.4, 4.4, y0, y1, 32.2, op);
    ventana('der', 5.4, 7.4, y0, y1, 32.2, op);
    for (let i = 0; i < 4; i++) {
      const x = 20.4 + i * 3.1;
      ventana('fondo', x, x + 2.1, y0, y1, 38.95, op);
    }
  }
  // Rooflights and mechanical units
  for (let i = 0; i < 3; i++) {
    const z = 12 + i * 8;
    caja(25, 28.4, B, B + 0.45, z, z + 2, 'concreto', LOSA);
    techo(25.15, 28.25, z + 0.15, z + 1.85, B + 0.47, 'vidrio', 0x71828b);
  }
  caja(29.5, 31, B, B + 1.1, 33, 35, 'metal', 0x9b9d9b);

  // ---------- Low rear-left wing ----------
  // Grey link beside the front block
  const A = 4.4;
  caja(7.45, 19.35, 0, A, 32.8, 39, 'concreto', GRIS2);
  caja(7.45, 19.35, A, A + 0.18, 32.8, 33.05, 'concreto', LOSA);
  for (let i = 0; i < 4; i++) {
    const x = 8.2 + i * 2.75;
    ventana('frente', x, x + 1.9, 1.0, 3.2, 32.8, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  ventana('izq', 33.6, 35.4, 1.0, 3.0, 7.45, { vidrio: VID, marco: MARCO, nx: 2 });

  // Small service volume
  caja(0.05, 7.45, 0, 3.5, 36.15, 40.25, 'ladrillo', LAD2);
  techo(0.05, 7.45, 36.15, 40.25, 3.52, 'concreto', TECHO);
  pano('frente', 0.05, 7.45, 3.2, 3.5, 36.13, 'concreto', LOSA);
  pano('frente', 1.0, 2.1, 0, 2.3, 36.12, 'metal', 0x4a4d50);
  ventana('frente', 3.2, 6.2, 1.1, 2.6, 36.15, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('izq', 37.2, 39.2, 1.1, 2.6, 0.05, { vidrio: VID, marco: MARCO, nx: 2 });

  // Red and white hall with a light metal roof
  const C = 6.6;
  caja(4.8, 18.6, 0, C, 39, 47.5, 'liso', ROJO);
  pano('frente', 4.8, 18.6, 5.95, C, 38.97, 'liso', BLANCO);
  pano('frente', 7.45, 18.6, A, A + 0.35, 38.97, 'liso', BLANCO);
  pano('fondo', 4.8, 18.6, 5.95, C, 47.52, 'liso', BLANCO);
  pano('fondo', 4.8, 18.6, 3.2, 3.5, 47.52, 'liso', BLANCO);
  pano('izq', 40.5, 47.5, 5.95, C, 4.78, 'liso', BLANCO);
  pano('der', 39, 47.5, 5.95, C, 18.62, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const x = 5.5 + i * 3.3;
    ventana('fondo', x, x + 2.3, 1.0, 2.7, 47.5, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('fondo', x, x + 2.3, 4.0, 5.5, 47.5, { vidrio: VID, marco: MARCO, nx: 3 });
    if (i > 0) ventana('frente', x, x + 2.3, 4.85, 5.85, 39, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  for (let i = 0; i < 2; i++) {
    const z = 41.2 + i * 3;
    ventana('izq', z, z + 2, 4.0, 5.5, 4.8, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', z, z + 2, 4.0, 5.5, 18.6, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  // Pitched metal roof with closed gables
  inclinado(4.8, 18.6, C, 39, 7.5, 43.25, 'metal', 0xb9bcba);
  inclinado(4.8, 18.6, 7.5, 43.25, C, 47.5, 'metal', 0xb9bcba);
  for (const x of [4.8, 18.6]) {
    cuad([x, C, 39], [x, C, 43.25], [x, C, 47.5], [x, 7.5, 43.25], 'liso', BLANCO);
  }
  // Steel canopy over the terrace of the grey link
  caja(7.6, 18.4, 6.3, 6.45, 35.6, 39, 'metal', 0x43484b);
  for (let i = 0; i < 5; i++) {
    const x = 7.7 + i * 2.62;
    caja(x, x + 0.12, A, 6.3, 35.7, 35.82, 'metal', 0x43484b);
  }
  baranda('frente', 7.6, 19.2, A + 0.18, 32.95, { alto: 0.95, color: 0x43484b, cada: 0.6 });
}
