export const medidas = { ancho: 10.1, fondo: 15.8, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 15.8;
  const DARK = 0x35363b, DARK2 = 0x26272b, TERRA = 0xa9573d, TERRA2 = 0x8f4431;
  const WHITE = 0xd9d9d6, PINK = 0xd9467c, GLASS = 0x2b343a, FRAME = 0x17181b;

  // ---------- Massing ----------
  caja(0, W, 0, 3.05, 1.3, D, 'liso', 0x55555a);
  caja(0, W, 3.05, 6.0, 0, 4.6, 'liso', DARK);
  caja(0, W, 3.05, 6.0, 4.6, D, 'concreto', 0xc9c8c4);

  // Front parapet, coping and raised tube
  caja(0, W, 6.0, 6.25, 0, 0.2, 'liso', DARK);
  caja(0, 0.2, 6.0, 6.25, 0.2, 4.6, 'liso', DARK);
  caja(W - 0.2, W, 6.0, 6.25, 0.2, 4.6, 'liso', DARK);
  caja(0, W, 6.25, 6.31, -0.06, 0.24, 'metal', DARK2);
  for (let i = 0; i <= 6; i++) {
    const x = 0.06 + i * (W - 0.18) / 6;
    caja(x, x + 0.06, 6.31, 6.58, 0.06, 0.12, 'metal', DARK2);
  }
  caja(0, W, 6.56, 6.64, 0.04, 0.14, 'metal', DARK2);
  techo(0.2, W - 0.2, 0.2, 4.6, 6.02, 'concreto', 0x77777a);

  // Pale pitched roof behind the front block
  const rx = 6.4, ry = 8.05, ey = 6.0, z0 = 4.6;
  cuad([0, ey, z0], [rx, ry, z0], [rx, ry, D], [0, ey, D], 'metal', WHITE);
  cuad([rx, ry, z0], [W, ey, z0], [W, ey, D], [rx, ry, D], 'metal', 0xcfcfcc);
  cuad([0, ey, z0], [W, ey, z0], [rx, ry, z0], [rx, ry, z0], 'liso', 0xdedbd7);
  cuad([0, ey, D], [W, ey, D], [rx, ry, D], [rx, ry, D], 'liso', 0xcac7c2);
  // Standing seams
  for (let i = 0; i <= 14; i++) {
    const z = z0 + 0.05 + i * (D - z0 - 0.15) / 14;
    cuad([0, ey + 0.03, z], [rx, ry + 0.03, z], [rx, ry + 0.03, z + 0.05], [0, ey + 0.03, z + 0.05], 'metal', 0xb3b5b5);
    cuad([rx, ry + 0.03, z], [W, ey + 0.03, z], [W, ey + 0.03, z + 0.05], [rx, ry + 0.03, z + 0.05], 'metal', 0xb3b5b5);
  }

  // ---------- Upper floor windows ----------
  const wins = [[0.95, 3.3, 3], [4.25, 6.4, 2], [7.35, 9.25, 2]];
  for (const [a, b, n] of wins) {
    ventana('frente', a, b, 3.45, 5.6, 0, {vidrio: GLASS, marco: FRAME, grosor: 0.08, saliente: 0.07, nx: n, ny: 1});
    caja(a - 0.08, b + 0.08, 3.36, 3.45, -0.1, 0, 'metal', DARK2);
  }
  // Floor band
  caja(0, W, 3.0, 3.14, -0.05, 0.05, 'liso', DARK2);

  // ---------- Pink vertical banners, lettering reads upwards ----------
  const font = {
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.35], [0.5, 0.35, 1, 1], [1, 1, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.36, 0.78, 0.36]],
    C: [[1, 0.85, 0.7, 1], [0.7, 1, 0.3, 1], [0.3, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.3, 0], [0.3, 0, 0.7, 0], [0.7, 0, 1, 0.15]],
    O: [[0.3, 0, 0, 0.3], [0, 0.3, 0, 0.7], [0, 0.7, 0.3, 1], [0.3, 1, 0.7, 1], [0.7, 1, 1, 0.7], [1, 0.7, 1, 0.3], [1, 0.3, 0.7, 0], [0.7, 0, 0.3, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    G: [[1, 0.85, 0.7, 1], [0.7, 1, 0.3, 1], [0.3, 1, 0, 0.7], [0, 0.7, 0, 0.3], [0, 0.3, 0.3, 0], [0.3, 0, 1, 0], [1, 0, 1, 0.48], [1, 0.48, 0.55, 0.48]]
  };
  const word = 'MACONGA';
  const by0 = 3.18, by1 = 5.8, zf = -0.135;
  for (const bx of [0.1, 3.5, 6.6, 9.45]) {
    caja(bx, bx + 0.58, by0, by1, -0.12, 0, 'liso', PINK);
    for (let k = 0; k < word.length; k++) {
      const oy = by0 + 0.13 + k * 0.345, ox = bx + 0.48;
      for (const [u0, v0, u1, v1] of font[word[k]]) {
        const xa = ox - v0 * 0.38, ya = oy + u0 * 0.26;
        const xb = ox - v1 * 0.38, yb = oy + u1 * 0.26;
        const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / l * 0.024, ny = dx / l * 0.024;
        cuad([xa + nx, ya + ny, zf], [xb + nx, yb + ny, zf], [xb - nx, yb - ny, zf], [xa - nx, ya - ny, zf], 'liso', 0xf6e6ec);
      }
    }
  }

  // ---------- Ground floor left: terracotta portal, LOLITA CLOTHING ----------
  caja(0, 0.45, 0, 3.0, -0.1, 1.3, 'liso', TERRA);
  caja(3.75, 4.55, 0, 3.0, -0.1, 1.3, 'liso', TERRA);
  caja(0.45, 3.75, 2.4, 3.0, -0.1, 1.3, 'liso', TERRA);
  aviso('frente', 0.9, 3.4, 2.54, 2.88, -0.12, 'LOLITA CLOTHING', {fondo: TERRA, tinta: 0xe0bd9c});
  caja(0.45, 3.75, 0, 2.4, 1.2, 1.3, 'liso', TERRA2);
  caja(0.45, 3.75, 0, 0.1, 0, 1.2, 'liso', 0xb0664c);
  // Double door with panel joints
  caja(1.3, 3.1, 0.1, 2.2, 1.14, 1.2, 'liso', 0x984a35);
  caja(2.18, 2.22, 0.1, 2.2, 1.12, 1.14, 'liso', 0x5f2c20);
  caja(1.24, 1.3, 0.1, 2.26, 1.1, 1.2, 'liso', 0x6f3526);
  caja(3.1, 3.16, 0.1, 2.26, 1.1, 1.2, 'liso', 0x6f3526);
  caja(1.24, 3.16, 2.2, 2.26, 1.1, 1.2, 'liso', 0x6f3526);
  caja(2.3, 2.35, 1.0, 1.35, 1.08, 1.14, 'metal', 0xb8b0a4);

  // ---------- Ground floor right: recessed MACONGA shop ----------
  caja(4.55, W, 0, 0.1, 0, 1.3, 'liso', 0xb0664c);
  caja(4.55, W, 2.55, 3.05, 0, 1.3, 'liso', DARK);
  caja(9.8, W, 0, 2.55, 0, 1.3, 'liso', DARK);
  caja(4.55, 9.8, 0.1, 2.55, 1.2, 1.3, 'liso', DARK2);
  aviso('frente', 4.9, 7.0, 2.62, 2.96, -0.02, 'MACONGA', {fondo: DARK, tinta: 0xf0f0ee});
  // Display window with white surround and security bars
  caja(4.65, 6.75, 0.1, 0.45, 1.05, 1.2, 'liso', WHITE);
  ventana('frente', 4.75, 6.65, 0.45, 2.45, 1.2, {vidrio: 0x8a979b, marco: 0xe4e4e0, grosor: 0.09, saliente: 0.08, nx: 2, ny: 1});
  for (let i = 0; i <= 12; i++) {
    const x = 4.8 + i * 0.148;
    caja(x, x + 0.025, 0.4, 2.5, 1.02, 1.05, 'metal', 0x2a2a2c);
  }
  for (const y of [0.4, 1.4, 2.47]) caja(4.7, 6.7, y, y + 0.04, 1.02, 1.2, 'metal', 0x2a2a2c);
  // Glass entrance
  ventana('frente', 6.95, 7.95, 0.1, 2.4, 1.2, {vidrio: GLASS, marco: FRAME, grosor: 0.09, saliente: 0.08});
  caja(7.75, 7.79, 0.9, 1.5, 1.07, 1.2, 'metal', 0xc0c0bd);
  // Right shop window, light louvres over it
  caja(8.1, 8.25, 0.1, 2.55, 0, 1.3, 'liso', DARK);
  caja(8.25, 9.8, 0.1, 0.65, 0.2, 1.3, 'liso', DARK);
  ventana('frente', 8.32, 9.73, 0.65, 2.1, 1.2, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  for (let i = 0; i < 6; i++) {
    const y = 2.1 + i * 0.075;
    caja(8.25, 9.8, y, y + 0.045, 0.08, 0.16, 'metal', 0xa9abab);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 8.27 + i * 0.186;
    caja(x, x + 0.025, 0.65, 2.1, 0.22, 0.25, 'metal', 0x202124);
  }
  caja(8.25, 9.8, 1.35, 1.39, 0.22, 0.25, 'metal', 0x202124);

  // ---------- Back facade ----------
  ventana('fondo', 1.2, 3.4, 3.9, 5.3, D - 0.08, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.07});
  rejilla(4.2, 9.2, 3.9, 5.3, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.08, {vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.07});
  }, {margenX: 0.2, margenY: 0});
}
