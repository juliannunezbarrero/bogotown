export const medidas = { ancho: 18, fondo: 31.4, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xbcbdc0, MURO2 = 0xb0b2b6, JUNTA = 0x92959a, NEGRO = 0x24272b;
  const CORT = 0xc3d0ca, OSC = 0x20262b, BLANCO = 0xf1f2f2, REMATE = 0xa3a5a8;
  const ZL = 2.75, ZR = 0.12, XS = 10.1, ZB = 31.2;
  const HL = 6.3, HR = 5.6, HT = 6.0;

  // ---------- main volumes ----------
  caja(0, XS, 0, HT, ZL, ZB, 'concreto', MURO);
  caja(XS, 18, 0, HT, ZL, ZB, 'concreto', MURO);
  caja(XS, 18, 0, HR, ZR, ZL, 'concreto', MURO);

  // left wing parapets
  caja(0, XS, HT, HL, ZL, ZL + 0.2, 'concreto', MURO);
  caja(0, 0.2, HT, HL, ZL + 0.2, ZB, 'concreto', MURO);
  caja(0.2, 17.8, HT, HL, ZB - 0.2, ZB, 'concreto', MURO);
  caja(17.8, 18, HT, HL, 14, ZB, 'concreto', MURO);
  caja(0, XS, HL, HL + 0.05, ZL - 0.04, ZL + 0.24, 'metal', REMATE);
  caja(0, 0.24, HL, HL + 0.05, ZL + 0.24, ZB, 'metal', REMATE);
  techo(0.2, XS, ZL + 0.2, ZB - 0.2, HT + 0.02, 'concreto', 0x8b8c8c);
  techo(XS, 17.8, 14, ZB - 0.2, HT + 0.02, 'concreto', 0x8b8c8c);

  // right wing: low pitched roof rising behind the front edge
  const ROOF = 0x9a9c9e;
  inclinado(XS, 18, HR, ZR, HL, ZL, 'metal', ROOF);
  inclinado(XS, 18, HL, ZL, 6.75, 8, 'metal', ROOF);
  inclinado(XS, 18, 6.75, 8, HT, 14, 'metal', ROOF);
  for (const x of [XS, 18]) {
    cuad([x, HR - 0.02, ZR], [x, HR - 0.02, ZL], [x, HL, ZL], [x, HR, ZR], 'concreto', x === XS ? MURO2 : MURO);
    cuad([x, HT - 0.02, ZL], [x, HT - 0.02, 8], [x, 6.75, 8], [x, HL, ZL], 'concreto', MURO);
    cuad([x, HT - 0.02, 8], [x, HT - 0.02, 14], [x, HT, 14], [x, 6.75, 8], 'concreto', MURO);
  }
  for (let i = 1; i < 10; i++) {
    const x = XS + i * 0.79;
    inclinado(x - 0.02, x + 0.02, HR + 0.02, ZR, HL + 0.02, ZL, 'metal', 0x7e8184);
    inclinado(x - 0.02, x + 0.02, HL + 0.02, ZL, 6.77, 8, 'metal', 0x7e8184);
  }
  caja(XS, 18, HR - 0.02, HR + 0.05, ZR - 0.04, ZR + 0.16, 'metal', REMATE);

  // ---------- horizontal stucco joints, interrupted at openings ----------
  function juntas(cara, a0, a1, p, ys, huecos) {
    for (const y of ys) {
      let ini = a0;
      for (const h of huecos) {
        if (y > h[2] - 0.05 && y < h[3] + 0.05) {
          if (h[0] - ini > 0.05) pano(cara, ini, h[0], y - 0.014, y + 0.014, p, 'liso', JUNTA);
          ini = h[1];
        }
      }
      if (a1 - ini > 0.05) pano(cara, ini, a1, y - 0.014, y + 0.014, p, 'liso', JUNTA);
    }
  }
  const YL = [0.6, 1.2, 1.8, 2.5, 3.1, 3.7, 4.3, 4.9, 5.5];
  const YR = [0.5, 1.1, 1.7, 2.3, 2.9, 3.5, 4.1, 4.7, 5.15];
  juntas('frente', 0, XS, ZL - 0.012, YL, [
    [0.45, 6.5, 0.1, 2.35], [3.7, 9.5, 3.25, 5.25], [7.2, 9.6, 0, 2.4]
  ]);
  juntas('frente', XS, 18, ZR - 0.012, YR, [
    [11, 13.8, 0.55, 2.1], [11, 13.8, 3.15, 4.9], [14.5, 17, 2.55, 4.75]
  ]);
  juntas('izq', ZR, ZL, XS - 0.012, [2.4, 4.7], []);
  for (const x of [2.2, 6.9])
    pano('frente', x - 0.01, x + 0.01, 2.5, 3.1, ZL - 0.013, 'liso', JUNTA);
  for (const x of [12.4, 15.6])
    pano('frente', x - 0.01, x + 0.01, 2.3, 2.9, ZR - 0.013, 'liso', JUNTA);

  // ---------- left wing: upper floor ----------
  ventana('frente', 3.7, 7.1, 3.25, 5.25, ZL, {vidrio: CORT, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: 1, ny: 1});
  for (let i = 1; i < 17; i++) {
    const x = 3.79 + i * 0.19;
    pano('frente', x - 0.008, x + 0.008, 3.35, 5.15, ZL - 0.045, 'liso', 0xa9b7b1);
  }
  // louvred panel beside it
  caja(7.1, 9.5, 3.25, 5.25, ZL - 0.05, ZL, 'metal', NEGRO);
  for (let i = 0; i < 13; i++) {
    const y = 3.34 + i * 0.141;
    inclinado(7.19, 9.41, y, ZL - 0.11, y + 0.115, ZL - 0.052, 'metal', 0x8d8a8a);
  }

  // ---------- left wing: ground floor ----------
  ventana('frente', 0.45, 1.3, 0.1, 2.35, ZL, {vidrio: OSC, marco: NEGRO, grosor: 0.07, nx: 1, ny: 1});
  caja(1.1, 1.15, 1.0, 1.3, ZL - 0.09, ZL, 'metal', 0xaaaaaa);
  ventana('frente', 1.3, 3.8, 0.55, 2.35, ZL, {vidrio: OSC, marco: NEGRO, grosor: 0.07, nx: 1, ny: 1});
  ventana('frente', 3.8, 6.5, 0.55, 2.35, ZL, {vidrio: 0xb2b096, marco: NEGRO, grosor: 0.07, nx: 2, ny: 1});

  // intercom and house number
  caja(6.75, 7.0, 1.3, 1.65, ZL - 0.05, ZL, 'metal', 0x55585a);
  aviso('frente', 8.15, 8.65, 2.62, 2.82, ZL - 0.03, '106-80', {fondo: MURO, tinta: 0x33363a});

  // entrance: double door with black grille
  caja(7.2, 9.6, 0, 0.08, ZL - 0.35, ZL, 'concreto', 0x6d6f72);
  pano('frente', 7.2, 9.6, 0.08, 2.4, ZL - 0.015, 'vidrio', 0x363c42);
  for (let j = 0; j < 7; j++) {
    const y = 0.32 + j * 0.29;
    pano('frente', 7.5, 8.36, y, y + 0.09, ZL - 0.022, 'liso', 0x8c9196);
    pano('frente', 8.46, 9.32, y, y + 0.09, ZL - 0.022, 'liso', 0x8c9196);
  }
  caja(7.2, 7.28, 0.08, 2.4, ZL - 0.09, ZL, 'metal', NEGRO);
  caja(9.52, 9.6, 0.08, 2.4, ZL - 0.09, ZL, 'metal', NEGRO);
  caja(7.2, 9.6, 2.32, 2.4, ZL - 0.09, ZL, 'metal', NEGRO);
  caja(8.37, 8.45, 0.08, 2.32, ZL - 0.09, ZL, 'metal', NEGRO);
  for (let i = 1; i < 14; i++) {
    const x = 7.28 + i * 0.16;
    caja(x - 0.012, x + 0.012, 0.08, 2.32, ZL - 0.07, ZL - 0.045, 'metal', NEGRO);
  }
  for (let j = 1; j < 9; j++) {
    const y = 0.08 + j * 0.25;
    caja(7.28, 9.52, y - 0.012, y + 0.012, ZL - 0.07, ZL - 0.045, 'metal', NEGRO);
  }

  // ---------- right wing windows ----------
  ventana('frente', 11, 13.8, 3.15, 4.9, ZR, {vidrio: CORT, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: 1, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 11.09 + i * 0.187;
    pano('frente', x - 0.008, x + 0.008, 3.25, 4.8, ZR - 0.045, 'liso', 0xa9b7b1);
  }
  ventana('frente', 11, 13.8, 0.55, 2.1, ZR, {vidrio: 0x3a4146, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: 1, ny: 1});
  pano('frente', 11.09, 13.71, 1.0, 2.01, ZR - 0.045, 'vidrio', 0xdfe4e4);
  for (let i = 1; i < 15; i++) {
    const x = 11.05 + i * 0.18;
    caja(x - 0.009, x + 0.009, 0.6, 2.05, ZR - 0.075, ZR - 0.05, 'metal', NEGRO);
  }
  for (let j = 1; j < 7; j++) {
    const y = 0.6 + j * 0.207;
    caja(11.05, 13.75, y - 0.009, y + 0.009, ZR - 0.075, ZR - 0.05, 'metal', NEGRO);
  }

  // ---------- logo: raised white ring, bird and waves ----------
  const lx = 15.75, ly = 3.98, zf = ZR - 0.09;
  const N = 28, R1 = 0.72, R0 = 0.61;
  const pt = (r, a, z) => [lx + r * Math.cos(a), ly + r * Math.sin(a), z];
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    cuad(pt(R0, a, zf), pt(R1, a, zf), pt(R1, b, zf), pt(R0, b, zf), 'liso', BLANCO);
    cuad(pt(R1, a, zf), pt(R1, a, ZR), pt(R1, b, ZR), pt(R1, b, zf), 'liso', 0xd5d7d8);
    cuad(pt(R0, a, zf), pt(R0, a, ZR), pt(R0, b, ZR), pt(R0, b, zf), 'liso', 0xc6c8ca);
  }
  function cinta(xa, xb, fy, g, n) {
    for (let i = 0; i < n; i++) {
      const u = i / n, v = (i + 1) / n;
      const x0 = lx + xa + (xb - xa) * u, x1 = lx + xa + (xb - xa) * v;
      const y0 = ly + fy(u), y1 = ly + fy(v);
      const g0 = g * (0.35 + 0.65 * Math.sin(Math.PI * u)), g1 = g * (0.35 + 0.65 * Math.sin(Math.PI * v));
      cuad([x0, y0, zf], [x1, y1, zf], [x1, y1 + g1, zf], [x0, y0 + g0, zf], 'liso', BLANCO);
      cuad([x0, y0, zf], [x1, y1, zf], [x1, y1, ZR], [x0, y0, ZR], 'liso', 0xc6c8ca);
      cuad([x0, y0 + g0, zf], [x1, y1 + g1, zf], [x1, y1 + g1, ZR], [x0, y0 + g0, ZR], 'liso', 0xd5d7d8);
    }
  }
  cinta(-0.6, 0.6, u => -0.12 + 0.07 * Math.sin(u * Math.PI * 2), 0.13, 10);
  cinta(-0.52, 0.52, u => -0.36 + 0.06 * Math.sin(u * Math.PI * 2), 0.12, 10);
  cinta(-0.45, 0.08, u => 0.16 + 0.2 * Math.sin(u * Math.PI * 0.8), 0.13, 7);
  cinta(0.0, 0.46, u => 0.24 + 0.13 * Math.sin(u * Math.PI), 0.12, 7);
  aviso('frente', 14.95, 16.55, 2.89, 3.2, ZR - 0.03, 'Centro de', {fondo: MURO, tinta: 0xffffff});
  aviso('frente', 14.5, 17.0, 2.58, 2.89, ZR - 0.03, 'Alabanza Oasis', {fondo: MURO, tinta: 0xffffff});

  // utility covers at the right end
  caja(17.2, 17.5, 1.0, 1.5, ZR - 0.04, ZR, 'metal', 0xd2d3d4);
  caja(17.56, 17.82, 1.0, 1.5, ZR - 0.04, ZR, 'metal', 0xd2d3d4);
  caja(17.3, 17.7, 0.3, 0.65, ZR - 0.03, ZR, 'metal', 0xc4c6c8);

  // ---------- security cameras ----------
  caja(4.72, 4.78, 5.36, 5.42, ZL - 0.35, ZL, 'metal', 0xd8d8d8);
  caja(4.62, 4.94, 5.42, 5.54, ZL - 0.42, ZL - 0.25, 'metal', 0xe6e6e6);
  caja(XS - 0.25, XS, 3.5, 3.55, 1.3, 1.35, 'metal', 0xd8d8d8);
  caja(XS - 0.36, XS - 0.2, 3.42, 3.54, 1.18, 1.42, 'metal', 0xe6e6e6);

  // ---------- satellite dish on the left roof ----------
  const C = [2.9, 8.05, 5.7];
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
  const cruz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const n = norm([0.3, 0.38, -0.88]);
  const U = norm(cruz(n, [0, 1, 0])), V = cruz(U, n);
  const RD = 1.75, KD = 0.38 / (RD * RD);
  const dp = (r, a) => [0, 1, 2].map(k => C[k] + r * Math.cos(a) * U[k] + r * Math.sin(a) * V[k] + KD * r * r * n[k]);
  const radios = [0.1, 0.65, 1.2, RD], ND = 24;
  for (let j = 0; j < 3; j++) for (let i = 0; i < ND; i++) {
    const a = i / ND * Math.PI * 2, b = (i + 1) / ND * Math.PI * 2;
    cuad(dp(radios[j], a), dp(radios[j + 1], a), dp(radios[j + 1], b), dp(radios[j], b), 'liso', 0xeceeee);
  }
  function barra(p, q, w, color) {
    const d = norm([q[0] - p[0], q[1] - p[1], q[2] - p[2]]);
    const s = norm(cruz(d, [0.31, 0.2, 0.93])), t = cruz(d, s);
    for (const e of [s, t]) {
      const m = (o, f) => [o[0] + e[0] * w * f, o[1] + e[1] * w * f, o[2] + e[2] * w * f];
      cuad(m(p, -1), m(p, 1), m(q, 1), m(q, -1), 'metal', color);
    }
  }
  const foco = [0, 1, 2].map(k => C[k] + n[k] * 1.55);
  barra(dp(RD, -Math.PI / 2), foco, 0.045, 0x55585b);
  barra(dp(RD, Math.PI * 0.08), foco, 0.015, 0x55585b);
  barra(dp(RD, Math.PI * 0.92), foco, 0.015, 0x55585b);
  caja(foco[0] - 0.1, foco[0] + 0.1, foco[1] - 0.1, foco[1] + 0.1, foco[2] - 0.13, foco[2] + 0.13, 'metal', 0x4a4d50);
  // mount
  caja(C[0] - 0.14, C[0] + 0.14, C[1] - 0.14, C[1] + 0.14, C[2] - 0.05, C[2] + 0.5, 'metal', 0x6b6e70);
  caja(C[0] - 0.1, C[0] + 0.1, HT, C[1], C[2] + 0.3, C[2] + 0.5, 'metal', 0x6b6e70);
  caja(C[0] - 0.6, C[0] + 0.6, HT, HT + 0.15, C[2] - 0.2, C[2] + 1.0, 'concreto', 0x8d8f90);
  barra([C[0] - 0.5, HT + 0.1, C[2] + 0.9], [C[0], C[1] - 0.2, C[2] + 0.4], 0.035, 0x6b6e70);
  barra([C[0] + 0.5, HT + 0.1, C[2] + 0.9], [C[0], C[1] - 0.2, C[2] + 0.4], 0.035, 0x6b6e70);

  // ---------- black water tanks ----------
  function tanque(cx, cz, y0) {
    const M = 14, perfil = [[0.46, y0], [0.55, y0 + 0.82], [0.6, y0 + 0.83], [0.6, y0 + 0.94], [0.12, y0 + 1.06]];
    for (let j = 0; j < perfil.length - 1; j++) for (let i = 0; i < M; i++) {
      const a = i / M * Math.PI * 2, b = (i + 1) / M * Math.PI * 2;
      const f = (q, t) => [cx + q[0] * Math.cos(t), q[1], cz + q[0] * Math.sin(t)];
      cuad(f(perfil[j], a), f(perfil[j], b), f(perfil[j + 1], b), f(perfil[j + 1], a), 'liso', j === 2 ? 0x34383c : 0x25292d);
    }
    caja(cx - 0.13, cx + 0.13, y0 + 1.0, y0 + 1.1, cz - 0.13, cz + 0.13, 'liso', 0x34383c);
  }
  caja(10.25, 12.95, HT, 6.8, 5.9, 7.1, 'concreto', 0x8d8f90);
  tanque(10.9, 6.5, 6.8);
  tanque(12.3, 6.5, 6.8);

  // ---------- back facade (inferred) ----------
  rejilla(0.8, 17.2, 0.4, 5.8, 5, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 2 && j === 0) {
      caja(a0 + 0.7, a1 - 0.7, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x4a4e52);
    } else {
      ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.6, y1 - 0.5, ZB, {vidrio: 0x5a666c, marco: NEGRO, nx: 2, ny: 1});
    }
  }, {margenX: 0, margenY: 0});
  pano('fondo', 0, 18, 2.98, 3.02, ZB + 0.012, 'liso', JUNTA);

  // blank party walls with floor-level joint
  pano('izq', ZL, ZB, 2.98, 3.02, 0.0, 'liso', JUNTA);
  pano('der', ZR, ZB, 2.98, 3.02, 18, 'liso', JUNTA);

  // rooftop skylight and access hatch, set well back
  caja(4.0, 7.0, HT, 6.5, 15, 19, 'concreto', MURO2);
  techo(4.15, 6.85, 15.15, 18.85, 6.52, 'vidrio', 0x7d8d94);
  caja(13.5, 15.3, HT, 6.7, 20, 22, 'concreto', MURO2);
}
