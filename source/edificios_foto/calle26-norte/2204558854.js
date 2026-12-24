export const medidas = { ancho: 19.0, fondo: 22.0, alto: 20.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- colours ----------
  const ZINC = 0x9b9d9d, ZINC2 = 0x858888, WHITE = 0xd9d7cf, DARK = 0x24262b;
  const NAVY = 0x2f3540, BLUE = 0x3d5f94, BLUE2 = 0x2f4b78, STEEL = 0xa9adb0;
  const YEL = 0xe0a21c, GREEN = 0x6fae35, GREEN2 = 0x3fa564, BLACK = 0x17181b;
  const BEIGE = 0xc9bda0, ORANGE = 0xb9793a, CONC = 0x8f8b83;

  // ---------- lot guides ----------
  const lx = z => Math.max(0, 1.6 * (z - 0.1) / 21.9);      // oblique left edge
  const xr = z => 19 - 1.5 * (z - 4) / 18;                  // oblique right edge
  const wx = z => xr(z) - 0.3;                              // right wall of the vault
  const ry = z => z <= 14 ? 3.15 + 1.25 * z / 14 : 4.4 - 0.9 * (z - 14) / 8;

  // =====================================================
  // 1. LOW SHOP BLOCK (left)
  // =====================================================
  caja(1.65, 9.55, 0, 3.5, 4.6, 21.9, 'liso', WHITE);
  caja(6.1, 9.5, 0, 3.5, 4.0, 4.62, 'liso', WHITE);

  // stepped bays following the oblique left edge
  const bays = [
    [4.6, 7.0, 0.60, 0xd6d3ca],
    [7.0, 9.2, 0.75, 0x35383c],
    [9.2, 12.8, 1.00, 0xd2d0c8],
    [12.8, 21.9, 1.68, 0xc9c5ba]
  ];
  for (const [z0, z1, p, col] of bays) {
    const h = Math.min(ry(z0), ry(z1));
    caja(p, 1.8, 0, h, z0, z1, 'liso', col);
    if (z0 < 12) {
      cuad([p, h, z0], [p, h, z1], [p, ry(z1), z1], [p, ry(z0), z0], 'liso', col);
    } else {
      cuad([p, h, z0], [p, h, 14], [p, ry(14), 14], [p, ry(z0), z0], 'liso', WHITE);
      cuad([p, h, 14], [p, h, z1], [p, ry(z1), z1], [p, ry(14), 14], 'liso', WHITE);
    }
  }

  // corrugated zinc roof, real folds running down the slope
  function zinc(z0, z1, xEnd, n) {
    const P = (i, z) => {
      const a = lx(z) + 0.01;
      return [a + (xEnd - a) * i / n, ry(z) + (i % 2 ? 0.055 : 0), z];
    };
    for (let i = 0; i < n; i++) {
      cuad(P(i, z0), P(i + 1, z0), P(i + 1, z1), P(i, z1), 'metal', i % 2 ? ZINC : (i % 12 === 4 ? 0x77706a : ZINC2));
    }
  }
  zinc(0, 4.0, 6.1, 40);
  zinc(4.0, 14, 9.5, 62);
  zinc(14, 22, 9.5, 62);
  // left roof edge trim
  for (const [a, b] of [[0.02, 4], [4, 14], [14, 22]]) {
    cuad([lx(a) + 0.01, ry(a) - 0.12, a], [lx(b) + 0.01, ry(b) - 0.12, b],
         [lx(b) + 0.01, ry(b) + 0.03, b], [lx(a) + 0.01, ry(a) + 0.03, a], 'metal', 0x5f6162);
  }
  // front eave beam
  caja(0.4, 6.1, 3.03, 3.15, 0.02, 0.14, 'metal', 0x5a5650);

  // ---------- corner terrace "Aerodelicias" ----------
  caja(0.38, 4.75, 0, 0.18, 0.02, 4.62, 'concreto', CONC);
  for (const x of [0.42, 1.85, 3.25, 4.6]) caja(x, x + 0.08, 0.1, 3.1, 0.05, 0.13, 'metal', STEEL);
  for (const z of [1.55, 3.05]) caja(0.42, 0.5, 0.1, 3.25, z, z + 0.08, 'metal', STEEL);
  caja(0.42, 0.95, 0.1, 3.4, 3.85, 4.62, 'liso', ORANGE);
  aviso('izq', 3.95, 4.5, 1.55, 2.15, 0.4, 'MENÚ', {fondo: 0x4d7fa0, tinta: 0xffffff});
  caja(0.42, 4.68, 0.95, 1.0, 0.07, 0.11, 'metal', STEEL);
  caja(0.44, 0.48, 0.95, 1.0, 0.07, 3.9, 'metal', STEEL);

  // chain-link mesh, front and left
  function malla(L, H, y0, pt) {
    const s = 0.24, t = 0.016;
    for (let c = -H; c < L; c += s) {
      const u0 = Math.max(0, c), u1 = Math.min(L, c + H);
      if (u1 - u0 < 0.05) continue;
      const a = y0 + u0 - c, b = y0 + u1 - c;
      cuad(pt(u0, a), pt(u1, b), pt(u1, b + t), pt(u0, a + t), 'metal', STEEL);
      cuad(pt(L - u0, a), pt(L - u1, b), pt(L - u1, b + t), pt(L - u0, a + t), 'metal', STEEL);
    }
  }
  malla(4.2, 2.1, 0.17, (u, y) => [0.44 + u, y, 0.09]);
  malla(3.8, 2.1, 0.17, (u, y) => [0.46, y, 0.09 + u]);

  // terrace back wall
  pano('frente', 0.95, 4.7, 0.18, 3.45, 4.57, 'liso', 0x7d5232);
  ventana('frente', 1.2, 2.7, 1.0, 2.5, 4.55, {vidrio: 0x3b4a50, marco: 0xb98a4a, nx: 3});
  ventana('frente', 2.95, 4.4, 0.2, 2.5, 4.55, {vidrio: 0x33424a, marco: 0xb98a4a, nx: 2, ny: 2});

  // big green signs wrapping the corner
  caja(0.38, 0.48, 2.25, 3.1, 0.02, 4.55, 'metal', BLACK);
  aviso('izq', 0.3, 4.5, 2.29, 3.07, 0.355, 'aerodelicias Tea', {fondo: GREEN, tinta: 0x1c3a63});
  cuad([0.42, 3.05, 0.05], [0.42, 3.05, 4.6], [0.42, ry(4.6), 4.6], [0.42, ry(0.05), 0.05], 'liso', 0x55585a);
  caja(0.38, 4.75, 2.25, 3.05, 0.0, 0.1, 'metal', BLACK);
  aviso('frente', 0.65, 4.7, 2.29, 3.02, -0.025, 'aerodelicias Tea', {fondo: GREEN2, tinta: 0xffffff});

  // ---------- narrow beige shop ----------
  caja(4.7, 6.1, 0, 3.12, 0.3, 4.62, 'liso', BEIGE);
  cuad([6.1, 3.1, 0.3], [6.1, 3.1, 4], [6.1, ry(4), 4], [6.1, ry(0.3), 0.3], 'liso', BEIGE);
  pano('frente', 5.3, 6.0, 0.05, 2.2, 0.28, 'liso', 0x2b2521);
  caja(4.8, 5.25, 0, 1.75, 0.1, 0.32, 'liso', 0xe4e2da);
  caja(4.75, 6.1, 2.35, 2.95, 0.12, 0.32, 'liso', 0xb8924e);
  aviso('frente', 4.8, 6.05, 2.4, 2.9, 0.1, 'CAFETERÍA', {fondo: 0xd8b36a, tinta: 0x5a2d14});

  // ---------- arepas kiosk ----------
  caja(6.1, 9.5, 0, 2.85, 0.45, 4.05, 'liso', 0xb9b8b1);
  caja(6.1, 6.25, 0, 2.85, 0.1, 0.5, 'liso', 0x8c8b86);
  caja(9.35, 9.5, 0, 2.85, 0.1, 0.5, 'metal', 0x7c7f80);
  caja(6.05, 9.55, 2.8, 2.95, -0.4, 4.05, 'metal', 0x8b8e8e);
  pano('frente', 7.45, 8.25, 0.05, 2.3, 0.43, 'liso', DARK);
  ventana('frente', 6.35, 7.4, 0.08, 2.3, 0.43, {vidrio: 0x3a4446, marco: 0xeeeeea, nx: 5, ny: 7, grosor: 0.05});
  ventana('frente', 8.35, 9.25, 0.08, 2.3, 0.43, {vidrio: 0x3a4446, marco: 0xeeeeea, nx: 4, ny: 7, grosor: 0.05});
  ventana('frente', 6.35, 9.25, 2.38, 2.75, 0.43, {vidrio: 0x566468, marco: 0xd0d0ca, nx: 6});
  ventana('der', 1.1, 3.0, 1.1, 2.1, 9.5, {vidrio: 0x4a585c, marco: 0xd0d0ca, nx: 3, saliente: 0.03});
  caja(6.4, 9.1, 2.95, 3.75, 0.1, 0.2, 'metal', 0x4c4f52);
  aviso('frente', 6.4, 7.2, 2.98, 3.72, 0.08, 'AREPAS', {fondo: 0x26231e, tinta: 0xf2c230});
  aviso('frente', 7.22, 9.1, 2.98, 3.72, 0.08, 'LA DELICIA DE LA AREPA', {fondo: 0x2f7fb5, tinta: 0xf7d231});

  // ---------- left side shops ----------
  // white grille over purple tiles
  caja(0.53, 0.62, 0, 1.15, 4.65, 6.95, 'liso', 0x8c4a78);
  rejilla(4.7, 6.9, 0.06, 1.12, 7, 3, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 0.522, 'liso', 0xb873a0);
  }, {margenX: 0.05, margenY: 0.05});
  ventana('izq', 4.75, 6.85, 1.2, 2.45, 0.6, {vidrio: 0x3c4446, marco: 0xf0efea, nx: 9, ny: 4, grosor: 0.05});
  aviso('izq', 5.0, 6.6, 2.6, 3.35, 0.58, 'PEPSI', {fondo: 0xe6e8ec, tinta: 0x24489a});
  // mural door
  pano('izq', 7.2, 9.0, 0.05, 2.25, 0.73, 'liso', 0x3c6a68);
  cuad([0.72, 0.6, 7.4], [0.72, 1.0, 8.0], [0.72, 1.7, 7.9], [0.72, 1.4, 7.3], 'liso', 0xe0a02e);
  cuad([0.72, 1.4, 8.2], [0.72, 1.3, 8.8], [0.72, 2.0, 8.9], [0.72, 2.1, 8.3], 'liso', 0x243f86);
  cuad([0.72, 0.1, 7.5], [0.72, 0.1, 8.8], [0.72, 0.6, 8.6], [0.72, 0.5, 7.7], 'liso', 0x5f9a3c);
  caja(0.69, 0.8, 2.6, 3.6, 7.05, 9.15, 'metal', BLACK);
  aviso('izq', 7.1, 9.1, 2.65, 3.55, 0.67, 'Coca-Cola aerodelicias', {fondo: BLACK, tinta: 0xffffff});
  // white roller shutter
  pano('izq', 9.35, 9.75, 0.05, 2.3, 0.98, 'liso', 0xd8d9a0);
  caja(0.96, 1.02, 0.02, 2.4, 9.85, 12.55, 'metal', 0xe3e3de);
  for (let i = 1; i < 15; i++) pano('izq', 9.88, 12.52, i * 0.158, i * 0.158 + 0.025, 0.95, 'metal', 0xb4b5b2);
  // black awning
  cuad([0.72, 2.45, 7.05], [0.95, 2.45, 12.7], [1.02, 2.8, 12.7], [0.78, 2.8, 7.05], 'liso', BLACK);
  caja(0.95, 1.05, 2.9, 3.55, 10.2, 12.4, 'metal', BLACK);
  aviso('izq', 10.25, 12.35, 2.94, 3.51, 0.93, 'PAPELERÍA EL DORADO', {fondo: 0x1b2026, tinta: 0xe8eef2});
  // Cameda café
  pano('izq', 13.1, 15.4, 0.05, 2.35, 1.66, 'liso', 0x1c1a1a);
  pano('izq', 15.6, 16.5, 0.05, 2.2, 1.66, 'liso', 0x6a4a34);
  ventana('izq', 16.9, 18.7, 0.95, 2.2, 1.68, {vidrio: 0x46565a, marco: 0xe6e4dc, nx: 5, ny: 2, saliente: 0.04});
  ventana('izq', 19.3, 21.1, 0.95, 2.2, 1.68, {vidrio: 0x46565a, marco: 0xe6e4dc, nx: 5, ny: 2, saliente: 0.04});
  caja(1.63, 1.7, 2.45, 3.4, 13.0, 19.0, 'metal', BLACK);
  aviso('izq', 13.05, 18.95, 2.5, 3.35, 1.615, 'Coca-Cola CAFETERÍA CAMEDA', {fondo: 0x1d1d1f, tinta: 0xf3f1ea});

  // back of the shop block
  for (const x of [2.6, 5.0, 7.4]) ventana('fondo', x, x + 1.3, 1.5, 2.5, 21.9, {vidrio: 0x4a5a60, marco: 0xc9c9c4, nx: 2});

  // stainless chimney
  caja(2.8, 3.1, 3.2, 5.55, 4.65, 4.95, 'metal', 0xb4b6b5);
  caja(2.74, 3.16, 5.5, 5.62, 4.59, 5.01, 'metal', 0x8a8c8c);

  // =====================================================
  // 2. BLUE VAULTED SHED (right)
  // =====================================================
  const EAVE = 4.4, RISE = 1.7, N = 16, XL = 9.5;
  const arc = t => EAVE + RISE * (1 - (2 * t - 1) * (2 * t - 1));
  const V = (i, z, d) => [XL + (xr(z) - XL) * i / N, arc(i / N) + d, z];

  caja(9.55, 17.2, 0, EAVE, 4.45, 21.7, 'liso', NAVY);
  caja(9.55, wx(4.6), 0, EAVE, 4.4, 4.6, 'liso', NAVY);
  cuad([wx(4.6), 0, 4.6], [wx(21.7), 0, 21.7], [wx(21.7), EAVE, 21.7], [wx(4.6), EAVE, 4.6], 'liso', NAVY);
  // eave soffit and gutter
  cuad([wx(4), EAVE, 4], [wx(22), EAVE, 22], [xr(22), EAVE, 22], [xr(4), EAVE, 4], 'metal', DARK);
  cuad([xr(4) - 0.01, EAVE - 0.18, 4], [xr(22) - 0.01, EAVE - 0.18, 22], [xr(22) - 0.01, EAVE + 0.03, 22], [xr(4) - 0.01, EAVE + 0.03, 4], 'metal', 0x4a5566);

  for (let i = 0; i < N; i++) {
    // roof skin
    cuad(V(i, 4, 0), V(i + 1, 4, 0), V(i + 1, 22, 0), V(i, 22, 0), 'metal', BLUE);
    // front and rear curved fascias
    cuad(V(i, 4, -0.2), V(i + 1, 4, -0.2), V(i + 1, 4, 0.03), V(i, 4, 0.03), 'metal', 0x46546a);
    cuad(V(i, 22, -0.2), V(i + 1, 22, -0.2), V(i + 1, 22, 0.03), V(i, 22, 0.03), 'metal', 0x46546a);
    // glazed tympanum (front), blank one (back)
    const f0 = 9.55 + (wx(4.4) - 9.55) * i / N, f1 = 9.55 + (wx(4.4) - 9.55) * (i + 1) / N;
    const b0 = 9.55 + (wx(21.7) - 9.55) * i / N, b1 = 9.55 + (wx(21.7) - 9.55) * (i + 1) / N;
    const h0 = arc(i / N), h1 = arc((i + 1) / N);
    cuad([f0, EAVE, 4.4], [f1, EAVE, 4.4], [f1, h1, 4.4], [f0, h0, 4.4], 'vidrio', i % 3 ? 0x6b737b : 0x565e67);
    cuad([b0, EAVE, 21.7], [b1, EAVE, 21.7], [b1, h1, 21.7], [b0, h0, 21.7], 'liso', 0x4b535e);
    if (i > 0) caja(f0 - 0.03, f0 + 0.03, EAVE - 0.05, h0, 4.34, 4.42, 'metal', 0x3a4048);
  }
  // standing seams
  for (let k = 0; k <= 18; k++) {
    const z = Math.min(21.92, 4.05 + k);
    for (let i = 0; i < N; i++) {
      cuad(V(i, z, 0.03), V(i + 1, z, 0.03), V(i + 1, z + 0.07, 0.03), V(i, z + 0.07, 0.03), 'metal', BLUE2);
    }
  }
  caja(9.55, wx(4.4), EAVE - 0.12, EAVE + 0.04, 4.32, 4.42, 'metal', 0x3a4048);

  // front wall: upper glazing, light louvres, vehicle door
  rejilla(9.8, 14.0, 3.05, 4.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.4, {vidrio: 0x7b858c, marco: 0x4a5058, nx: 2});
  }, {margenX: 0.06, margenY: 0});
  for (const x of [14.3, 16.25]) {
    caja(x, x + 1.8, 2.7, 4.2, 4.33, 4.42, 'metal', 0x9da1a4);
    for (let j = 0; j < 10; j++) {
      inclinado(x + 0.06, x + 1.74, 2.76 + j * 0.14, 4.26, 2.87 + j * 0.14, 4.33, 'metal', j % 2 ? 0xc3c6c8 : 0xb4b8ba);
    }
  }
  caja(14.3, 18.05, 0, 2.6, 4.34, 4.42, 'metal', 0x3d434c);
  for (let j = 1; j < 8; j++) caja(14.3 + j * 0.47 - 0.02, 14.3 + j * 0.47 + 0.02, 0.05, 2.55, 4.3, 4.36, 'metal', 0x25282d);
  caja(18.15, 18.3, 0, 3.6, 4.28, 4.42, 'metal', YEL);
  aviso('frente', 11.2, 13.4, 1.9, 2.75, 4.37, 'PARQUEADERO PÚBLICO', {fondo: 0xe39a1d, tinta: 0x1a1a1a});
  aviso('frente', 10.2, 10.75, 0.4, 2.75, 4.37, 'P', {fondo: 0xf0d820, tinta: 0x1a1a1a});

  // long right side: panel joints, yellow posts, door
  for (let k = 0; k < 12; k++) {
    const z = 4.8 + k * 1.48;
    caja(wx(z) - 0.12, wx(z) + 0.03, 0, EAVE, z, z + 0.05, 'metal', 0x1f232a);
  }
  for (const z of [5.0, 9.4, 13.9, 18.4]) caja(wx(z) - 0.1, wx(z) + 0.12, 0, 2.7, z, z + 0.18, 'metal', YEL);
  const sideQuad = (z0, z1, y0, y1, d, m, c) =>
    cuad([wx(z0) + d, y0, z0], [wx(z1) + d, y0, z1], [wx(z1) + d, y1, z1], [wx(z0) + d, y1, z0], m, c);
  sideQuad(4.7, 21.6, 3.15, 3.25, 0.035, 'metal', 0x4b5563);
  sideQuad(7.0, 8.0, 0.02, 2.15, 0.04, 'metal', 0x15181c);
  sideQuad(4.7, 21.6, 0, 0.25, 0.035, 'concreto', 0x77756f);

  // back of the shed
  for (const x of [10.6, 13.0, 15.4]) ventana('fondo', x, x + 1.4, 2.6, 3.6, 21.7, {vidrio: 0x4a5a60, marco: 0x4a5058, nx: 2});

  // =====================================================
  // 3. TELECOM MAST rising through the shed roof
  // =====================================================
  const mx = 14.8, mz = 6.1, MG = 0x9ea2a4;
  caja(mx - 0.42, mx + 0.42, 5.7, 6.3, mz - 0.42, mz + 0.42, 'metal', 0x59626e);
  caja(mx - 0.22, mx + 0.22, 4.3, 11.0, mz - 0.22, mz + 0.22, 'metal', MG);
  caja(mx - 0.13, mx + 0.13, 10.9, 18.3, mz - 0.13, mz + 0.13, 'metal', MG);
  for (let k = 0; k < 13; k++) {
    const y = 6.5 + k * 0.36;
    caja(mx - 0.29, mx + 0.29, y, y + 0.05, mz - 0.29, mz + 0.29, 'metal', 0x74797c);
  }
  // cable runs beside the upper mast
  for (const s of [-1, 1]) {
    caja(mx + s * 0.36 - 0.04, mx + s * 0.36 + 0.04, 10.6, 16.2, mz - 0.04, mz + 0.04, 'metal', 0x7d8284);
    for (const y of [10.7, 12.6, 14.4, 16.0]) {
      caja(Math.min(mx, mx + s * 0.38), Math.max(mx, mx + s * 0.38), y, y + 0.07, mz - 0.03, mz + 0.03, 'metal', 0x7d8284);
    }
  }
  // radio boxes
  caja(mx - 0.85, mx - 0.2, 11.0, 11.7, mz - 0.3, mz + 0.2, 'metal', 0xc9c7b4);
  caja(mx + 0.2, mx + 0.75, 10.7, 11.4, mz - 0.25, mz + 0.25, 'metal', 0xb4b3a6);
  caja(mx - 0.1, mx + 0.42, 12.0, 12.6, mz - 0.42, mz - 0.1, 'metal', 0xd2d1c6);
  // antenna arms and panels
  for (const y of [15.7, 17.3]) {
    caja(mx - 0.75, mx + 0.75, y, y + 0.08, mz - 0.04, mz + 0.04, 'metal', 0x85898b);
    caja(mx - 0.04, mx + 0.04, y, y + 0.08, mz - 0.6, mz, 'metal', 0x85898b);
  }
  caja(mx - 0.98, mx - 0.7, 15.3, 17.9, mz - 0.17, mz + 0.17, 'liso', 0xdedfda);
  caja(mx + 0.7, mx + 0.98, 15.3, 17.9, mz - 0.17, mz + 0.17, 'liso', 0xdedfda);
  caja(mx - 0.24, mx + 0.24, 15.6, 18.45, mz - 0.78, mz - 0.56, 'liso', 0xe6e6e0);
  // lightning rod
  caja(mx - 0.03, mx + 0.03, 18.2, 20.3, mz - 0.03, mz + 0.03, 'metal', 0x5e6264);
}
