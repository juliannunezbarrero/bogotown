export const medidas = { ancho: 10, fondo: 19.2, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cbb0, CREMA2 = 0xe3d8c2, NEGRO = 0x1d1e21, METAL = 0x232427;
  const VID = 0x2b3338, TINTA = 0xe9dcb8, CORAL = 0xe2583a, AZUL = 0x78b4cb;
  const AMAR = 0xf0c24a, MAGENTA = 0xb52f57, OSC = 0x231c1e;
  const W = 1.6, S = 4.3; // upper facade plane, black / cream split
  const ry = z => 9.6 - 0.07 * (z - 0.2);

  // flat disc parallel to the main facade
  const disco = (cx, cy, r, z, n, col, mat = 'liso') => {
    const P = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), mat, col);
  };
  // thin line on a plane parallel to the facade
  const linea = (xa, ya, xb, yb, z, g, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  };

  // ---------- MASSING ----------
  caja(0.1, S, 0, 8.2, W, 16.5, 'liso', NEGRO);
  caja(S, 10, 0, 8.2, W, 19.1, 'liso', CREMA);
  // walls up to the sloping roof
  pano('frente', 0.1, S, 8.2, ry(W), W, 'liso', NEGRO);
  pano('frente', S, 10, 8.2, ry(W), W, 'liso', CREMA);
  cuad([0.1, 8.2, W], [0.1, 8.2, 16.5], [0.1, ry(16.5), 16.5], [0.1, ry(W), W], 'liso', NEGRO);
  cuad([10, 8.2, W], [10, 8.2, 19.1], [10, ry(19.1), 19.1], [10, ry(W), W], 'liso', CREMA);
  cuad([S, 8.2, 16.5], [S, 8.2, 19.1], [S, ry(19.1), 19.1], [S, ry(16.5), 16.5], 'liso', CREMA);
  pano('fondo', 0.1, S, 8.2, ry(16.5), 16.5, 'liso', NEGRO);
  pano('fondo', S, 10, 8.2, ry(19.1), 19.1, 'liso', CREMA);

  // ---------- ROOF: dark corrugated sheet with front overhang ----------
  const hoja = (x0, x1, z0, z1, d, col) =>
    cuad([x0, ry(z0) + d, z0], [x1, ry(z0) + d, z0], [x1, ry(z1) + d, z1], [x0, ry(z1) + d, z1], 'metal', col);
  hoja(0.05, S, 0.2, 16.5, 0.05, 0x34363a);
  hoja(S, 10, 0.2, 19.15, 0.05, 0x34363a);
  hoja(0.05, 10, 0.2, W, 0, 0x26272a);
  caja(0.05, 10, ry(0.2) - 0.03, ry(0.2) + 0.06, 0.18, 0.26, 'metal', 0x2a2b2e);
  for (let i = 0; i < 40; i++) {
    const x = 0.1 + i * 0.25;
    caja(x, x + 0.1, ry(0.2) + 0.04, ry(0.2) + 0.12, 0.18, 0.4, 'metal', 0x34363a);
    hoja(x, x + 0.05, 0.27, W, -0.02, 0x111214);
    hoja(x, x + 0.08, 0.4, x < S - 0.1 ? 16.5 : 19.1, 0.09, 0x43464a);
  }
  // overhang purlin and braces
  caja(0.1, 10, 9.4, 9.5, 0.75, 0.83, 'metal', METAL);
  for (const x of [0.2, 2.2, 4.35, 6.2, 8.1, 9.9]) {
    caja(x - 0.03, x + 0.03, 9.36, 9.44, 0.35, W, 'metal', METAL);
    cuad([x, 9.05, W], [x, 9.13, W], [x, 9.44, 0.75], [x, 9.36, 0.75], 'metal', METAL);
    caja(x - 0.03, x + 0.03, 9.36, ry(0.35) + 0.02, 0.3, 0.38, 'metal', METAL);
  }

  // ---------- BLACK HALF: giant vinyl record ----------
  const vx = 2.15, vy = 6.75;
  disco(vx, vy, 1.6, 1.58, 40, 0x35363a);
  disco(vx, vy, 1.54, 1.568, 40, 0x18191b);
  let zz = 1.556;
  for (let k = 0; k < 5; k++) {
    disco(vx, vy, 1.4 - k * 0.17, zz, 40, k % 2 ? 0x1b1c1e : 0x2b2c30);
    zz -= 0.011;
  }
  for (const a of [0.5, 0.68, 3.64, 3.82]) {
    const c = Math.cos(a), s = Math.sin(a), c2 = Math.cos(a + 0.13), s2 = Math.sin(a + 0.13);
    cuad([vx + 0.55 * c, vy + 0.55 * s, zz], [vx + 1.5 * c, vy + 1.5 * s, zz],
      [vx + 1.5 * c2, vy + 1.5 * s2, zz], [vx + 0.55 * c2, vy + 0.55 * s2, zz], 'liso', 0x3e4045);
  }
  disco(vx, vy, 0.5, zz - 0.012, 28, 0x8b8b8a);
  disco(vx, vy, 0.44, zz - 0.024, 28, 0x2a2a2c);
  for (let k = -2; k <= 2; k++) {
    const h = 0.38 - Math.abs(k) * 0.07;
    pano('frente', vx - h, vx + h, vy + k * 0.14 - 0.035, vy + k * 0.14 + 0.035, zz - 0.036, 'liso', 0xa5a5a2);
  }
  disco(vx, vy, 0.06, zz - 0.048, 12, 0x101010);
  aviso('frente', 1.0, 3.3, 4.25, 4.85, 1.57, 'Music Box', { fondo: NEGRO, tinta: 0xf2f2f2 });
  caja(0.1, S, 3.2, 3.7, 1.45, W, 'liso', 0x17181a);

  // black half, ground floor
  ventana('frente', 0.35, 4.05, 0.3, 2.9, W, { vidrio: 0x1d2529, marco: 0x111214, nx: 4, ny: 1, grosor: 0.08 });
  caja(0.1, S, 0, 0.28, 1.5, W, 'concreto', 0x4a4a4a);

  // ---------- CREAM HALF, GROUND FLOOR ----------
  // set-back entrance on the left
  ventana('frente', 4.55, 5.8, 0.08, 2.75, W, { vidrio: VID, marco: 0x141516, nx: 1, ny: 1, grosor: 0.1 });
  pano('frente', 4.65, 5.7, 2.28, 2.34, 1.53, 'liso', 0x141516);
  disco(5.175, 1.5, 0.46, 1.535, 28, TINTA);
  disco(5.175, 1.5, 0.42, 1.523, 28, 0x20272b);
  for (const y of [1.2, 1.76]) pano('frente', 4.9, 5.45, y, y + 0.025, 1.511, 'liso', TINTA);
  aviso('frente', 4.72, 5.63, 1.35, 1.65, 1.499, 'FRESH', { fondo: 0x20272b, tinta: TINTA });
  caja(5.92, 6.32, 0, 3.2, 1.3, W, 'liso', CREMA2);

  // forward shopfront with recessed door
  caja(6.35, 10, 0, 3.2, 0.4, W, 'liso', 0x2a2826);
  caja(6.35, 6.6, 0, 3.2, 0.02, 0.4, 'liso', CREMA2);
  caja(9.8, 10, 0, 3.2, 0.02, 0.4, 'liso', CREMA2);
  caja(6.6, 7.75, 0, 2.95, 0.08, 0.4, 'liso', 0x1b1c1e);
  caja(8.9, 9.8, 0, 2.95, 0.08, 0.4, 'liso', 0x1b1c1e);
  caja(6.6, 9.8, 2.95, 3.2, 0.04, 0.4, 'liso', 0x1b1c1e);
  ventana('frente', 6.62, 7.73, 0.12, 2.93, 0.08, { vidrio: VID, marco: 0x131415, grosor: 0.06 });
  ventana('frente', 8.92, 9.78, 0.12, 2.93, 0.08, { vidrio: 0x3a3430, marco: 0x131415, grosor: 0.06 });
  ventana('frente', 7.77, 8.88, 0.05, 2.93, 0.4, { vidrio: VID, marco: 0x101112, grosor: 0.1 });
  caja(8.68, 8.72, 0.8, 1.6, 0.3, 0.4, 'metal', 0x8a8a88);
  // timber blinds behind the right pane, read as fine slats
  for (let k = 0; k < 16; k++) pano('frente', 9.0, 9.7, 0.3 + k * 0.16, 0.33 + k * 0.16, 0.062, 'liso', 0x5b4638);
  const rotulo = (a, b) => {
    aviso('frente', a + 0.12, b - 0.12, 1.55, 1.95, 0.035, 'Fresh', { fondo: 0x262c2f, tinta: TINTA });
    for (const y of [1.44, 1.5, 2.0]) pano('frente', a + 0.08, b - 0.08, y, y + 0.03, 0.045, 'liso', TINTA);
    aviso('frente', a + 0.2, b - 0.2, 2.07, 2.2, 0.035, 'THE MELODY', { fondo: 0x262c2f, tinta: TINTA });
  };
  rotulo(6.65, 7.7);
  rotulo(8.92, 9.78);
  pano('frente', 7.92, 8.62, 1.55, 2.6, 0.32, 'liso', 0xd8432f);
  caja(7.92, 8.62, 1.55, 2.6, 0.325, 0.4, 'liso', 0xd8432f);
  aviso('frente', 7.97, 8.57, 2.02, 2.24, 0.305, 'MOVEMENT', { fondo: 0xd8432f, tinta: 0xf6e3cf });
  aviso('frente', 7.97, 8.57, 1.78, 2.0, 0.305, 'FRESH', { fondo: 0xd8432f, tinta: 0xf6e3cf });

  // ---------- THIN DARK CANOPY AND POSTS ----------
  caja(0.1, 10, 3.06, 3.2, -1.3, 0.02, 'metal', METAL);
  caja(0.1, 6.35, 3.06, 3.2, 0.02, W, 'metal', METAL);
  for (const x of [0.2, 4.0, 6.4]) caja(x - 0.04, x + 0.04, 0, 3.08, -1.28, -1.2, 'metal', METAL);
  for (const x of [5.1, 7.2, 9.3]) caja(x - 0.05, x + 0.05, 2.94, 3.07, -0.7, -0.6, 'liso', 0xf3ead2);

  // ---------- BALCONY ----------
  caja(S - 0.1, 10, 3.2, 3.72, -0.05, W, 'liso', CREMA2);
  caja(S - 0.1, 10, 3.68, 3.75, -0.08, W, 'liso', 0xcabda3);
  baranda('frente', S - 0.05, 9.95, 3.74, 0, { alto: 0.95, color: 0x1f2022, cada: 0.7 });
  baranda('izq', 0, W, 3.74, S - 0.05, { alto: 0.95, color: 0x1f2022, cada: 0.7 });
  baranda('der', 0, W, 3.74, 9.95, { alto: 0.95, color: 0x1f2022, cada: 0.7 });
  for (const y of [4.0, 4.23, 4.46]) caja(S - 0.05, 9.95, y, y + 0.025, -0.01, 0.015, 'metal', 0x1f2022);
  // balcony flowerpots
  [4.6, 5.7, 6.1, 6.9, 7.5, 8.0, 8.5, 9.0, 9.5].forEach((x, i) => {
    caja(x - 0.14, x + 0.14, 3.74, 4.05, 0.2, 0.48, 'liso', 0x2c2d30);
    const h = 0.4 + (i % 3) * 0.14;
    for (let k = 0; k < 5; k++) {
      const a = k * 1.257 + i, c = Math.cos(a), s = Math.sin(a);
      cuad([x, 4.03, 0.34], [x + 0.16 * c - 0.07 * s, 4.05 + h * 0.6, 0.34 + 0.12 * s + 0.07 * c],
        [x + 0.27 * c, 4.05 + h, 0.34 + 0.2 * s],
        [x + 0.16 * c + 0.07 * s, 4.05 + h * 0.6, 0.34 + 0.12 * s - 0.07 * c], 'liso', k % 2 ? 0x4f7d3a : 0x6b9a48);
    }
  });

  // ---------- UPPER FLOOR OPENINGS ----------
  rejilla(4.42, 5.3, 3.76, 5.85, 4, 8, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.585, 'liso', [0xb59a70, 0x8f7650, 0xc9b48c, 0x776548, 0xa88b62][(i * 2 + j * 3) % 5]);
  }, { margenX: 0.012, margenY: 0.012 });
  ventana('frente', 5.32, 6.25, 3.76, 5.85, W, { vidrio: 0x1c2226, marco: 0x17181a });
  ventana('frente', 6.85, 9.65, 3.76, 5.85, W, { vidrio: 0x39464d, marco: 0x17181a, nx: 2, ny: 1 });

  // ---------- "SUENA RETRO FRESH" MURAL ----------
  const mx0 = 4.75, mx1 = 9.6, my0 = 6.12, my1 = 8.75, hor = 6.95;
  pano('frente', mx0, mx1, my0, my1, 1.585, 'liso', OSC);
  pano('frente', mx0 + 0.04, mx1 - 0.04, my0 + 0.04, hor, 1.572, 'liso', 0xe0d0b0);
  pano('frente', mx0 + 0.04, mx1 - 0.04, hor, my1 - 0.04, 1.572, 'liso', AZUL);
  rejilla(mx0 + 0.08, mx1 - 0.08, hor + 0.05, my1 - 0.08, 32, 12, (a0, a1, y0, y1) => {
    const x = (a0 + a1) / 2, y = (y0 + y1) / 2;
    pano('frente', x - 0.018, x + 0.018, y - 0.018, y + 0.018, 1.559, 'liso', 0x2b4b5b);
  });
  // perspective floor
  const mc = (mx0 + mx1) / 2;
  for (let k = -4; k <= 4; k++) {
    linea(mc + k * 0.27, hor, mc + k * 0.52, my0 + 0.04, 1.559, 0.02, OSC);
  }
  for (const y of [6.3, 6.53, 6.7, 6.83]) pano('frente', mx0 + 0.04, mx1 - 0.04, y, y + 0.018, 1.559, 'liso', OSC);
  // sun and mirror ball
  disco(mc, 7.95, 0.76, 1.547, 32, OSC);
  disco(mc, 7.95, 0.73, 1.535, 32, AMAR);
  disco(mc, 8.44, 0.2, 1.523, 20, 0x4c5358);
  disco(mc, 8.44, 0.175, 1.511, 20, 0xc4ccd0);
  for (let k = -1; k <= 1; k++) {
    pano('frente', mc - 0.15, mc + 0.15, 8.435 + k * 0.08, 8.447 + k * 0.08, 1.5, 'liso', 0x596268);
    pano('frente', mc + k * 0.08 - 0.006, mc + k * 0.08 + 0.006, 8.3, 8.58, 1.5, 'liso', 0x596268);
  }
  // block letters: strokes in a unit cell
  const letras = [
    [[0, 0.38, 0, 1], [0.38, 1, 0.74, 1], [0.38, 0.85, 0.36, 0.6]],
    [[0, 0.36, 0, 1], [0.36, 1, 0.78, 1], [0.66, 1, 0.52, 0.78], [0.36, 0.9, 0.36, 0.56], [0.62, 1, 0, 0.38]],
    [[0, 0.38, 0, 1], [0.38, 1, 0.77, 1], [0.38, 0.88, 0.39, 0.61], [0.38, 1, 0, 0.23]],
    [[0, 1, 0.77, 1], [0, 0.36, 0.4, 0.77], [0.36, 1, 0.4, 0.61], [0.64, 1, 0.2, 0.4], [0, 1, 0, 0.23]],
    [[0, 0.36, 0, 1], [0.64, 1, 0, 1], [0.36, 0.64, 0.38, 0.62]]
  ];
  const lw = 0.6, lh = 1.12, lx = 5.55, ly = 7.08;
  letras.forEach((tr, i) => {
    const x = lx + i * (lw + 0.07);
    for (const [a, b, c, d] of tr) {
      const x0 = x + a * lw, x1 = x + b * lw, y0 = ly + c * lh, y1 = ly + d * lh;
      caja(x0 - 0.025, x1 + 0.025, y0 - 0.17, y1 + 0.025, 1.505, W, 'liso', OSC);
      pano('frente', x0, x1, y0 - 0.14, y0 - 0.02, 1.493, 'liso', c === 0 ? AMAR : 0x8f2f28);
      caja(x0, x1, y0, y1, 1.46, W, 'liso', CORAL);
    }
  });
  // small name plates
  for (const [a, b, t] of [[5.1, 6.05, 'SUENA'], [8.25, 9.2, 'RETRO']]) {
    caja(a - 0.03, b + 0.03, 8.33, 8.7, 1.52, W, 'liso', OSC);
    aviso('frente', a, b, 8.36, 8.67, 1.507, t, { fondo: 0xe8d6ae, tinta: 0x231c1e });
  }
  // roller skates, mirrored
  const patin = (ox, s) => {
    const q = (pts, z, col) => cuad(...pts.map(([x, y]) => [ox + s * x, y, z]), 'liso', col);
    // dark outline, then coloured boot
    q([[0.02, 6.6], [0.0, 7.62], [0.56, 7.72], [0.6, 6.6]], 1.482, OSC);
    q([[0.5, 6.6], [0.5, 7.16], [0.95, 6.98], [1.12, 6.6]], 1.482, OSC);
    q([[0.06, 6.64], [0.04, 7.58], [0.52, 7.67], [0.56, 6.64]], 1.469, MAGENTA);
    q([[0.5, 6.64], [0.5, 7.1], [0.92, 6.94], [1.07, 6.64]], 1.469, MAGENTA);
    q([[0.8, 6.64], [0.76, 6.98], [0.94, 6.92], [1.07, 6.64]], 1.456, 0xdb6684);
    q([[0.38, 7.0], [0.38, 7.55], [0.52, 7.6], [0.58, 7.05]], 1.456, 0xf0dfb8);
    for (let k = 0; k < 4; k++) {
      q([[0.34, 7.06 + k * 0.13], [0.34, 7.09 + k * 0.13], [0.62, 7.13 + k * 0.13], [0.62, 7.1 + k * 0.13]], 1.444, AMAR);
    }
    q([[0.0, 6.52], [0.0, 6.64], [1.12, 6.64], [1.12, 6.52]], 1.456, AMAR);
    q([[0.15, 6.4], [0.15, 6.52], [0.95, 6.52], [0.95, 6.4]], 1.469, OSC);
    for (const x of [0.2, 0.88]) {
      disco(ox + s * x, 6.36, 0.17, 1.446, 16, OSC);
      disco(ox + s * x, 6.36, 0.14, 1.434, 16, AMAR);
      disco(ox + s * x, 6.36, 0.055, 1.422, 10, MAGENTA);
    }
    // solid backing ties the skate to the wall
    const a = ox + s * 0.1, b = ox + s * 0.54;
    caja(Math.min(a, b), Math.max(a, b), 6.6, 7.55, 1.488, W, 'liso', OSC);
  };
  patin(4.68, 1);
  patin(9.67, -1);

  // ---------- REAR ELEVATIONS (inferred) ----------
  for (const y of [1.0, 4.6]) {
    rejilla(4.7, 9.6, y, y + 1.5, 3, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 19.1, { vidrio: 0x46545c, marco: 0x2a2b2d, nx: 2 }), { margenX: 0.25, margenY: 0 });
    ventana('fondo', 1.2, 3.2, y, y + 1.5, 16.5, { vidrio: 0x46545c, marco: 0x3a3b3d, nx: 2 });
  }
  caja(S, 10, 3.35, 3.5, 19.08, 19.15, 'liso', CREMA2);
}
