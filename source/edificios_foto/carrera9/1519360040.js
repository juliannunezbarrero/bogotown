export const medidas = { ancho: 13.0, fondo: 21.8, alto: 8.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe3e1dc, B = 0xbab2a5, B2 = 0xc9c3b8, G = 0x5d6a70, DK = 0x39444a, M = 0xd9d8d3;
  const NAVY = 0x2f2b78, TEAL = 0x35a99a, GR = 0x8b8a86;

  // ---------- MASSING ----------
  caja(1.95, 11.15, 0, 4.9, 0.6, 16, 'liso', B2);
  caja(0, 1.95, 0, 2.7, 0.35, 16, 'liso', W);
  caja(0, 1.95, 2.7, 4.9, 1.5, 16, 'liso', W);
  caja(11.15, 13, 0, 1.75, 1.0, 16, 'liso', B2);
  caja(11.15, 13, 1.75, 4.9, 1.4, 16, 'liso', B2);
  caja(0, 6.4, 4.9, 7.6, -0.15, 16, 'liso', W);
  caja(6.4, 13, 4.9, 7.6, -0.15, 16, 'liso', B2);
  caja(3.15, 10.15, 0, 5.0, 16, 21.55, 'liso', B2);

  // ---------- ROOF ----------
  techo(0.15, 12.85, 0.1, 15.85, 7.62, 'concreto', GR);
  caja(0, 6.4, 7.45, 7.9, -0.5, 0.1, 'liso', W);
  caja(6.4, 13, 7.45, 7.95, -0.5, 0.1, 'liso', B2);
  caja(0, 6.4, 7.84, 7.93, -0.56, 0.1, 'liso', 0xcfccc5);
  caja(6.4, 13, 7.88, 7.97, -0.56, 0.1, 'liso', 0xa9a297);
  caja(0, 0.15, 7.6, 7.9, 0.1, 16, 'liso', W);
  caja(12.85, 13, 7.6, 7.9, 0.1, 16, 'liso', B2);
  caja(0.15, 12.85, 7.6, 7.9, 15.85, 16, 'liso', B2);
  caja(6.3, 6.5, 7.6, 7.88, 0.1, 15.85, 'liso', B2);
  caja(7.0, 7.6, 7.6, 8.08, 0.5, 1.1, 'concreto', 0x77736c);
  techo(3.3, 10.0, 16.1, 21.4, 5.02, 'concreto', GR);
  caja(3.15, 3.3, 5, 5.25, 16, 21.55, 'liso', B2);
  caja(10.0, 10.15, 5, 5.25, 16, 21.55, 'liso', B2);
  caja(3.3, 10.0, 5, 5.25, 21.4, 21.55, 'liso', B2);
  // satellite dish
  caja(6.67, 6.73, 7.6, 8.25, 0.6, 0.66, 'metal', 0x55585a);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, m = (a + b) / 2, r = 0.28;
    cuad([6.7, 8.25, 0.59],
      [6.7 + r * Math.cos(a), 8.25 + r * Math.sin(a), 0.5],
      [6.7 + r * Math.cos(m), 8.25 + r * Math.sin(m), 0.5],
      [6.7 + r * Math.cos(b), 8.25 + r * Math.sin(b), 0.5], 'metal', 0x4c4e50);
  }

  // ---------- UPPER FLOOR, FRONT ----------
  caja(0, 6.38, 4.9, 6.2, -0.4, -0.15, 'liso', W);
  caja(6.42, 10.12, 4.95, 6.2, -0.38, -0.15, 'liso', B);
  caja(10.2, 13, 4.88, 6.2, -0.4, -0.15, 'liso', B2);
  caja(6.42, 13, 6.16, 6.24, -0.44, -0.15, 'liso', B2);
  const piers = [[0, 0.27, W], [6.22, 6.4, W], [6.4, 6.55, B2], [9.95, 10.25, B2], [12.88, 13, B2]];
  for (const q of piers) caja(q[0], q[1], 6.2, 7.45, -0.36, -0.15, 'liso', q[2]);
  // left ribbon window, frameless look
  const sp = [0.27, 2.25, 2.8, 3.85, 4.9, 6.22];
  for (let i = 0; i < 5; i++)
    ventana('frente', sp[i], sp[i + 1], 6.22, 7.43, -0.17, {vidrio: i === 1 ? 0xa9b1b3 : 0x74828a, marco: 0x8d9497, grosor: 0.025, saliente: 0.04});
  // right windows, with curtains behind the glass
  const wr = [[6.55, 6.95, 0x4a4b4d], [6.95, 8.32, 0x9a5a45], [8.32, 9.65, 0x594643], [9.65, 9.95, 0x55565a],
    [10.25, 10.6, 0x8f5441], [10.6, 11.6, 0x9a5f49], [11.6, 12.5, 0x9a5f49], [12.5, 12.88, 0x8f5441]];
  for (const q of wr)
    ventana('frente', q[0], q[1], 6.24, 7.43, -0.17, {vidrio: q[2], marco: 0xc9c7c1, grosor: 0.05, saliente: 0.06});
  // open casement leaves
  caja(6.6, 6.64, 6.3, 7.38, -0.5, -0.17, 'metal', M);
  caja(9.86, 9.9, 6.3, 7.38, -0.5, -0.17, 'metal', M);

  // ---------- SIGNS ----------
  caja(0.05, 1.65, 5.08, 6.16, -0.48, -0.4, 'liso', 0x1f63b8);
  aviso('frente', 0.1, 1.6, 5.1, 5.3, -0.49, 'BAÑO Y PELUQUERÍA', {fondo: 0x1f63b8, tinta: 0xffffff});
  aviso('frente', 0.5, 1.2, 5.45, 5.72, -0.5, 'Fantasy Paws', {fondo: 0x8fd6ee, tinta: 0xd6337a});
  const disc = (cx, cy, rx, ry, z, col) => {
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, b = a + Math.PI / 4, m = a + Math.PI / 8;
      cuad([cx, cy, z], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(m), cy + ry * Math.sin(m), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z], 'liso', col);
    }
  };
  disc(0.85, 5.58, 0.44, 0.24, -0.487, 0x8fd6ee);
  disc(0.83, 5.9, 0.19, 0.17, -0.492, 0xf5cf62);
  disc(0.77, 5.92, 0.025, 0.03, -0.497, 0x222222);
  disc(0.89, 5.92, 0.025, 0.03, -0.497, 0x222222);
  aviso('frente', 2.4, 4.3, 5.92, 6.13, -0.41, 'Oncología Veterinaria', {fondo: W, tinta: NAVY});
  // OncoVet lettering built from strokes
  const Z = -0.425;
  const arc = (cx, cy, rx, ry, t, a0, a1, n, col, z) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
        [cx + (rx - t) * Math.cos(b), cy + (ry - t) * Math.sin(b), z],
        [cx + (rx - t) * Math.cos(a), cy + (ry - t) * Math.sin(a), z], 'liso', col);
    }
  };
  const bar = (x0, x1, y0, y1, col) => caja(x0, x1, y0, y1, -0.43, -0.4, 'liso', col);
  const PI = Math.PI;
  arc(2.48, 5.47, 0.34, 0.34, 0.1, 0, 2 * PI, 20, NAVY, Z);
  bar(2.92, 3.01, 5.14, 5.6, NAVY);
  arc(3.12, 5.42, 0.2, 0.2, 0.09, 0, PI, 10, NAVY, Z);
  bar(3.23, 3.32, 5.14, 5.42, NAVY);
  arc(3.63, 5.38, 0.24, 0.24, 0.09, 0.25 * PI, 1.75 * PI, 14, NAVY, Z);
  arc(4.1, 5.38, 0.24, 0.24, 0.09, 0, 2 * PI, 16, NAVY, Z);
  cuad([4.22, 5.88, -0.44], [4.36, 5.88, -0.44], [4.6, 5.14, -0.44], [4.46, 5.14, -0.44], 'liso', 0x2b8f94);
  cuad([4.72, 5.98, -0.45], [4.88, 5.98, -0.45], [4.6, 5.14, -0.45], [4.46, 5.14, -0.45], 'liso', TEAL);
  for (let i = 0; i < 5; i++) {
    const y = 5.38 + i * 0.12, x = 4.55 + i * 0.045;
    cuad([x, y, -0.46], [x + 0.13, y + 0.04, -0.46], [x + 0.13, y + 0.07, -0.46], [x, y + 0.03, -0.46], 'liso', 0xd5eee8);
  }
  arc(4.98, 5.38, 0.24, 0.24, 0.09, 0, 1.75 * PI, 15, NAVY, Z);
  bar(4.78, 5.18, 5.35, 5.42, NAVY);
  bar(5.29, 5.38, 5.14, 5.82, NAVY);
  bar(5.2, 5.5, 5.53, 5.61, NAVY);
  bar(5.38, 5.5, 5.14, 5.22, NAVY);
  aviso('frente', 5.52, 5.7, 5.14, 5.3, -0.41, 'fs', {fondo: W, tinta: 0x444444});
  // gigi pets sign
  aviso('frente', 10.45, 11.75, 5.2, 5.95, -0.41, 'gigi', {fondo: B2, tinta: 0x3b2c4c});
  aviso('frente', 12.2, 12.95, 5.33, 5.62, -0.41, 'pets', {fondo: B2, tinta: 0xe07a2c});
  aviso('frente', 11.7, 12.95, 4.98, 5.25, -0.41, 'guardería', {fondo: B2, tinta: 0x4a4348});
  arc(12.0, 5.85, 0.27, 0.27, 0.07, -0.35 * PI, 0.75 * PI, 10, 0x3b2c4c, Z);
  disc(11.72, 6.02, 0.19, 0.08, -0.43, 0xe07a2c);
  disc(11.58, 6.1, 0.08, 0.07, -0.435, 0xe07a2c);
  disc(11.96, 5.72, 0.12, 0.11, -0.43, 0x3b2c4c);
  bar(11.78, 11.85, 5.3, 5.98, 0xe07a2c);
  bar(11.93, 12.0, 5.3, 5.62, 0xe07a2c);
  bar(12.08, 12.15, 5.3, 5.62, 0xe07a2c);
  bar(11.78, 12.15, 5.3, 5.37, 0xe07a2c);

  // ---------- LOWER WALLS, LEFT UNIT ----------
  caja(1.95, 2.1, 0, 4.9, 0.35, 0.6, 'liso', W);
  caja(6.02, 6.4, 0, 4.9, 0.35, 0.6, 'liso', W);
  caja(6.4, 6.6, 0, 4.9, 0.35, 0.6, 'liso', B2);
  caja(2.1, 6.02, 1.8, 3.12, 0.35, 0.6, 'liso', W);
  caja(2.1, 6.02, 4.78, 4.9, 0.35, 0.6, 'liso', W);
  caja(1.92, 6.12, 2.1, 3.12, 0.23, 0.35, 'liso', 0xeceae6);
  aviso('frente', 2.0, 5.75, 2.62, 3.06, 0.22, 'CLÍNICA VETERINARIA', {fondo: 0xeceae6, tinta: 0x1c2352});
  aviso('frente', 2.15, 5.45, 2.18, 2.6, 0.22, 'BAÑO Y PELUQUERÍA', {fondo: 0xeceae6, tinta: 0xc23a36});
  aviso('frente', 3.7, 4.2, 1.88, 2.06, 0.335, 'GARAJE', {fondo: 0xa3202c, tinta: 0x2a1012});
  disc(2.87, 1.97, 0.11, 0.1, 0.33, 0xc9b53a);
  pano('frente', 4.85, 5.02, 1.89, 2.06, 0.335, 'liso', 0x2f9a55);
  ventana('frente', 2.1, 6.02, 3.12, 4.78, 0.58, {vidrio: DK, marco: M, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1});
  for (let i = 0; i <= 27; i++) {
    const x = 2.13 + i * 3.84 / 27;
    caja(x - 0.011, x + 0.011, 3.12, 4.78, 0.4, 0.425, 'metal', M);
  }
  for (const y of [3.25, 3.95, 4.62]) caja(2.1, 6.02, y, y + 0.03, 0.395, 0.43, 'metal', M);
  caja(3.0, 4.6, 4.5, 4.9, 0.2, 0.38, 'liso', 0x2b2a2b);
  disc(2.27, 3.32, 0.11, 0.11, 0.385, 0xc9b53a);
  cuad([2.27, 3.12, 0.39], [2.29, 3.12, 0.39], [2.29, 3.32, 0.39], [2.27, 3.32, 0.39], 'liso', 0xc9b53a);
  pano('frente', 5.5, 5.95, 3.14, 3.4, 0.39, 'liso', 0xc9ccc4);

  // garage doors, ribbed
  const porton = (a, b, h, col) => {
    pano('frente', a, b, 0, h, 0.585, 'metal', col);
    const n = Math.max(2, Math.round((b - a) / 0.13));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.01, x + 0.01, 0.05, h - 0.05, 0.575, 'liso', 0xa9acad);
    }
    caja(a, a + 0.05, 0, h, 0.53, 0.6, 'metal', M);
    caja(b - 0.05, b, 0, h, 0.53, 0.6, 'metal', M);
    caja(a, b, h - 0.06, h, 0.53, 0.6, 'metal', M);
  };
  porton(2.1, 3.05, 1.8, 0xc9ccce);
  porton(3.05, 5.0, 1.8, 0xc9ccce);
  porton(5.0, 6.02, 1.8, 0xd2d4d5);

  // ---------- LOWER WALLS, RIGHT UNIT ----------
  caja(6.6, 10.97, 1.95, 3.0, 0.35, 0.6, 'liso', B);
  caja(6.55, 11.0, 2.96, 3.03, 0.28, 0.6, 'liso', B2);
  caja(6.6, 10.97, 4.76, 4.9, 0.35, 0.6, 'liso', B2);
  caja(10.97, 11.2, 0, 4.9, 0.35, 1.4, 'liso', B2);
  const wl = [6.6, 6.97, 8.17, 9.4, 10.63, 10.97];
  for (let i = 0; i < 5; i++)
    ventana('frente', wl[i], wl[i + 1], 3.03, 4.76, 0.5, {vidrio: G, marco: 0xcfcdc6, grosor: 0.045, saliente: 0.06});
  caja(6.6, 10.97, 3.03, 4.76, 0.51, 0.6, 'liso', DK);
  porton(6.6, 8.07, 1.95, 0xc6cacd);
  porton(8.07, 9.5, 1.95, 0xd3d5d6);
  porton(9.5, 10.97, 1.95, 0xc6cacd);
  ventana('frente', 6.7, 7.98, 1.6, 1.88, 0.57, {vidrio: 0x8b989d, marco: M, grosor: 0.03, nx: 4});

  // ---------- LEFT ENTRANCE: recess, landing, rails ----------
  caja(0, 0.3, 2.7, 4.9, 0.35, 1.5, 'liso', W);
  caja(1.75, 1.95, 2.7, 4.9, 0.35, 1.5, 'liso', W);
  pano('frente', 0.95, 1.7, 2.7, 4.75, 1.48, 'liso', 0x35322f);
  caja(1.0, 1.72, 2.72, 4.7, 1.36, 1.42, 'liso', 0xcac7c0);
  caja(1.0, 1.05, 2.7, 4.72, 1.36, 1.5, 'liso', M);
  for (let i = 0; i < 6; i++) caja(0.34 + i * 0.1, 0.36 + i * 0.1, 2.7, 4.9, 0.6, 0.63, 'metal', M);
  caja(0.3, 0.9, 3.7, 3.74, 0.59, 0.64, 'metal', M);
  caja(1.93, 2.1, 4.6, 4.78, 0.2, 0.35, 'metal', 0x2c2c2c);
  aviso('frente', 1.78, 1.93, 3.95, 4.05, 0.34, '97-15', {fondo: 0x2a3038, tinta: 0xffffff});
  caja(0.5, 1.92, 0, 2.7, -0.9, 0.35, 'liso', W);
  caja(0.25, 0.5, 0, 2.53, -0.9, 0.35, 'concreto', 0x8c8478);
  caja(0, 0.25, 0, 2.36, -0.9, 0.35, 'concreto', 0x8c8478);
  techo(0.5, 1.92, -0.9, 0.35, 2.71, 'concreto', 0x7d6a5e);
  caja(0, 1.92, 0, 2.78, -1.0, -0.9, 'liso', W);
  baranda('frente', 0.05, 1.88, 2.78, -0.95, {alto: 0.6, color: 0xe9e9e6, cada: 0.9});
  baranda('der', -0.9, 0.3, 2.7, 1.86, {alto: 0.68, color: 0xe9e9e6, cada: 0.6});

  // ---------- RIGHT ENTRANCE: gate and brick steps ----------
  caja(12.87, 13, 0, 4.9, 0.35, 1.4, 'liso', B2);
  pano('frente', 11.2, 12.87, 1.75, 4.9, 1.38, 'liso', 0x8d857b);
  pano('frente', 11.6, 12.6, 1.75, 4.3, 1.36, 'liso', 0x3a3431);
  ventana('frente', 11.95, 12.5, 2.5, 4.0, 1.35, {vidrio: 0x7d8a90, marco: M, grosor: 0.05});
  for (let i = 0; i <= 12; i++) {
    const x = 11.23 + i * 1.6 / 12;
    caja(x - 0.012, x + 0.012, 1.75, 4.9, 0.72, 0.745, 'metal', M);
  }
  for (const y of [1.8, 2.75, 3.95, 4.8]) caja(11.2, 12.87, y, y + 0.045, 0.71, 0.755, 'metal', M);
  caja(11.75, 11.81, 1.75, 3.97, 0.7, 0.76, 'metal', M);
  caja(12.7, 12.76, 1.75, 3.97, 0.7, 0.76, 'metal', M);
  caja(11.82, 11.95, 2.75, 3.05, 0.69, 0.76, 'metal', 0xb9b7b0);
  aviso('frente', 10.99, 11.18, 4.42, 4.54, 0.34, '97-13', {fondo: 0x2a3038, tinta: 0xffffff});
  for (let i = 0; i < 10; i++) {
    const z = -1.5 + i * 0.25, y = (i + 1) * 0.175;
    caja(11.3, 12.98, i * 0.175, y, z, 1.0, 'ladrillo', 0x8b4538);
    caja(11.3, 12.98, y - 0.035, y + 0.004, z, z + 0.05, 'liso', 0xa6705a);
  }
  // sloping stair wall
  const xa = 11.08, xb = 11.3;
  for (const x of [xa, xb])
    cuad([x, 0, -1.5], [x, 0, 0.36], [x, 2.15, 0.36], [x, 0.85, -1.5], 'liso', W);
  cuad([xa, 0.85, -1.5], [xb, 0.85, -1.5], [xb, 2.15, 0.36], [xa, 2.15, 0.36], 'liso', 0xd0cdc6);
  cuad([xa, 0, -1.5], [xb, 0, -1.5], [xb, 0.85, -1.5], [xa, 0.85, -1.5], 'liso', W);
  caja(xb - 0.1, xb, 0, 2.15, 0.35, 1.0, 'liso', W);

  // ---------- DOWNPIPES AND CABLE BOX ----------
  caja(6.36, 6.45, 4.95, 7.45, -0.47, -0.36, 'liso', M);
  caja(6.36, 6.45, 4.82, 4.95, -0.47, 0.35, 'liso', M);
  caja(6.36, 6.45, 3.0, 4.9, 0.26, 0.35, 'liso', M);
  caja(6.15, 6.45, 2.94, 3.03, 0.23, 0.35, 'liso', M);
  caja(6.15, 6.24, 0, 3.0, 0.26, 0.35, 'liso', M);
  caja(10.11, 10.2, 4.88, 7.45, -0.46, -0.15, 'liso', M);
  caja(10.11, 11.1, 4.84, 4.91, -0.46, -0.38, 'liso', M);
  caja(6.16, 6.3, 5.6, 5.78, -0.46, -0.4, 'liso', 0xcfcdc8);

  // ---------- SIDES (party walls) ----------
  for (const y of [4.85, 7.4]) {
    pano('izq', 0.4, 15.9, y, y + 0.1, -0 + 0.0, 'liso', 0xcdcac3);
    pano('der', 0.4, 15.9, y, y + 0.1, 13, 'liso', 0xb0a99d);
  }

  // ---------- BACK ----------
  rejilla(3.5, 9.8, 5.5, 7.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16, {vidrio: G, marco: M, nx: 2});
  }, {margenX: 0.25, margenY: 0.15});
  for (const q of [[0.7, 2.5], [10.8, 12.5]])
    for (const y of [3.1, 5.8])
      ventana('fondo', q[0], q[1], y, y + 1.3, 16, {vidrio: G, marco: M, nx: 2});
  rejilla(3.5, 9.8, 2.9, 4.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 21.55, {vidrio: G, marco: M, nx: 2});
  }, {margenX: 0.25, margenY: 0.15});
  ventana('fondo', 7.2, 9.4, 0.9, 2.1, 21.55, {vidrio: G, marco: M, nx: 3});
  pano('fondo', 4.2, 5.2, 0, 2.1, 21.57, 'metal', 0x8f9294);
}
