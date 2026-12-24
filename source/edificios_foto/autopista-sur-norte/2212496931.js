export const medidas = { ancho: 31.7, fondo: 44.9, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb8452f, BLANCO = 0xdedcd6, NEGRO = 0x26262a, GRIS = 0x8b9097, PANEL = 0xcfd1d0;
  const TINTA = 0x37383c, ROSA = 0xe39db2, PALO = 0xf0c9cd, CORAL = 0xd9647a, MORADO = 0x7d3f80;
  const LILA = 0xb58cc0, AZUL = 0x7fa6d6, MARINO = 0x34466f, NARANJA = 0xeeb088;
  const X0 = 7.6, X1 = 31.7, XT0 = 18.3, XT1 = 25.85, XS = 12.4;
  const YB = 3.9, YM = 6.7, YL = 7.65, YT = 10.6, F = 0.35;

  // ---------- helpers ----------
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  function arco(cx, cy, r0, r1, t0, t1, n, z, c, L, R) {
    const lo = L === undefined ? -99 : L, hi = R === undefined ? 99 : R;
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n, m = (a + b) / 2;
      const mx = cx + Math.cos(m) * (r0 + r1) / 2;
      if (mx < lo + 0.03 || mx > hi - 0.03) continue;
      const q = (r, t) => [cl(cx + Math.cos(t) * r, lo, hi), cy + Math.sin(t) * r, z];
      if (r0 > 0) cuad(q(r0, a), q(r1, a), q(r1, b), q(r0, b), 'liso', c);
      else cuad([cl(cx, lo, hi), cy, z], q(r1, a), q(r1, m), q(r1, b), 'liso', c);
    }
  }
  function letraArco(cx, cy, r0, r1, t0, t1, n, z0, z1, c) {
    arco(cx, cy, r0, r1, t0, t1, n, z0, c);
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0) * i / n, b = t0 + (t1 - t0) * (i + 1) / n;
      for (const r of [r0, r1]) {
        const ax = cx + Math.cos(a) * r, ay = cy + Math.sin(a) * r;
        const bx = cx + Math.cos(b) * r, by = cy + Math.sin(b) * r;
        cuad([ax, ay, z0], [bx, by, z0], [bx, by, z1], [ax, ay, z1], 'liso', c);
      }
    }
  }

  // ---------- main volumes ----------
  caja(X0 + 0.02, X1 - 0.02, YB, 10.1, 0.6, 44.4, 'liso', ROJO);
  caja(XS, X1 - 0.02, 0, YB, 1.3, 44.4, 'liso', BLANCO);
  caja(X0 + 0.02, XS, 0, YB, 6, 44.4, 'liso', 0xc4512f);
  caja(0.05, X0 + 0.02, 0, 6.5, 24.8, 44.4, 'liso', 0xb94c32);
  // soffits under the overhang
  cuad([X0, 3.89, F], [X1, 3.89, F], [X1, 3.89, 1.3], [X0, 3.89, 1.3], 'liso', 0xc9c8c4);
  cuad([X0, 3.89, 1.3], [XS, 3.89, 1.3], [XS, 3.89, 6], [X0, 3.89, 6], 'liso', 0xc9c8c4);

  // ---------- facade panels ----------
  caja(X0, XS, YB, 6.95, F, 0.62, 'liso', ROSA);
  caja(XS, X1, YB, YM, F, 0.62, 'liso', ROSA);
  caja(X0, XT0, YL - 0.7, YT, 0.45, 0.75, 'liso', ROSA);
  caja(XT0, XT1, YM, YT, F, 0.75, 'liso', PANEL);
  caja(XT1, X1, YL, YT, 0.45, 0.75, 'liso', ROSA);

  // red louvre strips
  for (const s of [[XS, XT0, YM, YL - 0.7], [XT1, X1, YM, YL]]) {
    caja(s[0], s[1], s[2], s[3], 0.55, 0.7, 'metal', 0x98371f);
    const n = s[0] < 20 ? 2 : 6;
    for (let i = 0; i < n; i++) {
      const y = s[2] + (s[3] - s[2]) * (i + 0.25) / n;
      caja(s[0], s[1], y, y + 0.07, 0.46, 0.56, 'metal', 0xcb5636);
    }
  }

  // ---------- lower mural (repeating motif) ----------
  function mural(o, k, L, R, yb, yt) {
    const X = u => o + u * k, H = yt - yb, Y = v => yt - v * H;
    const r = (a, b, v0, v1, c, l) => {
      const p = Math.max(L, X(a)), q = Math.min(R, X(b));
      if (q - p > 0.03) pano('frente', p, q, Y(v1), Y(v0), F - 0.015 * (l || 1), 'liso', c);
    };
    const poly = (pts, c, l) => {
      const xs = pts.map(p => X(p[0]));
      if (Math.max(...xs) < L + 0.05 || Math.min(...xs) > R - 0.05) return;
      cuad(...pts.map(p => [cl(X(p[0]), L, R), Y(p[1]), F - 0.015 * (l || 1)]), 'liso', c);
    };
    const onda = (u, w, v0, v1, d, c, l) => {
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = i / n, b = (i + 1) / n;
        const ca = u + d * Math.sin((a - 0.5) * Math.PI * 1.6), cb = u + d * Math.sin((b - 0.5) * Math.PI * 1.6);
        const va = v0 + (v1 - v0) * a, vb = v0 + (v1 - v0) * b;
        if (X(Math.min(ca, cb)) < L || X(Math.max(ca, cb) + w) > R) continue;
        poly([[ca, va], [ca + w, va], [cb + w, vb], [cb, vb]], c, l);
      }
    };
    const disco = (u, v, rad, c, l) => arco(X(u), Y(v), 0, rad, 0, Math.PI * 2, 10, F - 0.015 * (l || 1), c, L, R);
    // checkerboard blue
    r(0, 36, 0, 0.5, AZUL);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++)
      if ((i + j) % 2 === 0) r(i * 9, i * 9 + 9, j * 0.1, j * 0.1 + 0.1, MARINO, 2);
    r(0, 36, 0.5, 1, 0xd486ad);
    // coral square with star
    r(36, 92, 0, 0.5, CORAL);
    poly([[40, 0.25], [64, 0.17], [88, 0.25], [64, 0.33]], PALO, 2);
    poly([[58, 0.25], [64, 0.02], [70, 0.25], [64, 0.48]], PALO, 2);
    r(36, 92, 0.5, 1, NARANJA);
    onda(46, 14, 0.42, 1, 13, MORADO, 3);
    onda(61, 9, 0.42, 1, 13, CORAL, 3);
    // pale circles and waves
    r(92, 146, 0, 1, 0xe8a9b8);
    disco(112, 0.48, 0.85, PALO, 2);
    onda(125, 13, 0, 0.5, 10, MORADO, 3);
    r(146, 175, 0, 0.5, NARANJA);
    r(146, 175, 0.5, 1, 0xe7b9c4);
    onda(148, 20, 0.45, 1, -11, MARINO, 3);
    onda(169, 7, 0.45, 1, -11, AZUL, 3);
    // purple squares
    r(175, 212, 0, 0.15, LILA);
    r(175, 212, 0.15, 0.5, MORADO);
    r(175, 212, 0.5, 1, 0xc98bb8);
    disco(194, 0.76, 0.3, LILA, 2);
    r(212, 248, 0, 0.5, NARANJA);
    r(212, 248, 0.16, 0.3, CORAL, 2);
    r(212, 248, 0.5, 1, 0xd3a0cd);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++)
      if ((i + j) % 2 === 0) r(212 + i * 9, 221 + i * 9, 0.5 + j * 0.1, 0.6 + j * 0.1, MORADO, 2);
    // vertical stripes
    r(248, 323, 0, 0.15, 0xe58fa0);
    r(248, 323, 0.15, 0.5, PALO);
    for (let i = 0; i < 12; i++) r(249 + i * 6.2, 252.2 + i * 6.2, 0.15, 0.5, 0x6d3a6c, 2);
    // horizontal blue stripes
    r(248, 285, 0.5, 1, 0xdfe2f0);
    for (let j = 0; j < 7; j++) r(248, 285, 0.5 + j * 0.071, 0.537 + j * 0.071, AZUL, 2);
    // triangle and purple square
    r(285, 360, 0.5, 1, 0xf0b5bd);
    poly([[285, 1], [325, 0.52], [325, 1], [305, 1]], CORAL, 2);
    r(325, 362, 0.5, 0.86, MORADO, 2);
    // starburst
    r(323, 385, 0, 0.5, LILA);
    poly([[323, 0], [343, 0], [354, 0.25], [323, 0.5]], AZUL, 2);
    poly([[365, 0], [385, 0], [385, 0.5], [354, 0.25]], 0x8d7fc0, 2);
    poly([[323, 0.5], [354, 0.25], [385, 0.5], [354, 0.5]], 0xe08db0, 2);
    r(362, 400, 0.5, 1, 0xf2c0c0);
    disco(381, 0.66, 0.23, CORAL, 2);
    r(385, 436, 0, 0.5, NARANJA);
    r(400, 436, 0, 0.5, 0xe7a0b8, 2);
    r(400, 436, 0.5, 1, 0xc77fb0);
    poly([[400, 1], [418, 0.55], [436, 1], [418, 1]], NARANJA, 2);
  }
  mural(9.6, 0.023, X0, XS, YB, 6.95);
  mural(9.6 - 436 * 0.023, 0.023, X0, XS, YB, 6.95);
  const kb = 0.0225, ob = 17.0;
  for (let i = -1; i < 2; i++) mural(ob + i * 436 * kb, kb, XS, X1, YB, YM);

  // ---------- upper right mural ----------
  const zu = 0.435, zv = 0.42, zw = 0.405;
  const P = (a, b, y0, y1, z, c) => pano('frente', a, b, y0, y1, z, 'liso', c);
  P(XT1, 27.3, 9.1, YT, zu, 0xd9708a);
  P(XT1, 27.3, YL, 9.1, zu, 0xe9a3a6);
  P(27.3, 29.2, 9.1, YT, zu, 0xeaa7a8);
  P(27.3, 29.4, YL, 9.1, zu, 0xd98aa8);
  P(29.2, 30.7, 9.0, YT, zu, 0xdf8fae);
  P(29.4, 30.7, YL, 9.0, zu, NARANJA);
  P(30.7, X1, 9.2, YT, zu, NARANJA);
  P(30.7, X1, YL, 9.2, zu, 0xeec0c6);
  arco(26.3, 9.85, 0, 0.42, 0, Math.PI * 2, 10, zv, 0xe99a90);
  cuad([26.4, 8.5, zv], [26.75, 8.85, zv], [27.1, 8.5, zv], [26.75, 8.15, zv], 'liso', MORADO);
  arco(27.8, 9.75, 0.35, 0.78, -Math.PI / 2, Math.PI / 2, 10, zv, AZUL);
  P(27.35, 27.8, 10.1, 10.53, zv, MARINO);
  P(27.35, 27.8, 8.97, 9.4, zv, AZUL);
  arco(29.45, 9.72, 0.38, 0.82, Math.PI / 2, Math.PI * 1.25, 9, zw, MORADO);
  arco(29.45, 9.72, 0.38, 0.82, -Math.PI * 0.75, 0, 9, zw, MARINO);
  arco(29.45, 9.72, 0.38, 0.82, 0, Math.PI / 2, 6, zw, AZUL);
  P(27.75, 29.2, 8.65, 8.95, zv, MORADO);
  arco(27.75, 8.63, 0, 0.32, Math.PI / 2, Math.PI * 1.5, 5, zv, MORADO);
  P(27.75, 28.9, 8.31, 8.5, zv, LILA);
  P(27.95, 28.25, 7.75, 8.65, zw, MORADO);
  P(28.8, 29.1, 7.75, 8.65, zw, AZUL);
  P(27.95, 29.1, 7.75, 7.98, zw, MORADO);
  arco(30.1, 8.3, 0, 0.5, 0, Math.PI * 2, 10, zv, 0xf4d0b0);
  arco(X1, 8.75, 0.3, 0.7, Math.PI / 2, Math.PI, 6, zv, MARINO);
  arco(X1, 8.75, 0.3, 0.7, Math.PI, Math.PI * 1.5, 6, zv, AZUL);
  arco(X1, 9.95, 0.15, 0.5, Math.PI / 2, Math.PI * 1.5, 8, zv, MORADO);
  for (let i = 0; i < 4; i++) P(31.0, X1, 7.7 + i * 0.09, 7.745 + i * 0.09, zv, AZUL);

  // upper strips either side of the billboard
  P(17.4, XT0, 9.6, YT, zu, 0xd98aa8);
  P(17.4, XT0, 8.4, 9.6, zu, LILA);
  P(17.4, XT0, 6.95, 8.4, zu, NARANJA);
  arco(XT0, 9.7, 0.3, 0.68, Math.PI / 2, Math.PI * 1.5, 8, zv, MARINO);
  arco(XT0, 8.1, 0.25, 0.6, Math.PI / 2, Math.PI * 1.5, 8, zv, MORADO);
  P(X0, 8.4, 9.3, YT, zu, 0xd9708a);
  P(X0, 8.4, 8.2, 9.3, zu, LILA);
  P(X0, 8.4, 6.95, 8.2, zu, 0xe9a3a6);
  arco(X0, 8.8, 0.25, 0.65, -Math.PI / 2, Math.PI / 2, 8, zv, MORADO);

  // ---------- corrugation ribs ----------
  for (let x = X0 + 0.15; x < X1 - 0.1; x += 0.36) {
    const t = x < XS - 0.05 ? 6.95 : YM;
    caja(x, x + 0.035, YB, t, F - 0.065, F, 'liso', 0xb87f98);
    if (x > XT0 + 0.05 && x < XT1 - 0.08) caja(x, x + 0.045, YM, YT, F - 0.05, F, 'liso', 0xb4b7b7);
    else if (x > XT1 + 0.03) caja(x, x + 0.035, YL, YT, 0.385, 0.45, 'liso', 0xb87f98);
    else if (x < 8.35 || (x > 17.45 && x < XT0 - 0.05)) caja(x, x + 0.035, 6.95, YT, 0.385, 0.45, 'liso', 0xb87f98);
  }
  caja(X0, X1, YB - 0.05, YB + 0.03, F - 0.07, F + 0.1, 'metal', 0x9a5a5a);
  caja(X0, X1, YT - 0.03, YT + 0.05, F - 0.07, 0.8, 'metal', 0x8c4a3c);
  caja(XT0 - 0.04, XT0 + 0.03, YM, YT, F - 0.06, 0.5, 'metal', 0xbfc1c1);
  caja(XT1 - 0.03, XT1 + 0.04, YM, YT, F - 0.06, 0.5, 'metal', 0xbfc1c1);

  // ---------- "tugo" raised letters ----------
  const l0 = 0.1, l1 = F, PI = Math.PI;
  caja(19.72, 20.03, 8.75, 10.12, l0, l1, 'liso', TINTA);
  caja(19.48, 20.36, 9.36, 9.64, l0 + 0.01, l1, 'liso', TINTA);
  caja(19.8, 20.36, 8.5, 8.79, l0 + 0.01, l1, 'liso', TINTA);
  caja(20.5, 20.8, 8.97, 9.66, l0, l1, 'liso', TINTA);
  caja(21.16, 21.46, 8.5, 9.66, l0 + 0.01, l1, 'liso', TINTA);
  letraArco(20.98, 8.97, 0.18, 0.48, PI, 2 * PI, 10, l0, l1, TINTA);
  letraArco(22.17, 9.1, 0.28, 0.59, 0, 2 * PI, 20, l0, l1, TINTA);
  caja(22.46, 22.76, 8.45, 9.67, l0 + 0.01, l1, 'liso', TINTA);
  letraArco(22.17, 8.45, 0.29, 0.59, PI * 1.08, 2 * PI, 10, l0, l1, TINTA);
  letraArco(23.52, 9.12, 0.3, 0.62, 0, 2 * PI, 20, l0, l1, TINTA);
  cuad([23.85, 9.82, 0.24], [24.3, 9.86, 0.24], [24.36, 10.12, 0.24], [24.1, 10.04, 0.24], 'liso', 0xe0683a);
  caja(23.95, 24.25, 9.85, 10.0, 0.25, l1, 'liso', 0xe0683a);
  aviso('frente', 19.75, 24.4, 7.12, 7.75, 0.28, 'muebles y objetos', {fondo: PANEL, tinta: TINTA});

  // ---------- billboard ----------
  const bx0 = 8.4, bx1 = 17.4, by0 = 7.1, by1 = 10.3;
  caja(bx0, bx1, by0, by1, 0.1, 0.46, 'metal', 0xb8432c);
  const B = (a, b, y0, y1, z, c) => pano('frente', a, b, y0, y1, z, 'liso', c);
  B(bx0 + 0.12, bx1 - 0.12, by0 + 0.12, by1 - 0.12, 0.085, 0x34402f);
  B(bx0 + 0.12, bx1 - 0.12, by0 + 0.12, 8.2, 0.07, 0xcdb898);
  B(bx0 + 0.12, 10.9, 8.2, by1 - 0.12, 0.07, 0x8d6d4c);
  B(10.9, 13.3, 8.2, by1 - 0.12, 0.07, 0x5d7a3c);
  for (let i = 0; i < 7; i++)
    arco(11.1 + i * 0.33, 8.95 + (i % 3) * 0.35, 0, 0.3, 0, 2 * PI, 6, 0.055, i % 2 ? 0x77944a : 0x40592c);
  B(13.3, 13.45, 8.0, by1 - 0.12, 0.055, 0xd8c8aa);
  // dining set
  B(9.7, 12.2, 8.55, 8.65, 0.04, 0x6f5238);
  for (const x of [9.5, 10.4, 11.3, 12.1]) {
    B(x, x + 0.6, 8.2, 8.9, 0.03, 0xe4dfd3);
    B(x, x + 0.06, 7.7, 8.2, 0.03, 0xe4dfd3);
    B(x + 0.54, x + 0.6, 7.7, 8.2, 0.03, 0xe4dfd3);
  }
  // sun loungers
  for (const x of [13.6, 15.1]) {
    cuad([x, 8.65, 0.04], [x + 0.18, 8.7, 0.04], [x + 0.65, 8.1, 0.04], [x + 0.5, 8.0, 0.04], 'liso', 0xf1ede4);
    cuad([x + 0.5, 8.0, 0.04], [x + 0.6, 8.13, 0.04], [x + 1.45, 7.95, 0.04], [x + 1.45, 7.83, 0.04], 'liso', 0xf1ede4);
    B(x + 0.55, x + 0.6, 7.65, 8.02, 0.04, 0xe5e0d5);
    B(x + 1.35, x + 1.4, 7.55, 7.85, 0.04, 0xe5e0d5);
  }
  aviso('frente', 13.65, 17.1, 9.0, 9.85, 0.05, 'Bruma Cálida', {fondo: 0x34402f, tinta: 0xf2efe8});
  aviso('frente', 8.7, 10.5, 9.75, 10.08, 0.05, 'www.tugo.co', {fondo: 0x8d6d4c, tinta: 0xffffff});
  aviso('frente', 15.0, 17.1, 7.28, 7.55, 0.05, 'Descúbrela aquí', {fondo: 0xcdb898, tinta: 0x4a3d30});

  // floodlights on the parapet
  for (const x of [10.2, 13, 15.8, 20.5, 23.2]) {
    caja(x, x + 0.05, YT, 11.02, 0.5, 0.55, 'metal', NEGRO);
    caja(x, x + 0.05, 10.97, 11.02, -0.35, 0.55, 'metal', NEGRO);
    caja(x - 0.14, x + 0.19, 10.93, 11.05, -0.55, -0.33, 'metal', NEGRO);
  }

  // ---------- ground floor ----------
  const G = 1.3;
  caja(XS, 19.6, 0, 1.12, G - 0.05, G + 0.05, 'concreto', GRIS);
  caja(23.1, X1 - 0.02, 0, 1.12, G - 0.05, G + 0.05, 'concreto', GRIS);
  caja(XS - 0.1, XS + 0.25, 0, YB, 0.95, G + 0.1, 'metal', NEGRO);
  const vd = 0x26332a;
  ventana('frente', 12.7, 15.8, 1.15, 3.25, G, {vidrio: vd, marco: NEGRO, grosor: 0.09, nx: 1, ny: 1});
  ventana('frente', 15.95, 19.45, 1.15, 3.25, G, {vidrio: vd, marco: NEGRO, grosor: 0.09, nx: 1, ny: 1});
  const hex = (x, y, r, c) => {
    const h = r * 0.866, z = G - 0.045;
    cuad([x - r, y, z], [x - r / 2, y + h, z], [x + r / 2, y + h, z], [x + r, y, z], 'liso', c);
    cuad([x - r, y, z], [x - r / 2, y - h, z], [x + r / 2, y - h, z], [x + r, y, z], 'liso', c);
  };
  const TAN = 0xb08a5c;
  for (const h of [[13.2, 2.75, TAN], [13.85, 2.36, TAN], [13.2, 1.97, 0x8d6c48], [14.5, 2.75, TAN], [15.2, 2.3, TAN], [14.5, 1.75, 0xc9d3cc],
    [16.5, 2.7, TAN], [17.3, 1.75, 0xc9d3cc], [17.6, 2.7, 0xc7a577], [18.8, 2.7, TAN], [18.75, 1.75, 0xc56a50], [18.1, 1.65, 0xd9ddd6]])
    hex(h[0], h[1], 0.36, h[2]);

  // entrance
  caja(19.55, 19.78, 0, 3.45, G - 0.3, G, 'metal', NEGRO);
  caja(22.87, 23.1, 0, 3.45, G - 0.3, G, 'metal', NEGRO);
  caja(19.45, 23.15, 3.42, 3.88, G - 0.55, G, 'metal', NEGRO);
  caja(19.78, 22.87, 2.98, 3.42, G - 0.12, G, 'liso', 0xe2e2e0);
  ventana('frente', 19.78, 21.32, 0.03, 2.98, G, {vidrio: 0x3b4144, marco: 0x55585c, grosor: 0.07, nx: 2, ny: 1});
  ventana('frente', 21.32, 22.87, 0.03, 2.98, G, {vidrio: 0x3b4144, marco: 0x55585c, grosor: 0.07, nx: 2, ny: 1});
  const ND = 0xd9694a, BL = 0xffffff;
  aviso('frente', 19.85, 20.85, 1.2, 1.52, G - 0.08, 'SALIDA', {fondo: ND, tinta: BL});
  aviso('frente', 20.85, 21.8, 1.2, 1.52, G - 0.08, 'tugo', {fondo: ND, tinta: BL});
  aviso('frente', 21.8, 22.8, 1.2, 1.52, G - 0.08, 'ENTRADA', {fondo: ND, tinta: BL});

  // right-hand shop windows
  ventana('frente', 23.2, 27.25, 1.15, 3.3, G, {vidrio: 0x343b3a, marco: NEGRO, grosor: 0.1});
  caja(26.98, 27.03, 1.2, 3.25, G - 0.05, G, 'metal', NEGRO);
  ventana('frente', 28.15, 30.2, 1.12, 3.35, G, {vidrio: 0x7d8987, marco: NEGRO, grosor: 0.08});
  const TEAL = 0x2f7f8c;
  P(23.3, 24.2, 1.85, 3.2, G - 0.05, TEAL);
  P(24.2, 24.62, 2.75, 3.2, G - 0.05, TEAL);
  arco(24.2, 2.75, 0, 0.42, -PI / 2, 0, 5, G - 0.05, TEAL);
  P(24.2, 24.4, 2.3, 2.75, G - 0.048, TEAL);
  aviso('frente', 23.45, 24.5, 2.83, 3.13, G - 0.07, 'Cuota', {fondo: TEAL, tinta: BL});
  aviso('frente', 23.5, 24.4, 2.55, 2.81, G - 0.07, 'Fácil', {fondo: 0xe3b577, tinta: BL});
  aviso('frente', 23.4, 24.2, 2.0, 2.4, G - 0.07, 'LLEVA TUS MUEBLES A CUOTAS', {fondo: TEAL, tinta: 0xf0d9a0});
  // white perforated chairs on display
  for (const x of [24.1, 25.3, 26.2]) {
    cuad([x, 1.3, G - 0.045], [x + 0.78, 1.3, G - 0.045], [x + 0.68, 1.88, G - 0.045], [x - 0.08, 1.88, G - 0.045], 'liso', 0xc6cac7);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
      P(x + 0.08 + i * 0.16, x + 0.16 + i * 0.16, 1.42 + j * 0.2, 1.53 + j * 0.2, G - 0.058, 0x4a504e);
  }

  // ---------- left covered passage with black fence ----------
  caja(X0 + 0.03, X0 + 0.28, 0, YB, 0.5, 0.75, 'metal', 0x55565a);
  caja(X0 + 0.03, X0 + 0.28, 0, YB, 5.75, 6.02, 'metal', 0x55565a);
  for (let x = X0 + 0.3; x < XS - 0.1; x += 0.24) caja(x, x + 0.05, 0, 3.0, 1.6, 1.65, 'metal', NEGRO);
  for (const y of [0.15, 1.5, 2.9]) {
    caja(X0 + 0.1, XS, y, y + 0.07, 1.58, 1.67, 'metal', NEGRO);
    caja(X0 + 0.1, X0 + 0.18, y, y + 0.07, 0.6, 6, 'metal', NEGRO);
  }
  for (let z = 0.95; z < 5.8; z += 0.24) caja(X0 + 0.12, X0 + 0.17, 0, 3.0, z, z + 0.05, 'metal', NEGRO);
  pano('frente', 8.6, 11.6, 0, 3.0, 5.97, 'metal', 0x3a3b3f);

  // ---------- left side: ribbed red cladding ----------
  for (let z = 1; z < 24.6; z += 0.6) pano('izq', z, z + 0.05, YB, 10.1, X0, 'liso', 0x96351f);
  for (let z = 25.2; z < 44; z += 0.9) {
    pano('izq', z, z + 0.05, 0, 6.5, 0.03, 'liso', 0x96381f);
    pano('izq', z, z + 0.05, 6.5, 10.1, X0, 'liso', 0x96351f);
  }
  caja(X0, X0 + 0.1, YB - 0.05, YB + 0.05, 0.4, 24.7, 'metal', 0x7d3020);
  for (let z = 9; z < 22; z += 4.5)
    ventana('izq', z, z + 2, 2.3, 3.3, X0 + 0.02, {vidrio: 0x3f484a, marco: NEGRO, nx: 2});
  pano('frente', 1.6, 5.6, 0, 3.6, 24.77, 'metal', 0x6d6f72);
  for (let i = 1; i < 9; i++) pano('frente', 1.6, 5.6, i * 0.4, i * 0.4 + 0.04, 24.75, 'metal', 0x4d4f52);

  // ---------- right party wall ----------
  pano('der', 1.3, 44.4, 0, YB, X1, 'concreto', 0xc9c6be);
  pano('der', 0.75, 44.4, YB, 10.1, X1, 'concreto', 0xb3afa6);

  // ---------- back ----------
  pano('fondo', X0, X1 - 0.02, 0, 10.1, 44.42, 'concreto', 0xb9b4aa);
  for (let i = 0; i < 5; i++)
    ventana('fondo', 9.4 + i * 4.5, 12 + i * 4.5, 6.6, 7.8, 44.42, {vidrio: 0x46504f, marco: 0x55565a, nx: 3});
  pano('fondo', 20, 24, 0, 3.8, 44.45, 'metal', 0x74777a);
  for (let i = 1; i < 9; i++) pano('fondo', 20, 24, i * 0.42, i * 0.42 + 0.04, 44.47, 'metal', 0x505356);
  pano('fondo', 11, 12, 0, 2.2, 44.45, 'metal', 0x4c4f52);

  // ---------- roof ----------
  caja(X0 + 0.02, X0 + 0.24, 10.1, YT, 0.7, 44.4, 'liso', ROJO);
  caja(X1 - 0.24, X1 - 0.02, 10.1, YT, 0.7, 44.4, 'concreto', 0xb3afa6);
  caja(X0 + 0.02, X1 - 0.02, 10.1, YT, 44.18, 44.4, 'concreto', 0xb9b4aa);
  inclinado(X0 + 0.24, X1 - 0.24, 10.13, 0.75, 10.52, 22.5, 'metal', 0x9da1a3);
  inclinado(X0 + 0.24, X1 - 0.24, 10.52, 22.5, 10.13, 44.18, 'metal', 0x9da1a3);
  for (let i = 0; i < 4; i++) {
    const x = 10.5 + i * 5.4;
    inclinado(x, x + 1, 10.24, 5, 10.5, 19.3, 'liso', 0xd3dadb);
    inclinado(x, x + 1, 10.5, 25.7, 10.24, 40, 'liso', 0xd3dadb);
  }
  caja(26.5, 28.3, 10.1, 11.05, 30, 31.6, 'metal', 0xb9bcbd);
  caja(22.6, 24, 10.1, 11.0, 34, 35.4, 'metal', 0xb9bcbd);
  techo(0.2, X0, 24.95, 44.25, 6.53, 'metal', 0x92979a);
  caja(0.05, 0.22, 6.5, 6.85, 24.8, 44.4, 'liso', 0xa8432b);
  caja(0.05, X0, 6.5, 6.85, 24.8, 24.97, 'liso', 0xa8432b);
  caja(0.05, X0, 6.5, 6.85, 44.23, 44.4, 'liso', 0xa8432b);
}
