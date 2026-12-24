export const medidas = { ancho: 37, fondo: 35, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cfb8, CREMA2 = 0xe0d5b8, BANDA = 0xcbc4b4, BLANCO = 0xd3d3d6;
  const LAD = 0x8a4a38, JUNTA = 0xa39c8c, NEGRO = 0x17181a, VID = 0x232a2e, GRIS = 0x8b8a86;
  const XL = 0.15, XR = 36.95, ZB = 34.9;

  // ---------- Ground floor: brick, set back under the overhang ----------
  caja(1.3, XR, 0, 3.5, 0, 14, 'ladrillo', LAD);
  caja(1.65, XR, 0, 3.5, 14, ZB, 'liso', 0xd8d3c6);

  // ---------- Upper floor: main bodies ----------
  caja(XL, XR, 3.5, 8.3, -0.6, 14, 'liso', CREMA2);
  caja(1.65, XR, 3.5, 8.3, 14, ZB, 'liso', CREMA);

  // Projecting frame around the recessed window wall
  caja(XL, 1.95, 4.45, 7.85, -1.2, -0.6, 'concreto', CREMA);
  caja(35.9, XR, 4.45, 7.85, -1.2, -0.6, 'concreto', CREMA);
  caja(1.95, 35.9, 6.9, 7.85, -1.0, -0.6, 'liso', CREMA2);
  pano('frente', 1.95, 35.9, 7.42, 7.45, -1.01, 'liso', JUNTA);
  // Top band / parapet
  caja(XL, XR, 7.85, 8.7, -1.2, -0.6, 'concreto', BANDA);
  // White band at the overhang
  caja(XL, XR, 3.45, 4.45, -1.3, -0.6, 'liso', BLANCO);
  pano('izq', -1.3, 0.8, 3.5, 4.45, XL - 0.02, 'liso', BLANCO);
  // Panel joints
  for (let i = 1; i < 15; i++) {
    const x = XL + i * 2.45;
    pano('frente', x, x + 0.025, 7.87, 8.69, -1.21, 'liso', JUNTA);
    pano('frente', x + 0.6, x + 0.625, 3.47, 4.44, -1.31, 'liso', 0xa9a9ad);
  }
  pano('frente', XL, 1.95, 7.1, 7.125, -1.21, 'liso', JUNTA);

  // Low roof parapets
  caja(XL, XL + 0.25, 8.3, 8.7, -0.6, 14, 'concreto', BANDA);
  caja(XL, 1.9, 8.3, 8.7, 13.75, 14, 'concreto', BANDA);
  caja(1.65, 1.9, 8.3, 8.7, 14, ZB, 'concreto', BANDA);
  caja(XR - 0.25, XR, 8.3, 8.7, -0.6, ZB, 'concreto', BANDA);
  caja(1.9, XR - 0.25, 8.3, 8.7, ZB - 0.25, ZB, 'concreto', BANDA);
  techo(XL + 0.25, XR - 0.25, -0.6, 13.75, 8.32, 'concreto', GRIS);
  techo(1.9, XR - 0.25, 13.75, ZB - 0.25, 8.32, 'concreto', GRIS);

  // ---------- Set-back upper volume ----------
  const sx0 = 2.1, sx1 = 33.6, sz0 = 1.6, sz1 = 30;
  caja(sx0, sx1, 8.3, 10.3, sz0, sz1, 'concreto', CREMA);
  caja(sx0, sx1, 10.3, 10.7, sz0, sz0 + 0.25, 'concreto', CREMA);
  caja(sx0, sx1, 10.3, 10.7, sz1 - 0.25, sz1, 'concreto', CREMA);
  caja(sx0, sx0 + 0.25, 10.3, 10.7, sz0 + 0.25, sz1 - 0.25, 'concreto', CREMA);
  caja(sx1 - 0.25, sx1, 10.3, 10.7, sz0 + 0.25, sz1 - 0.25, 'concreto', CREMA);
  techo(sx0 + 0.25, sx1 - 0.25, sz0 + 0.25, sz1 - 0.25, 10.32, 'concreto', 0x85847f);
  // Rooftop equipment and thin antenna mast
  caja(8, 10.4, 10.3, 11.3, 17, 19, 'metal', 0xa5a8a8);
  caja(12, 14.4, 10.3, 11.3, 17, 19, 'metal', 0xa5a8a8);
  caja(24, 27, 10.3, 11.2, 20, 23, 'metal', 0x9a9d9d);
  caja(16.4, 16.47, 10.3, 13.5, 6, 6.07, 'metal', 0x777777);
  caja(16.33, 16.54, 13.45, 13.6, 5.93, 6.14, 'metal', 0x555555);

  // ---------- Upper floor windows, front ----------
  const W = -0.6;
  ventana('frente', 3.8, 5.65, 5.15, 6.88, W, {vidrio: VID, marco: NEGRO, nx: 3, ny: 3});
  ventana('frente', 8.2, 10.05, 5.15, 6.88, W, {vidrio: VID, marco: NEGRO, nx: 2, ny: 1});
  caja(8.22, 10.03, 6.38, 6.43, W - 0.05, W, 'metal', NEGRO);
  ventana('frente', 14.75, 35.2, 5.15, 6.88, W, {vidrio: VID, marco: NEGRO, nx: 18, ny: 1});
  caja(14.8, 35.15, 6.38, 6.43, W - 0.05, W, 'metal', NEGRO);
  caja(20.4, 35.15, 5.68, 5.72, W - 0.04, W, 'metal', NEGRO);

  // ---------- Ground floor display windows with roller grilles ----------
  const vit = [[11.93, 15.4], [16.9, 20.5], [21.95, 25.6]];
  for (let k = 0; k < 3; k++) {
    const a = vit[k][0], b = vit[k][1];
    ventana('frente', a, b, 0.65, 3.0, 0, {vidrio: 0x25282a, marco: NEGRO, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1});
    for (let j = 1; j < 12; j++) {
      const y = 0.72 + j * 0.185;
      caja(a + 0.1, b - 0.1, y, y + 0.025, -0.04, 0, 'metal', 0x3b3936);
    }
    caja(a - 0.05, b + 0.05, 0.55, 0.65, -0.08, 0, 'ladrillo', 0x7a4030);
  }
  // Pale panels behind the middle window
  pano('frente', 17.0, 20.4, 2.68, 2.9, -0.05, 'liso', 0xb9ad84);
  pano('frente', 17.0, 18.1, 0.78, 1.95, -0.05, 'liso', 0xcabb87);
  pano('frente', 17.0, 17.9, 0.78, 1.15, -0.055, 'liso', 0x7e9db5);

  // White line graffiti on the first shutter (face)
  const linea = (x0, y0, x1, y1, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.02, ny = dx / l * 0.02, z = -0.055;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', c);
  };
  const cara = [[12.4, 2.3], [12.55, 2.7], [12.95, 2.83], [13.35, 2.7], [13.5, 2.3], [13.4, 1.6], [12.98, 1.15], [12.55, 1.6], [12.4, 2.3], [13.5, 2.3]];
  for (let i = 0; i < cara.length - 1; i++) linea(cara[i][0], cara[i][1], cara[i + 1][0], cara[i + 1][1], 0xdedede);
  linea(12.6, 2.05, 12.88, 2.05, 0xdedede);
  linea(13.05, 2.05, 13.32, 2.05, 0xdedede);
  linea(12.97, 2.05, 12.92, 1.7, 0xdedede);
  linea(12.75, 1.5, 13.2, 1.5, 0xdedede);
  const firma = [[13.65, 1.75], [13.8, 1.5], [13.95, 1.8], [13.8, 1.2], [14.1, 1.6], [14.2, 1.3], [14.35, 1.65], [14.5, 1.3], [14.65, 1.6], [14.8, 1.25], [15.1, 1.5]];
  for (let i = 0; i < firma.length - 1; i++) linea(firma[i][0], firma[i][1], firma[i + 1][0], firma[i + 1][1], 0xdedede);

  // Small vents in the brick
  ventana('frente', 4.6, 5.05, 2.55, 3.0, 0, {vidrio: 0x202020, marco: 0x4b3a33, grosor: 0.05});
  ventana('frente', 5.95, 6.35, 2.75, 3.1, 0, {vidrio: 0x202020, marco: 0x4b3a33, grosor: 0.05});
  caja(16.0, 16.25, 0.8, 1.05, -0.04, 0, 'metal', 0x9a8d7c);
  // Dark brick base course
  caja(1.3, 34.5, 0, 0.12, -0.03, 0, 'ladrillo', 0x74402f);

  // Painted mural at the right end of the ground floor
  caja(34.5, XR, 0, 3.45, -0.04, 0, 'liso', 0x3f7470);
  const m = -0.05;
  cuad([34.5, 1.6, m], [35.5, 2.4, m], [35.1, 3.4, m], [34.5, 3.4, m], 'liso', 0x7d9a42);
  cuad([34.5, 0.1, m], [35.7, 0.1, m], [35.3, 1.1, m], [34.5, 1.5, m], 'liso', 0x65508a);
  cuad([35.6, 1.2, m], [36.9, 0.5, m], [36.9, 1.9, m], [36.0, 2.2, m], 'liso', 0x7c8fc4);
  cuad([35.5, 2.5, m], [36.9, 2.3, m], [36.9, 3.3, m], [35.9, 3.4, m], 'liso', 0xc39a45);
  cuad([35.8, 0.1, m], [36.9, 0.1, m], [36.9, 0.4, m], [35.9, 0.8, m], 'liso', 0xb65c6c);
  pano('frente', 35.72, 35.76, 0, 3.45, -0.06, 'liso', 0x252d2d);

  // ---------- Left side facade ----------
  ventana('izq', 1.6, 2.3, 5.2, 7.0, XL, {vidrio: VID, marco: 0x55524a});
  ventana('izq', 5.2, 8.6, 6.0, 7.0, XL, {vidrio: VID, marco: 0x55524a, nx: 4});
  ventana('izq', 9.6, 13.0, 6.0, 7.0, XL, {vidrio: VID, marco: 0x55524a, nx: 4});
  pano('izq', -0.6, 14, 7.1, 7.125, XL - 0.01, 'liso', JUNTA);
  for (let i = 0; i < 4; i++) {
    const z = 3.4 + i * 3.1;
    pano('izq', z, z + 0.025, 3.5, 8.68, XL - 0.01, 'liso', JUNTA);
  }
  // White barred door, service door, and duct below the overhang
  ventana('izq', 5.6, 6.9, 0.05, 2.6, 1.3, {vidrio: 0x5b5e5e, marco: 0xe2e2de, nx: 5, ny: 4});
  caja(1.24, 1.3, 0, 2.7, 9.6, 12.2, 'metal', 0xdededa);
  caja(0.75, 1.3, 2.95, 3.4, 1.8, 5.2, 'metal', 0x77736d);
  // Rear portion of the side
  for (let i = 0; i < 4; i++) {
    const z = 15.6 + i * 4.8;
    ventana('izq', z, z + 3.2, 6.0, 7.0, 1.65, {vidrio: VID, marco: 0x55524a, nx: 4});
  }
  caja(1.59, 1.65, 0, 2.8, 17, 20.5, 'metal', 0xc9c9c4);
  caja(1.59, 1.65, 0, 2.4, 25, 26.2, 'metal', 0x8b8d8d);

  // ---------- Back: restrained service facade (inferred) ----------
  for (let i = 0; i < 6; i++) {
    const x = 4 + i * 5.5;
    ventana('fondo', x, x + 2.6, 5.8, 6.9, ZB, {vidrio: VID, marco: 0x55524a, nx: 3});
  }
  caja(15, 19, 0, 3.0, ZB, ZB + 0.06, 'metal', 0x9b9d9d);
  caja(24, 25.1, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x6f7272);
  // The right side stays a blank party wall against the neighbouring tower
}
