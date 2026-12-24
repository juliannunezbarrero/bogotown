export const medidas = { ancho: 12.5, fondo: 10.9, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x2b5796, AZO = 0x1f4379, ROJO = 0x8c1f30, LLAMA = 0xb53a3a;
  const CREMA = 0xcfc6ae, CREMA2 = 0x9c927c, NEGRO = 0x17171a, BLANCO = 0xe4e4e0;
  const PIEL = 0xd9a583, VID = 0x2a3438, GRIS = 0x8d8c88, ORO = 0xb8893a;

  // Helpers for painted murals (flat shapes parallel to the front)
  const q = (a, b, c, d, z, col) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  const cinta = (pts, z, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [xa, ya, wa] = pts[i], [xb, yb, wb] = pts[i + 1];
      const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l / 2, ny = dx / l / 2;
      q([xa + nx * wa, ya + ny * wa], [xa - nx * wa, ya - ny * wa],
        [xb - nx * wb, yb - ny * wb], [xb + nx * wb, yb + ny * wb], z, col);
    }
  };
  const elipse = (cx, cy, rx, ry, z, col, n = 10, desde = -1) => {
    const t0 = Math.asin(desde), t1 = Math.PI / 2;
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      const wa = Math.max(0.01, rx * Math.cos(a)), wb = Math.max(0.01, rx * Math.cos(b));
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      q([cx - wa, ya], [cx + wa, ya], [cx + wb, yb], [cx - wb, yb], z, col);
    }
  };

  // ---------- MASSING ----------
  caja(0, 12.5, 0, 6.9, 0.9, 10.8, 'concreto', 0x99958c);
  techo(0.15, 12.35, 1.05, 10.65, 6.92, 'metal', 0x7d7f80);
  for (let x = 0.9; x < 12.2; x += 0.9) caja(x, x + 0.05, 6.9, 6.96, 1.05, 10.6, 'metal', 0x929495);
  caja(0, 0.15, 6.9, 7.25, 0.9, 10.8, 'concreto', 0x8d8a83);
  caja(12.35, 12.5, 6.9, 7.25, 0.9, 10.8, 'concreto', 0x8d8a83);
  caja(0.15, 12.35, 6.9, 7.2, 10.65, 10.8, 'concreto', 0x8d8a83);
  caja(5.2, 6.4, 6.9, 7.25, 5.2, 6.6, 'metal', 0x9aa0a2);

  // Blue crowning band
  caja(0, 12.5, 6.2, 7.42, 0.65, 0.95, 'liso', AZ);
  caja(0, 12.5, 7.4, 7.47, 0.6, 0.98, 'metal', AZO);
  caja(0, 12.5, 6.08, 6.22, 0.5, 0.95, 'liso', AZO);

  // Front skin around the openings
  caja(0, 9.3, 5.85, 6.1, 0.8, 0.95, 'liso', AZ);
  caja(0, 0.1, 3.9, 5.85, 0.8, 0.95, 'liso', AZ);
  caja(0, 4.75, 3.7, 4.3, 0.8, 0.95, 'liso', AZ);
  caja(3.2, 4.75, 4.3, 5.85, 0.8, 0.95, 'liso', AZ);
  caja(4.6, 4.8, 0, 3.7, 0.8, 0.95, 'liso', AZ);
  caja(8.9, 9.35, 0, 6.1, 0.72, 0.95, 'liso', AZ);
  caja(4.75, 8.9, 0, 0.35, 0.8, 0.95, 'liso', AZO);
  caja(4.75, 8.9, 3.65, 3.98, 0.78, 0.95, 'liso', AZ);
  caja(12.05, 12.5, 3.9, 6.1, 0.72, 0.95, 'liso', AZ);
  caja(9.3, 12.1, 5.78, 6.1, 0.76, 0.95, 'liso', AZO);
  caja(9.3, 12.1, 3.9, 4.5, 0.76, 0.95, 'liso', AZ);

  // ---------- UPPER LEFT WINDOWS ----------
  ventana('frente', 0.1, 0.95, 4.3, 5.85, 0.87, {vidrio: VID, marco: 0xb9bec2, grosor: 0.05});
  ventana('frente', 0.95, 2.15, 4.3, 5.85, 0.87, {vidrio: VID, marco: 0xb9bec2, grosor: 0.05});
  ventana('frente', 2.15, 3.2, 4.3, 5.85, 0.87, {vidrio: VID, marco: 0xb9bec2, grosor: 0.05, nx: 2});
  caja(0, 3.3, 4.22, 4.3, 0.72, 0.9, 'liso', AZO);
  // Upside-down face
  elipse(1.55, 4.3, 0.62, 0.3, 0.71, CREMA, 8);
  elipse(1.55, 5.05, 0.52, 0.8, 0.7, 0xc98a72, 12);
  elipse(1.55, 4.55, 0.48, 0.24, 0.69, 0xc77a3c, 6);
  q([1.2, 4.88], [1.46, 4.88], [1.46, 4.96], [1.2, 4.96], 0.68, NEGRO);
  q([1.64, 4.88], [1.9, 4.88], [1.9, 4.96], [1.64, 4.96], 0.68, NEGRO);
  q([1.49, 4.95], [1.61, 4.95], [1.65, 5.28], [1.45, 5.28], 0.68, 0xa9634f);
  elipse(1.55, 5.48, 0.2, 0.07, 0.68, 0x9c2a35, 4);

  // Black-and-white lady drawings
  const dama = (x, y, s, z) => {
    elipse(x, y + 0.62 * s, 0.42 * s, 0.4 * s, z, NEGRO, 8);
    q([x - 0.2 * s, y - 0.62 * s], [x + 0.32 * s, y - 0.62 * s], [x + 0.14 * s, y - 0.1 * s], [x - 0.14 * s, y - 0.1 * s], z - 0.01, BLANCO);
    elipse(x, y + 0.18 * s, 0.33 * s, 0.46 * s, z - 0.01, BLANCO, 10);
    cinta([[x - 0.38 * s, y + 0.5 * s, 0.1 * s], [x, y + 0.68 * s, 0.14 * s], [x + 0.4 * s, y + 0.52 * s, 0.1 * s]], z - 0.02, 0x8fa3a6);
    q([x - 0.22 * s, y + 0.26 * s], [x - 0.06 * s, y + 0.26 * s], [x - 0.06 * s, y + 0.31 * s], [x - 0.22 * s, y + 0.31 * s], z - 0.02, NEGRO);
    q([x + 0.06 * s, y + 0.26 * s], [x + 0.22 * s, y + 0.26 * s], [x + 0.22 * s, y + 0.31 * s], [x + 0.06 * s, y + 0.31 * s], z - 0.02, NEGRO);
    q([x - 0.09 * s, y - 0.05 * s], [x + 0.09 * s, y - 0.05 * s], [x + 0.06 * s, y], [x - 0.06 * s, y], z - 0.02, NEGRO);
  };
  dama(3.65, 4.98, 0.92, 0.78);
  cinta([[3.6, 5.8, 0.12], [3.48, 6.02, 0.08], [3.62, 6.18, 0.03]], 0.77, NEGRO);
  dama(1.3, 6.72, 0.62, 0.63);

  // Red flames
  cinta([[4.3, 7.38, 0.05], [3.5, 7.0, 0.16], [2.8, 6.5, 0.24], [2.45, 6.25, 0.16]], 0.635, LLAMA);
  cinta([[3.8, 7.36, 0.04], [3.1, 6.95, 0.12], [2.3, 6.28, 0.12]], 0.63, LLAMA);
  cinta([[10.95, 7.4, 0.06], [11.22, 6.95, 0.16], [11.38, 6.25, 0.22]], 0.635, LLAMA);
  cinta([[11.9, 6.75, 0.05], [12.05, 6.5, 0.14], [12.08, 6.25, 0.16]], 0.635, LLAMA);
  cinta([[11.38, 6.08, 0.2], [11.3, 5.5, 0.22], [11.0, 4.9, 0.12], [10.85, 4.5, 0.05]], 0.75, LLAMA);
  cinta([[12.1, 6.08, 0.14], [11.95, 5.5, 0.16], [11.98, 4.6, 0.05]], 0.7, LLAMA);

  // ---------- CENTRAL DOUBLE-HEIGHT GLASS ----------
  ventana('frente', 4.8, 8.9, 3.98, 6.05, 0.87, {vidrio: VID, marco: AZO, grosor: 0.08, nx: 3});
  ventana('frente', 4.8, 8.9, 0.35, 3.65, 0.87, {vidrio: VID, marco: AZO, grosor: 0.08, nx: 3});
  q([5.4, 4.0], [7.4, 4.0], [6.7, 4.35], [5.9, 4.5], 0.79, 0x7c1c2a);
  // Hair arch: broad locks and shadow strands
  cinta([[4.45, 4.0, 0.75], [4.75, 4.6, 0.85], [5.15, 5.2, 0.8], [5.75, 5.65, 0.65], [6.6, 5.85, 0.4], [7.4, 5.75, 0.55], [8.05, 5.35, 0.8], [8.45, 4.7, 0.75], [8.5, 4.0, 0.7]], 0.71, CREMA);
  cinta([[4.3, 4.0, 0.09], [4.6, 4.65, 0.1], [5.05, 5.3, 0.1], [5.7, 5.75, 0.08], [6.6, 5.93, 0.05]], 0.7, CREMA2);
  cinta([[4.62, 4.0, 0.08], [4.92, 4.55, 0.1], [5.3, 5.1, 0.1], [5.85, 5.5, 0.08], [6.6, 5.75, 0.05]], 0.7, 0x6f6654);
  cinta([[6.6, 5.78, 0.05], [7.35, 5.62, 0.08], [7.9, 5.2, 0.1], [8.25, 4.65, 0.1], [8.32, 4.0, 0.08]], 0.7, 0x6f6654);
  cinta([[7.0, 5.9, 0.05], [7.7, 5.75, 0.08], [8.3, 5.3, 0.1], [8.65, 4.7, 0.1], [8.68, 4.0, 0.08]], 0.7, CREMA2);
  elipse(7.72, 5.35, 0.36, 0.42, 0.695, 0xe0d8c3, 8);
  elipse(7.76, 5.33, 0.2, 0.25, 0.69, CREMA2, 6);
  elipse(5.0, 5.15, 0.16, 0.24, 0.69, 0xe8e2d2, 6);
  // Lower part: nose, lips, curtain and hammock
  q([4.9, 3.42], [8.8, 3.42], [8.8, 3.62], [4.9, 3.62], 0.79, 0x8c2630);
  elipse(6.67, 3.22, 0.5, 0.19, 0.78, 0xa77f66, 6);
  elipse(6.5, 3.12, 0.1, 0.05, 0.77, NEGRO, 4);
  elipse(6.84, 3.12, 0.1, 0.05, 0.77, NEGRO, 4);
  q([6.1, 2.28], [7.4, 2.28], [6.95, 2.6], [6.45, 2.6], 0.78, 0x8f3a34);
  q([6.4, 1.93], [7.05, 1.93], [7.4, 2.28], [6.1, 2.28], 0.78, 0xb0564a);
  cinta([[6.15, 2.28, 0.03], [6.75, 2.24, 0.07], [7.35, 2.28, 0.03]], 0.77, 0x3b1416);
  cinta([[5.05, 3.6, 0.42], [5.15, 2.6, 0.45], [5.05, 1.6, 0.36], [5.0, 0.7, 0.2]], 0.78, 0xa39a83);
  cinta([[5.0, 3.6, 0.07], [5.1, 2.5, 0.08], [5.0, 1.2, 0.05]], 0.77, 0x5f5444);
  cinta([[8.62, 3.6, 0.42], [8.5, 2.6, 0.42], [8.6, 1.6, 0.32], [8.65, 0.8, 0.18]], 0.78, 0xa39a83);
  cinta([[8.66, 3.6, 0.07], [8.55, 2.5, 0.08], [8.65, 1.2, 0.05]], 0.77, 0x5f5444);
  cinta([[5.35, 1.35, 0.12], [5.9, 0.9, 0.3], [6.7, 0.72, 0.4], [7.5, 0.95, 0.34], [8.05, 1.6, 0.22], [8.3, 2.5, 0.08]], 0.765, 0xb9aa98);
  cinta([[5.4, 1.32, 0.04], [5.95, 0.88, 0.07], [6.7, 0.7, 0.09], [7.5, 0.92, 0.08], [8.05, 1.55, 0.05]], 0.755, 0x8a4744);
  for (let i = 0; i < 7; i++) {
    cinta([[6.95 + i * 0.16, 3.4, 0.02], [5.9 + i * 0.36, 1.05 + Math.abs(i - 2) * 0.1, 0.02]], 0.785, 0x9a8268);
  }

  // ---------- LEFT RED SHOPFRONT ----------
  caja(0, 4.6, 3.15, 3.7, 0.72, 0.95, 'liso', ROJO);
  caja(0, 4.1, 0, 0.3, 0.76, 0.95, 'liso', 0x5e1822);
  caja(0, 0.1, 0.3, 3.15, 0.76, 0.95, 'liso', ROJO);
  caja(4.1, 4.62, 0, 3.7, 0.66, 0.95, 'liso', ROJO);
  caja(4.23, 4.27, 0.2, 3.5, 0.64, 0.68, 'liso', 0x64141f);
  caja(4.45, 4.49, 0.2, 3.5, 0.64, 0.68, 'liso', 0x64141f);
  ventana('frente', 0.1, 1.45, 0.3, 3.15, 0.87, {vidrio: 0x241f26, marco: 0x4a1620, nx: 3, ny: 2});
  ventana('frente', 1.45, 2.65, 0.3, 3.15, 0.87, {vidrio: 0x241f26, marco: 0x4a1620, nx: 2, ny: 2});
  caja(2.65, 4.1, 0.3, 3.15, 0.8, 0.95, 'liso', 0xb7aa98);
  for (let y = 0.5; y < 3.1; y += 0.2) pano('frente', 2.68, 4.08, y, y + 0.025, 0.79, 'liso', 0x968b7c);
  for (let i = 0; i < 13; i++) pano('frente', 0.35 + i * 0.27, 0.48 + i * 0.27, 3.36, 3.5, 0.71, 'liso', ORO);

  // ---------- FRONT CANOPIES ----------
  const zc = -1.4, yb = 3.95, yf = 3.42;
  const nc = 46, wc = 9.25 / nc;
  for (let i = 0; i < nc; i++) {
    cuad([i * wc, yb, 0.8], [(i + 1) * wc, yb, 0.8], [(i + 1) * wc, yf, zc], [i * wc, yf, zc], 'metal', i % 2 ? 0x77787a : 0xa3a3a1);
  }
  const portico = (x0, x1, col) => {
    caja(x0, x1, 3.22, 3.4, zc, zc + 0.12, 'liso', col);
    for (const x of [x0, x1 - 0.12]) {
      caja(x, x + 0.12, 0, 3.3, zc, zc + 0.12, 'liso', col);
      caja(x, x + 0.12, 3.22, 3.4, zc + 0.12, 0.8, 'liso', col);
    }
    caja(x0, x1, 3.26, 3.38, -0.35, -0.27, 'liso', col);
  };
  portico(0.02, 3.6, ROJO);
  portico(3.62, 9.22, AZ);

  // ---------- RIGHT MODULE: UPPER FLOOR ----------
  ventana('frente', 9.35, 12.05, 4.5, 5.78, 0.87, {vidrio: VID, marco: NEGRO, grosor: 0.06, nx: 2});
  // Tigers
  elipse(9.98, 4.92, 0.42, 0.36, 0.78, 0xa9584a, 8);
  const tigre = (x, y, s) => {
    elipse(x + 0.28 * s, y - 0.08 * s, 0.5 * s, 0.25 * s, 0.745, 0xb98b4a, 8);
    for (const d of [-0.12, 0.12, 0.62]) q([x + d * s - 0.07 * s, 4.5], [x + d * s + 0.07 * s, 4.5], [x + d * s + 0.08 * s, y], [x + d * s - 0.08 * s, y], 0.74, 0xc79a58);
    elipse(x, y + 0.14 * s, 0.26 * s, 0.27 * s, 0.735, 0xd0a05a, 8);
    elipse(x, y + 0.04 * s, 0.14 * s, 0.11 * s, 0.725, BLANCO, 5);
    for (let i = 0; i < 4; i++) cinta([[x + (0.28 + i * 0.13) * s, y + 0.13 * s, 0.035], [x + (0.24 + i * 0.13) * s, y - 0.22 * s, 0.02]], 0.725, NEGRO);
    q([x - 0.15 * s, y + 0.18 * s], [x - 0.05 * s, y + 0.16 * s], [x - 0.05 * s, y + 0.2 * s], [x - 0.15 * s, y + 0.22 * s], 0.72, NEGRO);
    q([x + 0.05 * s, y + 0.16 * s], [x + 0.15 * s, y + 0.18 * s], [x + 0.15 * s, y + 0.22 * s], [x + 0.05 * s, y + 0.2 * s], 0.72, NEGRO);
  };
  tigre(10.42, 5.15, 1.0);
  tigre(11.1, 4.98, 0.85);
  caja(9.75, 12.1, 4.12, 4.46, 0.66, 0.78, 'metal', 0x85898b);
  aviso('frente', 9.8, 12.05, 4.15, 4.43, 0.65, 'ALFAPARF', {fondo: 0x85898b, tinta: 0xf2f2f2});

  // ---------- RIGHT MODULE: PROJECTING GROUND FLOOR ----------
  cuad([9.4, 4.08, 0.76], [12.5, 4.08, 0.76], [12.5, 3.25, 0], [9.4, 3.25, 0], 'liso', 0x2f62a8);
  for (const x of [9.4, 12.5]) cuad([x, 0, 0], [x, 0, 0.8], [x, 4.08, 0.8], [x, 3.25, 0], 'liso', AZ);
  caja(9.4, 12.5, 3.08, 3.25, 0, 0.9, 'liso', AZ);
  caja(9.4, 9.6, 0, 3.1, 0, 0.9, 'liso', AZ);
  caja(10.52, 10.66, 0, 3.1, 0, 0.9, 'liso', AZ);
  caja(12.32, 12.5, 0, 3.1, 0, 0.9, 'liso', AZ);
  caja(10.66, 12.32, 0, 0.15, 0.02, 0.9, 'liso', AZO);
  caja(10.66, 12.32, 0.15, 3.08, 0.14, 0.9, 'liso', 0x25282b);
  ventana('frente', 10.66, 12.32, 0.15, 3.08, 0.12, {vidrio: VID, marco: AZO, grosor: 0.06});
  // Recessed entrance with open blue leaf and chequered threshold
  pano('frente', 9.6, 10.52, 0, 3.08, 0.88, 'liso', 0x1d1513);
  ventana('frente', 9.65, 10.48, 0.05, 2.6, 0.86, {vidrio: 0x2b2020, marco: 0x5b1d20, nx: 2});
  caja(10.45, 10.52, 0.05, 2.7, 0.1, 0.88, 'liso', AZ);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++)
    techo(9.6 + i * 0.23, 9.83 + i * 0.23, 0.05 + j * 0.27, 0.32 + j * 0.27, 0.02, 'liso', (i + j) % 2 ? 0xe0ded8 : 0x1a1a1a);
  caja(9.3, 10.62, 3.08, 3.24, -0.22, 0.05, 'liso', 0x2f62a8);
  // Flame on awning
  const toldo = (x, y) => [x, y, (y - 3.25) / 0.83 * 0.76 - 0.02];
  cuad(toldo(9.7, 3.3), toldo(10.4, 3.42), toldo(10.75, 3.75), toldo(10.35, 3.6), 'liso', LLAMA);
  cuad(toldo(10.4, 3.42), toldo(10.85, 3.5), toldo(10.95, 4.04), toldo(10.75, 3.75), 'liso', LLAMA);

  // Lady mural in the shop window
  elipse(11.49, 0.95, 0.8, 1.05, 0.04, 0x55b7b5, 12, -0.72);
  q([10.8, 0.2], [12.0, 0.2], [11.75, 0.95], [11.02, 0.92], 0.03, PIEL);
  q([11.25, 0.88], [11.5, 0.88], [11.48, 1.25], [11.28, 1.25], 0.025, 0xc99272);
  elipse(11.35, 1.52, 0.3, 0.34, 0.02, 0x4a2a1e, 9);
  q([11.06, 1.0], [11.2, 0.95], [11.3, 1.45], [11.06, 1.5], 0.02, 0x4a2a1e);
  elipse(11.42, 1.42, 0.19, 0.27, 0.01, PIEL, 8);
  q([11.36, 1.27], [11.49, 1.27], [11.46, 1.31], [11.39, 1.31], 0, 0xa8322f);
  q([11.3, 1.46], [11.38, 1.46], [11.38, 1.5], [11.3, 1.5], 0, NEGRO);
  q([11.46, 1.46], [11.54, 1.46], [11.54, 1.5], [11.46, 1.5], 0, NEGRO);
  cinta([[11.8, 0.55, 0.2], [12.15, 0.9, 0.15], [11.9, 1.3, 0.13]], 0.01, PIEL);
  elipse(11.84, 1.38, 0.16, 0.09, 0, 0x7d4a2c, 5);

  // Melting clock
  caja(11.5, 12.05, 2.85, 3.25, -0.05, 0.12, 'liso', ORO);
  elipse(11.77, 2.98, 0.65, 0.58, -0.07, ORO, 14);
  elipse(12.12, 2.65, 0.24, 0.3, -0.065, ORO, 8);
  elipse(11.75, 3.0, 0.53, 0.47, -0.085, 0x6fb6dc, 14);
  for (let h = 0; h < 12; h++) {
    const a = h * Math.PI / 6, x = 11.75 + 0.43 * Math.sin(a), y = 3.0 + 0.38 * Math.cos(a);
    q([x - 0.025, y - 0.035], [x + 0.025, y - 0.035], [x + 0.025, y + 0.035], [x - 0.025, y + 0.035], -0.095, NEGRO);
  }
  cinta([[11.75, 3.0, 0.05], [11.45, 3.08, 0.02]], -0.1, NEGRO);
  cinta([[11.75, 3.0, 0.05], [11.7, 2.7, 0.02]], -0.1, NEGRO);

  // Barber poles
  const barbero = (x, y0, y1, z) => {
    const n = 9, h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) caja(x - 0.055, x + 0.055, y0 + i * h, y0 + (i + 1) * h, z - 0.11, z + 0.01, 'liso', [0xb02a32, 0xe8e6e0, 0x27457f][i % 3]);
    caja(x - 0.075, x + 0.075, y1, y1 + 0.07, z - 0.13, z + 0.01, 'metal', 0x2a2a2c);
    caja(x - 0.075, x + 0.075, y0 - 0.07, y0, z - 0.13, z + 0.01, 'metal', 0x2a2a2c);
  };
  barbero(9.15, 4.25, 5.3, 0.72);
  barbero(12.41, 1.95, 2.65, 0);

  // ---------- SIGNS ----------
  aviso('frente', 2.65, 9.0, 6.4, 7.3, 0.6, 'El Taller del Pelo', {fondo: AZ, tinta: 0x2e1a16});
  caja(10.0, 11.3, 6.46, 6.9, 0.57, 0.66, 'liso', 0x4b2c20);
  aviso('frente', 10.03, 11.27, 6.49, 6.87, 0.56, 'Peluquería', {fondo: 0x5a3727, tinta: 0xf0e8dc});

  // ---------- GOOSENECK LAMPS ----------
  for (const x of [2.45, 5.1, 7.3, 9.2, 11.8]) {
    caja(x - 0.02, x + 0.02, 7.3, 7.68, 0.6, 0.66, 'metal', 0x3a3630);
    caja(x - 0.02, x + 0.02, 7.64, 7.68, 0.28, 0.62, 'metal', 0x3a3630);
    caja(x - 0.06, x + 0.06, 7.52, 7.66, 0.24, 0.36, 'metal', 0x5c564a);
    caja(x - 0.13, x + 0.13, 7.45, 7.53, 0.17, 0.43, 'metal', 0x5c564a);
    caja(x - 0.21, x + 0.21, 7.39, 7.46, 0.09, 0.51, 'metal', 0x6a6353);
    caja(x - 0.06, x + 0.06, 7.34, 7.4, 0.24, 0.36, 'liso', 0xf3e2b0);
  }

  // ---------- BACK (inferred), blank party walls at the sides ----------
  rejilla(0.6, 11.9, 4.2, 5.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 10.8, {vidrio: 0x3a464b, marco: 0xb9bec2, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  ventana('fondo', 1.2, 3.4, 1.0, 2.5, 10.8, {vidrio: 0x3a464b, marco: 0xb9bec2, nx: 2});
  ventana('fondo', 8.8, 11.2, 1.0, 2.5, 10.8, {vidrio: 0x3a464b, marco: 0xb9bec2, nx: 2});
  pano('fondo', 5.6, 6.6, 0, 2.2, 10.82, 'metal', 0x4c5358);
  pano('fondo', 0, 12.5, 3.5, 3.65, 10.82, 'liso', 0x827e76);
}
