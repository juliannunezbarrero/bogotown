export const medidas = { ancho: 14.0, fondo: 12.1, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x7e2229, ROJO2 = 0x8f1f27, AMA = 0xd0a83c, AMA2 = 0xe0b62f, GRIS = 0x8d8a84;
  const NEGRO = 0x1d1c1f, BLANCO = 0xd9d7d2, VID = 0x2f3a40, HIERRO = 0x3b3d3c, TAN = 0x8a7a5c;

  // ---------- helpers for painted murals ----------
  // mapping: 'frente' plane z = p, 'der' plane x = p
  const pt = (c, a, y, p) => c === 'frente' ? [a, y, p] : [p, y, a];
  const disco = (c, cx, cy, rx, ry, p, col, n = 12) => {
    const v = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2;
      v.push(pt(c, cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, p));
    }
    const m = pt(c, cx, cy, p);
    for (let i = 0; i < n; i += 2) cuad(m, v[i], v[i + 1], v[i + 2], 'liso', col);
  };
  const linea = (c, a0, y0, a1, y1, w, p, col) => {
    const dx = a1 - a0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(pt(c, a0 + nx, y0 + ny, p), pt(c, a1 + nx, y1 + ny, p),
         pt(c, a1 - nx, y1 - ny, p), pt(c, a0 - nx, y0 - ny, p), 'liso', col);
  };
  const trazo = (c, pts, w, p, col) => {
    for (let i = 0; i < pts.length - 1; i++) linea(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, p, col);
  };

  // ---------- MASSING ----------
  // left low wing: red end wall + corrugated section
  caja(0, 6.3, 0, 4.9, 0.35, 12.1, 'concreto', GRIS);
  caja(0, 2.4, 0, 5.5, 0, 0.35, 'concreto', ROJO);
  caja(2.4, 6.3, 0, 5.2, 0.12, 0.35, 'liso', ROJO2);
  caja(0, 0.2, 4.9, 5.4, 0.35, 12.1, 'concreto', GRIS);
  caja(0.2, 6.3, 4.9, 5.4, 11.9, 12.1, 'concreto', GRIS);
  techo(0.2, 6.3, 0.35, 11.9, 4.92, 'metal', 0x77787a);
  for (let i = 0; i < 7; i++) caja(0.25, 6.25, 4.92, 4.97, 1.6 + i * 1.5, 1.66 + i * 1.5, 'metal', 0x8a8b8c);

  // tall red block
  caja(6.3, 10.5, 0, 6.6, 0, 5, 'concreto', ROJO);
  caja(6.3, 10.5, 6.6, 7.0, 0, 0.25, 'concreto', ROJO);
  caja(6.3, 6.5, 6.6, 7.0, 0.25, 5, 'concreto', AMA);
  caja(10.3, 10.5, 6.6, 7.0, 0.25, 5, 'concreto', AMA);
  caja(6.5, 10.3, 6.6, 7.0, 4.8, 5, 'concreto', AMA);
  caja(6.3, 10.5, 7.0, 7.05, 0, 0.27, 'concreto', 0x6a1d23);
  pano('izq', 0.02, 5, 4.92, 7.0, 6.285, 'concreto', AMA);
  pano('der', 0.02, 5, 5.6, 7.0, 10.515, 'concreto', AMA);
  techo(6.5, 10.3, 0.25, 4.8, 6.62, 'concreto', 0x6f6d69);
  pano('fondo', 6.3, 10.5, 5.0, 7.0, 5.015, 'concreto', AMA);

  // middle back volume
  caja(6.3, 10.5, 0, 5.0, 5, 12.1, 'concreto', GRIS);
  caja(6.3, 10.5, 5.0, 5.4, 11.9, 12.1, 'concreto', GRIS);
  techo(6.3, 10.5, 5.02, 11.9, 5.02, 'metal', 0x77787a);

  // yellow glazed corner volume (recessed front and side)
  caja(10.5, 13.5, 0, 5.3, 0.45, 6, 'concreto', AMA);
  caja(10.5, 13.8, 5.2, 5.6, 0.2, 6, 'concreto', AMA);
  caja(10.5, 13.75, 2.4, 2.92, 0.25, 6, 'concreto', AMA);
  techo(10.55, 13.7, 0.3, 5.95, 5.615, 'concreto', 0x85817a);

  // red corner pier and tall red rear wall block
  caja(13.15, 14, 0, 6.3, 0, 1.5, 'concreto', ROJO);
  caja(10.5, 14, 0, 6.5, 6, 12.1, 'concreto', ROJO);
  caja(10.5, 14, 6.5, 6.85, 6, 6.2, 'concreto', AMA);
  caja(13.8, 14, 6.5, 6.85, 6.2, 12.1, 'concreto', ROJO);
  caja(10.5, 10.7, 6.5, 6.85, 6.2, 12.1, 'concreto', ROJO);
  caja(10.7, 13.8, 6.5, 6.85, 11.9, 12.1, 'concreto', ROJO);
  pano('frente', 10.5, 14, 0, 6.85, 5.985, 'concreto', AMA);
  techo(10.7, 13.8, 6.2, 11.9, 6.52, 'concreto', 0x6f6d69);

  // ---------- CORRUGATED RED / YELLOW SCREEN ----------
  const n = 30, w = 3.9 / n;
  for (let i = 0; i < n; i++) {
    const a = 2.4 + i * w, am = i % 2 === 0;
    caja(a + 0.005, a + w - 0.005, 2.45, 5.25, am ? -0.1 : -0.01, 0.12, 'metal', am ? AMA2 : ROJO2);
  }
  // lower tan shutter with bars
  pano('frente', 2.4, 6.3, 0, 2.45, 0.11, 'metal', 0x5e5342);
  for (let i = 0; i <= 20; i++) {
    const a = 2.42 + i * 0.19;
    caja(a, a + 0.055, 0.05, 2.42, 0.03, 0.12, 'metal', TAN);
  }
  for (let j = 0; j < 7; j++) caja(2.4, 6.3, 0.08 + j * 0.38, 0.12 + j * 0.38, 0.05, 0.12, 'metal', 0x75684f);
  trazo('frente', [[2.7, 1.5], [2.95, 2.0], [3.3, 1.9], [3.1, 1.4], [3.5, 1.2], [3.7, 1.8]], 0.05, 0.02, NEGRO);

  // ---------- LEFT RED WALL MURALS ----------
  const E = -0.02, F = -0.03, G = -0.04;
  // eagle
  const eag = [
    [[0.18, 3.35], [0.45, 4.0], [1.0, 4.25], [0.95, 3.55]],
    [[0.95, 3.55], [1.0, 4.25], [1.65, 4.3], [1.6, 3.7]],
    [[1.6, 3.7], [1.65, 4.3], [2.1, 4.0], [2.2, 3.6]],
    [[1.35, 3.65], [1.65, 3.65], [1.95, 2.9], [1.8, 2.85]],
    [[1.8, 2.85], [1.95, 2.9], [2.15, 2.5], [2.0, 2.45]]
  ];
  for (const q of eag) {
    cuad(pt('frente', q[0][0], q[0][1], E), pt('frente', q[1][0], q[1][1], E),
         pt('frente', q[2][0], q[2][1], E), pt('frente', q[3][0], q[3][1], E), 'liso', BLANCO);
  }
  trazo('frente', [[0.12, 3.3], [0.42, 4.05], [1.0, 4.32], [1.66, 4.36], [2.16, 4.04], [2.26, 3.55], [1.68, 3.62], [2.0, 2.92], [2.2, 2.45]], 0.06, F, AMA2);
  trazo('frente', [[0.18, 3.35], [0.95, 3.52], [1.35, 3.6], [1.76, 2.85], [2.0, 2.42]], 0.05, F, NEGRO);
  for (let i = 0; i < 6; i++) linea('frente', 0.4 + i * 0.22, 3.5 + i * 0.03, 0.62 + i * 0.22, 4.0 + i * 0.03, 0.04, F, NEGRO);
  disco('frente', 1.82, 4.03, 0.07, 0.06, G, NEGRO, 8);
  linea('frente', 1.7, 3.82, 2.18, 3.75, 0.05, G, NEGRO);
  trazo('frente', [[0.25, 4.55], [0.4, 4.8], [0.5, 4.5], [0.65, 4.75], [0.75, 4.55]], 0.04, F, AMA2);
  // blue tag
  trazo('frente', [[0.65, 2.55], [0.45, 2.5], [0.62, 2.35], [0.42, 2.28]], 0.03, F, 0x7a80b0);
  trazo('frente', [[0.72, 2.58], [1.0, 2.58], [0.86, 2.58], [0.86, 2.28], [1.05, 2.5], [1.12, 2.35], [1.22, 2.55]], 0.03, F, 0x7a80b0);
  trazo('frente', [[1.3, 2.58], [1.3, 2.3], [1.5, 2.3], [1.62, 2.55], [1.78, 2.3]], 0.03, F, 0x7a80b0);
  // silver bubble letters
  const burb = [[0.55, 1.55, 0.36, 0.5], [0.6, 0.95, 0.4, 0.38], [1.15, 1.45, 0.36, 0.55], [1.2, 0.85, 0.38, 0.4], [1.75, 1.5, 0.36, 0.5], [1.82, 0.95, 0.38, 0.42]];
  for (const b of burb) disco('frente', b[0], b[1], b[2] + 0.06, b[3] + 0.06, E, NEGRO);
  for (const b of burb) disco('frente', b[0], b[1], b[2], b[3], F, 0xb9b3b6);
  trazo('frente', [[0.45, 0.7], [0.45, 1.8], [0.75, 1.65], [0.5, 1.3], [0.85, 0.7]], 0.05, G, 0x7a2433);
  trazo('frente', [[1.4, 1.8], [1.05, 1.75], [1.08, 1.25], [1.35, 1.2], [1.05, 1.15], [1.1, 0.65], [1.42, 0.7]], 0.05, G, 0x7a2433);
  trazo('frente', [[1.6, 1.8], [2.0, 1.75], [1.65, 1.25], [2.0, 1.1], [1.65, 0.7]], 0.05, G, 0x7a2433);

  // ---------- TALL BLOCK: SIGN, BARRED WINDOW, MURALS ----------
  caja(7.25, 10.05, 4.95, 6.7, -0.28, 0, 'metal', 0x6d6e6f);
  pano('frente', 7.31, 9.99, 5.01, 6.64, -0.29, 'liso', 0xaaa9a7);
  trazo('frente', [[7.5, 5.15], [7.8, 5.35], [8.1, 5.15], [8.35, 5.4], [8.35, 5.12], [8.6, 5.45], [8.65, 5.15], [8.9, 5.42], [9.05, 5.15], [9.3, 5.4], [9.45, 5.2]], 0.05, -0.3, 0x3a3a3e);
  linea('frente', 7.45, 5.1, 9.5, 5.12, 0.03, -0.3, 0x4a4a4e);
  trazo('frente', [[9.6, 5.4], [9.6, 5.25], [9.72, 5.4], [9.8, 5.25], [9.9, 5.4]], 0.03, -0.3, 0xa04050);
  // street lamp-like floodlight arm over the sign
  caja(9.3, 9.36, 6.8, 6.86, -0.6, 0, 'metal', HIERRO);
  caja(9.15, 9.5, 6.76, 6.82, -0.85, -0.55, 'metal', HIERRO);

  ventana('frente', 8.0, 9.8, 2.45, 4.75, 0, {vidrio: 0x4a4438, marco: AMA, grosor: 0.1, saliente: 0.08, nx: 3, ny: 2});
  for (let i = 0; i <= 13; i++) {
    const a = 8.0 + i * 0.133;
    caja(a, a + 0.045, 2.42, 4.78, -0.24, -0.19, 'metal', AMA);
  }
  for (const y of [2.42, 3.2, 3.98, 4.72]) caja(7.98, 9.82, y, y + 0.06, -0.24, 0, 'metal', AMA);

  // small wildcat faces
  const gato = (c, x, y, p) => {
    disco(c, x, y, 0.3, 0.26, p, NEGRO);
    disco(c, x, y, 0.25, 0.21, p - 0.01, BLANCO);
    linea(c, x - 0.25, y + 0.12, x - 0.2, y + 0.36, 0.12, p - 0.01, BLANCO);
    linea(c, x + 0.25, y + 0.12, x + 0.2, y + 0.36, 0.12, p - 0.01, BLANCO);
    linea(c, x - 0.16, y + 0.1, x - 0.04, y + 0.04, 0.05, p - 0.02, NEGRO);
    linea(c, x + 0.16, y + 0.1, x + 0.04, y + 0.04, 0.05, p - 0.02, NEGRO);
    linea(c, x - 0.1, y - 0.1, x + 0.1, y - 0.1, 0.07, p - 0.02, NEGRO);
  };
  gato('frente', 7.45, 3.65, E);

  // blue-grey mural
  pano('frente', 6.35, 7.95, 0, 0.35, E, 'liso', 0x4b4a66);
  pano('frente', 6.35, 7.95, 0.35, 2.2, E, 'liso', 0x5a6076);
  disco('frente', 6.95, 1.45, 0.38, 0.36, F, 0x24252e);
  disco('frente', 7.55, 1.45, 0.3, 0.34, F, 0x24252e);
  disco('frente', 6.95, 1.45, 0.26, 0.22, G, 0x8f94a6);
  disco('frente', 7.55, 1.45, 0.2, 0.2, G, 0x8f94a6);
  trazo('frente', [[6.5, 0.8], [6.9, 0.65], [7.4, 0.75], [7.85, 0.6]], 0.09, F, 0x24252e);
  trazo('frente', [[6.5, 2.0], [7.0, 2.05], [7.5, 1.95], [7.85, 2.05]], 0.06, F, 0xa8abb8);
  // poster mosaic below the barred window
  pano('frente', 8.0, 9.3, 0, 2.3, E, 'liso', 0x77706a);
  const cols = [0xa39c92, 0x4f5a55, 0xb08a78, 0x8c9389, 0x5b4a4a, 0xc0b8a8];
  rejilla(8.03, 9.27, 0.2, 2.27, 5, 7, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.015, a1 - 0.015, y0 + 0.015, y1 - 0.015, F, 'liso', cols[(i * 5 + j * 2 + i * j) % 6]);
  });
  // white graffiti at the right of the block
  for (const b of [[9.62, 1.55, 0.2, 0.48], [9.95, 1.45, 0.2, 0.52], [10.25, 1.6, 0.18, 0.45]]) {
    disco('frente', b[0], b[1], b[2] + 0.04, b[3] + 0.05, E, NEGRO);
    disco('frente', b[0], b[1], b[2], b[3], F, BLANCO);
    linea('frente', b[0] - 0.05, b[1] - 0.25, b[0] + 0.05, b[1] + 0.25, 0.06, G, NEGRO);
  }
  // yellow tag
  trazo('frente', [[9.95, 3.6], [10.1, 3.95], [10.3, 3.8], [10.05, 3.5], [10.35, 3.35], [10.15, 3.05], [9.98, 3.2]], 0.06, E, AMA2);
  trazo('frente', [[10.0, 2.85], [10.2, 2.65], [10.35, 2.9]], 0.05, E, AMA2);
  pano('frente', 9.32, 10.48, 0, 0.35, E, 'liso', 0x4b3a4e);

  // ---------- YELLOW SECTION, FRONT ----------
  ventana('frente', 10.7, 11.65, 3.05, 5.1, 0.45, {vidrio: 0x68706c, marco: 0x4a4a46, nx: 2, ny: 2});
  ventana('frente', 11.78, 13.08, 3.05, 5.1, 0.45, {vidrio: 0x46535a, marco: 0x4a4a46, nx: 3, ny: 2});
  pano('frente', 10.85, 11.5, 3.3, 4.75, 0.37, 'liso', 0xc9c5b8);
  for (let i = 0; i < 6; i++) linea('frente', 10.93, 4.55 - i * 0.2, 11.42, 4.55 - i * 0.2, 0.05, 0.36, 0x55544f);
  gato('frente', 12.8, 2.95, 0.23);
  // ground floor: glass doors behind metal gates
  ventana('frente', 10.6, 11.85, 0.05, 2.36, 0.45, {vidrio: VID, marco: 0x6f7674, nx: 2});
  ventana('frente', 11.9, 13.12, 0.05, 2.36, 0.45, {vidrio: 0x23292c, marco: HIERRO, nx: 2});
  for (let i = 0; i <= 18; i++) {
    const a = 10.6 + i * 0.137;
    caja(a, a + 0.03, 0.04, 2.4, 0.3, 0.34, 'metal', i < 9 ? 0x7b827f : HIERRO);
  }
  for (const y of [0.06, 1.1, 2.3]) caja(10.55, 13.15, y, y + 0.06, 0.29, 0.45, 'metal', HIERRO);

  // corner pier graffiti
  trazo('frente', [[13.3, 1.9], [13.75, 2.1], [13.4, 1.6], [13.8, 1.4], [13.35, 1.1], [13.8, 0.8], [13.4, 0.6]], 0.1, E, 0x4f8580);
  trazo('frente', [[13.3, 2.5], [13.5, 2.9], [13.6, 2.5], [13.85, 2.85]], 0.05, E, 0x8f7f9c);
  pano('frente', 13.17, 13.98, 0, 0.3, E, 'liso', 0x55303a);

  // ---------- RIGHT SIDE ----------
  ventana('der', 1.65, 3.7, 3.05, 5.1, 13.5, {vidrio: 0x4c585c, marco: 0x4a4a46, nx: 4, ny: 2});
  ventana('der', 3.85, 5.85, 3.05, 5.1, 13.5, {vidrio: 0x4c585c, marco: 0x4a4a46, nx: 4, ny: 2});
  for (let i = 0; i < 4; i++) {
    const c = 2.2 + i * 1.0;
    pano('der', c - 0.22, c + 0.22, 3.12, 3.85, 13.585, 'liso', 0xb79a55);
    pano('der', c - 0.13, c + 0.13, 3.25, 3.7, 13.595, 'liso', 0x5d4a33);
  }
  // side roller gate with circular mural
  pano('der', 1.55, 5.9, 0.03, 2.38, 13.52, 'metal', 0x4d5150);
  for (let i = 0; i <= 22; i++) {
    const a = 1.55 + i * 0.194;
    caja(13.5, 13.56, 0.03, 2.38, a, a + 0.035, 'metal', 0x676c69);
  }
  disco('der', 3.7, 1.25, 1.0, 1.0, 13.58, NEGRO, 16);
  disco('der', 3.7, 1.25, 0.82, 0.82, 13.59, 0x9da39d, 16);
  disco('der', 3.7, 1.25, 0.5, 0.5, 13.6, NEGRO, 16);
  linea('der', 2.95, 0.7, 4.45, 1.8, 0.12, 13.61, BLANCO);
  linea('der', 2.95, 1.8, 4.45, 0.7, 0.12, 13.61, BLANCO);

  // rear red side wall: graffiti kept as slim relief inside the lot (steel door recess look)
  caja(13.9, 13.995, 0, 2.3, 6.1, 6.2, 'concreto', ROJO);

  // ---------- LEFT SIDE / BACK (blank party walls with small openings) ----------
  pano('izq', 0.36, 12.08, 5.0, 5.4, -0.005 + 0.005, 'concreto', GRIS);
  ventana('fondo', 1.2, 2.4, 3.2, 4.1, 12.03, {vidrio: 0x44525a, marco: 0x5c5f5f, saliente: 0.07, nx: 2});
  ventana('fondo', 4.0, 5.2, 3.2, 4.1, 12.03, {vidrio: 0x44525a, marco: 0x5c5f5f, saliente: 0.07, nx: 2});

  // roof equipment
  caja(7.6, 8.8, 5.0, 5.9, 7.5, 8.6, 'concreto', 0x9a958c);
  caja(3.0, 4.0, 4.9, 5.5, 6.5, 7.5, 'metal', 0x9b9d9e);
}
