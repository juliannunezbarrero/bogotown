export const medidas = { ancho: 30.6, fondo: 38.2, alto: 20.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb06a4a, BR2 = 0x9a583d, BR3 = 0xc08a6c, GR = 0x8f9896, GR2 = 0xa9b0ad, ROOF = 0x6f7473;
  const DARK = 0x2b2523, IRON = 0x1d1d1f, GL = 0x9db0ba, MA = 0x3a332e, PALE = 0xc9c0b0, GREEN = 0x5c7a3c;
  const FZ = 1.3, FX = 28.9, L = 0.1, BK = 37.9, TOP = 17.1, SB = -0.8;
  const Y = [3.1, 5.9, 8.7, 11.5, 14.3];

  // helpers shared by the two street faces: a = along the wall, o = outward offset
  const B = (f, a0, a1, y0, y1, o0, o1, m, c) => f === 'frente'
    ? caja(a0, a1, y0, y1, FZ - o1, FZ - o0, m, c)
    : caja(FX + o0, FX + o1, y0, y1, a0, a1, m, c);
  const P = (f, a, y, o) => f === 'frente' ? [a, y, FZ - o] : [FX + o, y, a];
  const pl = (f, o) => f === 'frente' ? FZ - o : FX + o;
  const win = (f, a0, a1, y0, y1, o) => {
    const w = a1 - a0;
    ventana(f, a0, a1, y0, y1, pl(f, o), { vidrio: GL, marco: MA, nx: w > 2.6 ? 2 : 1, ny: 1 });
    if (w > 1) B(f, a0, a1, y0 + 0.5, y0 + 0.55, o, o + 0.06, 'metal', MA);
    B(f, a0 - 0.08, a1 + 0.08, y1, y1 + 0.09, o, o + 0.09, 'concreto', PALE);
    B(f, a0 - 0.08, a1 + 0.08, y0 - 0.16, y0, o, o + 0.08, 'ladrillo', BR3);
  };
  const cornice = (f, a0, a1, o) => {
    B(f, a0, a1, 16.75, 17.05, o, o + 0.14, 'liso', GR);
    B(f, a0, a1, 17.05, 17.35, o - 0.2, o + 0.28, 'liso', GR2);
  };

  // ---------- upper core ----------
  caja(L, 28.1, Y[0], TOP, 3.9, 31, 'ladrillo', BR);
  caja(L, 26.3, Y[0], TOP, 2.1, 3.9, 'ladrillo', BR);
  caja(4.1, 28.1, Y[0], TOP, 31, BK, 'ladrillo', BR);
  techo(L, 28.1, 3.9, 31, 17.13, 'concreto', ROOF);
  techo(L, 26.3, 2.1, 3.9, 17.13, 'concreto', ROOF);
  techo(4.1, 28.1, 31, BK, 17.13, 'concreto', ROOF);

  // front skins: full height or stepping back at terraces
  const strips = [
    ['frente', L, 10.6, TOP], ['frente', 10.6, 18.4, Y[4]], ['frente', 18.4, 26.3, TOP],
    ['der', 3.9, 6.5, TOP], ['der', 6.5, 11.9, Y[4]], ['der', 11.9, 16.1, TOP],
    ['der', 16.1, 20, Y[3]], ['der', 20, 25.3, Y[2]], ['der', 25.3, BK, Y[1]]
  ];
  for (const [f, a0, a1, t] of strips) {
    B(f, a0, a1, Y[0], t, SB, 0, 'ladrillo', BR);
    B(f, a0, a1, Y[0], Y[0] + 0.32, 0, 0.05, 'ladrillo', BR3);
    for (let k = 0; k < 5; k++) {
      const o = Y[k] < t - 0.1 ? 0 : SB;
      if (k > 0) B(f, a0, a1, Y[k] - 0.08, Y[k] + 0.08, o, o + 0.07, 'ladrillo', BR2);
    }
    if (t < TOP) {
      B(f, a0, a1, t - 0.12, t + 0.04, SB, 0.08, 'ladrillo', BR2);
      baranda(f, a0 + 0.05, a1 - 0.05, t + 0.04, pl(f, -0.06), { alto: 0.9, color: IRON, cada: 0.16 });
    }
  }
  const topAt = (f, a) => {
    for (const s of strips) if (s[0] === f && a >= s[1] && a <= s[2]) return s[3];
    return TOP;
  };

  // ---------- regular window columns ----------
  const cols = [
    ['frente', 1.8, 4.6], ['frente', 11.3, 13.2], ['frente', 14.6, 17.4], ['frente', 23.6, 25.2],
    ['der', 6.9, 9.0], ['der', 9.9, 10.6], ['der', 17, 19.2], ['der', 21, 24.2],
    ['der', 26.9, 30.7], ['der', 33.4, 36.2]
  ];
  for (const [f, a0, a1] of cols) {
    const t = topAt(f, (a0 + a1) / 2);
    const small = a1 - a0 < 1;
    for (let k = 0; k < 5; k++) {
      if (f === 'der' && a0 === 26.9 && k > 2) continue; // projecting gable bay there
      const o = Y[k] < t - 0.1 ? 0 : SB;
      const terr = Math.abs(Y[k] - t) < 0.05;
      win(f, a0, a1, Y[k] + (small ? 1.2 : terr ? 0.25 : 0.7), Y[k] + 2.25, o);
    }
  }

  // ---------- gabled bays ----------
  const gable = (f, c, w, o, k0) => {
    const yb = Y[k0], ev = 17.2, ap = 19.0, a0 = c - w, a1 = c + w;
    B(f, a0, a1, yb, TOP, SB, o, 'ladrillo', BR);
    cuad(P(f, a0, yb, SB), P(f, a1, yb, SB), P(f, a1, yb, o), P(f, a0, yb, o), 'liso', 0xb9aea2);
    for (let k = k0; k < 4; k++) win(f, c - w + 0.6, c + w - 0.6, Y[k] + 0.65, Y[k] + 2.3, o);
    for (let k = k0 + 1; k < 5; k++) B(f, a0, a1, Y[k] - 0.08, Y[k] + 0.08, o, o + 0.06, 'ladrillo', BR2);
    const back = -7;
    for (const s of [-1, 1]) {
      const e = c + s * w, e2 = c + s * (w + 0.25);
      // brick gable halves, front and back
      for (const q of [o, back])
        cuad(P(f, e, TOP - 0.1, q), P(f, c, TOP - 0.1, q), P(f, c, ap, q), P(f, e, ev, q), 'ladrillo', BR);
      // pointed glazing
      const g = c + s * (w - 0.6), gy = 17.05, ga = 18.3, y0 = 14.95, q = o + 0.04;
      cuad(P(f, g, y0, q), P(f, c, y0, q), P(f, c, ga, q), P(f, g, gy, q), 'vidrio', GL);
      cuad(P(f, g, gy, q + 0.03), P(f, c, ga, q + 0.03), P(f, c, ga + 0.1, q + 0.03), P(f, g, gy + 0.1, q + 0.03), 'metal', MA);
      B(f, Math.min(g, g + s * 0.08), Math.max(g, g + s * 0.08), y0, gy + 0.08, o, o + 0.08, 'metal', MA);
      // raking cornice and roof slope
      const r = o + 0.3;
      cuad(P(f, e2, ev - 0.3, r), P(f, c, ap - 0.2, r), P(f, c, ap + 0.2, r), P(f, e2, ev + 0.1, r), 'liso', GR2);
      cuad(P(f, e2, ev - 0.3, r), P(f, c, ap - 0.2, r), P(f, c, ap - 0.2, o), P(f, e2, ev - 0.3, o), 'liso', GR);
      cuad(P(f, e, ev - 0.5, o + 0.12), P(f, c, ap - 0.4, o + 0.12), P(f, c, ap - 0.1, o + 0.12), P(f, e, ev - 0.2, o + 0.12), 'liso', GR);
      cuad(P(f, e2, ev + 0.1, r), P(f, c, ap + 0.2, r), P(f, c, ap + 0.2, back), P(f, e2, ev + 0.1, back), 'metal', ROOF);
      B(f, Math.min(e, e2), Math.max(e, e2), 16.75, 17.3, SB, r, 'liso', GR);
    }
    B(f, c - 0.03, c + 0.03, 14.95, 18.3, o, o + 0.08, 'metal', MA);
    B(f, c - w + 0.6, c + w - 0.6, 16.4, 16.46, o, o + 0.08, 'metal', MA);
    B(f, c - w + 0.5, c + w - 0.5, 14.75, 14.95, o, o + 0.12, 'liso', GR2);
  };
  gable('frente', 8.5, 2.1, 0.4, 0);
  gable('frente', 20.5, 2.1, 0.4, 0);
  gable('der', 14, 2.1, 0.4, 0);
  gable('der', 28.8, 2.3, 0.1, 3);
  // stepped brick corbels below the last bay
  for (let i = 0; i < 6; i++)
    for (const a of [26.5, 30.6])
      B('der', a, a + 0.5, Y[3] - 0.2 * (i + 1), Y[3] - 0.2 * i, SB, 0.02 - 0.13 * i, 'ladrillo', i % 2 ? BR : BR2);

  // cornices between gables
  cornice('frente', L, 6.15, 0);
  cornice('frente', 10.85, 18.15, SB);
  cornice('frente', 22.85, 23.2, 0);
  cornice('der', 6.5, 11.65, SB);
  cornice('der', 16.35, 26.25, SB);
  cornice('der', 31.35, BK, SB);

  // ---------- chamfered corner with stacked bay windows ----------
  const h = Math.SQRT1_2;
  const D = (e, y, o, i) => e === 0
    ? [26.3 + i * h + o * h, y, 1.3 + i * h - o * h]
    : [28.9 - i * h + o * h, y, 3.9 - i * h - o * h];
  const diag = (y0, y1, o, i, m, c) =>
    cuad(D(0, y0, o, i), D(1, y0, o, i), D(1, y1, o, i), D(0, y1, o, i), m, c);
  const diagBox = (y0, y1, o, i, m, c) => {
    diag(y0, y1, o, i, m, c);
    for (const y of [y0, y1]) cuad(D(0, y, 0, i), D(1, y, 0, i), D(1, y, o, i), D(0, y, o, i), m, c);
    for (const e of [0, 1]) cuad(D(e, y0, 0, i), D(e, y0, o, i), D(e, y1, o, i), D(e, y1, 0, i), m, c);
  };
  diag(Y[0], 17, 0, 0, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const y = Y[k];
    diagBox(y + 0.05, y + 0.45, 0.22, 0.1, 'liso', GR);
    diagBox(y + 0.45, y + 0.7, 0.36, 0.05, 'liso', GR2);
    diagBox(y + 0.7, y + 2.3, 0.18, 0.18, 'vidrio', GL);
    diagBox(y + 2.3, y + 2.5, 0.36, 0.05, 'liso', GR2);
    diagBox(y + 2.5, y + 2.8, 0.22, 0.1, 'liso', GR);
    diag(y + 1.2, y + 1.26, 0.21, 0.18, 'metal', MA);
    diag(y + 0.7, y + 2.3, 0.21, 1.81, 'metal', MA);
    const len = 2.6 * Math.SQRT2;
    for (const i of [0.18, len / 3, 2 * len / 3, len - 0.26]) {
      const q = (d, yy) => [26.3 + d * h + 0.22 * h, yy, 1.3 + d * h - 0.22 * h];
      cuad(q(i, y + 0.7), q(i + 0.08, y + 0.7), q(i + 0.08, y + 2.3), q(i, y + 2.3), 'metal', MA);
    }
  }
  // square brick head of the tower and chimneys
  caja(23.2, 28.9, 17, 19.3, 1.3, 6.5, 'ladrillo', BR);
  cuad([26.3, 17, 1.3], [28.9, 17, 1.3], [28.9, 17, 3.9], [26.3, 17, 3.9], 'ladrillo', BR2);
  caja(23.15, 28.95, 19.18, 19.36, 1.25, 6.55, 'ladrillo', BR2);
  const chim = (x, z, y0, y1) => {
    caja(x, x + 0.9, y0, y1 - 0.2, z, z + 1.3, 'ladrillo', BR);
    caja(x - 0.06, x + 0.96, y1 - 0.2, y1, z - 0.06, z + 1.36, 'ladrillo', BR2);
  };
  chim(23.4, 1.7, 19.3, 20.3);
  chim(27.4, 5, 19.3, 20);
  chim(26.4, 18, 17.1, 19.2);
  chim(26.4, 24, 17.1, 19.2);
  chim(13.5, 4, 17.1, 19.2);

  // ---------- set-back penthouse ----------
  caja(5, 21, 17.1, 19.1, 10, 32, 'ladrillo', BR2);
  caja(4.8, 21.2, 19.1, 19.4, 9.8, 32.2, 'liso', GR);
  techo(4.8, 21.2, 9.8, 32.2, 19.42, 'concreto', ROOF);
  rejilla(5.5, 20.5, 17.5, 18.9, 5, 1, (a, b, c, d) => ventana('frente', a, b, c, d, 10, { vidrio: GL, marco: MA }), { margenX: 0.3, margenY: 0 });
  rejilla(10.5, 31.5, 17.5, 18.9, 6, 1, (a, b, c, d) => ventana('der', a, b, c, d, 21, { vidrio: GL, marco: MA }), { margenX: 0.4, margenY: 0 });

  // ---------- recessed ground floor ----------
  caja(L, 26.4, 0, Y[0], 4, 31, 'ladrillo', 0x7d4a36);
  caja(4.1, 26.4, 0, Y[0], 31, BK, 'ladrillo', 0x7d4a36);
  caja(L, 28.9, 0, 0.06, FZ, 4, 'concreto', 0x77706a);
  caja(26.4, 28.9, 0, 0.06, 4, BK, 'concreto', 0x77706a);
  const SO = 0xb8ada0;
  cuad([L, 3.09, 1.3], [26.3, 3.09, 1.3], [26.3, 3.09, 4], [L, 3.09, 4], 'liso', SO);
  cuad([26.3, 3.09, 1.3], [28.9, 3.09, 3.9], [28.9, 3.09, 4], [26.3, 3.09, 4], 'liso', SO);
  cuad([26.4, 3.09, 4], [28.9, 3.09, 4], [28.9, 3.09, BK], [26.4, 3.09, BK], 'liso', SO);
  // dark parking bays
  for (const [a, b] of [[1.2, 5], [6.6, 10.4], [11.7, 15.9], [17.2, 21.7], [22.9, 26]])
    pano('frente', a, b, 0.1, 2.8, 3.97, 'liso', DARK);
  for (const [a, b] of [[5.2, 9.3], [10.7, 15.3], [16.7, 19.9]])
    pano('der', a, b, 0.1, 2.8, 26.43, 'liso', DARK);
  // brick piers with rusticated courses
  const pier = (f, a0, a1) => {
    B(f, a0, a1, 0, Y[0], -1.1, -0.04, 'ladrillo', BR);
    for (let i = 0; i < 5; i++) B(f, a0 - 0.04, a1 + 0.04, 0.3 + i * 0.56, 0.58 + i * 0.56, -1.1, 0, 'ladrillo', BR2);
  };
  for (const [a, b] of [[0.15, 0.95], [5.2, 6.4], [10.5, 11.6], [16, 17.1], [21.8, 22.8], [25.2, 26.2]]) pier('frente', a, b);
  for (const [a, b] of [[4, 5], [9.5, 10.5], [15.5, 16.5], [24.8, 26.3]]) pier('der', a, b);
  caja(26.4, 28.9, 0, Y[0], 19.9, 20.6, 'ladrillo', BR);

  // entrance: steps, landing, gate, glazed door
  for (let i = 0; i < 5; i++) {
    const x = 29.95 - 0.32 * i;
    caja(26.4, x, 0.15 * i, 0.15 * (i + 1), 20.6, 24.8, 'ladrillo', BR2);
    techo(x - 0.32, x, 20.6, 24.8, 0.15 * (i + 1) + 0.01, 'concreto', 0xb5a08f);
  }
  techo(26.4, 28.6, 20.6, 24.8, 0.765, 'concreto', 0xb09c8c);
  ventana('der', 21, 24.4, 0.76, 2.9, 26.4, { vidrio: 0x56636a, marco: MA, nx: 4 });
  baranda('der', 20.6, 24.76, 0.75, 27.9, { alto: 2.2, color: IRON, cada: 0.15 });
  for (const z of [21.7, 22.66, 23.65]) caja(27.86, 27.94, 0.75, 3.05, z, z + 0.08, 'metal', IRON);
  caja(27.86, 27.94, 1.85, 1.93, 20.6, 24.76, 'metal', IRON);
  // low stepped wall under the sign
  caja(28.8, 29.7, 0, 1.2, 24.8, 26.3, 'ladrillo', BR);
  caja(28.8, 29.8, 1.2, 1.32, 24.75, 26.35, 'ladrillo', BR3);
  caja(29.7, 29.95, 0, 0.65, 24.8, 26.3, 'ladrillo', BR2);
  aviso('der', 24.82, 26.28, 2.35, 2.72, 28.94, 'APOSENTOS', { fondo: BR, tinta: 0x1a1512 });
  aviso('der', 24.82, 26.28, 2.02, 2.28, 28.94, 'Calle 93A Nº 9-31/35', { fondo: BR, tinta: 0x1a1512 });

  // garage gate
  pano('der', 26.4, 32.4, 0.06, 3.05, 26.43, 'liso', DARK);
  baranda('der', 26.34, 32.4, 0.06, 28.4, { alto: 2.98, color: IRON, cada: 0.15 });
  for (const z of [27.9, 29.4, 30.9]) caja(28.35, 28.45, 0.06, 3.09, z - 0.05, z + 0.05, 'metal', IRON);
  caja(28.36, 28.44, 1.5, 1.6, 26.34, 32.4, 'metal', IRON);

  // last bay: brick wall, opening and raised planter
  caja(26.4, 28.9, 0, Y[0], 32.4, BK, 'ladrillo', BR);
  ventana('der', 34.2, 36.8, 1.75, 2.8, 28.9, { vidrio: 0x3c4549, marco: MA, nx: 3 });
  caja(28.9, 29.85, 0, 1.4, 32.4, BK, 'ladrillo', BR2);
  caja(28.9, 29.9, 1.4, 1.5, 32.35, BK, 'ladrillo', BR3);
  caja(28.95, 29.7, 1.5, 1.68, 32.6, 37.7, 'liso', GREEN);

  // ---------- planters, pillars and ornamental fence ----------
  caja(0.1, 29.9, 0, 0.9, 0.4, 1.42, 'ladrillo', BR2);
  caja(28.75, 29.9, 0, 0.9, 1.42, 19.8, 'ladrillo', BR2);
  caja(0.1, 29.93, 0, 0.25, 0.36, 0.5, 'ladrillo', BR);
  caja(29.8, 29.94, 0, 0.25, 0.4, 19.8, 'ladrillo', BR);
  caja(0.2, 28.8, 0.9, 1.05, 0.85, 1.25, 'liso', GREEN);
  caja(28.95, 29.4, 0.9, 1.05, 1.3, 19.7, 'liso', GREEN);
  const pillar = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 2.35, z0, z1, 'ladrillo', BR);
    caja(x0 + 0.08, x1 - 0.08, 2.35, 2.5, z0 + 0.08, z1 - 0.08, 'liso', DARK);
    caja(x0, x1, 2.5, 2.95, z0, z1, 'ladrillo', BR2);
  };
  const fence = (f, a0, a1, p) => {
    baranda(f, a0, a1, 0.9, p, { alto: 1.75, color: IRON, cada: 0.18 });
    const n = 6, Q = (a, y) => f === 'frente' ? [a, y, p] : [p, y, a];
    const yy = t => 2.62 + 0.38 * Math.sin(Math.PI * t);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, b0 = a0 + (a1 - a0) * t0, b1 = a0 + (a1 - a0) * t1;
      cuad(Q(b0, yy(t0)), Q(b1, yy(t1)), Q(b1, yy(t1) + 0.05), Q(b0, yy(t0) + 0.05), 'metal', IRON);
    }
    const m = Math.floor((a1 - a0) / 0.36);
    for (let i = 1; i < m; i++) {
      const t = i / m, a = a0 + (a1 - a0) * t;
      cuad(Q(a - 0.015, 2.6), Q(a + 0.015, 2.6), Q(a + 0.015, yy(t) + 0.2), Q(a - 0.015, yy(t) + 0.2), 'metal', IRON);
    }
    if (f === 'frente') caja(a0, a1, 1.25, 1.29, p - 0.02, p + 0.02, 'metal', IRON);
    else caja(p - 0.02, p + 0.02, 1.25, 1.29, a0, a1, 'metal', IRON);
  };
  const fx = [0.1, 4.95, 9.8, 14.65, 19.5, 24.35, 29.3];
  for (let i = 0; i < fx.length; i++) {
    pillar(fx[i], fx[i] + 0.6, 0.38, 0.9);
    if (i < fx.length - 1) fence('frente', fx[i] + 0.6, fx[i + 1], 0.64);
  }
  const fz = [0.38, 5.2, 10, 14.9, 19.8];
  for (let i = 0; i < 4; i++) {
    if (i > 0) pillar(29.38, 29.92, fz[i], fz[i] + 0.6);
    fence('der', fz[i] + 0.52, fz[i + 1], 29.65);
  }
  caja(28.85, 29.95, 0, 2.95, 19.75, 20.6, 'ladrillo', BR);
  caja(28.85, 29.97, 2.95, 3.08, 19.72, 20.62, 'ladrillo', BR2);

  // ---------- left side and back (inferred, same rhythm) ----------
  for (let k = 0; k < 5; k++) {
    const y = Y[k];
    for (const z of [6, 11, 16, 21, 26]) ventana('izq', z, z + 2, y + 0.8, y + 2.25, L, { vidrio: GL, marco: MA, nx: 2 });
    for (const x of [5.6, 10.2, 14.8, 19.4, 24]) ventana('fondo', x, x + 2.5, y + 0.7, y + 2.25, BK, { vidrio: GL, marco: MA, nx: 2 });
    ventana('izq', 33.5, 35.5, y + 0.8, y + 2.25, 4.1, { vidrio: GL, marco: MA, nx: 2 });
    caja(4.1, 28.1, y - 0.08, y + 0.08, BK, BK + 0.06, 'ladrillo', BR2);
    caja(L - 0.05, L, y - 0.08, y + 0.08, 2.1, 31, 'ladrillo', BR2);
  }
  for (const x of [6, 12, 18]) ventana('fondo', x, x + 2.5, 0.9, 2.4, BK, { vidrio: 0x56636a, marco: MA, nx: 2 });
  caja(4.1, 28.1, 16.85, 17.35, BK - 0.2, BK + 0.15, 'liso', GR);
  caja(0.02, 0.3, 16.85, 17.35, 1.3, 31, 'liso', GR);
  caja(0.02, 4.1, 16.85, 17.35, 30.8, 31.08, 'liso', GR);
  caja(4.02, 4.3, 16.85, 17.35, 31, BK, 'liso', GR);
}
