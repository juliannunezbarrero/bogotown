export const medidas = { ancho: 10.2, fondo: 11, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x242427, NEGRO2 = 0x2c2c2f, LETRERO = 0x37322f, BLANCO = 0xe4e2dc;
  const CREMA = 0xcbc6ba, REJA = 0xd2cfc6, VID = 0x20262a, MARCO = 0x17181a;
  const H1 = 2.8, H = 7.05, XU = 10.08, XC = 9.6;

  // ---------- helpers: u runs along the face, p is its plane ----------
  const P = (c, u, y, p) => c === 'frente' ? [u, y, p] : [p, y, u];
  const fuera = (c, p, d) => c === 'frente' ? p - d : p + d;
  const q = (c, p, a, col, mat) =>
    cuad(P(c, a[0], a[1], p), P(c, a[2], a[3], p), P(c, a[4], a[5], p), P(c, a[6], a[7], p), mat || 'liso', col);
  const tri = (c, p, x0, y0, x1, y1, x2, y2, col) =>
    q(c, p, [(x0 + x1) / 2, (y0 + y1) / 2, x1, y1, x2, y2, x0, y0], col);
  const barra = (c, u0, u1, y0, y1, p, th, mat, col) => {
    if (c === 'frente') caja(u0, u1, y0, y1, p - th, p, mat, col);
    else caja(p, p + th, y0, y1, u0, u1, mat, col);
  };

  // ---------- massing ----------
  // ground floor, set back under the overhanging upper floor
  caja(0, XC, 0, H1, 0.9, 11, 'liso', NEGRO);
  caja(4.92, XC, 0, H1, 0.45, 0.9, 'liso', NEGRO);
  caja(0, 0.78, 0, H1, 0.3, 0.9, 'liso', NEGRO);
  caja(4.62, 4.92, 0, H1, 0.3, 0.9, 'liso', NEGRO);
  caja(9.6, 9.9, 0, H1, 0.3, 0.62, 'liso', NEGRO);
  caja(9.6, 9.9, 0, H1, 9.55, 11, 'liso', NEGRO);
  // upper floor
  caja(0, XU, H1, 6.65, 0, 11, 'liso', NEGRO);
  // soffit of the overhang
  cuad([0, H1, 0], [XU, H1, 0], [XU, H1, 0.92], [0, H1, 0.92], 'liso', 0x1c1c1e);
  cuad([XC, H1, 0.9], [XU, H1, 0.9], [XU, H1, 11], [XC, H1, 11], 'liso', 0x1c1c1e);
  // parapets, coping and roof
  caja(0, XU, 6.65, 6.97, 0, 0.2, 'liso', NEGRO);
  caja(0, XU, 6.65, 6.97, 10.8, 11, 'liso', NEGRO);
  caja(0, 0.2, 6.65, 6.97, 0.2, 10.8, 'liso', NEGRO);
  caja(XU - 0.2, XU, 6.65, 6.97, 0.2, 10.8, 'liso', NEGRO);
  caja(0, XU + 0.04, 6.97, H, -0.04, 0.24, 'concreto', 0x3b3d3a);
  caja(0, XU + 0.04, 6.97, H, 10.76, 11, 'concreto', 0x3b3d3a);
  caja(0, 0.24, 6.97, H, 0.24, 10.76, 'concreto', 0x3b3d3a);
  caja(XU - 0.24, XU + 0.04, 6.97, H, 0.24, 10.76, 'concreto', 0x3b3d3a);
  techo(0.2, XU - 0.2, 0.2, 10.8, 6.67, 'concreto', 0x77756f);

  // ---------- upper windows with printed film ----------
  const Y0 = 3.38, Y1 = 5.78;
  const ventanal = (cortes) => {
    for (let i = 0; i < 3; i++)
      ventana('frente', cortes[i], cortes[i + 1], Y0, Y1, 0, { vidrio: VID, marco: MARCO, grosor: 0.045, saliente: 0.06 });
  };
  ventanal([0.66, 1.85, 3.15, 4.45]);
  ventanal([5.22, 6.72, 8.05, 9.7]);
  const F = -0.045, F2 = -0.05, F3 = -0.055;
  // left picture: brake disc, hand and yellowish background
  q('frente', F, [3.2, 3.43, 4.4, 3.43, 4.4, 5.73, 3.2, 5.73], 0x77744a);
  q('frente', F2, [3.2, 4.6, 3.75, 4.2, 4.1, 5.73, 3.2, 5.73], 0x5a5838);
  q('frente', F2, [3.2, 3.43, 3.95, 3.43, 3.75, 3.95, 3.2, 4.35], 0xa59b6c);
  q('frente', F, [2.05, 4.05, 2.45, 3.75, 3.1, 3.5, 3.1, 4.4], 0xb3a877);
  q('frente', F2, [2.05, 4.05, 3.1, 4.3, 2.85, 4.72, 2.4, 4.62], 0xc2b788);
  q('frente', F, [0.9, 3.43, 1.5, 3.43, 1.6, 4.55, 0.85, 4.45], 0x69787c);
  q('frente', F2, [1.0, 3.55, 1.35, 3.55, 1.42, 4.4, 0.98, 4.35], 0x333b3f);
  q('frente', F, [1.6, 3.43, 1.76, 3.43, 1.8, 4.75, 1.66, 4.75], 0x8b989a);
  q('frente', F, [1.92, 4.3, 2.06, 4.2, 2.1, 5.1, 1.95, 5.1], 0x59666a);
  // right picture: two hands with a tool
  q('frente', F, [5.28, 3.5, 6.0, 3.43, 6.05, 3.95, 5.28, 4.12], 0xada16f);
  q('frente', F2, [5.95, 3.43, 6.67, 3.43, 6.67, 4.35, 6.1, 4.2], 0xbdb07c);
  q('frente', F, [6.77, 3.43, 7.2, 3.43, 7.35, 3.95, 6.77, 4.25], 0xb0a36f);
  q('frente', F, [6.95, 4.25, 7.4, 3.95, 8.0, 4.25, 7.75, 4.75], 0xc3b886);
  q('frente', F, [7.45, 3.62, 7.95, 3.5, 8.0, 4.3, 7.4, 4.15], 0xa99d69);
  q('frente', F3, [7.2, 4.02, 7.28, 3.94, 8.0, 4.38, 7.95, 4.48], 0x1b1d1f);
  q('frente', F, [6.8, 4.3, 6.92, 4.3, 6.96, 5.35, 6.84, 5.35], 0x67777b);
  q('frente', F, [8.4, 3.43, 9.1, 3.43, 9.62, 4.2, 9.62, 4.7], 0x39464a);
  q('frente', F, [9.2, 4.7, 9.64, 4.4, 9.64, 5.73, 9.35, 5.73], 0x48575a);

  // auteco mountain logo
  const montana = (c, p, u, y, w, h, fondo) => {
    tri(c, p, u, y, u + w, y, u + w * 0.45, y + h, BLANCO);
    tri(c, fuera(c, p, 0.006), u + w * 0.3, y + h * 0.12, u + w * 0.66, y + h * 0.12, u + w * 0.47, y + h * 0.55, fondo);
  };
  const film = (a, b, t0, t1) => {
    montana('frente', -0.07, a + 0.12, 5.12, 0.62, 0.24, 0x1d2124);
    aviso('frente', a, b, 4.86, 5.1, -0.07, 'auteco', { fondo: 0x1d2124, tinta: 0xf0f0ec });
    aviso('frente', t0 + 0.3, t1 - 0.35, 5.16, 5.34, -0.072, '¡TU MOTO EN LAS', { fondo: 0x2b2e2c, tinta: 0xf0f0ec });
    aviso('frente', t0, t1, 4.9, 5.15, -0.072, 'MEJORES MANOS!', { fondo: 0x2b2e2c, tinta: 0xf0f0ec });
  };
  film(0.94, 1.76, 2.12, 4.2);
  film(5.55, 6.45, 6.95, 9.25);

  // extractor fan in the last pane
  const fx = 8.62, fy = 5.52;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    q('frente', -0.075, [fx + 0.17 * Math.cos(a), fy + 0.17 * Math.sin(a), fx + 0.23 * Math.cos(a), fy + 0.23 * Math.sin(a),
      fx + 0.23 * Math.cos(b), fy + 0.23 * Math.sin(b), fx + 0.17 * Math.cos(b), fy + 0.17 * Math.sin(b)], 0xbdbbb0, 'metal');
  }
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 0.4, b = a + 0.6;
    q('frente', -0.07, [fx + 0.03 * Math.cos(a), fy + 0.03 * Math.sin(a), fx + 0.18 * Math.cos(a), fy + 0.18 * Math.sin(a),
      fx + 0.18 * Math.cos(b), fy + 0.18 * Math.sin(b), fx + 0.03 * Math.cos(b), fy + 0.03 * Math.sin(b)], 0xaaa89e, 'metal');
  }

  // ---------- brand sign, on the front and wrapped on the side ----------
  const letrero = (c, o, pared, th) => {
    barra(c, 2.95 + o, (c === 'frente' ? XU : 10.15 + o), 5.88, 6.88, pared, th, 'liso', LETRERO);
    const p = fuera(c, pared, th + 0.012), op = { fondo: LETRERO, tinta: 0xeeece6 };
    const t = (a, b, y0, y1, s) => aviso(c, a + o, b + o, y0, y1, p, s, op);
    montana(c, p, 3.58 + o, 6.56, 0.9, 0.26, LETRERO);
    t(3.48, 4.56, 6.29, 6.55, 'auteco');
    t(3.55, 4.5, 6.13, 6.26, 'MOTOSERVANTES');
    t(3.45, 4.62, 5.94, 6.07, 'TALLER AUTORIZADO');
    // Victory wings
    const v = 5.32 + o;
    for (const s of [-1, 1]) {
      q(c, p, [v + s * 0.05, 6.58, v + s * 0.33, 6.7, v + s * 0.27, 6.63, v + s * 0.05, 6.51], BLANCO);
      q(c, p, [v + s * 0.05, 6.48, v + s * 0.25, 6.59, v + s * 0.18, 6.51, v + s * 0.05, 6.42], BLANCO);
      q(c, p, [v, 6.33, v + s * 0.04, 6.4, v + s * 0.13, 6.68, v + s * 0.06, 6.66], BLANCO);
    }
    t(5.7, 7.42, 6.42, 6.72, 'VICTORY');
    t(6.05, 7.12, 6.24, 6.38, 'MOTORCYCLES');
    t(5.32, 6.02, 5.94, 6.08, 'KYMCO');
    t(7.1, 7.8, 5.95, 6.1, 'Kawasaki');
    t(7.86, 8.7, 6.38, 6.72, 'TVS');
    t(8.98, 9.5, 5.95, 6.1, 'Benelli');
    // TVS horse
    const h = 8.78 + o;
    q(c, p, [h + 0.2, 6.5, h + 0.62, 6.52, h + 0.68, 6.64, h + 0.26, 6.6], BLANCO);
    q(c, p, [h + 0.58, 6.56, h + 0.86, 6.64, h + 0.8, 6.73, h + 0.64, 6.7], BLANCO);
    q(c, p, [h, 6.42, h + 0.05, 6.39, h + 0.34, 6.53, h + 0.24, 6.58], BLANCO);
    q(c, p, [h + 0.56, 6.53, h + 0.86, 6.45, h + 0.87, 6.49, h + 0.64, 6.59], BLANCO);
  };
  letrero('frente', 0, 0, 0.12);
  letrero('der', -2.85, XU, 0.08);

  // ---------- entrance (white portal with roller shutters) ----------
  caja(0.78, 0.92, 0, 2.45, 0.32, 0.9, 'liso', CREMA);
  caja(2.55, 2.67, 0, 2.45, 0.32, 0.9, 'liso', CREMA);
  caja(4.45, 4.62, 0, 2.45, 0.32, 0.9, 'liso', CREMA);
  caja(0.78, 4.62, 2.45, H1, 0.32, 0.9, 'liso', CREMA);
  cuad([0.78, 2.45, 0.32], [4.62, 2.45, 0.32], [4.62, 2.45, 0.9], [0.78, 2.45, 0.9], 'liso', 0x8d897f);
  for (const [a, b] of [[0.92, 2.55], [2.67, 4.45]]) {
    for (let i = 0; i < 4; i++)
      caja(a, b, 2.17 + i * 0.07, 2.23 + i * 0.07, 0.4 + (i % 2) * 0.012, 0.46, 'metal', i % 2 ? 0xaaa69c : 0xbcb8ae);
    for (let i = 0; i < 6; i++) {
      const g = a + 0.12 + i * 0.22;
      q('frente', 0.39, [g, 2.22, g + 0.05, 2.2, g + 0.17, 2.4, g + 0.11, 2.42], 0x76528a);
    }
  }
  ventana('frente', 0.92, 2.55, 0.08, 2.44, 0.9, { vidrio: 0x191d20, marco: 0x4a4b4b, grosor: 0.05, nx: 2, ny: 3 });
  ventana('frente', 2.67, 4.45, 0.04, 2.44, 0.9, { vidrio: 0x15181b, marco: 0x3a3b3c, grosor: 0.05, nx: 2 });
  // counter and posters just inside the opening
  caja(0.92, 2.55, 0, 0.85, 0.72, 0.9, 'liso', 0x3b3e40);
  pano('frente', 3.95, 4.36, 0.75, 1.45, 0.83, 'liso', 0x2d5a94);
  pano('frente', 3.95, 4.36, 1.5, 1.95, 0.83, 'liso', 0xb9c2c6);
  // purple tag on the right jamb
  q('frente', 0.31, [4.48, 1.2, 4.56, 1.15, 4.6, 1.95, 4.5, 2.0], 0x8a6aa0);
  q('frente', 0.31, [0.8, 1.5, 0.86, 1.45, 0.9, 1.95, 0.82, 1.9], 0x8a6aa0);

  // ---------- white lattice grilles ----------
  const reja = (c, a0, a1, y0, y1, p, cortes) => {
    const g = 0.05, pl = fuera(c, p, 0.08), k = 1.55, w = 0.03, paso = 0.32;
    barra(c, a0, a1, y0, y0 + g, p, 0.1, 'metal', REJA);
    barra(c, a0, a1, y1 - g, y1, p, 0.1, 'metal', REJA);
    barra(c, a0, a1, 1.38, 1.43, p, 0.1, 'metal', REJA);
    for (const u of cortes) barra(c, u - g / 2, u + g / 2, y0, y1, p, 0.1, 'metal', REJA);
    const alto = y1 - y0, corr = alto / k;
    const n = Math.ceil((a1 - a0 + corr) / paso);
    for (let i = 1; i < n; i++) {
      const s = a0 - corr + i * paso;
      const ua = Math.max(a0, s), ub = Math.min(a1 - w, s + corr);
      if (ub - ua < 0.06) continue;
      const ya = y0 + (ua - s) * k, yb = y0 + (ub - s) * k;
      q(c, pl, [ua, ya, ua + w, ya, ub + w, yb, ub, yb], REJA, 'metal');
      q(c, pl, [ua, y0 + y1 - ya, ua + w, y0 + y1 - ya, ub + w, y0 + y1 - yb, ub, y0 + y1 - yb], REJA, 'metal');
    }
  };
  // front shop window
  const cf = [4.96, 5.4, 6.72, 8.3, 9.56];
  for (let i = 0; i < 4; i++)
    ventana('frente', cf[i], cf[i + 1], 0.15, 2.7, 0.45, { vidrio: 0x2a3033, marco: 0x55575a, grosor: 0.04, saliente: 0.03 });
  reja('frente', 4.93, 9.6, 0.1, 2.75, 0.45, cf);
  pano('frente', 5.6, 6.25, 2.02, 2.24, 0.405, 'liso', 0xc9c7bd);
  pano('frente', 6.42, 6.68, 2.02, 2.22, 0.405, 'liso', 0xd6d3cb);
  pano('frente', 7.1, 7.5, 2.2, 2.4, 0.405, 'liso', 0xc9c7bd);
  pano('frente', 5.0, 5.2, 1.7, 2.05, 0.405, 'liso', 0x5d7ea6);
  pano('frente', 6.9, 8.1, 0.5, 0.85, 0.405, 'liso', 0x2b4c6e);
  // side shop windows
  const cs = [0.66, 1.7, 3.0, 4.3, 5.4, 6.7, 8.2];
  for (let i = 0; i < 6; i++)
    ventana('der', cs[i], cs[i + 1], 0.2, 2.7, XC, { vidrio: 0x2a3033, marco: 0x55575a, grosor: 0.04, saliente: 0.03 });
  reja('der', 0.63, 8.24, 0.12, 2.75, XC, cs);
  aviso('der', 1.75, 2.95, 1.05, 2.35, XC + 0.05, 'TVS', { fondo: 0xc4c5c2, tinta: 0x9b3a38 });
  pano('der', 3.05, 4.25, 1.05, 2.35, XC + 0.045, 'liso', 0x26282b);
  montana('der', XC + 0.055, 3.25, 1.78, 0.8, 0.3, 0x26282b);
  aviso('der', 3.12, 4.18, 1.42, 1.74, XC + 0.055, 'auteco', { fondo: 0x26282b, tinta: 0xeeece6 });
  // white metal side door
  caja(XC, XC + 0.1, 0.05, 2.75, 8.3, 9.55, 'metal', 0xc9c7bf);
  for (let i = 1; i < 6; i++)
    caja(XC + 0.1, XC + 0.13, 0.1, 2.7, 8.3 + i * 0.208 - 0.015, 8.3 + i * 0.208 + 0.015, 'metal', 0xaeaca4);
  caja(XC + 0.1, XC + 0.15, 1.15, 1.35, 9.35, 9.4, 'metal', 0x3c3c3c);
  // concrete plinths
  caja(4.92, 9.6, 0, 0.1, 0.33, 0.45, 'concreto', 0x6f6d68);
  caja(XC, 9.75, 0, 0.12, 0.62, 9.55, 'concreto', 0x6f6d68);

  // ---------- graffiti on the ground-floor piers ----------
  const tag = (a, b, y0, y1, s, col) => aviso('frente', a, b, y0, y1, 0.288, s, { fondo: NEGRO, tinta: col });
  tag(0.06, 0.74, 1.85, 2.25, 'ZAEK', 0x9fc0cc);
  tag(0.12, 0.7, 1.42, 1.7, 'DABS', 0x8fb4c4);
  tag(0.06, 0.5, 0.85, 1.25, 'SKE', 0xa9c4cc);
  tag(0.08, 0.74, 0.3, 0.65, 'KYDRO', 0x6fb0c6);
  q('frente', 0.286, [0.52, 0.8, 0.57, 0.8, 0.72, 1.25, 0.66, 1.28], 0x9a9c3c);
  const letras = ['I', 'M', 'U', 'A'];
  for (let i = 0; i < 4; i++) tag(4.67, 4.88, 1.8 - i * 0.24, 2.0 - i * 0.24, letras[i], 0x5fa08a);
  for (let i = 0; i < 5; i++) {
    const y = 0.8 + i * 0.25;
    q('frente', 0.29, [9.64, y, 9.68, y - 0.03, 9.86, y + 0.15, 9.82, y + 0.18], 0x8d9ba0);
    q('der', 9.91, [0.34, y + 0.1, 0.38, y + 0.07, 0.58, y + 0.2, 0.54, y + 0.23], 0x8d9ba0);
  }

  // ---------- weathering and small fixtures ----------
  caja(0.1, 0.3, 3.3, 3.52, -0.1, 0, 'liso', 0xb9b3a2);
  const desc = (c, p, u, y, s, col) =>
    q(c, p, [u, y, u + s, y + s * 0.15, u + s * 0.8, y + s * 0.6, u + s * 0.1, y + s * 0.5], col);
  const manchas = [[5.0, 4.05, 0.15], [0.58, 4.95, 0.09], [0.15, 2.92, 0.1], [8.45, 3.08, 0.2], [8.75, 2.96, 0.12],
    [9.05, 3.0, 0.22], [9.4, 2.9, 0.15], [9.75, 2.95, 0.2], [8.1, 2.92, 0.12], [9.2, 3.16, 0.1]];
  for (const m of manchas) desc('frente', -0.01, m[0], m[1], m[2], 0xb5b3ac);
  for (let i = 0; i < 9; i++)
    desc('frente', -0.045, 4.2 + i * 0.27, 6.98, 0.1 + (i % 3) * 0.02, i % 2 ? 0x8b8d80 : 0x6c7064);
  // peeling diagonal streak on the side wall
  for (let i = 0; i < 16; i++)
    desc('der', XU + 0.01, 2.25 + i * 0.055 + (i % 3) * 0.09, 3.5 + i * 0.14, 0.12 + (i % 4) * 0.03, i % 2 ? 0x5e5d59 : 0x76746e);
  // slightly lighter repainted patches on the side
  pano('der', 7.4, 10.6, 3.0, 5.6, XU + 0.006, 'liso', NEGRO2);

  // blank party walls: thin floor line on the left and back
  pano('fondo', 0.3, 9.4, 0.1, 2.7, 11, 'concreto', 0x4a4a4a);
}
