export const medidas = { ancho: 8.3, fondo: 9.9, alto: 5.0 };
// The photos show a stone wall, a timber gate and a clay-tile roof, partly hidden by trees.
// The rear volumes, windows and hidden sides are inferred from the cadastral outline.
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONES = [0xa08c6c, 0x8f7d62, 0xb09c7a, 0x857762, 0x9a8260, 0xa89a80, 0x7a6b58];
  const TILES = [0x67503f, 0x745543, 0x594940, 0x7d5a45, 0x62544a];
  const MORTAR = 0x776b58, WOOD = 0x2f2a27, GATE = 0x5a3b30;
  const rnd = (i, j) => ((i * 37 + j * 61 + i * j * 17 + 11) % 101) / 101;

  // Irregular stones, slightly proud of a wall plane
  function stones(cara, a0, a1, y0, y1, p, w, h) {
    const rows = Math.max(1, Math.round((y1 - y0) / h));
    const cols = Math.max(1, Math.round((a1 - a0) / w));
    const rh = (y1 - y0) / rows, cw = (a1 - a0) / cols;
    for (let j = 0; j < rows; j++) {
      const shift = (j % 2) * 0.5 * cw;
      for (let i = 0; i <= cols; i++) {
        const s0 = Math.max(a0, a0 + i * cw - shift) + 0.015;
        const s1 = Math.min(a1, a0 + (i + 1) * cw - shift) - 0.015;
        if (s1 - s0 < 0.06) continue;
        const r = rnd(i + 1, j + 2);
        const d = 0.025 + r * 0.035;
        const b = y0 + j * rh + 0.012, t = y0 + (j + 1) * rh - 0.012 - r * 0.02;
        const c = STONES[Math.floor(r * STONES.length)];
        if (cara === 'frente') caja(s0, s1, b, t, p - d, p + 0.02, 'concreto', c);
        else if (cara === 'fondo') caja(s0, s1, b, t, p - 0.02, p + d, 'concreto', c);
        else if (cara === 'izq') caja(p - d, p + 0.02, b, t, s0, s1, 'concreto', c);
        else caja(p - 0.02, p + d, b, t, s0, s1, 'concreto', c);
      }
    }
  }

  // Hipped roof with raised rows of clay tiles
  function roof(x0, x1, z0, z1, ye, yr, r0, r1, step) {
    const zm = (z0 + z1) / 2, base = 0x4d4038;
    caja(x0, x1, ye - 0.12, ye, z0, z1, 'liso', WOOD);
    cuad([x0, ye, z0], [x1, ye, z0], [r1, yr, zm], [r0, yr, zm], 'concreto', base);
    cuad([x1, ye, z1], [x0, ye, z1], [r0, yr, zm], [r1, yr, zm], 'concreto', base);
    cuad([x0, ye, z1], [x0, ye, zm], [x0, ye, z0], [r0, yr, zm], 'concreto', base);
    cuad([x1, ye, z0], [x1, ye, zm], [x1, ye, z1], [r1, yr, zm], 'concreto', base);
    const w = step * 0.4, up = 0.075;
    const nx = Math.floor((x1 - x0) / step), dx = (x1 - x0) / nx;
    for (let i = 0; i < nx; i++) {
      const x = x0 + (i + 0.5) * dx;
      const t = Math.min(1, (x - x0) / (r0 - x0), (x1 - x) / (x1 - r1));
      if (t < 0.06) continue;
      const yt = ye + (yr - ye) * t;
      [z0, z1].forEach((ze, k) => {
        const zt = ze + (zm - ze) * t;
        const c = TILES[(i * 3 + k * 2) % TILES.length];
        cuad([x - w, ye + 0.01, ze], [x, ye + up, ze], [x, yt + up, zt], [x - w, yt + 0.01, zt], 'concreto', c);
        cuad([x, ye + up, ze], [x + w, ye + 0.01, ze], [x + w, yt + 0.01, zt], [x, yt + up, zt], 'concreto', c);
      });
    }
    const nz = Math.floor((z1 - z0) / step), dz = (z1 - z0) / nz;
    for (let i = 0; i < nz; i++) {
      const z = z0 + (i + 0.5) * dz;
      const t = Math.min((z - z0) / (zm - z0), (z1 - z) / (z1 - zm));
      if (t < 0.06) continue;
      const yt = ye + (yr - ye) * t;
      [[x0, r0], [x1, r1]].forEach((e, k) => {
        const xt = e[0] + (e[1] - e[0]) * t;
        const c = TILES[(i * 2 + k + 1) % TILES.length];
        cuad([e[0], ye + 0.01, z - w], [e[0], ye + up, z], [xt, yt + up, z], [xt, yt + 0.01, z - w], 'concreto', c);
        cuad([e[0], ye + up, z], [e[0], ye + 0.01, z + w], [xt, yt + 0.01, z + w], [xt, yt + up, z], 'concreto', c);
      });
    }
    caja(r0 - 0.08, r1 + 0.08, yr - 0.08, yr + 0.1, zm - 0.12, zm + 0.12, 'concreto', 0x6d5141);
  }

  // Main volume: recessed core, stone piers and right-hand jamb
  caja(0.3, 5.7, 0, 3.0, 0.85, 7.1, 'concreto', MORTAR);
  caja(0.3, 2.2, 0, 3.0, 0.25, 0.87, 'concreto', MORTAR);
  caja(5.2, 5.7, 0, 3.0, 0.25, 0.87, 'concreto', MORTAR);
  // Right and rear wings
  caja(5.65, 8.05, 0, 2.4, 3.75, 5.7, 'concreto', MORTAR);
  caja(1.85, 5.85, 0, 2.55, 7.05, 9.65, 'concreto', MORTAR);

  // Stone masonry
  stones('frente', 0.3, 2.2, 0, 2.42, 0.25, 0.36, 0.25);
  stones('frente', 5.2, 5.7, 0, 2.42, 0.25, 0.26, 0.25);
  stones('izq', 0.25, 7.1, 0, 2.85, 0.3, 0.46, 0.29);
  stones('der', 0.25, 3.7, 0, 2.85, 5.7, 0.46, 0.29);
  stones('frente', 5.8, 8.05, 0, 0.8, 3.75, 0.4, 0.27);
  stones('der', 3.75, 5.7, 0, 2.25, 8.05, 0.48, 0.32);
  stones('fondo', 1.85, 5.85, 0, 0.8, 9.65, 0.5, 0.27);

  // Stacked dark timber blocks over the piers and the long eaves beam
  caja(1.4, 2.32, 2.42, 2.62, 0.08, 0.86, 'liso', 0x35322f);
  caja(1.3, 2.42, 2.62, 2.8, 0.04, 0.86, 'liso', 0x292827);
  caja(5.1, 5.75, 2.42, 2.62, 0.08, 0.86, 'liso', 0x35322f);
  caja(5.02, 5.8, 2.62, 2.8, 0.04, 0.86, 'liso', 0x292827);
  caja(0.15, 5.85, 2.8, 3.02, 0.0, 0.26, 'liso', 0x3d3835);
  for (let i = 0; i < 12; i++) {
    const x = 0.2 + i * 0.49;
    caja(x, x + 0.1, 2.88, 3.02, -0.33, 0.1, 'liso', 0x241f1c);
  }

  // Dark glazing behind the open, concave top of the gate
  ventana('frente', 2.22, 5.18, 1.65, 2.78, 0.84,
    {vidrio: 0x26332c, marco: WOOD, grosor: 0.06, saliente: 0.04, nx: 4});

  // Vertical plank gate with a sagging top edge
  const n = 20, gw = 2.96 / n;
  for (let i = 0; i < n; i++) {
    const u = ((i + 0.5) / n) * 2 - 1;
    const top = 1.78 + 0.6 * u * u;
    const a = 2.22 + i * gw;
    caja(a + 0.008, a + gw - 0.008, 0.04, top, 0.6, 0.86, 'liso',
      [GATE, 0x634237, 0x51352c][i % 3]);
  }
  caja(3.68, 3.72, 0.04, 1.77, 0.575, 0.62, 'liso', 0x30211c);
  caja(2.2, 5.2, 0, 0.06, 0.5, 0.86, 'concreto', 0x77736b);

  // Graffiti: black outlines, white block lettering and yellow touches
  const letters = [[2.3, 0.5, 0.48, 1.36], [2.82, 0.42, 0.45, 1.25],
    [3.31, 0.5, 0.5, 1.33], [3.85, 0.43, 0.48, 1.22], [4.32, 0.47, 0.46, 1.3]];
  letters.forEach((l, i) => {
    const [a, w, b, t] = l, k = i % 2 ? 0.07 : -0.07;
    const quad = (m, z, c) => cuad([a + m, b + m, z], [a + w - m, b + m, z],
      [a + w - m + k, t - m, z], [a + m + k, t - m, z], 'liso', c);
    quad(0, 0.592, 0x18181b);
    quad(0.05, 0.584, 0xd9dadd);
    pano('frente', a + w * 0.4, a + w * 0.6, b + 0.3, b + 0.52, 0.576, 'liso', 0x18181b);
    pano('frente', a + 0.1, a + 0.17, b - 0.22, b + 0.06, 0.58, 'liso', 0xd9dadd);
    pano('frente', a + w * 0.65, a + w * 0.8, t - 0.25, t - 0.17, 0.574, 'liso', 0xd8ac32);
  });
  pano('frente', 2.72, 3.12, 1.46, 1.52, 0.59, 'liso', 0xd8ac32);
  for (let i = 0; i < 5; i++) {
    pano('frente', 4.25 + i * 0.15, 4.34 + i * 0.15, 1.45, 1.62 + (i % 2) * 0.06,
      0.59, 'liso', i % 2 ? 0x57647c : 0xc29b36);
  }

  // Inferred secondary windows
  ventana('frente', 6.45, 7.65, 0.95, 2.05, 3.75,
    {vidrio: 0x35454a, marco: 0x49372c, nx: 2, ny: 2});
  ventana('fondo', 2.3, 3.5, 0.95, 2.1, 9.65,
    {vidrio: 0x35454a, marco: 0x49372c, nx: 2, ny: 2});
  caja(4.2, 5.1, 0, 2.1, 9.63, 9.72, 'liso', GATE);

  // Clay tile roofs
  roof(0.0, 6.0, -0.35, 7.4, 3.12, 4.88, 1.9, 4.1, 0.27);
  roof(5.75, 8.3, 3.52, 5.9, 2.42, 2.88, 6.6, 7.45, 0.27);
  roof(1.62, 6.05, 7.1, 9.9, 2.55, 2.88, 2.8, 4.9, 0.29);
}
