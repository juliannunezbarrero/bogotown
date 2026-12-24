export const medidas = { ancho: 75.4, fondo: 81.3, alto: 44.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xb8afa2, STONE2 = 0xa89f92, JOINT = 0x8d857a, DARK = 0x23282a;
  const GL = [0x5f9a9c, 0x4f8a90, 0x74adb0, 0x3f7680, 0x6aa3a4];
  const LINE = 0xa4b4b4, ROOF = 0x8b8b86;

  // ---------- helpers for oblique walls (segment a->b, offset o outwards) ----------
  const nor = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [dz / l, -dx / l];
  };
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const len = (a, b) => Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
  const W = (a, b, y0, y1, o, m, c) => {
    const n = nor(a, b), ax = a[0] + n[0] * o, az = a[1] + n[1] * o, bx = b[0] + n[0] * o, bz = b[1] + n[1] * o;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], m, c);
  };

  // =====================================================================
  // OFFICE TOWER (curved glass)
  // =====================================================================
  const Y0 = 4.8, FH = 3.75, NF = 10, T = Y0 + FH * NF;
  const D = [2.05, 0.25], E = [0.12, 4.5], F = [0.12, 76.8], G = [2.15, 80.9];
  const H = [24.5, 74.6], I = [39.7, 56.5], B = [39.7, 24.6], C = [21.5, 4.95];
  const LQ = 6.5;
  const Q = mix(D, C, LQ / len(D, C));
  const P1 = mix(Q, C, 0.87), P2 = mix(C, B, 0.13);
  const N = 12, cv = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t;
    const k0 = u * u * u, k1 = 3 * u * u * t, k2 = 3 * u * t * t, k3 = t * t * t;
    cv.push([k0 * Q[0] + k1 * P1[0] + k2 * P2[0] + k3 * B[0], k0 * Q[1] + k1 * P1[1] + k2 * P2[1] + k3 * B[1]]);
  }
  // solid cores
  caja(3, 22, 0, T - 0.3, 11, 73, 'liso', 0x35474a);
  caja(22, 38, 0, T - 0.3, 26, 56, 'liso', 0x35474a);

  const color = (i, f) => GL[(i * 7 + f * 5 + i * f * 3) % 11 % 5];
  const lines = (a, b, y) => {
    W(a, b, y - 0.06, y + 0.06, 0.05, 'metal', LINE);
    W(a, b, y + 0.95, y + 1.02, 0.05, 'metal', LINE);
    W(a, b, y + 2.65, y + 2.72, 0.05, 'metal', LINE);
  };

  // curved main facade
  for (let i = 0; i < N; i++) {
    const a = cv[i], b = cv[i + 1], l = len(a, b);
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * FH;
      W(a, b, y, y + FH, 0, 'vidrio', color(i, f));
      lines(a, b, y);
      if ((i * 5 + f * 3) % 4 === 0) {
        const t = ((i + f) % 3) * 0.3 + 0.1;
        W(mix(a, b, t), mix(a, b, t + 0.08 / l), y, y + FH, 0.06, 'metal', 0xc3cccb);
      }
    }
    W(a, b, T - 0.12, T + 0.45, 0.05, 'vidrio', 0x7fb0b2);
  }

  // slanted fold next to the stone pylon
  const edge = y => (LQ - 0.4) * (1 - (y - Y0) / (T - Y0)) + 0.05;
  const nd = nor(D, Q);
  const at = (s, y, o) => {
    const p = mix(D, Q, s / LQ);
    return [p[0] + nd[0] * o, y, p[1] + nd[1] * o];
  };
  for (let f = 0; f < NF; f++) {
    const y = Y0 + f * FH, y1 = y + FH;
    cuad(at(edge(y), y, 0), at(LQ, y, 0), at(LQ, y1, 0), at(edge(y1), y1, 0), 'vidrio', GL[(f * 3 + 1) % 5]);
    W(D, Q, y, y1, -1, 'vidrio', GL[(f * 2) % 5]);
    W(D, Q, y - 0.05, y + 0.06, -0.94, 'metal', LINE);
    W(D, Q, y + 0.95, y + 1.02, -0.94, 'metal', LINE);
    W(D, Q, y + 2.65, y + 2.72, -0.94, 'metal', LINE);
    for (const h of [0, 0.98, 2.68]) {
      const yy = y + h;
      cuad(at(edge(yy), yy - 0.04, 0.05), at(LQ, yy - 0.04, 0.05), at(LQ, yy + 0.05, 0.05), at(edge(yy), yy + 0.05, 0.05), 'metal', LINE);
    }
  }
  cuad(at(edge(Y0), Y0, 0), at(edge(T), T, 0), at(edge(T), T, -1), at(edge(Y0), Y0, -1), 'liso', 0x1f2c30);
  cuad(at(edge(Y0), Y0, 0.06), at(edge(Y0) + 0.18, Y0, 0.06), at(edge(T) + 0.18, T, 0.06), at(edge(T), T, 0.06), 'metal', 0x2c3a3e);
  cuad(at(0, Y0, 0), at(LQ, Y0, 0), at(LQ, Y0, -1), at(0, Y0, -1), 'concreto', STONE2);
  W(D, Q, T - 0.12, T + 0.45, 0.05, 'vidrio', 0x7fb0b2);

  // stone pylon at the corner
  W(E, D, 0, T + 0.45, 0, 'concreto', STONE);
  cuad(at(0, 0, 0), at(0, T, 0), at(0, T, -1.3), at(0, 0, -1.3), 'concreto', STONE2);
  for (let k = 1; k < 23; k++) W(E, D, k * 1.87, k * 1.87 + 0.04, 0.03, 'liso', JOINT);
  W(mix(E, D, 0.5), mix(E, D, 0.51), 0, T, 0.03, 'liso', JOINT);

  // left facade: two long glass sections with a recessed slot between them
  const secs = [[[0.12, 38], E], [F, [0.12, 41.5]]];
  secs.forEach((s, q) => {
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * FH;
      for (let i = 0; i < 6; i++) W(mix(s[0], s[1], i / 6), mix(s[0], s[1], (i + 1) / 6), y, y + FH, 0, 'vidrio', color(i + q * 6, f));
      lines(s[0], s[1], y);
      for (let k = 0; k < 3; k++) {
        const t = ((k * 31 + f * 17 + q * 11) % 89) / 92 + 0.01;
        W(mix(s[0], s[1], t), mix(s[0], s[1], t + 0.004), y, y + FH, 0.06, 'metal', 0xc3cccb);
      }
    }
    W(s[0], s[1], T - 0.12, T + 0.45, 0.05, 'vidrio', 0x7fb0b2);
  });
  pano('izq', 38, 41.5, 0, T + 0.3, 1.5, 'concreto', STONE);
  cuad([0.12, 0, 41.5], [1.5, 0, 41.5], [1.5, T, 41.5], [0.12, T, 41.5], 'vidrio', 0x2f5358);
  cuad([0.12, 0, 38], [1.5, 0, 38], [1.5, T, 38], [0.12, T, 38], 'vidrio', 0x2f5358);

  // inner side and back of the tower
  [[B, I], [I, H], [H, G], [G, F]].forEach((s, q) => {
    W(s[0], s[1], 0, Y0, 0, 'concreto', STONE2);
    for (let f = 0; f < NF; f++) {
      const y = Y0 + f * FH;
      W(s[0], mix(s[0], s[1], 0.5), y, y + FH, 0, 'vidrio', color(q, f));
      W(mix(s[0], s[1], 0.5), s[1], y, y + FH, 0, 'vidrio', color(q + 4, f));
      W(s[0], s[1], y - 0.06, y + 0.06, 0.05, 'metal', LINE);
      W(s[0], s[1], y + 0.95, y + 1.02, 0.05, 'metal', LINE);
    }
    W(s[0], s[1], T - 0.12, T + 0.45, 0.05, 'vidrio', 0x7fb0b2);
  });

  // ground floor of the tower: recessed shopfronts under a stone fascia
  const ground = (a, b) => {
    const n = nor(a, b), g = 1.2;
    W(a, b, 0, 4, -g, 'vidrio', 0x31464a);
    W(a, b, 0, 0.35, -g + 0.05, 'liso', DARK);
    W(a, b, 4, Y0, 0, 'concreto', STONE2);
    cuad([a[0], 4, a[1]], [b[0], 4, b[1]], [b[0] - n[0] * g, 4, b[1] - n[1] * g], [a[0] - n[0] * g, 4, a[1] - n[1] * g], 'liso', 0x4a4a48);
  };
  const awning = (a, b) => {
    const n = nor(a, b), g = 1.2;
    cuad([a[0] - n[0] * g, 3.95, a[1] - n[1] * g], [b[0] - n[0] * g, 3.95, b[1] - n[1] * g], [b[0], 3, b[1]], [a[0], 3, a[1]], 'liso', 0x1d1f22);
    W(a, b, 2.4, 3, 0, 'liso', 0x17191b);
  };
  const pier = (p, n) => {
    const x = p[0] - n[0] * 0.8, z = p[1] - n[1] * 0.8;
    caja(x - 0.5, x + 0.5, 0, 4.1, z - 0.5, z + 0.5, 'concreto', STONE);
  };
  ground(D, Q);
  for (let i = 0; i < N; i++) {
    ground(cv[i], cv[i + 1]);
    if (i < 3) awning(cv[i], cv[i + 1]);
    if (i % 3 === 0) pier(cv[i], nor(cv[i], cv[i + 1]));
  }
  W(mix(D, Q, 0.2), mix(D, Q, 0.75), 0.4, 3.3, -1.1, 'liso', 0x8e1f24);
  W(mix(cv[4], cv[5], 0.2), mix(cv[4], cv[5], 0.8), 1.4, 3.2, -1.1, 'liso', 0xa3262b);
  secs.forEach(s => {
    ground(s[0], s[1]);
    for (let k = 0; k <= 4; k++) pier(mix(s[0], s[1], 0.03 + k * 0.235), [-1, 0]);
  });
  for (let k = 0; k < 3; k++) awning([0.12, 36 - k * 9.6], [0.12, 27.2 - k * 9.6]);
  aviso('frente', 10.5, 12.8, 2.45, 2.95, 2.2, 'DON BENÍTEZ', { fondo: 0x17191b, tinta: 0xf0f0ea });
  aviso('frente', 6, 8.6, 40.5, 41.8, 1.1, 'Marsh', { fondo: 0x4f7f86, tinta: 0xe4eaea });
  aviso('frente', 8.8, 13, 40.5, 41.8, 1.78, 'McLennan', { fondo: 0x4f7f86, tinta: 0xe4eaea });

  // tower roof
  const top = [D].concat(cv);
  for (let i = 0; i < top.length - 1; i++) {
    const a = top[i], b = top[i + 1];
    cuad([a[0], T, a[1]], [b[0], T, b[1]], [b[0], T, 24.6], [a[0], T, 24.6], 'concreto', ROOF);
    W(a, b, T + 0.95, T + 1.03, -0.1, 'metal', 0xc8cdcc);
    const n = nor(a, b), x = a[0] - n[0] * 0.15, z = a[1] - n[1] * 0.15;
    caja(x - 0.03, x + 0.03, T - 0.05, T + 1, z - 0.03, z + 0.03, 'metal', 0xc8cdcc);
  }
  cuad([E[0], T, E[1]], [D[0], T, D[1]], [D[0], T, 24.6], [E[0], T, 24.6], 'concreto', ROOF);
  techo(1.5, 39.7, 24.6, 56.5, T, 'concreto', ROOF);
  techo(0.12, 1.5, 24.6, 38, T, 'concreto', ROOF);
  techo(0.12, 1.5, 41.5, 56.5, T, 'concreto', ROOF);
  cuad([0.12, T, 56.5], [39.7, T, 56.5], [H[0], T, H[1]], [F[0], T, F[1]], 'concreto', ROOF);
  cuad([F[0], T, F[1]], [H[0], T, H[1]], [G[0], T, G[1]], [F[0], T, F[1] + 0.01], 'concreto', ROOF);
  caja(8, 28, T - 0.1, 44.5, 22, 56, 'liso', 0x9a9d9b);
  caja(12, 18, T - 0.1, 43.8, 60, 68, 'metal', 0x8f9594);

  // =====================================================================
  // GLASS LINK between tower and hotel
  // =====================================================================
  const LH = 36;
  caja(39.7, 55.5, 0, LH, 27, 56.5, 'liso', 0x3c5356);
  caja(49.6, 55.5, 0, LH, 24.5, 27, 'concreto', STONE2);
  caja(39.7, 49.6, 0, 7.4, 24.65, 27, 'concreto', STONE);
  baranda('frente', 39.9, 49.4, 7.4, 24.8, { alto: 1, color: 0x9aa3a3, vidrio: 0x9cc4c4 });
  for (let f = 0; f < 8; f++) {
    const y = 7.4 + f * 3.575;
    for (let i = 0; i < 4; i++) {
      pano('frente', 39.7 + i * 2.475, 39.7 + (i + 1) * 2.475, y, y + 3.575, 26.95, 'vidrio', [0x3d6f6c, 0x4a807b, 0x35625f][(i * 2 + f) % 3]);
      if ((i + f) % 3 === 0) pano('frente', 40.5 + i * 2.475, 40.57 + i * 2.475, y, y + 3.575, 26.9, 'metal', LINE);
    }
    pano('fondo', 39.8, 55.4, y + 0.8, y + 3, 56.55, 'vidrio', 0x4a807b);
    for (const h of [0, 0.95, 2.65]) pano('frente', 39.7, 49.6, y + h, y + h + 0.08, 26.9, 'metal', LINE);
  }
  for (let i = 0; i < 3; i++) ventana('frente', 40.1 + i * 2.8, 42.8 + i * 2.8, 0.1, 3.7, 24.65, { vidrio: 0x2f4548, marco: 0x2b3032, nx: 2 });
  pano('frente', 39.9, 48.7, 3.85, 4.75, 24.6, 'liso', 0x2b3032);
  aviso('frente', 40.3, 48.3, 3.95, 4.65, 24.57, 'Bogotá Corporate Center', { fondo: 0x2b3032, tinta: 0xe6e6e0 });
  caja(42, 53, LH - 0.1, LH + 1.6, 34, 50, 'metal', 0x8f9594);

  // =====================================================================
  // MARRIOTT HOTEL (stone)
  // =====================================================================
  const XR = 75.3, ZF = 3.4, BH = 9.2, HF = 3.6, HT = 40.2, RT = 39.4, ZB = 78.8;
  // ground floors
  caja(49.6, 66.9, 0, BH, ZF, 24.5, 'concreto', STONE);
  caja(66.9, 73.3, 0, BH, 4.7, 24.5, 'concreto', STONE2);
  caja(73.3, 73.9, 0, BH, 4.7, 16.5, 'concreto', STONE2);
  caja(73.9, XR, 0, BH, ZF, 16.5, 'concreto', STONE);
  caja(55.5, 73.3, 0, BH, 24.5, ZB, 'concreto', STONE);
  caja(73.3, XR, 0, BH, 40, ZB, 'concreto', STONE);
  // upper floors
  caja(52, XR, BH, RT, ZF, 24.5, 'concreto', STONE);
  caja(49.6, 52, BH, RT, ZF, 15, 'concreto', STONE);
  caja(49.6, 52, BH, 37.6, 15, 24.5, 'concreto', STONE);
  caja(55.5, XR, BH, RT, 24.5, ZB, 'concreto', STONE);
  // blank stair tower on the left with the louvred notch
  caja(47.75, 49.6, 0, HT, 5.4, 15, 'concreto', STONE);
  pano('frente', 47.8, 49.6, 0, HT - 0.3, 5.36, 'metal', 0x8b8d8e);
  for (let k = 0; k < 38; k++) pano('frente', 47.8, 49.6, 0.6 + k * 1.03, 0.72 + k * 1.03, 5.32, 'metal', 0x6c6f71);
  // parapets
  caja(49.6, XR, RT, HT, ZF, ZF + 0.4, 'concreto', STONE);
  caja(XR - 0.4, XR, RT, HT, ZF + 0.4, ZB, 'concreto', STONE);
  caja(55.5, XR - 0.4, RT, HT, ZB - 0.4, ZB, 'concreto', STONE);
  caja(55.5, 55.9, RT, HT, 24.5, ZB - 0.4, 'concreto', STONE);
  caja(52, 55.9, RT, HT, 24.1, 24.5, 'concreto', STONE);
  caja(52, 52.4, RT, HT, 15, 24.1, 'concreto', STONE);
  caja(49.6, 52.4, RT, HT, 14.6, 15, 'concreto', STONE);
  caja(49.6, 50, RT, HT, ZF + 0.4, 14.6, 'concreto', STONE);
  techo(50, XR - 0.4, ZF + 0.4, 14.6, RT + 0.03, 'concreto', ROOF);
  techo(55.9, XR - 0.4, 24.5, ZB - 0.4, RT + 0.03, 'concreto', ROOF);
  caja(59, 71, RT, 42.4, 30, 46, 'liso', 0xa39c92);
  caja(61, 69, RT, 41.6, 56, 68, 'metal', 0x8f9594);

  // stone joints
  for (let f = 0; f < 8; f++) {
    for (const h of [0.75, 3.05]) {
      const y = BH + f * HF + h;
      pano('frente', 49.6, XR, y, y + 0.04, ZF - 0.02, 'liso', JOINT);
      pano('der', ZF, ZB, y, y + 0.04, XR + 0.02, 'liso', JOINT);
      pano('izq', 5.4, 15, y, y + 0.04, 47.73, 'liso', JOINT);
    }
  }
  for (const y of [1.8, 3.6, 5.4, 7.2]) {
    pano('frente', 49.6, 52.8, y, y + 0.04, ZF - 0.02, 'liso', JOINT);
    pano('frente', 54.4, 66.7, y, y + 0.04, ZF - 0.02, 'liso', JOINT);
    pano('der', ZF, 16.5, y, y + 0.04, XR + 0.02, 'liso', JOINT);
    pano('izq', 5.4, 15, y, y + 0.04, 47.73, 'liso', JOINT);
  }
  for (const x of [50.1, 58.1, 66.3, 74.4]) pano('frente', x, x + 0.04, BH + 0.2, HT, ZF - 0.02, 'liso', JOINT);
  for (const z of [7.8, 10.2, 12.6]) pano('izq', z, z + 0.04, 0, HT, 47.73, 'liso', JOINT);
  for (const z of [5.8, 8.2, 10.6]) pano('der', z, z + 0.04, 0, HT, XR + 0.02, 'liso', JOINT);

  // front windows: exact rhythm, rows from top (0) to bottom (7)
  const win = { vidrio: 0x8fa3a6, marco: 0x77797a, grosor: 0.07 };
  const L1 = [[2.1, 4.4], [6.2, 8.5]], L2 = [[2.1, 4.9], [5.3, 8.5]];
  const M1 = [[10.3, 12.6], [14.3, 16.6]], M2 = [[10.3, 13.3], [13.7, 16.7]];
  const R1 = [[18.4, 20.7], [22.5, 24.8]], R2 = [[18.6, 21.6], [22.1, 25.1]];
  const rows = [
    [L1, M2, R2], [L1, M2, R2], [L1, M1, R2], [L1, M1, R2],
    [L2, M1, R1], [L2, M1, R1], [L1, M1, R2], [L1, M1, R2]
  ];
  rows.forEach((r, k) => {
    const y = BH + (7 - k) * HF;
    r.forEach(g => g.forEach(w => ventana('frente', 48.6 + w[0], 48.6 + w[1], y + 0.8, y + 3, ZF, win)));
    // right facade: 8 modules of single / paired windows
    for (let m = 0; m < 8; m++) {
      const z = 15.7 + m * 7.8;
      const pair = (m + [1, 1, 2, 2, 0, 0, 2, 2][k] * 2) % 4 === 0 || (m === 0 && (k === 2 || k === 3 || k > 5));
      const ws = pair ? [[0.6, 3.5], [3.9, 6.8]] : [[0.7, 2.9], [4.6, 6.8]];
      ws.forEach(w => ventana('der', z + w[0], z + w[1], y + 0.8, y + 3, XR, win));
    }
    // back and inner facades
    for (let m = 0; m < 5; m++) {
      ventana('fondo', 56.4 + m * 3.8, 58.7 + m * 3.8, y + 0.8, y + 3, ZB, win);
      if (m < 4) ventana('izq', 58.6 + m * 5, 60.9 + m * 5, y + 0.8, y + 3, 55.5, win);
    }
    if (k > 0) {
      ventana('izq', 16, 18.6, y + 0.8, y + 3, 49.6, win);
      ventana('izq', 20.4, 23, y + 0.8, y + 3, 49.6, win);
    }
  });
  // tall glass slot on the right facade
  pano('der', 12.7, 14.3, BH, 37.6, XR + 0.03, 'vidrio', 0x4d6068);
  for (let f = 0; f < 9; f++) pano('der', 12.7, 14.3, BH + f * 3.55, BH + 0.1 + f * 3.55, XR + 0.05, 'metal', 0x7b8488);

  // front ground floors: dark reveal, glass strip, blank panel with logo, glazed bay
  pano('frente', 52.9, 66.9, 8.75, 9.1, ZF - 0.03, 'vidrio', 0x2b3336);
  ventana('frente', 52.9, 54.3, 0.5, 8.7, ZF, { vidrio: 0x3b4c50, marco: 0x555b5d, ny: 5 });
  ventana('frente', 67, 73.8, 5.1, 8.9, 4.7, { vidrio: 0x6f8688, marco: 0x4a4f50, nx: 3, ny: 2 });
  ventana('frente', 67, 73.8, 0.5, 4.2, 4.7, { vidrio: 0x5b7072, marco: 0x4a4f50, nx: 3, ny: 2 });
  caja(66.9, 73.9, 4.3, 5, 4, 4.7, 'concreto', STONE);
  caja(66.9, 73.9, 0, 0.5, 3.7, 4.7, 'concreto', STONE2);
  baranda('frente', 67, 73.8, 5, 4.1, { alto: 1, color: 0x8d9494, vidrio: 0x9fb8b8 });

  // hotel entrance on the right side, recessed under the upper floors
  for (let i = 0; i < 4; i++) {
    const z = 16.9 + i * 5.8;
    ventana('der', z, z + 5.2, 0.1, 4.3, 73.3, { vidrio: 0x4e6265, marco: 0x4a4f50, nx: 4 });
    ventana('der', z, z + 5.2, 5.2, 8.7, 73.3, { vidrio: 0x5f7678, marco: 0x4a4f50, nx: 4 });
    if (i > 0) caja(74.5, XR, 0, BH, z - 0.7, z + 0.1, 'concreto', STONE);
  }
  caja(73.3, 75.2, 4.5, 4.9, 16.5, 40, 'metal', 0x55595a);
  aviso('der', 24, 31, 5.0, 5.6, 75.22, 'BOGOTÁ MARRIOTT HOTEL', { fondo: 0x55595a, tinta: 0xf0ece4 });
  for (let i = 0; i < 5; i++) ventana('der', 42 + i * 7.3, 46.2 + i * 7.3, 1.2, 4, XR, { vidrio: 0x5b7072, marco: 0x4a4f50, nx: 2 });
  ventana('fondo', 58, 63, 0.1, 4, ZB, { vidrio: 0x3b4c50, marco: 0x4a4f50, nx: 3 });
  pano('fondo', 66, 71, 0, 4.2, ZB + 0.03, 'metal', 0x6f7375);

  // Marriott logos: red M built from three strokes, plus lettering
  const strokes = [
    [[0, 0], [0.22, 0], [0.55, 0.6], [0.42, 0.78]],
    [[0.38, 1], [0.57, 1], [0.72, 0], [0.54, 0]],
    [[0.66, 1], [0.82, 1], [1, 0], [0.82, 0]]
  ];
  const logo = (cara, c, y, w, h, p) => {
    strokes.forEach(s => {
      const q = s.map(v => {
        const u = (v[0] - 0.5) * w, yy = y + v[1] * h;
        if (cara === 'frente') return [c + u, yy, p - 0.06];
        if (cara === 'izq') return [p - 0.06, yy, c - u];
        return [p + 0.06, yy, c + u];
      });
      cuad(q[0], q[1], q[2], q[3], 'liso', 0xb3202c);
    });
    aviso(cara, c - w * 0.75, c + w * 0.75, y - h * 0.42, y - h * 0.1, p + (cara === 'der' ? 0.05 : -0.05), 'MARRIOTT', { fondo: STONE, tinta: 0x3a2a2a });
  };
  logo('frente', 61, 5.6, 2.3, 2, ZF);
  logo('izq', 10.2, 34.2, 3.6, 3.2, 47.75);
  logo('der', 8, 34.2, 3.6, 3.2, XR);
}
