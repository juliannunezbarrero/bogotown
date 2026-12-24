export const medidas = { ancho: 13.5, fondo: 30.4, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e20, ACERO = 0x34363a, GRIS = 0x77787a, BLANCO = 0xe4e5e1;
  const MAD = [0x9a7448, 0x87643f, 0xa98253, 0x7b6047, 0x94714c, 0xa3763f];
  const W = 13.5;

  // ---------- helpers (front-facing drawings) ----------
  const linea = (x1, y1, x2, y2, w, z, c) => {
    const dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x1 + nx, y1 + ny, z], [x2 + nx, y2 + ny, z], [x2 - nx, y2 - ny, z], [x1 - nx, y1 - ny, z], 'liso', c);
  };
  const trazo = (pts, w, z, c) => {
    for (let i = 0; i < pts.length - 1; i++) linea(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, c);
  };
  const disco = (cx, cy, rx, ry, z, c, n) => {
    const p = k => [cx + rx * Math.cos(k * Math.PI / n), cy + ry * Math.sin(k * Math.PI / n), z];
    for (let i = 0; i < n; i++) cuad([cx, cy, z], p(2 * i), p(2 * i + 1), p(2 * i + 2), 'liso', c);
  };
  const canto = (cx, cy, rx, ry, z0, z1, c, n) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const x1 = cx + rx * Math.cos(a), y1 = cy + ry * Math.sin(a), x2 = cx + rx * Math.cos(b), y2 = cy + ry * Math.sin(b);
      cuad([x1, y1, z0], [x2, y2, z0], [x2, y2, z1], [x1, y1, z1], 'liso', c);
    }
  };

  // ---------- main volumes ----------
  caja(0, W, 0, 3.2, 0, 3, 'liso', 0x2a2b2d);
  caja(0, W, 0, 4.95, 3, 30.3, 'concreto', 0x85837e);
  caja(0.35, 3.6, 3.2, 3.5, 0, 3, 'liso', 0x242424);
  caja(0.35, 3.6, 3.5, 5.8, -0.33, 3, 'liso', 0x6d5236);

  // ---------- main roof ----------
  techo(0.2, W - 0.2, 3.2, 30.1, 4.98, 'metal', 0x7d8183);
  caja(0, 0.2, 4.95, 5.2, 3, 30.3, 'concreto', 0x77756f);
  caja(W - 0.2, W, 4.95, 5.2, 3, 30.3, 'concreto', 0x77756f);
  caja(0.2, W - 0.2, 4.95, 5.2, 30.1, 30.3, 'concreto', 0x77756f);
  for (let x = 0.9; x < 13.2; x += 0.9) caja(x, x + 0.05, 4.95, 5.03, 5.3, 30.1, 'metal', 0x6b6f71);
  for (let k = 0; k < 3; k++) {
    caja(3, 5, 4.95, 5.18, 9 + k * 6.5, 11.4 + k * 6.5, 'metal', 0x9b9fa0);
    techo(3.1, 4.9, 9.1 + k * 6.5, 11.3 + k * 6.5, 5.2, 'vidrio', 0x8fa3a8);
  }
  caja(9, 10.5, 4.95, 5.85, 13, 14.3, 'metal', 0xa2a5a5);
  caja(9.3, 10.2, 4.95, 5.65, 20, 21.2, 'metal', 0x92969a);
  caja(10.8, 11.2, 4.95, 6.3, 25, 25.4, 'metal', 0x8b8e90);

  // ---------- back ----------
  ventana('fondo', 1.2, 3.2, 1.2, 2.5, 30.3, {vidrio: 0x3c474c, marco: ACERO, nx: 3});
  ventana('fondo', 9.6, 11.6, 1.2, 2.5, 30.3, {vidrio: 0x3c474c, marco: ACERO, nx: 3});
  for (let i = 0; i < 4; i++) ventana('fondo', 1.2 + i * 3, 2.8 + i * 3, 3.4, 4.3, 30.3, {vidrio: 0x3c474c, marco: ACERO, nx: 2});
  pano('fondo', 5.4, 7.4, 0, 2.4, 30.33, 'metal', 0x3d4043);

  // ---------- Black Sheep timber cube ----------
  const np = 19, hp = 2.27 / np;
  for (let j = 0; j < np; j++) {
    caja(0.35, 3.6, 3.51 + j * hp, 3.51 + (j + 1) * hp - 0.018, -0.37, -0.33, 'liso', MAD[(j * 5 + (j % 3)) % 6]);
    pano('izq', -0.33, 3, 3.51 + j * hp, 3.51 + (j + 1) * hp - 0.018, 0.33, 'liso', MAD[(j * 5 + 1) % 6]);
  }
  for (let j = 0; j < 9; j++) {
    const a = 0.45 + (j * 1.37) % 2.2;
    pano('frente', a, a + 0.7, 3.52 + (j * 2) * hp, 3.52 + (j * 2 + 1) * hp - 0.03, -0.375, 'liso', j % 2 ? 0x6e6354 : 0xb87b38);
  }
  // round logo
  const lx = 1.95, ly = 4.66;
  canto(lx, ly, 0.86, 0.86, -0.5, -0.36, 0x151515, 28);
  disco(lx, ly, 0.86, 0.86, -0.5, 0x151515, 18);
  disco(lx, ly, 0.79, 0.79, -0.507, 0xeeeeec, 18);
  aviso('frente', lx - 0.47, lx + 0.47, ly - 0.09, ly + 0.2, -0.515, 'BLACK', {fondo: 0xeeeeec, tinta: 0x151515});
  aviso('frente', lx - 0.47, lx + 0.47, ly - 0.43, ly - 0.14, -0.515, 'SHEEP', {fondo: 0xeeeeec, tinta: 0xc8202c});
  linea(lx - 0.52, ly - 0.115, lx + 0.52, ly - 0.115, 0.018, -0.52, 0x151515);
  disco(lx - 0.62, ly - 0.1, 0.045, 0.045, -0.515, 0x151515, 4);
  disco(lx + 0.62, ly - 0.1, 0.045, 0.045, -0.515, 0x151515, 4);
  cuad([lx - 0.12, ly + 0.56, -0.515], [lx + 0.12, ly + 0.56, -0.515], [lx + 0.06, ly + 0.25, -0.515], [lx - 0.06, ly + 0.25, -0.515], 'liso', 0x151515);
  for (const s of [-1, 1]) {
    trazo([[lx + s * 0.05, ly + 0.58], [lx + s * 0.18, ly + 0.63], [lx + s * 0.29, ly + 0.54], [lx + s * 0.28, ly + 0.4], [lx + s * 0.18, ly + 0.36], [lx + s * 0.17, ly + 0.45]], 0.075, -0.518, 0x151515);
    linea(lx + s * 0.03, ly + 0.45, lx + s * 0.08, ly + 0.48, 0.025, -0.522, 0xeeeeec);
  }

  // ---------- eave, slats and torn canvas ----------
  caja(0, W, 3.13, 3.24, -0.5, -0.4, 'metal', 0x4a4d50);
  caja(0, W, 3.12, 3.2, -0.4, 0, 'liso', 0x232325);
  // below the timber cube
  for (let i = 0; i < 15; i++) {
    const x = 0.42 + i * 0.215;
    caja(x, x + 0.045, 3.22, 3.52, -0.44, -0.4, 'metal', i % 3 ? 0x8e8d88 : 0x55534f);
    const b = 3.43 - 0.06 * Math.abs(Math.sin(i * 2.3)), b2 = 3.43 - 0.06 * Math.abs(Math.sin((i + 1) * 2.3));
    if (i < 14) cuad([x, 3.53, -0.4], [x + 0.215, 3.53, -0.4], [x + 0.215, b2, -0.47], [x, b, -0.47], 'liso', 0xa39880);
  }
  // sloping awning
  const ay = z => 3.22 + (z + 0.45) * 1.7 / 3.45;
  inclinado(3.6, W, ay(-0.45), -0.45, ay(3), 3, 'liso', 0x262524);
  for (const x of [3.62, W - 0.01]) {
    cuad([x, 3.15, -0.45], [x, 3.15, 3], [x, ay(3), 3], [x, ay(1), 1], 'liso', 0x2b2a29);
  }
  for (let i = 0; i < 48; i++) {
    const x = 3.7 + i * 0.203, d = 0.05 * Math.sin(i * 3.1);
    const za = -0.45, zb = 1.35;
    cuad([x, ay(za) + 0.05, za], [x + 0.06, ay(za) + 0.05, za], [x + 0.06 + d, ay(zb) + 0.05, zb], [x + d, ay(zb) + 0.05, zb], 'liso', [0x8b8981, 0x5d5a54, 0xa19e94, 0x47443f][(i * 3 + (i >> 2)) % 4]);
  }
  const borde = i => 0.75 + 0.28 * Math.sin(i * 1.9) + 0.18 * Math.sin(i * 4.7);
  for (let i = 0; i < 33; i++) {
    const x = 3.6 + i * 0.3, x2 = x + 0.3, za = borde(i), zb = borde(i + 1);
    cuad([x, ay(za) + 0.09, za], [x2, ay(zb) + 0.09, zb], [x2, ay(3) + 0.06, 3], [x, ay(3) + 0.06, 3], 'liso', [0x9b927d, 0x918873, 0xa49b86][i % 3]);
  }

  // ---------- steel pergola ----------
  caja(0, W, 5.78, 6.08, -0.45, -0.22, 'metal', 0x3a3c3f);
  caja(0, W, 5.8, 6.0, 5, 5.15, 'metal', ACERO);
  for (const x of [0.02, 3.62, 8.72, 11.0, 13.36]) {
    caja(x, x + 0.12, 0, 5.8, -0.42, -0.3, 'metal', ACERO);
    caja(x, x + 0.12, 4.9, 5.85, 5.01, 5.13, 'metal', ACERO);
  }
  for (let i = 0; i <= 11; i++) {
    const x = Math.min(i * 1.22, W - 0.08);
    caja(x, x + 0.08, 5.82, 5.98, -0.22, 5, 'metal', 0x2c2e31);
  }
  for (let k = 0; k < 4; k++) caja(0, W, 5.95, 6.0, 0.8 + k * 1.05, 0.86 + k * 1.05, 'metal', 0x3c3e41);
  // torn shade cloth
  for (let i = 0; i < 24; i++) for (let j = 0; j < 9; j++) {
    const h = Math.abs(Math.sin(i * 12.99 + j * 78.23) * 43.7) % 1;
    if (h < 0.3) continue;
    const x = 0.05 + i * 0.558, z = -0.2 + j * 0.575, e = (h - 0.3) * 0.32, y = 6.015;
    cuad([x, y, z + e], [x + 0.55 - e, y, z], [x + 0.55, y, z + 0.57 - e], [x + e, y, z + 0.57], 'liso', h > 0.8 ? 0x2b2c2d : 0x161718);
  }
  // rooftop pipe rail
  for (const x of [0.25, 3.45, 7.95]) caja(x, x + 0.05, 6.05, 6.97, -0.36, -0.31, 'metal', 0x4c4e51);
  caja(0.1, 8.0, 6.93, 6.98, -0.36, -0.31, 'metal', 0x4c4e51);
  caja(3.45, 8.0, 6.4, 6.44, -0.355, -0.315, 'metal', 0x4c4e51);

  // ---------- hanging banner ----------
  const bz = -0.54;
  caja(4.7, 8.15, 3.12, 6.2, bz, -0.44, 'liso', 0x2e2523);
  for (let i = 0; i < 9; i++) pano('frente', 4.72, 8.13, 3.2 + i * 0.33, 3.215 + i * 0.33, bz - 0.004, 'liso', 0x41332f);
  cuad([4.75, 4.15, bz - 0.006], [8.1, 4.2, bz - 0.006], [8.1, 4.75, bz - 0.006], [4.75, 4.65, bz - 0.006], 'liso', 0x8e2226);
  aviso('frente', 5.7, 7.15, 5.88, 6.1, bz - 0.01, 'BIER MARKET', {fondo: 0x2e2523, tinta: 0xd8d4cc});
  disco(6.43, 5.2, 0.92, 0.64, bz - 0.01, 0xd9d6cf, 14);
  disco(6.43, 5.22, 0.85, 0.57, bz - 0.014, 0x33201a, 14);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4, r = 0.13 + 0.045 * i;
    disco(6.43 + r * Math.cos(a), 5.36 + r * 0.45 * Math.sin(a), 0.16, 0.09, bz - 0.017 - i * 0.0005, [0x8a3d22, 0x6b2a1a, 0xa65a30][i % 3], 5);
  }
  aviso('frente', 5.98, 6.88, 4.99, 5.2, bz - 0.026, 'NUEVAS', {fondo: 0xb8383c, tinta: 0xffffff});
  aviso('frente', 5.7, 7.16, 4.71, 4.99, bz - 0.026, 'ALITAS', {fondo: 0x3a2a20, tinta: 0xe2cf87});
  aviso('frente', 5.78, 7.08, 4.2, 4.71, bz - 0.026, '2x1', {fondo: 0x6f2022, tinta: 0xf2efea});
  aviso('frente', 5.4, 7.45, 3.93, 4.17, bz - 0.02, 'CON CRIOLLITAS', {fondo: 0x2e2523, tinta: 0xe6e2da});
  aviso('frente', 5.95, 6.9, 3.77, 3.9, bz - 0.02, 'NUEVAS SALSAS', {fondo: 0xb8383c, tinta: 0xffffff});
  aviso('frente', 5.45, 7.4, 3.58, 3.73, bz - 0.02, 'TODOS LOS MIÉRCOLES Y SÁBADOS', {fondo: 0xb8383c, tinta: 0xffffff});
  aviso('frente', 6.0, 6.85, 3.41, 3.55, bz - 0.02, 'ABRIMOS 4PM', {fondo: 0xb8383c, tinta: 0xffffff});
  aviso('frente', 5.2, 7.65, 3.17, 3.36, bz - 0.02, 'RESERVAS: 7433440 / ZONA T, CRA. 13 #83-75', {fondo: 0x2e2523, tinta: 0xd8d4cc});

  // ---------- Bier Market sign ----------
  caja(8.7, 12.2, 4.2, 5.12, -0.56, -0.41, 'liso', 0x1c1b1c);
  for (const y of [4.24, 5.06]) pano('frente', 8.75, 12.15, y, y + 0.02, -0.565, 'liso', 0xa48a50);
  for (const x of [8.75, 12.13]) pano('frente', x, x + 0.02, 4.24, 5.08, -0.565, 'liso', 0xa48a50);
  aviso('frente', 8.95, 10.15, 4.29, 4.67, -0.567, 'BIER', {fondo: 0x1c1b1c, tinta: 0x4f9a5b});
  aviso('frente', 10.2, 12.05, 4.29, 4.67, -0.567, 'MARKET', {fondo: 0x1c1b1c, tinta: 0xdfb877});
  disco(10.45, 4.88, 0.5, 0.2, -0.568, 0xd9b36a, 10);
  disco(10.45, 4.88, 0.45, 0.165, -0.572, 0xc23b4c, 10);
  pano('frente', 10.3, 10.57, 4.86, 4.95, -0.576, 'liso', 0x1a1414);
  for (const x of [10.31, 10.37, 10.49, 10.54]) pano('frente', x, x + 0.025, 4.79, 4.87, -0.576, 'liso', 0x1a1414);
  disco(10.61, 4.93, 0.055, 0.04, -0.576, 0x1a1414, 4);

  // ---------- posters ----------
  const afiche = (x, y, w, h, z) => {
    pano('frente', x, x + w, y, y + h, z, 'liso', 0xdfe5ea);
    aviso('frente', x + 0.03, x + w - 0.03, y + h * 0.84, y + h * 0.98, z - 0.004, 'ANDROGINA', {fondo: 0xdfe5ea, tinta: 0x3c6fae});
    for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) {
      const a = x + w * (0.05 + i * 0.13), b = y + h * (0.3 + r * 0.24 + 0.03 * Math.sin(i * 2 + r));
      pano('frente', a, a + w * 0.1, b, b + h * 0.22, z - 0.004, 'liso', [0x2f4a78, 0x6b7f9f, 0x23304a, 0x8a6f73, 0x4672a8][(i * 2 + r) % 5]);
    }
    aviso('frente', x + 0.03, x + w - 0.03, y + h * 0.14, y + h * 0.26, z - 0.004, 'VENTA DE DISFRACES', {fondo: 0xdfe5ea, tinta: 0x1f3357});
    aviso('frente', x + 0.03, x + w - 0.03, y + h * 0.01, y + h * 0.13, z - 0.004, 'AMERICANOS', {fondo: 0x3f7fc0, tinta: 0xffffff});
  };

  // ---------- left ground floor: Black Sheep entrance ----------
  caja(0.14, 0.85, 0, 3.12, -0.12, 0, 'liso', 0x303236);
  for (let i = 0; i < 5; i++) caja(0.15 + i * 0.14, 0.25 + i * 0.14, 2.15, 3.12, -0.16, -0.12, 'liso', i % 2 ? 0x4a3a2f : 0x57463a);
  cuad([0.25, 1.2, -0.125], [0.55, 1.28, -0.125], [0.58, 1.58, -0.125], [0.22, 1.52, -0.125], 'liso', 0x0b0b0c);
  caja(0.85, 3.75, 2.68, 3.12, -0.1, 0, 'liso', 0x55422f);
  for (let i = 0; i < 3; i++) pano('frente', 0.85, 3.75, 2.7 + i * 0.14, 2.82 + i * 0.14, -0.105, 'liso', [0x5f4a34, 0x4c3b2b, 0x665039][i]);
  ventana('frente', 0.92, 2.38, 1.72, 2.64, 0, {vidrio: 0xbfc4c3, marco: NEGRO, grosor: 0.06});
  ventana('frente', 2.44, 3.72, 1.72, 2.64, 0, {vidrio: 0xbfc4c3, marco: NEGRO, grosor: 0.06});
  afiche(1.25, 1.77, 0.72, 0.82, -0.075);
  afiche(2.62, 1.77, 0.75, 0.82, -0.075);
  for (let i = 0; i < 2; i++) {
    const a = 0.95 + i * 1.42;
    caja(a, a + 1.36, 0.04, 1.66, -0.06, 0, 'liso', 0x1b1c1e);
    pano('frente', a + 0.12, a + 1.24, 0.9, 1.55, -0.065, 'liso', 0x26282b);
    pano('frente', a + 0.12, a + 1.24, 0.15, 0.8, -0.065, 'liso', 0x26282b);
    caja(a + (i ? 0.08 : 1.22), a + (i ? 0.12 : 1.26), 0.8, 1.15, -0.12, -0.06, 'metal', 0x777a7c);
  }
  trazo([[1.35, 1.5], [1.5, 1.15], [1.65, 1.52], [1.75, 1.2], [1.95, 1.5], [1.9, 1.1], [2.15, 1.4], [1.3, 1.3], [2.2, 1.25], [1.6, 1.02], [1.85, 0.95], [1.9, 1.15]], 0.035, -0.075, 0x9fb53a);
  trazo([[0.35, 2.05], [0.6, 1.95], [0.38, 1.88], [0.62, 1.8], [0.4, 1.75], [0.65, 1.68], [0.45, 1.62]], 0.025, -0.175, 0xd5d7d8);
  trazo([[0.3, 1.0], [0.42, 1.12], [0.5, 0.95], [0.62, 1.1], [0.35, 0.9], [0.65, 0.88], [0.55, 0.7]], 0.03, -0.13, 0xd0457f);

  // scaffold-like steel frame in front of the entrance
  const M = 0x8f9190;
  for (const [x, c] of [[1.35, M], [2.05, 0x8a5538], [2.75, M], [4.1, 0x5b5d5f], [4.24, 0x5b5d5f]])
    caja(x, x + 0.04, 0, 3.15, -0.46, -0.42, 'metal', c);
  for (const [y, a, b] of [[2.5, 0.05, 4.26], [1.68, 0.05, 4.26], [0.85, 0.05, 1.38], [0.8, 2.75, 4.26]])
    caja(a, b, y, y + 0.04, -0.46, -0.42, 'metal', M);
  cuad([0.05, 2.8, -0.44], [0.5, 3.15, -0.44], [0.54, 3.15, -0.44], [0.05, 2.75, -0.44], 'metal', 0x8a5538);

  // ---------- central ground floor: Bier Market terrace front ----------
  const X0 = 4.05, X1 = 10.2, nm = 4, wm = (X1 - X0) / nm;
  pano('frente', 3.8, 10.3, 2.6, 3.12, -0.01, 'liso', 0x46532f);
  caja(X0, X1, 0, 1.08, -0.16, 0, 'liso', 0x3b2f27);
  caja(X0, X1, 1.08, 2.62, -0.12, 0, 'liso', 0x3c3f42);
  caja(X0 - 0.03, X1 + 0.03, 1.05, 1.11, -0.27, 0, 'liso', 0x6b655c);
  for (let i = 0; i < nm; i++) {
    const a = X0 + i * wm, b = a + wm;
    ventana('frente', a + 0.04, b - 0.04, 1.12, 2.6, -0.12, {vidrio: 0xb4bab8, marco: 0x4b4e50, grosor: 0.05});
    afiche(a + (i === 1 ? 0.1 : 0.42), 1.75, 0.78, 0.78, -0.195);
    if (i === 1 || i === 2) afiche(a + (i === 1 ? 0.8 : 0.03) - (i === 1 ? 0.06 : 0), 1.75, i === 1 ? 0.7 : 0.38, 0.78, -0.19);
    for (let j = 0; j < 8; j++) {
      if ((i === 2 && j > 1 && j < 4) || (i === 1 && j === 1)) continue;
      const y = 0.06 + j * 0.122;
      caja(a + 0.04 + 0.03 * ((i + j) % 2), b - 0.04, y, y + 0.105, -0.22, -0.16, 'liso', [0xa58a66, 0x8b6d4b, 0xb3946b, 0x75604a, 0x9c7a50][(i * 3 + j * 2) % 5]);
    }
  }
  // peeling paper, concert poster
  cuad([6.1, 1.72, -0.206], [6.75, 1.8, -0.206], [6.55, 2.2, -0.206], [6.2, 2.05, -0.206], 'liso', 0xd9d9d6);
  cuad([6.0, 2.15, -0.207], [6.6, 2.2, -0.207], [6.7, 2.42, -0.207], [6.15, 2.38, -0.207], 'liso', 0xc9cac6);
  pano('frente', 7.55, 8.25, 1.38, 2.38, -0.21, 'liso', 0x55585a);
  pano('frente', 7.65, 8.15, 2.05, 2.33, -0.214, 'liso', 0x8f9292);
  aviso('frente', 7.6, 8.2, 1.83, 2.03, -0.214, 'RUMBERA', {fondo: 0x55585a, tinta: 0xe6e6e2});
  for (let k = 0; k < 4; k++) pano('frente', 7.68, 8.12, 1.46 + k * 0.08, 1.49 + k * 0.08, -0.214, 'liso', 0xbfc1c0);
  // graffiti
  const G = 0x1b1c1e, gz = -0.204;
  trazo([[5.75, 1.95], [5.7, 1.65], [5.85, 1.4], [6.15, 1.27], [6.55, 1.25], [6.95, 1.32], [7.1, 1.45]], 0.04, gz, G);
  trazo([[6.75, 1.68], [7.05, 1.72], [7.1, 1.6], [6.8, 1.55], [7.08, 1.52], [7.05, 1.4], [6.78, 1.42]], 0.035, gz, G);
  trazo([[7.1, 1.6], [7.35, 1.68], [7.5, 1.62]], 0.035, gz, G);
  trazo([[8.3, 1.68], [8.6, 1.6], [8.45, 1.45], [8.2, 1.35], [7.9, 1.3], [7.4, 1.28]], 0.035, gz, G);
  trazo([[8.6, 1.6], [8.95, 1.45], [9.15, 1.6], [9.1, 1.85]], 0.035, gz, G);
  trazo([[9.25, 1.4], [9.4, 1.66], [9.5, 1.42], [9.62, 1.66], [9.7, 1.44], [9.85, 1.62], [9.8, 1.42], [10.05, 1.55]], 0.03, gz, G);
  trazo([[9.45, 1.3], [9.6, 1.22], [9.75, 1.32], [9.9, 1.22]], 0.02, gz, G);
  trazo([[4.3, 1.65], [4.5, 1.25], [4.65, 1.62], [4.8, 1.3], [4.55, 1.45], [4.95, 1.6], [5.05, 1.28], [5.3, 1.5], [5.2, 1.25]], 0.045, gz, 0xf2f3f1);
  // green wall: empty frame and small sign
  caja(4.65, 5.5, 2.66, 3.1, -0.06, 0, 'liso', 0x33241c);
  pano('frente', 4.74, 5.41, 2.73, 3.03, -0.065, 'liso', 0x4a5634);
  caja(5.75, 6.95, 2.67, 3.07, -0.1, 0, 'liso', 0x2c211c);
  aviso('frente', 5.8, 6.9, 2.7, 2.9, -0.106, 'MARKET', {fondo: 0x2c211c, tinta: 0xd9c49a});
  disco(6.35, 2.98, 0.14, 0.07, -0.107, 0xb8483c, 6);

  // ---------- right ground floor: dark entrance and glazed doors ----------
  caja(10.2, 10.38, 0, 3.12, -0.1, 0, 'liso', 0x50282b);
  pano('frente', 10.38, 11.0, 0, 3.1, -0.01, 'liso', 0x101113);
  caja(10.95, W, 2.62, 3.12, -0.1, 0, 'liso', 0x1c1d1f);
  for (let i = 0; i < 2; i++) {
    const a = 11.12 + i * 1.12;
    ventana('frente', a, a + 1.06, 1.12, 2.58, -0.02, {vidrio: i ? 0x59636a : 0xaeb2ae, marco: NEGRO, grosor: 0.1});
    caja(a, a + 1.06, 0.03, 1.1, -0.07, 0, 'liso', 0x222326);
    pano('frente', a + 0.13, a + 0.93, 0.18, 0.95, -0.075, 'liso', 0x2f3134);
    caja(a + (i ? 0.03 : 0.98), a + (i ? 0.07 : 1.02), 1.0, 1.4, -0.14, -0.05, 'metal', 0x85888a);
  }
  trazo([[11.4, 1.95], [11.6, 1.75], [11.45, 1.6], [11.7, 1.55], [11.85, 1.9], [11.8, 1.6]], 0.025, -0.09, 0xd8dad8);
  afiche(12.45, 1.72, 0.66, 0.72, -0.09);

  // ---------- party walls: slab lines and patched render ----------
  for (let k = 0; k < 6; k++) {
    pano('izq', 4 + k * 4.4, 4.25 + k * 4.4, 0, 4.9, -0 + 0.0, 'concreto', 0x74726d);
    pano('der', 4 + k * 4.4, 4.25 + k * 4.4, 0, 4.9, W, 'concreto', 0x74726d);
  }
}
