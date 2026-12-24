export const medidas = { ancho: 26.4, fondo: 15.2, alto: 20 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694f, BR2 = 0x8f5743, OSC = 0x35322e, MARCO = 0x5f594a, GRIS = 0x9aa096;
  const VID = 0x4c4d4a, BEI = 0x857c6c, VCL = 0x6b6a62, BLANCO = 0xe6e5e0, NEGRO = 0x1d1e20;
  const R = 21.2;
  const muro = (P, Q, y0, y1, m, c) =>
    cuad([P[0], y0, P[1]], [Q[0], y0, Q[1]], [Q[0], y1, Q[1]], [P[0], y1, P[1]], m, c);
  // rectangle on an oblique wall P-Q, between t0 and t1, pushed outward by d
  const sobre = (P, Q, t0, t1, y0, y1, d, m, c) => {
    const dx = Q[0] - P[0], dz = Q[1] - P[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * d, nz = -dx / l * d;
    muro([P[0] + dx * t0 + nx, P[1] + dz * t0 + nz], [P[0] + dx * t1 + nx, P[1] + dz * t1 + nz], y0, y1, m, c);
  };
  const losa = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);
  const nucleo = (y0, y1, z0) => {
    caja(3.4, 12.2, y0, y1, z0, 15, 'ladrillo', BR);
    caja(12.2, 17.8, y0, y1, z0, 12.5, 'ladrillo', BR);
    caja(17.8, R, y0, y1, z0, 15, 'ladrillo', BR);
  };

  // ---------- MASSING ----------
  const A = [3.4, 1.2], B = [4.0, 0.0], C = [24.6, 0.0], D = [25.7, 2.2], E = [22.2, 15];
  const C2 = [23.6, 1.2], D2 = [24.3, 2.8], E2 = [R, 15];
  const F = [24.0, 1.5];

  // lower floors (recessed)
  nucleo(0, 6.4, 1.5);
  muro([R, 1.5], F, 0, 6.4, 'ladrillo', BR);
  muro(F, E, 0, 6.4, 'ladrillo', BR);
  muro(E, E2, 0, 16, 'ladrillo', BR);

  // upper floors
  nucleo(6.4, 16, 1.2);
  caja(4.0, 24.6, 6.4, 16, 0.15, 2.2, 'liso', OSC);
  muro(D, E, 6.4, 16, 'ladrillo', BR);
  losa([4, 0], [24.6, 0], [24.6, 2.2], [4, 2.2], 6.39, 'liso', 0x5b3429);
  losa([24.0, 0.02], C, D, [24.0, 2.2], 6.38, 'liso', 0xa83a2a);
  losa([R, 2.2], D, E, E2, 6.39, 'liso', 0x5b3429);
  losa(A, B, [4.2, 0.1], [4.2, 1.2], 6.39, 'liso', 0x5b3429);
  losa(A, B, [4.2, 0.1], [4.2, 1.2], 16, 'liso', OSC);

  // top
  nucleo(16, 17.9, 1.2);
  muro([R, 1.2], C2, 16, 18.3, 'ladrillo', BR);
  muro(C2, D2, 16, 18.3, 'ladrillo', BR);
  muro(D2, E2, 16, 18.3, 'ladrillo', BR);
  losa([R, 1.2], C2, D2, E2, 17.9, 'concreto', 0x8a8780);
  techo(3.6, 12.0, 1.4, 14.8, 17.93, 'concreto', 0x8a8780);
  techo(12.0, 17.9, 1.4, 12.3, 17.93, 'concreto', 0x8a8780);
  techo(17.9, R, 1.4, 14.8, 17.93, 'concreto', 0x8a8780);
  caja(3.4, 23.6, 17.4, 18.3, 1.2, 1.4, 'ladrillo', BR);
  caja(3.4, 3.6, 17.8, 18.3, 1.4, 15, 'ladrillo', BR);
  caja(3.6, 12.2, 17.8, 18.3, 14.8, 15, 'ladrillo', BR);
  caja(12.0, 12.2, 17.8, 18.3, 12.5, 14.8, 'ladrillo', BR);
  caja(12.0, 18.0, 17.8, 18.3, 12.3, 12.5, 'ladrillo', BR);
  caja(17.8, 18.0, 17.8, 18.3, 12.5, 14.8, 'ladrillo', BR);
  caja(17.8, R, 17.8, 18.3, 14.8, 15, 'ladrillo', BR);
  caja(3.4, 23.65, 18.3, 18.36, 1.14, 1.42, 'metal', 0x3a3532);
  // stair and lift housing, antennas
  caja(9.5, 13.5, 17.9, 19.6, 8, 11.5, 'ladrillo', BR2);
  caja(9.4, 13.6, 19.6, 19.72, 7.9, 11.6, 'concreto', 0x8a8780);
  for (const ax of [16.2, 18.4]) {
    caja(ax, ax + 0.05, 17.9, 20, 4, 4.05, 'metal', 0x55565a);
    caja(ax - 0.6, ax + 0.65, 19.7, 19.74, 4, 4.04, 'metal', 0x55565a);
    caja(ax - 0.4, ax + 0.45, 19.4, 19.44, 4, 4.04, 'metal', 0x55565a);
  }

  // ---------- MAIN FACADE: brick bands and ribbon windows ----------
  const bandas = [[6.4, 7.9], [9.5, 10.7], [12.3, 13.5], [15.1, 16.0]];
  for (const [y0, y1] of bandas) {
    caja(4.0, 24.6, y0, y1, 0, 0.15, 'ladrillo', BR);
    losa([4, 0], [24.6, 0], [24.6, 0.15], [4, 0.15], y0, 'ladrillo', BR2);
    muro(A, B, y0, y1, 'ladrillo', BR);
    // soldier course at the bottom edge of each band
    pano('frente', 4.0, 24.6, y0, y0 + 0.22, -0.012, 'ladrillo', BR2);
  }
  const cortes = [4.0, 5.2, 5.7, 7.55, 8.1, 8.65, 11.5, 12.2, 12.75, 15.65, 16.1, 16.6, 19.5, 20.1, 20.6, 22.75, 23.25, 24.6];
  const filas = [[7.9, 9.5], [10.7, 12.3], [13.5, 15.1]];
  const tonos = [
    [BEI, BEI, BEI, VCL, VCL, BEI, VID, VID, VID, VID, VCL, VID, VID, VCL, BEI, VCL, VCL],
    [VID, VID, VID, VID, VID, VID, VID, VCL, VID, VID, VCL, BEI, VCL, VCL, VID, VID, VID],
    [VCL, VCL, VCL, VCL, VCL, BEI, BEI, VCL, BEI, BEI, VCL, BEI, VCL, VID, VID, VCL, VID]
  ];
  filas.forEach(([y0, y1], f) => {
    for (let i = 0; i < cortes.length - 1; i++) {
      const w = cortes[i + 1] - cortes[i];
      ventana('frente', cortes[i], cortes[i + 1], y0, y1, 0.15,
        {vidrio: tonos[f][i], marco: MARCO, grosor: 0.055, saliente: 0.07, nx: w > 2.6 ? 2 : 1, ny: 1});
    }
    muro(A, [4.0, 0.15], y0, y1, 'vidrio', VID);
    sobre(A, [4.0, 0.15], 0.46, 0.52, y0, y1, 0.02, 'metal', MARCO);
  });
  // louvres in the lower left window
  for (let k = 0; k < 9; k++) {
    const y = 8.05 + k * 0.155;
    pano('frente', 4.08, 5.14, y, y + 0.05, 0.1, 'liso', 0x5d574b);
    pano('frente', 5.78, 7.48, y, y + 0.05, 0.1, 'liso', 0x5d574b);
  }
  // casements standing open
  const abierta = (x, y0, y1, s) => {
    cuad([x, y0, 0.08], [x + 0.3 * s, y0, -0.38], [x + 0.3 * s, y1, -0.38], [x, y1, 0.08], 'metal', MARCO);
    const g = 0.07;
    for (const o of [-0.015, 0.015])
      cuad([x + 0.04 * s + o, y0 + g, 0.02], [x + 0.26 * s + o, y0 + g, -0.32],
        [x + 0.26 * s + o, y1 - g, -0.32], [x + 0.04 * s + o, y1 - g, 0.02], 'vidrio', 0x596066);
  };
  abierta(11.55, 7.95, 9.45, 1);
  abierta(16.1, 7.95, 9.45, 1);
  abierta(20.05, 7.95, 9.45, -1);
  abierta(12.2, 10.75, 12.25, 1);
  aviso('frente', 20.75, 21.5, 8.15, 8.8, 0.06, 'SE VENDE', {fondo: 0xe9e4d8, tinta: 0xa02828});
  aviso('frente', 21.75, 22.65, 10.95, 11.75, 0.06, 'SE ARRIENDA', {fondo: 0xd9d2bd, tinta: 0x4a3a34});

  // ---------- SLOPED GLASS TOP FLOOR ----------
  inclinado(4.0, 23.6, 16, 0.1, 17.4, 1.2, 'metal', 0x4d4a42);
  cuad([3.4, 16, 1.2], [4, 16, 0.1], [4, 17.4, 1.2], [3.4, 17.4, 1.2], 'vidrio', VID);
  cuad([23.6, 16, 0.1], [24.6, 16, 0.1], [24.5, 16.1, 0.179], [23.6, 17.4, 1.2], 'vidrio', 0x6b665e);
  const n = 22, paso = 19.4 / n;
  for (let i = 0; i < n; i++) {
    const x0 = 4.1 + i * paso + 0.05, x1 = x0 + paso - 0.1;
    let c = i % 3 === 0 ? 0x50565c : (i % 3 === 1 ? 0x3f474f : 0x686a68);
    if (i === 13) c = 0x44604a;
    if (i === 16 || i === 18) c = 0x66404a;
    if (i === 11 || i === 12) c = 0x45617a;
    const ab = i % 3 === 1 ? 0.13 : 0;
    if (ab) {
      inclinado(x0 - 0.02, x1 + 0.02, 16.1, 0.12 - ab, 17.28, 1.07, 'metal', 0x35342f);
      inclinado(x0 + 0.05, x1 - 0.05, 16.18, 0.155 - ab, 17.23, 1.0, 'vidrio', c);
    } else {
      inclinado(x0, x1, 16.1, 0.13, 17.34, 1.105, 'vidrio', c);
    }
  }
  caja(4.0, 24.6, 15.96, 16.04, -0.03, 0.15, 'metal', 0x4d4a42);
  // sloped crown turning the right corner and side
  cuad([C[0], 16, 0.1], [D[0], 16, D[1]], [D2[0], 17.4, D2[1]], [C2[0], 17.4, C2[1]], 'vidrio', 0x4a5054);
  cuad([D[0], 16, D[1]], [E[0], 16, E[1]], [E2[0], 17.4, E2[1]], [D2[0], 17.4, D2[1]], 'vidrio', 0x50565a);
  cuad([E2[0], 16, 15], [E[0], 16, 15], [E[0] - 0.05, 16.07, 15], [E2[0], 17.4, 15], 'ladrillo', BR);

  // ---------- RIGHT GLAZED CHAMFER ----------
  muro(C, D, 6.4, 16, 'vidrio', 0x4b5150);
  for (let i = 0; i <= 4; i++) {
    const t = i * 0.24;
    sobre(C, D, t, t + 0.04, 6.4, 16, 0.04, 'metal', 0x57544a);
  }
  for (const y of [6.4, 7.85, 9.45, 10.65, 12.25, 13.45, 15.05, 15.9])
    sobre(C, D, 0, 1, y, y + 0.08, 0.03, 'metal', 0x57544a);
  sobre(C, D, 0, 1, 6.32, 6.46, 0.05, 'liso', 0xb03c2a);

  // ---------- RIGHT SIDE (oblique) ----------
  for (const [y0, y1] of filas) {
    for (let g = 0; g < 3; g++) {
      const t0 = 0.05 + g * 0.32, t1 = t0 + 0.25, w = (t1 - t0) / 4;
      sobre(D, E, t0, t1, y0, y1, 0.03, 'metal', MARCO);
      for (let k = 0; k < 4; k++)
        sobre(D, E, t0 + k * w + 0.005, t0 + (k + 1) * w - 0.005, y0 + 0.07, y1 - 0.07, 0.055, 'vidrio', k % 2 ? VCL : VID);
    }
  }
  for (const [y0, y1] of [[0.9, 2.6], [4.4, 6.0]])
    for (let g = 0; g < 3; g++) {
      const t0 = 0.08 + g * 0.31;
      sobre(F, E, t0, t0 + 0.2, y0, y1, 0.03, 'metal', MARCO);
      sobre(F, E, t0 + 0.006, t0 + 0.097, y0 + 0.07, y1 - 0.07, 0.055, 'vidrio', VID);
      sobre(F, E, t0 + 0.103, t0 + 0.194, y0 + 0.07, y1 - 0.07, 0.055, 'vidrio', VID);
    }

  // ---------- BALCONY ----------
  const G = [26.3, 0], H = [25.45, 3.1], I = [23.7, 3.1];
  caja(3.5, 24.0, 3.0, 3.9, 0, 1.5, 'ladrillo', BR);
  pano('frente', 3.5, 26.3, 3.68, 3.9, -0.012, 'ladrillo', BR2);
  muro([24, 0], G, 3.0, 3.9, 'ladrillo', BR);
  muro(G, H, 3.0, 3.9, 'ladrillo', BR);
  muro(H, I, 3.0, 3.9, 'ladrillo', BR);
  losa([24, 0], G, H, I, 3.9, 'concreto', 0x8d847a);
  losa([24, 0], G, H, I, 3.0, 'liso', 0x6a4a3e);
  losa([3.5, 0], [24, 0], [24, 1.5], [3.5, 1.5], 3.0, 'liso', 0x6a4a3e);
  baranda('frente', 7.95, 26.15, 3.9, 0.08, {alto: 0.95, color: 0xb9ab8c, vidrio: 0x9fb0ac, cada: 1.6});
  const G2 = [26.15, 0.08], H2 = [25.35, 3.0];
  muro(G2, H2, 3.9, 4.78, 'vidrio', 0x9fb0ac);
  muro(G2, H2, 4.78, 4.86, 'metal', 0xb9ab8c);
  muro(H2, [23.8, 3.0], 3.9, 4.78, 'vidrio', 0x9fb0ac);
  muro(H2, [23.8, 3.0], 4.78, 4.86, 'metal', 0xb9ab8c);

  // ---------- SECOND FLOOR SHOPFRONTS (recessed) ----------
  const z2 = 1.5;
  for (const [a, b] of [[7.9, 8.1], [11.95, 12.3], [15.95, 16.35], [23.2, 24.0]])
    caja(a, b, 3.9, 6.4, 1.3, 1.5, 'ladrillo', BR2);
  pano('frente', 8.1, 23.2, 5.85, 6.4, 1.47, 'liso', 0x4a433c);
  ventana('frente', 8.1, 10.7, 3.9, 5.85, z2, {vidrio: 0xa9b8b0, marco: OSC});
  ventana('frente', 10.7, 11.95, 3.9, 5.85, z2, {vidrio: 0xb9c0bb, marco: OSC});
  aviso('frente', 10.5, 10.66, 4.7, 5.8, 1.4, 'JP', {fondo: 0xe8e8e2, tinta: 0x2d5f9a});
  ventana('frente', 12.3, 14.9, 3.9, 5.85, z2, {vidrio: 0xa7bccb, marco: OSC});
  ventana('frente', 14.9, 15.95, 3.9, 5.85, z2, {vidrio: 0xa7bccb, marco: OSC});
  aviso('frente', 13.2, 14.4, 4.35, 5.5, 1.41, 'A', {fondo: 0xc9d6de, tinta: 0xc23a3a});
  for (const [a, b, c, d] of [[12.4, 12.9, 5.3, 5.75], [12.4, 12.75, 4.7, 5.1], [12.4, 13.0, 4.0, 4.3], [15.0, 15.4, 5.2, 5.7], [15.45, 15.85, 4.6, 5.1], [15.0, 15.5, 4.0, 4.4]])
    pano('frente', a, b, c, d, 1.41, 'liso', 0x4d8fb8);
  ventana('frente', 16.35, 18.1, 3.9, 5.85, z2, {vidrio: 0x3f4443, marco: OSC});
  ventana('frente', 20.7, 23.2, 3.9, 5.85, z2, {vidrio: 0x3f4443, marco: OSC, nx: 2, ny: 1});
  // white portal
  caja(18.1, 18.5, 3.9, 6.38, 1.2, 1.5, 'liso', BLANCO);
  caja(20.3, 20.7, 3.9, 6.38, 1.2, 1.5, 'liso', BLANCO);
  caja(18.5, 20.3, 5.75, 6.38, 1.2, 1.5, 'liso', BLANCO);
  ventana('frente', 18.5, 20.3, 3.9, 5.75, z2, {vidrio: 0x55605e, marco: 0x8a8d8c, nx: 2, ny: 1});

  // ---------- MAKISU BOX ----------
  caja(3.5, 7.9, 3.9, 6.4, -0.1, 1.5, 'liso', 0xcfd8d0);
  caja(3.45, 7.95, 5.78, 6.5, -0.25, 0.0, 'liso', BLANCO);
  losa([3.45, -0.25], [7.95, -0.25], [7.95, 0], [3.45, 0], 5.78, 'liso', 0xc8c8c4);
  aviso('frente', 5.0, 6.6, 5.9, 6.42, -0.28, 'Makisu', {fondo: 0xf2f1ec, tinta: 0x1c1a1a});
  pano('frente', 5.05, 6.55, 5.9, 5.96, -0.3, 'liso', 0xc0322b);
  ventana('frente', 3.6, 5.72, 3.95, 5.78, -0.1, {vidrio: 0x92d2a8, marco: 0x6d7a6c, grosor: 0.05});
  ventana('frente', 5.72, 7.85, 3.95, 5.78, -0.1, {vidrio: 0x9ad6a6, marco: 0x6d7a6c, grosor: 0.05});
  const dib = (p, c) => cuad([p[0], p[1], -0.13], [p[2], p[3], -0.13], [p[4], p[5], -0.13], [p[6], p[7], -0.13], 'liso', c);
  dib([4.6, 4.5, 5.65, 4.3, 5.65, 5.6, 4.9, 5.4], 0xc9c94f);
  dib([5.8, 4.1, 6.9, 4.4, 6.6, 5.2, 5.8, 5.6], 0xc9c94f);
  dib([6.9, 4.7, 7.7, 5.0, 7.5, 5.15, 6.8, 4.95], 0x5fae7a);
  dib([6.7, 5.3, 7.7, 5.5, 7.6, 5.65, 6.8, 5.5], 0x5fae7a);
  dib([3.9, 5.1, 4.45, 5.0, 4.6, 5.45, 4.1, 5.65], 0x25312c);
  dib([3.75, 4.02, 4.9, 4.02, 4.6, 4.45, 4.0, 4.5], 0x25312c);
  ventana('izq', 0.05, 1.15, 3.95, 5.78, 3.5, {vidrio: 0xa9c4b4, marco: 0x8f988e, saliente: 0.04});

  // ---------- GROUND FLOOR ----------
  // left shop
  caja(3.5, 8.1, 0, 3.0, 0.5, 1.5, 'liso', OSC);
  caja(3.5, 3.85, 0, 3.0, 0.05, 0.5, 'ladrillo', BR);
  caja(7.8, 8.1, 0, 3.0, 0.05, 0.5, 'ladrillo', BR);
  aviso('frente', 3.9, 5.85, 2.5, 2.98, 0.2, 'SUPER TIENDA MISAYA', {fondo: 0x2a2522, tinta: 0xd8452f});
  aviso('frente', 5.85, 7.78, 2.5, 2.98, 0.2, 'FRUTAS VERDURAS', {fondo: 0x1f3a26, tinta: 0xe3d24a});
  caja(3.85, 7.8, 2.48, 3.0, 0.22, 0.5, 'liso', 0x2a2522);
  ventana('frente', 3.85, 5.0, 0, 2.48, 0.5, {vidrio: 0x3a3b38, marco: 0x4a4640});
  ventana('frente', 5.0, 6.6, 0, 2.48, 0.5, {vidrio: 0x26272a, marco: 0x4a4640});
  ventana('frente', 6.6, 7.8, 0, 2.48, 0.5, {vidrio: 0x3a3b38, marco: 0x4a4640, nx: 1, ny: 3});
  // vacant unit and entrance
  for (const [a, b] of [[11.9, 12.35], [15.9, 16.3], [23.2, 24.0]])
    caja(a, b, 0, 3.0, 1.2, 1.5, 'ladrillo', BR2);
  ventana('frente', 8.15, 9.9, 0.3, 2.4, z2, {vidrio: 0x3b4144, marco: OSC});
  ventana('frente', 8.15, 9.9, 2.4, 2.95, z2, {vidrio: 0x5d86a0, marco: OSC});
  aviso('frente', 8.3, 9.4, 1.55, 2.2, 1.41, 'DELICIAS', {fondo: 0x2a2420, tinta: 0xe8a92c});
  ventana('frente', 10.0, 11.85, 0, 2.4, z2, {vidrio: 0x33383a, marco: 0x2a2b2a, nx: 2, ny: 1});
  ventana('frente', 10.0, 11.85, 2.4, 2.95, z2, {vidrio: 0x5d86a0, marco: OSC});
  aviso('frente', 9.55, 10.35, 1.6, 2.25, 1.38, 'SE ARRIENDA', {fondo: 0xeae4e0, tinta: 0xb93038});
  // roller shutter
  pano('frente', 12.35, 15.9, 0, 2.95, 1.46, 'metal', 0x51423a);
  for (let k = 0; k < 14; k++)
    pano('frente', 12.35, 15.9, 0.1 + k * 0.2, 0.16 + k * 0.2, 1.44, 'metal', 0x3a2f2a);
  // restaurant
  ventana('frente', 16.3, 17.3, 0, 2.95, z2, {vidrio: 0x2c2a29, marco: NEGRO, nx: 1, ny: 2});
  ventana('frente', 17.3, 19.9, 0, 2.95, z2, {vidrio: 0x2f2b2a, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 19.9, 23.2, 0, 2.95, z2, {vidrio: 0x2c2a29, marco: NEGRO, nx: 3, ny: 1});
  // floral arch at the entrance
  for (let k = 0; k < 10; k++) {
    const a = Math.PI * k / 10, b = Math.PI * (k + 1) / 10, cx = 18.6, cy = 1.35;
    const q = (r, t) => [cx - r * Math.cos(t), cy + r * Math.sin(t), 1.38];
    cuad(q(1.02, a), q(1.02, b), q(1.28, b), q(1.28, a), 'liso', 0xb5a29c);
  }
  pano('frente', 17.32, 17.58, 0, 1.35, 1.38, 'liso', 0xb5a29c);
  pano('frente', 19.62, 19.88, 0, 1.35, 1.38, 'liso', 0xb5a29c);
  // black awning sign
  caja(14.9, 24.7, 2.8, 3.32, -0.6, 0, 'liso', NEGRO);
  losa([14.9, -0.6], [24.7, -0.6], [24.7, 0], [14.9, 0], 2.8, 'liso', 0x2a2a2c);
  inclinado(14.9, 24.7, 3.32, -0.6, 3.5, -0.01, 'liso', 0x2b2c2e);
  pano('frente', 14.9, 24.7, 2.8, 2.86, -0.625, 'liso', 0xd8d6d0);
  aviso('frente', 16.3, 19.5, 2.9, 3.28, -0.625, 'FRIDA DE MIS AMORES', {fondo: NEGRO, tinta: 0xf0eee6});
  aviso('frente', 20.3, 23.2, 2.9, 3.28, -0.625, 'Auténtica Cocina Mexicana', {fondo: NEGRO, tinta: 0xf0eee6});
  for (const x of [15.65, 23.95]) {
    pano('frente', x - 0.25, x + 0.25, 3.05, 3.11, -0.625, 'liso', 0xd8d6d0);
    pano('frente', x - 0.1, x + 0.1, 2.97, 3.2, -0.63, 'liso', 0xd8d6d0);
  }

  // ---------- LEFT ANNEX ----------
  caja(0.1, 3.4, 0, 6.3, 1.4, 7, 'ladrillo', BR);
  caja(0.1, 3.4, 0, 3.9, 7, 15, 'ladrillo', BR);
  techo(0.15, 3.2, 7, 14.9, 3.92, 'concreto', 0x8a8780);
  caja(0.02, 3.45, 6.3, 6.42, 1.28, 7.05, 'metal', 0x5a5348);
  for (let i = 0; i < 3; i++) {
    const a = 0.15 + i * 1.08;
    ventana('frente', a, a + 1.08, 4.55, 5.75, 1.4, {vidrio: 0x3e3e3b, marco: MARCO});
    ventana('frente', a, a + 1.08, 5.75, 6.3, 1.4, {vidrio: 0x77756a, marco: MARCO});
  }
  for (let i = 0; i < 4; i++) {
    const a = 1.45 + i * 1.35;
    ventana('izq', a, a + 1.35, 4.55, 5.75, 0.1, {vidrio: 0x3e3e3b, marco: MARCO});
    ventana('izq', a, a + 1.35, 5.75, 6.3, 0.1, {vidrio: 0x77756a, marco: MARCO});
  }
  ventana('frente', 0.4, 1.3, 0, 2.6, 1.4, {vidrio: 0x4a4438, marco: 0x6a665c, nx: 1, ny: 3});
  ventana('frente', 1.3, 2.2, 0, 2.6, 1.4, {vidrio: 0x2c2b29, marco: 0x9a9a94});
  ventana('frente', 2.2, 3.2, 0, 2.6, 1.4, {vidrio: 0x5a4c30, marco: 0x6a665c, nx: 1, ny: 3});
  aviso('frente', 0.3, 3.3, 2.62, 3.05, 1.3, 'FERRELECTRICOS la 110', {fondo: 0xe3bd2c, tinta: 0xa32a20});
  caja(0.3, 3.3, 2.62, 3.05, 1.32, 1.4, 'liso', 0xe3bd2c);
  pano('frente', 0.12, 0.36, 0.3, 2.6, 1.33, 'liso', 0xe3bd2c);

  // ---------- LEFT SIDE ----------
  for (const y of [8.0, 10.8, 13.6, 16.2])
    for (const z of [2.7, 5.7])
      ventana('izq', z, z + 1.3, y, y + 1.3, 3.4, {vidrio: 0x43474a, marco: 0x4a463d, nx: 2, ny: 1});
  caja(3.28, 3.4, 6.4, 18.2, 1.25, 1.37, 'metal', 0xd5d4ce);
  // grey rendered rear section
  caja(3.2, 3.42, 3.9, 17.6, 9.5, 15, 'concreto', GRIS);
  for (const y of [5.1, 7.9, 10.7, 13.5, 16.0])
    ventana('izq', 10.0, 14.6, y, y + 1.3, 3.2, {vidrio: 0x565d5e, marco: 0x77786f, nx: 5, ny: 1});

  // ---------- BACK ----------
  for (const y of [1.2, 4.6, 7.9, 10.7, 13.5, 16.1]) {
    for (const x of [4.3, 7.0, 9.7])
      ventana('fondo', x, x + 1.8, y, y + 1.35, 15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (const x of [13.0, 15.4])
      ventana('fondo', x, x + 1.6, y, y + 1.35, 12.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 18.5, 20.7, y, y + 1.35, 15, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
}
