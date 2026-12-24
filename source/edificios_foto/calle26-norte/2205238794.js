export const medidas = { ancho: 4.2, fondo: 11.5, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcda, BLANCO2 = 0xcfd0ce, AZUL = 0x2b2f6e, GRIS = 0x9a958b;
  const CEM = 0x8f897e, OSC = 0x4b4842, OXIDO = 0x74432f, LAD = 0x9c6b50;
  const X = 4.14, H = 3.7, F = 11.5, R = 3.3;

  // ---- Main volume, roof and parapets ----
  caja(0, X, 0, R, 0.2, F, 'concreto', CEM);
  caja(X - 0.16, X, R, H, 0.2, F, 'concreto', CEM);
  caja(0, 0.16, R, H, 0.2, F, 'concreto', GRIS);
  caja(0.16, X - 0.16, R, H, F - 0.16, F, 'concreto', GRIS);
  techo(0.16, X - 0.16, 0.2, F - 0.16, R + 0.01, 'metal', 0x85857f);
  for (let i = 1; i < 14; i++) {
    const z = 0.3 + i * 0.78;
    caja(0.16, X - 0.16, R, R + 0.05, z - 0.03, z + 0.03, 'metal', 0x75756f);
  }

  // ---- Main facade: white wall around the recessed closed bay ----
  const b0 = 0.6, b1 = 2.75, bh = 2.3;
  caja(0, b0, 0, H, 0, 0.2, 'liso', BLANCO);
  caja(b1, X, 0, H, 0, 0.2, 'liso', BLANCO);
  caja(b0, b1, bh, H, 0, 0.2, 'liso', BLANCO);
  caja(b0, b1, 0, bh, 0.08, 0.2, 'liso', BLANCO2);
  // panel joints
  pano('frente', b0 + 0.36, b0 + 0.39, 0.05, bh, 0.07, 'liso', 0xa3a4a2);
  pano('frente', b0 + 0.39, b1, 1.13, 1.16, 0.07, 'liso', 0xa9aaa8);
  // whitened window
  ventana('frente', 1.05, 2.66, 1.24, 2.2, 0.08,
    {vidrio: 0xc9cdcc, marco: 0xe2e2df, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});

  // gate pilaster, taller than the wall
  caja(0, 0.48, 0, H + 0.3, -0.2, 0.25, 'liso', BLANCO);
  caja(0, 0.52, H + 0.3, H + 0.38, -0.24, 0.29, 'liso', BLANCO2);
  caja(0, 0.5, 0, 1.15, -0.22, 0, 'liso', AZUL);
  // blue base at the corner
  caja(2.85, X, 0, 1.08, -0.02, 0.05, 'liso', AZUL);
  // weathered top edge
  caja(0.48, X, H, H + 0.05, -0.03, 0.22, 'concreto', 0xa6a49d);

  // peeling paint and dirt
  const manchas = [
    [3.35, 3.55, 2.75, 3.2], [3.5, 3.72, 2.5, 2.82], [3.72, 3.88, 1.75, 2.15],
    [3.0, 3.12, 3.25, 3.5], [1.5, 1.72, 3.3, 3.45], [3.85, 4.02, 2.95, 3.4],
    [0.75, 0.85, 2.7, 3.1]
  ];
  for (const m of manchas) {
    cuad([m[0], m[2] + 0.08, -0.008], [m[1] - 0.05, m[2], -0.008],
         [m[1], m[3] - 0.07, -0.008], [m[0] + 0.06, m[3], -0.008], 'liso', 0xb5b4b0);
  }
  pano('frente', 0.5, 2.85, 0, 0.1, -0.006, 'liso', 0x9b9a94);

  // ---- Right side: bare cement wall ----
  // dark corner strip and exposed brick toothing
  pano('der', 0.0, 0.2, 0, H, X + 0.006, 'concreto', 0x5c5850);
  pano('der', 0.2, 0.5, 0, H - 0.3, X + 0.006, 'concreto', 0x6b6256);
  for (let i = 0; i < 14; i++) {
    const y = 0.25 + i * 0.22;
    caja(X - 0.02, X + 0.035, y, y + 0.15, 0.2, i % 2 ? 0.44 : 0.58, 'ladrillo', LAD);
  }
  // black damp staining under the coping, irregular drips
  for (let i = 0; i < 22; i++) {
    const z0 = 0.5 + i * 0.5, z1 = Math.min(F, z0 + 0.5);
    const d0 = 0.22 + 0.16 * Math.abs(Math.sin(i * 1.7)) + (i > 9 ? 0.15 : 0);
    const d1 = 0.22 + 0.16 * Math.abs(Math.sin((i + 1) * 1.7)) + (i > 8 ? 0.15 : 0);
    cuad([X + 0.008, H, z0], [X + 0.008, H, z1],
         [X + 0.008, H - d1, z1], [X + 0.008, H - d0, z0], 'concreto', i % 3 ? 0x5d5950 : OSC);
  }
  // render joints, lighter repairs, damp at the foot
  pano('der', 4.6, 4.63, 0, H - 0.4, X + 0.007, 'concreto', 0x7a756b);
  pano('der', 8.2, 8.23, 0, H - 0.4, X + 0.007, 'concreto', 0x7a756b);
  pano('der', 6.9, 7.2, 0.9, 2.0, X + 0.007, 'concreto', 0xa39d92);
  pano('der', 0.6, F, 0, 0.22, X + 0.007, 'concreto', 0x736e62);
  pano('der', 6.7, 6.95, 0.75, 0.95, X + 0.012, 'liso', 0xd8d8d4);
  // meter box near the corner
  caja(X - 0.02, X + 0.05, 1.0, 1.55, 0.75, 0.95, 'metal', 0x8b8d8a);
  // side coping
  caja(X - 0.18, X + 0.02, H, H + 0.04, 0.22, F, 'concreto', OSC);

  // ---- Blank party wall and back ----
  caja(0, 0.18, H, H + 0.04, 0.29, F, 'concreto', 0x77736a);
  pano('fondo', 0, X, H - 0.35, H, F - 0.001 + 0.001, 'concreto', 0x6b675e);

  // ---- Rooftop billboard, parallel to the side wall ----
  const bx = 3.3, z0 = 0.7, z1 = 7.3, y0 = 4.4, y1 = 6.65;
  caja(bx - 0.04, bx + 0.04, y0, y1, z0, z1, 'metal', 0xc9cbc9);
  // rusty posts on the roof
  for (const z of [0.85, 4.0, 7.05]) {
    caja(bx - 0.2, bx - 0.04, R, y1 - 0.05, z - 0.08, z + 0.08, 'metal', OXIDO);
    caja(bx - 0.28, bx + 0.08, R, R + 0.12, z - 0.16, z + 0.16, 'metal', OXIDO);
    caja(bx - 0.2, bx + 0.1, y0 - 0.14, y0, z - 0.2, z + 0.2, 'metal', OXIDO);
  }
  // back face: beige sheets with rails
  pano('izq', z0, z1, y0, y1, bx - 0.05, 'metal', 0xaaa28e);
  for (const y of [y0, (y0 + y1) / 2 - 0.03, y1 - 0.07]) {
    caja(bx - 0.1, bx - 0.04, y, y + 0.07, z0, z1, 'metal', 0x7d5a45);
  }
  for (let i = 1; i < 8; i++) {
    const z = z0 + i * (z1 - z0) / 8;
    pano('izq', z - 0.012, z + 0.012, y0, y1, bx - 0.056, 'metal', 0x7f7767);
  }
  // front face: seams, worn frame, faded patches, rust
  for (let i = 1; i < 5; i++) {
    const z = z0 + i * (z1 - z0) / 5;
    pano('der', z - 0.015, z + 0.015, y0, y1, bx + 0.048, 'metal', 0x9c9e9b);
  }
  caja(bx + 0.03, bx + 0.07, y1 - 0.05, y1, z0, z1, 'metal', 0x9a8f84);
  caja(bx + 0.03, bx + 0.07, y0, y0 + 0.05, z0, z1, 'metal', 0x8a5f49);
  caja(bx + 0.03, bx + 0.07, y0, y1, z0, z0 + 0.05, 'metal', 0xb3b0aa);
  caja(bx + 0.03, bx + 0.07, y0, y1, z1 - 0.05, z1, 'metal', 0xb3b0aa);
  pano('der', 2.2, 3.1, 5.35, 6.05, bx + 0.046, 'metal', 0xb2b8b5);
  pano('der', 3.75, 4.5, 4.95, 5.95, bx + 0.046, 'metal', 0xb8bcb9);
  for (let i = 0; i < 9; i++) {
    const z = 0.95 + i * 0.68;
    pano('der', z, z + 0.16 + 0.12 * (i % 3), y0 + 0.05, y0 + 0.11 + 0.05 * (i % 2),
      bx + 0.05, 'metal', 0x96644a);
  }

  // slim masts beside the billboard
  caja(3.72, 3.77, R, 6.0, 1.3, 1.35, 'metal', 0x77797a);
  caja(3.5, 3.6, R, 6.3, 7.6, 7.7, 'metal', 0x55534f);
}
