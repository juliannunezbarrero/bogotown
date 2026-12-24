export const medidas = { ancho: 24.2, fondo: 19.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4df, BL2 = 0xd3d4cf, PIZ = 0x3b3d41, PIZ2 = 0x47494c, NEG = 0x26282b;
  const CUB = 0xb4b7b5, GRIS = 0x74777a, MARCO = 0xeeeeea, VID = 0x8fa3aa, ZOC = 0x8b8b86;

  // Extruded prism along x from a 4-point [z, y] profile
  const prisma = (x0, x1, q, mat, col) => {
    for (const x of [x0, x1]) cuad([x, q[0][1], q[0][0]], [x, q[1][1], q[1][0]], [x, q[2][1], q[2][0]], [x, q[3][1], q[3][0]], mat, col);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([x0, a[1], a[0]], [x1, a[1], a[0]], [x1, b[1], b[0]], [x0, b[1], b[0]], mat, col);
    }
  };
  // Thin raised strip following a roof slope
  const faja = (x0, x1, z0, y0, z1, y1, h, col) =>
    prisma(x0, x1, [[z0, y0 - 0.05], [z0, y0 + h], [z1, y1 + h], [z1, y1 - 0.05]], 'liso', col);
  const v = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx || 1, ny: ny || 1 });

  // ===== HOUSE 1: left, frontmost, tallest =====
  caja(0.25, 7.8, 0, 5.6, 0.3, 12.7, 'liso', BL);
  caja(4.1, 7.8, 0, 3.0, 12.7, 14.8, 'liso', BL);
  techo(4.1, 7.8, 12.7, 14.8, 3.03, 'concreto', GRIS);
  prisma(0.25, 7.8, [[1.5, 5.5], [1.5, 7.9], [6.5, 8.6], [6.5, 5.5]], 'liso', BL);
  prisma(0.25, 7.8, [[6.5, 5.5], [6.5, 8.6], [11.2, 7.4], [12.7, 5.6]], 'liso', BL);

  // slate cladding on the left of the front
  prisma(0.42, 2.2, [[0.24, 3.3], [0.24, 5.6], [1.55, 7.92], [1.55, 3.3]], 'concreto', PIZ);
  for (let i = 1; i < 6; i++) caja(0.42, 2.2, 3.3 + i * 0.4, 3.33 + i * 0.4, 0.21, 0.3, 'liso', NEG);
  // white party wall edge
  prisma(0.25, 0.42, [[0.22, 0], [0.22, 5.7], [1.5, 8.0], [1.5, 0]], 'liso', BL);

  // slate skirt roof under the upper window band
  prisma(2.7, 7.8, [[0.22, 5.45], [0.22, 5.62], [1.5, 6.8], [1.5, 5.45]], 'concreto', PIZ2);
  for (let i = 1; i < 6; i++) {
    const t = i / 6, z = 0.22 + 1.28 * t, y = 5.62 + 1.18 * t;
    caja(2.75, 7.55, y - 0.02, y + 0.03, z - 0.04, z + 0.04, 'liso', PIZ);
  }
  caja(2.7, 7.8, 5.35, 5.5, 0.18, 0.4, 'liso', BL2);
  // long upper window
  ventana('frente', 2.9, 7.3, 6.88, 7.75, 1.5, { vidrio: 0xa3b4b8, marco: 0xc9ceca, nx: 4, ny: 1 });

  // light sheet roof with ribs
  inclinado(0.25, 7.8, 7.95, 1.3, 8.65, 6.5, 'metal', CUB);
  caja(2.7, 7.8, 7.82, 7.96, 1.28, 1.55, 'liso', NEG);
  inclinado(0.25, 7.8, 8.65, 6.5, 7.45, 11.2, 'metal', GRIS);
  inclinado(0.25, 7.8, 7.45, 11.2, 5.64, 12.7, 'concreto', PIZ);
  for (let i = 1; i < 7; i++) faja(0.25 + i * 1.07, 0.31 + i * 1.07, 1.4, 7.95, 6.5, 8.65, 0.05, 0x8d9190);
  faja(0.25, 0.42, 1.3, 7.95, 6.5, 8.65, 0.1, PIZ);
  faja(7.55, 7.8, 1.3, 7.95, 6.5, 8.65, 0.12, NEG);
  faja(7.55, 7.8, 0.2, 5.65, 1.5, 7.98, 0.12, NEG);
  caja(4.7, 6.5, 8.2, 8.82, 5.3, 6.6, 'metal', 0xc4c8c6);
  caja(1.0, 1.9, 8.0, 9.1, 8.2, 9.0, 'liso', BL);

  // chimney and satellite dish
  caja(2.12, 2.75, 0, 8.45, 0.15, 1.75, 'liso', BL);
  caja(2.06, 2.81, 8.4, 8.52, 0.1, 1.8, 'liso', BL2);
  caja(2.4, 2.46, 8.5, 8.9, 0.75, 0.81, 'metal', GRIS);
  {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      p.push([2.43 + 0.36 * Math.cos(a), 8.9 + 0.32 * Math.sin(a), 0.75 + 0.14 * Math.sin(a)]);
    }
    cuad(p[0], p[1], p[2], p[3], 'metal', 0xc8cbca);
    cuad(p[0], p[3], p[4], p[7], 'metal', 0xc8cbca);
    cuad(p[4], p[5], p[6], p[7], 'metal', 0xc8cbca);
  }

  // front openings
  v('frente', 2.95, 4.3, 3.4, 5.1, 0.3, 2);
  v('frente', 4.55, 5.4, 3.0, 5.1, 0.3, 1, 2);
  v('frente', 5.7, 7.55, 3.4, 5.1, 0.3, 3);
  caja(2.75, 7.8, 2.75, 2.9, 0.18, 0.35, 'liso', BL2);
  v('frente', 0.75, 1.8, 0.95, 2.35, 0.3, 2);
  v('frente', 3.0, 5.8, 0.15, 2.45, 0.3, 4);
  pano('frente', 6.3, 7.3, 0.05, 2.35, 0.27, 'liso', 0x4b3a30);
  // left side
  v('izq', 4.6, 5.7, 6.1, 7.3, 0.25, 2);
  v('izq', 8.3, 9.4, 3.5, 4.8, 0.25, 2);
  // back
  v('fondo', 0.8, 3.2, 3.3, 4.9, 12.7, 3);
  v('fondo', 4.6, 7.2, 3.6, 4.9, 12.7, 3);
  v('fondo', 4.6, 7.2, 0.2, 2.4, 14.8, 3);
  v('fondo', 1.0, 3.2, 0.9, 2.3, 12.7, 2);

  // ===== HOUSE 2: middle, set back, dark upper storey =====
  caja(7.8, 14.45, 0, 5.0, 2.98, 14.8, 'liso', BL);
  techo(7.8, 14.45, 12, 14.8, 5.03, 'concreto', GRIS);
  prisma(7.8, 14.4, [[5, 4.9], [5, 7.7], [8.5, 8.0], [8.5, 4.9]], 'concreto', NEG);
  prisma(7.8, 14.4, [[8.5, 4.9], [8.5, 8.0], [12, 7.5], [12.4, 4.9]], 'concreto', NEG);
  inclinado(7.8, 14.4, 7.75, 4.9, 8.05, 8.5, 'metal', GRIS);
  inclinado(7.8, 14.4, 8.05, 8.5, 7.55, 12, 'metal', GRIS);
  caja(7.8, 14.4, 7.62, 7.78, 4.86, 5.1, 'liso', 0x55585a);
  faja(14.2, 14.45, 4.86, 7.75, 8.5, 8.05, 0.1, NEG);
  caja(12.3, 13.1, 7.7, 8.3, 7.0, 7.7, 'liso', BL2);
  for (let i = 1; i < 14; i++) caja(7.8 + i * 0.47, 7.83 + i * 0.47, 5.9, 7.62, 4.96, 5.02, 'liso', 0x34373a);
  v('frente', 9.15, 10.05, 6.75, 7.25, 4.97, 2);
  v('frente', 11.35, 13.45, 6.15, 7.3, 4.97, 3);

  // lower slate roof and pale translucent strip
  prisma(7.8, 14.45, [[2.94, 4.85], [2.94, 5.05], [5, 5.98], [5, 4.85]], 'concreto', PIZ2);
  for (let i = 1; i < 7; i++) {
    const t = i / 7, z = 2.94 + 2.06 * t, y = 5.05 + 0.93 * t;
    caja(7.8, 12.6, y - 0.02, y + 0.03, z - 0.04, z + 0.04, 'liso', PIZ);
  }
  inclinado(12.65, 14.25, 5.1, 2.94, 6.03, 5, 'metal', 0xdde1df);
  for (let i = 0; i < 4; i++) faja(12.62 + i * 0.53, 12.67 + i * 0.53, 2.94, 5.08, 5, 6.0, 0.06, 0x9da2a1);
  caja(7.8, 14.45, 4.78, 4.92, 2.9, 3.1, 'liso', BL2);

  v('frente', 8.05, 9.25, 3.3, 4.55, 2.98, 2, 2);
  v('frente', 9.8, 11.6, 3.3, 4.55, 2.98, 3);
  v('frente', 12.1, 14.1, 3.3, 4.55, 2.98, 3);
  caja(7.8, 14.45, 2.72, 2.86, 2.9, 3.1, 'liso', BL2);
  pano('frente', 8.2, 9.2, 0.05, 2.35, 2.95, 'liso', 0x4b3a30);
  v('frente', 9.8, 13.8, 0.15, 2.45, 2.98, 5);
  v('fondo', 8.4, 10.6, 3.2, 4.5, 14.8, 3);
  v('fondo', 8.4, 10.6, 0.2, 2.4, 14.8, 3);

  // ===== HOUSE 3: right, lowest, two bays with pitched roofs =====
  caja(14.45, 23.2, 0, 4.7, 4.5, 17.9, 'liso', BL);
  caja(17.7, 23.2, 0, 4.7, 17.9, 19.6, 'liso', BL);
  caja(23.2, 24.1, 0, 4.7, 8.5, 19.6, 'liso', BL);
  cuad([23.2, 0, 4.5], [24.1, 0, 8.5], [24.1, 4.7, 8.5], [23.2, 4.7, 4.5], 'liso', BL);
  cuad([23.2, 4.7, 4.5], [23.25, 4.7, 4.5], [24.1, 4.7, 8.5], [23.2, 4.7, 8.5], 'concreto', GRIS);
  techo(23.2, 24.1, 8.5, 19.6, 4.73, 'concreto', GRIS);
  techo(17.7, 23.2, 17.9, 19.6, 4.73, 'concreto', GRIS);
  prisma(14.45, 23.2, [[4.45, 4.6], [4.45, 4.78], [10, 6.6], [10, 4.6]], 'liso', BL2);
  prisma(14.45, 23.2, [[10, 4.6], [10, 6.6], [17.9, 4.8], [17.9, 4.6]], 'liso', BL2);
  inclinado(14.45, 23.2, 4.82, 4.43, 6.64, 10, 'concreto', GRIS);
  inclinado(14.45, 23.2, 6.64, 10, 4.84, 17.9, 'concreto', GRIS);
  for (let i = 1; i < 12; i++) faja(14.45 + i * 0.73, 14.5 + i * 0.73, 4.45, 4.82, 10, 6.64, 0.05, 0x5d6063);
  faja(17.5, 17.75, 4.45, 4.82, 10, 6.64, 0.2, BL);
  faja(17.5, 17.75, 10, 6.64, 17.9, 4.84, 0.2, BL);
  faja(23.0, 23.2, 4.45, 4.82, 10, 6.64, 0.14, NEG);
  caja(19.3, 20.0, 5.5, 7.7, 9.0, 9.8, 'liso', BL);
  caja(14.45, 23.2, 4.52, 4.68, 4.42, 4.6, 'liso', NEG);

  for (const x of [14.8, 18.0]) {
    v('frente', x, x + 1.1, 3.1, 4.3, 4.5, 2);
    v('frente', x + 1.4, x + 2.5, 3.1, 4.3, 4.5, 2);
    v('frente', x + 1.3, x + 2.6, 0.2, 2.4, 4.5, 2);
    pano('frente', x + 0.1, x + 1.0, 0.05, 2.3, 4.47, 'liso', 0x4b3a30);
  }
  v('frente', 21.1, 22.8, 3.1, 4.3, 4.5, 3);
  v('frente', 21.1, 22.8, 0.9, 2.4, 4.5, 3);
  caja(14.45, 23.2, 2.65, 2.78, 4.43, 4.6, 'liso', BL2);

  // right side and back
  for (const z of [9.6, 12.8, 16.0]) {
    v('der', z, z + 1.6, 3.1, 4.3, 24.1, 2);
    v('der', z, z + 1.6, 0.9, 2.3, 24.1, 2);
  }
  rejilla(18.0, 23.8, 3.0, 4.4, 3, 1, (a0, a1, y0, y1) => v('fondo', a0, a1, y0, y1, 19.6, 2), { margenX: 0.25, margenY: 0.05 });
  rejilla(18.0, 23.8, 0.2, 2.5, 3, 1, (a0, a1, y0, y1) => v('fondo', a0, a1, y0, y1, 19.6, 2), { margenX: 0.25, margenY: 0.05 });
  v('fondo', 14.9, 17.0, 3.1, 4.3, 17.9, 3);
  v('fondo', 14.9, 17.0, 0.2, 2.4, 17.9, 3);

  // base courses
  caja(0.25, 7.8, 0, 0.14, 0.24, 0.35, 'concreto', ZOC);
  caja(7.8, 14.45, 0, 0.14, 2.92, 3.05, 'concreto', ZOC);
  caja(14.45, 23.2, 0, 0.14, 4.44, 4.55, 'concreto', ZOC);
}
