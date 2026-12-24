export const medidas = { ancho: 18.9, fondo: 34.3, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 6.7, TOP = 6.85, ROOF = 6.2;
  const GRIS = 0x9b9892, GRIS2 = 0x8d8a84, BLANCO = 0xd3d4d6, NEGRO = 0x191a1c, REMATE = 0x77756e;
  const FL = [0.02, 1.92], FR = [18.78, 0.13], BR = [16.98, 33.88], BL = [0.02, 34.15];

  // Oblique wall planes: s along the wall, y up, d outwards
  const plano = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const f = (s, y, d) => [a[0] + ux * s + uz * d, y, a[1] + uz * s - ux * d];
    f.L = L;
    return f;
  };
  const F = plano(FL, FR), D = plano(FR, BR), B = plano(BR, BL), I = plano(BL, FL);

  const q = (w, s0, s1, y0, y1, d, m, c) =>
    cuad(w(s0, y0, d), w(s1, y0, d), w(s1, y1, d), w(s0, y1, d), m, c);
  const lados = (w, s0, s1, y0, y1, d0, d1, m, c) => {
    cuad(w(s0, y0, d0), w(s1, y0, d0), w(s1, y0, d1), w(s0, y0, d1), m, c);
    cuad(w(s0, y1, d0), w(s1, y1, d0), w(s1, y1, d1), w(s0, y1, d1), m, c);
    cuad(w(s0, y0, d0), w(s0, y1, d0), w(s0, y1, d1), w(s0, y0, d1), m, c);
    cuad(w(s1, y0, d0), w(s1, y1, d0), w(s1, y1, d1), w(s1, y0, d1), m, c);
  };
  const bx = (w, s0, s1, y0, y1, d0, d1, m, c) => {
    q(w, s0, s1, y0, y1, d1, m, c);
    lados(w, s0, s1, y0, y1, d0, d1, m, c);
  };
  // Wall with real openings
  const muro = (w, ss, ys, huecos, col, mat) => {
    for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < ss.length - 1; i++) {
      const s = (ss[i] + ss[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2;
      if (huecos.some(h => s > h[0] && s < h[1] && y > h[2] && y < h[3])) continue;
      q(w, ss[i], ss[i + 1], ys[j], ys[j + 1], 0, mat(s, y), col(s, y));
    }
  };
  // Stroke through points
  const trazo = (w, pts, g, d, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad(w(a[0] + nx, a[1] + ny, d), w(b[0] + nx, b[1] + ny, d),
           w(b[0] - nx, b[1] - ny, d), w(a[0] - nx, a[1] - ny, d), 'liso', c);
    }
  };
  const arco = (w, cx, cy, rx, ry, t0, t1, g, d, c) => {
    const p = [];
    for (let i = 0; i <= 16; i++) {
      const t = (t0 + (t1 - t0) * i / 16) * Math.PI * 2;
      p.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    trazo(w, p, g, d, c);
  };

  // ---------- Core volume and roof ----------
  caja(0.35, 16.6, 0, ROOF - 0.05, 2.5, 33.5, 'concreto', 0x8f8f8d);
  cuad([FL[0], ROOF, FL[1]], [FR[0], ROOF, FR[1]], [BR[0], ROOF, BR[1]], [BL[0], ROOF, BL[1]], 'concreto', 0x85857f);
  cuad([0.3, ROOF + 0.03, 2.4], [8.6, 6.55, 2.4], [8.6, 6.55, 33.5], [0.3, ROOF + 0.03, 33.5], 'metal', 0x8e9294);
  cuad([16.6, ROOF + 0.03, 2.4], [8.6, 6.55, 2.4], [8.6, 6.55, 33.5], [16.6, ROOF + 0.03, 33.5], 'metal', 0x868a8c);
  cuad([0.3, ROOF, 2.4], [16.6, ROOF, 2.4], [8.6, 6.55, 2.4], [8.6, 6.55, 2.4], 'metal', 0x808486);
  cuad([0.3, ROOF, 33.5], [16.6, ROOF, 33.5], [8.6, 6.55, 33.5], [8.6, 6.55, 33.5], 'metal', 0x808486);

  // ---------- Main facade ----------
  const alto = [[0.42, 1.7], [2.1, 5.8], [6.25, 9.95], [10.4, 14.05], [14.5, 18.05]];
  const bajo = [[0.45, 1.72], [2.1, 4.75]];
  const cort = [[6.3, 10.0], [10.45, 14.1], [14.55, 18.1]];
  const YA0 = 3.85, YA1 = 5.17, YB0 = 1.65, YB1 = 2.42, YC = 2.82;
  const hs = [];
  alto.forEach(a => hs.push([a[0], a[1], YA0, YA1]));
  bajo.forEach(a => hs.push([a[0], a[1], YB0, YB1]));
  cort.forEach(a => hs.push([a[0], a[1], 0.12, YC]));
  const cortes = (h, k, extra) => {
    const v = extra.slice();
    h.forEach(r => { v.push(r[k], r[k + 1]); });
    v.sort((a, b) => a - b);
    return v.filter((x, i) => i === 0 || x - v[i - 1] > 0.001);
  };
  muro(F, cortes(hs, 0, [0, F.L]), cortes(hs, 2, [0, H]), hs,
    (s, y) => y < 0.12 ? 0x8b8880 : (y < YC ? BLANCO : GRIS),
    (s, y) => y < YC && y > 0.12 ? 'liso' : 'concreto');

  // Irregular upper edge of the white paint
  const borde = [[0, 2.9], [0.9, 2.88], [1.8, 2.9], [2.5, 2.88], [3.1, 2.97], [3.7, 3.06], [4.2, 3.03], [4.8, 3.12], [5.5, 3.16], [6.32, 3.18]];
  for (let i = 0; i < borde.length - 1; i++) {
    const a = borde[i], b = borde[i + 1];
    cuad(F(a[0], YC - 0.01, 0.008), F(b[0], YC - 0.01, 0.008), F(b[0], b[1], 0.008), F(a[0], a[1], 0.008), 'liso', BLANCO);
  }
  q(F, 18.1, F.L, YC - 0.01, 2.95, 0.008, 'liso', BLANCO);

  // Damp streaks on the textured render
  for (let i = 0; i < 46; i++) {
    const s = 0.15 + i * 0.405, l = 0.2 + ((i * 37) % 11) * 0.065;
    q(F, s, s + 0.1 + ((i * 13) % 5) * 0.045, H - l, H, 0.006, 'concreto', i % 3 ? GRIS2 : 0x949189);
  }

  // Upper strip windows: black frames, heavy head, narrow glazing joints
  alto.forEach((a, k) => {
    const s0 = a[0], s1 = a[1], r = -0.14;
    lados(F, s0, s1, YA0, YA1, r, 0, 'liso', NEGRO);
    q(F, s0, s1, YA0, YA1, r, 'vidrio', 0x4c5358);
    bx(F, s0, s1, YA1 - 0.17, YA1, r, -0.03, 'metal', NEGRO);
    bx(F, s0, s1, YA0, YA0 + 0.14, r, 0.02, 'metal', NEGRO);
    bx(F, s0, s0 + 0.06, YA0, YA1, r, 0.015, 'metal', NEGRO);
    bx(F, s1 - 0.06, s1, YA0, YA1, r, 0.015, 'metal', NEGRO);
    const n = k === 0 ? 5 : 13;
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      q(F, s - 0.01, s + 0.01, YA0 + 0.14, YA1 - 0.17, r + 0.012, 'metal', 0x2b2e31);
    }
  });

  // Small ground-floor windows
  bajo.forEach((a, k) => {
    const s0 = a[0], s1 = a[1], r = -0.12;
    lados(F, s0, s1, YB0, YB1, r, 0, 'liso', NEGRO);
    q(F, s0, s1, YB0, YB1, r, 'vidrio', 0x3d4246);
    bx(F, s0, s1, YB0, YB0 + 0.17, r, -0.02, 'metal', NEGRO);
    bx(F, s0, s1, YB1 - 0.07, YB1, r, -0.02, 'metal', NEGRO);
    bx(F, s0, s0 + 0.05, YB0, YB1, r, 0.01, 'metal', NEGRO);
    bx(F, s1 - 0.05, s1, YB0, YB1, r, 0.01, 'metal', NEGRO);
    const n = k ? 9 : 5;
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      q(F, s - 0.01, s + 0.01, YB0 + 0.17, YB1 - 0.07, r + 0.01, 'metal', 0x25282a);
    }
  });
  // Graffiti on the small windows
  const G = -0.01, W = 0xdfe3e6;
  const letra = (s, y, e, pts, g, c) => trazo(F, pts.map(p => [s + p[0] * e, y + p[1] * e]), g, G, c);
  const lB = [[0, 0], [0, 1], [0.7, 0.8], [0.1, 0.5], [0.8, 0.25], [0, 0]];
  const lO = [[0.1, 0.2], [0.1, 0.8], [0.7, 0.85], [0.75, 0.2], [0.1, 0.2]];
  const lM = [[0, 0], [0.1, 1], [0.45, 0.4], [0.8, 1], [0.9, 0]];
  const lS = [[0.8, 0.9], [0.1, 0.85], [0.1, 0.5], [0.8, 0.45], [0.7, 0], [0, 0.05]];
  const lT = [[0, 0.95], [0.95, 0.95], [0.5, 0.95], [0.5, 0]];
  const lA = [[0, 0], [0.45, 1], [0.9, 0]];
  const lV = [[0, 1], [0.4, 0], [0.8, 1]];
  const l2 = [[0, 0.8], [0.4, 1], [0.7, 0.7], [0, 0], [0.8, 0]];
  [lB, lO, lM, lS, lT].forEach((l, i) => letra(2.92 + i * 0.23, 1.67, 0.21, l, 0.035, W));
  [lA, lV, lA, l2].forEach((l, i) => letra(3.1 + i * 0.29, 2.0, 0.22, l, 0.014, i % 2 ? 0xa9777a : 0x9a9da2));
  for (let i = 0; i < 4; i++) letra(2.2 + i * 0.16, 1.69, 0.12, i % 2 ? lM : lS, 0.012, 0x6d86a8);
  for (let i = 0; i < 7; i++) letra(0.8 + i * 0.12, 2.24, 0.1, [lA, lM, lB, lV][i % 4], 0.012, W);
  for (let i = 0; i < 4; i++) letra(1.0 + i * 0.16, 1.93, 0.15, [lO, lS, lT, lB][i], 0.02, 0x9fa79c);
  for (let i = 0; i < 6; i++) letra(0.55 + i * 0.18, 1.69, 0.11, [lS, lO, lA][i % 3], 0.012, 0x8d99a8);
  trazo(F, [[0.6, 1.95], [0.84, 2.16], [0.7, 2.18], [0.76, 1.9], [0.62, 2.1], [0.86, 2.0], [0.6, 1.95]], 0.022, G, W);

  // Meter cabinet
  bx(F, 5.14, 5.82, 1.08, 1.82, 0, 0.05, 'metal', 0x24231f);
  rejilla(5.18, 5.78, 1.12, 1.78, 4, 3, (a0, a1, y0, y1, i, j) => {
    q(F, a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, 0.06, 'metal',
      i === 1 && j === 2 ? 0x30302d : ((i + j) % 2 ? 0x9c9a88 : 0x8b8a7a));
  });

  // Roller shutters
  const azul = [0x3e5268, 0x4a5a63, 0x46535c];
  cort.forEach((a, k) => {
    const s0 = a[0], s1 = a[1], r = -0.2;
    lados(F, s0, s1, 0.12, YC, r, 0, 'liso', 0x2a2b2c);
    q(F, s0, s1, 0.12, YC, r, 'metal', azul[k]);
    // corrugated fixed panel on top
    const n = 24, cs = [0x6f7d7c, 0x59696a, 0x7c837b, 0x4c5d58, 0x6b5f52, 0x3f5a55];
    for (let i = 0; i < n; i++) {
      const p = s0 + 0.08 + (s1 - s0 - 0.16) * i / n, w = (s1 - s0 - 0.16) / n;
      q(F, p, p + w * 0.8, YC - 0.44, YC - 0.06, r + 0.02, 'metal', cs[(i * 5 + k * 2 + (i >> 2)) % 6]);
    }
    bx(F, s0, s1, YC - 0.06, YC, r, -0.02, 'metal', NEGRO);
    bx(F, s0, s1, YC - 0.5, YC - 0.43, r, -0.08, 'metal', NEGRO);
    bx(F, s0, s0 + 0.08, 0.12, YC, r, -0.02, 'metal', NEGRO);
    bx(F, s1 - 0.08, s1, 0.12, YC, r, -0.02, 'metal', NEGRO);
    // slats
    for (let j = 0; j < 22; j++) {
      const y = 0.16 + j * 0.098;
      q(F, s0 + 0.08, s1 - 0.08, y, y + 0.025, r + 0.012, 'metal', 0x20272e);
      if (j < 7) q(F, s0 + 0.08, s1 - 0.08, y + 0.03, y + 0.09, r + 0.01, 'metal', j % 2 ? 0x46648a : 0x3b5779);
    }
    bx(F, s0 + 0.08, s1 - 0.08, 0.12, 0.2, r, r + 0.05, 'metal', 0x2f3b48);
  });

  const Z = -0.175, Z2 = -0.165;
  // Shutter 1: white looping letters
  [[7.0, 1.75, 0.42, 0.5, 0.05, 0.95], [7.25, 1.85, 0.5, 0.4, 0, 1], [7.2, 1.82, 0.28, 0.22, 0.45, 1.05],
   [6.85, 1.05, 0.45, 0.42, 0.1, 1], [7.5, 1.15, 0.38, 0.5, 0, 1], [7.55, 0.68, 0.5, 0.34, 0.35, 1.1],
   [8.05, 1.8, 0.28, 0.42, 0.4, 1.1], [8.5, 1.85, 0.35, 0.38, 0, 0.8], [8.35, 1.05, 0.4, 0.55, 0.2, 1.05],
   [9.0, 1.0, 0.35, 0.6, 0, 0.85], [9.5, 1.42, 0.36, 0.38, 0, 1], [9.0, 1.75, 0.3, 0.35, 0.1, 0.8]
  ].forEach(e => arco(F, e[0], e[1], e[2], e[3], e[4], e[5], 0.045, Z, W));
  trazo(F, [[7.05, 1.9], [7.2, 1.92]], 0.05, Z, W);
  trazo(F, [[7.32, 1.92], [7.45, 1.9]], 0.05, Z, W);
  trazo(F, [[8.2, 0.4], [8.4, 1.6], [8.6, 0.45], [8.75, 1.5], [8.9, 0.5]], 0.04, Z, W);
  trazo(F, [[9.35, 0.6], [9.42, 0.95], [9.55, 0.8], [9.4, 0.76], [9.58, 0.58]], 0.03, Z, W);
  trazo(F, [[9.65, 0.95], [9.85, 0.97], [9.75, 0.96], [9.76, 0.55]], 0.03, Z, W);
  // Shutter 2: pale yellow-green filled letters
  const relleno = (cx, cy, rx, ry, c) => {
    for (let i = 0; i < 10; i++) {
      const y0 = -1 + i * 0.2, y1 = y0 + 0.2;
      const x0 = Math.sqrt(Math.max(0, 1 - y0 * y0)) * rx, x1 = Math.sqrt(Math.max(0, 1 - y1 * y1)) * rx;
      cuad(F(cx - x0, cy + y0 * ry, Z), F(cx + x0, cy + y0 * ry, Z), F(cx + x1, cy + y1 * ry, Z), F(cx - x1, cy + y1 * ry, Z), 'liso', c);
    }
  };
  [[11.35, 1.3, 0.5, 0.75], [12.05, 0.85, 0.42, 0.5], [12.55, 1.45, 0.42, 0.55], [12.9, 0.85, 0.45, 0.42], [13.45, 1.55, 0.28, 0.35]]
    .forEach((e, i) => {
      relleno(e[0], e[1], e[2], e[3], i % 2 ? 0x9da07a : 0xaaa983);
      arco(F, e[0], e[1], e[2], e[3], 0, 1, 0.045, Z2, 0x26302f);
      arco(F, e[0], e[1], e[2] * 0.35, e[3] * 0.35, 0, 1, 0.035, Z2, 0x34433f);
    });
  trazo(F, [[10.75, 0.5], [11.1, 0.8], [11.0, 1.9], [11.4, 1.6], [11.75, 2.15], [11.8, 1.5]], 0.04, Z2, 0xc9c9a4);
  arco(F, 13.75, 0.62, 0.2, 0.3, 0, 1, 0.04, Z2, W);
  arco(F, 13.6, 0.38, 0.22, 0.17, 0, 1, 0.04, Z2, W);
  // Shutter 3: thinner scribbles
  [[15.2, 1.5, 0.35, 0.5], [15.8, 1.3, 0.3, 0.6], [16.4, 1.6, 0.4, 0.4], [17.0, 1.2, 0.35, 0.55], [17.6, 1.5, 0.28, 0.45]]
    .forEach((e, i) => arco(F, e[0], e[1], e[2], e[3], 0.1 * i, 0.1 * i + 0.85, 0.035, Z, i % 2 ? 0x9fb0bb : 0xc4cbd0));

  // ---------- Right side wall (white, along the access lane) ----------
  const hd = [[6.1, 7.05, 0.95, 2.2], [7.35, 8.5, 0.05, 2.25], [15.0, 15.85, 0.05, 2.0], [19.0, 21.7, 0.05, 3.5], [29.7, 31.2, 3.4, 4.4]];
  muro(D, cortes(hd, 0, [0, D.L]), cortes(hd, 2, [0, 0.28, H]), hd,
    (s, y) => y < 0.28 ? 0x96958f : 0xd0d2d4, () => 'liso');
  const vent = (w, h, nx) => {
    lados(w, h[0], h[1], h[2], h[3], -0.12, 0, 'liso', 0x303234);
    q(w, h[0], h[1], h[2], h[3], -0.12, 'vidrio', 0x3a4044);
    bx(w, h[0], h[1], h[2], h[2] + 0.06, -0.12, 0.02, 'metal', NEGRO);
    bx(w, h[0], h[1], h[3] - 0.06, h[3], -0.12, 0.02, 'metal', NEGRO);
    for (let i = 0; i <= nx; i++) {
      const s = h[0] + (h[1] - h[0] - 0.05) * i / nx;
      bx(w, s, s + 0.05, h[2], h[3], -0.12, 0.02, 'metal', NEGRO);
    }
  };
  vent(D, hd[0], 3);
  vent(D, hd[4], 2);
  // recessed pedestrian entrance
  lados(D, 7.35, 8.5, 0.05, 2.25, -0.55, 0, 'liso', 0xb9babb);
  q(D, 7.35, 8.5, 0.05, 2.25, -0.55, 'metal', 0x55585b);
  q(D, 7.5, 8.35, 0.1, 2.15, -0.53, 'metal', 0x74777a);
  // dark metal door
  lados(D, 15.0, 15.85, 0.05, 2.0, -0.1, 0, 'liso', NEGRO);
  q(D, 15.0, 15.85, 0.05, 2.0, -0.1, 'metal', 0x292b2e);
  // vehicle gate
  lados(D, 19.0, 21.7, 0.05, 3.5, -0.4, 0, 'liso', 0x9a9c9e);
  q(D, 19.0, 21.7, 0.05, 3.5, -0.4, 'metal', 0x465668);
  for (let i = 1; i < 14; i++) q(D, 19.0, 21.7, 0.05 + i * 0.245, 0.08 + i * 0.245, -0.385, 'metal', 0x303c49);
  // small notices
  bx(D, 7.08, 7.3, 1.6, 2.15, 0, 0.02, 'liso', 0xe4e4e2);
  q(D, 7.11, 7.27, 1.85, 2.1, 0.028, 'liso', 0xb23a35);
  bx(D, 11.3, 11.65, 1.55, 2.05, 0, 0.02, 'liso', 0xe4e4e2);
  q(D, 11.34, 11.61, 1.82, 2.01, 0.028, 'liso', 0xb23a35);
  // stains under the coping
  for (let i = 0; i < 40; i++) {
    const s = 0.3 + i * 0.83, l = 0.12 + ((i * 29) % 9) * 0.05;
    q(D, s, s + 0.12 + (i % 4) * 0.08, H - l, H, 0.006, 'liso', 0xc0c2c3);
  }

  // ---------- Back and left party walls ----------
  const hb = [[2.2, 4.8, 3.8, 5.0], [7.0, 9.6, 3.8, 5.0], [11.8, 14.4, 3.8, 5.0], [6.6, 10.0, 0.05, 3.0]];
  muro(B, cortes(hb, 0, [0, B.L]), cortes(hb, 2, [0, H]), hb, () => 0xb9bab8, () => 'concreto');
  for (let i = 0; i < 3; i++) vent(B, hb[i], 4);
  lados(B, 6.6, 10.0, 0.05, 3.0, -0.2, 0, 'liso', 0x8c8e8f);
  q(B, 6.6, 10.0, 0.05, 3.0, -0.2, 'metal', 0x59636b);
  for (let i = 1; i < 14; i++) q(B, 6.6, 10.0, 0.05 + i * 0.21, 0.08 + i * 0.21, -0.185, 'metal', 0x3d464d);
  q(I, 0, I.L, 0, H, 0, 'concreto', 0xa3a19b);

  // ---------- Parapet inner faces and coping ----------
  [[F, 0.07], [D, 0.06], [B, 0.05], [I, 0]].forEach(e => {
    const w = e[0], o = e[1];
    q(w, 0.02, w.L - 0.02, ROOF, H, -0.2, 'concreto', 0x8b8983);
    bx(w, 0, w.L, H - 0.02, TOP, -0.22, o, 'concreto', REMATE);
    q(w, 0.02, w.L - 0.02, H - 0.02, TOP - 0.01, -0.215, 'concreto', REMATE);
  });
}
