export const medidas = { ancho: 26.1, fondo: 10.5, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, M = 11.6, R = 26.0, B = 10.4;
  const STONE = 0xb5b0a1, STAIN = 0x7f7b70, PINK = 0xb98a7e, BRICK = 0xa5654c;
  const DARK = 0x2b2a29, BLACK = 0x1e1f21, SHUT = 0x77797a, WOOD = 0x9c7347, GLASS = 0x39434a;

  // ---------- Two-storey volume (left) ----------
  caja(L, M, 0, 3.4, 0.9, B, 'concreto', 0x8f8a7e);
  caja(L, M, 3.4, 6.1, 0, B, 'concreto', STONE);
  caja(L, M, 6.1, 6.7, 0, 0.25, 'concreto', STONE);
  caja(L, M, 6.66, 6.74, -0.04, 0.29, 'concreto', STAIN);
  // Weathering below the parapet
  for (let i = 0; i < 23; i++) {
    const a = L + i * 0.5;
    const h = 0.1 + ((i * 7) % 5) * 0.055;
    pano('frente', a, a + 0.5, 6.66 - h, 6.66, -0.012, 'concreto', i % 2 ? 0x8b877a : STAIN);
  }

  // Double-pitched roof with side gables
  const RZ = 4.5, RY = 7.7;
  cuad([L, 6.4, 0.25], [M, 6.4, 0.25], [M, RY, RZ], [L, RY, RZ], 'metal', 0x5b5853);
  cuad([L, RY, RZ], [M, RY, RZ], [M, 6.1, B], [L, 6.1, B], 'metal', 0x77736b);
  // Right gable, pink party wall
  pano('der', 0.25, B, 3.4, 6.1, M + 0.015, 'liso', PINK);
  cuad([M, 6.1, 0.25], [M, 6.1, RZ], [M, RY, RZ], [M, 6.45, 0.25], 'liso', PINK);
  cuad([M, 6.1, RZ], [M, 6.1, B], [M, 6.12, B], [M, RY, RZ], 'liso', PINK);
  // Empty sign frame on the pink wall
  caja(M, M + 0.07, 6.75, 6.81, 2.4, 7.0, 'metal', 0x5a4540);
  caja(M, M + 0.07, 5.85, 5.91, 2.4, 7.0, 'metal', 0x5a4540);
  for (let i = 0; i < 4; i++) {
    const z = 2.4 + i * 1.51;
    caja(M, M + 0.07, 5.85, 6.81, z, z + 0.06, 'metal', 0x5a4540);
  }
  // Left gable, concrete in front and brick behind
  pano('izq', 3.2, B, 0, 6.1, L - 0.015, 'ladrillo', BRICK);
  cuad([L, 6.1, 0.25], [L, 6.1, RZ], [L, RY, RZ], [L, 6.45, 0.25], 'ladrillo', BRICK);
  cuad([L, 6.1, RZ], [L, 6.1, B], [L, 6.12, B], [L, RY, RZ], 'ladrillo', BRICK);
  caja(L, L + 0.25, 6.1, 7.0, 0.25, 2.9, 'concreto', 0xa49d8d);
  caja(L, L + 0.5, 6.1, 8.0, 2.8, 3.3, 'concreto', 0xa39c8c);
  ventana('izq', 6.0, 7.2, 5.4, 6.5, L - 0.015, {vidrio: 0x59605f, marco: 0xb9b2a5, grosor: 0.06, saliente: 0.05, nx: 3, ny: 3});

  // Burnt, open attic
  caja(3.6, 9.2, 6.3, 7.55, 1.9, 4.5, 'liso', DARK);
  caja(3.3, 9.5, 7.55, 7.63, 1.6, 4.8, 'metal', 0x3a3733);
  caja(0.6, 3.6, 6.3, 7.3, 3.0, 4.5, 'liso', 0x35302c);
  for (let i = 0; i < 7; i++) {
    const x = 0.7 + i * 0.45;
    cuad([x, 6.72, 0.2], [x + 0.08, 6.72, 0.2], [x + 0.35, 7.6, 3.6], [x + 0.27, 7.6, 3.6], 'metal', BLACK);
  }
  caja(L, 4.0, 6.74, 6.82, 0.1, 0.2, 'metal', BLACK);

  // Steel lattice posts of the old billboard, on a diagonal line
  for (let i = 0; i < 6; i++) {
    const x = 1.0 + i * 1.5, z = 2.0 + i * 1.25;
    const top = i === 5 ? 9.3 : 10;
    caja(x, x + 0.08, 6, top, z, z + 0.08, 'metal', DARK);
    if (i < 5) {
      caja(x - 0.5, x - 0.43, 6, 8.9, z, z + 0.07, 'metal', DARK);
      for (let k = 0; k < 4; k++) {
        const y = 7.4 + k * 0.48;
        caja(x - 0.5, x + 0.08, y, y + 0.05, z + 0.01, z + 0.06, 'metal', DARK);
        if (k < 3) cuad([x - 0.47, y, z + 0.03], [x + 0.04, y + 0.48, z + 0.03], [x + 0.04, y + 0.54, z + 0.03], [x - 0.47, y + 0.06, z + 0.03], 'metal', DARK);
      }
      for (const y of [7.7, 8.3]) {
        cuad([x + 0.04, y, z + 0.04], [x + 1.54, y, z + 1.29], [x + 1.54, y + 0.07, z + 1.29], [x + 0.04, y + 0.07, z + 0.04], 'metal', DARK);
      }
    }
  }

  // Upper-floor windows
  const vent = [[0.45, 3.7], [5.0, 7.2], [8.5, 10.7]];
  for (const [a, b] of vent) {
    ventana('frente', a, b, 4.4, 6.1, 0, {vidrio: 0x6d675b, marco: 0x2d2a28, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
    caja(a, b, 5.62, 5.67, -0.06, 0, 'metal', 0x2d2a28);
    caja(a - 0.08, b + 0.08, 4.3, 4.4, -0.1, 0, 'concreto', 0x8d887b);
  }
  // Pilaster joints between stone panels
  for (const x of [4.3, 7.85]) caja(x, x + 0.12, 4.1, 6.66, -0.05, 0, 'concreto', 0x9b9686);

  // ---------- Single-storey shed (right) ----------
  caja(M, R, 0, 3.4, 0.9, B, 'concreto', 0x8a867c);
  caja(M, R, 3.4, 4.1, 0, B, 'concreto', 0x85827a);
  const SZ = 6, SY = 5.0;
  cuad([M, 4.1, 0], [R, 4.1, 0], [R, SY, SZ], [M, SY, SZ], 'metal', 0x8d8a82);
  cuad([M, SY, SZ], [R, SY, SZ], [R, 4.1, B], [M, 4.1, B], 'metal', 0x827f78);
  cuad([R, 4.1, 0], [R, 4.1, SZ], [R, SY, SZ], [R, 4.11, 0], 'concreto', 0x8a867c);
  cuad([R, 4.1, SZ], [R, 4.1, B], [R, 4.11, B], [R, SY, SZ], 'concreto', 0x8a867c);
  // Corrugated sheet ribs
  for (let x = M + 0.3; x < R - 0.1; x += 0.45) {
    cuad([x, 4.12, 0], [x + 0.12, 4.12, 0], [x + 0.12, SY + 0.02, SZ], [x, SY + 0.02, SZ], 'metal', 0x6f6c66);
  }
  for (const x of [14.5, 19.5, 24]) caja(x, x + 0.08, 4.1, 5.2, 2.0, 2.08, 'metal', DARK);

  // ---------- Ground floor ----------
  // Furniture shop: glazed bays, recessed below the upper floor
  const bays = [[0.5, 2.7], [3.0, 5.2], [5.5, 7.7], [8.0, 9.6], [9.9, 11.4]];
  for (const [a, b] of bays) {
    ventana('frente', a, b, 0.15, 2.9, 0.9, {vidrio: GLASS, marco: 0x2f2c2a, grosor: 0.08, saliente: 0.06, nx: 2, ny: 1});
  }
  for (const x of [L, 2.75, 5.25, 7.75, 9.65, 11.42]) {
    caja(x, x + 0.2, 0, 3.4, 0.55, 0.9, 'concreto', 0xa29b8b);
  }
  // Shed: roller shutters between columns
  const n = 5, w = (R - M - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const a = M + 0.2 + i * w, b = a + w;
    pano('frente', a + 0.2, b - 0.2, 0, 2.9, 0.88, 'metal', SHUT);
    for (let k = 1; k < 12; k++) {
      pano('frente', a + 0.2, b - 0.2, k * 0.24, k * 0.24 + 0.035, 0.865, 'metal', 0x55585a);
    }
    caja(a + 0.15, b - 0.15, 2.9, 3.15, 0.65, 0.9, 'metal', 0x5d5f60);
    caja(b - 0.2, b, 0, 3.4, 0.5, 0.9, 'concreto', 0x9d978a);
  }
  // Timber slabs leaning on the front
  const slabs = [[3.3, 0.5, 2.5], [4.1, 0.4, 2.2], [5.0, 0.45, 2.6], [7.2, 0.4, 2.3], [9.4, 0.55, 2.6],
    [13.9, 0.45, 2.0], [14.6, 0.4, 1.5], [17.0, 0.5, 2.7], [17.6, 0.4, 2.4], [22.6, 0.5, 2.8], [23.3, 0.45, 2.6], [24.6, 0.35, 2.7]];
  slabs.forEach(([x, an, h], i) => {
    cuad([x, 0, 0.2], [x + an, 0, 0.2], [x + an + 0.08, h, 0.56], [x + 0.08, h, 0.56], 'liso', i % 3 === 1 ? 0xb58a58 : WOOD);
  });
  // Rustic table on display
  caja(8.4, 10.6, 0.78, 0.9, -0.7, 0.1, 'liso', 0x8a5a34);
  caja(8.7, 8.85, 0, 0.78, -0.5, -0.1, 'liso', 0x5b3b24);
  caja(10.15, 10.3, 0, 0.78, -0.5, -0.1, 'liso', 0x5b3b24);

  // ---------- Curved dark canopy along the whole front ----------
  const pt = (k, off) => {
    const t = (k / 5) * Math.PI / 2;
    return [3.4 + (0.7 + off) * Math.sin(t), -(1.22 + off) * Math.cos(t)];
  };
  for (let k = 0; k < 5; k++) {
    const [y0, z0] = pt(k, 0), [y1, z1] = pt(k + 1, 0);
    cuad([L, y0, z0], [R, y0, z0], [R, y1, z1], [L, y1, z1], 'metal', k % 2 ? 0x555a61 : 0x4c5158);
  }
  for (let i = 0; i <= 28; i++) {
    const x = L + i * (R - L - 0.08) / 28;
    for (let k = 0; k < 5; k++) {
      const [y0, z0] = pt(k, 0.03), [y1, z1] = pt(k + 1, 0.03);
      cuad([x, y0, z0], [x + 0.08, y0, z0], [x + 0.08, y1, z1], [x, y1, z1], 'metal', 0x25282c);
    }
  }
  caja(L, R, 3.24, 3.42, -1.28, -1.18, 'metal', 0x2c2f33);
  for (let i = 0; i <= 14; i++) {
    const x = L + i * (R - L - 0.06) / 14;
    caja(x, x + 0.06, 3.3, 3.38, -1.2, 0.0, 'metal', 0x2c2f33);
  }
  for (const x of [L, 2.9, 7.6, 12.4, 15.6, 19.0, 22.5, R - 0.1]) {
    caja(x, x + 0.1, 0, 3.3, -1.28, -1.18, 'metal', BLACK);
  }

  // Cream corrugated awning in front of the shop
  const A0 = 2.9, A1 = 13.4, na = 42, da = (A1 - A0) / na;
  for (let i = 0; i < na; i++) {
    const a = A0 + i * da;
    cuad([a, 3.24, -0.5], [a + da, 3.24, -0.5], [a + da, 2.7, -1.48], [a, 2.7, -1.48], 'metal', i % 2 ? 0xc9c0ab : 0xa89f8c);
  }
  caja(A0, A1, 2.66, 2.72, -1.48, -1.42, 'metal', 0x8f8778);
  caja(A0, A1, 3.18, 3.26, -0.54, -0.48, 'metal', 0x4a4742);
  for (const x of [A0, 7.6, 12.4, A1 - 0.06]) {
    caja(x, x + 0.06, 0, 2.7, -1.47, -1.41, 'metal', BLACK);
  }

  // Weathered plank hoarding at the left end
  for (let i = 0; i < 10; i++) {
    const a = L + i * 0.27;
    caja(a, a + 0.25, 1.9, 4.15, -1.42, -1.36, 'liso', i % 3 === 0 ? 0x77736a : (i % 3 === 1 ? 0x89857b : 0x68655e));
  }
  for (const y of [2.1, 3.0, 3.95]) caja(L, 2.8, y, y + 0.08, -1.37, -1.28, 'liso', 0x55514a);
  for (const x of [0.3, 1.4, 2.6]) caja(x, x + 0.09, 0, 4.4, -1.37, -1.28, 'metal', 0x3d3029);
  // Rough timber stakes below
  for (let i = 0; i < 9; i++) {
    const a = L + 0.05 + i * 0.29;
    caja(a, a + 0.15, 0, 1.95 - (i % 3) * 0.12, -1.42, -1.3, 'liso', i % 2 ? 0x777566 : 0x666354);
  }

  // Black steel fence, with the two open entrances
  for (const [a, b] of [[2.95, 7.6], [11.0, 12.45], [15.6, R - 0.05]]) {
    baranda('frente', a, b, 0, -1.25, {alto: 2.0, color: BLACK, cada: 0.17});
    caja(a, b, 0.2, 0.26, -1.27, -1.22, 'metal', BLACK);
    caja(a, b, 1.7, 1.76, -1.27, -1.22, 'metal', BLACK);
    caja(a, a + 0.08, 0, 2.1, -1.29, -1.21, 'metal', BLACK);
    caja(b - 0.08, b, 0, 2.1, -1.29, -1.21, 'metal', BLACK);
  }

  // Shop banner
  caja(7.75, 8.45, 0, 2.7, -1.44, -1.4, 'liso', 0x55504f);
  aviso('frente', 7.77, 8.43, 1.5, 1.85, -1.455, 'MUEBLES', {fondo: 0x55504f, tinta: 0xe8e4dc});

  // ---------- Back facade (inferred) ----------
  for (const a of [1.5, 5.0, 8.5]) {
    ventana('fondo', a, a + 1.6, 4.3, 5.5, B, {vidrio: GLASS, marco: 0x3a3633, saliente: 0.05, nx: 2, ny: 1});
  }
  for (const a of [14, 18, 22]) {
    ventana('fondo', a, a + 1.4, 2.2, 3.0, B, {vidrio: GLASS, marco: 0x3a3633, saliente: 0.05, nx: 2, ny: 1});
  }
  pano('fondo', 11.9, 13.0, 0, 2.2, B + 0.015, 'metal', 0x4d4f50);
}
