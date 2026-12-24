export const medidas = { ancho: 12, fondo: 12, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e9ea, FRENTE = 0xd6d2d3, BAJO = 0xd9d5cf, BANDA = 0xdcdde0;
  const MARCO = 0xe4e2dc, VID = 0x71828a, VIDB = 0x3d4548, OSC = 0x17151c;
  const TEJA = 0x6b6862, TEJAO = 0x3f3b38, TEJAF = 0xb4b1ab, ACERO = 0x9aa1a5;

  // outward shift of a wall plane
  const sal = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  // box attached to a wall, projecting d
  const placa = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    const q = sal(cara, p, d), lo = Math.min(p, q), hi = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  };
  // security grille
  const reja = (cara, a0, a1, y0, y1, p, nv, nh, trabada) => {
    const q = sal(cara, p, 0.065), g = 0.011;
    const h = (y1 - y0) / nh, w = (a1 - a0) / nv;
    for (let j = 0; j <= nh; j++) {
      const y = Math.min(y1 - g, Math.max(y0 + g, y0 + j * h));
      pano(cara, a0, a1, y - g, y + g, q, 'metal', 0xe6e4de);
    }
    if (!trabada) {
      for (let i = 1; i < nv; i++) pano(cara, a0 + i * w - g, a0 + i * w + g, y0, y1, q, 'metal', 0xe6e4de);
    } else {
      for (let j = 0; j < nh; j++) for (let i = 1; i < nv; i++) {
        const a = a0 + i * w + (j % 2 ? 0.25 : -0.25) * w;
        pano(cara, a - g, a + g, y0 + j * h, y0 + (j + 1) * h, q, 'metal', 0xe6e4de);
      }
    }
  };

  // ---------- GROUND FLOOR ----------
  const GX0 = 1.1, GX1 = 10.9, GZ0 = 0.8, GZ1 = 9.7, SOF = 2.8;
  caja(1.7, GX1, 0, SOF, GZ0, GZ1, 'liso', BAJO);
  // left wall with two truly recessed openings
  caja(GX0, 1.7, 0, SOF, GZ0, 1.35, 'liso', BAJO);
  caja(GX0, 1.7, 0, SOF, 2.1, 4.48, 'liso', BAJO);
  caja(GX0, 1.7, 0, SOF, 5.9, GZ1, 'liso', BAJO);
  caja(GX0, 1.7, 2.25, SOF, 1.35, 2.1, 'liso', BAJO);
  caja(GX0, 1.7, 2.25, SOF, 4.48, 5.9, 'liso', BAJO);
  pano('izq', 1.35, 2.1, 0, 2.25, 1.69, 'liso', OSC);
  pano('izq', 4.48, 5.9, 0, 2.25, 1.69, 'liso', OSC);

  // ---------- UPPER FLOOR ----------
  const UX0 = 0.15, UX1 = 11.85, UZ0 = 0.2, UZ1 = 11.85, ANT = 4.7, ALERO = 6.3;
  caja(UX0, UX1, SOF, ANT, UZ0, UZ1, 'liso', BLANCO);
  caja(UX0, UX1, ANT, ALERO, UZ0, 3.1, 'liso', BLANCO);
  caja(UX0 + 0.14, UX1 - 0.14, ANT, ALERO, 3.1, UZ1 - 0.14, 'liso', 0x8b9294);
  pano('frente', UX0, UX1, 3.3, ALERO, UZ0 - 0.01, 'liso', FRENTE);
  // slab band around the building
  caja(0.06, 11.94, 2.72, 3.28, 0.08, 0.3, 'concreto', BANDA);
  caja(0.06, 0.2, 2.72, 3.0, 0.3, 11.94, 'concreto', BANDA);
  caja(11.8, 11.94, 2.72, 3.0, 0.3, 11.94, 'concreto', BANDA);
  caja(0.2, 11.8, 2.72, 3.0, 11.8, 11.94, 'concreto', BANDA);
  pano('frente', 0.06, 11.94, 3.265, 3.285, 0.07, 'liso', 0x9c9c9f);

  // columns of the side facades
  const cols = [1.2, 4.8, 8.4, 11.74];
  for (const z of cols) {
    const z0 = z - 0.07, z1 = z + 0.07;
    caja(0.1, 0.3, 3.0, ALERO, z0, z1, 'liso', 0xf1f1f1);
    caja(11.7, 11.9, 3.0, ALERO, z0, z1, 'liso', 0xf1f1f1);
  }
  // glazed strips on both sides
  const vanos = [[3.16, 4.73, 1], [4.87, 8.33, 3], [8.47, 11.67, 3]];
  for (const [a, b, n] of vanos) {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const o = { vidrio: VID, marco: 0x59646b, grosor: 0.035, saliente: 0.04 };
      ventana('izq', a + i * w, a + (i + 1) * w, ANT, 6.2, UX0 + 0.14, o);
      ventana('der', a + i * w, a + (i + 1) * w, ANT, 6.2, UX1 - 0.14, o);
    }
  }
  // blue steel jamb where the glazing ends
  caja(0.12, 0.3, ANT, ALERO, 3.08, 3.16, 'metal', 0x35597d);
  caja(11.7, 11.88, ANT, ALERO, 3.08, 3.16, 'metal', 0x35597d);
  // back glazing
  for (const x of [0.22, 4.08, 7.92, 11.78]) caja(x - 0.07, x + 0.07, 3.0, ALERO, 11.7, 11.9, 'liso', 0xf1f1f1);
  for (const [a, b] of [[0.3, 4.0], [4.16, 7.84], [8.0, 11.7]])
    ventana('fondo', a, b, ANT, 6.2, UZ1 - 0.14, { vidrio: VID, marco: 0x59646b, grosor: 0.04, saliente: 0.04, nx: 3 });
  // dark beam below the eaves
  caja(0.09, 0.3, 6.18, ALERO, 3.1, 11.88, 'metal', TEJAO);
  caja(11.7, 11.91, 6.18, ALERO, 3.1, 11.88, 'metal', TEJAO);
  caja(0.3, 11.7, 6.18, ALERO, 11.7, 11.91, 'metal', TEJAO);

  // porch posts at the back
  for (const x of [0.12, 4.0, 7.8, 11.62]) caja(x, x + 0.26, 0, SOF, 11.58, 11.84, 'liso', BLANCO);
  // side posts, right side
  for (const z of [4.8, 8.4]) caja(11.6, 11.84, 0, SOF, z - 0.12, z + 0.12, 'liso', BLANCO);

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  const vb = { vidrio: VIDB, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  // high window
  ventana('frente', 5.2, 6.55, 2.27, 2.6, GZ0, { ...vb, nx: 2 });
  placa('frente', 5.15, 6.6, 2.2, 2.26, GZ0, 0.1, 'concreto', 0xbdb8b0);
  // small vent
  placa('frente', 5.04, 5.1, 2.48, 2.6, GZ0, 0.02, 'liso', 0x151515);
  // electricity meters cabinet
  placa('frente', 5.4, 6.65, 1.12, 2.06, GZ0, 0.04, 'liso', 0xe2dfda);
  for (const a of [5.46, 6.05]) {
    placa('frente', a, a + 0.54, 1.18, 2.0, GZ0 - 0.04, 0.02, 'liso', 0xd8d5d0);
    pano('frente', a + 0.06, a + 0.48, 1.24, 1.7, GZ0 - 0.065, 'vidrio', 0x33322f);
    pano('frente', a + 0.12, a + 0.22, 1.36, 1.6, GZ0 - 0.07, 'liso', 0x9a9c98);
    pano('frente', a + 0.27, a + 0.4, 1.34, 1.56, GZ0 - 0.07, 'liso', 0xb7a67e);
  }
  // doorbell
  placa('frente', 6.75, 6.81, 1.32, 1.45, GZ0, 0.02, 'liso', 0x2b2a2a);
  // gas cabinet
  placa('frente', 3.65, 4.17, 0.03, 0.52, GZ0, 0.04, 'metal', 0xaaa58f);
  placa('frente', 4.17, 4.7, 0.03, 0.52, GZ0, 0.04, 'metal', 0xdedcd8);
  for (const a of [3.74, 4.3]) rejilla(a, a + 0.3, 0.14, 0.42, 5, 5, (p, q, r, s) => {
    pano('frente', p + 0.01, q - 0.01, r + 0.01, s - 0.01, GZ0 - 0.046, 'liso', 0x2c2b28);
  });
  // plank door with transom
  placa('frente', 6.88, 8.0, 0, 2.24, GZ0, 0.05, 'liso', 0xc9c5be);
  placa('frente', 6.96, 7.92, 0.04, 2.18, GZ0 - 0.05, 0.02, 'liso', 0xdedad4);
  for (let i = 1; i < 8; i++) pano('frente', 6.96 + i * 0.12 - 0.006, 6.96 + i * 0.12 + 0.006, 0.12, 2.1, GZ0 - 0.074, 'liso', 0xa5a099);
  placa('frente', 7.83, 7.88, 1.0, 1.2, GZ0 - 0.07, 0.04, 'metal', 0x77736c);
  ventana('frente', 6.88, 8.0, 2.27, 2.64, GZ0, vb);
  reja('frente', 6.92, 7.96, 2.3, 2.61, GZ0, 9, 3, false);
  // large barred window
  ventana('frente', 8.02, 9.38, 0.42, 2.24, GZ0, vb);
  ventana('frente', 8.02, 9.38, 2.27, 2.64, GZ0, vb);
  reja('frente', 8.06, 9.34, 0.46, 2.2, GZ0, 9, 14, false);
  reja('frente', 8.06, 9.34, 2.3, 2.61, GZ0, 9, 3, false);
  placa('frente', 7.98, 9.42, 0.35, 0.42, GZ0, 0.11, 'concreto', 0xcbc7c0);
  // window next to the right corner
  ventana('frente', 9.85, 10.7, 0.75, 2.6, GZ0, { ...vb, ny: 2 });
  reja('frente', 9.89, 10.66, 0.79, 2.56, GZ0, 6, 10, false);

  // ---------- LEFT FACADE: SHOPS ----------
  const L = GX0;
  // blank door panel with posters
  placa('izq', 8.65, 9.5, 0.05, 2.25, L, 0.03, 'liso', 0xe6e3dc);
  ventana('izq', 8.65, 9.5, 2.35, 2.62, L, vb);
  aviso('izq', 8.92, 9.22, 1.0, 2.05, L - 0.045, 'AGUILA', { fondo: 0x5c8a2c, tinta: 0xf2e54a });
  // shop windows
  const tienda = (a, b, y0, nv) => {
    ventana('izq', a, b, y0, 2.25, L, vb);
    ventana('izq', a, b, 2.33, 2.62, L, { ...vb, nx: 2 });
    reja('izq', a + 0.04, b - 0.04, y0 + 0.04, 2.21, L, nv, 8, true);
  };
  tienda(7.82, 8.61, 0.7, 5);
  tienda(7.0, 7.78, 0.7, 5);
  tienda(3.54, 4.38, 0.65, 5);
  tienda(2.56, 3.32, 0.75, 5);
  tienda(0.84, 1.28, 0.75, 3);
  aviso('izq', 8.38, 8.62, 0.85, 2.05, L - 0.08, 'LIKE', { fondo: 0x2f86bd, tinta: 0xffffff });
  aviso('izq', 7.98, 8.36, 0.85, 2.05, L - 0.08, 'AMPER', { fondo: 0x24507a, tinta: 0xffffff });
  aviso('izq', 3.95, 4.25, 1.5, 1.75, L - 0.08, 'ABIERTO', { fondo: 0xf0eee8, tinta: 0x444444 });
  aviso('izq', 3.6, 3.85, 1.2, 1.95, L - 0.08, 'AGUILA', { fondo: 0x2f6a4a, tinta: 0xffffff });
  // photocopies window
  ventana('izq', 5.98, 6.7, 1.15, 2.4, L, vb);
  reja('izq', 6.02, 6.66, 1.19, 2.36, L, 4, 7, true);
  aviso('izq', 6.02, 6.66, 1.65, 1.95, L - 0.08, 'Fotocopias', { fondo: 0xe0a456, tinta: 0x2a1c12 });
  // main opening frame and transom
  placa('izq', 4.42, 4.48, 0, 2.3, L, 0.05, 'metal', MARCO);
  placa('izq', 5.9, 5.96, 0, 2.3, L, 0.05, 'metal', MARCO);
  placa('izq', 4.42, 5.96, 2.25, 2.31, L, 0.05, 'metal', MARCO);
  ventana('izq', 4.44, 5.94, 2.33, 2.62, L, { ...vb, nx: 3 });
  // second premises: glazed door leaf and opening
  placa('izq', 2.1, 2.52, 0, 2.25, L, 0.04, 'liso', MARCO);
  ventana('izq', 2.14, 2.48, 0.8, 2.18, L - 0.04, { ...vb, saliente: 0.03 });
  reja('izq', 2.17, 2.45, 0.84, 2.14, L - 0.02, 3, 6, true);
  placa('izq', 1.3, 1.35, 0, 2.3, L, 0.05, 'metal', MARCO);
  ventana('izq', 1.32, 2.52, 2.33, 2.62, L, { ...vb, nx: 2 });
  // main sign
  placa('izq', 6.0, 7.76, 2.3, 2.86, L, 0.16, 'metal', 0xa31c2c);
  aviso('izq', 6.0, 7.2, 2.33, 2.83, L - 0.17, 'SUPER SANTA MARGARITA', { fondo: 0xb0202f, tinta: 0xffffff });
  aviso('izq', 7.22, 7.74, 2.36, 2.8, L - 0.17, 'Coca-Cola', { fondo: 0xc01a2a, tinta: 0xffffff });
  // security cameras below the slab
  caja(0.0, 0.08, 2.84, 2.94, 6.9, 7.05, 'metal', 0x25262a);
  caja(0.0, 0.08, 2.84, 2.94, 2.4, 2.55, 'metal', 0xdadada);

  // ---------- RIGHT FACADE, GROUND FLOOR ----------
  const R = GX1;
  placa('der', 1.1, 2.4, 0, 2.25, R, 0.05, 'liso', 0xeceae6);
  for (let i = 1; i < 6; i++) pano('der', 1.1 + i * 0.217 - 0.006, 1.1 + i * 0.217 + 0.006, 0.1, 2.15, R + 0.056, 'liso', 0xb9b6b0);
  ventana('der', 1.1, 2.4, 2.33, 2.62, R, { ...vb, nx: 2 });
  for (const [a, b] of [[2.5, 3.5], [3.55, 4.55], [5.05, 6.2], [6.25, 7.4], [7.75, 8.6], [8.65, 9.5]]) {
    ventana('der', a, b, 0.65, 2.25, R, vb);
    ventana('der', a, b, 2.33, 2.62, R, { ...vb, nx: 2 });
    reja('der', a + 0.04, b - 0.04, 0.69, 2.21, R, 6, 6, false);
  }

  // ---------- BACK, GROUND FLOOR ----------
  placa('fondo', 5.4, 6.4, 0, 2.2, GZ1, 0.05, 'liso', 0xdedad4);
  for (const [a, b] of [[1.7, 3.1], [3.5, 4.9], [6.9, 8.3], [8.8, 10.2]]) {
    ventana('fondo', a, b, 0.9, 2.4, GZ1, { ...vb, nx: 2 });
    reja('fondo', a + 0.04, b - 0.04, 0.94, 2.36, GZ1, 7, 5, false);
  }

  // ---------- CORRUGATED ROOF ----------
  const Y = 6.37, K = 0.08, yr = Y + 5 * K;
  caja(0.03, 11.97, ALERO, Y, 0.03, 11.97, 'concreto', TEJA);
  cuad([0.03, Y, 0.03], [11.97, Y, 0.03], [7, yr, 5], [5, yr, 5], 'concreto', TEJAF);
  cuad([11.97, Y, 11.97], [0.03, Y, 11.97], [5, yr, 7], [7, yr, 7], 'concreto', TEJA);
  cuad([0.03, Y, 11.97], [0.03, Y, 0.03], [5, yr, 5], [5, yr, 7], 'concreto', TEJA);
  cuad([11.97, Y, 0.03], [11.97, Y, 11.97], [7, yr, 7], [7, yr, 5], 'concreto', TEJA);
  techo(5, 7, 5, 7, yr, 'concreto', TEJA);
  for (let i = 1; i < 60; i++) {
    const t = i * 0.2, d = Math.min(5, t, 12 - t), a = t - 0.05, b = t + 0.05;
    const e = Y + 0.015, f = Y + d * K + 0.015;
    // wave crests on the slopes
    cuad([a, e, 0.03], [b, e, 0.03], [b, f, d], [a, f, d], 'concreto', 0x9b9892);
    cuad([a, e, 11.97], [b, e, 11.97], [b, f, 12 - d], [a, f, 12 - d], 'concreto', 0x57544f);
    cuad([0.03, e, a], [0.03, e, b], [d, f, b], [d, f, a], 'concreto', 0x57544f);
    cuad([11.97, e, a], [11.97, e, b], [12 - d, f, b], [12 - d, f, a], 'concreto', 0x57544f);
    // wavy eaves; the right half of the front sits slightly higher
    const h = t > 6.6 ? 0.08 : 0;
    caja(a, b, 6.26, Y + 0.05 + h, 0, 0.2, 'concreto', TEJAF);
    caja(a, b, 6.26, Y + 0.05, 11.85, 12, 'concreto', TEJAO);
    caja(0, 0.12, 6.26, Y + 0.05, a, b, 'concreto', TEJAO);
    caja(11.88, 12, 6.26, Y + 0.05, a, b, 'concreto', TEJAO);
  }
  caja(6.6, 11.97, ALERO, Y + 0.09, 0.02, 0.22, 'concreto', 0xa5a29c);

  // water tank on its base
  const tx = 9.9, tz = 3.0, N = 14;
  caja(tx - 0.55, tx + 0.55, 6.4, 6.75, tz - 0.55, tz + 0.55, 'concreto', 0xb9b7b2);
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const p = (r, w, y) => [tx + r * Math.cos(w), y, tz + r * Math.sin(w)];
    cuad(p(0.45, a, 6.75), p(0.45, b, 6.75), p(0.5, b, 7.6), p(0.5, a, 7.6), 'liso', 0x25272a);
    cuad(p(0.5, a, 7.6), p(0.5, b, 7.6), p(0.12, b, 7.72), p(0.12, a, 7.72), 'liso', 0x303236);
  }
  techo(tx - 0.1, tx + 0.1, tz - 0.1, tz + 0.1, 7.72, 'liso', 0x303236);
  // light pipe frame beside the tank
  for (const z of [1.7, 2.4]) caja(tx - 0.02, tx + 0.02, 6.4, 7.5, z - 0.02, z + 0.02, 'metal', ACERO);
  caja(tx - 0.02, tx + 0.02, 7.46, 7.5, 1.7, 2.52, 'metal', ACERO);

  // satellite dish over the left eave
  const dz = 3.6, dy = 6.95, dx = 0.9;
  caja(dx - 0.03, dx + 0.03, 6.38, dy, dz - 0.03, dz + 0.03, 'metal', 0x77797a);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const p = (r, w, o) => [dx - o, dy + r * Math.sin(w), dz + r * Math.cos(w)];
    cuad(p(0.42, a, 0.16), p(0.42, b, 0.16), p(0.05, b, 0.03), p(0.05, a, 0.03), 'metal', 0x8d9088);
  }
  caja(dx - 0.05, dx + 0.03, dy - 0.05, dy + 0.05, dz - 0.05, dz + 0.05, 'metal', 0x77797a);
}
