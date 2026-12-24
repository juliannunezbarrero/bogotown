export const medidas = { ancho: 10.8, fondo: 9.7, alto: 4.32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65f45, BRICK2 = 0xb56a49, CAP = 0x9a5238;
  const GREEN = 0x2f5a3d, GREEN_D = 0x21432d, FENCE = 0x1f2b26;
  const STONE = 0x6f6a60, WHITE = 0xdfe3e2, GLASS = 0x33424a, SKY = 0xc3d0d3;

  // ---------- Massing: enclosed low pavilion following the lot ----------
  const A = [1.95, 0.45], B = [9.7, 0.45], C = [10.7, 9.22], D = [7.6, 9.6], E = [0.1, 6.65];
  caja(2.1, 9.6, 0, 3.3, 0.5, 7.3, 'ladrillo', BRICK);

  const wall = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  // piece lying on an oblique wall, pushed outwards by d
  const onWall = (p, q, t0, t1, y0, y1, d, mat, col) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    let nx = dz / L, nz = -dx / L;
    const mx = (p[0] + q[0]) / 2 - 5.8, mz = (p[1] + q[1]) / 2 - 5;
    if (nx * mx + nz * mz < 0) { nx = -nx; nz = -nz; }
    const at = t => [p[0] + dx * t + nx * d, p[1] + dz * t + nz * d];
    wall(at(t0), at(t1), y0, y1, mat, col);
  };

  const edges = [[A, B], [B, C], [C, D], [D, E], [E, A]];
  for (const [p, q] of edges) {
    wall(p, q, 0, 2.65, 'ladrillo', BRICK);
    wall(p, q, 2.65, 3.5, 'metal', GREEN);
  }

  // Sides and back: stone plinth, brick pilasters, panel joints
  const sides = [[B, C, 3], [D, E, 3], [E, A, 2], [C, D, 1]];
  for (const [p, q, n] of sides) {
    onWall(p, q, 0.01, 0.99, 0, 0.9, 0.015, 'concreto', STONE);
    for (let i = 1; i < n; i++) {
      onWall(p, q, i / n - 0.03, i / n + 0.03, 0, 3.4, 0.03, 'ladrillo', BRICK2);
    }
    for (let k = 1; k < 4; k++) {
      const y = 2.65 + k * 0.21;
      onWall(p, q, 0.01, 0.99, y, y + 0.025, 0.02, 'metal', GREEN_D);
    }
  }
  // Small rear windows
  for (const t of [0.17, 0.5, 0.83]) {
    onWall(D, E, t - 0.08, t + 0.08, 1.2, 2.3, 0.025, 'liso', FENCE);
    onWall(D, E, t - 0.07, t + 0.07, 1.27, 2.23, 0.04, 'vidrio', GLASS);
  }

  // ---------- Main roof ----------
  const M = [3.85, 8.125];
  const R = 3.42;
  const v = p => [p[0], R, p[1]];
  cuad(v(A), v(B), v(C), v(D), 'metal', 0x7d827e);
  cuad(v(A), v(D), v(M), v(E), 'metal', 0x7d827e);

  // ---------- White translucent roof behind the green panel ----------
  const sx0 = 4.8, sx1 = 8.2, sz0 = 2.2, sz1 = 6.6, sm = 4.4, ye = 3.88, yr = 4.27;
  caja(sx0, sx1, 3.25, ye, sz0, sz1, 'liso', WHITE);
  ventana('frente', sx0 + 0.05, sx1 - 0.05, 3.45, ye - 0.02, sz0, {vidrio: SKY, marco: WHITE, grosor: 0.05, nx: 5, ny: 1});
  ventana('fondo', sx0 + 0.05, sx1 - 0.05, 3.45, ye - 0.02, sz1, {vidrio: SKY, marco: WHITE, grosor: 0.05, nx: 5, ny: 1});
  inclinado(sx0, sx1, ye, sz0, yr, sm, 'liso', WHITE);
  inclinado(sx0, sx1, yr, sm, ye, sz1, 'liso', WHITE);
  for (const x of [sx0, sx1]) {
    cuad([x, ye, sz0], [x, yr, sm], [x, yr, sm], [x, ye, sz1], 'liso', WHITE);
  }
  const bay = (sx1 - sx0) / 5;
  for (let i = 0; i < 5; i++) {
    const a = sx0 + i * bay + 0.05, b = sx0 + (i + 1) * bay - 0.05;
    inclinado(a, b, ye + 0.025, sz0 + 0.05, yr + 0.015, sm - 0.05, 'vidrio', SKY);
    inclinado(a, b, yr + 0.015, sm + 0.05, ye + 0.025, sz1 - 0.05, 'vidrio', SKY);
  }
  caja(sx0, sx1, yr - 0.05, yr + 0.04, sm - 0.05, sm + 0.05, 'metal', WHITE);

  // ---------- Main facade ----------
  // Ribbed green metal panel above the brick
  caja(1.98, 9.24, 2.65, 3.52, 0.36, 0.5, 'metal', GREEN);
  for (let k = 1; k < 6; k++) {
    const y = 2.65 + k * 0.145;
    pano('frente', 1.98, 9.24, y, y + 0.02, 0.35, 'metal', GREEN_D);
  }
  for (const x of [5.45, 7.4]) pano('frente', x, x + 0.025, 2.65, 3.52, 0.345, 'metal', GREEN_D);
  caja(1.98, 9.24, 3.5, 3.55, 0.34, 0.5, 'metal', GREEN_D);

  // Brick piers with stepped caps
  const piers = [[2.02, 2.42], [3.55, 4.05], [6.85, 7.35], [9.22, 9.68]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 3.3, 0.01, 0.5, 'ladrillo', BRICK2);
    caja(a + 0.06, b - 0.06, 3.3, 3.42, 0.06, 0.48, 'ladrillo', CAP);
    caja(a + 0.12, b - 0.12, 3.42, 3.54, 0.12, 0.46, 'ladrillo', BRICK2);
    caja(a + 0.17, b - 0.17, 3.54, 3.63, 0.18, 0.42, 'ladrillo', CAP);
  }

  // Bays: rubble stone base, coping, fence in front of the brick infill
  const tones = [0x8a8375, 0x777064, 0x9a9080, 0x686359, 0x887a66, 0x7e7b73];
  for (let s = 0; s < 3; s++) {
    const a = piers[s][1], b = piers[s + 1][0], w = b - a;
    caja(a, b, 0, 0.92, 0.08, 0.48, 'concreto', 0x55514a);
    const n = Math.round(w / 0.36), sw = w / n, h = 0.225;
    for (let r = 0; r < 4; r++) {
      const off = (r % 2) * sw * 0.5;
      for (let i = 0; i <= n; i++) {
        const j = ((i * 7 + r * 5 + s * 3) % 5) * 0.012;
        const x0 = Math.max(a + 0.01, a + i * sw - off + 0.015 + j);
        const x1 = Math.min(b - 0.01, a + (i + 1) * sw - off - 0.015);
        if (x1 - x0 < 0.06) continue;
        const y0 = r * h + 0.015 + j * 0.5, y1 = (r + 1) * h - 0.012;
        const k = 0.025;
        cuad([x0 + k, y0, 0.06], [x1, y0 + j * 0.6, 0.06], [x1 - k, y1, 0.06], [x0, y1 - j * 0.6, 0.06],
          'concreto', tones[(i * 5 + r * 3 + s) % 6]);
      }
    }
    caja(a, b, 0.9, 0.96, 0.06, 0.48, 'concreto', 0x7c776c);
    baranda('frente', a, b, 0.96, 0.2, {alto: 1.58, color: FENCE, cada: 0.14});
    for (const y of [1.08, 1.72, 2.36]) {
      caja(a, b, y, y + 0.04, 0.18, 0.22, 'metal', FENCE);
    }
  }

  // Narrow dark opening beside the right-hand pier
  ventana('frente', 8.86, 9.2, 0.98, 2.62, 0.45, {vidrio: GLASS, marco: FENCE, grosor: 0.04, nx: 1, ny: 2});
}
