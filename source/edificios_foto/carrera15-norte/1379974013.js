export const medidas = { ancho: 23.7, fondo: 29.2, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8622c, NAR2 = 0xd9551f, GRIS = 0xa3a6a9, GRISC = 0xb9bcbe, PIEDRA = 0x77787a,
        BLANCO = 0xf0f0ee, OSC = 0x24272a, ALU = 0xc3c7ca, VID = 0x2b3338, VERDE = 0x6fb53a;
  // Oblique street front: s = along the facade, d = depth perpendicular to it
  const ux = 0.9644, uz = 0.2645;
  const P = (s, y, d) => [s * ux - d * uz, y, s * uz + d * ux];
  const q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const tr = (s0, s1, a0, a1, b0, b1, d, m, c) => cuad(P(s0, a0, d), P(s1, a1, d), P(s1, b1, d), P(s0, b0, d), m, c);
  const f = (a, b, c, e, d, col) => cuad(P(a[0], a[1], d), P(b[0], b[1], d), P(c[0], c[1], d), P(e[0], e[1], d), 'liso', col);
  const lado = (s, d0, d1, y0, y1, m, c) => cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c);
  const plano = (s0, s1, d0, d1, y0, y1, m, c) => cuad(P(s0, y0, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y0, d1), m, c);
  const ob = (s0, s1, y0, y1, d0, d1, m, c) => {
    q(s0, s1, y0, y1, d0, m, c); q(s0, s1, y0, y1, d1, m, c);
    lado(s0, d0, d1, y0, y1, m, c); lado(s1, d0, d1, y0, y1, m, c);
    plano(s0, s1, d0, d1, y0, y0, m, c); plano(s0, s1, d0, d1, y1, y1, m, c);
  };
  const marco = (s0, s1, y0, y1, g, d0, d1, c) => {
    ob(s0, s1, y0, y0 + g, d0, d1, 'metal', c); ob(s0, s1, y1 - g, y1, d0, d1, 'metal', c);
    ob(s0, s0 + g, y0 + g, y1 - g, d0, d1, 'metal', c); ob(s1 - g, s1, y0 + g, y1 - g, d0, d1, 'metal', c);
  };
  const LET = {
    A: '010101111101101', B: '110101110101110', C: '111100100100111', D: '110101101101110',
    E: '111100110100111', H: '101101111101101', I: '111010010010111', L: '100100100100111',
    M: '101111111101101', N: '110101101101101', O: '111101101101111', P: '111101111100100',
    Q: '111101101111001', R: '110101110101101', S: '111100111001111', T: '111010010010010',
    U: '101101101101111', V: '101101101101010'
  };
  const texto = (t, s0, s1, y0, y1, d, c) => {
    const w = (s1 - s0) / (t.length * 4 - 1), h = (y1 - y0) / 5;
    for (let k = 0; k < t.length; k++) {
      const g = LET[t[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let i = 0;
        while (i < 3) {
          if (g[r * 3 + i] !== '1') { i++; continue; }
          let j = i;
          while (j < 3 && g[r * 3 + j] === '1') j++;
          q(s0 + (k * 4 + i) * w, s0 + (k * 4 + j) * w, y1 - (r + 1) * h, y1 - r * h, d, 'liso', c);
          i = j;
        }
      }
    }
  };
  const aro = (cs, cy, r0, r1, a0, a1, n, d, c) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      f([cs + r0 * Math.cos(a), cy + r0 * Math.sin(a)], [cs + r1 * Math.cos(a), cy + r1 * Math.sin(a)],
        [cs + r1 * Math.cos(b), cy + r1 * Math.sin(b)], [cs + r0 * Math.cos(b), cy + r0 * Math.sin(b)], d, c);
    }
  };

  const SM = 9.6, SF = 18.4, DW = 0.9;
  const T = s => s < SM ? 5.45 + 1.05 * s / SM : 6.5 - 1.1 * (s - SM) / (SF - SM);
  const L = s => T(s) - 0.78;

  // ---------- Orange front wall with real openings ----------
  q(0.25, 1.2, 0, 3.6, DW, 'liso', NAR);
  q(1.2, 5.5, 2.9, 3.6, DW, 'liso', NAR);
  q(5.5, 7.2, 0, 3.6, DW, 'liso', NAR);
  q(7.2, 11.4, 0, 1.1, DW, 'liso', NAR);
  q(7.2, 11.4, 2.95, 3.6, DW, 'liso', NAR);
  q(11.4, SF, 0, 3.6, DW, 'liso', NAR);
  tr(0.25, SM, 3.6, 3.6, T(0.25), T(SM), DW, 'liso', NAR);
  tr(SM, SF, 3.6, 3.6, T(SM), T(SF), DW, 'liso', NAR);

  // ---------- Projecting grey gable fascia ----------
  const D0 = 0.05;
  for (const [a, b] of [[0.05, SM], [SM, SF]]) {
    const a2 = Math.max(a, 0.25);
    tr(a, b, L(a), L(b), T(a), T(b), D0, 'metal', GRIS);
    cuad(P(a, L(a), D0), P(b, L(b), D0), P(b, L(b), DW), P(a2, L(a2), DW), 'liso', 0x8b8e91);
    cuad(P(a, T(a), D0), P(b, T(b), D0), P(b, T(b), DW), P(a2, T(a2), DW), 'metal', GRISC);
    tr(a, b, T(a) - 0.07, T(b) - 0.07, T(a), T(b), D0 - 0.02, 'metal', 0xdadcdd);
  }
  // end boxes that drop down
  tr(0.05, 1.3, 3.55, 3.55, L(0.05), L(1.3), D0, 'metal', GRIS);
  lado(1.3, D0, DW, 3.55, L(1.3), 'metal', 0x94979a);
  cuad(P(0.05, 3.55, D0), P(1.3, 3.55, D0), P(1.3, 3.55, DW), P(0.25, 3.55, DW), 'liso', 0x8b8e91);
  cuad(P(0.05, 3.55, D0), P(0.25, 3.55, DW), P(0.25, T(0.25), DW), P(0.05, T(0.05), D0), 'metal', GRIS);
  tr(17.6, SF, 3.55, 3.55, L(17.6), L(SF), D0, 'metal', GRIS);
  lado(17.6, D0, DW, 3.55, L(17.6), 'metal', 0x94979a);
  lado(SF, D0, DW, 3.55, T(SF), 'metal', GRIS);
  plano(17.6, SF, D0, DW, 3.55, 3.55, 'liso', 0x8b8e91);
  // peeled paint patches
  f([0.1, 4.0], [0.24, 4.1], [0.3, 4.75], [0.1, 4.6], 0.035, 0xe4e5e4);
  f([18.05, 4.1], [18.36, 4.3], [18.36, 5.05], [18.2, 4.95], 0.035, 0xe4e5e4);

  // ---------- Stone plinth ----------
  const tonos = [0x6d6e70, 0x7d7e80, 0x747577, 0x88898a, 0x66686a];
  const zocalo = (s0, s1) => {
    ob(s0, s1, 0, 0.88, 0.8, DW, 'concreto', PIEDRA);
    ob(s0, s1, 0.88, 0.95, 0.76, DW, 'concreto', 0x929394);
    const n = Math.max(1, Math.round((s1 - s0) / 0.48)), w = (s1 - s0) / n;
    for (let r = 0; r < 4; r++) for (let i = 0; i < n; i++) {
      const o = r % 2 ? 0.1 : 0;
      q(s0 + i * w + o + 0.015, s0 + (i + 1) * w - 0.015, r * 0.22 + 0.015, r * 0.22 + 0.205, 0.785, 'concreto', tonos[(i * 3 + r * 2 + (i * r) % 3) % 5]);
    }
  };
  zocalo(0.25, 1.2);
  zocalo(5.5, 17.05);

  // ---------- Entrance ----------
  const DE = 1.4;
  lado(1.2, DW, DE, 0, 2.9, 'liso', NAR2);
  lado(5.5, DW, DE, 0, 2.9, 'liso', NAR2);
  plano(1.2, 5.5, DW, DE, 2.9, 2.9, 'liso', 0xb84a1e);
  plano(1.2, 5.5, DW, DE, 0.02, 0.02, 'concreto', 0x8d8b86);
  q(1.2, 2.45, 0, 2.9, DE, 'liso', 0xc9432a);
  texto('CREEMOS', 1.35, 2.3, 2.3, 2.5, DE - 0.02, BLANCO);
  q(1.35, 2.3, 1.15, 1.75, DE - 0.02, 'liso', 0xe9b93a);
  q(1.5, 1.8, 1.5, 2.0, DE - 0.03, 'liso', 0x6b3a26);
  q(1.95, 2.2, 1.45, 1.9, DE - 0.03, 'liso', 0x7c4630);
  q(1.2, 2.45, 0, 0.9, DE - 0.02, 'liso', 0x8f2f22);
  q(2.45, 4.55, 0, 2.9, DE, 'vidrio', VID);
  marco(2.45, 3.5, 0.02, 2.88, 0.09, DE - 0.08, DE, ALU);
  marco(3.5, 4.55, 0.02, 2.88, 0.09, DE - 0.08, DE, ALU);
  for (const s of [3.32, 3.62]) ob(s, s + 0.04, 0.9, 1.7, DE - 0.14, DE - 0.07, 'metal', 0xe0e0e0);
  q(2.56, 3.39, 1.1, 1.16, DE - 0.02, 'liso', 0xe2d34a);
  q(3.61, 4.44, 1.1, 1.16, DE - 0.02, 'liso', 0xe2d34a);
  q(4.55, 5.5, 0, 2.9, DE, 'liso', VERDE);
  q(4.55, 5.5, 0, 0.3, DE - 0.02, 'liso', 0x9a9c9c);
  texto('EN', 4.68, 4.95, 2.25, 2.42, DE - 0.02, BLANCO);
  texto('ARA', 4.68, 5.2, 1.95, 2.17, DE - 0.02, BLANCO);
  texto('SI', 4.68, 5.32, 1.2, 1.8, DE - 0.02, BLANCO);
  f([5.15, 1.85], [5.22, 1.85], [5.36, 2.0], [5.27, 2.0], DE - 0.02, BLANCO);
  texto('TODO', 4.66, 5.38, 0.65, 0.85, DE - 0.02, BLANCO);
  // thin canopy
  ob(0.5, 6.0, 3.1, 3.18, 0.3, DW, 'metal', 0x9a7f70);
  ob(0.5, 6.0, 3.18, 3.22, 0.28, 0.36, 'metal', ALU);
  // small notices on the left pillar
  q(0.4, 0.98, 1.75, 2.25, DW - 0.02, 'liso', 0xf08a3c);
  texto('ARA', 0.5, 0.88, 1.95, 2.1, DW - 0.03, BLANCO);
  q(0.4, 0.98, 1.4, 1.68, DW - 0.02, 'liso', 0xf3a566);
  q(0.45, 0.93, 1.05, 1.27, DW - 0.02, 'liso', VERDE);

  // ---------- Display window ----------
  const DV = 1.25;
  lado(7.2, DW, DV, 1.1, 2.95, 'liso', NAR2);
  lado(11.4, DW, DV, 1.1, 2.95, 'liso', NAR2);
  plano(7.2, 11.4, DW, DV, 1.1, 1.1, 'liso', 0xf07a48);
  plano(7.2, 11.4, DW, DV, 2.95, 2.95, 'liso', 0xb84a1e);
  q(7.2, 11.4, 1.1, 2.95, DV, 'vidrio', VID);
  marco(7.2, 11.4, 1.1, 2.95, 0.06, DV - 0.06, DV, 0x33363a);
  const cart = (a, b, y0, y1, c, tipo) => {
    q(a, b, y0, y1, DV - 0.02, 'liso', c);
    const w = b - a, h = y1 - y0;
    if (tipo === 1) {
      q(a + 0.08, b - 0.08, y0 + h * 0.68, y0 + h * 0.8, DV - 0.03, 'liso', BLANCO);
      q(a + 0.14, b - 0.14, y0 + h * 0.5, y0 + h * 0.6, DV - 0.03, 'liso', 0xf2cf3f);
      q(a + 0.2, b - 0.2, y0 + h * 0.12, y0 + h * 0.38, DV - 0.03, 'liso', BLANCO);
    } else {
      const cs = tipo === 0 ? [0xe5482c, 0xf0a52e, 0x7a4a2c, 0xd8342c, 0xe9c23e, 0x5d8f3a]
                            : [0x3a5fa8, 0x8a8f94, 0x5c6268, 0xc9d24a, 0x44484e, 0x9aa0a6];
      for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++)
        q(a + 0.05 + i * w / 2, a + (i + 1) * w / 2 - 0.05, y0 + 0.06 + j * h / 3, y0 + (j + 1) * h / 3 - 0.04, DV - 0.03, 'liso', cs[i * 3 + j]);
    }
  };
  cart(8.1, 8.82, 1.48, 2.5, 0xf4ead8, 0);
  cart(9.1, 9.8, 1.5, 2.52, 0x2456c4, 1);
  cart(10.15, 10.87, 1.5, 2.52, 0xe6e8e6, 2);

  // ---------- Trapezoid louvres ----------
  const persiana = (s0, s1, y0, yl, yr, parte) => {
    tr(s0, s1, y0, y0, yl, yr, 0.88, 'metal', 0x73787d);
    const ym = Math.max(yl, yr);
    for (let y = y0 + 0.07; y < ym - 0.09; y += 0.115) {
      let a = s0, b = s1;
      const lim = s0 + (y + 0.08 - yl) * (s1 - s0) / (yr - yl);
      if (yr > yl) a = Math.max(a, lim); else b = Math.min(b, lim);
      if (b - a < 0.1) continue;
      cuad(P(a, y, 0.81), P(b, y, 0.81), P(b, y + 0.08, 0.87), P(a, y + 0.08, 0.87), 'metal', 0xd5d9dc);
    }
    const g = 0.08, d = 0.79;
    ob(s0, s1, y0 - g, y0, d, DW, 'metal', BLANCO);
    ob(s0 - g, s0, y0 - g, yl + 0.03, d, DW, 'metal', BLANCO);
    ob(s1, s1 + g, y0 - g, yr + 0.03, d, DW, 'metal', BLANCO);
    tr(s0, s1, yl - 0.03, yr - 0.03, yl + 0.06, yr + 0.06, d, 'metal', BLANCO);
    cuad(P(s0, yl + 0.06, d), P(s1, yr + 0.06, d), P(s1, yr + 0.06, DW), P(s0, yl + 0.06, DW), 'metal', BLANCO);
    if (parte) ob(parte - 0.04, parte + 0.04, y0, yl + (yr - yl) * (parte - s0) / (s1 - s0), d, DW, 'metal', BLANCO);
  };
  persiana(2.3, 6.42, 3.65, 4.33, 4.85, 0);
  persiana(9.72, 16.3, 3.65, 5.2, 4.25, 13.0);

  // ---------- ARA logo ----------
  const PI = Math.PI, DL = 0.74;
  ob(6.78, 8.45, 3.98, 4.9, 0.77, DW, 'liso', BLANCO);
  f([8.2, 3.98], [9.1, 3.9], [9.3, 5.5], [8.3, 5.3], 0.77, BLANCO);
  lado(8.45, 0.77, DW, 4.0, 4.9, 'liso', BLANCO);
  const ROJO = 0xcf1f3c;
  for (const c of [7.12, 8.0]) {
    aro(c, 4.52, 0.1, 0.235, 0, 2 * PI, 14, DL, ROJO);
    q(c + 0.12, c + 0.255, 4.285, 4.755, DL - 0.01, 'liso', ROJO);
  }
  q(7.46, 7.595, 4.285, 4.755, DL, 'liso', ROJO);
  aro(7.69, 4.54, 0.1, 0.225, PI * 0.35, PI, 6, DL - 0.01, ROJO);
  q(6.9, 8.35, 4.07, 4.16, DL, 'liso', 0xb3274a);
  // parrot
  f([8.5, 4.35], [8.85, 4.4], [9.24, 5.44], [8.85, 5.2], DL, 0xf3b52c);
  f([8.85, 4.55], [8.98, 4.6], [9.24, 5.44], [9.08, 5.35], DL - 0.01, 0x8bb83c);
  f([8.42, 4.35], [8.72, 4.45], [8.95, 5.0], [8.6, 4.95], DL - 0.01, 0xee7a2b);
  f([8.6, 4.4], [8.85, 4.45], [9.08, 3.98], [8.86, 3.96], DL - 0.01, 0xd9343a);
  f([8.75, 4.45], [8.95, 4.5], [9.16, 4.1], [9.06, 4.0], DL - 0.02, 0x6fae3f);
  aro(8.5, 5.03, 0, 0.2, 0.02, 2 * PI, 12, DL - 0.02, 0xfafafa);
  aro(8.5, 5.03, 0.17, 0.21, 0.4, PI * 1.2, 8, DL - 0.03, 0xb9bdc0);
  f([8.28, 5.0], [8.42, 4.88], [8.46, 5.02], [8.36, 5.1], DL - 0.03, 0x4a4a4a);
  aro(8.52, 5.08, 0, 0.035, 0, 2 * PI, 6, DL - 0.03, 0x222222);

  // ---------- Lamps, notices, service door ----------
  for (const [s, y] of [[5.05, 4.98], [11.95, 5.15], [6.45, 3.38], [14.25, 3.36]]) {
    ob(s, s + 0.2, y, y + 0.12, 0.7, DW, 'metal', OSC);
    q(s + 0.03, s + 0.17, y + 0.02, y + 0.09, 0.69, 'liso', 0xe6e2cf);
  }
  ob(12.4, 13.05, 3.0, 3.3, 0.86, DW, 'liso', 0x3fa33c);
  aro(12.72, 3.18, 0, 0.06, 0, 2 * PI, 8, 0.85, BLANCO);
  f([12.58, 3.05], [12.65, 3.05], [12.86, 3.13], [12.79, 3.13], 0.85, BLANCO);
  f([12.86, 3.05], [12.79, 3.05], [12.58, 3.13], [12.65, 3.13], 0.845, BLANCO);
  q(15.0, 15.88, 1.9, 2.3, DW - 0.02, 'liso', 0xf0907a);
  texto('PROHIBIDO', 15.06, 15.82, 2.13, 2.24, DW - 0.03, BLANCO);
  texto('PARQUEAR', 15.06, 15.82, 1.96, 2.07, DW - 0.03, BLANCO);
  ob(17.05, 17.22, 0, 2.42, 0.74, DW, 'liso', NAR);
  ob(18.24, SF, 0, 2.42, 0.74, DW, 'liso', NAR);
  ob(17.22, 18.24, 2.25, 2.42, 0.74, DW, 'liso', NAR);
  q(17.22, 18.24, 0, 2.25, 0.88, 'metal', 0xb4b9bd);
  marco(17.22, 18.24, 0.02, 2.25, 0.08, 0.82, 0.88, 0xd4d7d9);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 3; j++)
    q(17.36 + i * 0.4, 17.7 + i * 0.4, 0.5 + j * 0.56, 0.98 + j * 0.56, 0.86, 'vidrio', 0x5b666d);
  ob(17.7, 17.76, 0.1, 2.17, 0.83, 0.87, 'metal', 0xd4d7d9);

  // ---------- Left side: corrugated metal, stone base, orange stepped crown ----------
  const Z0 = 0.934, ZF = 29.1;
  const perfil = [[Z0, 5.47], [6.2, 6.3], [19.5, 5.6], [19.5, 5.25], [ZF, 5.25]];
  const H = z => z < 6.2 ? 5.47 + 0.83 * (z - Z0) / (6.2 - Z0) : z < 19.5 ? 6.3 - 0.7 * (z - 6.2) / 13.3 : 5.25;
  for (let i = 0; i < perfil.length - 1; i++) {
    const [a, ha] = perfil[i], [b, hb] = perfil[i + 1];
    if (a === b) { pano('fondo', 0.03, 0.3, hb, ha, a, 'liso', NAR); continue; }
    cuad([0.1, 0, a], [0.1, 0, b], [0.1, hb, b], [0.1, ha, a], 'metal', 0x92979b);
    cuad([0.03, ha - 0.5, a], [0.03, hb - 0.5, b], [0.03, hb, b], [0.03, ha, a], 'liso', NAR);
    cuad([0.03, ha - 0.5, a], [0.03, hb - 0.5, b], [0.1, hb - 0.5, b], [0.1, ha - 0.5, a], 'liso', NAR2);
    cuad([0.3, 4.9, a], [0.3, 4.9, b], [0.3, hb, b], [0.3, ha, a], 'metal', GRIS);
    inclinado(0.02, 0.3, ha, a, hb, b, 'metal', 0xd5d7d8);
  }
  pano('izq', Z0, 1.35, 0, 5.0, 0.025, 'liso', NAR);
  for (let z = 1.6; z < 29; z += 0.42) caja(0.05, 0.1, 0.9, H(z) - 0.5, z, z + 0.12, 'metal', 0xa9aeb2);
  caja(0.03, 0.1, 0, 0.9, 1.35, ZF, 'concreto', PIEDRA);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 46; i++) {
    const z = 1.37 + i * 0.6 + (r % 2 ? 0.08 : 0);
    pano('izq', z, z + 0.5, r * 0.3 + 0.02, r * 0.3 + 0.28, 0.015, 'concreto', tonos[(i * 3 + r * 2 + (i * r) % 3) % 5]);
  }

  // ---------- Main gabled roof ----------
  const A = P(0.25, 0, DW), R = P(SM, 0, DW), B = P(SF, 0, DW);
  const Ab = [0.1, 0, ZF], Bb = [11.39, 0, 28.0], Rb = [5.75, 0, 28.54];
  const mez = (p, r, t, y) => [p[0] + (r[0] - p[0]) * t, y, p[2] + (r[2] - p[2]) * t];
  const YE = 5.18, YR = 6.42, N = 12;
  for (let i = 0; i < N; i++) {
    const t = i / N, v = (i + 1) / N, c = i % 2 ? 0xa4a8aa : 0xacb0b2;
    cuad(mez(A, Ab, t, YE), mez(R, Rb, t, YR), mez(R, Rb, v, YR), mez(A, Ab, v, YE), 'metal', c);
    cuad(mez(R, Rb, t, YR), mez(B, Bb, t, YE), mez(B, Bb, v, YE), mez(R, Rb, v, YR), 'metal', c);
  }
  // back gable and right wall
  cuad([Ab[0], 0, Ab[2]], [Rb[0], 0, Rb[2]], [Rb[0], YR, Rb[2]], [Ab[0], YE, Ab[2]], 'concreto', 0xb5b2aa);
  cuad([Rb[0], 0, Rb[2]], [Bb[0], 0, Bb[2]], [Bb[0], YE, Bb[2]], [Rb[0], YR, Rb[2]], 'concreto', 0xb5b2aa);
  cuad(B, Bb, [Bb[0], YE, Bb[2]], [B[0], YE, B[2]], 'liso', NAR);

  // ---------- Vehicle-access volume (taller, set back) ----------
  const DA = 1.5, E = 24.5, HA = 7.2, HB = 6.3, O0 = 19.15, O1 = 23.75, HO = 3.0, DR = 7;
  q(SF, O0, 0, HA, DA, 'metal', 0x979ca0);
  q(O1, E, 0, HA, DA, 'metal', 0x979ca0);
  q(O0, O1, HO, HA, DA, 'metal', 0x979ca0);
  for (let s = SF + 0.1; s < E - 0.1; s += 0.38) {
    const y0 = (s + 0.08 > O0 && s < O1) ? HO + 0.1 : 0.9;
    ob(s, s + 0.08, y0, HA - 0.6, DA - 0.05, DA, 'metal', 0xb0b5b8);
  }
  ob(SF, E, HA - 0.6, HA, DA - 0.08, DA, 'liso', NAR);
  ob(SF, E, HA, HA + 0.06, DA - 0.1, DA + 0.15, 'metal', 0xdadcdd);
  ob(SF, O0, 0, 0.9, DA - 0.07, DA, 'concreto', PIEDRA);
  ob(O1, E, 0, 0.9, DA - 0.07, DA, 'concreto', PIEDRA);
  ob(O0, O1, HO, HO + 0.12, DA - 0.07, DA + 0.05, 'metal', 0x4b4e51);
  // recessed driveway
  lado(O0, DA, DR, 0, HO, 'liso', 0xb9b8b1);
  lado(O1, DA, DR, 0, HO, 'liso', 0xa9a8a2);
  lado(O0 + 0.03, DA, DR, 0, 0.95, 'concreto', PIEDRA);
  lado(O1 - 0.03, DA, DR, 0, 0.95, 'concreto', PIEDRA);
  plano(O0, O1, DA, DR, HO, HO, 'liso', 0x3a3c3e);
  plano(O0, O1, DA, DR, 0.02, 0.02, 'concreto', 0x6f6e6a);
  q(O0, O1, 0, HO, DR, 'liso', 0x17191b);
  // body
  const F0 = P(SF, 0, DA), F1 = P(E, 0, DA), G1 = [18.7, 0, 27.25], G0 = Bb;
  const y = (p, h) => [p[0], h, p[2]];
  cuad(F0, G0, y(G0, HB), y(F0, HA), 'metal', 0x979ca0);
  cuad(F1, G1, y(G1, HB), y(F1, HA), 'concreto', 0xc9c8c3);
  cuad(G0, G1, y(G1, HB), y(G0, HB), 'concreto', 0xb5b2aa);
  cuad(y(F0, HA), y(F1, HA), y(G1, HB), y(G0, HB), 'metal', 0x9fa3a6);
  // orange band and ribs on the flank visible above the shop roof
  const flanco = (d, h) => P(SF - 0.05, h, d);
  const HD = d => HA - (HA - HB) * (d - DA) / 22.5;
  cuad(flanco(DA, HA - 0.6), flanco(23.7, HD(23.7) - 0.6), flanco(23.7, HD(23.7)), flanco(DA, HA), 'liso', NAR);
  for (let d = 1.9; d < 23.5; d += 0.6)
    cuad(flanco(d, 5.1), flanco(d + 0.12, 5.1), flanco(d + 0.12, HD(d) - 0.6), flanco(d, HD(d) - 0.6), 'metal', 0xb0b5b8);

  // vehicle access sign
  ob(20.3, 22.75, 3.35, 4.45, DA - 0.14, DA, 'liso', NAR);
  q(20.45, 21.95, 3.75, 4.35, DA - 0.155, 'liso', VERDE);
  texto('ACCESO', 20.55, 21.85, 4.1, 4.29, DA - 0.17, BLANCO);
  texto('VEHICULAR', 20.55, 21.85, 3.82, 4.01, DA - 0.17, BLANCO);
  texto('A LA TIENDA', 20.45, 22.05, 3.45, 3.64, DA - 0.16, BLANCO);
  q(22.3, 22.5, 3.85, 4.38, DA - 0.155, 'liso', 0xf2c53a);
  f([22.15, 3.85], [22.4, 3.55], [22.4, 3.68], [22.15, 3.98], DA - 0.16, 0xf2c53a);
  f([22.65, 3.85], [22.4, 3.55], [22.4, 3.68], [22.65, 3.98], DA - 0.16, 0xf2c53a);

  // black flue pipe
  ob(18.52, 18.65, 2.9, 8.3, DA - 0.18, DA - 0.04, 'metal', OSC);
  ob(18.45, 18.72, 8.28, 8.38, DA - 0.25, DA + 0.03, 'metal', OSC);
  ob(18.52, 19.2, 2.85, 2.97, DA - 0.18, DA - 0.04, 'metal', OSC);

  // open steel gate leaf, folded towards the street
  const reja = (d0, d1, y0, y1) => ob(18.46, 18.51, y0, y1, d0, d1, 'metal', 0x5d6164);
  reja(0.15, 0.22, 0, 2.95);
  reja(1.42, 1.5, 0, 2.95);
  for (const h of [0.08, 1.0, 1.95, 2.88]) reja(0.15, 1.5, h, h + 0.07);
  for (let d = 0.36; d < 1.4; d += 0.17) reja(d, d + 0.025, 0.1, 2.9);
}
