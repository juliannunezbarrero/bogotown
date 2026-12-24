export const medidas = { ancho: 11.9, fondo: 21.7, alto: 14.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.9;
  const B = 0xb99467, B2 = 0xa8835a, B3 = 0xc7a477, RED = 0x8c4c39, RED2 = 0x9d5a45;
  const ROOF = 0x2d2524, ROOF2 = 0x1e1918, PARTY = 0x9c5349, DARK = 0x1f1c1a;
  const GL = 0x59656b, GL2 = 0x7d8788;
  const H1 = 3.85, H3 = 9.6, HT = 12.5;

  // ---------- MASSING ----------
  // ground floor, set back under the upper storeys
  caja(0, 11.85, 0, H1, 0.9, 8.2, 'ladrillo', B);
  caja(0, 3.45, 0, H1, 0.5, 0.9, 'ladrillo', B);
  caja(4.7, W, 0, H1, 0.5, 0.9, 'ladrillo', B);
  caja(3.45, 4.7, 0, 1.5, 0.5, 0.9, 'liso', 0x2a2a2c);
  caja(3.45, 4.7, 3.7, H1, 0.5, 0.9, 'ladrillo', B2);
  // upper storeys
  caja(0, W, H1, H3, 0.2, 0.6, 'ladrillo', B);
  caja(0, 11.85, H1, H3, 0.6, 8.2, 'ladrillo', B);
  // attic behind the mansard
  caja(0, 11.85, H3, HT, 1.3, 8.2, 'liso', ROOF);
  // middle neck beside the light court, and rear block
  caja(0, 7.9, 0, HT, 8.2, 12.2, 'ladrillo', B);
  caja(0, W, 0, HT, 12.2, 21.7, 'ladrillo', B);
  // painted party wall on the right
  caja(11.85, W, 0, H3, 0.9, 8.2, 'liso', PARTY);
  caja(11.85, W, H3, HT + 0.12, 1.3, 8.2, 'liso', PARTY);
  // roof copings
  caja(0, 11.85, HT, HT + 0.1, 1.25, 1.5, 'liso', ROOF2);
  caja(0, 0.15, HT, HT + 0.12, 1.5, 21.7, 'liso', PARTY);
  caja(11.75, W, HT, HT + 0.12, 12.2, 21.7, 'liso', PARTY);
  caja(0.15, 11.75, HT, HT + 0.12, 21.55, 21.7, 'ladrillo', B2);
  techo(0.15, 7.85, 1.5, 21.55, HT + 0.02, 'concreto', 0x6b6763);
  techo(7.85, 11.75, 1.5, 8.2, HT + 0.02, 'concreto', 0x6b6763);
  techo(7.85, 11.75, 12.2, 21.55, HT + 0.02, 'concreto', 0x6b6763);
  caja(3.2, 5.8, HT, HT + 1.1, 9, 11.8, 'ladrillo', B2);

  // ---------- MANSARD ----------
  const zs = y => 0.1 + 1.2 * (y - H3) / (HT - H3);
  inclinado(0, W, H3, 0.1, HT, 1.3, 'liso', ROOF);
  for (const x of [0, W]) {
    cuad([x, H3, 0.1], [x, H3, 1.3], [x, HT, 1.3], [x, 11.05, 0.7], 'liso', ROOF);
  }
  for (let i = 1; i < 15; i++) {
    const y = H3 + i * 0.193;
    caja(0, W, y, y + 0.03, zs(y) - 0.02, zs(y) + 0.06, 'liso', ROOF2);
  }
  // eaves
  caja(0, W, H3 - 0.12, H3 + 0.02, 0.05, 0.6, 'ladrillo', B2);

  // ---------- FACADE RELIEF ----------
  caja(0, W, H1, H1 + 0.16, 0.13, 0.2, 'ladrillo', B2);
  caja(0, W, 6.88, 6.96, 0.16, 0.2, 'ladrillo', B2);
  caja(9.78, W, 6.96, H3 - 0.12, 0.13, 0.2, 'ladrillo', B);

  // chimneys and the pilasters that carry them
  const chimney = (a, b, top) => {
    caja(a + 0.12, b - 0.12, H1, 6.5, 0.02, 0.2, 'ladrillo', B);
    for (let k = 0; k < 5; k++) {
      caja(a + 0.1 - k * 0.02, b - 0.1 + k * 0.02, 6.5 + k * 0.13, 6.63 + k * 0.13, -0.03 - k * 0.045, 0.2, 'ladrillo', k % 2 ? B2 : B3);
    }
    caja(a, b, 7.15, top - 0.22, -0.25, 1.05, 'ladrillo', B);
    caja(a - 0.05, b + 0.05, top - 0.22, top - 0.08, -0.31, 1.11, 'ladrillo', B2);
    caja(a - 0.09, b + 0.09, top - 0.08, top, -0.35, 1.15, 'liso', 0x4a4038);
  };
  chimney(2.0, 2.72, 14.0);
  chimney(7.08, 7.9, 14.25);

  // window with brick lintel and sill
  const win = (a, b, y0, y1, p, nx, ny, v) => {
    caja(a - 0.1, b + 0.1, y1, Math.min(y1 + 0.17, p > 0.3 ? H1 : H3 - 0.12), p - 0.035, p + 0.05, 'ladrillo', B3);
    caja(a - 0.12, b + 0.12, y0 - 0.12, y0, p - 0.09, p + 0.05, 'ladrillo', B2);
    ventana('frente', a, b, y0, y1, p, {vidrio: v || GL, marco: DARK, grosor: 0.06, nx, ny});
  };
  // diamond security grille
  const grille = (a, b, y0, y1, p) => {
    const w = b - a, h = y1 - y0, s = 0.36, t = 0.012, z = p - 0.05;
    for (let c = -h + s / 2; c < w; c += s) {
      const u0 = Math.max(0, c), u1 = Math.min(w, c + h);
      if (u1 - u0 < 0.05) continue;
      const v0 = u0 - c, v1 = u1 - c;
      cuad([a + u0, y0 + v0 - t, z], [a + u1, y0 + v1 - t, z], [a + u1, y0 + v1 + t, z], [a + u0, y0 + v0 + t, z], 'metal', 0xb5b0a4);
      cuad([a + u0, y1 - v0 - t, z], [a + u1, y1 - v1 - t, z], [a + u1, y1 - v1 + t, z], [a + u0, y1 - v0 + t, z], 'metal', 0xb5b0a4);
    }
  };

  // ---------- GROUND FLOOR ----------
  const g = [[0.2, 2.1, 1.95, 3.62, 3], [2.45, 3.12, 2.15, 3.62, 1], [5.05, 7.05, 1.95, 3.65, 4], [7.75, 8.55, 2.7, 3.65, 2], [10.05, 11.3, 2.2, 3.65, 2]];
  for (const [a, b, y0, y1, nx] of g) {
    win(a, b, y0, y1, 0.5, nx, 1, 0x4b5150);
    grille(a, b, y0, y1, 0.5);
  }
  // brick surround of the small window
  caja(7.6, 7.72, 2.58, 3.8, 0.45, 0.5, 'ladrillo', B3);
  caja(8.58, 8.7, 2.58, 3.8, 0.45, 0.5, 'ladrillo', B3);
  pano('frente', 7.9, 8.15, 1.72, 1.95, 0.485, 'liso', 0x3a201b);
  // glazed entrance
  ventana('frente', 3.5, 4.65, 1.5, 3.68, 0.9, {vidrio: 0x66706f, marco: DARK, nx: 2, ny: 1});
  for (let i = 0; i < 5; i++) {
    pano('frente', 3.57, 4.58, 2.15 + i * 0.17, 2.24 + i * 0.17, 0.87, 'liso', 0xb4bab6);
  }
  caja(4.03, 4.06, 2.2, 2.9, 0.8, 0.9, 'metal', 0xc0c0c0);
  // semi-basement garage grille
  pano('frente', 0.15, 1.95, 0.05, 1.1, 0.485, 'liso', 0x15120f);
  for (let i = 0; i < 12; i++) {
    caja(0.17 + i * 0.15, 0.23 + i * 0.15, 0.05, 1.1, 0.44, 0.5, 'metal', 0x8a7347);
  }
  caja(0.1, 2.0, 1.1, 1.2, 0.42, 0.5, 'ladrillo', B2);

  // ---------- STAIRS ----------
  for (let i = 0; i < 8; i++) {
    const h = (i + 1) * 0.1875, z = -1.5 + i * 0.25;
    caja(3.3, 4.8, 0, h, z, z + 0.25, 'liso', i % 2 ? 0x29292b : 0x303033);
    caja(3.3, 4.8, h - 0.035, h + 0.003, z - (i ? 0.025 : 0), z + 0.03, 'liso', 0x161617);
  }
  const stairWall = (a, b) => {
    const z0 = -1.5, z1 = 0.5, h0 = 0.9, h1 = 2.3;
    for (const x of [a, b]) cuad([x, 0, z0], [x, 0, z1], [x, h1, z1], [x, h0, z0], 'ladrillo', RED);
    cuad([a, 0, z0], [b, 0, z0], [b, h0, z0], [a, h0, z0], 'ladrillo', RED);
    inclinado(a, b, h0, z0, h1, z1, 'ladrillo', RED2);
  };
  stairWall(3.06, 3.3);
  stairWall(4.8, 5.04);
  // side wall of the garage ramp
  caja(0, 0.2, 0, 0.95, -1.5, 0.5, 'ladrillo', RED);
  caja(0, 0.22, 0.95, 1.02, -1.5, 0.5, 'ladrillo', RED2);

  // ---------- PLANTERS ----------
  caja(5.04, 9.1, 0, 0.88, -0.55, 0.5, 'ladrillo', RED);
  caja(5.04, 9.1, 0.88, 0.96, -0.58, -0.4, 'ladrillo', RED2);
  caja(9.6, 11.7, 0, 0.88, -1.5, 0.5, 'ladrillo', RED);
  caja(9.1, 9.6, 0, 0.88, -1.0, 0.5, 'ladrillo', RED);
  for (let k = 0; k < 5; k++) {
    const t0 = k * Math.PI / 10, t1 = (k + 1) * Math.PI / 10;
    const xa = 9.6 - 0.5 * Math.cos(t0), za = -1.0 - 0.5 * Math.sin(t0);
    const xb = 9.6 - 0.5 * Math.cos(t1), zb = -1.0 - 0.5 * Math.sin(t1);
    cuad([xa, 0, za], [xb, 0, zb], [xb, 0.88, zb], [xa, 0.88, za], 'ladrillo', RED);
    cuad([xa, 0.88, za], [xb, 0.88, zb], [9.6, 0.88, zb], [9.6, 0.88, za], 'ladrillo', RED2);
  }
  caja(9.6, 11.7, 0.88, 0.96, -1.5, -1.35, 'ladrillo', RED2);
  caja(11.7, W, 0, 1.9, -1.5, 0.5, 'ladrillo', B2);
  caja(11.68, W, 1.9, 1.98, -1.5, 0.5, 'ladrillo', RED2);
  // hedge and shrubs
  for (let i = 0; i < 16; i++) {
    const x = 5.1 + i * 0.25;
    caja(x, x + 0.23, 0.86, 1.05 + ((i * 7) % 5) * 0.035, -0.36, 0.2, 'liso', i % 2 ? 0x55702f : 0x465f2a);
  }
  for (let i = 0; i < 9; i++) {
    const x = 9.7 + (i % 5) * 0.38, z = i < 5 ? -0.35 : -1.0;
    caja(x, x + 0.32, 0.86, 1.15 + ((i * 3) % 4) * 0.13, z, z + 0.35, 'liso', i % 2 ? 0x3f5a2b : 0x64803a);
  }
  caja(9.25, 9.55, 0.86, 1.18, -0.95, -0.65, 'liso', 0x9b5f3f);

  // ---------- SECOND FLOOR ----------
  win(0.25, 1.95, 4.95, 6.6, 0.2, 3, 1, GL2);
  win(2.75, 4.55, 4.95, 6.6, 0.2, 3, 1, GL2);
  win(5.0, 7.0, 4.95, 6.62, 0.2, 4, 1, GL2);
  win(8.0, 8.8, 5.7, 6.62, 0.2, 2, 1, GL2);
  win(9.98, 11.25, 5.3, 6.65, 0.2, 3, 1, GL2);
  pano('frente', 8.0, 8.22, 4.7, 4.94, 0.185, 'liso', 0x7a3128);

  // lettering on the brick
  aviso('frente', 2.8, 6.5, 4.38, 4.7, 0.18, 'TORRES DE NUEVA BAEZA', {fondo: B, tinta: 0x1c1815});
  aviso('frente', 3.7, 5.55, 4.12, 4.33, 0.18, 'CRA 50 Nº 106-32', {fondo: B, tinta: 0x1c1815});

  // ---------- THIRD FLOOR ----------
  win(0.25, 1.9, 7.6, 9.22, 0.2, 3, 1);
  win(2.82, 4.55, 7.6, 9.22, 0.2, 3, 1);
  win(5.0, 6.98, 7.6, 9.25, 0.2, 3, 1);
  win(8.1, 9.65, 7.72, 9.3, 0.2, 1, 1, 0x4d5b66);
  caja(8.18, 8.24, 7.75, 9.27, 0.13, 0.2, 'metal', DARK);
  caja(9.51, 9.57, 7.75, 9.27, 0.13, 0.2, 'metal', DARK);
  pano('frente', 4.25, 4.6, 7.1, 7.3, 0.185, 'liso', 0x40342a);
  // corbelled brick sill under the picture window
  for (let k = 0; k < 4; k++) {
    caja(8.45 - k * 0.1, 9.3 + k * 0.1, 7.0 + k * 0.1, 7.1 + k * 0.1, 0.1 - k * 0.07, 0.2, 'ladrillo', k % 2 ? B3 : B2);
  }
  // arched window at the right
  {
    const a = 10.15, b = 11.25, c = (a + b) / 2, r = (b - a) / 2, y = 8.5, n = 10;
    caja(a - 0.12, b + 0.12, 7.52, 7.65, 0.04, 0.2, 'ladrillo', B2);
    ventana('frente', a, b, 7.65, y, 0.13, {vidrio: GL, marco: DARK, grosor: 0.06, nx: 2, ny: 1});
    const pt = (t, q, z) => [c - q * Math.cos(t), y + q * Math.sin(t), z];
    for (let k = 0; k < n; k++) {
      const t0 = k * Math.PI / n, t1 = (k + 1) * Math.PI / n, tm = (t0 + t1) / 2;
      cuad([c, y, 0.11], pt(t0, r, 0.11), pt(tm, r, 0.11), pt(t1, r, 0.11), 'vidrio', GL);
      cuad(pt(t0, r - 0.06, 0.09), pt(t0, r, 0.09), pt(t1, r, 0.09), pt(t1, r - 0.06, 0.09), 'metal', DARK);
      cuad(pt(t0, r, 0.1), pt(t0, r + 0.15, 0.1), pt(t1, r + 0.15, 0.1), pt(t1, r, 0.1), 'ladrillo', k % 2 ? B3 : B2);
    }
    caja(c - 0.025, c + 0.025, y, y + r, 0.08, 0.13, 'metal', DARK);
  }

  // ---------- ATTIC DORMERS ----------
  const dormer = (a, b) => {
    caja(a, b, H3, 11.82, 0.55, 1.4, 'liso', ROOF);
    caja(a - 0.08, b + 0.08, 11.82, 11.95, 0.35, 1.4, 'liso', ROOF2);
    caja(a, a + 0.12, 10.7, 11.82, 0.42, 0.6, 'liso', ROOF2);
    caja(b - 0.12, b, 10.7, 11.82, 0.42, 0.6, 'liso', ROOF2);
    ventana('frente', a + 0.2, b - 0.2, 10.8, 11.7, 0.55, {vidrio: 0x87959c, marco: DARK, grosor: 0.06, nx: 2, ny: 1});
    // brick parapet with dentils
    caja(a - 0.03, b + 0.03, H3 - 0.12, 10.55, 0.0, 0.6, 'ladrillo', B);
    const n = 9, s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      caja(a + i * s + 0.04, a + (i + 1) * s - 0.04, 10.43, 10.55, -0.06, 0.0, 'ladrillo', B2);
    }
    caja(a - 0.07, b + 0.07, 10.55, 10.68, -0.09, 0.6, 'ladrillo', B3);
  };
  dormer(3.5, 5.45);
  dormer(8.1, 9.7);
  baranda('frente', 8.15, 9.65, 10.68, 0.0, {alto: 0.35, color: 0x777777, vidrio: 0x9fb0b8});

  // ---------- LIGHT COURT ----------
  for (let f = 0; f < 4; f++) {
    const y = 2.1 + f * 2.7;
    ventana('der', 8.8, 9.9, y, y + 1.3, 7.9, {vidrio: GL, marco: DARK, nx: 2});
    ventana('der', 10.5, 11.6, y, y + 1.3, 7.9, {vidrio: GL, marco: DARK, nx: 2});
    ventana('fondo', 9.0, 10.8, y, y + 1.3, 8.2, {vidrio: GL, marco: DARK, nx: 2});
    ventana('frente', 9.0, 10.8, y, y + 1.3, 12.2, {vidrio: GL, marco: DARK, nx: 2});
  }

  // ---------- REAR FACADE ----------
  for (let f = 0; f < 4; f++) {
    const y = 2.0 + f * 2.7;
    for (const [a, b, nx] of [[0.7, 2.7, 3], [3.5, 5.3, 3], [6.6, 8.4, 3], [9.2, 11.2, 3]]) {
      ventana('fondo', a, b, y, y + 1.5, 21.7, {vidrio: GL, marco: DARK, nx, saliente: 0});
    }
  }
}
