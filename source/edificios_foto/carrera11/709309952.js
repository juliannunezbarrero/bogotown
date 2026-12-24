export const medidas = { ancho: 8.1, fondo: 4.1, alto: 3.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2ddcf, JUNTA = 0xc9c4b6, ZOCALO = 0x8d8a82;
  const VERDE = 0x1f3f36, VERDE2 = 0x2b5146, ROJO = 0x8a3b34, ROJO2 = 0x74302b;
  const VIDRIO = 0x39474a, MARCO = 0x24332f;
  const X0 = 0.3, X1 = 7.8, Z0 = 0, Z1 = 3.85, H = 2.8;

  // Main volume and plinth
  caja(X0, X1, 0, H, Z0, Z1, 'liso', BLANCO);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.22, Z0 - 0.04, Z1 + 0.04, 'concreto', ZOCALO);

  // Painted masonry courses on the sides and back
  for (let y = 0.5; y < 2.75; y += 0.28) {
    pano('izq', Z0, Z1, y, y + 0.018, X0 - 0.008, 'liso', JUNTA);
    pano('der', Z0, Z1, y, y + 0.018, X1 + 0.008, 'liso', JUNTA);
    pano('fondo', X0, X1, y, y + 0.018, Z1 + 0.008, 'liso', JUNTA);
  }

  // Overhanging eave with red fascia
  caja(0.03, 8.07, H, 2.86, -0.67, 4.07, 'liso', 0xd2cdbf);
  caja(0, 8.1, 2.86, 3.02, -0.7, 4.1, 'liso', ROJO);

  // Low hipped roof
  const e = 3.02, r = 3.46, zr = 1.7, ra = 2.3, rb = 5.8;
  cuad([0, e, -0.7], [8.1, e, -0.7], [rb, r, zr], [ra, r, zr], 'liso', ROJO);
  cuad([8.1, e, 4.1], [0, e, 4.1], [ra, r, zr], [rb, r, zr], 'liso', ROJO);
  cuad([0, e, 4.1], [0, e, -0.7], [ra, r, zr], [ra, r, zr], 'liso', ROJO2);
  cuad([8.1, e, -0.7], [8.1, e, 4.1], [rb, r, zr], [rb, r, zr], 'liso', ROJO2);
  caja(ra, rb, r - 0.06, 3.5, zr - 0.07, zr + 0.07, 'liso', ROJO2);

  // Dark green band under the eave
  caja(0.6, 7.6, 2.5, H, -0.05, 0.02, 'liso', VERDE);

  // Left half: green shutter with mural
  caja(0.6, 4.35, 0.3, 2.5, -0.05, 0.02, 'metal', VERDE);
  for (let y = 0.4; y < 2.5; y += 0.14) {
    pano('frente', 0.65, 4.3, y, y + 0.02, -0.056, 'metal', VERDE2);
  }

  // "MOP" lettering: pink shadow, pale outline, teal face
  const PINK = 0xd46a92, CLARO = 0xe8eee6, TEAL = 0x55b5b0;
  const trazos = [
    // M
    [0.95, 1.2, 0.9, 2.1], [1.68, 1.93, 0.9, 2.1], [1.2, 1.68, 1.75, 2.1], [1.34, 1.54, 1.35, 1.75],
    // O
    [2.08, 2.33, 0.9, 2.1], [2.75, 3.0, 0.9, 2.1], [2.33, 2.75, 1.82, 2.1], [2.33, 2.75, 0.9, 1.18],
    // P
    [3.15, 3.42, 0.9, 2.1], [3.42, 3.8, 1.84, 2.1], [3.42, 3.8, 1.32, 1.56], [3.8, 4.03, 1.32, 2.1]
  ];
  for (const [a, b, c, d] of trazos) {
    pano('frente', a, b + 0.12, c - 0.15, d, -0.062, 'liso', PINK);
    pano('frente', a - 0.05, b + 0.05, c - 0.05, d + 0.05, -0.068, 'liso', CLARO);
    pano('frente', a, b, c, d, -0.074, 'liso', TEAL);
  }
  for (const [a, b, c, d] of trazos) {
    if (d - c > 1) pano('frente', a, b, c, c + 0.35, -0.08, 'liso', 0x3a8792);
  }

  // Service window with counter
  caja(4.6, 6.2, 0.3, 1.0, -0.05, 0.02, 'liso', VERDE2);
  ventana('frente', 4.6, 6.2, 1.05, 2.45, 0, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 1 });
  caja(4.5, 6.3, 0.98, 1.05, -0.35, 0.02, 'metal', 0xa9aaa6);

  // Right: green doors with glass and posters
  caja(6.42, 7.6, 0.1, 2.5, -0.05, 0.02, 'metal', VERDE);
  pano('frente', 7.0, 7.02, 0.12, 2.48, -0.056, 'metal', 0x12251f);
  ventana('frente', 6.5, 6.95, 1.2, 2.35, -0.05, { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.03 });
  pano('frente', 7.1, 7.5, 1.65, 2.3, -0.06, 'liso', 0xd9d6c4);
  pano('frente', 7.14, 7.46, 1.95, 2.25, -0.066, 'liso', 0x4f8a63);
  pano('frente', 7.1, 7.5, 0.95, 1.5, -0.06, 'liso', 0xcfc7a8);
  caja(6.9, 6.94, 0.95, 1.12, -0.1, -0.04, 'metal', 0xb8b8b4);

  // Right side: high windows
  ventana('der', 0.6, 1.7, 1.75, 2.4, X1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('der', 2.2, 3.3, 1.75, 2.4, X1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });

  // Back: service door and high windows
  caja(0.9, 1.8, 0.1, 2.15, Z1 - 0.02, Z1 + 0.05, 'metal', VERDE);
  rejilla(2.6, 7.4, 1.8, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.25, margenY: 0 });

  // Downpipe at the rear left corner
  caja(X0 - 0.09, X0 + 0.01, 0, H, 3.6, 3.7, 'metal', 0xc4c0b4);
}
