export const medidas = { ancho: 9.1, fondo: 8.2, alto: 12.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd6d7d6, W2 = 0xc6c8c8, BR = 0xa8603f, CEM = 0x9c968c;
  const DARK = 0x2b2c2e, ROOF = 0x4a4744, WOOD = 0x5b4036, GL = 0x3c474e, BAR = 0x24272a;

  // L-shaped storey following the notch at the rear left of the lot
  function planta(xr, y0, y1, zf, mat, col){
    caja(1.5, xr, y0, y1, zf, 8.05, mat, col);
    caja(0, 1.5, y0, y1, zf, 4.5, mat, col);
  }

  // ---------- GROUND FLOOR (recessed, gated entrance) ----------
  planta(5.2, 0, 3.0, 1.9, 'liso', W2);
  caja(0, 5.2, 2.55, 3.0, 0.6, 1.9, 'liso', W);
  caja(4.7, 5.2, 0, 2.55, 0.6, 1.9, 'liso', W);
  caja(0, 0.2, 0, 2.55, 0.6, 1.9, 'liso', W);
  caja(0.2, 4.7, 0, 0.15, 0.55, 1.9, 'concreto', 0x8d8a84);
  pano('frente', 0.2, 4.7, 0.15, 2.55, 1.88, 'liso', 0x55534f);
  ventana('frente', 0.45, 2.0, 0.95, 2.3, 1.86, {vidrio: GL, marco: BAR, nx: 3, ny: 1});
  caja(2.3, 3.2, 0.15, 2.3, 1.82, 1.9, 'metal', 0x3a3532);
  ventana('frente', 3.45, 4.5, 0.5, 2.3, 1.86, {vidrio: GL, marco: BAR, nx: 2, ny: 2});

  // Entrance grilles, open in the middle
  function reja(a0, a1, y0, y1, z, n){
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0 - 0.03) * i / n;
      caja(x, x + 0.03, y0, y1, z, z + 0.03, 'metal', BAR);
    }
    const m = Math.max(2, Math.round((y1 - y0) / 0.6));
    for (let j = 0; j <= m; j++){
      const y = y0 + (y1 - y0 - 0.04) * j / m;
      caja(a0, a1, y, y + 0.04, z - 0.005, z + 0.035, 'metal', BAR);
    }
  }
  reja(0.2, 1.05, 0.15, 2.55, 0.68, 7);
  reja(1.05, 3.1, 2.15, 2.55, 0.68, 15);
  reja(3.1, 4.7, 0.15, 2.55, 0.68, 12);

  // ---------- SECOND FLOOR ----------
  planta(5.8, 3.0, 5.8, 0.4, 'liso', W);
  // Pale horizontal siding below the large window
  caja(0.05, 4.2, 3.05, 4.0, 0.35, 0.4, 'liso', 0xc3c9cc);
  for (let i = 0; i < 7; i++){
    const y = 3.12 + i * 0.125;
    caja(0.05, 4.2, y, y + 0.025, 0.335, 0.36, 'liso', 0x9da5aa);
  }
  aviso('frente', 0.3, 3.7, 4.01, 4.2, 0.385, 'EMPLAZAMIENTO', {fondo: 0xd6d7d6, tinta: 0x25282b});
  ventana('frente', 0.4, 4.1, 4.23, 5.6, 0.4, {vidrio: 0x59636a, marco: 0x50575b, nx: 5, ny: 2});
  caja(0.3, 4.2, 4.17, 4.23, 0.3, 0.4, 'liso', W2);
  aviso('frente', 4.65, 5.35, 3.72, 4.02, 0.37, 'SE VENDE', {fondo: 0x3f7465, tinta: 0xe8eee8});

  // ---------- THIRD FLOOR (projects at front and right) ----------
  planta(6.3, 5.8, 8.1, 0, 'liso', W);
  ventana('frente', 0.15, 2.4, 6.85, 8.0, 0, {vidrio: GL, marco: WOOD, nx: 3, ny: 1, grosor: 0.09});
  ventana('frente', 2.7, 5.0, 6.85, 8.0, 0, {vidrio: 0x5a4548, marco: WOOD, nx: 3, ny: 1, grosor: 0.09});
  caja(0.08, 5.08, 6.78, 6.85, -0.08, 0, 'liso', W2);

  // ---------- TOP FLOOR ----------
  planta(6.3, 8.1, 10.42, 0, 'liso', W);
  caja(0, 6.32, 8.06, 8.16, -0.06, 0, 'liso', W2);
  caja(6.3, 6.35, 8.06, 8.16, 0, 8.05, 'liso', W2);
  // Openings, posts and exposed brick on the front
  ventana('frente', 0.1, 1.05, 9.2, 10.3, 0, {vidrio: 0x4a555b, marco: 0x777c7e, nx: 2, ny: 1});
  ventana('frente', 4.95, 5.85, 9.25, 10.3, 0, {vidrio: DARK, marco: WOOD, nx: 2, ny: 1});
  pano('frente', 5.92, 6.3, 9.15, 10.42, -0.015, 'ladrillo', BR);
  caja(1.2, 1.26, 9.1, 10.42, -0.06, 0, 'metal', 0x55585a);
  caja(3.6, 3.68, 8.9, 10.42, -0.05, 0, 'liso', 0x77736c);
  aviso('frente', 4.9, 5.6, 8.5, 9.0, -0.03, 'SE ARRIENDA', {fondo: 0x4d86bd, tinta: 0xffffff});

  // ---------- RIGHT SIDE ----------
  pano('der', 0.12, 8.05, 9.1, 10.42, 6.315, 'ladrillo', BR);
  pano('der', 0.12, 8.05, 8.16, 9.1, 6.315, 'concreto', CEM);
  ventana('der', 4.7, 5.4, 9.3, 9.9, 6.32, {vidrio: DARK, marco: 0x5d5148});
  ventana('der', 2.2, 5.4, 6.65, 7.9, 6.3, {vidrio: 0x55565a, marco: WOOD, nx: 4, ny: 1});
  caja(6.3, 6.38, 6.58, 6.65, 2.1, 5.5, 'liso', W2);
  ventana('der', 0.75, 3.6, 4.1, 5.5, 5.8, {vidrio: 0x493f50, marco: 0x4b403d, nx: 3, ny: 1});
  caja(5.8, 5.88, 4.03, 4.1, 0.65, 3.7, 'liso', W2);

  // ---------- BACK (inferred) ----------
  for (let f = 0; f < 3; f++){
    const y = [4.2, 6.8, 9.05][f];
    ventana('fondo', 2.2, 3.5, y, y + 1.05, 8.05, {vidrio: GL, marco: WOOD, nx: 2, ny: 1});
    ventana('fondo', 4.3, 5.2, y, y + 1.05, 8.05, {vidrio: GL, marco: WOOD, nx: 2, ny: 1});
  }

  // ---------- CORRUGATED MAIN ROOF ----------
  caja(1.5, 6.5, 10.42, 10.5, -0.35, 8.15, 'metal', ROOF);
  caja(0, 1.5, 10.42, 10.5, -0.35, 4.6, 'metal', ROOF);
  for (let i = 0; i < 26; i++){
    const x = 0.04 + i * 0.25;
    caja(x, x + 0.11, 10.49, 10.55, -0.38, x < 1.45 ? 4.6 : 8.15, 'metal', i % 4 === 1 ? 0x625a52 : 0x504c48);
  }

  // ---------- REAR ROOFTOP ROOM ----------
  caja(2.2, 6.25, 10.5, 11.2, 4.6, 8.0, 'ladrillo', BR);
  caja(2.3, 6.15, 11.2, 11.9, 4.7, 7.9, 'liso', DARK);
  for (let i = 0; i < 4; i++){
    const z = 4.6 + i * 1.09;
    caja(6.12, 6.24, 11.2, 11.9, z, z + 0.12, 'liso', 0x6b625a);
  }
  ventana('frente', 2.7, 5.8, 11.22, 11.82, 4.7, {vidrio: GL, marco: 0x5d5a55, nx: 4, ny: 1});
  caja(2.0, 6.5, 11.9, 11.98, 4.3, 8.15, 'metal', ROOF);
  for (let i = 0; i < 15; i++){
    const x = 2.05 + i * 0.3;
    caja(x, x + 0.12, 11.97, 12.03, 4.28, 8.15, 'metal', 0x55504c);
  }

  // ---------- SINGLE-STOREY SHOP ON THE RIGHT ----------
  const X = 8.25, Z0 = 0.7, Z1 = 7.95;
  caja(5.2, X, 0, 2.45, Z0, Z1, 'liso', 0x38332f);
  caja(5.2, X + 0.06, 0, 0.4, Z0 - 0.06, Z1, 'concreto', 0x59483f);
  cuad([5.2, 2.45, Z0], [X, 2.45, Z0], [X, 2.52, Z0], [5.2, 2.93, Z0], 'liso', 0x4b443e);
  cuad([5.2, 2.45, Z1], [X, 2.45, Z1], [X, 2.52, Z1], [5.2, 2.93, Z1], 'liso', 0x4b443e);
  cuad([5.2, 2.95, 0.5], [8.45, 2.5, 0.5], [8.45, 2.5, 8.1], [5.2, 2.95, 8.1], 'metal', 0x5a5550);
  caja(X, 8.45, 2.42, 2.5, 0.5, 8.1, 'metal', 0x3b3835);
  for (let i = 0; i < 24; i++){
    const z = 0.55 + i * 0.32;
    cuad([5.2, 2.97, z], [8.45, 2.52, z], [8.45, 2.52, z + 0.12], [5.2, 2.97, z + 0.12], 'metal', 0x706a63);
  }
  // Glazed bays facing right, behind security bars
  const bays = [[0.9, 3.0], [3.2, 4.2], [4.4, 6.0], [6.2, 7.8]];
  for (const b of bays){
    ventana('der', b[0], b[1], 0.5, 1.95, X, {vidrio: 0x353a3b, marco: BAR, nx: 2, ny: 1});
  }
  for (let i = 0; i <= 42; i++){
    const z = 0.78 + i * 0.168;
    caja(X, X + 0.09, 0.4, 2.42, z, z + 0.025, 'metal', BAR);
  }
  for (let j = 0; j < 5; j++){
    const y = 0.42 + j * 0.42;
    caja(X, X + 0.1, y, y + 0.035, Z0, Z1, 'metal', BAR);
  }
  caja(X, X + 0.12, 1.88, 2.44, 3.3, 6.5, 'liso', 0x4a4438);
  aviso('der', 3.35, 6.45, 1.91, 2.41, X + 0.135, 'Mostruo', {fondo: 0x37332c, tinta: 0xe8cf45});
  // Shop end facing the main street
  ventana('frente', 5.5, 7.95, 0.5, 2.25, Z0, {vidrio: 0x353a3b, marco: BAR, nx: 3, ny: 2});
  for (let i = 0; i <= 16; i++){
    const x = 5.3 + i * 0.178;
    caja(x, x + 0.025, 0.4, 2.45, Z0 - 0.09, Z0, 'metal', BAR);
  }
}
