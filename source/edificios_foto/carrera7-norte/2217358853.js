export const medidas = { ancho: 12, fondo: 25.2, alto: 5.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 3.0;
  const BLOQUE = 0x9b958b, JUNTA = 0x6f6a63, MUSGO = 0x35382a, NEGRO = 0x1d1b20;
  const ROSA = 0xb58a92, AZUL = 0x8fa9b5, AMAR = 0xa8985a, TEAL = 0x4f7f7b, CLARO = 0xc9c9c4;
  const BLANCO = 0xe4e4df, ACERO = 0x7c8184, CUB = 0x8d9294;

  // ---------- Oblique street wall ----------
  const zf = x => 0.06 + 0.05 * x;
  const P = (x, y, o) => [x, y, zf(x) - o];
  const q = (a, b, c, d, o, col) =>
    cuad(P(a[0], a[1], o), P(b[0], b[1], o), P(c[0], c[1], o), P(d[0], d[1], o), 'liso', col);
  const rect = (x0, x1, y0, y1, o, col) => q([x0, y0], [x1, y0], [x1, y1], [x0, y1], o, col);
  const linea = (x0, y0, x1, y1, w, o, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], o, col);
  };
  const trazo = (pts, w, o, col) => {
    for (let i = 0; i < pts.length - 1; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, o, col);
  };

  cuad([0, 0, zf(0)], [12, 0, zf(12)], [12, H, zf(12)], [0, H, zf(0)], 'concreto', BLOQUE);
  cuad([0, 0, zf(0) + 0.2], [12, 0, zf(12) + 0.2], [12, H, zf(12) + 0.2], [0, H, zf(0) + 0.2], 'concreto', BLOQUE);
  cuad([0, 0, zf(0)], [0, 0, zf(0) + 0.2], [0, H, zf(0) + 0.2], [0, H, zf(0)], 'concreto', BLOQUE);
  cuad([12, 0, zf(12)], [12, 0, zf(12) + 0.2], [12, H, zf(12) + 0.2], [12, H, zf(12)], 'concreto', BLOQUE);
  // Dark, mossy coping
  cuad([0, H - 0.2, 0.02], [12, H - 0.2, 0.62], [12, H + 0.05, 0.62], [0, H + 0.05, 0.02], 'concreto', MUSGO);
  cuad([0, H + 0.05, 0.02], [12, H + 0.05, 0.62], [12, H + 0.05, 0.9], [0, H + 0.05, 0.3], 'concreto', MUSGO);
  cuad([0, H - 0.2, 0.3], [12, H - 0.2, 0.9], [12, H + 0.05, 0.9], [0, H + 0.05, 0.3], 'concreto', MUSGO);
  // Damp plinth and yellow painted base
  rect(0, 12, 0, 0.2, 0.006, 0x625b50);
  rect(0, 9.6, 0.2, 1.0, 0.006, AMAR);
  rect(1.2, 2.6, 0.2, 0.6, 0.009, BLOQUE);
  rect(5.0, 6.3, 0.2, 0.6, 0.009, BLOQUE);

  // Graffiti colour fills
  q([0, 1.0], [1.3, 0.9], [1.5, 2.5], [0, 2.4], 0.01, AZUL);
  q([1.5, 0.95], [3.9, 0.9], [4.1, 2.6], [1.2, 2.65], 0.01, ROSA);
  q([3.9, 0.85], [6.6, 0.8], [6.8, 2.65], [4.1, 2.6], 0.01, AZUL);
  q([6.6, 0.8], [9.3, 0.9], [9.0, 2.6], [6.8, 2.65], 0.01, ROSA);
  q([2.0, 1.1], [3.2, 1.1], [3.2, 1.6], [2.0, 1.6], 0.013, AZUL);
  q([4.7, 1.7], [6.0, 1.6], [6.3, 2.5], [4.9, 2.5], 0.013, ROSA);
  q([7.4, 1.0], [8.3, 1.0], [8.7, 1.7], [7.2, 1.7], 0.013, AZUL);
  // Teal graffiti at the right end
  q([9.7, 0.3], [12, 0.25], [12, 1.6], [10.1, 1.4], 0.01, TEAL);
  q([10.2, 1.4], [11.4, 1.5], [11.0, 2.3], [10.7, 2.35], 0.01, TEAL);

  // Block joints, visible through the paint
  const filas = 14, alt = (H - 0.2) / filas;
  for (let r = 0; r < filas; r++) {
    const y = r * alt;
    if (r > 0) rect(0, 12, y - 0.007, y + 0.007, 0.017, JUNTA);
    for (let x = (r % 2 ? 0.2 : 0.4); x < 11.95; x += 0.4)
      rect(x - 0.006, x + 0.006, y, y + alt, 0.017, JUNTA);
  }

  // Graffiti outlines: letters
  const T = 0.022, W = 0.1;
  trazo([[0.05, 2.4], [0.8, 2.55], [1.3, 2.2], [0.7, 1.8], [1.35, 1.5], [1.2, 1.0], [0.05, 1.1]], W, T, NEGRO);
  trazo([[1.7, 1.0], [1.9, 2.3], [1.4, 2.2], [2.0, 2.65], [3.3, 2.6], [3.7, 2.2], [3.1, 1.85], [3.8, 1.5], [3.6, 1.0], [1.7, 1.0]], W, T, NEGRO);
  trazo([[2.3, 2.0], [2.4, 2.35], [3.0, 2.3], [3.05, 2.05], [2.3, 2.0]], 0.07, T, NEGRO);
  trazo([[2.2, 1.3], [2.3, 1.65], [3.1, 1.6], [3.1, 1.3], [2.2, 1.3]], 0.07, T, NEGRO);
  trazo([[3.9, 2.6], [4.5, 2.3], [4.2, 1.6], [4.6, 0.95], [5.3, 1.6], [5.9, 0.95], [6.5, 1.7], [6.3, 2.3], [6.8, 2.65]], W, T, NEGRO);
  trazo([[4.5, 2.3], [5.0, 2.6], [5.0, 1.9], [5.4, 2.2], [5.8, 1.9], [5.9, 2.6], [6.3, 2.3]], 0.08, T, NEGRO);
  trazo([[6.8, 2.65], [8.6, 2.6], [9.1, 2.1], [8.3, 1.9], [9.3, 1.4], [8.7, 0.9], [7.0, 0.95], [7.3, 1.7], [6.8, 2.65]], W, T, NEGRO);
  trazo([[7.3, 2.3], [8.3, 2.3], [7.7, 1.8], [8.4, 1.4], [7.5, 1.25]], 0.08, T, NEGRO);
  trazo([[9.2, 2.5], [9.5, 1.7], [9.65, 0.9], [9.3, 0.4]], W, T, NEGRO);
  // Drips and jagged lower outline
  for (let i = 0; i < 24; i++) {
    const x = 0.2 + i * 0.38;
    linea(x, 1.0, x, 0.52 + (i % 3) * 0.06, 0.055, T, NEGRO);
  }
  trazo([[0, 0.6], [1.0, 0.5], [1.5, 0.65], [2.6, 0.45], [3.4, 0.6], [4.4, 0.35], [5.2, 0.55], [6.4, 0.4], [7.4, 0.3], [7.7, 0.5], [9.3, 0.4]], 0.07, T, NEGRO);
  // White highlights
  trazo([[1.55, 2.4], [2.0, 2.76], [3.4, 2.71], [3.85, 2.3]], 0.035, T + 0.004, CLARO);
  trazo([[6.9, 2.75], [8.7, 2.7], [9.25, 2.15]], 0.035, T + 0.004, CLARO);
  trazo([[9.7, 0.3], [10.4, 1.0], [10.0, 1.4], [10.7, 2.35], [11.0, 1.7], [11.5, 2.1], [12, 1.6]], 0.06, T, CLARO);
  trazo([[10.5, 0.4], [10.7, 1.2], [11.3, 1.2], [11.1, 0.7], [11.8, 0.5]], 0.06, T, CLARO);

  // ---------- Side and rear boundary walls, yard ----------
  caja(0, 0.2, 0, H, 0.26, 24.8, 'concreto', BLOQUE);
  caja(11.8, 12, 0, H, 0.85, 10.0, 'concreto', BLOQUE);
  caja(7.0, 11.8, 0, H, 9.7, 9.88, 'concreto', BLOQUE);
  caja(0.2, 11.8, 0, 0.06, 0.86, 9.7, 'concreto', 0x77736b);
  cuad([0.2, 0.05, 0.2], [11.8, 0.05, 0.8], [11.8, 0.05, 0.9], [0.2, 0.05, 0.9], 'concreto', 0x77736b);

  // ---------- White building behind the wall ----------
  caja(4.8, 11.8, 0, 4.0, 5.5, 9.7, 'liso', BLANCO);
  caja(4.7, 11.85, 4.0, 4.14, 5.35, 9.75, 'metal', CUB);
  rejilla(6.3, 11.6, 0.95, 2.35, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.5, { vidrio: 0x42525a, marco: 0xd0d2d0, nx: 3, ny: 1 });
  }, { margenX: 0.2, margenY: 0 });
  rejilla(5.0, 11.6, 2.75, 3.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 5.5, { vidrio: 0x42525a, marco: 0xd0d2d0, nx: 3, ny: 1 });
  }, { margenX: 0.2, margenY: 0 });
  caja(5.1, 6.05, 0.05, 2.2, 5.44, 5.52, 'metal', 0x4c5963);

  // ---------- Open steel canopy ----------
  for (const x of [0.4, 2.45, 4.5]) {
    for (const z of [3.1, 6.3, 9.4])
      caja(x - 0.06, x + 0.06, 0, 4.42, z - 0.06, z + 0.06, 'metal', 0xa9aaa5);
    caja(x - 0.05, x + 0.05, 4.32, 4.44, 3.0, 9.7, 'metal', ACERO);
  }
  for (const z of [3.1, 6.3]) {
    caja(0.34, 4.56, 3.92, 4.0, z - 0.04, z + 0.04, 'metal', ACERO);
    caja(0.34, 4.56, 4.34, 4.42, z - 0.04, z + 0.04, 'metal', ACERO);
    for (let i = 0; i < 10; i++) {
      const a = 0.4 + i * 0.41, b = a + 0.41;
      const ya = i % 2 ? 4.36 : 3.96, yb = i % 2 ? 3.96 : 4.36;
      cuad([a, ya - 0.025, z], [b, yb - 0.025, z], [b, yb + 0.025, z], [a, ya + 0.025, z], 'metal', ACERO);
    }
  }
  caja(0.22, 4.7, 4.42, 4.5, 2.85, 9.75, 'metal', CUB);
  for (let x = 0.5; x < 4.6; x += 0.4) caja(x, x + 0.05, 4.49, 4.53, 2.85, 9.75, 'metal', 0x767b7d);

  // ---------- Rear shed with gabled metal roof ----------
  const x0 = 0.1, x1 = 6.9, xm = 3.5, z0 = 9.72, z1 = 24.7, ye = 4.2, yr = 5.3;
  caja(x0, x1, 0, ye, z0, z1, 'concreto', 0xb5b1a7);
  for (const z of [z0, z1])
    cuad([x0, ye, z], [x1, ye, z], [xm, yr, z], [(x0 + xm) / 2, (ye + yr) / 2, z], 'liso', BLANCO);
  cuad([x0, ye, z0], [xm, yr, z0], [xm, yr, z1], [x0, ye, z1], 'metal', CUB);
  cuad([x1, ye, z0], [xm, yr, z0], [xm, yr, z1], [x1, ye, z1], 'metal', CUB);
  caja(xm - 0.15, xm + 0.15, yr - 0.07, yr + 0.04, z0, z1, 'metal', 0x73787a);
  const pend = (yr - ye) / (xm - x0);
  for (let i = 0; i < 4; i++) {
    const a = 11.3 + i * 3.4, b = a + 1.0;
    const yA = ye + pend * 0.7 + 0.02, yB = ye + pend * 2.7 + 0.02;
    cuad([x0 + 0.7, yA, a], [x0 + 2.7, yB, a], [x0 + 2.7, yB, b], [x0 + 0.7, yA, b], 'liso', 0xc5cdca);
    cuad([x1 - 0.7, yA, a], [x1 - 2.7, yB, a], [x1 - 2.7, yB, b], [x1 - 0.7, yA, b], 'liso', 0xc5cdca);
    ventana('der', a, a + 1.8, 2.7, 3.7, x1, { vidrio: 0x42525a, marco: 0x8b8f90, nx: 3, ny: 1 });
  }
  for (const a of [1.0, 4.2])
    ventana('fondo', a, a + 1.8, 2.7, 3.7, z1, { vidrio: 0x42525a, marco: 0x8b8f90, nx: 3, ny: 1 });
}
