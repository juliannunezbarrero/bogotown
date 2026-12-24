export const medidas = { ancho: 4, fondo: 20.3, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 4, D = 20.3, XM = 2.2, ZW = 0.35, H = 6.45;
  const PIEDRA = 0x85807d, JUNTA = 0x696462, CLARO = 0xc9cac6;
  const OSCURO = 0x4b4d50, GRIS = 0x8f9190, VIDRIO = 0x34424c, BLANCO = 0xdcdedc;

  // ---- Tall block-wall volume (right) ----
  caja(XM, W, 0, H, ZW, D, 'concreto', PIEDRA);
  caja(XM - 0.05, W, H, 6.6, ZW - 0.05, D, 'concreto', 0xa29f99);

  // Block coursing on the front, right and exposed left faces
  const paso = 0.32;
  for (let i = 1; i <= 20; i++) {
    const y = i * paso;
    pano('frente', XM, W, y - 0.012, y + 0.012, ZW - 0.012, 'liso', JUNTA);
    pano('der', ZW, D, y - 0.012, y + 0.012, W - 0.001, 'liso', JUNTA);
    if (y > 5.7) pano('izq', ZW, D, y - 0.012, y + 0.012, XM - 0.012, 'liso', JUNTA);
    const y0 = y - paso;
    const des = i % 2 ? 0.3 : 0.6;
    for (let x = XM + des; x < W - 0.05; x += 0.6) {
      pano('frente', x - 0.01, x + 0.01, y0, y, ZW - 0.012, 'liso', JUNTA);
    }
    for (let z = ZW + des * 2; z < D - 0.1; z += 1.2) {
      pano('der', z - 0.01, z + 0.01, y0, y, W - 0.001, 'liso', JUNTA);
    }
  }

  // ---- Open parking structure (left): recessed ground floor ----
  caja(0, XM, 0, 0.12, 0.3, D, 'concreto', 0x77787a);
  caja(0, XM, 0.12, 2.65, 2.6, D, 'concreto', OSCURO);
  ventana('frente', 0.15, 2.05, 0.3, 2.4, 2.6, {vidrio: VIDRIO, marco: GRIS, nx: 3, ny: 1});

  // Parking deck with light metal edge
  caja(0, XM, 2.65, 2.92, 0.5, D, 'concreto', 0x8c8d8b);
  caja(0, XM, 2.67, 2.9, 0.44, 0.5, 'metal', CLARO);
  baranda('frente', 0.05, XM - 0.05, 2.92, 0.56, {alto: 0.75, color: GRIS, cada: 0.35});

  // Recessed upper level
  caja(0, XM, 2.92, 4.7, 4.6, D, 'concreto', 0x5b5c5e);
  ventana('frente', 0.15, 2.05, 3.1, 4.55, 4.6, {vidrio: VIDRIO, marco: GRIS, nx: 3, ny: 1});

  // Steel columns and cross beams
  for (const z of [0.6, 2.4]) {
    caja(0.04, 0.18, 0.12, 2.65, z, z + 0.14, 'metal', GRIS);
    caja(XM - 0.16, XM, 0.12, 2.65, z, z + 0.14, 'metal', GRIS);
  }
  for (const z of [0.6, 4.4]) {
    caja(0.04, 0.18, 2.92, 4.78, z, z + 0.14, 'metal', GRIS);
    caja(XM - 0.16, XM, 2.92, 5.55, z, z + 0.14, 'metal', GRIS);
  }

  // Sloped metal roof, rising toward the block wall
  const yi = 4.72, yd = 5.52, g = 0.16, zf = 0.15;
  cuad([0, yi + g, zf], [XM, yd + g, zf], [XM, yd + g, D], [0, yi + g, D], 'metal', 0xb4b7b6);
  cuad([0, yi, zf], [XM, yd, zf], [XM, yd, D], [0, yi, D], 'metal', 0x65686a);
  cuad([0, yi, zf], [XM, yd, zf], [XM, yd + g, zf], [0, yi + g, zf], 'metal', CLARO);
  cuad([0, yi, D], [XM, yd, D], [XM, yd + g, D], [0, yi + g, D], 'metal', CLARO);
  pano('izq', zf, D, yi, yi + g, 0, 'metal', CLARO);

  // Gable infill below the roof, front and back
  for (const z of [4.6, D]) {
    cuad([0, 4.68, z], [XM, 4.68, z], [XM, yd, z], [0, yi, z], 'metal', 0x85898a);
  }
  pano('izq', 4.6, D, 4.68, yi, 0, 'metal', 0x85898a);

  // Standing seams on the roof
  for (let z = 0.8; z < D - 0.2; z += 0.8) {
    cuad([0, yi + g + 0.015, z], [XM, yd + g + 0.015, z],
      [XM, yd + g + 0.015, z + 0.05], [0, yi + g + 0.015, z + 0.05], 'metal', 0x8d9191);
  }

  // Left side: panel joints
  for (let z = 5; z < D; z += 2.5) {
    pano('izq', z - 0.03, z + 0.03, 0.12, 4.68, -0.0, 'liso', 0x737577);
  }

  // ---- Street plinth and white horizontal-bar fence ----
  caja(0, W, 0, 0.5, 0.05, ZW, 'concreto', 0x565b66);
  caja(0, W, 0.5, 0.56, 0.03, ZW, 'concreto', 0x9a9b99);
  for (let i = 0; i < 4; i++) {
    const x = i * (W - 0.07) / 3;
    caja(x, x + 0.07, 0.56, 1.85, 0.1, 0.17, 'metal', BLANCO);
  }
  for (let i = 0; i < 6; i++) {
    const y = 0.74 + i * 0.19;
    caja(0, W, y, y + 0.035, 0.115, 0.15, 'metal', BLANCO);
  }
  caja(0, W, 1.83, 1.91, 0.08, 0.19, 'metal', BLANCO);

  // ---- Back: service door and high windows ----
  pano('fondo', 2.6, 3.6, 0, 2.2, D - 0.0, 'metal', 0x5d6265);
  ventana('fondo', 0.4, 1.8, 3.3, 4.3, D - 0.07, {vidrio: VIDRIO, marco: GRIS, nx: 2, ny: 1});
}
