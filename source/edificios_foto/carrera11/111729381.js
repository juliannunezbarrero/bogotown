export const medidas = { ancho: 13.7, fondo: 27.6, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x7d5a4c, BRICK2 = 0x6c4c41, WOOD = 0x3b302b, WHITE = 0xf0eee6;
  const GLASS = 0x3a464e, TILE = 0xb5765a, TILE2 = 0x94593f, STONE = 0xb9a988;
  const E = 5.7, K = 0.895;            // eave height and roof slope
  const RX = 8.625, RY = E + K * 5.025; // main ridge

  // ---------- helpers ----------
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  // tiled slope: a-b is the eave, d-c is the ridge side
  const faldon = (a, b, c, d, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 0.76) / n, t2 = (i + 1) / n;
      cuad(mix(a, d, t0), mix(b, c, t0), mix(b, c, t1), mix(a, d, t1), 'liso', TILE);
      cuad(mix(a, d, t1), mix(b, c, t1), mix(b, c, t2), mix(a, d, t2), 'liso', TILE2);
    }
  };
  // oblique bar on a front plane, with thickness
  const barra = (x0, y0, x1, y1, w, p, s, mat, col) => {
    const dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2, z = p - s;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], mat, col);
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 + nx, y1 + ny, p], [x0 + nx, y0 + ny, p], mat, col);
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], mat, col);
  };
  const vent = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: GLASS, marco: WHITE, grosor: 0.08, saliente: 0.06, nx: nx, ny: ny });

  // ---------- volumes ----------
  caja(3.9, 13.35, 0, 5.65, 1.0, 27.1, 'ladrillo', BRICK);
  caja(3.9, 7.9, 0, 5.7, 0.35, 1.1, 'ladrillo', BRICK);
  caja(0.6, 4.0, 0, 5.65, 19.1, 27.1, 'ladrillo', BRICK);
  // brick plinth
  caja(7.9, 13.4, 0, 0.45, 0.94, 1.05, 'ladrillo', BRICK2);
  caja(3.88, 7.92, 0, 0.45, 0.29, 0.4, 'ladrillo', BRICK2);
  // eaves
  caja(3.6, 13.65, 5.56, E, 0.7, 27.4, 'liso', WOOD);
  caja(0.3, 3.7, 5.56, E, 18.8, 27.4, 'liso', WOOD);

  // ---------- main hipped roof ----------
  const zr0 = 5.725, zr1 = 22.375;
  faldon([3.6, E, 0.7], [13.65, E, 0.7], [RX, RY, zr0], [RX, RY, zr0], 18);
  faldon([13.65, E, 27.4], [3.6, E, 27.4], [RX, RY, zr1], [RX, RY, zr1], 14);
  faldon([3.6, E, 27.4], [3.6, E, 0.7], [RX, RY, zr0], [RX, RY, zr1], 18);
  faldon([13.65, E, 0.7], [13.65, E, 27.4], [RX, RY, zr1], [RX, RY, zr0], 18);
  caja(RX - 0.1, RX + 0.1, RY - 0.1, RY + 0.07, zr0 - 0.05, zr1 + 0.05, 'liso', TILE2);

  // rear wing roof
  const wy = E + K * 4.3;
  faldon([0.3, E, 18.8], [3.6, E, 18.8], [7.9, wy, 23.1], [4.6, wy, 23.1], 14);
  faldon([3.6, E, 27.4], [0.3, E, 27.4], [4.6, wy, 23.1], [7.9, wy, 23.1], 14);
  faldon([0.3, E, 27.4], [0.3, E, 18.8], [4.6, wy, 23.1], [4.6, wy, 23.1], 14);
  caja(4.55, 7.9, wy - 0.1, wy + 0.06, 23.0, 23.2, 'liso', TILE2);

  // ---------- front half-timbered gable ----------
  const gx = 5.95, gy = E + K * 2.35, gz = 3.05, P = 0.35;
  cuad([3.6, E, P], [8.3, E, P], [gx, gy, P], [(3.6 + gx) / 2, (E + gy) / 2, P], 'ladrillo', BRICK);
  faldon([3.6, E, 0.7], [3.6, E, 0.05], [gx, gy, 0.05], [gx, gy, gz], 9);
  faldon([8.3, E, 0.05], [8.3, E, 0.7], [gx, gy, gz], [gx, gy, 0.05], 9);
  caja(gx - 0.09, gx + 0.09, gy - 0.1, gy + 0.05, 0.05, gz, 'liso', TILE2);
  // verge boards
  barra(3.6, E - 0.1, gx, gy - 0.1, 0.2, P, 0.28, 'liso', WOOD);
  barra(8.3, E - 0.1, gx, gy - 0.1, 0.2, P, 0.28, 'liso', WOOD);
  // horizontal timbers
  caja(3.84, 7.96, 2.95, 3.2, 0.2, 0.4, 'liso', WOOD);
  for (let i = 0; i < 11; i++) {
    const x = 3.95 + i * 0.38;
    caja(x, x + 0.13, 2.8, 2.96, 0.22, 0.4, 'liso', WOOD);
  }
  caja(3.84, 7.96, 5.3, 5.5, 0.26, 0.4, 'liso', WOOD);
  caja(4.85, 7.05, 6.45, 6.6, 0.27, 0.4, 'liso', WOOD);
  // posts
  [3.88, 5.12, 6.62, 7.78].forEach(x => caja(x, x + 0.15, 3.2, 5.3, 0.27, 0.4, 'liso', WOOD));
  caja(gx - 0.08, gx + 0.08, 5.5, 7.55, 0.265, 0.4, 'liso', WOOD);
  // braces
  barra(gx, 7.1, 4.3, 5.5, 0.15, P, 0.07, 'liso', WOOD);
  barra(gx, 7.1, 7.6, 5.5, 0.15, P, 0.07, 'liso', WOOD);
  barra(gx, 5.5, 5.1, 6.5, 0.13, P, 0.07, 'liso', WOOD);
  barra(gx, 5.5, 6.8, 6.5, 0.13, P, 0.07, 'liso', WOOD);
  barra(4.05, 3.3, 5.12, 5.2, 0.14, P, 0.07, 'liso', WOOD);
  barra(7.8, 3.3, 6.78, 5.2, 0.14, P, 0.07, 'liso', WOOD);
  // gable windows
  vent('frente', 5.29, 6.6, 3.85, 5.12, P, 3, 2);
  caja(5.27, 6.62, 3.74, 3.85, 0.24, 0.4, 'liso', WOOD);
  for (let k = 0; k < 3; k++) {
    const a = 4.75 + k * 0.85, b = a + 0.62, y0 = 1.05, y1 = 2.4;
    vent('frente', a, b, y0, y1, P, 1, 1);
    const w = (b - a - 0.14) / 2, h = (y1 - y0 - 0.14) / 4;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) {
      const xa = a + 0.07 + i * w, ya = y0 + 0.07 + j * h;
      barra(xa, ya, xa + w, ya + h, 0.025, P, 0.045, 'liso', WHITE);
      barra(xa, ya + h, xa + w, ya, 0.025, P, 0.045, 'liso', WHITE);
    }
    caja(a - 0.05, b + 0.05, y0 - 0.1, y0, 0.25, 0.4, 'ladrillo', BRICK2);
  }

  // ---------- main front, right section ----------
  [[8.55, 10.05], [10.95, 12.45]].forEach(v => {
    [[1.05, 2.35], [3.8, 5.1]].forEach(h => {
      vent('frente', v[0], v[1], h[0], h[1], 1.0, 4, 3);
      // thicker central mullion between casements
      const m = (v[0] + v[1]) / 2;
      caja(m - 0.04, m + 0.04, h[0], h[1], 0.93, 1.02, 'liso', WHITE);
      caja(v[0] - 0.08, v[1] + 0.08, h[0] - 0.1, h[0], 0.88, 1.02, 'ladrillo', BRICK2);
      caja(v[0] - 0.08, v[1] + 0.08, h[1], h[1] + 0.16, 0.96, 1.02, 'ladrillo', BRICK2);
    });
  });
  // gutter and downpipes
  caja(8.3, 13.65, 5.58, 5.72, 0.6, 0.72, 'metal', 0x2f3230);
  caja(8.0, 8.1, 0, 5.6, 0.88, 1.02, 'metal', 0x2f3230);
  caja(13.05, 13.15, 0, 5.6, 0.88, 1.02, 'metal', 0x2f3230);
  caja(12.98, 13.22, 5.25, 5.5, 0.84, 1.02, 'metal', 0x2f3230);
  // pale stone quoins
  [[0.6, 0.35], [2.15, 0.4], [3.5, 0.5], [4.25, 0.25]].forEach(q =>
    caja(13.16, 13.38, q[0], q[0] + q[1], 0.97, 1.35, 'concreto', STONE));

  // front dormer
  caja(9.65, 10.95, 6.5, 7.5, 1.76, 2.75, 'liso', WOOD);
  vent('frente', 9.75, 10.85, 6.82, 7.4, 1.76, 6, 2);
  inclinado(9.5, 11.1, 7.5, 1.55, 7.89, 3.15, 'liso', TILE);
  caja(9.5, 11.1, 7.42, 7.5, 1.55, 1.8, 'liso', WOOD);

  // left dormer
  caja(4.66, 5.65, 6.5, 7.5, 8.0, 9.4, 'liso', WOOD);
  vent('izq', 8.1, 9.3, 6.82, 7.4, 4.66, 6, 2);
  cuad([4.45, 7.5, 7.85], [4.45, 7.5, 9.55], [6.05, 7.89, 9.55], [6.05, 7.89, 7.85], 'liso', TILE);
  caja(4.45, 4.7, 7.42, 7.5, 7.85, 9.55, 'liso', WOOD);

  // ---------- chimney (right side) ----------
  caja(12.7, 13.6, 0, 8.1, 2.3, 3.3, 'ladrillo', BRICK);
  caja(12.64, 13.66, 7.75, 7.9, 2.24, 3.36, 'ladrillo', BRICK2);
  caja(12.6, 13.68, 8.1, 8.28, 2.2, 3.4, 'ladrillo', BRICK2);
  caja(12.85, 13.05, 8.28, 8.55, 2.65, 2.95, 'liso', 0x8a4f3a);
  caja(13.2, 13.4, 8.28, 8.55, 2.65, 2.95, 'liso', 0x8a4f3a);

  // ---------- left side ----------
  const lado = (cara, p, a, b, y0, y1, nx, ny) => {
    vent(cara, a, b, y0, y1, p, nx, ny);
    if (cara === 'izq') caja(p - 0.1, p + 0.02, y0 - 0.1, y0, a - 0.06, b + 0.06, 'ladrillo', BRICK2);
    else caja(p - 0.02, p + 0.1, y0 - 0.1, y0, a - 0.06, b + 0.06, 'ladrillo', BRICK2);
  };
  [2.6, 8.0, 11.6, 15.2].forEach(z => {
    lado('izq', 3.9, z, z + 1.2, 3.8, 5.1, 4, 3);
    lado('izq', 3.9, z, z + 1.2, 1.05, 2.35, 4, 3);
  });
  // side entrance
  caja(3.82, 3.95, 0, 2.3, 5.2, 6.3, 'liso', WOOD);
  caja(3.79, 3.9, 0.1, 2.15, 5.3, 6.2, 'liso', 0x55342a);
  caja(3.6, 3.95, 2.4, 2.52, 5.0, 6.5, 'liso', TILE2);
  lado('izq', 3.9, 5.3, 6.2, 3.8, 5.1, 3, 3);
  // timber string course
  caja(3.84, 3.95, 2.95, 3.15, 0.35, 19.1, 'liso', WOOD);

  // rear wing: left and street-facing sides
  [20.3, 22.5, 24.7].forEach(z => {
    lado('izq', 0.6, z, z + 1.2, 3.8, 5.1, 4, 3);
    lado('izq', 0.6, z, z + 1.2, 1.05, 2.35, 4, 3);
  });
  vent('frente', 1.5, 2.8, 3.8, 5.1, 19.1, 4, 3);
  vent('frente', 1.5, 2.8, 1.05, 2.35, 19.1, 4, 3);

  // ---------- right side ----------
  lado('der', 13.35, 1.55, 2.1, 3.8, 5.1, 2, 3);
  lado('der', 13.35, 4.3, 5.7, 1.4, 5.1, 3, 8);
  [7.6, 11.2, 14.8, 18.4, 22.0, 24.8].forEach(z => {
    lado('der', 13.35, z, z + 1.3, 3.8, 5.1, 4, 3);
    lado('der', 13.35, z, z + 1.3, 1.05, 2.35, 4, 3);
  });

  // ---------- back ----------
  [1.5, 4.6, 8.0, 11.1].forEach((x, i) => {
    vent('fondo', x, x + 1.4, 3.8, 5.1, 27.1, 4, 3);
    if (i !== 2) vent('fondo', x, x + 1.4, 1.05, 2.35, 27.1, 4, 3);
  });
  caja(8.1, 9.3, 0, 2.3, 27.05, 27.17, 'liso', WOOD);
  caja(8.2, 9.2, 0.1, 2.2, 27.1, 27.2, 'liso', 0x55342a);
}
