export const medidas = { ancho: 186.5, fondo: 145.7, alto: 11.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d7d8, JUNTA = 0xb4b7ba, GRIS = 0x8d9297, OSCURO = 0x4c5157;
  const AMARILLO = 0xe3b93c, ROJO = 0xcf3a44, NEGRO = 0x20272a, VERDE = 0x1f4a35;
  const TECHO = 0x9fa4a8, VID = 0x33434d, MARCO = 0xc9cdd0, ZOCALO = 0xb9bab8;

  // ---------- MASSING ----------
  // right-hand big box (blank white wall on the street)
  const F = 0.5, H = 10.8, HR = 10;
  caja(102, 183, 0, HR, F, 132.9, 'liso', BLANCO);
  caja(123.7, 183, 0, HR, 132.9, 145.5, 'liso', BLANCO);
  // oblique right side
  cuad([183, 0, F], [186.4, 0, 145.5], [186.4, H, 145.5], [183, H, F], 'liso', BLANCO);
  cuad([183, 0, 145.5], [186.4, 0, 145.5], [186.4, H, 145.5], [183, H, 145.5], 'liso', BLANCO);
  cuad([182.9, HR, F], [183, HR, F], [186.4, HR, 145.5], [182.9, HR, 145.5], 'metal', TECHO);
  // parapets
  caja(102, 183, HR, H, F, F + 0.3, 'liso', BLANCO);
  caja(102, 102.3, HR, H, F + 0.3, 132.9, 'liso', BLANCO);
  caja(102.3, 123.7, HR, H, 132.6, 132.9, 'liso', BLANCO);
  caja(123.7, 124, HR, H, 132.6, 145.5, 'liso', BLANCO);
  caja(124, 183, HR, H, 145.2, 145.5, 'liso', BLANCO);

  // canopy building, set back
  const W = 13, HB = 8.9;
  caja(28.2, 102, 0, HB, W, 132.9, 'liso', BLANCO);
  caja(48.1, 114.9, 0, 7.5, 132.9, 140.3, 'liso', 0xc4c6c7);
  // left rear wing
  const HW = 10.4;
  caja(2.4, 28.2, 0, HW, 51.7, 132.9, 'liso', BLANCO);
  cuad([0.1, 0, 51.7], [2.4, 0, 132.9], [2.4, HW, 132.9], [0.1, HW, 51.7], 'liso', BLANCO);
  cuad([0.1, 0, 51.7], [2.4, 0, 51.7], [2.4, HW, 51.7], [0.1, HW, 51.7], 'liso', BLANCO);
  cuad([0.1, HW, 51.7], [2.5, HW, 51.7], [2.5, HW, 132.9], [2.4, HW, 132.9], 'metal', TECHO);

  // ---------- ROOFS ----------
  techo(102.3, 183, F + 0.3, 132.6, HR + 0.03, 'metal', TECHO);
  techo(124, 183, 132.6, 145.2, HR + 0.03, 'metal', TECHO);
  techo(2.4, 28.2, 51.7, 132.9, HW + 0.03, 'metal', TECHO);
  // low metal gable over the canopy building
  inclinado(28.2, 102, HB, 16, 11, 74, 'metal', TECHO);
  inclinado(28.2, 102, 11, 74, HB, 132.9, 'metal', TECHO);
  cuad([28.2, HB, 16], [28.2, HB, 74], [28.2, HB, 132.9], [28.2, 11, 74], 'metal', GRIS);
  cuad([102, HB, 16], [102, HB, 74], [102, HB, 132.9], [102, 11, 74], 'metal', GRIS);
  // standing seams and skylights on the right-hand roof
  for (let x = 108; x < 182; x += 6) caja(x, x + 0.15, HR, HR + 0.18, 2, 131, 'metal', 0x8b9094);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) {
    const x = 109.5 + i * 12, z = 22 + j * 22;
    caja(x, x + 3, HR, HR + 0.35, z, z + 8, 'vidrio', 0x9fb4bd);
  }
  // rooftop machinery
  for (let i = 0; i < 5; i++) {
    const x = 116 + i * 12;
    caja(x, x + 3.6, HR, 11.6, 48, 50.6, 'metal', 0xb9bcbd);
    caja(x + 0.3, x + 3.3, HR, 11.3, 92, 95, 'metal', 0xa7abad);
  }

  // ---------- BLANK STREET WALL (Exito / Smart Fit / Easy) ----------
  caja(102, 183, 0, 0.9, F - 0.08, F, 'concreto', ZOCALO);
  for (let x = 106.5; x < 182; x += 4.5) pano('frente', x, x + 0.07, 0.9, H, F - 0.02, 'liso', JUNTA);
  for (let y = 2.2; y < H; y += 1.25) pano('frente', 102, 183, y, y + 0.03, F - 0.015, 'liso', 0xc3c6c8);
  caja(101.95, 183, H - 0.12, H, F - 0.1, F, 'metal', 0xbfc3c6);
  // ventilation louvre
  caja(125.9, 131.1, 4.9, 7.3, F - 0.08, F, 'metal', 0xaeb2b5);
  for (let k = 0; k < 8; k++) caja(126, 131, 5.05 + k * 0.28, 5.15 + k * 0.28, F - 0.16, F - 0.08, 'metal', 0xd0d3d5);

  // round shapes made with quads
  const disco = (cx, cy, r, z, col) => {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const ca = Math.max(0.02, Math.cos(a)) * r, cb = Math.max(0.02, Math.cos(b)) * r;
      const ya = cy + Math.sin(a) * r, yb = cy + Math.sin(b) * r;
      cuad([cx - ca, ya, z], [cx + ca, ya, z], [cx + cb, yb, z], [cx - cb, yb, z], 'liso', col);
    }
  };
  const anillo = (cx, cy, r, g, z, col) => {
    const n = 32;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n, q = r - g;
      cuad([cx + Math.cos(a) * r, cy + Math.sin(a) * r, z], [cx + Math.cos(b) * r, cy + Math.sin(b) * r, z],
           [cx + Math.cos(b) * q, cy + Math.sin(b) * q, z], [cx + Math.cos(a) * q, cy + Math.sin(a) * q, z], 'liso', col);
    }
  };

  // big yellow Exito billboard
  caja(134.3, 151, 1.9, 8.8, F - 0.2, F, 'liso', AMARILLO);
  for (let x = 136.4; x < 151; x += 2.1) pano('frente', x, x + 0.04, 1.9, 8.8, F - 0.21, 'liso', 0xc9a233);
  aviso('frente', 136.6, 148.7, 4.1, 8.2, F - 0.23, 'éxito', {fondo: AMARILLO, tinta: 0x2b2a26});
  disco(142.6, 3.75, 0.52, F - 0.25, 0xd8432f);
  for (const x of [137, 142.4, 147.8]) {
    caja(x, x + 0.08, 8.6, 8.7, F - 1, F, 'metal', OSCURO);
    caja(x - 0.25, x + 0.33, 8.42, 8.65, F - 1.2, F - 0.9, 'metal', OSCURO);
  }

  // Smart Fit
  caja(155.4, 161.1, 3.4, 8.7, F - 0.18, F, 'liso', NEGRO);
  aviso('frente', 156.4, 160.1, 7.2, 8.4, F - 0.2, 'smart', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 156.4, 160.1, 4.3, 7.2, F - 0.2, 'fit', {fondo: NEGRO, tinta: 0xf2a03a});

  // Easy
  caja(165.3, 180.4, 2, 8.4, F - 0.18, F, 'liso', ROJO);
  for (let x = 167.2; x < 180; x += 1.9) pano('frente', x, x + 0.04, 2, 8.4, F - 0.19, 'liso', 0xb7323c);
  anillo(168.9, 5.2, 2.7, 0.28, F - 0.21, 0xf4eeee);
  aviso('frente', 166.4, 171.4, 4.7, 6.7, F - 0.24, 'easy', {fondo: ROJO, tinta: 0xf6ecd0});
  aviso('frente', 167.3, 170.5, 3.6, 4.4, F - 0.24, 'CONSTRUCTOR', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 172.2, 179.6, 4.6, 6.2, F - 0.22, 'easy.com.co', {fondo: ROJO, tinta: 0xf6e3b0});

  // green corrugated fin
  caja(164.1, 165, 0, 8.3, -0.9, F, 'metal', VERDE);
  for (let k = 0; k < 4; k++) caja(164.15 + k * 0.22, 164.25 + k * 0.22, 0, 8.3, -0.97, -0.9, 'metal', 0x2f6348);

  // ---------- CANOPY FACADE ----------
  // base and wall joints
  caja(28.2, 102, 0, 0.8, W - 0.1, W, 'concreto', ZOCALO);
  for (let x = 32; x < 101; x += 3.9) pano('frente', x, x + 0.05, 0.8, 5.9, W - 0.015, 'liso', JUNTA);

  // grey corrugated band above the windows
  const banda = (a, b) => {
    pano('frente', a, b, 5.9, 8.85, W - 0.03, 'metal', 0x777d82);
    for (let k = 0; k < 10; k++) caja(a, b, 6 + k * 0.28, 6.13 + k * 0.28, W - 0.14, W, 'metal', 0xa0a5a9);
  };
  banda(28.3, 53.6);
  banda(68.3, 101.9);
  pano('frente', 53.6, 68.3, 7.5, 8.85, W - 0.03, 'metal', 0x777d82);
  for (let k = 0; k < 4; k++) caja(53.6, 68.3, 7.65 + k * 0.28, 7.78 + k * 0.28, W - 0.14, W, 'metal', 0xa0a5a9);

  // yellow end panel and strip windows
  caja(28.4, 30.2, 1.9, 5.85, W - 0.12, W, 'liso', AMARILLO);
  const vent = {vidrio: VID, marco: MARCO, nx: 4, ny: 2};
  ventana('frente', 31, 37.4, 2.7, 5.8, W, vent);
  ventana('frente', 38.6, 45.2, 2.7, 5.8, W, vent);
  ventana('frente', 46.5, 53.1, 2.7, 5.8, W, vent);

  // Exito sign under the canopy
  caja(53.7, 61.4, 1.9, 7.45, W - 0.2, W, 'liso', AMARILLO);
  aviso('frente', 54.3, 60.8, 3.9, 6.5, W - 0.22, 'éxito', {fondo: AMARILLO, tinta: 0x2b2a26});
  disco(57.4, 3.6, 0.32, W - 0.24, 0xd8432f);
  // Easy sign under the canopy
  caja(61.6, 68.2, 1.9, 7.45, W - 0.2, W, 'liso', ROJO);
  anillo(64.9, 5, 2.15, 0.2, W - 0.22, 0xf4eeee);
  aviso('frente', 63, 66.8, 4.6, 6.1, W - 0.25, 'easy', {fondo: ROJO, tinta: 0xf0c04a});
  aviso('frente', 63.7, 67.9, 2, 2.75, W - 0.25, 'easy.com.co', {fondo: ROJO, tinta: 0xffffff});

  // entrances and shopfront glazing
  const entrada = (a, b) => {
    ventana('frente', a, b, 2.9, 5.8, W, {vidrio: VID, marco: MARCO, nx: 5, ny: 2});
    ventana('frente', a, b, 0.1, 2.75, W - 0.1, {vidrio: 0x2a363d, marco: 0x9aa0a4, nx: 6, ny: 1});
    caja(a - 0.3, b + 0.3, 2.72, 2.92, W - 1.5, W, 'metal', GRIS);
  };
  entrada(70, 76.2);
  ventana('frente', 77.7, 84.1, 2.7, 5.8, W, vent);
  // blue advertising poster
  caja(85.4, 89.2, 2.6, 7, W - 0.2, W, 'liso', 0x2f86b8);
  pano('frente', 85.6, 89, 2.8, 4, W - 0.21, 'liso', 0xd9c9a0);
  aviso('frente', 85.7, 88.9, 5.2, 6.4, W - 0.22, 'éxito', {fondo: 0x2f86b8, tinta: 0xffffff});
  ventana('frente', 89.8, 92.2, 2.7, 5.8, W, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  entrada(93.4, 99.7);

  // canopy: slab, fascia, gutter, beams
  const Z0 = 8.4;
  caja(27.3, 101.8, 8.95, 9.2, Z0, 16, 'metal', 0x7d8388);
  caja(27.3, 101.8, 9.2, 9.4, Z0, Z0 + 0.35, 'metal', 0xb2b7bb);
  caja(27.3, 101.8, 8.72, 8.95, Z0 + 0.5, Z0 + 0.7, 'metal', OSCURO);
  caja(27.3, 101.8, 8.75, 8.95, 10.9, 11.1, 'metal', OSCURO);
  techo(27.3, 101.8, Z0 + 0.35, 16, 9.22, 'metal', TECHO);
  for (let x = 28.3; x < 101.7; x += 1.95) caja(x, x + 0.1, 8.7, 8.95, Z0 + 0.1, W, 'metal', 0x90969a);

  // white tubular columns with raking struts
  for (let i = 0; i < 10; i++) {
    const x = 30.2 + i * 7.8, c = 0xdadddf;
    caja(x - 0.14, x + 0.14, 0, 8.75, 9.3, 9.58, 'metal', c);
    caja(x - 0.3, x + 0.3, 0, 0.5, 9.14, 9.74, 'concreto', ZOCALO);
    caja(x - 0.12, x + 0.12, 8.45, 8.95, Z0 + 0.1, W, 'metal', c);
    cuad([x - 0.1, 4.6, 9.45], [x + 0.1, 4.6, 9.45], [x + 0.1, 8.6, 12.4], [x - 0.1, 8.6, 12.4], 'metal', c);
    cuad([x, 4.5, 9.45], [x, 4.8, 9.45], [x, 8.7, 12.4], [x, 8.4, 12.4], 'metal', c);
    if (i > 6 && i < 9) {
      cuad([x, 3.4, 9.42], [x + 0.25, 3.4, 9.42], [x + 2.4, 8.8, 9.42], [x + 2.15, 8.8, 9.42], 'metal', c);
    }
  }

  // ---------- LEFT REAR WING ----------
  const L = 51.7;
  caja(2.4, 28.2, 0, 0.8, L - 0.1, L, 'concreto', ZOCALO);
  ventana('frente', 15, 26.5, 3.4, 7.6, L, {vidrio: VID, marco: MARCO, nx: 6, ny: 2});
  ventana('frente', 17, 24.5, 0.1, 3, L - 0.1, {vidrio: 0x2a363d, marco: 0x9aa0a4, nx: 5, ny: 1});
  caja(16.5, 25, 3.02, 3.25, L - 0.1, L + 0.1, 'metal', GRIS);
  for (let x = 5; x < 15; x += 3.2) pano('frente', x, x + 0.06, 0.8, HW, L - 0.02, 'liso', JUNTA);
  caja(2.4, 28.2, HW - 0.15, HW, L - 0.1, L, 'metal', 0xbfc3c6);

  // ---------- SIDES ----------
  // left side of the canopy building
  for (let z = 17; z < 51; z += 4.5) pano('izq', z, z + 0.06, 0, HB, 28.18, 'liso', JUNTA);
  for (let i = 0; i < 4; i++) {
    const z = 18 + i * 8;
    ventana('izq', z, z + 5, 2.7, 5.8, 28.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
  // exposed left side of the big box
  for (let z = 4; z < 13; z += 4) pano('izq', z, z + 0.06, 0, H, 101.98, 'liso', JUNTA);
  // oblique left and right walls: panel joints
  for (let z = 58; z < 132; z += 6) {
    const f = q => 0.1 + 2.3 * (q - 51.7) / 81.2 - 0.02;
    cuad([f(z), 0, z], [f(z + 0.08), 0, z + 0.08], [f(z + 0.08), HW, z + 0.08], [f(z), HW, z], 'liso', JUNTA);
  }
  for (let z = 6; z < 145; z += 6) {
    const f = q => 183 + 3.4 * (q - 0.5) / 145 + 0.02;
    cuad([f(z), 0, z], [f(z + 0.08), 0, z + 0.08], [f(z + 0.08), H, z + 0.08], [f(z), H, z], 'liso', JUNTA);
  }

  // ---------- BACK ----------
  const B = 145.5;
  for (let x = 128; x < 185; x += 4.5) pano('fondo', x, x + 0.07, 0, H, B + 0.02, 'liso', JUNTA);
  for (let i = 0; i < 6; i++) {
    const x = 129 + i * 9;
    caja(x, x + 4, 0, 4.2, B, B + 0.08, 'metal', GRIS);
    for (let k = 1; k < 7; k++) pano('fondo', x, x + 4, k * 0.6, k * 0.6 + 0.05, B + 0.1, 'metal', OSCURO);
  }
  for (let i = 0; i < 7; i++) {
    const x = 51 + i * 9;
    ventana('fondo', x, x + 5, 4.2, 6, 140.3, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
    caja(x + 0.8, x + 4.2, 0, 3.4, 140.3, 140.38, 'metal', GRIS);
  }
  for (let i = 0; i < 3; i++) {
    const x = 6 + i * 13;
    ventana('fondo', x, x + 6, 4.5, 6.3, 132.9, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  }
}
