export const medidas = { ancho: 13, fondo: 12.7, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TEAL = 0x43828a, TEALD = 0x376f77, GRIS = 0x8d8a80, BLANCO = 0xd6d4ce, NEGRO = 0x17171a;
  const MORADO = 0x4c4080, TEJA = 0xa99a8c, TEJA2 = 0x8f8175, MARCO = 0xb9bdb8, VID = 0x39444a;

  // ---------- helpers ----------
  // block with a sloped top (front, back, sides, top)
  const prisma = (xa, ya, xb, yb, y0, z0, z1, col) => {
    cuad([xa, y0, z0], [xb, y0, z0], [xb, yb, z0], [xa, ya, z0], 'concreto', col);
    cuad([xa, y0, z1], [xb, y0, z1], [xb, yb, z1], [xa, ya, z1], 'concreto', col);
    cuad([xa, y0, z0], [xa, y0, z1], [xa, ya, z1], [xa, ya, z0], 'concreto', col);
    cuad([xb, y0, z0], [xb, y0, z1], [xb, yb, z1], [xb, yb, z0], 'concreto', col);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'concreto', GRIS);
    cuad([xa, ya - 0.1, z0 - 0.03], [xb, yb - 0.1, z0 - 0.03], [xb, yb, z0 - 0.03], [xa, ya, z0 - 0.03], 'concreto', GRIS);
  };
  // painted stroke on a front-facing plane
  const trazo = (pts, w, z, col, f) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = f(pts[i]), b = f(pts[i + 1]);
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      dx = dx / l * w / 2; dy = dy / l * w / 2;
      const e = 0.7;
      cuad([a[0] - dx * e - dy, a[1] - dy * e + dx, z], [b[0] + dx * e - dy, b[1] + dy * e + dx, z],
           [b[0] + dx * e + dy, b[1] + dy * e - dx, z], [a[0] - dx * e + dy, a[1] - dy * e - dx, z], 'liso', col);
    }
  };
  const mancha = (p, z, col, f) => {
    const q = p.map(f);
    cuad([q[0][0], q[0][1], z], [q[1][0], q[1][1], z], [q[2][0], q[2][1], z], [q[3][0], q[3][1], z], 'liso', col);
  };

  // ---------- main volumes ----------
  caja(0, 3.75, 0, 9.4, 3.95, 12.4, 'concreto', TEAL);
  caja(3.75, 8.95, 0, 10.9, 7, 12.4, 'concreto', TEAL);
  caja(3.75, 4.8, 0, 11.4, 3.95, 7, 'concreto', TEAL);
  prisma(3.75, 11.6, 4.8, 11.95, 11.4, 3.95, 7, TEAL);
  caja(4.8, 6.5, 0, 12.4, 3.85, 7.2, 'concreto', TEAL);
  prisma(4.8, 13.0, 5.75, 13.0, 12.4, 3.85, 7.2, TEAL);
  prisma(5.75, 12.85, 6.5, 12.55, 12.4, 3.85, 7.2, TEAL);
  caja(6.5, 7.5, 0, 11.4, 3.95, 6.45, 'concreto', TEAL);
  caja(6.5, 9.95, 0, 11.4, 6.45, 10.4, 'concreto', TEAL);
  caja(6.5, 7.5, 11.4, 11.52, 3.88, 6.45, 'concreto', GRIS);
  techo(3.75, 8.95, 10.4, 12.4, 10.92, 'concreto', GRIS);
  techo(6.5, 9.95, 6.45, 10.4, 11.42, 'concreto', GRIS);

  // ---------- left house: tiled gable roof ----------
  const n = 24, wT = 3.75 / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? TEJA : TEJA2;
    inclinado(i * wT, (i + 1) * wT, 9.4, 3.68, 11.2, 8.2, 'liso', c);
    cuad([i * wT, 9.4, 12.45], [(i + 1) * wT, 9.4, 12.45], [(i + 1) * wT, 11.2, 8.2], [i * wT, 11.2, 8.2], 'liso', c);
  }
  cuad([0, 9.4, 3.95], [0, 9.4, 12.4], [0, 11.18, 8.25], [0, 11.18, 8.15], 'concreto', TEAL);
  cuad([3.75, 9.4, 3.95], [3.75, 9.4, 12.4], [3.75, 11.18, 8.25], [3.75, 11.18, 8.15], 'concreto', TEAL);
  caja(0, 3.75, 9.27, 9.41, 3.68, 3.96, 'liso', 0xc3c8c4);
  caja(0, 0.1, 5, 9.3, 3.85, 3.96, 'liso', 0xb4c2c2);

  // dormer with shallow arched top
  caja(1.6, 3.74, 9.4, 11.1, 4.5, 8.2, 'concreto', TEAL);
  cuad([1.6, 11.1, 4.5], [3.74, 11.1, 4.5], [2.95, 11.48, 4.5], [2.35, 11.48, 4.5], 'concreto', TEAL);
  cuad([1.6, 11.1, 8.2], [3.74, 11.1, 8.2], [2.95, 11.48, 8.2], [2.35, 11.48, 8.2], 'concreto', TEAL);
  const arc = [[1.52, 11.08], [2.35, 11.5], [2.95, 11.5], [3.75, 11.08]];
  for (let i = 0; i < 3; i++) {
    const a = arc[i], b = arc[i + 1];
    cuad([a[0], a[1], 4.38], [b[0], b[1], 4.38], [b[0], b[1], 8.25], [a[0], a[1], 8.25], 'liso', GRIS);
    cuad([a[0], a[1] - 0.09, 4.38], [b[0], b[1] - 0.09, 4.38], [b[0], b[1], 4.38], [a[0], a[1], 4.38], 'liso', TEALD);
  }
  for (const v of [[1.72, 2.23], [2.33, 2.86], [2.96, 3.48]])
    ventana('frente', v[0], v[1], 9.85, 10.9, 4.5, { vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2, ny: 3 });
  caja(1.65, 3.55, 9.75, 9.83, 4.4, 4.52, 'liso', BLANCO);

  // ---------- teal facade windows ----------
  const vent = (a0, a1, y0, y1, p, nx, ny) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, grosor: 0.05, nx, ny });
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - 0.12, p + 0.02, 'concreto', 0xb9bab2);
  };
  vent(0.8, 2.85, 7.3, 8.55, 3.95, 5, 3);
  vent(4.38, 4.74, 10.1, 11.2, 3.95, 1, 4);
  vent(4.15, 4.55, 7.35, 8.6, 3.95, 1, 4);
  vent(5.52, 6.25, 7.9, 9.25, 3.85, 3, 4);
  // pilaster / flue
  caja(5.12, 5.42, 5, 10.15, 3.68, 3.86, 'concreto', TEAL);
  caja(5.06, 5.48, 10.15, 10.25, 3.64, 3.86, 'concreto', GRIS);
  // air conditioning unit on ledge
  caja(6.52, 7.2, 6.65, 6.85, 3.62, 3.96, 'concreto', TEALD);
  caja(6.6, 6.95, 6.85, 7.3, 3.66, 3.96, 'liso', 0xdcdedb);
  pano('frente', 6.65, 6.85, 6.95, 7.2, 3.65, 'liso', 0x9a9f9f);

  // chimneys
  caja(5.0, 5.38, 12.9, 13.45, 4.3, 4.8, 'concreto', BLANCO);
  caja(4.96, 5.4, 13.45, 13.56, 4.25, 4.85, 'concreto', 0x6b675f);
  caja(5.4, 5.88, 12.8, 13.65, 4.3, 4.9, 'concreto', BLANCO);
  caja(5.35, 5.94, 13.65, 13.78, 4.24, 4.96, 'concreto', 0x6b675f);
  caja(5.45, 5.83, 13.78, 13.9, 4.35, 4.85, 'concreto', 0x55524c);

  // black water tank
  const tx = 7.3, tz = 7.4, L = 12;
  for (let i = 0; i < L; i++) {
    const a = i / L * Math.PI * 2, b = (i + 1) / L * Math.PI * 2;
    const p = (r, t, y) => [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
    cuad(p(0.55, a, 11.4), p(0.55, b, 11.4), p(0.68, b, 12.75), p(0.68, a, 12.75), 'liso', 0x202326);
    cuad(p(0.74, a, 12.7), p(0.74, b, 12.7), p(0.74, b, 12.85), p(0.74, a, 12.85), 'liso', 0x2b2e31);
    cuad(p(0.74, a, 12.85), p(0.74, b, 12.85), p(0.15, b, 13.02), p(0.15, a, 13.02), 'liso', 0x2b2e31);
  }
  techo(tx - 0.15, tx + 0.15, tz - 0.15, tz + 0.15, 13.02, 'liso', 0x2b2e31);

  // ---------- purple mural block ----------
  caja(7.5, 13, 0, 12.75, 2.45, 6.45, 'concreto', 0x85898a);
  caja(7.5, 13, 12.75, 12.87, 2.38, 6.47, 'concreto', GRIS);
  pano('izq', 2.45, 3.95, 5, 12.75, 7.49, 'concreto', TEAL);
  pano('frente', 7.5, 13, 5, 12.75, 2.435, 'liso', MORADO);
  const M = q => [7.5 + (q[0] - 400) * 0.022, 12.75 - (q[1] - 250) * 0.0258];
  const z1 = 2.42, z2 = 2.405, z3 = 2.39, z4 = 2.375;
  // background colour patches
  mancha([[400, 250], [457, 250], [445, 288], [400, 302]], z1, 0x49a09c, M);
  mancha([[400, 355], [425, 362], [418, 380], [400, 385]], z1, 0x3f8f96, M);
  mancha([[612, 250], [650, 250], [650, 266], [622, 267]], z1, 0x49a09c, M);
  mancha([[612, 303], [630, 294], [650, 298], [650, 318]], z1, 0x49a09c, M);
  mancha([[622, 412], [650, 400], [650, 430], [632, 432]], z1, 0x49a09c, M);
  mancha([[445, 405], [480, 385], [470, 440], [440, 438]], z1, 0xa8904f, M);
  mancha([[470, 388], [580, 392], [575, 425], [465, 440]], z1, 0xa8904f, M);
  mancha([[400, 470], [425, 450], [432, 500], [400, 505]], z1, 0xb09a86, M);
  mancha([[600, 350], [625, 345], [626, 365], [606, 372]], z1, 0xa8904f, M);
  mancha([[490, 530], [600, 520], [570, 541], [480, 541]], z1, 0x7e8a6a, M);
  trazo([[570, 272], [604, 300]], 0.26, z1, 0xb9964a, M);
  trazo([[603, 272], [572, 300]], 0.26, z1, 0xb9964a, M);
  mancha([[515, 318], [540, 304], [592, 312], [560, 328]], z1, 0x4f8a5c, M);
  trazo([[520, 317], [585, 313]], 0.04, z2, 0x2c5a3c, M);
  trazo([[502, 400], [530, 412]], 0.16, z2, 0x3d62b0, M);
  trazo([[522, 392], [508, 425]], 0.16, z2, 0x3d62b0, M);
  // panel joints
  for (let i = 1; i < 9; i++) pano('frente', 7.5, 13, 5 + i * 0.86, 5.02 + i * 0.86, 2.428, 'liso', 0x3a3066);

  // upper black and white lettering
  const g = [
    [[448, 332], [458, 372], [470, 345], [484, 374], [488, 330]],
    [[512, 332], [496, 350], [510, 374], [524, 366]], [[498, 352], [520, 350]],
    [[534, 338], [530, 366], [552, 372], [557, 342], [534, 338]],
    [[566, 340], [604, 328], [576, 366], [606, 362]],
    [[455, 377], [500, 380], [560, 376], [588, 388]]
  ];
  for (const s of g) trazo(s, 0.46, z2, 0xe6e6ea, M);
  for (const s of g) trazo(s, 0.33, z3, NEGRO, M);
  for (const s of g.slice(0, 4)) trazo(s, 0.035, z4, 0xb9bcc6, M);
  for (const c of [[426, 353], [436, 382], [446, 390], [607, 356], [614, 378]]) {
    trazo([[c[0] - 4, c[1]], [c[0] + 4, c[1]]], 0.24, z2, 0xe6e6ea, M);
    trazo([[c[0] - 2, c[1]], [c[0] + 2, c[1]]], 0.12, z3, NEGRO, M);
  }
  trazo([[600, 402], [612, 396], [610, 410], [622, 400], [636, 408]], 0.05, z2, 0xd8d8e4, M);

  // big pink "1NC"
  const inc = [
    [[438, 468], [466, 456], [464, 520]], [[446, 522], [482, 522]],
    [[506, 522], [502, 456], [550, 518], [556, 452]],
    [[632, 462], [604, 456], [590, 484], [602, 514], [634, 510]]
  ];
  for (const s of inc) trazo(s, 0.82, z2, NEGRO, M);
  for (const s of inc) trazo(s, 0.62, z3, 0xc9a3b4, M);
  trazo([[440, 512], [446, 512], [440, 519], [447, 519]], 0.035, z4, NEGRO, M);
  trazo([[451, 512], [456, 512], [456, 519], [451, 519], [451, 512]], 0.035, z4, NEGRO, M);
  trazo([[460, 512], [466, 512], [462, 520]], 0.035, z4, NEGRO, M);
  for (const c of [[452, 470], [506, 475], [545, 480], [600, 470]])
    trazo([[c[0] - 1, c[1]], [c[0] + 1, c[1]]], 0.09, z4, NEGRO, M);

  // ---------- street-level wall, left stretch ----------
  caja(0, 7.5, 0, 4.4, 3.75, 3.96, 'concreto', BLANCO);
  caja(0, 7.5, 4.4, 4.88, 3.66, 3.96, 'concreto', 0xa39c8c);
  caja(0, 7.5, 4.88, 5.0, 3.6, 3.96, 'concreto', 0x6f6a60);
  const columna = (a, b, z, zb) => {
    caja(a, b, 0, 3.0, z, zb, 'concreto', 0xc6c5c0);
    caja(a, b, 3.0, 5.12, z, zb, 'concreto', 0x8b8375);
  };
  columna(1.3, 1.76, 3.61, 3.96);
  columna(1.92, 2.38, 3.61, 3.96);
  // flag-like panel
  pano('frente', 0, 1.3, 2.85, 4.4, 3.735, 'liso', 0x222226);
  pano('frente', 0, 1.3, 0, 1.55, 3.735, 'liso', 0x1f5a43);
  // "64" panel
  pano('frente', 2.38, 7.5, 3.6, 4.4, 3.735, 'liso', NEGRO);
  pano('frente', 6.85, 7.5, 2.95, 3.6, 3.735, 'liso', 0xd8c88e);
  pano('frente', 6.8, 7.3, 3.7, 4.25, 3.725, 'liso', 0xb8b8b4);
  trazo([[3.7, 4.05], [4.1, 4.05]], 0.05, 3.72, BLANCO, q => q);
  trazo([[3.9, 3.9], [3.9, 4.2]], 0.05, 3.72, BLANCO, q => q);
  mancha([[6.2, 0], [7.5, 0], [7.5, 0.95], [6.8, 0.6]], 3.735, 0x6e6b67, q => q);

  // pierced block screens (checkerboard) in front of dark glazed openings
  const celosia = (x0, x1, y0, y1, nx, ny, z, fcol) => {
    pano('frente', x0, x1, y0, y1, z, 'vidrio', 0x121214);
    rejilla(x0, x1, y0, y1, nx, ny, (a0, a1, b0, b1, i, j) => {
      if ((i + j) % 2) return;
      pano('frente', a0, a1, b0, b1, z - 0.02, 'liso', fcol((i + 0.5) / nx, (b0 + b1) / 2));
    }, { margenX: 0, margenY: 0 });
  };
  celosia(0, 0.95, 0.85, 3.6, 7, 20, 3.72, (u, y) => y > 2.85 ? 0x38383c : y > 1.55 ? 0xd9d8d2 : 0x2b7355);
  celosia(2.8, 6.85, 0.95, 3.7, 30, 22, 3.72, (u, y) =>
    u > 0.4 && u < 0.62 ? 0x303034 : u > 0.72 && y < 2.3 ? 0x4a4a4c : u < 0.4 && y > 2.6 && y < 3.1 ? 0x77777a : 0xd2d1cb);
  trazo([[3.75, 2.35], [3.2, 2.3], [3.15, 1.5], [3.75, 1.45], [3.75, 1.9], [3.2, 1.9]], 0.17, 3.685, 0xc9a13a, q => q);
  trazo([[4.35, 2.4], [4.1, 1.8], [4.8, 1.8]], 0.17, 3.685, 0xc9a13a, q => q);
  trazo([[4.6, 2.35], [4.6, 1.35]], 0.17, 3.685, 0xc9a13a, q => q);

  // security wire on top of wall
  baranda('frente', 0, 7.5, 5.0, 3.78, { alto: 0.55, color: 0x6d7474, cada: 0.3 });

  // ---------- street-level wall, right stretch ----------
  caja(7.5, 13, 0, 4.4, 2.25, 2.46, 'concreto', BLANCO);
  caja(7.5, 13, 4.4, 4.88, 2.16, 2.46, 'concreto', 0xa39c8c);
  caja(7.5, 13, 4.88, 5.0, 2.1, 2.46, 'concreto', 0x6f6a60);
  caja(7.5, 7.7, 0, 5.0, 2.3, 3.95, 'concreto', BLANCO);
  columna(7.5, 8.05, 2.11, 2.46);
  columna(12.5, 13, 2.11, 2.46);
  // black arch painting
  const ar = [[8.25, 3.45], [8.5, 3.8], [9.0, 4.1], [9.7, 4.3], [10.6, 4.36], [11.4, 4.3], [12.0, 4.1], [12.5, 3.7]];
  for (let i = 0; i < ar.length - 1; i++) {
    const a = ar[i], b = ar[i + 1];
    cuad([a[0], 3.4, 2.235], [b[0], 3.4, 2.235], [b[0], b[1], 2.235], [a[0], a[1], 2.235], 'liso', NEGRO);
  }
  pano('frente', 8.68, 12.5, 1.0, 3.4, 2.235, 'liso', NEGRO);
  cuad([8.68, 0.95, 2.235], [12.45, 1.0, 2.235], [11.8, 0.3, 2.235], [9.0, 0.3, 2.235], 'liso', NEGRO);
  celosia(8.7, 11.8, 1.0, 3.8, 24, 22, 2.215, (u, y) => {
    if (u > 0.36 && u < 0.64) return 0xd8d6d0;
    const dx = (u - 0.5) * 3.1, dy = y - 2.4, r = Math.sqrt(dx * dx + dy * dy);
    return r > 1.0 && r < 1.3 ? 0xa9a7a2 : 0x3a3436;
  });
  // small tags along the base
  const voce = [
    [[9.8, 0.8], [9.95, 0.3], [10.12, 0.8]],
    [[10.35, 0.75], [10.35, 0.32], [10.62, 0.32], [10.62, 0.75], [10.35, 0.75]],
    [[11.1, 0.75], [10.86, 0.7], [10.86, 0.35], [11.1, 0.32]],
    [[11.65, 0.78], [11.36, 0.75], [11.36, 0.32], [11.65, 0.32]], [[11.36, 0.54], [11.6, 0.54]]
  ];
  for (const s of voce) trazo(s, 0.27, 2.2, 0x5a4a18, q => q);
  for (const s of voce) trazo(s, 0.2, 2.185, 0xd9a82e, q => q);
  const ocho = [[8.62, 0.85], [8.95, 0.85], [8.95, 0.2], [8.62, 0.2], [8.62, 0.85]];
  trazo(ocho, 0.2, 2.2, 0x3a2b1c, q => q);
  trazo(ocho, 0.1, 2.185, 0xb58a52, q => q);
  trazo([[8.62, 0.52], [8.95, 0.52]], 0.1, 2.185, 0xb58a52, q => q);
  trazo([[9.15, 0.25], [9.3, 0.4], [9.4, 0.22], [9.6, 0.38]], 0.05, 2.2, 0xc9cc6a, q => q);

  // ---------- rear and side openings (inferred) ----------
  for (const y of [1.2, 4.3, 7.4]) {
    for (const x of [0.9, 4.3, 6.8])
      ventana('fondo', x, x + 1.5, y, y + 1.3, 12.4, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
  }
  ventana('izq', 7.5, 8.7, 7.3, 8.5, 0, { vidrio: VID, marco: MARCO, saliente: 0, nx: 2, ny: 2 });
}
