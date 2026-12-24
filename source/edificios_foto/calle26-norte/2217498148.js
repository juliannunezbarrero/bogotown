export const medidas = { ancho: 14.2, fondo: 10.5, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.2;
  const BRICK = 0x9c5e49, PLASTER = 0xaba08a, CREAM = 0xd9d3c3, TILE = 0x7b4a3d, TILE2 = 0x90594a, GLASS = 0x56626a;
  // Oblique front and rear planes; d < 0 is outwards
  const F = (x, y, d) => [x, y, x * 0.8 / 14.2 + d];
  const B = (x, y, d) => [x, y, 10.5 - x * 0.8 / 13.9 - d];
  const obox = (P, x0, x1, y0, y1, d0, d1, mat, col) => {
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), mat, col);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), mat, col);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), mat, col);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), mat, col);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), mat, col);
  };
  const flat = (P, x0, x1, y0, y1, d, mat, col) =>
    cuad(P(x0,y0,d), P(x1,y0,d), P(x1,y1,d), P(x0,y1,d), mat, col);
  const win = (P, x0, x1, y0, y1, d, nx, transom, g, col) => {
    flat(P, x0, x1, y0, y1, d - 0.02, 'vidrio', GLASS);
    obox(P, x0, x0 + g, y0, y1, d - 0.09, d, 'liso', col);
    obox(P, x1 - g, x1, y0, y1, d - 0.09, d, 'liso', col);
    obox(P, x0 + g, x1 - g, y1 - g, y1, d - 0.09, d, 'liso', col);
    obox(P, x0 + g, x1 - g, y0, y0 + g, d - 0.09, d, 'liso', col);
    for (let i = 1; i < nx; i++) {
      const x = x0 + g + (x1 - x0 - 2 * g) * i / nx;
      obox(P, x - 0.025, x + 0.025, y0 + g, y1 - g, d - 0.05, d, 'metal', 0x8b8a83);
    }
    if (transom) {
      const y = y0 + (y1 - y0) * 0.68;
      obox(P, x0 + g, x1 - g, y - 0.02, y + 0.02, d - 0.05, d, 'metal', 0x8b8a83);
    }
  };

  // Inner mass
  caja(0.05, 13.8, 0, 6.8, 1.15, 9.5, 'ladrillo', BRICK);

  // Brick upper facade
  flat(F, 0, W, 3.0, 7.08, 0, 'ladrillo', BRICK);

  // Plastered ground floor with real recesses
  const holes = [[0.5, 3.6, 2.6], [4.0, 5.2, 2.45], [7.5, 9.8, 2.65], [10.7, 13.6, 2.65]];
  let px = 0;
  for (const h of holes) {
    obox(F, px, h[0], 0, 3.05, -0.05, 0.3, 'concreto', PLASTER);
    obox(F, h[0], h[1], h[2], 3.05, -0.05, 0.3, 'concreto', PLASTER);
    px = h[1];
  }
  obox(F, px, W, 0, 3.05, -0.05, 0.3, 'concreto', PLASTER);
  const base = [[0, 0.5], [3.6, 4.0], [5.2, 7.5], [9.8, 10.7], [13.6, W]];
  for (const b of base) flat(F, b[0], b[1], 0, 0.3, -0.06, 'concreto', 0x837b6c);

  // Painted shutters
  const R = 0.2;
  const disc = (cx, cy, rx, ry, d, col) => {
    const p = (k) => F(cx + rx * Math.cos(k * Math.PI / 6), cy + ry * Math.sin(k * Math.PI / 6), d);
    for (let k = 0; k < 6; k++) {
      cuad(F(cx, cy, d), p(2 * k), p(2 * k + 1), p(2 * k + 2), 'liso', col);
    }
  };
  // mural 1: yellow grinning face on dark violet
  flat(F, 0.5, 3.6, 0, 2.6, R, 'liso', 0x3b3b55);
  disc(2.05, 1.3, 1.25, 1.15, R - 0.01, 0x5d4a7c);
  disc(2.05, 1.3, 1.0, 0.95, R - 0.02, 0xb9a53c);
  disc(1.65, 1.65, 0.25, 0.27, R - 0.03, 0xe2dfd0);
  disc(2.45, 1.65, 0.25, 0.27, R - 0.03, 0xe2dfd0);
  disc(1.7, 1.62, 0.1, 0.12, R - 0.04, 0x1f1d28);
  disc(2.4, 1.62, 0.1, 0.12, R - 0.04, 0x1f1d28);
  disc(2.05, 0.95, 0.68, 0.32, R - 0.03, 0x2a2030);
  for (let i = 0; i < 5; i++) flat(F, 1.6 + i * 0.19, 1.75 + i * 0.19, 0.92, 1.12, R - 0.04, 'liso', 0xe2dfd0);
  // red door
  flat(F, 4.0, 5.2, 0, 2.45, R, 'liso', 0x8f4331);
  obox(F, 4.0, 4.09, 0, 2.45, R - 0.06, R, 'liso', 0x713526);
  obox(F, 5.11, 5.2, 0, 2.45, R - 0.06, R, 'liso', 0x713526);
  obox(F, 4.09, 5.11, 2.36, 2.45, R - 0.06, R, 'liso', 0x713526);
  obox(F, 4.09, 5.11, 1.95, 2.01, R - 0.04, R, 'liso', 0x713526);
  obox(F, 4.97, 5.03, 1.0, 1.18, R - 0.07, R, 'metal', 0xb0aca0);
  // mural 2: pale figure on dark green
  flat(F, 7.5, 9.8, 0, 2.65, R, 'liso', 0x2f5148);
  disc(8.65, 1.25, 0.95, 1.05, R - 0.01, 0x3f7465);
  disc(8.55, 1.9, 0.33, 0.36, R - 0.02, 0xc9cfc4);
  disc(8.7, 1.05, 0.5, 0.58, R - 0.02, 0xb7c3ba);
  disc(9.2, 1.35, 0.33, 0.18, R - 0.03, 0xc9cfc4);
  disc(8.2, 0.75, 0.38, 0.2, R - 0.03, 0xc9cfc4);
  disc(8.45, 1.93, 0.07, 0.09, R - 0.03, 0x20302b);
  disc(8.68, 1.93, 0.07, 0.09, R - 0.03, 0x20302b);
  disc(8.75, 1.05, 0.2, 0.28, R - 0.03, 0x35584e);
  // mural 3: orange and yellow creature on teal
  flat(F, 10.7, 13.6, 0, 2.65, R, 'liso', 0x2f625a);
  disc(12.1, 1.2, 1.25, 1.0, R - 0.01, 0x47877a);
  disc(12.3, 1.55, 0.78, 0.55, R - 0.02, 0xbd8044);
  disc(11.7, 0.95, 0.5, 0.38, R - 0.03, 0xc7ab59);
  disc(12.75, 0.8, 0.42, 0.3, R - 0.03, 0x79a794);
  disc(12.1, 1.72, 0.15, 0.16, R - 0.03, 0xe0dccb);
  disc(12.6, 1.72, 0.15, 0.16, R - 0.03, 0xe0dccb);
  disc(12.1, 1.7, 0.06, 0.07, R - 0.04, 0x1e2a28);
  disc(12.6, 1.7, 0.06, 0.07, R - 0.04, 0x1e2a28);
  // shutter slats
  for (const h of [holes[0], holes[2], holes[3]]) {
    for (let y = 0.3; y < 2.5; y += 0.3) flat(F, h[0], h[1], y, y + 0.015, R - 0.05, 'liso', 0x283633);
    obox(F, h[0], h[1], 0, 0.07, R - 0.07, R, 'metal', 0x5b5d59);
  }
  // small poster panel between door and shutter
  obox(F, 5.75, 6.6, 0.95, 2.3, -0.09, -0.05, 'liso', 0x758078);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++) {
    flat(F, 5.82 + i * 0.38, 6.14 + i * 0.38, 1.02 + j * 0.42, 1.37 + j * 0.42, -0.1, 'liso',
      (i + j) % 2 ? 0x3f5a5a : 0xb9b8a6);
  }

  // Cafe sign
  caja(0.9, 2.8, 3.12, 3.7, -0.01, 0.2, 'liso', 0xe3c5bf);
  aviso('frente', 0.9, 2.8, 3.12, 3.7, -0.025, 'CAFÉ', { fondo: 0xe3c5bf, tinta: 0xb3303a });

  // Upper floor windows
  const ups = [[0.4, 2.8, 3], [3.8, 6.5, 4], [7.4, 10.8, 5], [11.2, 13.2, 3]];
  for (const w of ups) {
    win(F, w[0], w[1], 4.75, 6.35, 0, w[2], true, 0.13, CREAM);
    obox(F, w[0] - 0.08, w[1] + 0.08, 4.65, 4.75, -0.15, 0, 'concreto', 0xc4bcaa);
  }

  // Eaves and gutter
  obox(F, 0, W, 6.78, 6.87, -0.3, 0, 'liso', 0x6b4c3e);
  obox(F, 0, W, 6.8, 6.92, -0.38, -0.29, 'metal', 0x77695f);

  // Side party walls, including gables
  const ridgeY = 10.3, zl = 5.2;
  const xr = (z) => 14.2 - (z - 0.8) * 0.3 / 8.9;
  const zr = 5.99;
  cuad([0,0,0], [0,7.08,0], [0,ridgeY,zl], [0,0,zl], 'ladrillo', BRICK);
  cuad([0,0,zl], [0,ridgeY,zl], [0,7.0,10.5], [0,0,10.5], 'ladrillo', BRICK);
  cuad([14.2,0,0.8], [14.2,7.08,0.8], [xr(zr),ridgeY,zr], [xr(zr),0,zr], 'ladrillo', BRICK);
  cuad([xr(zr),0,zr], [xr(zr),ridgeY,zr], [13.9,7.0,9.7], [13.9,0,9.7], 'ladrillo', BRICK);

  // Rear wall
  flat(B, 0, 13.9, 0, 7.05, 0.15, 'ladrillo', 0x935a47);
  for (const w of [[1.0, 3.0], [4.4, 6.4], [7.8, 9.8], [11.2, 13.0]]) {
    win(B, w[0], w[1], 4.75, 6.2, 0.15, 3, true, 0.1, CREAM);
  }
  win(B, 1.0, 3.0, 1.1, 2.4, 0.15, 3, true, 0.1, CREAM);
  win(B, 7.8, 9.8, 1.1, 2.4, 0.15, 3, true, 0.1, CREAM);
  obox(B, 4.9, 5.9, 0, 2.2, 0.09, 0.15, 'liso', 0x6d4434);

  // Tiled gable roof; u is the fraction along the building
  const E = (u, h) => [u * 14.2, 6.9 + h, u * 0.8 - 0.3];
  const T = (u, h) => [u * xr(zr), ridgeY + h, zl + u * (zr - zl)];
  const K = (u, h) => [u * 13.9, 7.0 + h, 10.5 - u * 0.8];
  cuad(E(0,0), E(1,0), T(1,0), T(0,0), 'liso', TILE);
  cuad(T(0,0), T(1,0), K(1,0), K(0,0), 'liso', TILE);
  const N = 52;
  for (let i = 0; i < N; i++) {
    const a = (i + 0.15) / N, m = (i + 0.5) / N, b = (i + 0.85) / N;
    const col = i % 3 === 0 ? 0x84503f : (i % 3 === 1 ? TILE2 : 0x7f5042);
    cuad(E(a,0), E(m,0.08), T(m,0.08), T(a,0), 'liso', col);
    cuad(E(m,0.08), E(b,0), T(b,0), T(m,0.08), 'liso', TILE2);
    cuad(T(a,0), T(m,0.08), K(m,0.08), K(a,0), 'liso', col);
    cuad(T(m,0.08), T(b,0), K(b,0), K(m,0.08), 'liso', TILE2);
  }
  obox(F, 0, xr(zr), 10.25, 10.43, 5.08, 5.32, 'liso', 0x8c5443);

  // Raised brick edges on both gables
  const rim = (u0, u1) => {
    for (const s of [[E, T], [T, K]]) {
      const P = s[0], Q = s[1], h = 0.22;
      cuad(P(u0,0), Q(u0,0), Q(u0,h), P(u0,h), 'ladrillo', BRICK);
      cuad(P(u1,0), Q(u1,0), Q(u1,h), P(u1,h), 'ladrillo', BRICK);
      cuad(P(u0,h), P(u1,h), Q(u1,h), Q(u0,h), 'concreto', 0x8a7264);
    }
    cuad(E(u0,0), E(u1,0), E(u1,0.22), E(u0,0.22), 'ladrillo', BRICK);
    cuad(K(u0,0), K(u1,0), K(u1,0.22), K(u0,0.22), 'ladrillo', BRICK);
  };
  rim(0, 0.016);
  rim(0.984, 1);

  // Long double dormer
  const d0 = 3.5, d1 = 11.9, dz = 1.2;
  flat(F, d0, d1, 7.7, 9.33, dz, 'liso', 0xb5ad9d);
  for (const x of [d0, d1]) {
    cuad(F(x,7.7,dz), F(x,9.33,dz), F(x,9.68,4.2), F(x,8.45,2.7), 'liso', 0x9b8f80);
  }
  win(F, 3.7, 7.5, 8.02, 9.15, dz, 4, false, 0.1, CREAM);
  win(F, 7.9, 11.7, 8.02, 9.15, dz, 4, false, 0.1, CREAM);
  obox(F, 7.58, 7.82, 7.8, 9.3, dz - 0.1, dz, 'liso', 0x9b9384);
  obox(F, d0 - 0.05, d1 + 0.05, 7.86, 7.98, dz - 0.16, dz, 'concreto', 0xa39a8a);
  const x0 = d0 - 0.2, x1 = d1 + 0.2;
  cuad(F(x0,9.31,0.92), F(x1,9.31,0.92), F(x1,9.7,4.2), F(x0,9.7,4.2), 'liso', TILE);
  obox(F, x0, x1, 9.2, 9.31, 0.92, 1.2, 'liso', 0x74503f);
  const M = 32, st = (x1 - x0) / M;
  for (let i = 0; i < M; i++) {
    const a = x0 + st * (i + 0.15), m = x0 + st * (i + 0.5), b = x0 + st * (i + 0.85);
    cuad(F(a,9.31,0.92), F(m,9.38,0.92), F(m,9.77,4.2), F(a,9.7,4.2), 'liso', i % 2 ? 0x84503f : TILE2);
    cuad(F(m,9.38,0.92), F(b,9.31,0.92), F(b,9.7,4.2), F(m,9.77,4.2), 'liso', TILE2);
  }

  // Chimney by the right gable
  caja(12.6, 13.3, 9.4, 10.95, 5.65, 6.3, 'concreto', 0xb3aca0);
  caja(12.52, 13.38, 10.95, 11.08, 5.57, 6.38, 'concreto', 0x969086);
}
