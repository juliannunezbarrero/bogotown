export const medidas = { ancho: 20.1, fondo: 8.0, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x1f4eac, AZO = 0x183c8a, AZC = 0x4472c0, BL = 0xd9dad6, NEG = 0x17181b;
  const GRIS = 0x8f8c86, TEJA = 0x55565a, LAD = 0xa65f42, VID = 0x39434c;

  // corrugated sheet: alternating strips running along the depth
  function lamina(x0, x1, z0, z1, yA, yB, zB0, zB1, c1, c2, paso){
    // yA(z0) and yB(z1) are functions of x
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    for (let i = 0; i < n; i++){
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      cuad([a, yA(a), z0], [b, yA(b), z0], [b, yB(b), z1], [a, yB(a), z1], 'metal', i % 2 ? c1 : c2);
    }
  }
  // vertical security bars, attached to the frame of a window
  function rejas(a0, a1, y0, y1, p, n, color){
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.07, p, 'metal', color);
    }
    for (let j = 1; j < 4; j++){
      const y = y0 + (y1 - y0) * j / 4;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.06, p, 'metal', color);
    }
  }

  // ---------- 1. LEFT BLUE WING (door) ----------
  const zi = 1.4;
  caja(0.4, 2.9, 0, 5.0, zi + 0.3, 8.0, 'liso', AZ);
  caja(0.4, 0.55, 0, 5.0, zi, zi + 0.3, 'liso', AZ);
  caja(1.65, 2.9, 0, 5.0, zi, zi + 0.3, 'liso', AZ);
  caja(0.55, 1.65, 2.15, 5.0, zi, zi + 0.3, 'liso', AZ);
  // recessed ribbed door
  caja(0.6, 1.6, 0, 2.12, zi + 0.22, zi + 0.3, 'metal', 0x8b7a5c);
  for (let i = 1; i < 8; i++){
    const x = 0.6 + i * 0.125;
    caja(x - 0.012, x + 0.012, 0.05, 2.08, zi + 0.2, zi + 0.22, 'metal', 0x6d5f47);
  }
  caja(1.45, 1.52, 1.0, 1.12, zi + 0.17, zi + 0.22, 'metal', 0x3a342a);
  caja(0.5, 1.7, 2.12, 2.18, zi - 0.08, zi, 'liso', AZO);
  caja(0.72, 1.5, 2.18, 2.46, zi - 0.04, zi, 'liso', NEG);
  aviso('frente', 0.74, 1.48, 2.2, 2.44, zi - 0.05, 'AK 9 160-70 IN1', {fondo: 0x17181b, tinta: 0xf0f0ea});
  // meters and white boxes
  caja(1.93, 2.22, 0.75, 1.95, zi - 0.08, zi, 'metal', 0x6f7274);
  for (let i = 0; i < 3; i++){
    pano('frente', 1.98, 2.17, 0.84 + i * 0.37, 1.1 + i * 0.37, zi - 0.09, 'liso', i % 2 ? 0xb9bab5 : 0x25282b);
  }
  caja(2.4, 2.78, 0.78, 1.12, zi - 0.06, zi, 'liso', 0xe4e4df);
  caja(2.4, 2.78, 0.34, 0.72, zi - 0.06, zi, 'liso', 0xcfcfca);
  rejas(2.4, 2.78, 0.34, 0.72, zi - 0.04, 4, 0xf0f0ee);
  // wide upper window with grille and curtains
  ventana('frente', 0.46, 2.66, 3.42, 4.5, zi, {vidrio: 0x5b6266, marco: BL, nx: 5, ny: 1, grosor: 0.06});
  pano('frente', 0.98, 2.12, 3.5, 4.42, zi - 0.03, 'liso', 0xa9a398);
  for (let i = 0; i < 7; i++){
    pano('frente', 1.02 + i * 0.16, 1.07 + i * 0.16, 3.5, 4.42, zi - 0.035, 'liso', 0x8b867c);
  }
  rejas(0.5, 2.62, 3.46, 4.46, zi, 14, 0xe6e6e2);

  // ---------- 2. SET-BACK BLUE STRETCH (Decor Muebles) ----------
  const zr = 3.6;
  caja(2.9, 5.7, 0, 5.0, zr, 8.0, 'liso', AZ);
  caja(2.93, 5.5, 2.68, 3.72, zr - 0.08, zr, 'metal', 0xc9c8bd);
  aviso('frente', 2.96, 5.47, 2.71, 3.69, zr - 0.09, 'Decor Muebles', {fondo: 0xc6c8bd, tinta: 0xa8842e});
  pano('frente', 2.98, 3.45, 2.98, 3.66, zr - 0.1, 'liso', 0x4c4036);
  pano('frente', 3.08, 3.35, 3.05, 3.5, zr - 0.105, 'liso', 0xd8d4ca);
  pano('frente', 4.92, 5.42, 3.38, 3.63, zr - 0.1, 'liso', 0xc0472c);
  pano('frente', 4.95, 5.14, 3.12, 3.3, zr - 0.1, 'liso', 0xc0472c);
  pano('frente', 5.2, 5.4, 3.12, 3.3, zr - 0.1, 'liso', 0xc0472c);
  aviso('frente', 2.98, 5.45, 2.73, 2.95, zr - 0.105, 'TAPIZAR Y TAPICERIA', {fondo: 0xc9b545, tinta: 0x2b4f8f});
  ventana('frente', 4.25, 4.9, 3.9, 4.32, zr, {vidrio: 0x2a3036, marco: BL, nx: 2, ny: 1, grosor: 0.05});
  ventana('frente', 4.4, 5.45, 1.6, 2.28, zr, {vidrio: 0x3a3a34, marco: 0xe8e8e4, nx: 1, ny: 1, grosor: 0.1});
  rejas(4.5, 5.35, 1.7, 2.18, zr, 8, 0xc9c3ae);
  // cameras and conduit
  caja(3.72, 3.75, 4.2, 5.0, zr - 0.03, zr, 'liso', BL);
  caja(3.66, 3.82, 4.08, 4.22, zr - 0.08, zr, 'liso', 0xe8e8e8);
  caja(3.15, 3.35, 4.1, 4.2, zr - 0.22, zr, 'liso', 0xdededc);
  // peeling patches
  pano('frente', 3.75, 4.05, 2.2, 2.5, zr - 0.01, 'concreto', 0x8a7a5c);
  pano('frente', 5.1, 5.3, 4.35, 4.62, zr - 0.01, 'concreto', 0x6f7580);
  pano('frente', 2.72, 2.86, 2.95, 3.15, zi - 0.01, 'concreto', 0x8a7a5c);

  // eaves and corrugated roof over both stretches
  caja(0.4, 2.95, 5.0, 5.08, zi - 0.25, 3.7, 'metal', 0x2c2d31);
  caja(2.9, 5.7, 5.0, 5.08, zr - 0.25, 8.0, 'metal', 0x2c2d31);
  caja(0.4, 2.9, 5.0, 5.08, 3.7, 8.0, 'metal', 0x2c2d31);
  lamina(0.4, 2.95, zi - 0.25, 3.8, () => 5.1, () => 5.3, 0, 0, TEJA, 0x7a7672, 0.16);
  lamina(2.95, 5.7, zr - 0.25, 3.8, () => 5.1, () => 5.3, 0, 0, TEJA, 0x7a7672, 0.16);
  // roof terrace: low wall, posts, white beam, sheet canopy
  caja(0.45, 6.1, 5.05, 5.32, 3.8, 3.92, 'concreto', 0xa9a294);
  caja(0.45, 0.57, 5.05, 6.05, 3.8, 7.9, 'concreto', 0x9b8f7d);
  caja(0.57, 6.0, 5.05, 5.95, 7.78, 7.9, 'ladrillo', LAD);
  [1.9, 3.3, 4.7, 6.0].forEach((x, i) => {
    caja(x - 0.05, x + 0.05, 5.05, 6.02, 3.82, 3.92, 'liso', i === 3 ? AZ : 0x6d5a47);
    caja(x - 0.05, x + 0.05, 5.05, 6.02, 7.7, 7.8, 'liso', 0x6d5a47);
  });
  baranda('frente', 0.57, 6.0, 5.32, 3.85, {alto: 0.35, color: 0xc7ccd0, cada: 0.45});
  caja(0.45, 6.2, 6.0, 6.12, 3.7, 3.82, 'liso', 0xe2e0d6);
  caja(0.45, 0.55, 6.0, 6.1, 3.8, 7.9, 'liso', 0xcfcac0);
  caja(6.1, 6.2, 6.0, 6.1, 3.8, 7.9, 'liso', 0xcfcac0);
  lamina(0.45, 6.2, 3.7, 7.95, () => 6.13, () => 6.28, 0, 0, 0x6a6b6d, 0x89857d, 0.23);
  // planters and water tanks on the terrace
  for (let i = 0; i < 6; i++){
    caja(0.8 + i * 0.6, 1.15 + i * 0.6, 5.05, 5.45 + (i % 3) * 0.08, 4.1, 4.45, 'liso', i % 2 ? 0x34502c : 0x496638);
  }
  caja(4.85, 5.25, 5.05, 5.7, 4.3, 4.7, 'liso', 0x25282b);
  caja(5.35, 5.75, 5.05, 5.7, 4.3, 4.7, 'liso', 0x25282b);

  // ---------- 3. GABLED BLUE BLOCK ----------
  const zf = 0.1, yc = x => 5.6 - (x - 7.5) * (0.9 / 5.1);
  caja(5.7, 12.6, 0, 4.68, zf, 8.0, 'liso', AZ);
  caja(5.7, 7.5, 4.68, 5.1, zf, 8.0, 'liso', AZ);
  cuad([7.5, 4.68, zf], [10.1, 4.68, zf], [10.1, yc(10.1), zf], [7.5, 5.6, zf], 'liso', AZ);
  cuad([10.1, 4.68, zf], [12.6, 4.68, zf], [12.6, yc(12.6), zf], [10.1, yc(10.1), zf], 'liso', AZC);
  cuad([7.5, 4.68, 8], [12.6, 4.68, 8], [12.6, yc(12.6), 8], [7.5, 5.6, 8], 'liso', 0x8d8b86);
  cuad([7.5, 5.1, zf], [7.5, 5.1, 8], [7.5, 5.6, 8], [7.5, 5.6, zf], 'liso', AZ);
  lamina(7.5, 12.6, zf, 8.0, yc, yc, 0, 0, 0x77746f, 0x8d8982, 0.3);
  // dark coping along the sloping top
  cuad([7.45, 5.64, zf - 0.05], [12.65, 4.73, zf - 0.05], [12.65, 4.65, zf - 0.05], [7.45, 5.56, zf - 0.05], 'metal', 0x4a4a4c);
  cuad([7.45, 5.64, zf - 0.05], [12.65, 4.73, zf - 0.05], [12.65, 4.73, zf + 0.15], [7.45, 5.64, zf + 0.15], 'metal', 0x5d5b58);
  // tiled eave on the left part
  caja(5.65, 7.6, 5.1, 5.16, zf - 0.25, 8.0, 'metal', 0x2c2d31);
  lamina(5.65, 7.6, zf - 0.25, 3.7, () => 5.18, () => 5.36, 0, 0, TEJA, 0x8a857d, 0.16);
  // two-tone paint
  pano('frente', 10.1, 12.6, 2.75, 4.68, zf - 0.01, 'liso', AZC);
  pano('frente', 9.6, 12.6, 2.75, 4.1, zf - 0.013, 'liso', 0x2a56ad);
  pano('frente', 5.7, 12.6, 0, 2.75, zf - 0.01, 'liso', AZO);
  // peeling white paint
  pano('frente', 12.15, 12.4, 1.95, 2.3, zf - 0.02, 'liso', 0xc9cfd8);
  pano('frente', 12.25, 12.5, 1.55, 1.78, zf - 0.02, 'liso', 0xc9cfd8);
  // rain pipe
  caja(5.76, 5.86, 0, 4.6, zf - 0.11, zf, 'liso', 0x2f5fbd);
  caja(5.76, 6.4, 4.6, 4.7, zf - 0.11, zf, 'liso', 0xc9b27a);
  caja(6.3, 6.4, 4.7, 5.1, zf - 0.11, zf, 'liso', 0xc9b27a);
  // upper windows
  ventana('frente', 6.35, 7.8, 2.85, 4.3, zf, {vidrio: 0x59595a, marco: 0x4a443c, nx: 3, ny: 2, grosor: 0.06});
  pano('frente', 7.1, 7.7, 2.95, 4.2, zf - 0.03, 'liso', 0x9d9890);
  rejas(6.4, 7.75, 2.9, 4.25, zf, 9, 0x3a3631);
  aviso('frente', 6.6, 7.0, 3.35, 3.65, zf - 0.09, 'SE ARRIENDA', {fondo: 0xe6dede, tinta: 0xb03040});
  ventana('frente', 9.75, 10.9, 2.9, 4.35, zf, {vidrio: 0x66645f, marco: 0x4a443c, nx: 3, ny: 2, grosor: 0.06});
  rejas(9.8, 10.85, 2.95, 4.3, zf, 8, 0x3a3631);
  // vertical banner
  const ban = [['REPARACION', 0xd6cf3a], ['MUEBLES', 0xe8e04a], ['TAPIZADO', 0xd85a4a], ['TELAS Y', 0xe8e04a], ['CUEROS', 0xe8e04a], ['PINTURA', 0xd85a4a]];
  caja(8.28, 9.2, 3.02, 4.62, zf - 0.04, zf, 'liso', 0x4fa3a5);
  ban.forEach((t, i) => {
    aviso('frente', 8.31, 9.17, 4.34 - i * 0.26, 4.59 - i * 0.26, zf - 0.05, t[0], {fondo: 0x4fa3a5, tinta: t[1]});
  });
  // shop entrance (dark opening, with frame) and grilled window
  pano('frente', 8.0, 9.25, 0, 2.15, zf - 0.02, 'liso', 0x121316);
  caja(7.92, 8.0, 0, 2.2, zf - 0.06, zf, 'metal', 0x2a2c30);
  caja(9.25, 9.33, 0, 2.2, zf - 0.06, zf, 'metal', 0x2a2c30);
  caja(9.0, 9.25, 0, 2.15, zf - 0.05, zf, 'metal', 0x4b5058);
  ventana('frente', 10.35, 11.9, 0.95, 2.15, zf, {vidrio: 0x4b4a42, marco: 0xdcdcd6, nx: 2, ny: 1, grosor: 0.09});
  rejas(10.44, 11.81, 1.04, 2.06, zf, 11, 0xb5ad95);
  // blue canvas awning
  const T1 = 0x2468c8, T2 = 0x1d5ab4;
  for (let i = 0; i < 6; i++){
    const a = 6.7 + i * 0.7, b = a + 0.7;
    cuad([a, 2.76, zf], [b, 2.76, zf], [b, 2.14, -0.9], [a, 2.14, -0.9], 'liso', i % 2 ? T1 : 0x2263c0);
    cuad([a, 2.14, -0.9], [b, 2.14, -0.9], [b, 1.86, -0.9], [a, 1.86, -0.9], 'liso', i % 2 ? T2 : 0x1f5fbc);
  }
  [6.7, 10.9].forEach(x => {
    cuad([x, 2.76, zf], [x, 2.14, -0.9], [x, 1.86, -0.9], [x, 2.1, zf], 'liso', T2);
  });
  caja(6.7, 10.9, 2.72, 2.79, zf - 0.06, zf, 'metal', 0x9aa0a6);

  // ---------- 4. SINGLE-STOREY SHOPS ON THE RIGHT ----------
  const H = 3.6;
  // Venebike: genuinely recessed opening
  caja(12.6, 15.1, 0, H, 1.1, 8.0, 'concreto', GRIS);
  caja(12.6, 15.1, 2.5, H, zf, 1.1, 'concreto', 0x9c9a92);
  caja(12.6, 12.78, 0, 2.5, zf, 1.1, 'liso', 0x2c6f8f);
  caja(14.95, 15.1, 0, 2.5, zf, 1.1, 'liso', 0x8fa7ae);
  pano('frente', 12.78, 14.95, 0, 2.5, 1.08, 'liso', 0x1a1b1e);
  // shelves with bicycle parts
  for (let j = 0; j < 3; j++){
    caja(12.78, 14.95, 0.7 + j * 0.6, 0.74 + j * 0.6, 0.85, 1.1, 'metal', 0x565b60);
    for (let i = 0; i < 5; i++){
      caja(12.95 + i * 0.4, 13.15 + i * 0.4, 0.74 + j * 0.6, 1.0 + j * 0.6, 0.9, 1.08, 'liso', [0x7a2f2a, 0x2f5d86, 0x8c8c88, 0x333639][(i + j) % 4]);
    }
  }
  // turquoise grille on the right half
  for (let i = 0; i <= 4; i++){
    caja(14.0 + i * 0.235, 14.03 + i * 0.235, 0, 1.25, 0.2, 0.24, 'metal', 0x3f8fae);
  }
  for (let j = 0; j < 4; j++){
    caja(14.0, 14.96, 0.02 + j * 0.4, 0.05 + j * 0.4, 0.2, 0.24, 'metal', 0x3f8fae);
  }
  caja(12.68, 15.1, 2.55, 3.5, zf - 0.1, zf, 'metal', 0x2f8f93);
  aviso('frente', 12.7, 15.08, 2.95, 3.48, zf - 0.11, 'VENEBIKE', {fondo: 0x2f9297, tinta: 0xe9d94a});
  aviso('frente', 12.7, 15.08, 2.57, 2.93, zf - 0.11, 'REPUESTOS Y MANTENIMIENTO', {fondo: 0x2a7f88, tinta: 0xf0f0ea});

  // shutter shop and tiled wall
  caja(15.1, 19.8, 0, H, zf + 0.2, 8.0, 'concreto', 0xa39f97);
  caja(15.1, 15.5, 0, H, zf, zf + 0.2, 'concreto', 0xb8b3a8);
  caja(15.5, 17.6, 2.45, H, zf, zf + 0.2, 'concreto', 0xa39f97);
  caja(17.6, 19.8, 0, H, zf, zf + 0.2, 'concreto', 0xa39f97);
  caja(19.8, 20.04, 0, 3.45, zf, 0.7, 'concreto', 0x9a968e);
  // roll-up shutter, recessed
  for (let j = 0; j < 14; j++){
    pano('frente', 15.5, 17.6, j * 0.175, (j + 1) * 0.175, zf + 0.19, 'metal', j % 2 ? 0x4b4d50 : 0x5a5c5f);
  }
  // graffiti on the shutter
  const G = 0xd5d7d8;
  [[15.75, 16.3, 1.85, 2.0], [15.75, 15.9, 1.1, 2.0], [15.75, 16.3, 1.05, 1.2], [16.15, 16.3, 0.6, 1.2],
   [15.85, 16.3, 0.45, 0.6], [16.45, 16.6, 0.5, 2.1], [16.6, 17.0, 1.95, 2.1], [16.9, 17.05, 1.3, 2.1],
   [16.6, 17.2, 1.2, 1.35], [17.15, 17.3, 0.6, 1.8], [16.6, 17.2, 0.45, 0.6]].forEach(g => {
    pano('frente', g[0], g[1], g[2], g[3], zf + 0.175, 'liso', G);
  });
  // stickers on the pillar
  pano('frente', 15.2, 15.4, 1.95, 2.15, zf - 0.01, 'liso', 0xc0402f);
  pano('frente', 15.2, 15.4, 1.65, 1.85, zf - 0.01, 'liso', 0xe6e6e2);
  // striped stone tiles
  const claro = [0xa59c92, 0x9b9389, 0xaea59b], osc = [0x4a3f3b, 0x54484a, 0x3f3836];
  for (let j = 0; j < 7; j++){
    for (let i = 0; i < 4; i++){
      const a = 17.65 + i * 0.59;
      pano('frente', a, a + 0.575, j * 0.34 + 0.01, j * 0.34 + 0.335, zf - 0.015, 'liso', (j % 2 ? osc : claro)[(i + j) % 3]);
    }
  }
  // large signs above
  caja(15.15, 17.4, 2.45, 4.0, zf - 0.12, zf, 'metal', 0x2a2c30);
  pano('frente', 15.2, 16.35, 2.75, 3.95, zf - 0.13, 'liso', 0xb9bdb8);
  pano('frente', 15.3, 16.2, 2.85, 3.25, zf - 0.135, 'liso', 0x6d6a60);
  pano('frente', 15.35, 15.8, 3.4, 3.85, zf - 0.135, 'liso', 0xdfe5e6);
  aviso('frente', 16.35, 17.36, 3.3, 3.95, zf - 0.13, 'COCINAS', {fondo: 0x25272c, tinta: 0xe8e8e4});
  aviso('frente', 16.35, 17.36, 2.75, 3.3, zf - 0.13, 'CLOSETS', {fondo: 0x25272c, tinta: 0xc9ccd2});
  aviso('frente', 15.2, 17.36, 2.49, 2.75, zf - 0.13, 'DISEÑO Y FABRICACION', {fondo: 0x24468c, tinta: 0xf2f2f2});
  [17.45, 18.55].forEach((x, k) => {
    caja(x, x + 1.05, 2.45, 3.85, zf - 0.1, zf, 'metal', 0x202227);
    aviso('frente', x + 0.04, x + 1.01, 3.5, 3.81, zf - 0.11, k ? 'PUERTAS' : 'MUEBLES', {fondo: 0x23335f, tinta: 0xf0f0f0});
    rejilla(x + 0.04, x + 1.01, 2.5, 3.46, 2, 2, (a0, a1, y0, y1, i, j) => {
      pano('frente', a0, a1, y0, y1, zf - 0.11, 'liso', (i + j + k) % 2 ? 0x8d97a3 : 0x2c4a8a);
    }, {margenX: 0.04, margenY: 0.04});
  });

  // low corrugated roof with parapets
  lamina(12.6, 19.75, 0.35, 7.95, () => 3.64, () => 3.85, 0, 0, 0x9a9a96, 0xb3b1aa, 0.25);
  caja(12.6, 19.8, 3.6, 3.85, 7.85, 8.0, 'ladrillo', LAD);
  caja(12.6, 19.8, 3.6, 3.68, zf, 0.35, 'concreto', 0xb0aca3);

  // ---------- RIGHT SIDE: painted base with graffiti, brick above ----------
  pano('der', 0.7, 8.0, 0, 2.2, 19.81, 'concreto', 0xb4b4b2);
  pano('der', 0.7, 8.0, 2.2, 3.5, 19.81, 'ladrillo', LAD);
  caja(19.72, 19.86, 3.5, 3.88, 0.7, 7.95, 'concreto', 0xa5a097);
  // black block graffiti
  [[2.9, 3.5], [3.6, 4.2], [4.3, 4.9], [5.0, 5.6]].forEach((g, i) => {
    pano('der', g[0], g[1], 0.7 + (i % 2) * 0.1, 1.95, 19.82, 'liso', 0x1c1c20);
    pano('der', g[0] + 0.2, g[1] - 0.2, 1.1, 1.55, 19.825, 'liso', 0xa9a9ab);
    pano('der', g[0] + 0.25, g[0] + 0.29, 0.3, 0.8, 19.82, 'liso', 0x1c1c20);
  });
  // pink flower
  pano('der', 1.45, 1.65, 1.2, 1.9, 19.82, 'liso', 0xb58bb5);
  pano('der', 1.2, 1.9, 1.45, 1.65, 19.822, 'liso', 0xb58bb5);
  // teal lettering on the brick
  for (let i = 0; i < 6; i++){
    pano('der', 1.3 + i * 0.45, 1.38 + i * 0.45, 2.45, 2.95, 19.82, 'liso', 0x2f7f86);
    pano('der', 1.3 + i * 0.45, 1.62 + i * 0.45, i % 2 ? 2.45 : 2.87, i % 2 ? 2.53 : 2.95, 19.822, 'liso', 0x2f7f86);
  }

  // ---------- BACK (inferred) AND LEFT PARTY WALL ----------
  pano('fondo', 0.4, 5.7, 0, 5.0, 7.999, 'concreto', 0x9a958b);
  pano('fondo', 5.7, 12.6, 0, 4.68, 7.999, 'concreto', 0x9a958b);
  [1.2, 3.6, 6.6, 9.8].forEach(x => {
    ventana('fondo', x, x + 1.2, 3.1, 4.2, 7.93, {vidrio: VID, marco: BL, nx: 2, ny: 1, saliente: 0.05});
    pano('fondo', x + 0.07, x + 1.13, 3.17, 4.13, 8.0, 'vidrio', VID);
  });
  pano('izq', 1.45, 7.95, 0, 4.95, 0.39, 'concreto', 0x8f8b84);
}
