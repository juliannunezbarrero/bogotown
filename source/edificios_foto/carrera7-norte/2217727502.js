export const medidas = { ancho: 40, fondo: 51.6, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xa4585b, ROJO = 0x7d3a32, REJ = 0x62646f, COP = 0x6b3032;
  const OSC = 0x23282c, BLANCO = 0xe4e4e0, LADR = 0x8d9ba6, TECHO = 0x77736e;
  const H = 5.95, HR = 5.6;

  // Oblique main facade: t along it, d inward from the lot line
  const L = Math.hypot(15.8, 3.2), ux = 15.8 / L, uz = 3.2 / L;
  const F = (t, y, d) => [Math.max(0, t * ux - d * uz), y, t * uz + d * ux];
  // Left side: t = z, d = x
  const S = (t, y, d) => [d, y, t];

  const obox = (t0, t1, y0, y1, d0, d1, m, c) => {
    const q = (a, b, e, f) => cuad(F(...a), F(...b), F(...e), F(...f), m, c);
    q([t0, y0, d0], [t1, y0, d0], [t1, y1, d0], [t0, y1, d0]);
    q([t1, y0, d1], [t0, y0, d1], [t0, y1, d1], [t1, y1, d1]);
    q([t0, y0, d1], [t0, y0, d0], [t0, y1, d0], [t0, y1, d1]);
    q([t1, y0, d0], [t1, y0, d1], [t1, y1, d1], [t1, y1, d0]);
    q([t0, y1, d0], [t1, y1, d0], [t1, y1, d1], [t0, y1, d1]);
    q([t0, y0, d1], [t1, y0, d1], [t1, y0, d0], [t0, y0, d0]);
  };
  const rect = (P, t0, t1, y0, y1, d, m, c) =>
    cuad(P(t0, y0, d), P(t1, y0, d), P(t1, y1, d), P(t0, y1, d), m, c);
  const tira = (P, t0, y0, t1, y1, w, d, m, c) => {
    const l = Math.hypot(t1 - t0, y1 - y0);
    const a = -(y1 - y0) / l * w / 2, b = (t1 - t0) / l * w / 2;
    cuad(P(t0 - a, y0 - b, d), P(t1 - a, y1 - b, d), P(t1 + a, y1 + b, d), P(t0 + a, y0 + b, d), m, c);
  };
  const azar = (i, j, k) => {
    const v = Math.sin(i * 12.9898 + j * 78.233 + k * 37.719) * 43758.5453;
    return v - Math.floor(v);
  };

  // Irregular cut-metal lattice panel
  let semilla = 1;
  const celosia = (P, t0, t1, y0, y1, d) => {
    const k = semilla++;
    const nx = Math.max(2, Math.round((t1 - t0) / 0.42));
    const ny = Math.max(1, Math.round((y1 - y0) / 0.4));
    const dx = (t1 - t0) / nx, dy = (y1 - y0) / ny;
    const v = (i, j) => [
      t0 + dx * (i + (i > 0 && i < nx ? (azar(i, j, k) - 0.5) * 0.8 : 0)),
      y0 + dy * (j + (j > 0 && j < ny ? (azar(j, i, k + 9) - 0.5) * 0.8 : 0))
    ];
    const une = (a, b) => tira(P, a[0], a[1], b[0], b[1], 0.065, d, 'liso', REJ);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (i > 0) une(v(i, j), v(i, j + 1));
      if (j > 0) une(v(i, j), v(i + 1, j));
      if (azar(i, j, k + 20) > 0.5) une(v(i, j), v(i + 1, j + 1));
      else une(v(i + 1, j), v(i, j + 1));
    }
    const g = 0.07;
    rect(P, t0, t0 + g, y0, y1, d - 0.01, 'liso', REJ);
    rect(P, t1 - g, t1, y0, y1, d - 0.01, 'liso', REJ);
    rect(P, t0, t1, y0, y0 + g, d - 0.01, 'liso', REJ);
    rect(P, t0, t1, y1 - g, y1, d - 0.01, 'liso', REJ);
  };
  const disco = (t, y, r, d, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -0.98 + 1.96 * i / n, b = -0.98 + 1.96 * (i + 1) / n;
      const ha = r * Math.sqrt(1 - a * a), hb = r * Math.sqrt(1 - b * b);
      cuad(F(t + a * r, y - ha, d), F(t + b * r, y - hb, d), F(t + b * r, y + hb, d), F(t + a * r, y + ha, d), 'liso', c);
    }
  };

  // ---------- MASSING ----------
  const W = 0.5; // facade wall behind the projecting piers
  const A = [0.4, 0.58], C = [15.35, 6.3], D = [13.6, 6.15], E = [9.3, 8];
  const b0 = F(L - 0.02, 0, W), B = [b0[0], b0[2]];
  const muro = (p, q, m, c) =>
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], H, q[1]], [p[0], H, p[1]], m, c);
  muro(A, B, 'ladrillo', ROJO);
  muro(B, C, 'liso', ROSA);
  muro(C, D, 'liso', ROSA);
  muro(D, E, 'liso', ROSA);
  muro([0.4, 8], A, 'ladrillo', ROJO);
  const T = (p) => [p[0], HR, p[1]];
  cuad(T(A), T(B), T(D), T(E), 'concreto', TECHO);
  cuad(T(B), T(C), T([14.475, 6.225]), T(D), 'concreto', TECHO);
  cuad(T(A), T(E), T([0.4, 8]), T([0.4, 4]), 'concreto', TECHO);

  caja(0.4, 9.3, 0, HR, 8, 41.6, 'ladrillo', ROJO);
  caja(0.4, 36.2, 0, HR, 41.6, 51.3, 'liso', ROSA);
  caja(36.2, 39.9, 0, HR, 44, 51.3, 'liso', ROSA);
  pano('der', 8, 41.6, 0, HR, 9.32, 'liso', ROSA);

  // Parapets
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, HR, H, z0, z1, 'liso', ROSA);
    caja(x0, x1, H, H + 0.1, z0, z1, 'liso', COP);
  };
  par(0.4, 0.62, 0.7, 51.3);
  par(9.1, 9.33, 8, 41.6);
  par(9.1, 36.2, 41.6, 41.82);
  par(36, 36.2, 41.82, 44);
  par(36.2, 39.9, 44, 44.22);
  par(39.68, 39.9, 44.22, 51.08);
  par(0.62, 39.9, 51.08, 51.3);
  obox(0.45, L - 0.05, H - 0.08, H + 0.08, W - 0.1, W + 0.2, 'liso', COP);

  // ---------- MAIN FACADE ----------
  // Projecting piers: [t0, t1, underside height]
  const pilas = [
    [0, 1.35, 2.0], [2.55, 3.75, 2.0], [5.0, 6.25, 2.0], [7.45, 8.55, 2.0],
    [9.8, 11.0, 1.9], [12.25, 13.4, 0.8], [14.65, 15.6, 0.8]
  ];
  pilas.forEach((p, i) => {
    const fondo = i === 0 ? 1.4 : W + 0.02;
    obox(p[0], p[1], p[2], 6.05, 0.02, fondo, 'liso', ROSA);
    obox(p[0], p[1], 6.05, 6.15, 0, fondo + 0.1, 'liso', COP);
    if (i > 0 && i < 5) {
      rect(F, p[0], p[1], 1.5, p[2], W - 0.03, 'vidrio', OSC);
      obox(p[0], p[1], 1.42, 1.5, W - 0.12, W, 'liso', COP);
      celosia(F, p[0], p[1], 0.12, 1.42, W - 0.08);
    } else if (i >= 5) {
      celosia(F, p[0], p[1], 0.12, p[2], W - 0.08);
    }
  });

  // Full-height lattice bays
  [[1.35, 2.55], [6.25, 7.45], [11.0, 12.25], [13.4, 14.65], [15.6, 16.08]].forEach((b) => {
    celosia(F, b[0], b[1], 0.12, 1.35, W - 0.08);
    celosia(F, b[0], b[1], 1.35, 2.95, W - 0.08);
    celosia(F, b[0], b[1], 2.95, 5.85, W - 0.08);
  });

  // Window bays
  [[3.75, 5.0], [8.55, 9.8]].forEach((b) => {
    const a = b[0], z = b[1];
    celosia(F, a, z, 0.12, 1.42, W - 0.08);
    celosia(F, a, z, 1.42, 3.5, W - 0.08);
    celosia(F, a, z, 4.8, 5.85, W - 0.08);
    rect(F, a, z, 3.58, 4.8, W - 0.04, 'vidrio', 0x3b3f3c);
    obox(a, z, 3.5, 3.6, W - 0.22, W, 'liso', ROSA);
    obox(a, z, 4.74, 4.82, W - 0.14, W, 'liso', 0x3a3335);
    obox(a, a + 0.05, 3.6, 4.74, W - 0.12, W, 'metal', 0x3a3335);
    obox(z - 0.05, z, 3.6, 4.74, W - 0.12, W, 'metal', 0x3a3335);
    obox(a + 0.38, a + 0.44, 3.6, 4.74, W - 0.1, W, 'metal', 0xc4c5c3);
    for (let i = 1; i < 9; i++) {
      const t = a + (z - a) * i / 9;
      rect(F, t - 0.01, t + 0.01, 3.6, 4.74, W - 0.12, 'metal', 0x2b2829);
    }
    rect(F, a, z, 4.15, 4.18, W - 0.12, 'metal', 0x2b2829);
  });

  // Corner base, meter boxes and white cabinet
  obox(0.45, 1.35, 0, 1.05, 0.15, W + 0.05, 'liso', 0x823f3e);
  obox(0.45, 1.35, 1.05, 1.12, 0.12, W + 0.05, 'liso', COP);
  obox(0.52, 1.12, 0.08, 0.93, 0.06, 0.16, 'liso', BLANCO);
  obox(0.55, 1.0, 1.5, 1.95, 0.32, W + 0.02, 'metal', 0xb9b7a8);
  obox(1.12, 1.55, 1.32, 1.8, 0.2, W, 'liso', 0xcfcdbf);
  rect(F, 1.2, 1.46, 1.46, 1.68, 0.19, 'liso', 0x6f716c);

  // Downpipes
  obox(1.37, 1.44, 0.3, 5.9, W - 0.17, W, 'metal', 0x8a4a4a);
  obox(6.27, 6.34, 1.6, 5.9, W - 0.17, W, 'metal', 0xb0aeb0);
  obox(6.2, 6.34, 1.55, 1.62, W - 0.17, W, 'metal', 0xb0aeb0);

  // Round lamps and street-name plate
  disco(8.0, 2.75, 0.15, 0.005, 0xe3dfd0);
  disco(14.2, 2.72, 0.14, W - 0.1, 0xd5d5d0);
  rect(F, 0.15, 0.85, 5.08, 5.36, 0.005, 'liso', 0x1f5a49);
  tira(F, 0.22, 5.27, 0.66, 5.27, 0.05, 0.001, 'liso', BLANCO);
  tira(F, 0.22, 5.16, 0.42, 5.16, 0.04, 0.001, 'liso', BLANCO);
  tira(F, 0.56, 5.16, 0.76, 5.16, 0.06, 0.001, 'liso', BLANCO);

  // ---------- LEFT SIDE: same rhythm ----------
  for (let i = 0; i < 13; i++) {
    const z = 3.4 + i * 3.7;
    caja(0, 0.42, 2, 6.05, z, z + 1.3, 'liso', ROSA);
    caja(0, 0.5, 6.05, 6.15, z, z + 1.3, 'liso', COP);
    if (i < 12) {
      const a = z + 1.45, b = z + 3.55;
      if (i % 2 === 1) {
        ventana('izq', a + 0.2, b - 0.2, 3.6, 4.8, 0.4, {vidrio: 0x3b3f3c, marco: 0x3a3335, nx: 3});
        caja(0.2, 0.42, 3.48, 3.58, a, b, 'liso', ROSA);
      } else if (i < 5) {
        celosia(S, a, b, 0.12, 2.95, 0.32);
        celosia(S, a, b, 2.95, 5.85, 0.32);
      } else {
        for (let k = 0; k < 4; k++) {
          caja(0.32, 0.42, 0.12, 5.85, a + k * 0.65, a + k * 0.65 + 0.12, 'liso', REJ);
        }
      }
    }
  }
  celosia(S, 1.5, 3.3, 0.12, 2.95, 0.32);
  celosia(S, 1.5, 3.3, 2.95, 5.85, 0.32);

  // ---------- COURTYARD FACES: garages below, rooms above ----------
  const porton = (cara, a, b, p) => {
    pano(cara, a, b, 0, 2.4, p, 'metal', 0x8b8d90);
    for (let k = 1; k < 5; k++) pano(cara, a, b, k * 0.48 - 0.02, k * 0.48 + 0.02, p + (cara === 'der' ? 0.01 : -0.01), 'metal', 0x5c5e62);
  };
  for (let i = 0; i < 8; i++) {
    const z = 9 + i * 4;
    porton('der', z, z + 2.8, 9.34);
    ventana('der', z + 0.6, z + 2.2, 3.6, 4.8, 9.32, {vidrio: 0x3b3f3c, marco: 0x3a3335, nx: 2});
  }
  pano('der', 8, 41.6, 2.75, 2.95, 9.34, 'liso', COP);
  for (let i = 0; i < 6; i++) {
    const x = 10.4 + i * 4.3;
    porton('frente', x, x + 2.9, 41.58);
    ventana('frente', x + 0.6, x + 2.3, 3.6, 4.8, 41.6, {vidrio: 0x3b3f3c, marco: 0x3a3335, nx: 2});
  }
  pano('frente', 9.4, 36.2, 2.75, 2.95, 41.58, 'liso', COP);
  ventana('frente', 37.2, 38.9, 3.6, 4.8, 44, {vidrio: 0x3b3f3c, marco: 0x3a3335, nx: 2});
  pano('frente', 37.5, 38.5, 0, 2.2, 43.98, 'metal', 0x4b4446);

  // Back: mostly blank wall with small high windows
  for (let i = 0; i < 9; i++) {
    const x = 2.2 + i * 4.2;
    ventana('fondo', x, x + 1.1, 4, 4.8, 51.3, {vidrio: 0x3b3f3c, marco: 0x3a3335});
  }
  pano('fondo', 0.4, 39.9, 2.75, 2.95, 51.32, 'liso', COP);

  // ---------- ROOFTOP ----------
  // Pale brick chimney with tilted panel
  obox(4.2, 5.5, HR, 7.05, 2.4, 3.4, 'ladrillo', LADR);
  obox(4.1, 5.6, 7.05, 7.2, 2.3, 3.5, 'concreto', 0x7d8790);
  obox(4.82, 4.9, 7.2, 7.5, 2.85, 2.93, 'metal', 0x55585a);
  cuad(F(4.45, 7.35, 2.5), F(5.3, 7.35, 2.5), F(5.3, 7.68, 3.3), F(4.45, 7.68, 3.3), 'metal', 0xc9cbc4);
  // Floodlight on the parapet
  obox(6.05, 6.1, 6.1, 6.35, 0.4, 0.45, 'metal', 0x333537);
  obox(5.9, 6.25, 6.3, 6.55, 0.3, 0.5, 'metal', 0x3c3f40);
  rect(F, 5.94, 6.21, 6.34, 6.51, 0.29, 'vidrio', 0xc9ccbb);
  // TV antenna
  obox(6.98, 7.03, HR, 8.35, 2.2, 2.25, 'metal', 0x4a4c4e);
  obox(6.4, 7.6, 8.25, 8.29, 2.2, 2.25, 'metal', 0x6a6c6e);
  for (let i = 0; i < 7; i++) {
    const t = 6.42 + i * 0.19, r = 0.3 + i * 0.05;
    obox(t, t + 0.02, 8.27, 8.29, 2.22 - r, 2.22 + r, 'metal', 0x6a6c6e);
  }
  // Small roof boxes
  obox(7.9, 8.7, HR, 6.6, 2.4, 3.2, 'concreto', 0x5d5c58);
  caja(3, 5.4, HR, 7.0, 18, 20.4, 'concreto', 0xb9b6ae);
  caja(20, 23, HR, 7.2, 45.5, 48, 'concreto', 0xb9b6ae);

  // ---------- TWO-HEARTS BILLBOARD ----------
  const DS = 1.8;
  obox(12.7, 15.0, HR, 6.75, 1.95, 2.75, 'ladrillo', 0x74858f);
  [11.8, 13.1, 14.4, 15.7].forEach((t) => obox(t, t + 0.09, HR, 7.0, 1.85, 1.94, 'metal', 0xd0d2d2));
  obox(11.55, 15.95, 6.95, 9.3, DS, DS + 0.2, 'liso', 0xecebe7);

  const corazon = (tc, yc, k, d, color, canto) => {
    const n = 20;
    const top = (x) => Math.sqrt(Math.max(0, 1 - (Math.abs(x) - 1) * (Math.abs(x) - 1)));
    const bot = (x) => Math.acos(Math.max(-1, 1 - Math.abs(x))) - Math.PI;
    for (let i = 0; i < n; i++) {
      const a = -1.98 + 3.96 * i / n, b = -1.98 + 3.96 * (i + 1) / n;
      const ta = tc + a * k, tb = tc + b * k;
      const a1 = yc + top(a) * k, b1 = yc + top(b) * k;
      const a0 = yc + bot(a) * k, bb = yc + bot(b) * k;
      cuad(F(ta, a0, d), F(tb, bb, d), F(tb, b1, d), F(ta, a1, d), 'liso', color);
      cuad(F(ta, a1, d), F(tb, b1, d), F(tb, b1, DS), F(ta, a1, DS), 'liso', canto);
      cuad(F(ta, a0, DS), F(tb, bb, DS), F(tb, bb, d), F(ta, a0, d), 'liso', canto);
    }
  };
  corazon(12.75, 8.55, 0.49, DS - 0.14, 0xc93732, 0x8f2422);
  corazon(14.65, 8.6, 0.52, DS - 0.2, 0x2140a4, 0x142a70);

  // Script lettering as thin metal strokes
  const trazo = (pts, t, y, e, d, c) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      tira(F, t + pts[i][0] * e, y + pts[i][1] * e, t + pts[i + 1][0] * e, y + pts[i + 1][1] * e, 0.035, d, 'liso', c);
    }
  };
  trazo([[0.25, 1], [0.05, 0.1], [0.5, 0.05], [0.7, 0.4], [0.95, 0.5], [0.75, 0.1], [1.05, 0.15], [1.1, 0.5], [1.2, 0.1], [1.45, 0.3]],
    12.35, 8.15, 0.5, DS - 0.15, 0xe3b3ac);
  trazo([[0, 0.8], [0.2, 0], [0.55, 1], [0.7, 0.1], [0.85, 0.5], [0.95, 0.1], [1.15, 0.5], [1.3, 0.1], [1.45, 0.5], [1.55, 0.1], [1.7, 0.9], [1.8, 0.1], [2.05, 0.5], [2.15, 0.1], [2.4, 0.35]],
    14.07, 8.2, 0.48, DS - 0.21, 0xa9b6de);
}
