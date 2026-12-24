export const medidas = { ancho: 18.2, fondo: 31.8, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xba966c, LAD2 = 0xa9845e, COP = 0x76584a, CON = 0x9c968a, ROOF = 0x77746e;
  const NEG = 0x23252d, AMA = 0xf2c81e, VID = 0x2b343a, LAMA = 0x92969a, MAR = 0x3a3d41, BLA = 0xe8e8e4;

  // ---------- FRONT VOLUME (tall single storey) ----------
  const L = 6.35, R = 18.15, H = 6.6, HP = 6.92;
  const ox0 = 10.8, ox1 = 17.25, oy = 5.35, oz = 1.4;
  caja(L, ox0, 0, H, 0, 11, 'ladrillo', LAD);
  caja(7.3, ox0, 0, H, 11, 14.3, 'ladrillo', LAD);
  caja(L, 7.3, 2.35, H, 11, 14.3, 'ladrillo', LAD);
  cuad([L, 2.34, 11], [7.3, 2.34, 11], [7.3, 2.34, 14.3], [L, 2.34, 14.3], 'concreto', CON);
  caja(ox0, R, 0, H, oz, 14.3, 'ladrillo', LAD);
  caja(ox1, R, 0, H, 0, oz, 'ladrillo', LAD);
  caja(ox0, ox1, oy, H, 0, oz, 'ladrillo', LAD);
  cuad([ox0, oy - 0.01, 0], [ox1, oy - 0.01, 0], [ox1, oy - 0.01, oz], [ox0, oy - 0.01, oz], 'liso', 0xd8d4c8);
  // recessed ceiling lights
  for (let i = 0; i < 4; i++) {
    const x = ox0 + 0.8 + i * 1.6;
    cuad([x, oy - 0.03, 0.6], [x + 0.2, oy - 0.03, 0.6], [x + 0.2, oy - 0.03, 0.8], [x, oy - 0.03, 0.8], 'liso', 0xfff6d8);
  }
  techo(L, R, 0, 14.3, H + 0.02, 'concreto', ROOF);
  // parapets and dark coping
  caja(L, R, H, HP, 0, 0.25, 'ladrillo', LAD);
  caja(L, L + 0.25, H, HP, 0.25, 14.3, 'ladrillo', LAD);
  caja(R - 0.25, R, H, HP, 0.25, 14.3, 'ladrillo', LAD);
  caja(L - 0.05, R + 0.03, HP, HP + 0.08, -0.05, 0.3, 'liso', COP);
  caja(L - 0.05, L + 0.3, HP, HP + 0.08, 0.3, 14.3, 'liso', COP);
  caja(R - 0.3, R + 0.03, HP, HP + 0.08, 0.3, 14.3, 'liso', COP);

  // ---------- ENTRANCE GLAZING ----------
  ventana('frente', ox0, ox1, 2.75, oy, oz, {vidrio: 0x47565b, marco: 0x8b8f90, grosor: 0.05, saliente: 0.05, nx: 6, ny: 1});
  const pw = (ox1 - ox0) / 6;
  for (let i = 0; i < 6; i++) {
    ventana('frente', ox0 + i * pw, ox0 + (i + 1) * pw, 0.05, 2.75, oz,
      {vidrio: 0x3d4a4f, marco: 0x8b8f90, grosor: 0.04, saliente: 0.05});
  }
  // slim steel posts and door pulls
  for (const i of [2, 4]) {
    const x = ox0 + i * pw;
    caja(x - 0.05, x + 0.05, 0, oy, oz - 0.13, oz, 'metal', 0xb4b7b8);
  }
  for (const x of [ox0 + 3 * pw - 0.14, ox0 + 3 * pw + 0.1])
    caja(x, x + 0.04, 0.8, 1.9, oz - 0.12, oz, 'metal', 0xd0d2d3);
  // cash machine and notices
  caja(ox0 + 1.25, ox0 + 2.0, 0.4, 2.3, oz - 0.1, oz, 'liso', 0x17191d);
  pano('frente', ox0 + 1.38, ox0 + 1.87, 1.35, 1.8, oz - 0.115, 'liso', 0x8fb7cc);
  pano('frente', ox0 + 0.25, ox0 + 0.7, 2.85, 3.08, oz - 0.08, 'liso', BLA);
  // coloured vinyl ribbons across the glass
  const ribbon = (x0, x1, ya, yb, h, col, bow) => {
    const n = 6;
    for (let k = 0; k < n; k++) {
      const t0 = k / n, t1 = (k + 1) / n;
      const f = t => ya + (yb - ya) * t + bow * Math.sin(Math.PI * t);
      const a = x0 + (x1 - x0) * t0, b = x0 + (x1 - x0) * t1, z = oz - 0.08;
      cuad([a, f(t0), z], [b, f(t1), z], [b, f(t1) + h, z], [a, f(t0) + h, z], 'liso', col);
    }
  };
  ribbon(ox0 + 0.05, ox0 + 1.2, 1.35, 1.0, 0.4, 0x7c4a9c, 0.1);
  ribbon(ox0 + 0.05, ox0 + 1.2, 0.95, 0.65, 0.3, 0xef7d32, 0.1);
  ribbon(ox0 + 2.2, ox0 + 3.9, 0.85, 1.55, 0.3, 0xc4d533, -0.15);
  ribbon(ox0 + 2.2, ox0 + 3.9, 1.18, 1.88, 0.25, 0x2fa8b8, -0.15);
  ribbon(ox0 + 3.9, ox0 + 5.2, 1.6, 1.65, 0.33, 0xef7d32, 0.2);
  ribbon(ox0 + 5.2, ox1 - 0.05, 1.6, 1.25, 0.4, 0x7c4a9c, 0.08);
  ribbon(ox0 + 5.2, ox1 - 0.05, 1.25, 0.95, 0.28, 0x3a8fd0, 0.08);

  // ---------- MAIN SIGN ----------
  caja(10.65, 17.95, 5.4, 6.5, -0.16, 0, 'liso', NEG);
  cuad([10.65, 5.39, -0.16], [17.95, 5.39, -0.16], [17.95, 5.39, 0], [10.65, 5.39, 0], 'liso', NEG);
  caja(10.65, 17.95, 5.4, 5.49, -0.19, -0.16, 'liso', AMA);
  aviso('frente', 11.75, 14.35, 5.62, 6.34, -0.18, 'Bancolombia', {fondo: NEG, tinta: 0xffffff});
  for (let k = 0; k < 3; k++) {
    const y = 5.74 + k * 0.17, s = k === 1 ? 0.06 : 0;
    cuad([11.2 + s, y, -0.18], [11.62 + s, y + 0.09, -0.18], [11.64 + s, y + 0.19, -0.18], [11.22 + s, y + 0.1, -0.18], 'liso', 0xffffff);
  }
  // address plate and low vent on the blank brick wall
  caja(9.85, 10.45, 3.1, 3.7, -0.04, 0, 'liso', BLA);
  aviso('frente', 9.89, 10.41, 3.14, 3.42, -0.05, '19A-05', {fondo: BLA, tinta: 0x3b4a78});
  aviso('frente', 9.89, 10.41, 3.44, 3.66, -0.05, 'CALLE 120A', {fondo: BLA, tinta: 0x3b4a78});
  pano('frente', 6.95, 7.35, 1.1, 1.28, -0.015, 'liso', 0x1d1b19);

  // ---------- LEFT SIDE OF FRONT VOLUME ----------
  caja(L - 0.13, L, 5.3, 6.45, 3.6, 13.7, 'liso', NEG);
  caja(L - 0.16, L - 0.13, 5.3, 5.39, 3.6, 13.7, 'liso', AMA);
  aviso('izq', 7.0, 9.6, 5.52, 6.26, L - 0.15, 'Bancolombia', {fondo: NEG, tinta: 0xffffff});
  for (let k = 0; k < 3; k++) {
    const y = 5.65 + k * 0.17, s = k === 1 ? 0.06 : 0, x = L - 0.15;
    cuad([x, y, 10.15 - s], [x, y + 0.09, 9.73 - s], [x, y + 0.19, 9.71 - s], [x, y + 0.1, 10.13 - s], 'liso', 0xffffff);
  }
  const wins = [[3.8, 8.6], [8.8, 13.6]];
  for (const [a, b] of wins) {
    ventana('izq', a, b, 3.15, 5.25, L, {vidrio: VID, marco: MAR, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
    for (let k = 0; k < 13; k++) {
      const y = 3.24 + k * 0.155;
      caja(L - 0.11, L, y, y + 0.05, a + 0.04, b - 0.04, 'metal', LAMA);
    }
  }
  caja(L - 0.07, L, 3.03, 3.13, 3.7, 13.7, 'ladrillo', LAD2);
  // small camera near the corner
  caja(L - 0.13, L, 5.0, 5.12, 2.5, 2.75, 'metal', 0x55585c);

  // ---------- REAR VOLUME ----------
  const HR = 7.05, HT = 7.32, BK = 31.65;
  caja(0.2, R, 0, HR, 16.5, BK, 'ladrillo', LAD);
  caja(L, R, 0, HR, 14.3, 16.5, 'ladrillo', LAD);
  techo(0.2, R, 16.5, BK, HR + 0.02, 'concreto', ROOF);
  techo(L, R, 14.3, 16.5, HR + 0.02, 'concreto', ROOF);
  cuad([0.2, HR + 0.02, 16.5], [L, HR + 0.02, 14.3], [L, HR + 0.02, 15.4], [L, HR + 0.02, 16.5], 'concreto', ROOF);
  // rim
  caja(L, R, HR, HT, 14.25, 14.55, 'concreto', CON);
  caja(0.15, 0.45, HR, HT, 16.5, BK, 'concreto', CON);
  caja(R - 0.3, R, HR, HT, 14.55, BK, 'concreto', CON);
  caja(0.45, R - 0.3, HR, HT, BK - 0.3, BK, 'concreto', CON);

  // oblique front of the rear-left wing, following the lot line
  const len = Math.hypot(6.15, 2.2), dx = 6.15 / len, dz = -2.2 / len;
  const P = (s, y, o) => [0.2 + dx * s + dz * o, y, 16.5 + dz * s - dx * o];
  const Q = (s0, s1, y0, y1, o, m, c) => cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  const B = (s0, s1, y0, y1, o0, o1, m, c) => {
    Q(s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1), m, c);
  };
  Q(0, len, 0, HR, 0, 'ladrillo', LAD);
  // concrete crown beam
  B(0, len, 6.8, HT, -0.2, 0.13, 'concreto', CON);
  // large louvred screen on the upper floor
  const s0 = 0.25, s1 = 5.05, y0 = 2.5, y1 = 6.75;
  Q(s0, s1, y0, y1, 0.02, 'vidrio', VID);
  for (const s of [s0, (s0 + s1) / 2 - 0.03, s1 - 0.06]) B(s, s + 0.06, y0, y1, 0, 0.08, 'metal', MAR);
  const ns = 27, st = (y1 - y0) / ns;
  for (let k = 0; k < ns; k++) {
    const y = y0 + k * st + 0.02;
    cuad(P(s0, y, 0.13), P(s1, y, 0.13), P(s1, y + 0.095, 0.06), P(s0, y + 0.095, 0.06), 'metal', LAMA);
  }
  // concrete slab edge and parking sign
  B(0, len, 2.3, 2.48, 0, 0.1, 'concreto', CON);
  B(2.15, 5.2, 1.98, 2.42, 0, 0.13, 'liso', BLA);
  {
    // sign lettering as slim grey bars, with the round symbols at both ends
    const disc = (s, y, r, o, c) => {
      const n = 10;
      for (let k = 0; k < n; k += 2) {
        const q = j => P(s + r * Math.cos(j * 2 * Math.PI / n), y + r * Math.sin(j * 2 * Math.PI / n), o);
        cuad(P(s, y, o), q(k), q(k + 1), q(k + 2), 'liso', c);
      }
    };
    for (const s of [2.42, 4.93]) { disc(s, 2.2, 0.16, 0.14, 0x33363a); disc(s, 2.2, 0.115, 0.15, BLA); Q(s - 0.06, s + 0.06, 2.17, 2.23, 0.16, 'liso', 0x33363a); }
    const words = [[3.05, 4.25, 2.24], [2.95, 3.6, 2.06], [3.7, 4.45, 2.06]];
    for (const [a, b, y] of words)
      for (let s = a; s < b - 0.05; s += 0.11) Q(s, s + 0.07, y, y + 0.1, 0.14, 'liso', 0x7c8086);
  }
  // garage gate
  const g0 = 2.25, g1 = len;
  Q(g0, g1, 0.02, 1.98, 0.015, 'liso', 0x25282b);
  for (let k = 0; k < 10; k++) B(g0, g1, 0.12 + k * 0.19, 0.17 + k * 0.19, 0, 0.06, 'metal', 0xb9bcbd);
  for (let k = 0; k <= 4; k++) {
    const s = g0 + (g1 - g0 - 0.07) * k / 4;
    B(s, s + 0.07, 0, 1.98, 0, 0.09, 'metal', 0x8d9193);
  }
  // gate continuing under the overhang
  pano('frente', L, 7.3, 0.02, 2.33, 14.285, 'liso', 0x25282b);
  for (let k = 0; k < 10; k++) caja(L, 7.3, 0.12 + k * 0.19, 0.17 + k * 0.19, 14.23, 14.3, 'metal', 0xb9bcbd);

  // ---------- LEFT SIDE OF REAR WING ----------
  for (let i = 0; i < 3; i++) {
    const a = 17.7 + i * 4.6, b = a + 3.2;
    ventana('izq', a, b, 2.9, 6.4, 0.2, {vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.04, nx: 2});
    for (let k = 0; k < 18; k++) {
      const y = 3.0 + k * 0.185;
      caja(0.13, 0.2, y, y + 0.06, a + 0.04, b - 0.04, 'metal', LAMA);
    }
  }
  caja(0.14, 0.2, 2.3, 2.48, 16.5, BK, 'concreto', CON);

  // ---------- BACK ----------
  caja(0.2, R, 2.3, 2.48, BK, BK + 0.06, 'concreto', CON);
  rejilla(0.9, 17.4, 3.2, 5.6, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, BK, {vidrio: VID, marco: MAR, nx: 3});
  }, {margenX: 0.5, margenY: 0.1});
  caja(8.2, 9.3, 0, 2.15, BK, BK + 0.05, 'metal', 0x5c6063);

  // ---------- ROOFTOP ----------
  caja(12.95, 13.35, H, H + 0.2, 8.3, 8.7, 'concreto', CON);
  caja(13.12, 13.18, H + 0.2, 11.55, 8.47, 8.53, 'metal', 0x8a8d90);
  caja(9.2, 10.6, H, H + 0.3, 6, 9, 'metal', 0x9a9d9e);
  techo(9.3, 10.5, 6.1, 8.9, H + 0.32, 'vidrio', 0x7f949c);
  caja(14.2, 15.4, HR, HR + 0.9, 20, 21, 'metal', 0xb0b2b0);
  caja(14.2, 15.4, HR, HR + 0.9, 21.6, 22.6, 'metal', 0xb0b2b0);
}
