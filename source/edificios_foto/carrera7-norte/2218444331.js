export const medidas = { ancho: 18.2, fondo: 41.9, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique frame: s = metres along the real facade (0..19.1), d = depth behind it
  const L = 19.1;
  const P = (s, y, d) => {
    const X = s / L * 18.19;
    return [X * (1 - 0.0048 * Math.max(0, d)), y, X * 0.3187 + d];
  };
  const F = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  // Prism with a top that may slope from front (yf) to back (yb)
  const H = (s0, s1, y0, yf, yb, d0, d1, m, c) => {
    F(s0, s1, y0, yf, d0, m, c);
    F(s0, s1, y0, yb, d1, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, yb, d1), P(s0, yf, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, yb, d1), P(s1, yf, d0), m, c);
    cuad(P(s0, yf, d0), P(s1, yf, d0), P(s1, yb, d1), P(s0, yb, d1), m, c);
    if (y0 > 0.01) cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };
  const B = (s0, s1, y0, y1, d0, d1, m, c) => H(s0, s1, y0, y1, y1, d0, d1, m, c);
  const linea = (s0, y0, s1, y1, w, d, m, c) => {
    const l = Math.hypot(s1 - s0, y1 - y0) || 1;
    const a = -(y1 - y0) / l * w / 2, b = (s1 - s0) / l * w / 2;
    cuad(P(s0 - a, y0 - b, d), P(s1 - a, y1 - b, d), P(s1 + a, y1 + b, d), P(s0 + a, y0 + b, d), m, c);
  };
  const V = (s0, s1, y0, y1, d, nx, ny, marco, vid) => {
    const g = 0.06;
    F(s0, s1, y0, y1, d - 0.025, 'vidrio', vid);
    B(s0, s1, y0, y0 + g, d - 0.07, d, 'metal', marco);
    B(s0, s1, y1 - g, y1, d - 0.07, d, 'metal', marco);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      B(s, s + g, y0, y1, d - 0.07, d, 'metal', marco);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      F(s0, s1, y - 0.02, y + 0.02, d - 0.06, 'metal', marco);
    }
  };
  const persiana = (s0, s1, y0, y1, d, c, c2, paso) => {
    F(s0, s1, y0, y1, d - 0.02, 'metal', c);
    const n = Math.floor((y1 - y0) / paso);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * paso;
      F(s0, s1, y, y + paso * 0.3, d - 0.035, 'metal', c2);
    }
  };
  // Stroke lettering that follows the oblique facade (grid 0..2 by 0..4)
  const G = {
    A: '0003142320 0222', B: '0004142312 0212211000', C: '24040020', D: '00041423211000',
    E: '24040020 0212', F: '000424 0212', G: '240400202212', I: '1014', J: '24201001',
    L: '040020', M: '0004122420', N: '00042024', O: '0004242000', P: '0004242202',
    Q: '0004242000 1120', R: '0004242202 1220', S: '240402222000', T: '0424 1410',
    U: '04002024', V: '041024', Y: '041224 1210', H: '0004 2024 0222'
  };
  const T = (txt, s0, s1, y0, y1, d, c, w) => {
    const cw = (s1 - s0) / txt.length, gx = cw * 0.68 / 2, gy = (y1 - y0) / 4;
    for (let i = 0; i < txt.length; i++) {
      const g = G[txt[i]];
      if (!g) continue;
      const o = s0 + cw * (i + 0.16);
      for (const t of g.split(' ')) {
        for (let k = 0; k + 3 < t.length; k += 2) {
          linea(o + gx * Number(t[k]), y0 + gy * Number(t[k + 1]),
            o + gx * Number(t[k + 2]), y0 + gy * Number(t[k + 3]), w, d, 'liso', c);
        }
      }
    }
  };

  const LAD = 0x9a5140, LAD2 = 0x7c3a2e, BAL = 0x8a8468, OSC = 0x211e1d, GRIS = 0x5b6062;
  const TEJ = 0x8c3a2c, VID = 0x35424a, CREMA = 0xb9b39c;
  const PISO = 3.45, BAJO = 2.85, CIE = 5.95, FD = 12;

  // ---------- MAIN VOLUMES ----------
  B(0, 0.2, 0, 5.55, 0, 1.2, 'ladrillo', LAD);
  B(0, 0.2, 0, 6.15, 1.2, FD, 'ladrillo', LAD);
  B(0.2, 4.15, 0, PISO, 3.2, FD, 'ladrillo', LAD2);
  B(0.2, 4.6, PISO, CIE, 3.2, FD, 'ladrillo', LAD2);
  B(4.15, L, 0, PISO, 3, FD, 'liso', OSC);
  B(4.6, L, PISO, CIE, 1.4, FD, 'ladrillo', LAD2);
  B(4.15, 18.9, BAJO, PISO, 0, 3, 'ladrillo', LAD);
  B(18.9, L, 0, PISO, 0, 3, 'concreto', CREMA);
  B(18.9, L, PISO, CIE, 0, 1.4, 'concreto', CREMA);
  // Painted skin on the exposed right-hand party wall
  cuad(P(L, 0, 3), P(L, 0, FD), P(L, CIE, FD), P(L, CIE, 3), 'concreto', 0xa9a390);

  // ---------- STAIRCASE ----------
  for (let i = 0; i < 7; i++) {
    const d = -0.5 + i * 0.23, y = (i + 1) * 0.19;
    B(0.21, 1.75, 0, y - 0.04, d, d + 0.23, 'liso', TEJ);
    B(0.21, 1.75, y - 0.04, y, d - 0.02, d + 0.23, 'liso', 0xa65a48);
  }
  B(0.21, 1.75, 0, 1.5, 1.11, 3.2, 'liso', TEJ);
  for (let i = 0; i < 9; i++) {
    const s = 1.75 + i * 2.4 / 9, y = 1.5 + (i + 1) * 1.95 / 9;
    B(s, s + 2.4 / 9, 0, y - 0.05, 0.05, 2.2, 'ladrillo', LAD);
    B(s, s + 2.4 / 9, y - 0.05, y, 0.02, 2.2, 'liso', 0xb07a68);
  }
  B(1.75, 4.15, 0, PISO, 2.2, 3.2, 'ladrillo', LAD);
  // Upper door
  B(2.65, 3.65, PISO, 5.6, 3.12, 3.2, 'liso', 0x8d8a70);
  F(2.74, 3.56, PISO, 5.5, 3.1, 'liso', 0xaaa88c);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
    F(2.84 + i * 0.35, 3.1 + i * 0.35, 3.65 + j * 0.95, 4.4 + j * 0.9, 3.085, 'liso', 0x94927a);
  // Entrance frame, rolled shutter and small railing above
  B(0.2, 0.3, 0.19, 4.55, -0.03, 0.06, 'metal', BAL);
  B(1.67, 1.82, 0, 4.6, -0.06, 0.09, 'metal', BAL);
  B(0.3, 1.67, PISO, 3.8, -0.02, 0.12, 'metal', 0x6f6b52);
  B(0.3, 1.67, 3.0, PISO, 0.0, 0.1, 'metal', 0x9a9a8c);
  persiana(0.3, 1.67, 3.0, PISO, 0, 0xa3a294, 0x77766a, 0.09);
  B(0.2, 1.75, 4.5, 4.56, -0.03, 0.04, 'metal', BAL);
  for (let s = 0.42; s < 1.65; s += 0.14) F(s, s + 0.025, 3.8, 4.5, 0, 'metal', BAL);
  // Tall stair grille
  const esc = s => Math.min(PISO, 1.5 + (s - 1.75) * 0.8125);
  B(1.8, 4.6, 4.44, 4.5, -0.03, 0.04, 'metal', BAL);
  for (let s = 1.92; s < 4.55; s += 0.14) F(s, s + 0.028, esc(s), 4.45, 0, 'metal', BAL);
  linea(1.75, 1.56, 4.15, 3.5, 0.06, -0.01, 'metal', BAL);
  linea(1.8, 2.3, 4.5, 4.3, 0.06, -0.02, 'metal', BAL);
  B(4.15, 4.6, 3.4, PISO + 0.05, -0.03, 0.05, 'metal', BAL);
  // Yellow vertical poster
  F(1.12, 1.7, 1.85, 3.25, -0.09, 'liso', 0xe3c33c);
  B(1.12, 1.7, 3.23, 3.27, -0.1, 0.0, 'metal', BAL);
  F(1.16, 1.66, 2.65, 2.8, -0.1, 'liso', 0x22242c);
  F(1.42, 1.67, 2.0, 2.6, -0.1, 'liso', 0xb24a68);
  T('PAPELERIA', 1.16, 1.66, 2.95, 3.12, -0.1, 0x9a2c30, 0.02);
  for (let i = 0; i < 4; i++) F(1.17, 1.38, 2.05 + i * 0.13, 2.11 + i * 0.13, -0.1, 'liso', 0x333333);

  // ---------- GROUND FLOOR ----------
  // Garage 1 (open)
  B(4.15, 4.23, 0, BAJO, -0.02, 0.1, 'metal', 0x4a4738);
  B(6.82, 6.9, 0, BAJO, -0.02, 0.1, 'metal', 0x4a4738);
  B(4.23, 6.82, 2.7, BAJO, 0, 0.15, 'metal', 0x4a4738);
  F(4.23, 6.82, 0, 0.03, 0.02, 'liso', 0x7a4a3c);
  // Brick wall with shutter
  B(6.9, 9.2, 0, BAJO, 0, 3, 'ladrillo', LAD);
  B(7.65, 9.1, 0.95, 1.02, -0.06, 0, 'metal', BAL);
  B(7.65, 7.72, 0.95, 2.45, -0.05, 0, 'metal', BAL);
  B(9.03, 9.1, 0.95, 2.45, -0.05, 0, 'metal', BAL);
  persiana(7.72, 9.03, 1.02, 2.45, 0, 0xb0ab90, 0x837f68, 0.085);
  B(7.62, 9.1, 2.45, 2.75, -0.07, 0, 'liso', 0xd4d3ca);
  T('GARAJEMOTOS', 7.66, 9.06, 2.51, 2.69, -0.085, 0x222222, 0.03);
  // Low green grille
  F(7.5, 9.0, 0.04, 0.62, -0.015, 'liso', 0x26261f);
  for (let i = 0; i <= 10; i++) F(7.5 + i * 0.147, 7.53 + i * 0.147, 0.02, 0.65, -0.03, 'metal', 0x7d7a3c);
  for (let i = 0; i < 3; i++) F(7.5, 9.0, 0.02 + i * 0.3, 0.06 + i * 0.3, -0.035, 'metal', 0x7d7a3c);
  // White graffiti
  T('D', 6.98, 7.4, 1.62, 1.98, -0.015, 0xc9b9b8, 0.035);
  T('G', 7.02, 7.4, 1.18, 1.5, -0.015, 0xc9b9b8, 0.035);
  T('P', 7.05, 7.42, 0.7, 1.05, -0.015, 0xc9b9b8, 0.035);
  // House number
  F(5.55, 5.9, 2.91, 3.04, -0.02, 'liso', 0x2f5a4c);
  F(5.59, 5.86, 2.95, 3.0, -0.03, 'liso', 0xd8ddd5);
  // Parking entrance (open)
  B(9.2, 9.32, 0, BAJO, -0.03, 0.12, 'metal', BAL);
  B(9.32, 9.5, 0, BAJO, 0.1, 1.6, 'metal', 0x6b6550);
  B(12.3, 12.42, 0, BAJO, -0.03, 0.12, 'metal', 0x5a5540);
  B(9.32, 12.3, 2.72, BAJO, 0, 0.12, 'metal', 0x4a4738);
  for (let i = 0; i < 7; i++) F(11.2 + i * 0.15, 11.29 + i * 0.15, 0, 2.5, 2.97, 'liso', 0x6e5c45);
  F(9.6, 11.0, 2.2, 2.7, 2.97, 'liso', 0xb8b2a6);
  // Brick wall with barred window
  B(12.42, 14.0, 0, BAJO, 0, 3, 'ladrillo', LAD);
  V(12.72, 13.78, 1.05, 2.3, 0, 4, 4, 0xc2c0a8, 0x5d6a68);
  F(12.44, 12.72, 2.35, 2.84, -0.02, 'liso', 0xc8b23c);
  for (let i = 0; i < 3; i++) linea(12.46, 2.42 + i * 0.15, 12.7, 2.5 + i * 0.15, 0.05, -0.03, 'liso', 0x222222);
  // Servientrega shop
  B(14.0, 15.9, 0, BAJO, 1.0, 3, 'liso', 0xb9b7ac);
  V(14.08, 15.0, 0.1, 2.35, 1.0, 1, 1, 0x4f5a50, VID);
  V(15.0, 15.85, 0.1, 2.35, 1.0, 2, 3, 0x4f5a50, VID);
  B(14.35, 15.9, 2.4, 2.8, -0.04, 0.1, 'liso', 0x1f5a41);
  B(14.0, 14.35, 2.72, BAJO, 0, 0.1, 'metal', 0x4a4738);
  T('SERVIENTREGA', 14.42, 15.84, 2.5, 2.7, -0.055, 0xdfe6dc, 0.028);
  B(15.9, 16.6, 0, BAJO, 0, 3, 'ladrillo', LAD);
  // Bar
  B(16.6, 18.9, 0, BAJO, 0.8, 3, 'liso', 0x3a332d);
  V(16.68, 17.7, 0.1, 2.5, 0.8, 2, 1, 0x3f3a30, VID);
  V(17.7, 18.82, 0.1, 2.5, 0.8, 2, 1, 0x3f3a30, VID);
  B(16.6, 18.9, 2.66, BAJO, 0, 0.12, 'metal', 0x4a4738);
  B(17.0, 18.8, 2.82, 3.36, -0.12, 0, 'liso', 0xc9c391);
  T('BARANDA', 17.35, 18.72, 3.02, 3.28, -0.135, 0x3a3524, 0.04);
  T('CAFE BAR', 17.6, 18.5, 2.87, 2.96, -0.135, 0x3a3524, 0.018);
  F(17.06, 17.3, 2.92, 3.26, -0.135, 'liso', 0x5b5a3a);

  // PARQUEADERO sign with hazard border
  B(9.2, 12.25, 2.8, 3.42, -0.1, 0, 'liso', 0xd9c93e);
  for (let i = 0; i < 19; i++) {
    const s = 9.23 + i * 0.158;
    for (const y of [2.81, 3.34])
      cuad(P(s, y, -0.112), P(s + 0.08, y, -0.112), P(s + 0.13, y + 0.07, -0.112), P(s + 0.05, y + 0.07, -0.112), 'liso', 0x1d1d1b);
  }
  T('PARQUEADERO', 9.25, 11.82, 2.94, 3.28, -0.115, 0x1d1d1b, 0.07);
  T('H', 11.87, 12.17, 3.12, 3.29, -0.115, 0x1d1d1b, 0.04);
  T('VERA', 11.84, 12.2, 2.94, 3.04, -0.115, 0x1d1d1b, 0.02);

  // ---------- UPPER FLOOR ----------
  // Restaurant
  B(4.6, 5.2, PISO, CIE, 1.36, 1.4, 'liso', 0xb7b3a4);
  V(5.2, 6.7, PISO + 0.05, 5.6, 1.4, 2, 1, 0x4c4a42, VID);
  V(6.7, 8.2, PISO + 0.05, 5.6, 1.4, 2, 1, 0x4c4a42, VID);
  F(5.2, 8.3, 5.6, CIE, 1.37, 'liso', 0x3a3833);
  // Large rolling shutter with vents
  F(8.4, 11.9, 5.45, CIE, 1.37, 'liso', 0x77725f);
  persiana(8.45, 11.85, PISO, 5.45, 1.39, 0x8d8870, 0x66624f, 0.1);
  B(8.35, 8.47, PISO, CIE, 1.3, 1.4, 'metal', BAL);
  B(11.83, 11.95, PISO, CIE, 1.3, 1.4, 'metal', BAL);
  for (const s of [8.8, 10.7]) {
    F(s, s + 0.6, 5.62, 5.82, 1.35, 'metal', 0x2a2926);
    for (let i = 0; i < 3; i++) F(s, s + 0.6, 5.65 + i * 0.06, 5.67 + i * 0.06, 1.34, 'metal', 0x6b6858);
  }
  // Stationery shop
  V(12.6, 14.1, PISO + 0.05, 5.4, 1.4, 2, 1, 0x3f3c36, VID);
  V(14.1, 15.6, PISO + 0.05, 5.4, 1.4, 2, 1, 0x3f3c36, VID);
  B(12.65, 15.6, 5.43, 5.87, 1.28, 1.4, 'liso', 0xb7a637);
  T('PAPELERIA', 12.75, 14.75, 5.5, 5.8, 1.265, 0x26241c, 0.055);
  F(14.85, 15.5, 5.48, 5.82, 1.265, 'liso', 0x39407a);
  // Right-hand windows
  V(16.2, 17.0, PISO + 0.05, 5.7, 1.4, 1, 2, 0x55524a, 0x69757a);
  V(17.05, 17.9, PISO + 0.05, 5.7, 1.4, 1, 2, 0x55524a, 0x69757a);

  // Balcony railing and posts
  B(4.6, 18.9, 4.44, 4.5, -0.03, 0.04, 'metal', BAL);
  B(4.6, 18.9, 3.52, 3.56, -0.02, 0.03, 'metal', BAL);
  for (let s = 4.72; s < 18.88; s += 0.135) F(s, s + 0.026, PISO, 4.45, 0.005, 'metal', BAL);
  for (const s of [4.55, 8.4, 13.2, 16.9, 18.8])
    B(s, s + 0.08, PISO, CIE, -0.02, 0.06, 'metal', BAL);
  for (const s of [6.5, 10.2, 11.9, 15.1])
    B(s, s + 0.06, PISO, 4.5, -0.02, 0.05, 'metal', BAL);

  // Restaurant banner
  B(5.8, 8.32, 3.58, 4.48, -0.06, -0.02, 'liso', 0xe4e4df);
  F(5.8, 8.32, 3.98, 4.48, -0.07, 'liso', 0x4b3629);
  const comida = [0xb5562f, 0xd3a048, 0x6d8038, 0xc8b893, 0x8c3324, 0xc98a3c];
  for (let i = 0; i < 14; i++) {
    const s = 5.84 + (i % 7) * 0.13 + (i > 6 ? 0.05 : 0), y = i > 6 ? 4.24 : 4.03;
    F(s, s + 0.1, y, y + 0.13, -0.078, 'liso', comida[(i * 5 + (i >> 2)) % 6]);
  }
  for (let i = 0; i < 6; i++)
    F(7.4 + i * 0.14, 7.5 + i * 0.14, 4.06 + (i % 3) * 0.11, 4.14 + (i % 3) * 0.11, -0.078, 'liso', comida[(i * 2 + 1) % 6]);
  const disco = (s, y, r, d, c) => {
    for (let i = 0; i < 4; i++) {
      const p = a => P(s + r * Math.cos(a), y + r * Math.sin(a), d);
      const a = i * Math.PI / 2;
      cuad(P(s, y, d), p(a), p(a + Math.PI / 4), p(a + Math.PI / 2), 'liso', c);
    }
  };
  disco(7.03, 4.18, 0.28, -0.085, 0xd9b54a);
  disco(7.03, 4.18, 0.23, -0.092, 0x7fae9a);
  disco(7.03, 4.15, 0.12, -0.099, 0xd9a27c);
  F(6.92, 7.14, 4.23, 4.36, -0.105, 'liso', 0xf0efe8);
  F(6.75, 7.31, 3.86, 3.99, -0.1, 'liso', 0x1e3c55);
  T('RESTAURANTE', 5.86, 6.72, 3.8, 3.93, -0.075, 0x25231f, 0.022);
  T('Y CAFETERIA', 7.36, 8.26, 3.8, 3.93, -0.075, 0x25231f, 0.022);
  T('DESAYUNOS CAFE ALMUERZOS POSTRES'.replace('Z', 'S'), 6.15, 8.0, 3.68, 3.75, -0.075, 0x25231f, 0.012);
  F(5.8, 8.32, 3.58, 3.63, -0.075, 'liso', 0x2d4a38);

  // Yellow copy-shop banner
  B(14.2, 16.2, 3.52, 4.5, -0.06, -0.02, 'liso', 0xe0cb35);
  T('IMPRESIONES', 14.88, 16.14, 4.2, 4.41, -0.075, 0x24221a, 0.035);
  T('FOTOCOPIAS', 14.95, 16.14, 3.9, 4.11, -0.075, 0x24221a, 0.035);
  T('RECARGAS', 15.15, 16.14, 3.6, 3.81, -0.075, 0x24221a, 0.035);
  disco(14.54, 4.08, 0.29, -0.075, 0xb23a3a);
  disco(14.54, 4.08, 0.23, -0.082, 0x3a62a8);
  T('COPIAS', 14.3, 14.78, 4.1, 4.22, -0.09, 0xf0efe8, 0.02);
  T('COLOR', 14.32, 14.76, 3.92, 4.04, -0.09, 0xf0d84a, 0.02);

  // Bunting between the posts
  const col = [0xc8434a, 0x5fa447, 0x2c6f8c, 0xd8563a, 0x79b548];
  const cat = t => 5.68 - 1.6 * t * (1 - t);
  for (let i = 0; i < 16; i++) {
    const t0 = i / 16, t1 = (i + 1) / 16;
    const a = 4.6 + 3.84 * t0, b = 4.6 + 3.84 * t1;
    linea(a, cat(t0), b, cat(t1), 0.02, -0.03, 'liso', 0x3a3a38);
    const m = (a + b) / 2, y = (cat(t0) + cat(t1)) / 2;
    cuad(P(m - 0.08, y, -0.035), P(m + 0.08, y, -0.035), P(m + 0.008, y - 0.2, -0.035), P(m - 0.008, y - 0.2, -0.035), 'liso', col[i % 5]);
  }
  for (let i = 0; i < 6; i++) {
    const s = 4.72 + (i % 3) * 0.3, y = 4.42 - (i > 2 ? 0.4 : 0) - (i % 3) * 0.06;
    cuad(P(s - 0.08, y, -0.03), P(s + 0.08, y, -0.03), P(s + 0.008, y - 0.22, -0.03), P(s - 0.008, y - 0.22, -0.03), 'liso', col[(i * 2) % 5]);
  }

  // ---------- FRONT ROOF ----------
  H(0.2, L, CIE, 6.2, 6.7, -0.3, FD, 'metal', GRIS);
  F(0.2, L, 6.12, 6.2, -0.33, 'metal', 0x7b8183);
  B(0.2, L, 6.04, 6.1, -0.38, -0.3, 'metal', 0x474b4d);
  cuad(P(0.22, 5.94, -0.2), P(4.55, 5.94, -0.2), P(4.55, 5.94, 3.2), P(0.22, 5.94, 3.2), 'liso', 0xc9c4b4);
  B(4.6, 8.6, 5.8, CIE, -0.28, 0.35, 'liso', 0x2b2d30);
  const yr = d => 6.2 + 0.5 * (d + 0.3) / (FD + 0.3);
  for (let s = 0.6; s < 19; s += 0.6)
    cuad(P(s, yr(-0.3) + 0.03, -0.3), P(s + 0.07, yr(-0.3) + 0.03, -0.3), P(s + 0.07, yr(FD) + 0.03, FD), P(s, yr(FD) + 0.03, FD), 'metal', 0x747a7b);
  // Small tiled rooftop volume
  B(12.0, 13.9, 6.3, 7.05, 5, 7.2, 'ladrillo', 0xa86248);
  H(11.85, 14.05, 7.05, 7.12, 7.4, 4.8, 7.4, 'liso', 0xa85b3c);
  // Antenna on the left parapet
  B(0.08, 0.12, 5.5, 7.45, 0.6, 0.64, 'metal', 0x4a4d50);
  linea(0.1, 6.95, 0.55, 6.95, 0.03, 0.62, 'metal', 0x4a4d50);
  linea(0.1, 6.35, 0.6, 6.2, 0.03, 0.62, 'metal', 0x4a4d50);

  // ---------- REAR PARKING SHED ----------
  const zI = 41.75, xD = 15.19, zD = 40.05, ye = 4.2, yc = 5.2;
  const A0 = y => P(0, y, FD), A1 = y => P(L, y, FD), AM = y => P(L / 2, y, FD);
  const R = (t, y, o) => [xD * t, y, zI + (zD - zI) * t + (o || 0)];
  cuad(A0(0), R(0, 0), R(0, ye), A0(ye), 'ladrillo', 0x94553f);
  cuad(A1(0), R(1, 0), R(1, ye), A1(ye), 'concreto', 0x9c978a);
  cuad(R(0, 0), R(0.5, 0), R(0.5, yc), R(0, ye), 'ladrillo', 0x94553f);
  cuad(R(0.5, 0), R(1, 0), R(1, ye), R(0.5, yc), 'ladrillo', 0x94553f);
  cuad(A0(ye), AM(yc), R(0.5, yc), R(0, ye), 'metal', 0x858a89);
  cuad(A1(ye), AM(yc), R(0.5, yc), R(1, ye), 'metal', 0x7d8281);
  // Translucent roof sheets
  const mez = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 0.03, a[2] + (b[2] - a[2]) * t];
  const lados = [[A0(ye), R(0, ye)], [A1(ye), R(1, ye)]];
  for (const e of lados) for (let i = 0; i < 5; i++) {
    const t = 0.1 + i * 0.18;
    const a = mez(e[0], e[1], t), b = mez(e[0], e[1], t + 0.03);
    const c = mez(AM(yc), R(0.5, yc), t + 0.03), d = mez(AM(yc), R(0.5, yc), t);
    cuad(a, b, c, d, 'liso', 0xb9c0b8);
  }
  // Back wall gate and high windows
  const RF = (t0, t1, y0, y1, o, m, c) => cuad(R(t0, y0, o), R(t1, y0, o), R(t1, y1, o), R(t0, y1, o), m, c);
  RF(0.4, 0.6, 0, 2.7, 0.03, 'metal', 0x6d6b5c);
  for (let i = 0; i < 9; i++) RF(0.4, 0.6, 0.1 + i * 0.29, 0.16 + i * 0.29, 0.05, 'metal', 0x545246);
  for (const t of [0.08, 0.23, 0.68, 0.83]) {
    RF(t - 0.005, t + 0.105, 2.35, 3.45, 0.03, 'metal', 0x5a584c);
    RF(t, t + 0.1, 2.42, 3.38, 0.05, 'vidrio', VID);
    RF(t + 0.048, t + 0.052, 2.42, 3.38, 0.07, 'metal', 0x5a584c);
  }
  // Rear upper-storey windows above the shed roof
  for (const s of [0.8, 2.2, 15.8, 17.2]) {
    F(s - 0.06, s + 1.06, 4.74, 5.76, FD + 0.03, 'metal', 0x5a584c);
    F(s, s + 1, 4.8, 5.7, FD + 0.05, 'vidrio', VID);
    F(s + 0.48, s + 0.52, 4.8, 5.7, FD + 0.07, 'metal', 0x5a584c);
  }
}
