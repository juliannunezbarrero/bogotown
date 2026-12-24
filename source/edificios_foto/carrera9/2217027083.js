export const medidas = { ancho: 43.3, fondo: 19.2, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc0704a, LAD2 = 0xb5623f, CEM = 0x9a938a, AZUL = 0x8fb0dc, FIBRO = 0xb9b5aa, ZINC = 0xa4a9ad;
  const MAD = 0x8a5a33, NEG = 0x211f2a, ROSA = 0xe3a9b0, VID = 0x4d5f70, BLA = 0xe6e4de;

  // ---------- helpers for oblique walls ----------
  const muro = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L;
    return { L, P: (s, y, d) => [ax + ux * s + uz * d, y, az + uz * s - ux * d] };
  };
  const plano = (W, s0, s1, y0, y1, d, m, c) =>
    cuad(W.P(s0, y0, d), W.P(s1, y0, d), W.P(s1, y1, d), W.P(s0, y1, d), m, c);
  const bloque = (W, s0, s1, y0, y1, d0, d1, m, c) => {
    const P = W.P;
    plano(W, s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
  };
  const vent = (W, s0, s1, y0, y1, xs, ys, marco, vidrio) => {
    const g = 0.06;
    plano(W, s0, s1, y0, y1, 0.02, 'vidrio', vidrio);
    bloque(W, s0, s1, y0, y0 + g, 0, 0.07, 'liso', marco);
    bloque(W, s0, s1, y1 - g, y1, 0, 0.07, 'liso', marco);
    bloque(W, s0, s0 + g, y0, y1, 0, 0.07, 'liso', marco);
    bloque(W, s1 - g, s1, y0, y1, 0, 0.07, 'liso', marco);
    for (const f of xs) { const s = s0 + (s1 - s0) * f; bloque(W, s - 0.025, s + 0.025, y0, y1, 0, 0.06, 'liso', marco); }
    for (const t of ys) {
      const y = y0 + (y1 - y0) * t[0], a = s0 + (s1 - s0) * t[1], b = s0 + (s1 - s0) * t[2];
      bloque(W, a, b, y - 0.025, y + 0.025, 0, 0.055, 'liso', marco);
    }
  };
  const disco = (W, s, y, rs, ry, d, c, rot = 0, n = 14) => {
    const q = [];
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) * 2 * Math.PI / n, u = Math.cos(a) * rs, v = Math.sin(a) * ry;
      q.push(W.P(s + u * Math.cos(rot) - v * Math.sin(rot), y + u * Math.sin(rot) + v * Math.cos(rot), d));
    }
    for (let i = 0; i <= n / 2 - 2; i++) cuad(q[i], q[i + 1], q[n - 2 - i], q[n - 1 - i], 'liso', c);
  };
  const raya = (W, s0, y0, s1, y1, w, d, c) => {
    const L = Math.hypot(s1 - s0, y1 - y0), a = -(y1 - y0) / L * w / 2, b = (s1 - s0) / L * w / 2;
    cuad(W.P(s0 - a, y0 - b, d), W.P(s1 - a, y1 - b, d), W.P(s1 + a, y1 + b, d), W.P(s0 + a, y0 + b, d), 'liso', c);
  };
  const trazo = (W, pts, w, d, c) => {
    for (let i = 0; i < pts.length - 1; i++) raya(W, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, d, c);
  };
  // prism with per-vertex top height: [x, z, y]
  const prisma = (pts, m, c) => {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], b[2], b[1]], [a[0], a[2], a[1]], m, c);
    }
  };
  // real corrugated sheet: front edge A-B, back edge D-C, points [x, y, z]
  const teja = (A, B, C, D, paso, m, c1, c2) => {
    const n = Math.max(2, Math.round(Math.hypot(B[0] - A[0], B[2] - A[2]) / paso) * 2);
    const mix = (p, q, i) => {
      const t = i / n;
      return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + (i % 2 ? 0.075 : 0), p[2] + (q[2] - p[2]) * t];
    };
    for (let i = 0; i < n; i++) cuad(mix(A, B, i), mix(A, B, i + 1), mix(D, C, i + 1), mix(D, C, i), m, i % 2 ? c1 : c2);
  };

  // ================= 1. CLOTHES SHOP (oblique left end) =================
  const W1 = muro(0.02, 0.05, 4.9, 2.75);
  prisma([[0.02, 0.05, 2.5], [4.9, 2.75, 2.5], [4.9, 18.75, 3.1], [0.52, 19.1, 3.1]], 'liso', 0xb9b6ae);
  teja(W1.P(0, 2.5, 0.12), W1.P(W1.L, 2.5, 0.12), [4.9, 3.1, 18.78], [0.52, 3.1, 19.12], 0.3, 'metal', ZINC, 0x8d9296);
  plano(W1, 0.15, 3.35, 0.05, 2.3, 0.02, 'liso', 0x25242a);
  bloque(W1, 0, 0.14, 0, 2.5, 0, 0.12, 'liso', 0xd8d8d2);
  bloque(W1, 3.35, 3.6, 0, 2.5, 0, 0.12, 'liso', 0xd8d8d2);
  const ropa = [0x23395e, 0x1d1d22, 0xd98bc0, 0x2f62c4, 0x9dbd3a, 0x8fb52f, 0x3a3436, 0x77706c, 0x1e1e24, 0xb2475a];
  for (let i = 0; i < ropa.length; i++) {
    const s = 0.2 + i * 0.31;
    bloque(W1, s, s + 0.27, 1.0 + (i * 7 % 5) * 0.11, 2.12, 0, 0.12 + (i % 3) * 0.05, 'liso', ropa[i]);
  }
  bloque(W1, 0.9, 1.9, 0, 0.75, 0, 0.35, 'liso', 0x1c1c20);
  bloque(W1, 2.3, 2.9, 0, 0.6, 0, 0.3, 'liso', 0xb8322f);
  // green awning
  cuad(W1.P(0, 2.72, 0), W1.P(3.6, 2.72, 0), W1.P(3.6, 2.4, 0.9), W1.P(0, 2.4, 0.9), 'liso', 0x3f9a5c);
  cuad(W1.P(0, 2.4, 0.9), W1.P(3.6, 2.4, 0.9), W1.P(3.6, 2.2, 0.9), W1.P(0, 2.2, 0.9), 'liso', 0x2f8a4d);
  bloque(W1, 0, 3.6, 2.45, 2.72, 0, 0.05, 'liso', 0x2f8a4d);
  // roof sign
  for (const x of [2.05, 3.5]) caja(x, x + 0.06, 2.3, 4.0, 2.06, 2.12, 'metal', 0x6b3a30);
  caja(1.95, 3.65, 2.75, 3.95, 2.0, 2.06, 'liso', 0x2f4a35);
  aviso('frente', 2.5, 3.63, 2.8, 3.9, 1.98, 'Biofashion Shalom', { fondo: 0x2f4a35, tinta: 0xf0c9d6 });
  pano('frente', 1.97, 2.48, 2.8, 3.9, 1.98, 'liso', 0xe4e4d8);
  pano('frente', 2.06, 2.4, 3.05, 3.65, 1.965, 'liso', 0x7c2f50);
  // red sheet fence behind the sign
  caja(0.3, 1.9, 2.4, 3.2, 2.6, 2.66, 'metal', 0x8c2c30);
  // grey tarp bay
  plano(W1, 3.6, W1.L, 0, 2.4, 0.02, 'liso', 0x6c6a68);
  bloque(W1, 3.7, W1.L - 0.1, 0.25, 2.35, 0, 0.09, 'liso', 0xa3a19d);
  bloque(W1, 3.6, W1.L, 2.2, 2.34, 0, 0.3, 'liso', 0xc9c3b4);
  teja(W1.P(3.6, 2.36, 0.65), W1.P(W1.L, 2.36, 0.65), W1.P(W1.L, 2.56, -0.1), W1.P(3.6, 2.56, -0.1), 0.24, 'metal', 0xc94448, 0xb0363c);

  // ================= 2. ANTOJITOS + BLUE HOUSE =================
  prisma([[4.9, 4, 2.55], [13.52, 4, 2.55], [13.7, 8.7, 2.74], [14.08, 17.2, 3.07], [14.1, 17.9, 3.1], [4.9, 18.7, 3.1]], 'liso', AZUL);
  caja(4.9, 6.2, 0, 2.52, 3.02, 4, 'liso', AZUL);
  caja(7.9, 13.5, 0, 2.52, 3.02, 4, 'liso', AZUL);
  caja(6.2, 7.9, 2.15, 2.52, 3.02, 4, 'liso', 0x2b4a9c);
  // recessed shop
  pano('frente', 6.2, 7.9, 0, 2.15, 3.98, 'liso', 0x3a2f30);
  for (let j = 0; j < 4; j++) {
    caja(6.22, 7.0, 0.4 + j * 0.42, 0.44 + j * 0.42, 3.55, 4, 'metal', 0xc8c4bd);
    for (let i = 0; i < 5; i++)
      caja(6.26 + i * 0.145, 6.37 + i * 0.145, 0.44 + j * 0.42, 0.68 + j * 0.42, 3.65, 3.9, 'liso', [0xc23a3a, 0xe2b23c, 0x3a78b8, 0xe58aa8, 0x6fa04a][(i + j * 2) % 5]);
  }
  caja(7.1, 7.88, 0, 0.95, 3.3, 3.7, 'liso', 0xe7a4b4);
  ventana('frente', 7.1, 7.88, 0.95, 1.6, 3.35, { vidrio: 0x8fa5ad, marco: 0xe8e4de });
  caja(7.1, 7.88, 0.95, 1.6, 3.36, 3.7, 'liso', 0xd8c9c2);
  // open striped door leaf
  caja(5.6, 6.2, 0, 2.15, 2.96, 3.02, 'liso', 0xece8e4);
  const rayas = [0xe58aa8, 0xffffff, 0x3a6f9c, 0xe58aa8, 0x8a4b52];
  for (let i = 0; i < 5; i++) pano('frente', 5.62 + i * 0.115, 5.7 + i * 0.115, 0.15 + (i % 2) * 0.3, 2.1, 2.945, 'liso', rayas[i]);
  pano('frente', 5.6, 6.2, 1.75, 2.15, 2.935, 'liso', 0xe58aa8);
  // banners
  const cartel = (a, b, y0, y1) => {
    caja(a, b, y0, y1, 2.97, 3.02, 'liso', 0xf0d9d6);
    aviso('frente', a + 0.06, b - 0.06, y1 - 0.5, y1 - 0.12, 2.95, 'Antojitos', { fondo: 0xb9dccb, tinta: 0x7a4a3a });
    const cs = [0xc9486a, 0x7a4436, 0xd8783e];
    for (let i = 0; i < 4; i++) pano('frente', a + 0.12, b - 0.12, y1 - 0.72 - i * 0.16, y1 - 0.63 - i * 0.16, 2.955, 'liso', cs[i % 2]);
    for (let i = 0; i < 3; i++) pano('frente', a + 0.08 + i * (b - a - 0.1) / 3, a + 0.02 + (i + 1) * (b - a - 0.1) / 3, y0 + 0.06, y0 + 0.28, 2.955, 'liso', cs[i]);
  };
  cartel(4.98, 5.55, 0.95, 2.2);
  cartel(7.92, 8.55, 0.4, 2.2);
  cartel(8.65, 9.35, 0.4, 2.15);
  // red awning
  teja([4.9, 2.36, 2.3], [8.6, 2.36, 2.3], [8.6, 2.58, 3.1], [4.9, 2.58, 3.1], 0.24, 'metal', 0xc94448, 0xb0363c);
  pano('frente', 4.9, 8.6, 2.2, 2.5, 3.0, 'liso', 0x2b4a9c);
  // round tag on the blue wall
  const WB = muro(4.9, 3.02, 13.5, 3.02);
  const aro = (W, s, y, r, w, d, c) => {
    const p = [];
    for (let i = 0; i <= 12; i++) p.push([s + r * Math.cos(i * Math.PI / 6), y + r * Math.sin(i * Math.PI / 6)]);
    trazo(W, p, w, d, c);
  };
  aro(WB, 4.95, 1.9, 0.27, 0.025, 0.02, 0x2a3350);
  trazo(WB, [[4.8, 2.0], [4.9, 2.08], [4.92, 1.9], [5.05, 2.05], [5.1, 1.92]], 0.025, 0.02, 0x2a3350);
  trazo(WB, [[4.82, 1.76], [4.95, 1.8], [5.08, 1.74]], 0.025, 0.02, 0x2a3350);
  // house door
  caja(10.25, 11.25, 0, 2.05, 2.96, 3.02, 'liso', 0xcfc3b6);
  pano('frente', 10.35, 11.15, 0.05, 1.45, 2.945, 'metal', 0xe0d6ca);
  for (let i = 0; i < 7; i++) pano('frente', 10.42 + i * 0.105, 10.435 + i * 0.105, 0.1, 1.4, 2.935, 'liso', 0xa99c90);
  ventana('frente', 10.35, 11.15, 1.5, 1.95, 2.96, { vidrio: 0x2a2c30, marco: 0xe0d6ca, grosor: 0.04, nx: 4, ny: 1 });
  aviso('frente', 10.5, 11.1, 2.12, 2.26, 2.99, '158 A 13', { fondo: 0x1f5a3c, tinta: 0xffffff });
  // barred window
  ventana('frente', 11.5, 12.5, 0.55, 2.05, 3.02, { vidrio: 0x46414a, marco: 0xd9d2c8, nx: 2, ny: 1 });
  for (let i = 0; i < 5; i++) {
    const a = 6.6 + i * 0.2;
    raya(WB, a, 0.55, Math.min(a + 0.5, 7.6), 0.55 + 1.5 * (Math.min(a + 0.5, 7.6) - a) / 0.5, 0.018, 0.08, 0xe0dbd2);
    raya(WB, a, 2.05, Math.min(a + 0.5, 7.6), 2.05 - 1.5 * (Math.min(a + 0.5, 7.6) - a) / 0.5, 0.018, 0.08, 0xe0dbd2);
  }
  // blue graffiti
  trazo(WB, [[7.7, 2.0], [7.85, 1.3], [8.1, 1.75], [8.15, 1.1], [8.4, 0.85], [8.5, 1.3]], 0.07, 0.02, 0x25408c);
  trazo(WB, [[7.95, 1.9], [8.2, 2.2], [8.45, 1.95], [8.25, 1.6], [8.5, 1.45], [8.35, 1.15]], 0.05, 0.025, 0x25408c);
  trazo(WB, [[7.75, 1.15], [8.4, 0.72], [8.55, 1.05]], 0.08, 0.03, 0x1f3678);
  // roofs
  teja([4.9, 2.5, 2.85], [10, 2.5, 2.65], [10, 3.1, 18.28], [4.9, 3.1, 18.74], 0.26, 'concreto', 0xcac7bd, FIBRO);
  teja([10, 2.5, 2.6], [13.5, 2.5, 2.6], [14.1, 3.1, 17.92], [10, 3.1, 18.28], 0.2, 'metal', ZINC, 0x878b8d);
  for (let i = 0; i < 16; i++) {
    const x = 10.2 + (i * 5 % 13) * 0.24, z = 3.0 + (i * 7 % 16) * 0.42, y = 2.5 + (z - 2.6) * 0.039;
    caja(x, x + 0.3, y, y + 0.17, z, z + 0.16, 'ladrillo', i % 3 ? 0xa8694c : 0x8c8378);
  }
  // rear brick room rising above the roofs
  caja(7.6, 12.8, 2.6, 4.75, 12.2, 17.4, 'ladrillo', LAD);
  caja(7.5, 12.9, 4.75, 4.92, 12.1, 17.5, 'concreto', CEM);
  for (const x of [7.6, 9.6, 12.6]) caja(x, x + 0.2, 2.6, 4.75, 12.15, 12.2, 'concreto', CEM);
  ventana('frente', 10.6, 11.7, 3.15, 4.4, 12.2, { vidrio: 0x3a2c38, marco: 0xa79f95, nx: 2, ny: 1 });
  ventana('fondo', 9, 10.4, 3.4, 4.4, 17.4, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  caja(10.2, 10.9, 4.92, 5.12, 12.6, 13.4, 'metal', 0xb6babd);
  // satellite dish
  caja(12.7, 12.75, 4.9, 5.25, 12.3, 12.35, 'metal', 0x777777);
  disco(muro(12.3, 12.28, 13.2, 12.28), 0.43, 5.3, 0.36, 0.32, 0, 0x3a78b0);

  // ================= 3. BRICK YARD WALL =================
  const W3 = muro(13.72, 8.64, 21.55, 9.84);
  bloque(W3, 0, W3.L, 0, 2.55, -0.25, 0, 'ladrillo', LAD2);
  bloque(W3, 0, W3.L, 2.55, 2.63, -0.28, 0.02, 'concreto', CEM);
  for (const s of [0, 4.2, 5.5, 7.3]) bloque(W3, s, s + 0.22, 0, 2.6, 0, 0.05, 'concreto', CEM);
  // green graffiti
  disco(W3, 0.85, 1.3, 0.4, 0.95, 0.02, 0xb9b08c, 0.2);
  trazo(W3, [[0.6, 2.2], [1.1, 1.8], [0.7, 1.4], [1.15, 1.0], [0.6, 0.5]], 0.12, 0.035, 0x3f7a5c);
  const letras = [
    [[1.4, 1.9], [2.0, 2.2], [1.5, 1.2], [2.1, 0.8]],
    [[2.1, 2.0], [2.15, 1.0], [2.5, 1.0], [2.55, 2.15]],
    [[2.75, 0.75], [2.8, 2.1], [3.15, 1.8], [2.85, 1.45], [3.2, 0.8]],
    [[3.75, 2.1], [3.35, 1.9], [3.4, 0.7], [3.8, 0.85]],
    [[3.4, 1.4], [3.95, 1.5], [4.05, 2.2]]
  ];
  for (const l of letras) { trazo(W3, l, 0.38, 0.02, 0x23382f); trazo(W3, l, 0.25, 0.035, 0x5fae83); }
  // metal door, window, meter
  bloque(W3, 4.55, 5.4, 0, 2.2, 0, 0.05, 'metal', 0x5a3a30);
  for (let i = 0; i < 6; i++) plano(W3, 4.63 + i * 0.13, 4.65 + i * 0.13, 0.05, 2.15, 0.06, 'liso', 0x3e2822);
  vent(W3, 5.95, 7.05, 1.05, 2.2, [0.5], [[0.7, 0, 1]], 0x6b5648, 0x6d6a66);
  trazo(W3, [[5.72, 1.7], [5.88, 1.5], [5.85, 1.15], [5.7, 1.0]], 0.12, 0.03, 0x5fae83);
  bloque(W3, 7.55, 7.8, 0.3, 0.75, 0, 0.08, 'liso', 0xd6d2c8);

  // ================= 4. LOW REAR SHEDS =================
  prisma([[13.95, 11.5, 2.45], [33, 11.5, 2.45], [33, 17.95, 2.75], [32.55, 18.6, 2.75], [14.15, 17.15, 2.75]], 'ladrillo', LAD2);
  teja([13.95, 2.46, 11.4], [33, 2.46, 11.4], [32.55, 2.76, 18.6], [14.15, 2.76, 17.15], 0.4, 'metal', ZINC, 0x8a8e90);
  cuad([33, 2.46, 11.5], [33, 2.76, 17.95], [32.55, 2.76, 18.6], [32.5, 2.46, 11.5], 'metal', ZINC);
  const WR = muro(32.5, 18.58, 14.2, 17.14);
  for (let i = 0; i < 4; i++) vent(WR, 2 + i * 4.4, 3.4 + i * 4.4, 1.1, 2.1, [0.5], [], BLA, VID);
  // black water tank
  caja(15.6, 16.9, 2.5, 2.85, 13.4, 14.7, 'ladrillo', LAD);
  const tq = [];
  for (let i = 0; i < 10; i++) tq.push([16.25 + 0.55 * Math.cos(i * Math.PI / 5), 14.05 + 0.55 * Math.sin(i * Math.PI / 5)]);
  for (let i = 0; i < 10; i++) {
    const a = tq[i], b = tq[(i + 1) % 10];
    cuad([a[0], 2.85, a[1]], [b[0], 2.85, b[1]], [b[0], 3.8, b[1]], [a[0], 3.8, a[1]], 'liso', 0x1f2022);
  }
  for (let i = 0; i < 4; i++) {
    const a = tq[i], b = tq[i + 1], c = tq[8 - i], d = tq[9 - i];
    cuad([a[0], 3.8, a[1]], [b[0], 3.8, b[1]], [c[0], 3.8, c[1]], [d[0], 3.8, d[1]], 'liso', 0x2a2b2e);
  }

  // ================= 5. TWO-STOREY BRICK HOUSE =================
  const A5 = [22.8, 4.06], B5 = [28, 6.56], C5 = [33, 7.34];
  prisma([[22.8, 4.06, 5.2], [28, 6.56, 5.3], [33, 7.34, 5.33], [33, 14, 5.6], [21.55, 14, 5.6], [21.55, 9.8, 5.43]], 'ladrillo', LAD);
  const W4 = muro(A5[0], A5[1], B5[0], B5[1]), W5 = muro(B5[0], B5[1], C5[0], C5[1]);
  teja(W4.P(-0.1, 5.2, 0.3), W4.P(W4.L, 5.3, 0.3), [28, 5.6, 14.1], [21.55, 5.6, 14.1], 0.26, 'concreto', 0xa09a8e, 0x857f75);
  teja(W5.P(0, 5.3, 0.3), W5.P(W5.L, 5.33, 0.3), [33, 5.6, 14.1], [28, 5.6, 14.1], 0.26, 'concreto', 0xa09a8e, 0x857f75);
  for (const W of [W4, W5]) {
    bloque(W, 0, W.L, 2.62, 2.8, 0, 0.12, 'concreto', CEM);
    bloque(W, 0, W.L, 2.45, 2.62, 0, 0.03, 'concreto', 0x7d7067);
    bloque(W, 0, W.L, 5.06, 5.2, 0, 0.03, 'concreto', CEM);
    for (let i = 0; i < 5; i++) bloque(W, 0.3 + i * 1.05, 0.75 + i * 1.05, 2.66, 2.74, 0.1, 0.135, 'ladrillo', LAD);
  }
  // upper windows, white frames and blue curtains
  const reja1 = [[0.25, 0, 0.22], [0.5, 0, 0.22], [0.76, 0, 1], [0.25, 0.78, 1], [0.5, 0.78, 1]];
  vent(W4, 0.6, 2.0, 3.5, 4.65, [0.22, 0.5, 0.78], reja1, BLA, 0x6f87a8);
  vent(W4, 3.5, 5.55, 3.45, 4.75, [0.17, 0.39, 0.6, 0.82], [[0.25, 0, 0.17], [0.5, 0, 0.17], [0.77, 0, 1], [0.25, 0.82, 1], [0.5, 0.82, 1]], BLA, 0x4a6596);
  vent(W5, 2.2, 3.8, 3.5, 4.7, [0.22, 0.5, 0.78], reja1, BLA, 0x5a749c);
  bloque(W4, 3.42, 5.63, 3.37, 3.45, 0, 0.09, 'concreto', CEM);
  // perforated vent bricks
  for (let i = 0; i < 5; i++) {
    plano(W4, 2.5, 2.66, 2.92 + i * 0.42, 3.12 + i * 0.42, 0.02, 'liso', 0x5a3226);
    plano(W5, 1.0, 1.16, 2.92 + i * 0.42, 3.12 + i * 0.42, 0.02, 'liso', 0x5a3226);
  }
  // ground floor windows
  vent(W4, 1.95, 3.4, 0.75, 2.0, [0.22, 0.78], [[0.2, 0, 0.22], [0.4, 0, 0.22], [0.6, 0, 0.22], [0.8, 0, 1], [0.2, 0.78, 1], [0.4, 0.78, 1], [0.6, 0.78, 1]], 0x6b4428, 0x33333a);
  for (let i = 0; i < 4; i++) {
    raya(W4, 2.3 + i * 0.19, 0.8, 2.5 + i * 0.19, 1.75, 0.012, 0.04, 0xb9b4a8);
    raya(W4, 2.5 + i * 0.19, 0.8, 2.3 + i * 0.19, 1.75, 0.012, 0.045, 0xb9b4a8);
  }
  // white creature graffiti
  disco(W4, 0.95, 1.3, 0.78, 1.1, 0.012, 0x9fb6d2);
  disco(W4, 0.95, 1.3, 0.7, 1.02, 0.024, 0x2a2523);
  disco(W4, 0.95, 1.3, 0.65, 0.97, 0.036, 0xcdb9ac);
  for (const e of [0.65, 1.05]) {
    disco(W4, e, 1.75, 0.2, 0.27, 0.046, 0x2a2523); disco(W4, e, 1.75, 0.17, 0.24, 0.056, 0xece7e0); disco(W4, e, 1.72, 0.05, 0.07, 0.066, 0x2a2523);
  }
  trazo(W4, [[0.5, 0.9], [0.9, 1.35], [1.3, 0.85]], 0.05, 0.05, 0x2a2523);
  // yellow head with cap
  disco(W4, 4.55, 1.3, 1.0, 1.02, 0.012, 0xd8dbe2);
  disco(W4, 4.55, 1.2, 0.92, 0.9, 0.024, 0x26221c);
  disco(W4, 4.55, 1.2, 0.86, 0.84, 0.036, 0xc9a93a);
  disco(W4, 5.45, 1.45, 0.18, 0.24, 0.036, 0xc9a93a);
  disco(W4, 4.6, 2.05, 0.8, 0.32, 0.046, 0x26221c);
  disco(W4, 4.6, 2.05, 0.75, 0.27, 0.056, 0x8d9aa3);
  raya(W4, 3.7, 1.92, 5.3, 1.96, 0.09, 0.066, 0x4a5a66);
  for (const e of [4.05, 4.45, 4.9]) {
    disco(W4, e, 1.65, 0.17, 0.17, 0.07, 0x26221c); disco(W4, e, 1.65, 0.14, 0.14, 0.08, 0xeceae4); raya(W4, e - 0.02, 1.65, e + 0.13, 1.65, 0.03, 0.09, 0x26221c);
  }
  trazo(W4, [[3.95, 1.1], [4.3, 1.2], [4.6, 1.08], [5.1, 1.15]], 0.06, 0.05, 0x26221c);
  for (let i = 0; i < 5; i++) plano(W4, 4.1 + i * 0.2, 4.2 + i * 0.2, 0.98, 1.1, 0.06, 'liso', 0xf0eee6);
  // yellow and blue figure plus pale piece
  disco(W5, 0.95, 1.0, 0.92, 1.0, 0.012, 0x26221c);
  disco(W5, 0.95, 1.0, 0.86, 0.95, 0.024, 0x4a6ca8);
  disco(W5, 0.95, 0.9, 0.66, 0.8, 0.036, 0xc9a93a);
  trazo(W5, [[0.5, 1.1], [0.75, 1.0], [0.55, 0.85]], 0.05, 0.05, 0x26221c);
  trazo(W5, [[1.4, 1.15], [1.1, 1.0], [1.4, 0.85]], 0.05, 0.05, 0x26221c);
  disco(W5, 2.5, 1.75, 0.6, 0.55, 0.012, 0x9fb6d2);
  disco(W5, 2.5, 1.75, 0.45, 0.38, 0.024, 0xd5dbe2);
  disco(W5, 2.5, 1.75, 0.2, 0.16, 0.036, 0x5f7fa8);
  disco(W5, 2.4, 0.75, 0.5, 0.55, 0.024, 0x2b2b33);
  // side entrance door
  bloque(W5, 3.5, 4.45, 0, 2.15, 0, 0.06, 'metal', 0x6b4a38);
  for (let i = 0; i < 4; i++) plano(W5, 3.6, 4.35, 0.15 + i * 0.5, 0.55 + i * 0.5, 0.07, 'metal', 0x7d5945);
  // back windows
  for (const x of [23.2, 26.6, 30]) ventana('fondo', x, x + 1.5, 3.5, 4.6, 14, { vidrio: VID, marco: BLA, nx: 3, ny: 1 });

  // ================= 6. SINGLE-STOREY MURAL HOUSE =================
  prisma([[33, 7.35, 2.62], [43.2, 8.95, 2.62], [42.05, 15.8, 3.1], [33, 14.25, 3.1]], 'ladrillo', LAD);
  const W6 = muro(33, 7.35, 43.2, 8.95), F = W6.L;
  teja(W6.P(0, 2.62, 0.32), W6.P(F, 2.62, 0.32), [42.05, 3.1, 15.82], [33, 3.1, 14.28], 0.26, 'concreto', 0xa8a398, 0x858076);
  bloque(W6, 0, F, 2.5, 2.62, 0, 0.03, 'concreto', 0x7d7067);
  for (const s of [0.6, 1.5, 2.6, 3.3]) plano(W6, s, s + 0.16, 2.2, 2.42, 0.015, 'liso', 0x3a211a);
  // left wooden window
  vent(W6, 0.6, 3.5, 0.75, 1.85, [0.12, 0.38, 0.62, 0.86], [[0.35, 0, 0.12], [0.68, 0, 0.12], [0.35, 0.86, 1], [0.68, 0.86, 1]], MAD, 0x39434a);
  // black mural
  const M = 3.75;
  bloque(W6, M, 7.85, 0, 2.5, 0, 0.012, 'liso', NEG);
  for (let i = 0; i < 34; i++) {
    const s = M + 0.12 + (i * 17 % 39) * 0.1, y = 0.15 + (i * 11 % 23) * 0.1;
    plano(W6, s, s + 0.03, y, y + 0.03, 0.02, 'liso', 0xe9e4ea);
  }
  const flor = (s, y, r, c) => { for (let k = 0; k < 4; k++) { const a = k * Math.PI / 4; raya(W6, s - r * Math.cos(a), y - r * Math.sin(a), s + r * Math.cos(a), y + r * Math.sin(a), 0.035, 0.022 + k * 0.003, c); } };
  flor(4.45, 1.95, 0.13, 0x8d80b8); flor(4.75, 2.12, 0.12, 0x8d80b8); flor(5.1, 2.12, 0.12, 0x8d80b8);
  flor(4.15, 0.4, 0.17, 0xe0b8c4); flor(4.45, 0.3, 0.15, 0xe0b8c4);
  const rama = (s, y, dx, dy) => {
    raya(W6, s, y, s + dx, y + dy, 0.025, 0.022, 0xc9a8bb);
    for (let k = 1; k < 5; k++) {
      const a = s + dx * k / 5, b = y + dy * k / 5;
      raya(W6, a, b, a + 0.13, b + 0.07, 0.04, 0.026, 0xc9a8bb); raya(W6, a, b, a - 0.1, b + 0.09, 0.04, 0.03, 0xc9a8bb);
    }
  };
  rama(3.95, 2.35, 0.2, -0.7); rama(3.9, 0.7, 0.1, 0.65); rama(7.6, 2.4, -0.15, -0.55); rama(7.68, 1.0, 0.02, 0.7);
  // saucer with pink creature
  disco(W6, 5.1, 1.35, 0.92, 0.36, 0.024, 0x7a4a58, 0.65);
  disco(W6, 5.1, 1.35, 0.88, 0.32, 0.034, 0xe9c6c8, 0.65);
  disco(W6, 4.95, 1.5, 0.4, 0.36, 0.044, 0xdf8f98);
  disco(W6, 4.72, 1.78, 0.1, 0.16, 0.05, 0xdf8f98); disco(W6, 5.15, 1.8, 0.1, 0.16, 0.05, 0xdf8f98);
  disco(W6, 5.35, 0.35, 0.65, 0.3, 0.034, 0xdf8f98, 0.15);
  disco(W6, 5.35, 0.42, 0.45, 0.17, 0.044, 0xf0d5d5, 0.15);
  raya(W6, 5.3, 1.0, 5.15, 0.6, 0.07, 0.05, 0xe9c6c8); raya(W6, 5.5, 1.1, 5.4, 0.62, 0.06, 0.05, 0xe9c6c8);
  // photo cards
  const carta = (s, y, t) => {
    raya(W6, s - 0.17 * Math.cos(t), y - 0.17 * Math.sin(t), s + 0.17 * Math.cos(t), y + 0.17 * Math.sin(t), 0.32, 0.034, 0xecd3cf);
    raya(W6, s - 0.11 * Math.cos(t), y - 0.11 * Math.sin(t), s + 0.11 * Math.cos(t), y + 0.11 * Math.sin(t), 0.2, 0.044, 0xa9717c);
  };
  carta(6.05, 1.62, 1.1); carta(5.92, 1.12, 0.7); carta(6.08, 0.92, 0.35);
  // girl and moon
  disco(W6, 7.05, 1.25, 0.6, 0.98, 0.024, 0xe9cfd0);
  disco(W6, 6.8, 1.2, 0.36, 0.7, 0.03, NEG);
  disco(W6, 6.43, 2.0, 0.18, 0.2, 0.044, 0xdf8f98); disco(W6, 7.42, 1.6, 0.17, 0.2, 0.044, 0xdf8f98);
  disco(W6, 6.85, 1.42, 0.47, 0.47, 0.044, 0xdf8f98);
  disco(W6, 6.77, 1.25, 0.34, 0.29, 0.056, 0xf1dad6);
  disco(W6, 6.8, 1.55, 0.38, 0.16, 0.066, 0xdf8f98);
  aro(W6, 6.63, 1.2, 0.1, 0.018, 0.07, 0x5a3a48); aro(W6, 6.9, 1.2, 0.1, 0.018, 0.07, 0x5a3a48);
  raya(W6, 6.73, 1.03, 6.82, 1.03, 0.02, 0.07, 0x5a3a48);
  raya(W6, 6.78, 0.35, 6.78, 0.92, 0.36, 0.05, 0xd58a98);
  raya(W6, 6.6, 0.65, 6.96, 0.65, 0.07, 0.06, 0x8b6aa0);
  // artist signature
  const f = W6.P(4.1, 0, 0);
  aviso('frente', f[0] - 0.25, f[0] + 0.4, 1.25, 1.42, f[2] - 0.075, 'SOY.VITO', { fondo: NEG, tinta: 0xf2eef2 });
  // right wooden window
  vent(W6, 7.98, 9.15, 0.8, 2.1, [0.25, 0.75], [[0.2, 0, 0.25], [0.4, 0, 0.25], [0.6, 0, 0.25], [0.8, 0, 1], [0.2, 0.75, 1], [0.4, 0.75, 1], [0.6, 0.75, 1]], MAD, 0x3c5560);
  // yellow tag below the window
  plano(W6, 7.88, 9.1, 0.05, 0.72, 0.014, 'liso', 0xb59a35);
  trazo(W6, [[7.95, 0.6], [8.2, 0.65], [8.0, 0.35], [8.2, 0.12]], 0.06, 0.026, 0x2a2418);
  trazo(W6, [[8.35, 0.62], [8.6, 0.6], [8.4, 0.35], [8.62, 0.12]], 0.06, 0.026, 0x2a2418);
  trazo(W6, [[8.75, 0.15], [8.8, 0.62], [9.0, 0.5], [8.85, 0.3]], 0.06, 0.026, 0x2a2418);
  // spiky black and white mascot
  const ms = 9.72, my = 1.35;
  disco(W6, ms, my, 0.44, 0.95, 0.014, 0x1c1b1d);
  for (let k = 0; k < 14; k++) {
    const a = k * Math.PI / 7;
    raya(W6, ms + 0.36 * Math.cos(a), my + 0.8 * Math.sin(a), ms + 0.5 * Math.cos(a), my + 1.05 * Math.sin(a), 0.11, 0.018, 0x1c1b1d);
  }
  disco(W6, ms, my - 0.1, 0.33, 0.75, 0.028, 0xeceae6);
  raya(W6, ms - 0.24, 1.68, ms + 0.26, 1.7, 0.17, 0.04, 0x1c1b1d);
  raya(W6, ms - 0.19, 1.68, ms + 0.21, 1.7, 0.09, 0.05, 0xc2503a);
  raya(W6, ms - 0.22, 1.36, ms + 0.24, 1.38, 0.24, 0.04, 0x1c1b1d);
  for (let i = 0; i < 4; i++) plano(W6, ms - 0.17 + i * 0.1, ms - 0.1 + i * 0.1, 1.3, 1.44, 0.05, 'liso', 0x7fb5a5);
  disco(W6, ms + 0.08, 0.98, 0.09, 0.11, 0.04, 0xc2503a);
  // concrete corner post
  bloque(W6, F - 0.14, F, 0, 2.62, -0.1, 0.02, 'concreto', 0x6f6a64);
  // back window of the mural house
  const W7 = muro(42.0, 15.79, 33.1, 14.27);
  vent(W7, 1.2, 2.6, 1.1, 2.2, [0.5], [], BLA, VID);
  vent(W7, 5.2, 6.6, 1.1, 2.2, [0.5], [], BLA, VID);
}
