export const medidas = { ancho: 9.1, fondo: 24.5, alto: 20.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x323137, GRIS = 0x55555a, MADERA = 0x49322d, LISTON = 0x5c4038;
  const VID = 0x5d6a74, MARCO = 0x222226, ACERO = 0x4a4f58, ZOCALO = 0x3c3a3c;
  const L = 0.1, R = 9.0, ZB = 24.4;

  // ---------- main volumes ----------
  caja(L, R, 0, 7.4, 1.2, ZB, 'liso', NEGRO);
  caja(L, R, 7.4, 9.8, 3.6, ZB, 'liso', GRIS);
  // projecting second-floor box
  caja(L, R, 3.35, 7.4, 0.25, 1.2, 'liso', NEGRO);
  caja(L, R, 3.35, 4.0, 0, 0.25, 'liso', NEGRO);
  caja(L, R, 6.55, 7.85, 0, 0.25, 'liso', NEGRO);
  caja(L, 0.7, 4.0, 6.55, 0, 0.25, 'liso', NEGRO);
  caja(8.45, R, 4.0, 6.55, 0, 0.25, 'liso', NEGRO);
  // terrace parapets
  caja(L, 0.3, 7.4, 7.85, 0.25, 3.6, 'liso', NEGRO);
  caja(8.8, R, 7.4, 7.85, 0.25, 1.2, 'liso', NEGRO);
  techo(0.3, 5.5, 0.25, 3.6, 7.42, 'concreto', 0x77736d);

  // large showroom window
  ventana('frente', 0.72, 4.6, 4.02, 6.53, 0.25, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 4.6, 8.43, 4.02, 6.53, 0.25, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('der', 0.3, 1.1, 4.0, 6.55, R, {vidrio: VID, marco: MARCO});

  // sign band
  aviso('frente', 1.75, 7.25, 7.12, 7.68, -0.02, 'PISOS EN MADERA', {fondo: NEGRO, tinta: 0xd8d8d6});
  pano('frente', 8.1, 8.62, 7.15, 7.6, -0.02, 'liso', 0x79583a);
  for (let i = 1; i < 4; i++) pano('frente', 8.1, 8.62, 7.15 + i * 0.11, 7.17 + i * 0.11, -0.035, 'liso', 0x33251d);

  // ---------- ground floor ----------
  caja(L, R, 2.75, 3.35, 1.08, 1.2, 'liso', MADERA);
  for (let x = 0.2; x < 8.95; x += 0.2) caja(x, x + 0.07, 2.75, 3.35, 1.03, 1.08, 'liso', LISTON);
  caja(L, 0.85, 0, 2.75, 1.02, 1.2, 'liso', ZOCALO);
  caja(5.6, 5.98, 0, 2.75, 1.05, 1.2, 'liso', MADERA);
  caja(8.68, R, 0, 2.75, 1.05, 1.2, 'liso', MADERA);
  for (let i = 0; i < 3; i++) {
    caja(5.63 + i * 0.12, 5.7 + i * 0.12, 0, 2.75, 1.0, 1.05, 'liso', LISTON);
    caja(8.7 + i * 0.1, 8.76 + i * 0.1, 0, 2.75, 1.0, 1.05, 'liso', LISTON);
  }
  caja(0.85, 2.5, 0, 0.15, 1.08, 1.2, 'concreto', ZOCALO);
  caja(3.9, 5.6, 0, 0.15, 1.08, 1.2, 'concreto', ZOCALO);
  caja(5.98, 8.68, 0, 0.3, 1.08, 1.2, 'concreto', ZOCALO);
  ventana('frente', 0.87, 2.5, 0.15, 2.73, 1.2, {vidrio: VID, marco: MARCO});
  ventana('frente', 2.5, 3.9, 0.03, 2.73, 1.2, {vidrio: 0x4d585f, marco: MARCO, nx: 2});
  caja(3.09, 3.12, 0.9, 1.6, 1.08, 1.2, 'metal', 0xa0a0a0);
  caja(3.28, 3.31, 0.9, 1.6, 1.08, 1.2, 'metal', 0xa0a0a0);
  ventana('frente', 3.9, 5.58, 0.15, 2.73, 1.2, {vidrio: VID, marco: MARCO});
  ventana('frente', 6.0, 8.66, 0.3, 2.73, 1.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- timber-clad tower ----------
  const TX = 5.5, TZ = 1.2, TB = 6.6, TH = 12.0;
  caja(TX, R, 7.4, TH, TZ, TB, 'liso', MADERA);
  pano('der', TZ, TB, 0, 7.4, R + 0.01, 'liso', MADERA);
  for (let i = 0; i < 24; i++) {
    const x = TX + 0.02 + i * 0.145;
    caja(x, x + 0.06, 7.4, TH, TZ - 0.045, TZ, 'liso', LISTON);
  }
  for (let i = 0; i < 36; i++) {
    const z = TZ + 0.03 + i * 0.149;
    caja(R, R + 0.045, 0, TH, z, z + 0.06, 'liso', LISTON);
  }
  for (let i = 0; i < 18; i++) {
    const z = TZ + 0.05 + i * 0.3;
    caja(TX - 0.04, TX, 7.4, TH, z, z + 0.08, 'liso', LISTON);
  }
  caja(TX - 0.04, R + 0.05, TH, TH + 0.08, TZ - 0.05, TB, 'metal', 0x352825);
  aviso('frente', 5.8, 8.75, 10.5, 11.2, TZ - 0.06, 'Albornoz', {fondo: MADERA, tinta: 0xe6e3e0});
  // narrow louvred openings
  for (let i = 0; i < 3; i++) {
    const x = 6.1 + i * 0.95;
    pano('frente', x, x + 0.55, 9.1, 9.5, TZ - 0.055, 'vidrio', i ? 0x4c4548 : 0xaeb6bd);
    for (let k = 1; k < 4; k++) pano('frente', x + k * 0.14 - 0.02, x + k * 0.14 + 0.02, 9.1, 9.5, TZ - 0.065, 'liso', MADERA);
  }
  // big "A" emblem on the right side
  const ax = R + 0.07;
  cuad([ax, 8.7, 2.5], [ax, 8.7, 3.05], [ax, 11.2, 4.05], [ax, 11.2, 3.5], 'liso', 0xf0eeea);
  cuad([ax, 11.2, 3.5], [ax, 11.2, 4.15], [ax, 8.7, 5.2], [ax, 8.7, 4.6], 'liso', 0xb87955);

  // ---------- set-back third floor ----------
  ventana('frente', 0.5, 5.35, 7.55, 9.4, 3.6, {vidrio: 0x53677c, marco: MARCO, nx: 5});
  caja(L, TX, 9.8, 10.02, 2.5, 6.6, 'liso', 0x3d2d29);
  for (let i = 0; i < 12; i++) {
    const x = 0.25 + i * 0.44;
    caja(x, x + 0.09, 9.65, 9.8, 2.55, 3.6, 'liso', 0x563c32);
  }
  caja(0.2, 0.32, 7.42, 9.8, 2.6, 2.72, 'metal', MARCO);
  baranda('izq', 0.3, 3.5, 7.85, 0.2, {alto: 0.75, color: 0x35373a, cada: 0.2});
  baranda('frente', 0.3, 5.4, 7.85, 0.15, {alto: 0.45, color: 0x35373a, cada: 0.3});
  caja(0.35, 5.3, 7.42, 7.85, 0.3, 0.75, 'concreto', 0x4b4a48);
  for (let i = 0; i < 9; i++) {
    const h = i < 3 ? 0.75 - i * 0.14 : 0.2 + (i % 3) * 0.08;
    caja(0.4 + i * 0.54, 0.82 + i * 0.54, 7.85, 7.85 + h, 0.34, 0.7, 'liso', i % 2 ? 0x59633a : 0x46532f);
  }

  // ---------- right side, rear wing ----------
  rejilla(6.9, 24.1, 3.8, 9.5, 8, 2, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R, {vidrio: 0x74818c, marco: 0x34363a, nx: 2, ny: 2, grosor: 0.05});
  }, {margenX: 0.07, margenY: 0.14});
  rejilla(7.2, 24, 1.2, 2.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, R, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.7, margenY: 0});
  caja(8.98, 9.06, 3.35, 3.6, TB, ZB, 'liso', 0x3b3b40);

  // ---------- left party wall ----------
  pano('izq', 1.2, ZB, 0, 7.4, L - 0.01, 'concreto', 0x5b5a5c);
  caja(0.05, L, 7.3, 7.42, 3.6, ZB, 'liso', 0x3f3f43);
  rejilla(13, 24, 8.1, 9.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, L, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }, {margenX: 0.8, margenY: 0});

  // ---------- back ----------
  rejilla(0.5, 8.6, 3.7, 9.5, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.25, margenY: 0.45});
  ventana('fondo', 0.9, 2.1, 0.03, 2.4, ZB, {vidrio: 0x3f464b, marco: MARCO});
  ventana('fondo', 3.4, 8.2, 0.9, 2.5, ZB, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- roof ----------
  techo(0.3, 8.8, 6.6, 24.2, 9.83, 'concreto', 0x77756f);
  caja(L, 0.3, 9.8, 10.1, 6.6, ZB, 'liso', 0x3d3d42);
  caja(8.8, R, 9.8, 10.1, 6.6, ZB, 'liso', 0x3d3d42);
  caja(0.3, 8.8, 9.8, 10.1, 24.2, ZB, 'liso', 0x3d3d42);
  caja(4.8, 8.3, 9.8, 11.0, 14, 18.5, 'liso', GRIS);
  caja(4.4, 8.8, 11.0, 11.18, 13.4, 19.1, 'liso', 0x343338);
  ventana('der', 14.4, 18.1, 10.2, 10.85, 8.3, {vidrio: VID, marco: MARCO, nx: 4});
  caja(1.2, 2.6, 9.8, 10.7, 19.5, 21, 'metal', 0x90928f);

  // ---------- oblique rooftop billboard ----------
  const LEN = 8.006, dx = 2.8 / LEN, dz = 7.5 / LEN, nx = dz, nz = -dx;
  const BY = 15.8, BH = 4.2;
  // u along the panel from the street end, v above its base, w outward
  const P = (u, v, w) => [0.8 + dx * u + nx * w, BY + v, 4 + dz * u + nz * w];
  const barra = (a, b, t, c) => {
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const m = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]);
    const ref = Math.abs(d[1]) / m > 0.9 ? [1, 0, 0] : [0, 1, 0];
    let s = [d[1] * ref[2] - d[2] * ref[1], d[2] * ref[0] - d[0] * ref[2], d[0] * ref[1] - d[1] * ref[0]];
    const sm = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]);
    s = s.map(q => q / sm * t / 2);
    const r = [(d[1] * s[2] - d[2] * s[1]) / m, (d[2] * s[0] - d[0] * s[2]) / m, (d[0] * s[1] - d[1] * s[0]) / m];
    [s, r].forEach(o => cuad(
      [a[0] - o[0], a[1] - o[1], a[2] - o[2]], [b[0] - o[0], b[1] - o[1], b[2] - o[2]],
      [b[0] + o[0], b[1] + o[1], b[2] + o[2]], [a[0] + o[0], a[1] + o[1], a[2] + o[2]], 'metal', c));
  };
  // octagonal column
  const px = 3.2, pz = 12, pr = 0.34;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    const xa = px + pr * Math.cos(a), za = pz + pr * Math.sin(a);
    const xb = px + pr * Math.cos(b), zb = pz + pr * Math.sin(b);
    cuad([xa, 9.8, za], [xb, 9.8, zb], [xb, 16.6, zb], [xa, 16.6, za], 'metal', 0x343c4a);
  }
  techo(px - 0.25, px + 0.25, pz - 0.25, pz + 0.25, 16.6, 'metal', 0x343c4a);
  caja(2.7, 3.7, 9.8, 10.0, 11.5, 12.5, 'metal', ACERO);
  // main beam and long props
  barra([px, 15.2, pz], P(0, -0.6, -0.3), 0.3, ACERO);
  barra([px, 15.2, pz], P(LEN, -0.6, 0.3), 0.3, ACERO);
  barra([2.3, 9.8, 9.6], P(4.2, -0.6, -0.3), 0.13, ACERO);
  // panel
  cuad(P(0, 0, 0), P(LEN, 0, 0), P(LEN, BH, 0), P(0, BH, 0), 'liso', 0xe3ad2c);
  cuad(P(0, 0, -0.06), P(LEN, 0, -0.06), P(LEN, BH, -0.06), P(0, BH, -0.06), 'metal', 0x81837f);
  cuad(P(0, BH, 0), P(LEN, BH, 0), P(LEN, BH, -0.06), P(0, BH, -0.06), 'metal', ACERO);
  // frame behind the panel, brackets and catwalk
  for (let i = 0; i <= 8; i++) {
    const u = 0.04 + i * (LEN - 0.08) / 8;
    barra(P(u, -0.6, -0.6), P(u, BH - 0.1, -0.6), 0.07, ACERO);
    barra(P(u, -0.6, -0.6), P(u, -0.1, 0.8), 0.08, ACERO);
    barra(P(u, -0.6, -0.3), P(u, 0.1, -0.05), 0.08, ACERO);
    for (let k = 0; k < 4; k++) barra(P(u, k * 1.35, -0.6), P(u, k * 1.35, -0.03), 0.05, ACERO);
    if (i < 8) barra(P(u, 0, -0.6), P(u + 0.99, 1.35, -0.6), 0.05, ACERO);
  }
  for (let k = 0; k < 4; k++) barra(P(0, k * 1.35, -0.6), P(LEN, k * 1.35, -0.6), 0.06, ACERO);
  barra(P(0, -0.6, -0.6), P(LEN, -0.6, -0.6), 0.1, ACERO);
  barra(P(0, -0.1, 0.8), P(LEN, -0.1, 0.8), 0.08, ACERO);
  cuad(P(0, -0.12, 0.25), P(LEN, -0.12, 0.25), P(LEN, -0.1, 0.8), P(0, -0.1, 0.8), 'metal', 0x6a6e73);
  cuad(P(0, -0.12, 0.25), P(LEN, -0.12, 0.25), P(LEN, 0, 0), P(0, 0, 0), 'metal', 0x6a6e73);

  // billboard artwork
  const TINTA = 0x2b3565;
  const elipse = (cu, cv, ru, rv, w, c) => {
    const p = (i) => P(cu + ru * Math.cos(i * Math.PI / 8), cv + rv * Math.sin(i * Math.PI / 8), w);
    for (let i = 0; i < 8; i++) cuad(p(i), p(i + 1), p(15 - i), p(16 - i), 'liso', c);
  };
  const trazo = (a, b, t, w, c) => {
    const du = b[0] - a[0], dv = b[1] - a[1], m = Math.sqrt(du * du + dv * dv);
    const eu = du / m * t / 2, ev = dv / m * t / 2;
    cuad(P(a[0] - eu - ev, a[1] - ev + eu, w), P(b[0] + eu - ev, b[1] + ev + eu, w),
      P(b[0] + eu + ev, b[1] + ev - eu, w), P(a[0] - eu + ev, a[1] - ev - eu, w), 'liso', c);
  };
  const O = [[0.1, 0], [0.5, 0], [0.6, 0.15], [0.6, 0.5], [0.5, 0.65], [0.1, 0.65], [0, 0.5], [0, 0.15], [0.1, 0]];
  const LETRAS = {
    m: [[[0, 0], [0, 0.65], [0.65, 0.65], [0.65, 0]], [[0.33, 0.65], [0.33, 0]]],
    e: [[[0.55, 0], [0.1, 0], [0, 0.15], [0, 0.5], [0.1, 0.65], [0.5, 0.65], [0.6, 0.5], [0.6, 0.33], [0, 0.33]]],
    r: [[[0, 0], [0, 0.65], [0.45, 0.65]]],
    c: [[[0.55, 0], [0.1, 0], [0, 0.15], [0, 0.5], [0.1, 0.65], [0.55, 0.65]]],
    a: [[[0.05, 0.65], [0.6, 0.65], [0.6, 0], [0, 0], [0, 0.35], [0.6, 0.35]]],
    d: [O, [[0.6, 0], [0.6, 1]]],
    o: [O],
    l: [[[0.3, 0], [0.3, 1]]],
    i: [[[0.3, 0], [0.3, 0.65]], [[0.3, 0.85], [0.3, 0.95]]],
    b: [O, [[0, 0], [0, 1]]],
    n: [[[0, 0], [0, 0.65], [0.5, 0.65], [0.6, 0.5], [0.6, 0]]],
    g: [O, [[0.6, 0.65], [0.6, -0.3], [0.05, -0.3]]],
    t: [[[0.25, 1], [0.25, 0], [0.55, 0]], [[0, 0.65], [0.55, 0.65]]],
    E: [[[0.6, 0], [0, 0], [0, 1], [0.6, 1]], [[0, 0.5], [0.5, 0.5]]],
    B: [[[0, 0], [0, 1], [0.5, 1], [0.58, 0.75], [0.5, 0.52], [0, 0.52]], [[0.5, 0.52], [0.62, 0.27], [0.5, 0], [0, 0]]],
    '\'': [[[0.25, 0.82], [0.42, 1]]]
  };
  const texto = (s, u0, v0, h, paso, t) => {
    let u = u0;
    for (const ch of s) {
      const g = LETRAS[ch];
      if (g) g.forEach(pl => {
        for (let i = 0; i + 1 < pl.length; i++) {
          trazo([u + pl[i][0] * h * 0.85, v0 + pl[i][1] * h], [u + pl[i + 1][0] * h * 0.85, v0 + pl[i + 1][1] * h], t, 0.03, TINTA);
        }
      });
      u += paso;
    }
  };
  elipse(1.85, 3.15, 0.78, 0.55, 0.02, TINTA);
  elipse(1.85, 3.15, 0.69, 0.46, 0.03, 0xf0eee6);
  elipse(1.85, 3.36, 0.52, 0.21, 0.04, 0x5877ae);
  trazo([1.3, 3.2], [1.8, 3.0], 0.07, 0.05, TINTA);
  trazo([1.8, 3.0], [2.4, 3.22], 0.07, 0.05, TINTA);
  texto('mercado', 0.6, 1.75, 0.55, 0.37, 0.085);
  texto('libre', 1.0, 1.0, 0.55, 0.37, 0.085);
  texto('En Bogota', 3.95, 2.25, 0.72, 0.42, 0.115);
  // accent over the final a
  texto('\'', 3.95 + 8 * 0.42, 2.25, 0.72, 0.42, 0.09);
  // blue pill with a line of small white lettering
  cuad(P(4.2, 1.1, 0.02), P(7.3, 1.1, 0.02), P(7.3, 1.8, 0.02), P(4.2, 1.8, 0.02), 'liso', 0x344f9f);
  elipse(4.2, 1.45, 0.35, 0.35, 0.02, 0x344f9f);
  elipse(7.3, 1.45, 0.35, 0.35, 0.02, 0x344f9f);
  for (let i = 0; i < 18; i++) {
    if (i === 6 || i === 9 || i === 12) continue;
    const u = 4.2 + i * 0.175;
    trazo([u, 1.34], [u, 1.56], 0.045, 0.035, 0xf2f2f2);
    trazo([u + 0.02, i % 2 ? 1.56 : 1.34], [u + 0.08, i % 2 ? 1.56 : 1.34], 0.04, 0.035, 0xf2f2f2);
  }
  trazo([4.4, 0.65], [7.1, 0.65], 0.035, 0.03, 0x8c7639);
}
