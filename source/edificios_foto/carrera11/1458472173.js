export const medidas = { ancho: 12.2, fondo: 36.7, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, JUNTA = 0x43464b, GRIS = 0x8b8e92, JGRIS = 0x4c4f53;
  const BLANCO = 0xdcdddd, VERDE = 0xa6c6c1, MARCO = 0x6f8583, CUB = 0x8a8782;
  const XI = 0.5, XM = 3.1, XD = 12.05, XS = 12.1;
  const YN = 4.5, YT = 9.8, YB = 5.6;

  // ---------- Main volumes ----------
  caja(XI, XD, 0, 4.6, 0.3, 22.2, 'liso', BLANCO);
  caja(XM, XD, 4.6, 8.7, 0.6, 14, 'liso', BLANCO);
  caja(5.5, XD, 0, 3.8, 22.2, 36.3, 'liso', 0xcfcfcb);

  // Roofs
  techo(XI, XM, 0.3, 22.2, 4.62, 'concreto', CUB);
  techo(XM, XD, 14, 22.2, 4.62, 'concreto', CUB);
  techo(XM, XD, 0.6, 14, 8.72, 'concreto', CUB);
  techo(5.5, XD, 22.2, 36.3, 3.82, 'concreto', CUB);

  // Upper roof parapets
  caja(XD - 0.2, XD, 8.7, 9.15, 0.6, 14, 'liso', BLANCO);
  caja(XM, XM + 0.2, 8.7, 9.15, 0.6, 14, 'liso', BLANCO);
  caja(XM + 0.2, XD - 0.2, 8.7, 9.15, 13.8, 14, 'liso', BLANCO);
  // Lower roof parapets
  caja(XI, XI + 0.2, 4.6, 5.1, 0.3, 22.2, 'liso', BLANCO);
  caja(XD - 0.2, XD, 4.6, 5.1, 14, 22.2, 'liso', BLANCO);
  caja(XI + 0.2, XD - 0.2, 4.6, 5.1, 22, 22.2, 'liso', BLANCO);
  caja(5.5, 5.7, 3.8, 4.15, 22.2, 36.3, 'liso', 0xcfcfcb);
  caja(XD - 0.2, XD, 3.8, 4.15, 22.2, 36.3, 'liso', 0xcfcfcb);
  caja(5.7, XD - 0.2, 3.8, 4.15, 36.1, 36.3, 'liso', 0xcfcfcb);

  // ---------- Black tiled ground floor, with recessed openings ----------
  const negros = [
    [XI, 0.85, 0, 2.5],
    [XI, XM, 2.5, YB],
    [XM, 3.46, 0, 3.6],
    [XM, XD, 3.6, YN],
    [8.05, 9.05, 0, 3.6],
    [9.05, 11.55, 2.5, 3.6],
    [11.55, XD, 0, 3.6]
  ];
  for (const [a, b, c, d] of negros) {
    caja(a, b, c, d, 0, 0.3, 'liso', NEGRO);
    for (let k = 1; k < 13; k++) {
      const y = k * 0.45;
      if (y > c + 0.03 && y < d - 0.03) pano('frente', a, b, y - 0.007, y + 0.007, -0.008, 'liso', JUNTA);
    }
    for (let k = 1; k < 20; k++) {
      const x = XI + k * 0.6;
      if (x > a + 0.03 && x < b - 0.03) pano('frente', x - 0.007, x + 0.007, c, d, -0.008, 'liso', JUNTA);
    }
  }
  caja(XI, XM, YB, YB + 0.05, 0, 0.3, 'liso', 0x34363a);
  // White party wall reaches the street edge
  pano('der', 0, 0.3, 0, YN, XD + 0.008, 'liso', BLANCO);

  // ---------- Frosted glass doors ----------
  const puerta = (a, b, h, divs, trav) => {
    pano('frente', a, b, 0, h, 0.24, 'vidrio', VERDE);
    caja(a, b, 0, 0.07, 0.2, 0.3, 'metal', MARCO);
    caja(a, b, h - 0.05, h, 0.2, 0.3, 'metal', MARCO);
    caja(a, a + 0.05, 0.07, h - 0.05, 0.2, 0.3, 'metal', MARCO);
    caja(b - 0.05, b, 0.07, h - 0.05, 0.2, 0.3, 'metal', MARCO);
    for (const x of divs) caja(x - 0.015, x + 0.015, 0.07, trav || h - 0.05, 0.215, 0.3, 'metal', MARCO);
    if (trav) caja(a + 0.05, b - 0.05, trav - 0.02, trav + 0.02, 0.21, 0.3, 'metal', MARCO);
  };
  puerta(0.85, 3.1, 2.5, [1.62, 2.42], 0);
  puerta(3.46, 8.05, 3.6, [4.75, 5.9, 7.05], 2.5);
  puerta(9.05, 11.55, 2.5, [9.75, 10.65], 0);
  // Upper glazing joints of the central opening
  for (const x of [4.75, 6.4]) caja(x - 0.012, x + 0.012, 2.52, 3.55, 0.215, 0.3, 'metal', MARCO);
  // Locks, patch fittings and handles
  const herraje = (x, y, w, h) => caja(x - w / 2, x + w / 2, y - h / 2, y + h / 2, 0.17, 0.3, 'metal', 0xb9bdbd);
  herraje(2.42, 1.2, 0.28, 0.16);
  herraje(5.9, 1.15, 0.36, 0.16);
  herraje(10.65, 1.1, 0.4, 0.18);
  herraje(7.35, 1.45, 0.22, 0.4);
  herraje(4.75, 2.5, 0.16, 0.12);
  herraje(7.05, 2.5, 0.16, 0.12);

  // Sale / rent sign and street number
  aviso('frente', 6.5, 7.5, 3.02, 3.36, 0.19, 'VENDO ARRIENDO', { fondo: 0xc23a36, tinta: 0xffffff });
  aviso('frente', 6.5, 7.5, 2.7, 3.02, 0.19, '300 912 0475', { fondo: 0xf0f0ee, tinta: 0x222222 });
  aviso('frente', 5.2, 6.1, 2.78, 2.95, 0.2, 'Cra 11 # 82 - 36', { fondo: VERDE, tinta: 0xb02a2a });
  // Meter cover on the right pier
  pano('frente', 8.25, 8.8, 1.6, 2.15, -0.015, 'metal', 0x4b4e52);

  // ---------- Graffiti on the left wall ----------
  const mancha = (x, y, rx, ry, p, col) => {
    cuad([x - rx, y, p], [x - rx * 0.5, y + ry, p], [x + rx * 0.5, y + ry, p], [x + rx, y, p], 'liso', col);
    cuad([x - rx, y, p], [x - rx * 0.5, y - ry, p], [x + rx * 0.5, y - ry, p], [x + rx, y, p], 'liso', col);
  };
  const trazo = (x0, y0, x1, y1, g, p, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', col);
  };
  const MOR = 0x5b4a8c, LIL = 0x8f8aa6, NAR = 0xd9824a;
  const letras = [[1.2, 4.45, 0.32, 0.6], [1.62, 4.3, 0.34, 0.75], [2.08, 4.5, 0.3, 0.55], [2.5, 4.45, 0.28, 0.45], [2.85, 4.4, 0.22, 0.35]];
  for (const [x, y, rx, ry] of letras) mancha(x, y, rx, ry, -0.014, MOR);
  for (const [x, y, rx, ry] of letras) mancha(x, y, rx - 0.06, ry - 0.07, -0.02, LIL);
  for (const [x, y, rx, ry] of letras) {
    trazo(x - rx * 0.4, y - ry * 0.6, x - rx * 0.1, y + ry * 0.65, 0.05, -0.026, 0x3a2f63);
    trazo(x - rx * 0.3, y, x + rx * 0.5, y + ry * 0.15, 0.05, -0.026, 0x3a2f63);
    trazo(x + rx * 0.4, y - ry * 0.55, x + rx * 0.3, y + ry * 0.5, 0.04, -0.026, 0x3a2f63);
  }
  for (const [x, y, r] of [[0.85, 4.75, 0.12], [0.95, 4.2, 0.1], [1.75, 3.35, 0.14], [2.65, 3.85, 0.16], [3.45, 4.0, 0.1], [2.3, 5.1, 0.1]])
    mancha(x, y, r, r, -0.03, NAR);
  for (let k = 0; k < 6; k++) {
    const x = 3.08 + k * 0.14;
    trazo(x, 4.14, x + 0.07, 4.34, 0.025, -0.02, 0x6a58a8);
    trazo(x + 0.07, 4.34, x + 0.13, 4.16, 0.025, -0.02, 0x6a58a8);
  }

  // ---------- Metal panel box on the upper floor ----------
  const V0 = 8.75, V1 = 11.2, W0 = 5.56, W1 = 7.68, ZF = -0.12, ZB = 0.6;
  caja(XM, XS, YN, W0, ZF, ZB, 'metal', GRIS);
  caja(XM, XS, W1, YT, ZF, ZB, 'metal', GRIS);
  caja(XM, V0, W0, W1, ZF, ZB, 'metal', GRIS);
  caja(V1, XS, W0, W1, ZF, ZB, 'metal', GRIS);
  // Dark shadow edge along the bottom
  pano('frente', XM, XS, YN, YN + 0.05, ZF - 0.01, 'metal', 0x36383b);
  // Panel joints: 5 rows, narrow strip at left plus 7 wide columns
  const zj = ZF - 0.007, g = 0.011;
  for (let r = 1; r < 5; r++) {
    const y = YN + r * 1.06;
    if (r === 2) {
      pano('frente', XM, V0, y - g, y + g, zj, 'liso', JGRIS);
      pano('frente', V1, XS, y - g, y + g, zj, 'liso', JGRIS);
    } else pano('frente', XM, XS, y - g, y + g, zj, 'liso', JGRIS);
    pano('der', ZF, ZB, y - g, y + g, XS + 0.006, 'liso', JGRIS);
    pano('izq', ZF, ZB, y - g, y + g, XM - 0.006, 'liso', JGRIS);
  }
  for (let c = 0; c < 7; c++) {
    const x = 3.5 + c * 1.2286;
    if (x > V0 && x < V1) {
      pano('frente', x - g, x + g, YN, W0, zj, 'liso', JGRIS);
      pano('frente', x - g, x + g, W1, YT, zj, 'liso', JGRIS);
    } else pano('frente', x - g, x + g, YN, YT, zj, 'liso', JGRIS);
  }
  // Deeply recessed window
  ventana('frente', V0, V1, W0, W1, 0.59, { vidrio: 0x2f3a3c, marco: 0x292c2f, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });
  caja(V0, V1, W1 - 0.38, W1 - 0.33, 0.5, 0.6, 'metal', 0x292c2f);

  // ---------- Right white party wall ----------
  caja(XD, XD + 0.04, 2.45, 2.52, 0.3, 5.2, 'liso', 0xc4c5c5);
  caja(XD, XD + 0.03, 4.55, 4.6, 0.6, 14, 'liso', 0xcacbcb);
  // Floodlight and conduit
  caja(XD, XD + 0.05, 4.75, 4.85, 2.5, 2.6, 'metal', 0x2b2d30);
  caja(XD + 0.03, XD + 0.14, 4.7, 5.0, 2.3, 2.8, 'metal', 0x2b2d30);
  caja(XD, XD + 0.03, 5, 8.7, 2.54, 2.57, 'metal', 0x8d8f90);

  // ---------- Inferred rear ----------
  rejilla(4, 11.4, 5.5, 7.6, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 14, { vidrio: 0x4a5a60, marco: 0x55585b, nx: 2 });
  }, { margenX: 0.4, margenY: 0.2 });
  ventana('fondo', 1.2, 2.5, 1.2, 2.6, 22.2, { vidrio: 0x4a5a60, marco: 0x55585b, nx: 2 });
  ventana('fondo', 6.3, 8.3, 1.1, 2.6, 36.3, { vidrio: 0x4a5a60, marco: 0x55585b, nx: 2 });
  pano('fondo', 9.4, 10.5, 0, 2.3, 36.31, 'metal', 0x5c6062);
  for (let k = 0; k < 3; k++) {
    const z = 24.5 + k * 4;
    ventana('izq', z, z + 1.8, 1.1, 2.6, 5.5, { vidrio: 0x4a5a60, marco: 0x55585b, nx: 2 });
  }

  // ---------- Roof equipment, out of sight from the street ----------
  caja(5, 6.6, 8.7, 9.3, 9.5, 11, 'metal', 0xa7aaab);
  caja(8.2, 9.4, 8.7, 9.4, 10.2, 11.4, 'concreto', 0x9b9994);
  caja(6, 9, 4.6, 4.85, 16.5, 19.5, 'liso', 0xb9bab8);
  techo(6.1, 8.9, 16.6, 19.4, 4.87, 'vidrio', 0x7f989c);
}
