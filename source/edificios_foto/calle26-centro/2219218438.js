export const medidas = { ancho: 5.5, fondo: 5.6, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x9a5f4a, WHITE = 0xe2ddd0, CAP = 0xb9b3a5, IRON = 0x35332f;
  const GLASS = 0x3d4c55, CREAM = 0xe9cfae, RED = 0xb8474a, TEAL = 0x7fb5b0;

  // Main single-storey brick volume
  caja(0.1, 5.4, 0, 3.5, 0.4, 5.5, 'ladrillo', BRICK);
  // Whitewashed plinth
  caja(0.05, 5.45, 0, 0.45, 0.34, 5.55, 'concreto', WHITE);
  // Concrete coping and recessed flat roof
  caja(0, 5.5, 3.5, 3.62, 0.3, 5.6, 'concreto', CAP);
  caja(0, 5.5, 3.62, 3.85, 0.3, 0.5, 'concreto', CAP);
  caja(0, 5.5, 3.62, 3.85, 5.4, 5.6, 'concreto', CAP);
  caja(0, 0.2, 3.62, 3.85, 0.5, 5.4, 'concreto', CAP);
  caja(5.3, 5.5, 3.62, 3.85, 0.5, 5.4, 'concreto', CAP);
  techo(0.2, 5.3, 0.5, 5.4, 3.64, 'concreto', 0x86827a);

  // White masonry gate pillars
  const pillars = [[0, 0.6], [4.0, 4.5], [4.9, 5.5]];
  for (const [a, b] of pillars) {
    caja(a, b, 0, 4.12, 0, 0.5, 'concreto', WHITE);
    caja(Math.max(0, a - 0.06), Math.min(5.5, b + 0.06), 4.12, 4.3, -0.06, 0.56, 'concreto', CAP);
  }

  // Dark glazed openings behind the ironwork
  ventana('frente', 0.75, 2.2, 0.5, 3.1, 0.4, {vidrio: GLASS, marco: IRON, nx: 2, ny: 2});
  ventana('frente', 2.4, 3.85, 0.5, 3.1, 0.4, {vidrio: GLASS, marco: IRON, nx: 2, ny: 2});
  ventana('frente', 4.53, 4.87, 0.5, 3.1, 0.4, {vidrio: GLASS, marco: IRON, nx: 1, ny: 2});

  // Iron gate, spanning between pillars
  for (const y of [0.2, 1.5, 3.2]) {
    caja(0.6, 4.0, y, y + 0.07, 0.12, 0.18, 'metal', IRON);
    caja(4.5, 4.9, y, y + 0.07, 0.12, 0.18, 'metal', IRON);
  }
  for (let i = 0; i < 22; i++) {
    const x = 0.7 + i * 0.152;
    caja(x - 0.015, x + 0.015, 0, 3.45, 0.13, 0.17, 'metal', IRON);
  }
  for (let i = 0; i < 2; i++) {
    const x = 4.63 + i * 0.14;
    caja(x - 0.015, x + 0.015, 0, 3.45, 0.13, 0.17, 'metal', IRON);
  }
  caja(2.25, 2.35, 0, 3.6, 0.1, 0.2, 'metal', IRON);

  // Left side: whitewashed wall with faint scribbles
  pano('izq', 0.5, 5.5, 0.45, 2.9, 0.085, 'liso', WHITE);
  for (let i = 0; i < 9; i++) {
    const z = 0.9 + i * 0.48, y = 1.35 + (i % 3) * 0.28;
    pano('izq', z, z + 0.3, y, y + 0.05, 0.075, 'liso', 0xa9a097);
  }

  // Right side: mural on brick, below an exposed brick band
  const g = (z0, y0, z1, y1, z2, y2, z3, y3, x, c) =>
    cuad([x, y0, z0], [x, y1, z1], [x, y2, z2], [x, y3, z3], 'liso', c);
  pano('der', 0.55, 5.5, 0.45, 2.9, 5.415, 'liso', 0xd99b80);
  pano('der', 0.55, 5.5, 0.45, 0.72, 5.425, 'liso', TEAL);
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 0.97;
    // red waves under the letters
    g(z, 0.7, z + 0.95, 0.6, z + 0.95, 1.0, z, 1.25, 5.43, RED);
    // dark outlines and cream letter strokes
    g(z + 0.02, 1.15, z + 0.4, 1.1, z + 0.9, 2.65, z + 0.42, 2.75, 5.435, 0x5b3b35);
    g(z + 0.08, 1.2, z + 0.35, 1.17, z + 0.82, 2.6, z + 0.47, 2.68, 5.445, CREAM);
    g(z + 0.45, 1.2, z + 0.9, 1.3, z + 0.86, 1.7, z + 0.55, 1.62, 5.435, 0x5b3b35);
    g(z + 0.51, 1.27, z + 0.84, 1.35, z + 0.81, 1.63, z + 0.58, 1.56, 5.445, 0xf0e3cf);
  }

  // Back: brick wall with service door and high window
  caja(0.9, 1.9, 0, 2.2, 5.48, 5.58, 'metal', 0x55564f);
  ventana('fondo', 2.8, 4.4, 1.6, 2.6, 5.5, {vidrio: GLASS, marco: IRON, nx: 3, ny: 1});
}
