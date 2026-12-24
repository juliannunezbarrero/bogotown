// Building modelled: the grey stone-clad house with the planted terrace (centred between the marks in photos 1 and 2).
export const medidas = { ancho: 6, fondo: 10.5, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xaaa4a0, BANDA = 0xa39c93, BEIGE = 0xb5ab9c, BLANCO = 0xd3d3d0;
  const NEGRO = 0x17181a, LADR = 0xa65f42, MURO = 0xa49e92, TEJA = 0x4b4643;
  const F = -0.5; // front plane of the projecting upper floor

  // ---- Main volumes ----
  caja(0, 6, 0, 2.75, 0.2, 10.5, 'concreto', MURO);
  caja(0, 6, 2.75, 5.55, F, 10.5, 'liso', PIEDRA);
  caja(0, 6, 5.55, 5.85, F - 0.1, 10.5, 'concreto', BANDA);
  caja(0, 6, 2.7, 2.84, F - 0.04, 0.2, 'concreto', BANDA);

  // ---- Ground floor: piers, lintel and plinth ----
  caja(0, 0.85, 0, 2.75, 0, 0.2, 'liso', PIEDRA);
  caja(2.6, 2.9, 0, 2.75, 0, 0.2, 'liso', PIEDRA);
  caja(5.85, 6, 0, 2.75, 0, 0.2, 'liso', PIEDRA);
  caja(0.85, 2.6, 2.5, 2.75, 0, 0.2, 'liso', BEIGE);
  caja(2.9, 5.85, 2.5, 2.75, 0, 0.2, 'liso', BEIGE);
  caja(0.85, 2.6, 0, 0.33, -0.03, 0.2, 'concreto', BEIGE);

  // Stone cladding: staggered blocks in slightly different tones
  const tonos = [0x99949a, 0xb9b1a8, 0x918d94, 0xb2a69d];
  const libre = (a, b, y0, y1) =>
    !(y1 > 3.78 && y0 < 5.35 && ((b > 0.33 && a < 2.42) || (b > 3.45 && a < 5.75)));
  for (let r = 0; r < 22; r++) {
    const y = 2.88 + r * 0.12;
    for (let c = 0; c < 15; c++) {
      const h = (r * 7 + c * 11 + r * c * 3) % 10;
      if (h > 4) continue;
      const a = 0.03 + c * 0.39 + (r % 2) * 0.17;
      const b = Math.min(a + 0.35, 5.98);
      if (b - a < 0.08 || !libre(a, b, y, y + 0.1)) continue;
      pano('frente', a, b, y, y + 0.1, F - 0.006, 'liso', tonos[h % 4]);
    }
  }
  for (let r = 0; r < 21; r++) {
    const y = 0.08 + r * 0.12;
    if (r % 3 !== 1) pano('frente', 2.62 + (r % 2) * 0.1, 2.78 + (r % 2) * 0.1, y, y + 0.1, -0.006, 'liso', tonos[r % 4]);
    if (r % 4 !== 2) pano('frente', 0.03, 0.3, y, y + 0.1, -0.006, 'liso', tonos[(r + 1) % 4]);
  }

  // Narrow barred window with the meters, and gas box below
  ventana('frente', 0.36, 0.76, 1.05, 2.45, 0, {vidrio: 0x59605f, marco: NEGRO, grosor: 0.05, nx: 2, ny: 4});
  for (let i = 0; i < 3; i++) caja(0.47, 0.65, 1.2 + i * 0.4, 1.4 + i * 0.4, -0.05, 0, 'liso', 0xc4c5c0);
  caja(0.4, 0.74, 0.28, 0.7, -0.04, 0, 'metal', 0x3c4a43);
  pano('frente', 0.48, 0.66, 0.4, 0.58, -0.05, 'liso', 0x7c8a80);

  // Roller shutter
  caja(0.85, 2.6, 0.33, 2.5, 0.14, 0.2, 'metal', 0x1d1c20);
  for (let i = 0; i < 18; i++) {
    const y = 0.36 + i * 0.118;
    caja(0.9, 2.55, y, y + 0.075, 0.11, 0.14, 'metal', 0x2b2a2f);
  }
  caja(0.85, 0.91, 0.33, 2.5, 0.07, 0.14, 'metal', NEGRO);
  caja(2.54, 2.6, 0.33, 2.5, 0.07, 0.14, 'metal', NEGRO);

  // Garage door: four black leaves with glazed grids at the top
  caja(2.9, 5.85, 0, 2.5, 0.13, 0.2, 'metal', 0x151517);
  rejilla(2.92, 5.83, 0.05, 2.46, 4, 1, (a0, a1) => {
    caja(a0, a0 + 0.05, 0.05, 2.46, 0.07, 0.13, 'metal', 0x242427);
    caja(a1 - 0.05, a1, 0.05, 2.46, 0.07, 0.13, 'metal', 0x242427);
    caja(a0, a1, 1.58, 1.64, 0.08, 0.13, 'metal', 0x242427);
    ventana('frente', a0 + 0.08, a1 - 0.08, 1.7, 2.36, 0.13, {vidrio: 0x34383c, marco: NEGRO, grosor: 0.035, saliente: 0.04, nx: 4, ny: 3});
    for (let k = 0; k < 5; k++) {
      const x = a0 + 0.12 + k * (a1 - a0 - 0.26) / 4;
      caja(x, x + 0.025, 0.12, 1.55, 0.1, 0.13, 'metal', 0x2a2a2e);
    }
  });
  caja(4.28, 4.33, 1.02, 1.2, 0.03, 0.08, 'metal', 0xb8b8b4);
  // House number plate and doorbell
  pano('frente', 2.67, 2.83, 2.28, 2.4, -0.012, 'liso', 0x2c6b47);
  caja(2.71, 2.79, 1.45, 1.6, -0.025, 0, 'liso', 0xd8d6cf);

  // ---- Upper floor: black windows with striped blinds ----
  const vent = (a0, a1) => {
    const y0 = 3.88, y1 = 5.25, w = a1 - a0;
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0x7f868b, marco: NEGRO, grosor: 0.08, saliente: 0.08});
    for (let i = 0; i < 9; i++) {
      const y = y0 + 0.1 + i * 0.133;
      pano('frente', a0 + 0.08, a1 - 0.08, y, y + 0.085, F - 0.04, 'liso', 0xd2d4d4);
    }
    for (const t of [0.19, 0.81]) {
      const x = a0 + w * t;
      caja(x - 0.03, x + 0.03, y0, y1, F - 0.08, F, 'metal', NEGRO);
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.07, y0, F - 0.1, F, 'concreto', BANDA);
  };
  vent(0.42, 2.32);
  vent(3.55, 5.65);

  // ---- Terrace: pillars, railings and pots ----
  const T = 5.85;
  for (const [a, b] of [[0, 0.35], [2.7, 3.02], [5.68, 6]]) {
    caja(a, b, T, 6.75, F - 0.06, F + 0.26, 'liso', PIEDRA);
    caja(a, b, 6.75, 6.83, F - 0.1, F + 0.3, 'concreto', BANDA);
  }
  baranda('frente', 0.35, 2.7, T, F, {alto: 0.85, color: NEGRO, cada: 0.14});
  baranda('frente', 3.02, 5.68, T, F, {alto: 0.85, color: NEGRO, cada: 0.14});
  caja(0, 0.12, T, 6.75, F + 0.26, 6.5, 'liso', BLANCO);
  caja(5.88, 6, T, 6.75, F + 0.26, 3.6, 'liso', BLANCO);
  const matas = [
    [0.55, 0.6, 0x55703a, 0xd9b53a], [0.98, 0.35, 0x496535, 0xb93a2c],
    [1.5, 0.6, 0x6c8743, 0x7d9650], [2.3, 0.5, 0x4a6b38, 0x5d7c42],
    [3.45, 0.7, 0x55703f, 0xc9786a], [3.85, 0.3, 0x5a6d3a, 0xc8322a],
    [4.6, 0.35, 0x587542, 0x6d8a4c], [5.3, 0.45, 0x4d6a38, 0xc9524a]
  ];
  for (const [x, h, verde, flor] of matas) {
    caja(x - 0.13, x + 0.13, T, T + 0.26, -0.15, 0.11, 'liso', 0x8c4b35);
    caja(x - 0.17, x + 0.17, T + 0.26, T + 0.26 + h * 0.65, -0.19, 0.15, 'liso', verde);
    caja(x - 0.11, x + 0.13, T + 0.26 + h * 0.65, T + 0.26 + h, -0.13, 0.09, 'liso', flor);
  }

  // ---- Set-back third level (right side) ----
  caja(2.4, 6, T, 7.95, 3.6, 10.5, 'liso', 0xb9b2a2);
  caja(2.3, 6, 7.95, 8.07, 3.4, 10.5, 'concreto', 0x8f8a80);
  ventana('frente', 3.7, 5.4, 6.75, 7.65, 3.6, {vidrio: 0x5c676c, marco: 0xd0d0cb, nx: 3});
  caja(2.65, 3.4, T, 7.75, 3.55, 3.6, 'metal', 0x4b4d4c);

  // ---- Rear left tower: white below, exposed brick top, shed roof ----
  caja(0, 2.4, T, 8.3, 6.5, 10.5, 'liso', BLANCO);
  caja(0, 2.4, 8.3, 9.9, 6.5, 10.5, 'ladrillo', LADR);
  pano('der', 6.5, 10.5, 8.3, 9.75, 2.41, 'liso', BLANCO);
  ventana('frente', 0.7, 1.7, 8.75, 9.6, 6.5, {vidrio: 0x2c2e30, marco: 0x5a3d30, nx: 2});
  // Brick wedge under the roof
  cuad([0, 9.9, 6.5], [2.4, 9.9, 6.5], [2.4, 10.45, 6.5], [0, 9.95, 6.5], 'ladrillo', LADR);
  cuad([0, 9.9, 10.5], [2.4, 9.9, 10.5], [2.4, 10.45, 10.5], [0, 9.95, 10.5], 'ladrillo', LADR);
  cuad([2.4, 9.9, 6.5], [2.4, 9.9, 10.5], [2.4, 10.45, 10.5], [2.4, 10.45, 6.5], 'ladrillo', LADR);
  // Corrugated roof with overhang
  cuad([0, 9.96, 6.25], [2.6, 10.5, 6.25], [2.6, 10.5, 10.5], [0, 9.96, 10.5], 'metal', TEJA);
  cuad([0, 9.88, 6.25], [2.6, 10.42, 6.25], [2.6, 10.5, 6.25], [0, 9.96, 6.25], 'metal', 0x37322f);
  cuad([2.6, 10.42, 6.25], [2.6, 10.42, 10.5], [2.6, 10.5, 10.5], [2.6, 10.5, 6.25], 'metal', 0x37322f);
  for (let i = 0; i < 14; i++) {
    const z = 6.3 + i * 0.3;
    cuad([0, 9.985, z], [2.6, 10.525, z], [2.6, 10.525, z + 0.1], [0, 9.985, z + 0.1], 'metal', 0x5d5752);
  }

  // ---- Rear facade ----
  for (const y of [3.75, 6.6]) {
    ventana('fondo', 0.6, 1.9, y, y + 1.1, 10.5, {vidrio: 0x59656b, marco: 0xc9c9c4, nx: 2});
    ventana('fondo', 3.5, 5.2, y, y + 1.1, 10.5, {vidrio: 0x59656b, marco: 0xc9c9c4, nx: 3});
  }
  ventana('fondo', 3.5, 5.2, 1.0, 2.1, 10.5, {vidrio: 0x59656b, marco: 0xc9c9c4, nx: 3});
  pano('fondo', 0.9, 1.8, 0, 2.1, 10.5 - 0.0, 'metal', 0x4a4c4b);

  // ---- Low roof upstand on the right-hand block ----
  caja(5.88, 6, 8.07, 8.3, 3.6, 10.5, 'concreto', MURO);
  caja(2.4, 5.88, 8.07, 8.3, 10.38, 10.5, 'concreto', MURO);
}
