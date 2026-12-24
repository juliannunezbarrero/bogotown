export const medidas = { ancho: 11.1, fondo: 25.8, alto: 9.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xecebe6, BL2 = 0xf6f5f1, NEG = 0x1d1d20, VID = 0x2a3036;
  const TEJA = 0xa9543f, TEJA2 = 0x8a4032, ROJO = 0xc4202f, AMAR = 0xf0b429;
  const VERDE = 0x66bf1c, GRIS = 0x7d8a94, ROOFG = 0x9a9b99;
  const F = 0.4, D = 10.6; // front and right wall planes

  // point on a wall, 'o' metres outwards
  const P = (cara, a, y, o) => cara === 'frente' ? [a, y, F - o] : [D + o, y, a];
  // box attached to a wall, from offset o0 to o1 outwards
  const B = (cara, a0, a1, y0, y1, o0, o1, m, c) => cara === 'frente'
    ? caja(a0, a1, y0, y1, F - o1, F - o0, m, c)
    : caja(D + o0, D + o1, y0, y1, a0, a1, m, c);
  const plano = (cara, o) => cara === 'frente' ? F - o : D + o;

  // ---------- FRONT BLOCK ----------
  caja(0.6, 10.2, 0, 2.6, 0.9, 13, 'liso', BL);
  caja(0.6, D, 2.6, 5.15, F, 13, 'liso', BL);
  // ground floor piers, leaving recessed openings
  const pf = [[0.6, 1.3], [3.2, 4.2], [5.95, 6.35], [7.55, 8.0], [9.7, 10.6]];
  for (const [a, b] of pf) {
    caja(a, b, 0, 2.6, F, 0.9, 'ladrillo', BL2);
    B('frente', a, b, 0, 0.22, 0, 0.03, 'liso', 0x33343a);
  }
  const pd = [[0.9, 1.7], [4.6, 7.6], [9.2, 13]];
  for (const [a, b] of pd) {
    caja(10.2, D, 0, 2.6, a, b, 'ladrillo', BL2);
    B('der', a, b, 0, 0.22, 0, 0.03, 'liso', 0x33343a);
  }

  // shopfronts: recessed dark glazing and rolled shutters
  const local = (cara, a0, a1, puerta) => {
    const p = cara === 'frente' ? 0.9 : 10.2;
    ventana(cara, a0 + 0.02, a1 - 0.02, puerta ? 0.05 : 0.5, 2.15, p, {vidrio: VID, marco: NEG, nx: 2, ny: puerta ? 1 : 2, grosor: 0.08});
    if (!puerta) B(cara, a0, a1, 0, 0.5, -0.38, -0.12, 'liso', 0x4a4d52);
    B(cara, a0, a1, 2.1, 2.6, -0.4, -0.08, 'metal', NEG);
    for (let i = 0; i < 4; i++) B(cara, a0, a1, 2.14 + i * 0.12, 2.18 + i * 0.12, -0.08, -0.05, 'metal', 0x3b3b40);
  };
  local('frente', 4.2, 5.95, false);
  local('frente', 6.35, 7.55, true);
  local('frente', 8.0, 9.7, false);
  local('der', 1.7, 4.6, false);
  local('der', 7.6, 9.2, true);

  // grey-blue planters with sansevierias
  const matera = (cara, a0, a1) => {
    B(cara, a0, a1, 0, 0.72, 0, 0.42, 'liso', GRIS);
    B(cara, a0 - 0.02, a1 + 0.02, 0.66, 0.74, 0, 0.45, 'liso', 0x8f9ca6);
    const n = Math.floor((a1 - a0) / 0.13);
    for (let i = 0; i < n; i++) {
      const a = a0 + 0.08 + i * 0.13, h = 0.45 + ((i * 7) % 5) * 0.09, t = (((i * 3) % 5) - 2) * 0.05;
      const o = 0.14 + (i % 3) * 0.07;
      cuad(P(cara, a - 0.035, 0.72, o), P(cara, a + 0.035, 0.72, o), P(cara, a + t + 0.012, 0.72 + h, o), P(cara, a + t - 0.012, 0.72 + h, o), 'liso', i % 2 ? 0x4f6b38 : 0x3d5730);
    }
  };
  matera('frente', 4.1, 5.85);
  matera('frente', 8.0, 9.85);
  matera('der', 1.5, 4.8);

  // Servibanca green entrance
  ventana('frente', 1.75, 2.75, 0.05, 2.1, 0.9, {vidrio: 0x24402a, marco: 0x4c9a14, nx: 2});
  B('frente', 1.3, 1.75, 0, 2.6, -0.5, 0.08, 'liso', VERDE);
  B('frente', 2.75, 3.2, 0, 2.6, -0.5, 0.08, 'liso', VERDE);
  B('frente', 1.75, 2.75, 2.1, 2.6, -0.5, 0.08, 'liso', VERDE);
  B('frente', 1.25, 3.25, 2.55, 2.98, 0, 0.18, 'liso', VERDE);
  aviso('frente', 1.35, 3.15, 2.6, 2.93, plano('frente', 0.195), 'servibanca', {fondo: VERDE, tinta: 0x16321a});

  // ---------- SIGNS ----------
  const disco = (cara, a, y, r, o, c) => {
    const q = (i) => { const t = i * Math.PI / 8; return P(cara, a + r * Math.cos(t), y + r * Math.sin(t), o); };
    for (let i = 0; i < 16; i += 2) cuad(P(cara, a, y, o), q(i), q(i + 1), q(i + 2), 'liso', c);
  };
  const letrero = (cara, a0, a1, y0, y1, l) => {
    B(cara, a0, a1, y0, y1, 0, 0.28, 'liso', AMAR);
    pano(cara, a0 + l, a1 - l, y0 + 0.03, y1 - 0.03, plano(cara, 0.295), 'liso', 0xf8f4ee);
    aviso(cara, a0 + l + 0.06, a1 - l - 0.06, y0 + 0.09, y1 - 0.09, plano(cara, 0.31), "Pan Pa' Ya!", {fondo: ROJO, tinta: 0xffffff});
    for (const c of [a0 + l / 2, a1 - l / 2]) {
      const ym = (y0 + y1) / 2, r = Math.min(l * 0.44, (y1 - y0) * 0.44);
      disco(cara, c, ym, r, 0.295, ROJO);
      disco(cara, c, ym, r * 0.86, 0.305, 0xf7e3b0);
      aviso(cara, c - r * 0.82, c + r * 0.82, ym - r * 0.22, ym + r * 0.3, plano(cara, 0.32), 'Pizza', {fondo: 0xf7e3b0, tinta: ROJO});
      B(cara, c - r * 0.5, c + r * 0.5, ym - r * 0.55, ym - r * 0.35, 0.28, 0.315, 'liso', ROJO);
    }
  };
  letrero('frente', 4.0, 10.05, 2.6, 3.58, 1.08);
  letrero('der', 1.0, 8.4, 2.6, 3.58, 1.05);

  // ---------- UPPER WINDOWS ----------
  const rombos = (cara, a0, a1, y0, y1) => {
    const W = a1 - a0, H = y1 - y0, s = 0.26, g = 0.011, o = 0.045;
    for (let c = -H + s / 2; c < W; c += s) {
      const u0 = Math.max(0, c), u1 = Math.min(W, H + c);
      if (u1 - u0 < 0.06) continue;
      const v0 = u0 - c, v1 = u1 - c;
      cuad(P(cara, a0 + u0, y0 + v0 - g, o), P(cara, a0 + u1, y0 + v1 - g, o), P(cara, a0 + u1, y0 + v1 + g, o), P(cara, a0 + u0, y0 + v0 + g, o), 'liso', 0xb9bcbc);
      cuad(P(cara, a1 - u0, y0 + v0 - g, o), P(cara, a1 - u1, y0 + v1 - g, o), P(cara, a1 - u1, y0 + v1 + g, o), P(cara, a1 - u0, y0 + v0 + g, o), 'liso', 0xb9bcbc);
    }
  };
  const ventanal = (cara, a0, a1) => {
    const y0 = 3.68, y1 = 4.95, l = 0.36, p = plano(cara, 0);
    ventana(cara, a0, a0 + l, y0, y1, p, {vidrio: VID, marco: BL2, nx: 2, ny: 5, grosor: 0.06});
    ventana(cara, a1 - l, a1, y0, y1, p, {vidrio: VID, marco: BL2, nx: 2, ny: 5, grosor: 0.06});
    ventana(cara, a0 + l, a1 - l, y0, y1, p, {vidrio: VID, marco: 0xd9dad6, nx: 2, ny: 1, grosor: 0.05});
    rombos(cara, a0 + l + 0.05, a1 - l - 0.05, y0 + 0.05, y1 - 0.05);
    B(cara, a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, 0, 0.1, 'liso', BL2);
  };
  ventanal('frente', 0.95, 3.1);
  ventanal('frente', 4.55, 6.75);
  ventanal('frente', 7.9, 10.1);
  ventanal('der', 1.8, 4.5);
  ventana('der', 5.8, 6.8, 3.68, 4.95, D, {vidrio: 0x1b1f24, marco: 0x2b2b2e, nx: 2});
  ventanal('der', 8.1, 9.9);

  // downpipes and wall lamps
  B('frente', 3.72, 3.81, 2.95, 5.05, 0, 0.09, 'liso', BL2);
  B('frente', 10.3, 10.39, 0.2, 5.05, 0, 0.09, 'liso', BL2);
  B('der', 12.7, 12.8, 2.5, 5.05, 0, 0.09, 'liso', BL2);
  B('frente', 4.1, 4.32, 4.12, 4.24, 0, 0.18, 'metal', NEG);
  B('frente', 10.42, 10.58, 4.12, 4.24, 0, 0.18, 'metal', NEG);

  // low projecting side entrance
  caja(D, 10.95, 0, 2.45, 10.4, 12.6, 'ladrillo', BL2);
  caja(D, 11.05, 2.45, 2.58, 10.3, 12.7, 'liso', 0xd8d7d2);
  pano('der', 11.0, 11.95, 0.03, 2.1, 10.965, 'metal', NEG);
  B('der', 11.0, 11.95, 2.1, 2.16, 0.35, 0.39, 'liso', 0x55565a);

  // ---------- HIPPED TILE ROOF ----------
  const x0 = 0.6, x1 = 11.1, z0 = -0.15, z1 = 13.2, ye = 5.4, yr = 7.8;
  const R = (x1 - x0) / 2, xm = (x0 + x1) / 2, s = (yr - ye) / R;
  caja(0.6, 10.85, 5.02, 5.15, 0.12, 13, 'liso', 0xdedcd6);
  caja(x0, x1, 5.15, ye, z0, z1, 'liso', BL2);
  B('frente', 0.6, 11.1, 5.33, 5.4, 0.55, 0.61, 'liso', 0xcfcfca);
  const A = [xm, yr, z0 + R], Z = [xm, yr, z1 - R];
  cuad([xm, ye, z0], [x1, ye, z0], A, [x0, ye, z0], 'liso', TEJA);
  cuad([xm, ye, z1], [x0, ye, z1], Z, [x1, ye, z1], 'liso', TEJA);
  cuad([x1, ye, z0], [x1, ye, z1], Z, A, 'liso', TEJA);
  cuad([x0, ye, z1], [x0, ye, z0], A, Z, 'liso', TEJA);
  // tile rows
  const e = 0.025, w = 0.06;
  for (let x = x0 + 0.25; x < x1 - 0.1; x += 0.28) {
    const d = Math.min(x - x0, x1 - x) - 0.06;
    if (d < 0.1) continue;
    cuad([x - w, ye + e, z0], [x + w, ye + e, z0], [x + w, ye + d * s + e, z0 + d], [x - w, ye + d * s + e, z0 + d], 'liso', TEJA2);
    cuad([x - w, ye + e, z1], [x + w, ye + e, z1], [x + w, ye + d * s + e, z1 - d], [x - w, ye + d * s + e, z1 - d], 'liso', TEJA2);
  }
  for (let z = z0 + 0.25; z < z1 - 0.1; z += 0.28) {
    const d = Math.min(z - z0, z1 - z, R) - 0.06;
    if (d < 0.1) continue;
    cuad([x1, ye + e, z - w], [x1, ye + e, z + w], [x1 - d, ye + d * s + e, z + w], [x1 - d, ye + d * s + e, z - w], 'liso', TEJA2);
    cuad([x0, ye + e, z - w], [x0, ye + e, z + w], [x0 + d, ye + d * s + e, z + w], [x0 + d, ye + d * s + e, z - w], 'liso', TEJA2);
  }
  // hip and ridge caps
  const lomo = (a, b) => cuad(a, b, [b[0], b[1] + 0.09, b[2]], [a[0], a[1] + 0.09, a[2]], 'liso', 0xb8644c);
  lomo([x0, ye, z0], A); lomo([x1, ye, z0], A); lomo([x0, ye, z1], Z); lomo([x1, ye, z1], Z);
  caja(xm - 0.1, xm + 0.1, yr - 0.08, yr + 0.08, z0 + R, z1 - R, 'liso', 0xb8644c);
  // antenna mast
  caja(xm - 0.025, xm + 0.025, yr - 0.1, 9.6, 6.4, 6.45, 'metal', 0x6d6f70);
  caja(xm - 0.3, xm + 0.3, 9.3, 9.33, 6.41, 6.44, 'metal', 0x6d6f70);

  // ---------- REAR BLOCK, GREY SHEET ROOF ----------
  const bx = 3.5, bz = 25.1;
  caja(bx, D, 0, 5.0, 13, bz, 'liso', BL);
  const ex0 = 3.42, ex1 = 11.1, ey = 5.2, ry = 6.9, rx = (ex0 + ex1) / 2, ez = 25.5;
  caja(ex0, ex1, 5.0, ey, 13.2, ez, 'liso', BL2);
  const zr = z1 - (ry - ye) / s; // where its ridge meets the tile roof
  cuad([ex1, ey, 13.2], [ex1, ey, ez], [rx, ry, ez], [rx, ry, zr], 'liso', ROOFG);
  cuad([ex0, ey, ez], [ex0, ey, 13.2], [rx, ry, zr], [rx, ry, ez], 'liso', ROOFG);
  cuad([rx, ey, bz], [D, ey, bz], [rx, ry - 0.03, bz], [bx, ey, bz], 'liso', BL);
  caja(rx - 0.12, rx + 0.12, ry - 0.06, ry + 0.05, zr, ez, 'liso', 0x85868a);
  // patched sheets and overlaps
  const L = ex1 - rx, k = (ry - ey) / L;
  for (let j = 0; j < 12; j++) for (let i = 0; i < 4; i++) {
    const m = (i * 5 + j * 7 + i * j) % 6;
    if (m > 2) continue;
    const u0 = i * L / 4, u1 = (i + 1) * L / 4, za = 13.4 + j, zb = za + 0.94;
    const c = m === 0 ? 0xc6c7c4 : m === 1 ? 0x858684 : 0xafb0ad;
    cuad([ex1 - u0, ey + u0 * k + 0.02, za], [ex1 - u0, ey + u0 * k + 0.02, zb], [ex1 - u1, ey + u1 * k + 0.02, zb], [ex1 - u1, ey + u1 * k + 0.02, za], 'liso', c);
  }
  for (let i = 1; i < 4; i++) {
    const u = i * L / 4;
    for (const g of [1, -1]) {
      const x = g > 0 ? ex1 - u : ex0 + u;
      cuad([x, ey + u * k + 0.03, 13.3], [x, ey + u * k + 0.03, ez], [x - g * 0.05, ey + (u + 0.05) * k + 0.03, ez], [x - g * 0.05, ey + (u + 0.05) * k + 0.03, 13.3], 'liso', 0x747673);
    }
  }

  // glazed bay over the side street
  caja(D, 10.95, 2.75, 5.0, 13.8, 17.6, 'liso', BL2);
  ventana('der', 13.9, 17.5, 3.35, 4.85, 10.95, {vidrio: 0x46545a, marco: BL2, nx: 9, ny: 4, grosor: 0.05});
  pano('der', 13.95, 14.9, 2.82, 3.3, 10.965, 'liso', 0x2f7a4c);
  // remaining upper windows
  ventana('der', 18.6, 19.8, 3.5, 4.7, D, {vidrio: VID, marco: BL2, nx: 2, ny: 3});
  ventana('der', 21.2, 23.9, 3.5, 4.7, D, {vidrio: 0x566066, marco: BL2, nx: 6, ny: 2, grosor: 0.05});
  B('der', 21.1, 24.0, 3.42, 3.5, 0, 0.1, 'liso', BL2);
  // ground floor: garage, door, window
  pano('der', 14.2, 17.2, 0.03, 2.35, D + 0.02, 'metal', 0xd2d3cf);
  for (let i = 1; i < 8; i++) B('der', 14.2, 17.2, i * 0.29, i * 0.29 + 0.025, 0, 0.04, 'metal', 0xa9aba8);
  pano('der', 18.4, 19.4, 0.03, 2.15, D + 0.02, 'metal', 0x5a4636);
  ventana('der', 21.2, 23.6, 1.0, 2.2, D, {vidrio: VID, marco: BL2, nx: 4, ny: 2});
  B('der', 13, bz, 0, 0.25, 0, 0.015, 'liso', 0x8c8d8b);

  // back facade
  for (const y of [1.0, 3.45]) {
    ventana('fondo', 4.5, 6.2, y, y + 1.2, bz, {vidrio: VID, marco: BL2, nx: 3});
    ventana('fondo', 7.8, 9.5, y, y + 1.2, bz, {vidrio: VID, marco: BL2, nx: 3});
  }

  // low service wing on the left
  caja(0.6, bx, 0, 2.8, 13, 20.8, 'liso', 0xdedcd5);
  caja(0.6, bx, 2.8, 2.92, 13, 20.95, 'concreto', 0x9d9b95);
  ventana('fondo', 1.3, 2.7, 1.0, 2.1, 20.8, {vidrio: VID, marco: BL2, nx: 2});
  ventana('izq', 14.6, 16.2, 3.6, 4.7, bx, {vidrio: VID, marco: BL2, nx: 2});
  ventana('izq', 18.0, 19.6, 3.6, 4.7, bx, {vidrio: VID, marco: BL2, nx: 2});
}
