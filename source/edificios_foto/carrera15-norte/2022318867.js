export const medidas = { ancho: 20.1, fondo: 28.6, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdededa, AZ = 0x1159bd, ROJO = 0xc9202a, NEG = 0x23262a;
  const GRIS = 0x8f8d7c, MAD = 0x6b4a3c, MADO = 0x3d2b25, PARDO = 0x6a5c50, BL = 0xffffff;
  const F = 'frente';

  // ---------- BANK: volumes ----------
  caja(0.1, 12.8, 0, 5.9, 1.1, 28.4, 'liso', W2);
  caja(0, 12.8, 5.65, 6.3, 0, 1.1, 'liso', W);
  caja(0, 1.1, 0, 5.65, 0, 1.1, 'liso', W);
  caja(1.1, 2.7, 0, 5.65, 0.25, 1.1, 'liso', W);
  caja(2.7, 3.15, 0, 5.65, 0, 1.1, 'liso', W);
  caja(3.15, 10.05, 4.7, 5.65, 0, 1.1, 'liso', W);
  caja(3.15, 4.6, 0, 4.7, 0.55, 1.1, 'liso', W);
  caja(9.2, 10.05, 0, 4.7, 0.55, 1.1, 'liso', W);
  caja(4.6, 9.2, 4.3, 4.7, 0.55, 1.1, 'liso', W);
  caja(10.05, 10.4, 0, 5.65, 0, 1.1, 'liso', W);
  caja(10.4, 12.5, 0, 5.65, 0.2, 1.1, 'liso', W);
  caja(12.5, 12.8, 0, 5.65, 0, 1.1, 'liso', W);
  // roof and parapets
  techo(0.3, 12.6, 1.1, 28.2, 5.92, 'concreto', 0x85847f);
  caja(0.1, 0.3, 5.9, 6.3, 1.1, 28.4, 'liso', W2);
  caja(12.6, 12.8, 5.9, 6.3, 1.1, 28.4, 'liso', W2);
  caja(0.3, 12.6, 5.9, 6.3, 28.2, 28.4, 'liso', W2);
  // entrance steps
  caja(1.0, 10.05, 0, 0.14, -0.3, 1.1, 'ladrillo', 0xa28d7e);
  caja(4.6, 9.2, 0.14, 0.2, 0.5, 1.1, 'concreto', 0x9c948a);

  // glass with vertical security bars
  function rejas(a0, a1, y0, y1, p, n, ny) {
    ventana(F, a0, a1, y0, y1, p, { vidrio: 0x98a39c, marco: NEG, grosor: 0.07, nx: 1, ny: ny });
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano(F, x - 0.017, x + 0.017, y0 + 0.07, y1 - 0.07, p - 0.03, 'metal', 0xd5d8d2);
    }
  }
  rejas(1.12, 2.68, 0.4, 4.7, 0.25, 11, 3);
  rejas(3.45, 4.25, 0.4, 4.25, 0.55, 6, 3);
  rejas(9.35, 10.0, 0.4, 4.25, 0.55, 5, 3);
  rejas(7.0, 9.0, 0.45, 2.95, 1.1, 14, 2);
  pano(F, 7.08, 8.92, 0.52, 1.3, 1.06, 'vidrio', 0x3c464b);
  pano(F, 7.08, 8.92, 1.3, 1.65, 1.055, 'liso', 0x8c9999);
  for (let i = 0; i < 9; i++) pano(F, 7.17 + i * 0.2, 7.27 + i * 0.2, 1.42, 1.53, 1.05, 'liso', 0x56656c);
  pano(F, 7.12, 7.55, 1.2, 1.52, 1.045, 'liso', 0x2a7bd0);
  pano(F, 3.52, 4.18, 0.47, 1.0, 0.52, 'liso', NEG);

  // main door: closed leaf + open leaf
  const BR = 0x6d5c4d;
  pano(F, 4.8, 6.7, 0.2, 3.0, 1.08, 'metal', BR);
  ventana(F, 4.85, 5.72, 0.2, 2.45, 1.08, { vidrio: 0x7e8a88, marco: BR, grosor: 0.1, nx: 2, ny: 3 });
  pano(F, 5.78, 6.6, 0.2, 2.45, 1.06, 'vidrio', 0x1b1f22);
  ventana(F, 4.85, 6.65, 2.52, 2.95, 1.08, { vidrio: 0x59605e, marco: BR, nx: 4 });
  pano(F, 5.05, 5.5, 1.85, 2.25, 1.01, 'liso', 0x1d57a8);
  pano(F, 5.05, 5.5, 0.75, 1.25, 1.01, 'liso', 0x3b8fd6);
  caja(6.6, 6.68, 0.2, 2.45, 0.45, 1.1, 'metal', BR);
  aviso(F, 5.7, 6.1, 3.08, 3.24, 1.08, '10-18', { fondo: NEG, tinta: BL });

  // ---------- Bank signs ----------
  caja(1.1, 2.7, 4.72, 5.65, 0.02, 0.25, 'liso', AZ);
  caja(3.15, 10.05, 4.72, 5.65, -0.06, 0, 'liso', AZ);
  caja(10.4, 12.5, 4.72, 5.65, -0.04, 0.2, 'liso', AZ);
  aviso(F, 4.45, 7.65, 4.88, 5.5, -0.07, 'Banco Caja Social', { fondo: AZ, tinta: BL });
  aviso(F, 11.0, 12.3, 5.28, 5.57, -0.05, 'Banco', { fondo: AZ, tinta: BL });
  aviso(F, 11.0, 12.3, 4.98, 5.28, -0.05, 'Caja Social', { fondo: AZ, tinta: BL });
  aviso(F, 10.4, 12.5, 4.72, 4.92, -0.05, 'Cajeros Automáticos', { fondo: ROJO, tinta: BL });
  function logo(cx, cy, r, p) {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5;
      for (let j = 0; j < 3; j++) {
        const q = r * (0.45 + j * 0.27), h = r * (0.11 - j * 0.02);
        const x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q;
        pano(F, x - h, x + h, y - h, y + h, p, 'liso', j === 0 && i % 2 ? 0xe8505a : BL);
      }
    }
  }
  logo(3.95, 5.18, 0.36, -0.075);
  logo(10.72, 5.28, 0.25, -0.055);

  // ---------- ATM bay ----------
  ventana(F, 10.42, 12.48, 2.85, 4.7, 0.2, { vidrio: 0x87938f, marco: NEG });
  for (let i = 1; i < 14; i++) {
    const x = 10.42 + 2.06 * i / 14;
    pano(F, x - 0.01, x + 0.01, 2.93, 4.63, 0.17, 'liso', 0xa9b2ac);
  }
  ventana(F, 10.42, 11.55, 0.04, 2.8, 0.2, { vidrio: 0x2360a0, marco: NEG });
  ventana(F, 11.6, 12.48, 0.5, 2.8, 0.2, { vidrio: 0x7899b3, marco: NEG });
  aviso(F, 10.5, 11.48, 2.24, 2.45, 0.16, 'Cajeros Automáticos', { fondo: ROJO, tinta: BL });
  pano(F, 10.5, 11.48, 0.12, 0.95, 0.165, 'liso', 0x164f96);
  pano(F, 10.5, 11.48, 0.95, 1.1, 0.165, 'liso', 0x6fa3cf);
  pano(F, 11.68, 12.4, 0.58, 1.15, 0.165, 'liso', 0x2a69ad);
  pano(F, 10.75, 11.15, 1.45, 1.85, 0.16, 'liso', 0x3d94e6);
  pano(F, 10.8, 11.1, 1.6, 1.67, 0.155, 'liso', BL);
  pano(F, 11.25, 11.45, 1.93, 2.15, 0.16, 'liso', 0x3d94e6);
  caja(11.42, 11.46, 1.0, 1.35, 0.08, 0.2, 'metal', 0xb8bcc0);

  // ---------- Water tank ----------
  caja(10.8, 12.2, 5.9, 7.3, 2.4, 3.8, 'concreto', 0xa5a49e);
  caja(11.75, 12.25, 7.3, 7.55, 2.5, 3.1, 'concreto', 0x77756f);
  const tx = 11.35, tz = 3.05;
  function anillo(r0, y0, r1, y1, col) {
    for (let i = 0; i < 14; i++) {
      const a = i * Math.PI / 7, b = (i + 1) * Math.PI / 7;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)], [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
        [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)], [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  }
  anillo(0.45, 7.3, 0.56, 8.45, 0x1c1e20);
  anillo(0.61, 8.45, 0.61, 8.57, 0x2a2c2e);
  anillo(0.56, 8.45, 0.61, 8.45, 0x1c1e20);
  anillo(0.61, 8.57, 0.12, 8.75, 0x242628);
  techo(tx - 0.12, tx + 0.12, tz - 0.12, tz + 0.12, 8.75, 'liso', 0x242628);

  // ---------- KON FOOD: volumes ----------
  caja(12.8, 17.4, 0, 6.2, 0, 6.5, 'ladrillo', GRIS);
  caja(17.4, 19.8, 0, 6.2, 2.22, 6.5, 'liso', ROJO);
  techo(12.9, 17.3, 0.2, 6.4, 6.22, 'concreto', 0x6f6d69);
  techo(17.4, 19.7, 2.3, 6.4, 6.22, 'concreto', 0x6f6d69);
  // vertical timber slats
  caja(12.8, 13.75, 0, 0.5, -0.12, 0, 'liso', 0x2b2422);
  caja(12.8, 13.75, 0.5, 6.35, -0.06, 0, 'liso', MADO);
  for (let i = 0; i < 9; i++) caja(12.82 + i * 0.104, 12.885 + i * 0.104, 0.5, 6.3, -0.13, -0.06, 'liso', MAD);
  caja(12.8, 16.3, 6.32, 6.42, -0.17, 0.2, 'metal', 0x2d2625);
  // horizontal timber above the window
  caja(13.75, 16.3, 5.7, 6.32, -0.08, 0, 'liso', MADO);
  for (let i = 0; i < 6; i++) caja(13.75, 16.3, 5.72 + i * 0.1, 5.78 + i * 0.1, -0.15, -0.08, 'liso', MAD);
  ventana(F, 13.8, 16.25, 4.2, 5.7, 0, { vidrio: 0x3b4648, marco: NEG, nx: 3 });
  caja(13.75, 17.4, 4.08, 4.2, -0.1, 0, 'metal', NEG);
  caja(16.3, 17.4, 6.2, 6.3, -0.03, 0.2, 'metal', 0x55534b);
  caja(17.28, 17.4, 0, 6.2, -0.05, 0, 'liso', ROJO);

  // KON FOOD sign with noodle bowl
  caja(14.7, 16.3, 1.85, 4.0, -0.09, 0, 'liso', 0xcf2a2c);
  const q = (a, b, c, d, col, z) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([14.98, 2.35], [16.02, 2.35], [16.2, 3.25], [14.8, 3.25], BL, -0.1);
  q([15.05, 2.4], [15.95, 2.4], [16.08, 3.1], [14.92, 3.1], 0xcf2a2c, -0.11);
  aviso(F, 15.06, 15.94, 2.45, 2.92, -0.12, 'KON', { fondo: 0xcf2a2c, tinta: BL });
  caja(14.92, 16.42, 1.9, 2.37, -0.14, 0, 'liso', 0xcf2a2c);
  aviso(F, 14.92, 16.42, 1.9, 2.37, -0.15, 'FOOD', { fondo: 0xcf2a2c, tinta: BL });
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * i / 7, b = Math.PI * (i + 1) / 7;
    for (let k = 0; k < 2; k++) {
      const r = 0.5 - k * 0.2, t = r - 0.07;
      q([15.45 + r * Math.cos(a), 3.25 + 0.7 * r * Math.sin(a)], [15.45 + r * Math.cos(b), 3.25 + 0.7 * r * Math.sin(b)],
        [15.45 + t * Math.cos(b), 3.25 + 0.7 * t * Math.sin(b)], [15.45 + t * Math.cos(a), 3.25 + 0.7 * t * Math.sin(a)], BL, -0.1);
    }
  }
  q([15.5, 3.4], [15.56, 3.4], [15.85, 3.93], [15.79, 3.93], BL, -0.105);
  q([15.65, 3.35], [15.71, 3.35], [16.12, 3.83], [16.06, 3.83], BL, -0.105);

  // ---------- Chamfered corner (s along the diagonal, o outwards) ----------
  const P = (s, y, o) => [17.4 + 0.7338 * s + 0.6794 * o, y, 0.6794 * s - 0.7338 * o];
  const L = 3.27;
  function dp(s0, s1, y0, y1, o, mat, col) {
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
  }
  function db(s0, s1, y0, y1, o0, o1, mat, col) {
    dp(s0, s1, y0, y1, o1, mat, col);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), mat, col);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), mat, col);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), mat, col);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), mat, col);
  }
  const a = 0.37, b = 2.84, m = (a + b) / 2;
  dp(a, b, 0, 6.2, -0.4, 'liso', ROJO);
  // corner roof and entrance threshold
  cuad([17.4, 6.3, 2.22], P(0, 6.3, -0.02), P(L / 2, 6.3, -0.02), P(L, 6.3, -0.02), 'concreto', 0x6f6d69);
  db(0.05, L - 0.05, 0, 0.12, -0.4, -0.04, 'concreto', 0x8d8d8a);
  // ground floor: black shopfront
  db(a + 0.08, b - 0.08, 0.12, 3.25, -0.4, -0.3, 'metal', NEG);
  for (let i = 0; i < 4; i++) {
    const w = (b - a - 0.3) / 4, s = a + 0.15 + i * w;
    dp(s + 0.06, s + w - 0.06, 0.75, 2.5, -0.285, 'vidrio', 0x3e4a50);
    dp(s + 0.06, s + w - 0.06, 2.62, 3.12, -0.285, 'vidrio', 0x3e4a50);
    dp(s + 0.1, s + w - 0.1, 0.25, 0.65, -0.285, 'liso', 0x34383d);
  }
  db(m - 0.05, m - 0.02, 1.1, 1.6, -0.3, -0.24, 'metal', 0xb5b8bb);
  // upper window
  db(a + 0.12, b - 0.12, 4.2, 5.55, -0.4, -0.33, 'metal', NEG);
  for (let i = 0; i < 3; i++) {
    const w = (b - a - 0.3) / 3, s = a + 0.15 + i * w;
    dp(s + 0.04, s + w - 0.04, 4.27, 5.48, -0.315, 'vidrio', 0x4c5a60);
  }
  // timber canopy
  db(0.02, L - 0.02, 5.6, 6.3, -0.4, -0.08, 'liso', MADO);
  for (let i = 0; i < 6; i++) db(0.02, L - 0.02, 5.63 + i * 0.11, 5.7 + i * 0.11, -0.09, -0.02, 'liso', MAD);
  // red sign band with raised lettering
  db(0.04, L - 0.04, 3.3, 4.1, -0.4, -0.05, 'liso', 0xd3222b);
  const letras = {
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.35, 0.78, 0.35]],
    B: [[0, 0, 0, 1], [0, 1, 0.85, 0.9], [0.85, 0.9, 0.85, 0.55], [0, 0.5, 0.95, 0.5], [0.95, 0.5, 0.95, 0.05], [0, 0, 0.95, 0.05]],
    R: [[0, 0, 0, 1], [0, 1, 0.95, 0.95], [0.95, 0.95, 0.95, 0.5], [0, 0.45, 0.95, 0.5], [0.4, 0.45, 1, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, 0.5], [0, 0.5, 1, 0.5], [1, 0.5, 1, 0], [1, 0, 0, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    J: [[1, 1, 1, 0], [1, 0, 0, 0], [0, 0, 0, 0.35]]
  };
  const texto = 'LA BRASA ROJA', paso = 0.232, h = 0.36, an = 0.15, g = 0.025;
  for (let i = 0; i < texto.length; i++) {
    const tr = letras[texto[i]];
    if (!tr) continue;
    const s0 = 0.17 + i * paso;
    for (const t of tr) {
      const x0 = s0 + t[0] * an, y0 = 3.52 + t[1] * h, x1 = s0 + t[2] * an, y1 = 3.52 + t[3] * h;
      const l = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / l * g, uy = (y1 - y0) / l * g;
      cuad(P(x0 - ux - uy, y0 - uy + ux, -0.035), P(x1 + ux - uy, y1 + uy + ux, -0.035),
        P(x1 + ux + uy, y1 + uy - ux, -0.035), P(x0 - ux + uy, y0 - uy - ux, -0.035), 'liso', BL);
    }
  }

  // ---------- Right side ----------
  const D = 'der', X = 19.8;
  ventana(D, 3.0, 6.1, 0.5, 3.1, X, { vidrio: 0x3e4a50, marco: NEG, nx: 3, ny: 2 });
  ventana(D, 3.0, 6.1, 4.2, 5.5, X, { vidrio: 0x4c5a60, marco: NEG, nx: 3 });
  caja(19.8, 19.9, 5.65, 6.3, 2.5, 6.5, 'liso', MAD);
  caja(19.8, 19.9, 3.3, 4.05, 2.5, 6.5, 'liso', 0xd3222b);
  // brown gabled volume
  caja(12.8, X, 0, 5.8, 6.5, 14, 'ladrillo', PARDO);
  inclinado(12.8, X, 5.8, 6.5, 7.2, 10.25, 'metal', 0x4a4644);
  inclinado(12.8, X, 7.2, 10.25, 5.8, 14, 'metal', 0x4a4644);
  for (const x of [12.8, X]) cuad([x, 5.8, 6.5], [x, 5.8, 10.25], [x, 5.8, 14], [x, 7.2, 10.25], 'ladrillo', PARDO);
  for (const z of [7.3, 10.9]) {
    ventana(D, z, z + 2.2, 0.8, 2.7, X, { vidrio: 0x56636a, marco: NEG, nx: 2 });
    ventana(D, z, z + 2.2, 3.7, 5.2, X, { vidrio: 0x56636a, marco: NEG, nx: 2 });
  }
  // black clad rear volume
  caja(12.8, X, 0, 5.6, 14, 28.4, 'metal', 0x2c2d30);
  techo(12.9, X - 0.1, 14.1, 28.3, 5.62, 'metal', 0x55565a);
  for (let i = 0; i < 36; i++) pano(D, 14.15 + i * 0.4, 14.21 + i * 0.4, 0, 5.6, X + 0.015, 'metal', 0x45474b);
  for (const z of [16, 20.4, 24.8]) ventana(D, z, z + 1.6, 3.5, 4.9, X + 0.02, { vidrio: 0x66747b, marco: 0x17181a, nx: 2 });
  ventana(D, 17.8, 19.4, 0.05, 2.4, X + 0.02, { vidrio: 0x3a4247, marco: 0x17181a, nx: 2 });

  // ---------- Back ----------
  rejilla(0.8, 12.2, 0.9, 5.3, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 28.4, { vidrio: 0x7d8a8c, marco: 0x4a4d50, nx: 2 });
  }, { margenX: 0.6, margenY: 0.4 });
  ventana('fondo', 14, 15.8, 3.4, 4.8, 28.4, { vidrio: 0x66747b, marco: 0x17181a, nx: 2 });
  ventana('fondo', 17, 18.8, 3.4, 4.8, 28.4, { vidrio: 0x66747b, marco: 0x17181a, nx: 2 });
  pano('fondo', 15.6, 16.6, 0, 2.2, 28.42, 'metal', 0x55585c);
}
