export const medidas = { ancho: 48.7, fondo: 41.0, alto: 12.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OR = 0xc9701f, RO = 0xc8401f, CR = 0xa3242b, RD = 0xb42a26, DK = 0x92191f, PU = 0x74324a, BR = 0xa9461f;
  const GRIS = 0xa9a79f, COL = 0xb4b2ac, OSC = 0x3b3d40, LAMA = 0x8b8e91, VID = 0x2b353b, BLANCO = 0xe9e9e6;
  const Y0 = 2.8, Y1 = 3.95, Y2 = 8.0, YR = 8.2, YT = 8.6, RH = (Y2 - Y1) / 8;

  // Local frame of an oblique wall: s = along it (left to right from outside), d = inward
  const marco = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    const P = (s, y, d) => [ax + ux * s - uz * d, y, az + uz * s + ux * d];
    const Q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
    const H = (s0, s1, y, d0, d1, m, c) => cuad(P(s0, y, d0), P(s1, y, d0), P(s1, y, d1), P(s0, y, d1), m, c);
    const V = (s, y0, y1, d0, d1, m, c) => cuad(P(s, y0, d0), P(s, y0, d1), P(s, y1, d1), P(s, y1, d0), m, c);
    const B = (s0, s1, y0, y1, d0, d1, m, c) => {
      Q(s0, s1, y0, y1, d0, m, c);
      H(s0, s1, y1, d0, d1, m, c); H(s0, s1, y0, d0, d1, m, c);
      V(s0, y0, y1, d0, d1, m, c); V(s1, y0, y1, d0, d1, m, c);
    };
    return { L, P, Q, H, V, B };
  };
  const tri = (a, b, c, m, col) => cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], m, col);

  // Stroke lettering: pairs of digits x,y with the baseline at y = 2
  const G = {
    A: '022842 1434', B: '020838474635053544433202', C: '4738180703123243', D: '02082846442202',
    E: '48080242 0535', F: '480802 0535', G: '47381807031232434525', I: '2228', L: '080242',
    M: '0208254842', N: '02084248', O: '183847433212030718', R: '02083847463505 2542',
    S: '473818070615354443321203', T: '0848 2822', U: '080312324348', V: '082248', Z: '08480242',
    '&': '421728370403122244', '2': '07183847460242', '4': '32380444',
    a: '1636454212031444', b: '08023243453606', c: '4536160503123243', e: '044445361605031242',
    i: '2226 2728', j: '262110 2728', l: '2228', m: '0206364542 2622', n: '0206364542',
    o: '163645433212030516', p: '00063645433202', r: '0206 043646', s: '4616051434433202',
    u: '0603124246', v: '062246'
  };
  const fino = ch => ch === 'I' || ch === 'l' || ch === 'i' || ch === 'j';
  const texto = (F, str, s0, s1, y, h, d, col, t) => {
    let tot = 0;
    for (const ch of str) tot += fino(ch) ? 2.4 : (ch === ' ' ? 3 : 5.4);
    const k = (s1 - s0) / tot, v = h / 6;
    let x = s0;
    for (const ch of str) {
      const g = G[ch], off = fino(ch) ? -1.3 : 0.4;
      if (g) for (const tr of g.split(' ')) {
        for (let i = 0; i + 3 < tr.length; i += 2) {
          const xa = x + (Number(tr[i]) + off) * k, ya = y + (Number(tr[i + 1]) - 2) * v;
          const xb = x + (Number(tr[i + 2]) + off) * k, yb = y + (Number(tr[i + 3]) - 2) * v;
          const l = Math.hypot(xb - xa, yb - ya);
          if (l < 0.001) continue;
          const ex = (xb - xa) / l * t / 2, ey = (yb - ya) / l * t / 2;
          cuad(F.P(xa - ex + ey, ya - ey - ex, d), F.P(xb + ex + ey, yb + ey - ex, d),
               F.P(xb + ex - ey, yb + ey + ex, d), F.P(xa - ex - ey, ya - ey + ex, d), 'liso', col);
        }
      }
      x += fino(ch) ? 2.4 * k : (ch === ' ' ? 3 * k : 5.4 * k);
    }
  };

  // ---------- Massing: core and roof ----------
  caja(3, 20, 0, 8.1, 9.5, 38, 'concreto', GRIS);
  caja(20, 27, 0, 8.1, 12.5, 32, 'concreto', GRIS);
  caja(27, 46, 0, 8.1, 20.5, 40, 'concreto', GRIS);
  const zf = x => 0.761 + 0.3968 * (x - 5.121);
  const R = (x, z) => [x, YR, z], TC = 0x77797a;
  cuad(R(0.05, 2.1), R(4.45, 2.95), R(4.45, 38.9), R(1.35, 38.9), 'concreto', TC);
  cuad(R(4.45, 2.95), R(5.121, 0.761), R(13, zf(13)), R(13, 38.9), 'concreto', TC);
  tri(R(4.45, 2.95), R(13, 38.9), R(4.45, 38.9), 'concreto', TC);
  cuad(R(13, zf(13)), R(20, zf(20)), R(20, 40.9), R(13, 40.9), 'concreto', TC);
  tri(R(20, 34.95), R(20.3, 40.9), R(20, 40.9), 'concreto', TC);
  cuad(R(20, zf(20)), R(26.8, zf(26.8)), R(26.8, 32.9), R(20, 32.9), 'concreto', TC);
  tri(R(20, 34.95), R(20, 32.9), R(21.55, 32.9), 'concreto', TC);
  tri(R(25.15, 32.9), R(26.8, 32.9), R(26.8, 34.95), 'concreto', TC);
  cuad(R(26.8, zf(26.8)), R(46.5, zf(46.5)), R(46.5, 40.9), R(27.1, 40.9), 'concreto', TC);
  tri(R(26.8, zf(26.8)), R(26.8, 34.95), R(27.1, 40.9), 'concreto', TC);
  tri(R(46.5, zf(46.5)), R(48.25, 17.87), R(46.5, 40.9), 'concreto', TC);
  // Low pitched metal roofs behind the parapet
  for (const [x0, x1, z0, z1] of [[3, 19, 10, 37], [28, 45, 20.5, 39]]) {
    const zm = (z0 + z1) / 2;
    inclinado(x0, x1, YR, z0, 9.3, zm, 'metal', 0x6d7276);
    inclinado(x0, x1, YR, z1, 9.3, zm, 'metal', 0x6d7276);
    for (const x of [x0, x1]) tri([x, YR, z0], [x, 9.3, zm], [x, YR, z1], 'liso', 0x8a8c8c);
  }

  // ---------- Facade systems ----------
  const COLS = {
    A: [OR, RO, PU, RD, RD], B: [RO, CR, RD, OR, OR], C: [BR, CR, CR, RO, RO], D: [DK, CR, RO, OR, OR],
    M: [RO, CR, RD, RO, RO]
  };
  const columna = (F, s0, s1, w, tipo, filas) => {
    const yb = Y2 - filas * RH;
    F.Q(s0, s1, yb, Y2, w, 'liso', 0x4a2220);
    for (let r = 0; r < filas; r++) {
      const y1 = Y2 - r * RH;
      F.Q(s0 + 0.012, s1 - 0.012, y1 - RH + 0.014, y1 - 0.014, w - 0.03, 'liso', COLS[tipo][r >> 1]);
    }
  };
  const persiana = (F, s0, s1, w) => {
    const m = (s0 + s1) / 2, b = w + 0.5, g = b - 0.03;
    F.Q(s0, s1, Y1, Y2, b, 'vidrio', VID);
    F.V(s0, Y1, Y2, w, b, 'liso', OSC); F.V(s1, Y1, Y2, w, b, 'liso', OSC);
    F.H(s0, s1, Y1, w, b, 'liso', OSC); F.H(s0, s1, Y2, w, b, 'liso', OSC);
    // Gable structure seen behind the slats
    cuad(F.P(s0, 6.75, g), F.P(m - 0.6, 6.8, g), F.P(m - 0.15, 7.75, g), F.P(s0, 7.15, g), 'liso', 0xaeb2b5);
    cuad(F.P(s1, 6.75, g), F.P(m + 0.6, 6.8, g), F.P(m + 0.15, 7.75, g), F.P(s1, 7.15, g), 'liso', 0xaeb2b5);
    F.Q(m - 0.15, m + 0.15, 6.8, Y2, g - 0.02, 'liso', 0x303336);
    const n = 25, p = (Y2 - Y1) / n;
    for (let i = 0; i < n; i++) {
      const y = Y1 + i * p + 0.02;
      cuad(F.P(s0, y, w), F.P(s1, y, w), F.P(s1, y + 0.1, w + 0.08), F.P(s0, y + 0.1, w + 0.08), 'metal', LAMA);
    }
    for (const s of [s0 + 0.03, s1 - 0.03]) F.Q(s - 0.03, s + 0.03, Y1, Y2, w - 0.02, 'metal', 0x55585b);
  };
  const ritmo = (F, s0, s1, w, tramos) => {
    let u = 0;
    for (const t of tramos) u += t === 'L' ? 1.9 : t.length;
    const c = (s1 - s0) / u;
    let s = s0;
    for (const t of tramos) {
      if (t === 'L') { persiana(F, s, s + 1.9 * c, w); s += 1.9 * c; }
      else for (const k of t) { columna(F, s, s + c, w, k, 8); s += c; }
    }
  };
  const remate = (F, s0, s1, w) => {
    F.Q(s0, s1, Y2, YR, w - 0.02, 'metal', 0x7b8088);
    F.B(s0, s1, YR, YT, w - 0.03, w + 0.5, 'metal', OSC);
  };
  const vitrina = (F, s0, s1, y0, y1, d, n) => {
    F.Q(s0, s1, y0, y1, d, 'vidrio', VID);
    const e = d - 0.04, c = 0x6b6e70;
    F.Q(s0, s1, y0, y0 + 0.08, e, 'metal', c); F.Q(s0, s1, y1 - 0.08, y1, e, 'metal', c);
    for (let i = 0; i <= n; i++) {
      const s = s0 + 0.035 + (s1 - s0 - 0.07) * i / n;
      F.Q(s - 0.035, s + 0.035, y0, y1, e, 'metal', c);
    }
  };

  // ---------- Main facade (oblique) ----------
  const F = marco(5.1, 0, 48.7, 17.3), W = 0.7, S0 = 0.3, S1 = 46.7;
  const c0 = (S1 - S0) / 29.5;
  ritmo(F, S0, S1, W, ['ABCD', 'L', 'AMD', 'L', 'AMD', 'L', 'AMD', 'L', 'AMD', 'L', 'ABCD']);
  F.Q(S0, S1, Y0, Y1, W, 'concreto', 0x9b988a);
  // The corner column of panels runs down over the sign band
  for (let r = 8; r < 10; r++) {
    const y1 = Y2 - r * RH;
    F.Q(S0 + 0.012, S0 + c0 - 0.012, Math.max(Y0, y1 - RH + 0.014), y1 - 0.014, W - 0.03, 'liso', RD);
  }
  F.B(S0 + c0, S1, 3.9, 3.97, W - 0.12, W, 'metal', 0x8d9092);

  // Eaves: tilted slatted canopy with ribs
  F.Q(S0, S1, Y2, YR, W - 0.03, 'metal', 0x7b8088);
  const EA = 0.1, EB = 46.85;
  cuad(F.P(EA, YT, 0.02), F.P(EB, YT, 0.02), F.P(S1, YR, 1.4), F.P(S0, YR, 1.4), 'metal', OSC);
  cuad(F.P(EA, 8.5, 0.02), F.P(EB, 8.5, 0.02), F.P(S1, YR, W), F.P(S0, YR, W), 'metal', 0x2f3133);
  F.Q(EA, EB, 8.5, YT, 0.02, 'metal', 0x4a4d50);
  cuad(F.P(EA, 8.5, 0.02), F.P(S0, YR, W), F.P(S0, YR, 1.4), F.P(EA, YT, 0.02), 'metal', OSC);
  cuad(F.P(EB, 8.5, 0.02), F.P(S1, YR, W), F.P(S1, YR, 1.4), F.P(EB, YT, 0.02), 'metal', OSC);
  for (let i = 1; i < 6; i++) {
    const d = 0.02 + i * 0.11, y = 8.5 - 0.3 * (d - 0.02) / 0.68;
    F.Q(S0, S1, y - 0.05, y + 0.01, d, 'metal', 0x6a6d70);
  }
  for (let i = 0; i <= 29; i++) {
    const s = 0.35 + i * 1.58;
    F.B(s - 0.03, s + 0.03, 8.52, 8.76, 0.03, 0.3, 'metal', 0x33363a);
  }
  // Floodlights on slanted poles
  for (let i = 0; i < 10; i++) {
    const s = 3.2 + i * 4.5, q = (i % 3 - 1) * 0.35;
    cuad(F.P(s - 0.04, 8.25, 1.2), F.P(s + 0.04, 8.25, 1.2), F.P(s + q + 0.04, 9.8, 0.2), F.P(s + q - 0.04, 9.8, 0.2), 'metal', OSC);
    cuad(F.P(s, 8.21, 1.2), F.P(s, 8.31, 1.2), F.P(s + q, 9.84, 0.2), F.P(s + q, 9.74, 0.2), 'metal', OSC);
    F.B(s + q - 0.27, s + q + 0.27, 9.74, 9.88, 0.03, 0.35, 'metal', 0x4b4e50);
  }

  // ---------- Recessed ground floor, arcade ----------
  const D = 2.7, bay = 3.73, e = k => 1.6 + bay * k;
  const J = marco(0.15, 4.6, 7.8, 4.0);
  cuad(F.P(S0, Y0, W), F.P(S1, Y0, W), F.P(47.35, Y0, D), F.P(4, Y0, D), 'liso', 0x8f8e89);
  cuad([0.05, Y0, 2.1], [4.45, Y0, 2.95], [7.8, Y0, 4.0], [0.15, Y0, 4.6], 'liso', 0x8f8e89);
  tri([4.45, Y0, 2.95], F.P(S0, Y0, W), [7.8, Y0, 4.0], 'liso', 0x8f8e89);
  cuad(F.P(S0, 0.08, W), F.P(S1, 0.08, W), F.P(47.35, 0.08, D), F.P(4, 0.08, D), 'liso', 0x9a8f86);
  F.Q(S0, S1, 0, 0.08, W, 'concreto', 0x8a857c);
  F.Q(4, 47.35, 0, 0.2, D - 0.05, 'concreto', 0x77746e);
  for (let k = 0; k < 12; k++) {
    const a = k === 0 ? 4 : e(k), b = k === 11 ? 47.35 : e(k + 1);
    vitrina(F, a, b, 0.2, Y0, D, k === 0 ? 1 : 4);
    if (k > 0) F.Q(a - 0.18, a + 0.18, 0, Y0, D - 0.07, 'liso', 0x989690);
    if (k > 0) F.Q(a + 1.86, a + 1.98, 1.0, 1.35, D - 0.08, 'metal', 0xb9bcbd);
  }
  F.Q(e(2) - 1.3, e(2) - 0.2, 0, Y0, D - 0.08, 'liso', 0x8b8984);
  // Window graphics
  for (const k of [4, 5]) F.Q(e(k) + 0.2, e(k + 1) - 0.2, 1.05, 1.2, D - 0.06, 'liso', 0xd19a27);
  F.Q(e(5) + 1.2, e(5) + 1.95, 1.6, 2.3, D - 0.07, 'liso', 0xa82a35);
  F.Q(e(5) + 1.2, e(5) + 1.95, 0.4, 1.0, D - 0.07, 'liso', 0x8a4a86);
  F.Q(e(7) + 0.3, e(7) + 1.55, 0.35, 2.2, D - 0.07, 'liso', 0x8c8e8e);
  F.Q(e(7) + 0.35, e(7) + 1.5, 0.4, 0.8, D - 0.08, 'liso', 0xd9d9d5);
  F.Q(e(7) + 0.7, e(7) + 1.2, 0.95, 1.9, D - 0.08, 'liso', 0x2c2c2d);
  F.Q(e(8) + 1.5, e(8) + 2.2, 1.35, 1.85, D - 0.07, 'liso', 0xd8c9c5);
  F.Q(e(8) + 1.55, e(8) + 2.15, 1.65, 1.8, D - 0.08, 'liso', 0xb23a34);

  const redonda = (x, z, r) => {
    for (let i = 0; i < 10; i++) {
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      const xa = x + r * Math.cos(a), za = z + r * Math.sin(a), xb = x + r * Math.cos(b), zb = z + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, Y0, zb], [xa, Y0, za], 'liso', COL);
    }
  };
  for (let k = 0; k <= 12; k++) { const p = F.P(e(k), 0, 1.15); redonda(p[0], p[2], 0.32); }
  redonda(0.75, 2.75, 0.3);
  redonda(3.9, 3.4, 0.3);

  // ---------- Signs ----------
  const SD = 0.45, SG = 0.435, ST = 0.415;
  const letrero = (a, b, borde, fondo, m) => {
    F.B(a + 0.03, b - 0.03, Y0, 3.87, SD, W, 'liso', borde);
    F.Q(a + 0.03 + m, b - 0.03 - m, Y0 + m, 3.87 - m, SG, 'liso', fondo);
  };
  // El Chocolo
  let a = S0 + c0;
  letrero(a, e(1), BLANCO, 0xdb8a3c, 0.1);
  texto(F, 'EL CHOCOLO', a + 1.0, e(1) - 0.2, 3.1, 0.48, ST, 0xf6f1e6, 0.085);
  F.Q(a + 0.42, a + 0.7, 3.1, 3.7, ST, 'liso', 0xe8c73a);
  F.Q(a + 0.3, a + 0.82, 3.58, 3.66, ST - 0.01, 'liso', 0xd9b66a);
  cuad(F.P(a + 0.2, 3.0, ST - 0.01), F.P(a + 0.55, 2.95, ST - 0.01), F.P(a + 0.45, 3.2, ST - 0.01), F.P(a + 0.16, 3.5, ST - 0.01), 'liso', 0x3d8a3a);
  cuad(F.P(a + 0.55, 2.95, ST - 0.01), F.P(a + 0.9, 3.0, ST - 0.01), F.P(a + 0.94, 3.45, ST - 0.01), F.P(a + 0.66, 3.2, ST - 0.01), 'liso', 0x3d8a3a);
  // Glamour
  a = e(1);
  letrero(a, e(2), BLANCO, 0x17181c, 0.09);
  texto(F, 'Glamour', a + 1.05, a + 3.2, 3.24, 0.42, ST, 0xf2f2f2, 0.045);
  texto(F, 'EN BELLEZA', a + 1.5, a + 2.8, 3.0, 0.1, ST, 0xd8d8d8, 0.018);
  F.Q(a + 0.38, a + 0.62, 3.06, 3.42, ST, 'liso', 0xe6e6e6);
  texto(F, 'IN', a + 0.4, a + 0.6, 3.1, 0.26, ST - 0.015, 0x17181c, 0.035);
  texto(F, 'SALON', a + 0.18, a + 0.72, 3.5, 0.14, ST, 0xe6e6e6, 0.025);
  // Adolfo Leguizamo
  a = e(2);
  letrero(a, e(3), 0xc9cac8, 0xe4e5e2, 0.04);
  texto(F, 'ADOLFO LEGUIZAMO', a + 1.15, a + 2.9, 3.4, 0.24, ST, 0x25272a, 0.035);
  F.Q(a + 1.2, a + 2.6, 3.24, 3.27, ST, 'liso', 0x8a8c8c);
  F.Q(a + 1.6, a + 2.5, 3.05, 3.09, ST, 'liso', 0x5a5c5c);
  for (const [xa, ya, xb, yb] of [[0.4, 3.05, 0.65, 3.7], [0.65, 3.7, 0.85, 3.05], [0.4, 3.05, 0.85, 3.05], [0.6, 3.1, 0.65, 3.7]])
    cuad(F.P(a + xa, ya, ST), F.P(a + xa + 0.04, ya + 0.02, ST), F.P(a + xb + 0.04, yb + 0.02, ST), F.P(a + xb, yb, ST), 'liso', 0x9bb13c);
  F.Q(a + 3.1, a + 3.5, 2.9, 3.65, ST, 'liso', 0x5f8a3a);
  F.Q(a + 3.2, a + 3.38, 3.28, 3.6, ST - 0.015, 'liso', 0xd6b79c);
  // Cascabel
  a = e(3);
  letrero(a, e(4), 0xd5d8d2, 0x2b7f62, 0.07);
  for (let i = 0; i < 12; i++) F.Q(a + 0.2 + i * 0.28, a + 0.32 + i * 0.28, i % 2 ? 2.92 : 3.64, i % 2 ? 3.0 : 3.74, ST, 'liso', i % 3 ? 0x63b04a : 0x2f9fae);
  texto(F, 'CASCABEL', a + 0.45, a + 3.3, 3.1, 0.45, ST, 0xd9652f, 0.07);
  // La Rebaja Plus (two bays)
  a = e(4);
  letrero(a, e(6), 0xb9242a, 0xf0eee8, 0.07);
  for (let i = 0; i < 14; i++) {
    const s = i < 7 ? a + 0.12 + i * 0.36 : a + 4.85 + (i - 7) * 0.36;
    cuad(F.P(s, 2.88, ST), F.P(s + 0.22, 2.88, ST), F.P(s + 0.42, 3.79, ST), F.P(s + 0.2, 3.79, ST), 'liso', i % 2 ? 0xe0a728 : 0xb9242a);
  }
  texto(F, 'la rebaja', a + 2.85, a + 4.75, 3.4, 0.3, ST - 0.015, 0xb51f2a, 0.055);
  texto(F, 'plus', a + 3.5, a + 4.7, 3.03, 0.3, ST - 0.015, 0x3a2226, 0.05);
  // Envia
  a = e(6);
  letrero(a, e(7), BLANCO, 0xb5202c, 0.06);
  texto(F, 'envia', a + 1.45, a + 3.35, 3.28, 0.5, ST, 0xf7f7f7, 0.1);
  F.Q(a + 1.5, a + 3.3, 3.03, 3.09, ST, 'liso', 0xeadcdc);
  cuad(F.P(a + 0.4, 3.35, ST), F.P(a + 0.62, 3.15, ST), F.P(a + 1.3, 3.65, ST), F.P(a + 0.64, 3.3, ST), 'liso', 0xf7f7f7);
  texto(F, 'e', a + 0.3, a + 0.8, 3.1, 0.7, ST, 0xf0dede, 0.05);
  // Two bays without a sign: concrete beam and high windows
  F.B(e(7), e(8) - 0.02, Y0, 3.72, 0.55, W, 'concreto', 0x9d9a8a);
  F.B(e(8), e(9) - 0.02, Y0, 3.42, 0.55, W, 'concreto', 0x9d9a8a);
  F.Q(e(8) + 0.2, e(8) + 1.7, 3.46, 3.84, W - 0.03, 'vidrio', 0x20272b);
  F.Q(e(8) + 1.75, e(9) - 0.1, 3.46, 3.86, W - 0.03, 'concreto', 0x9d9a8a);
  // Bancolombia
  a = e(9);
  letrero(a, e(10), BLANCO, 0x1c1d1f, 0.1);
  texto(F, 'Bancolombia', a + 1.0, a + 3.45, 3.22, 0.34, ST, 0xf5f5f5, 0.055);
  for (let i = 0; i < 3; i++) F.Q(a + 0.42 + (i % 2) * 0.05, a + 0.85, 3.2 + i * 0.13, 3.27 + i * 0.13, ST, 'liso', 0xf5f5f5);
  F.Q(a + 0.13, e(10) - 0.13, 2.9, 2.95, ST, 'liso', 0xe3bd2c);
  // R&M Veterinaria (two bays)
  a = e(10);
  letrero(a, S1, 0xcfcfcb, 0xeeeeea, 0.05);
  F.Q(a + 0.15, a + 1.55, 3.05, 3.76, ST, 'liso', 0x1f1f21);
  texto(F, 'R&M', a + 0.25, a + 1.5, 3.17, 0.46, ST - 0.015, 0xd8443c, 0.09);
  texto(F, 'VETERINARIA', a + 1.75, a + 4.2, 3.38, 0.36, ST, 0x232325, 0.07);
  F.Q(a + 1.8, a + 4.1, 3.16, 3.21, ST, 'liso', 0x55565a);
  F.Q(a + 2.5, a + 3.8, 3.0, 3.04, ST, 'liso', 0x55565a);
  F.Q(a + 4.4, a + 4.72, 2.98, 3.6, ST, 'liso', 0x8b8f9c);
  F.Q(a + 4.75, a + 5.05, 2.98, 3.45, ST, 'liso', 0xb59a80);
  F.Q(a + 5.3, S1 - 0.15, 2.95, 3.75, ST, 'liso', 0xc93a35);
  texto(F, 'URGENCIAS', a + 5.38, a + 6.7, 3.42, 0.22, ST - 0.015, 0xf5f5f5, 0.04);
  texto(F, '24', a + 6.75, S1 - 0.2, 3.2, 0.4, ST - 0.015, 0xf5f5f5, 0.05);
  F.Q(a + 5.4, a + 6.6, 3.05, 3.28, ST - 0.015, 'liso', 0xf0e6e4);

  // ---------- Left corner: clad side faces ----------
  const N = marco(0.05, 2.1, 4.45, 2.95), K = marco(4.45, 2.95, 5.121, 0.761);
  for (let i = 0; i < 3; i++) columna(N, N.L * i / 3, N.L * (i + 1) / 3, 0, 'ABA'[i], 10);
  columna(K, 0, K.L, 0, 'A', 10);
  N.Q(0, N.L, Y0, Y0 + 0.16, 0, 'liso', RD);
  K.Q(0, K.L, Y0, Y0 + 0.16, 0, 'liso', RD);
  remate(N, 0, N.L, 0.03);
  remate(K, 0, K.L, 0.03);
  J.Q(0, J.L, 0, 0.2, -0.02, 'concreto', 0x77746e);
  vitrina(J, 0, J.L, 0.2, Y0, 0, 6);

  // ---------- Left side ----------
  const I = marco(1.35, 38.9, 0.05, 2.1), IG = I.L - 2.5;
  I.Q(0, I.L, Y0, Y1, 0, 'concreto', 0x9b988a);
  I.Q(0, IG, 0, Y0, 0, 'concreto', GRIS);
  ritmo(I, 0, I.L, 0.01, ['DCBA', 'L', 'DMA', 'L', 'DMA', 'L', 'DCBA']);
  remate(I, 0, I.L, 0.03);
  for (let i = 0; i < 8; i++) vitrina(I, 0.7 + i * 4.2, 3.9 + i * 4.2, 0.3, 2.65, -0.005, 3);

  // ---------- Right side ----------
  const E = marco(48.25, 17.87, 46.5, 40.9);
  E.Q(0, E.L, Y0, Y1, 0, 'concreto', 0x9b988a);
  E.Q(2.1, E.L, 0, Y0, 0, 'concreto', GRIS);
  ritmo(E, 0, E.L, 0, ['AMD', 'L', 'AMD', 'L', 'AMD']);
  remate(E, 0, E.L, 0);
  for (let i = 0; i < 4; i++) vitrina(E, 3.2 + i * 5, 6.6 + i * 5, 0.9, 2.6, -0.02, 3);

  // ---------- Back and rear courtyard ----------
  const atras = [[46.5, 40.9], [27.1, 40.9], [26.8, 34.95], [25.15, 32.9], [21.55, 32.9], [20.0, 34.95], [20.3, 40.9], [13, 40.9], [13, 38.9], [1.35, 38.9]];
  for (let i = 0; i < atras.length - 1; i++) {
    const M = marco(atras[i][0], atras[i][1], atras[i + 1][0], atras[i + 1][1]);
    M.Q(0, M.L, 0, YT, 0, 'concreto', 0xb0aca2);
    M.H(0, M.L, YT, 0, 0.2, 'concreto', 0x8c8a84);
    M.Q(0, M.L, YR, YT, 0.2, 'concreto', 0x9c9992);
  }
  const op = { vidrio: VID, marco: 0x55585b, nx: 2 };
  for (const [x0, x1, z, n] of [[27.1, 46.5, 40.9, 5], [13, 20.3, 40.9, 2], [1.35, 13, 38.9, 3]]) {
    rejilla(x0, x1, 0, YR, n, 2, (p0, p1, q0, q1, i, j) => {
      const m = (p0 + p1) / 2;
      ventana('fondo', m - 1.1, m + 1.1, q0 + 1.2, q0 + 2.8, z, op);
    });
  }
  ventana('fondo', 22.3, 24.4, 1.0, 2.6, 32.9, op);
  ventana('fondo', 22.3, 24.4, 5.2, 6.8, 32.9, op);

  // ---------- Rooftop billboard ----------
  const X = marco(38.5, 25, 41, 19.5);
  X.B(0, X.L, 9.9, 12.9, 0, 0.35, 'metal', 0x2b2d30);
  X.Q(0, X.L, 9.9, 12.9, 0.35, 'metal', 0x45484b);
  X.Q(0.1, X.L - 0.1, 10.0, 12.8, -0.02, 'liso', 0x15171a);
  texto(X, 'OUTDOOR', 2.6, 5.7, 11.4, 0.7, -0.04, 0x43c04a, 0.1);
  texto(X, 'OBRAS', 0.9, 2.4, 11.5, 0.4, -0.04, 0xf0f0f0, 0.06);
  texto(X, 'EN CALLE', 0.9, 2.4, 11.0, 0.3, -0.04, 0xf0f0f0, 0.05);
  X.Q(0.3, 0.75, 11.05, 11.5, -0.04, 'liso', 0x3f7fd0);
  X.Q(0.3, 0.75, 11.5, 11.9, -0.04, 'liso', 0xe88a2c);
  X.B(0, X.L, 9.78, 9.9, -0.5, 0.35, 'metal', 0x5a5d60);
  for (const s of [0.8, 3.0, 5.2]) {
    const p = X.P(s, 0, 0.18);
    caja(p[0] - 0.12, p[0] + 0.12, 8.1, 9.95, p[2] - 0.12, p[2] + 0.12, 'metal', 0x4d5053);
  }
}
