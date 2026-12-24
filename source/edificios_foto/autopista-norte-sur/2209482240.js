export const medidas = { ancho: 8.5, fondo: 4.0, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cc, JUNTA = 0xb9b5aa, GRIS = 0x99958a, GRIS2 = 0x7d7a72;
  const AZUL = 0x3c5ba6, AZUL2 = 0x243f86, ROJO = 0xc4474a, PAPEL = 0xe9edf3;
  const VID = 0x33424a, MARCO = 0x5c5f60, ACERO = 0x6f7478;
  const zf = 1.25, zb = 3.88, yMuro = 3.1, yTop = 4.0;

  // --- Main volume: white painted block guardhouse ---
  caja(0.05, 5.4, 0, yMuro, zf, zb, 'concreto', BLANCO);
  // Rear room of the open right-hand bay
  caja(5.4, 8.4, 0, yMuro, 2.5, zb, 'concreto', BLANCO);
  // Low kerb wall and columns carrying the roof
  caja(8.12, 8.4, 0, yMuro, 0.8, 1.08, 'concreto', BLANCO);
  caja(5.4, 5.6, 0, yMuro, 1.25, 1.45, 'concreto', BLANCO);
  caja(6.7, 8.12, 0, 0.9, 0.9, 1.05, 'concreto', BLANCO);
  caja(5.4, 8.4, 0, 0.08, 1.05, 2.5, 'concreto', GRIS);

  // Block courses
  for (let i = 1; i < 12; i++) {
    const y = i * 0.255;
    if (y > 2.3) pano('frente', 0.05, 5.4, y, y + 0.02, zf - 0.006, 'liso', JUNTA);
    else {
      pano('frente', 0.05, 1.45, y, y + 0.02, zf - 0.006, 'liso', JUNTA);
      pano('frente', 4.65, 5.4, y, y + 0.02, zf - 0.006, 'liso', JUNTA);
      if (y < 0.95) pano('frente', 2.5, 4.65, y, y + 0.02, zf - 0.006, 'liso', JUNTA);
    }
    pano('izq', zf, zb, y, y + 0.02, 0.044, 'liso', JUNTA);
    pano('der', 2.5, zb, y, y + 0.02, 8.406, 'liso', JUNTA);
    pano('fondo', 0.05, 8.4, y, y + 0.02, zb + 0.006, 'liso', JUNTA);
  }

  // --- Flat roof with raw concrete parapet ---
  caja(0, 8.5, yMuro, 3.32, 0.65, 3.9, 'concreto', GRIS2);
  caja(0, 8.5, 3.32, yTop, 0.65, 0.83, 'concreto', GRIS);
  caja(0, 8.5, 3.32, yTop, 3.72, 3.9, 'concreto', GRIS);
  caja(0, 0.18, 3.32, yTop, 0.83, 3.72, 'concreto', GRIS);
  caja(8.32, 8.5, 3.32, yTop, 0.83, 3.72, 'concreto', GRIS);
  techo(0.18, 8.32, 0.83, 3.72, 3.33, 'concreto', 0x77756e);
  for (let i = 1; i < 3; i++) {
    const y = 3.32 + i * 0.23;
    pano('frente', 0, 8.5, y, y + 0.02, 0.643, 'liso', GRIS2);
    pano('izq', 0.65, 3.9, y, y + 0.02, -0.006, 'liso', GRIS2);
  }

  // --- Front openings ---
  // Door
  ventana('frente', 1.5, 2.45, 0.05, 2.25, zf, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.07, nx: 1, ny: 2});
  pano('frente', 1.6, 2.35, 0.12, 1.02, zf - 0.03, 'metal', 0x8b4a40);
  caja(1.35, 2.6, 0, 0.05, 1.0, zf, 'concreto', GRIS);
  // Attendant's window
  ventana('frente', 2.75, 4.55, 1.05, 2.25, zf, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(2.65, 4.65, 0.95, 1.04, 1.1, zf, 'concreto', GRIS);
  // Recessed glazing in the right bay
  ventana('frente', 5.75, 6.65, 0.1, 2.25, 2.5, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 6.9, 8.15, 1.0, 2.25, 2.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // Sides and back
  ventana('izq', 2.0, 3.2, 1.1, 2.2, 0.05, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 2.85, 3.55, 1.4, 2.2, 8.4, {vidrio: VID, marco: MARCO});
  ventana('fondo', 1.2, 2.2, 1.7, 2.3, zb, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.9, 6.9, 1.7, 2.3, zb, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // --- Yellow and black hazard band ---
  function franja(a, b) {
    const y0 = 0.62, y1 = 0.86, z = zf - 0.012;
    pano('frente', a, b, y0, y1, z, 'liso', 0xd9ad3c);
    const n = Math.floor((b - a - 0.12) / 0.3);
    for (let i = 0; i < n; i++) {
      const x = a + i * 0.3;
      cuad([x, y0, z - 0.006], [x + 0.15, y0, z - 0.006], [x + 0.27, y1, z - 0.006], [x + 0.12, y1, z - 0.006], 'liso', 0x2c2b29);
    }
  }
  franja(0.05, 1.45);
  franja(2.55, 5.4);

  // --- Rooftop billboard ---
  const sx0 = 0.15, sx1 = 5.55, sy0 = 4.15, sy1 = 6.85, sz = 0.72;
  const w = sx1 - sx0, h = sy1 - sy0;
  caja(sx0, sx1, sy0, sy1, sz, sz + 0.1, 'liso', PAPEL);
  const P = (u, v, z) => [sx0 + u * w, sy0 + v * h, z];
  const z1 = sz - 0.008, z2 = sz - 0.016;
  // Lower blue field and diagonal band
  cuad(P(0, 0, z1), P(0.86, 0, z1), P(0.98, 0.3, z1), P(0, 0.3, z1), 'liso', AZUL);
  cuad(P(0, 0.3, z1), P(0.2, 0.3, z1), P(0.07, 0.62, z1), P(0, 0.62, z1), 'liso', 0x7f97c9);
  cuad(P(0.62, 0.3, z1), P(0.84, 0.3, z1), P(1, 0.72, z1), P(0.84, 0.86, z1), 'liso', AZUL2);
  // Red corner
  cuad(P(0.8, 1, z1), P(1, 1, z1), P(1, 0.74, z1), P(0.86, 0.88, z1), 'liso', ROJO);
  // Illegible lettering suggested as strokes
  for (let i = 0; i < 7; i++) {
    const u = 0.27 + i * 0.05;
    cuad(P(u, 0.7, z2), P(u + 0.036, 0.7, z2), P(u + 0.036, 0.79, z2), P(u, 0.79, z2), 'liso', 0x6d86bd);
  }
  for (let i = 0; i < 4; i++) {
    const u = 0.34 + i * 0.05;
    cuad(P(u, 0.53, z2), P(u + 0.036, 0.53, z2), P(u + 0.036, 0.61, z2), P(u, 0.61, z2), 'liso', 0x6d86bd);
  }
  for (let i = 0; i < 9; i++) {
    const u = 0.3 + i * 0.045;
    cuad(P(u, 0.12, z2), P(u + 0.033, 0.12, z2), P(u + 0.033, 0.2, z2), P(u, 0.2, z2), 'liso', 0xf2f4f8);
  }
  // Supporting frame, posts and rear braces
  for (let i = 0; i < 4; i++) {
    const x = 0.35 + i * 1.62;
    caja(x, x + 0.09, 3.32, 6.8, sz + 0.1, sz + 0.19, 'metal', ACERO);
    cuad([x, 3.33, 2.6], [x + 0.08, 3.33, 2.6], [x + 0.08, 6.1, sz + 0.19], [x, 6.1, sz + 0.19], 'metal', ACERO);
  }
  for (let i = 0; i < 3; i++) {
    const y = 4.3 + i * 1.15;
    caja(sx0, sx1, y, y + 0.07, sz + 0.1, sz + 0.17, 'metal', ACERO);
  }
}
