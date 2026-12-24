export const medidas = { ancho: 20.5, fondo: 20.0, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Oblique facade frame: s along the facade, y up, d outwards
  const LEN = Math.sqrt(19.8 * 19.8 + 6.4 * 6.4);
  const ux = 19.8 / LEN, uz = -6.4 / LEN;
  const L = 19.6 / ux;            // facade ends at x = 20.3
  const P = (s, y, d) => [0.7 + ux * s + uz * d, y, 6.4 + uz * s - ux * d];
  const q = (s0, s1, y0, y1, d, m, c) =>
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const qb = (s0, s1, y0, y1, d0, d1, m, c) => {
    q(s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };
  const marco = (s0, s1, y0, y1, d0, d1, w, c) => {
    qb(s0, s0 + w, y0, y1, d0, d1, 'metal', c);
    qb(s1 - w, s1, y0, y1, d0, d1, 'metal', c);
    qb(s0 + w, s1 - w, y0, y0 + w, d0, d1, 'metal', c);
    qb(s0 + w, s1 - w, y1 - w, y1, d0, d1, 'metal', c);
  };

  const GRIS = 0xb7b9b4, BAJO = 0xc0bdba, JUNTA = 0x7f817d, BLANCO = 0xd3d5d4;
  const ROJO = 0xb02f3f, CHAPA = 0x9b3038, MADERA = [0xa98450, 0x9d7845, 0xb08b57, 0xa47f4b];
  const T = 9.6, R = 9.0;

  // ---------- openings: s0, s1, y0, y1, recess ----------
  const bajos = [[2.8, 6.5, 0.8, 3.95, 0.25], [7.1, 10.8, 0.8, 3.95, 0.25], [11.2, 15.7, 0.8, 3.95, 0.25]];
  const altos = [[1.2, 1.55, 6.75, 7.15, 0.2], [2.05, 2.4, 6.75, 7.15, 0.2],
    [4.6, 6.2, 6.05, 7.9, 0.4], [8.4, 10.1, 6.05, 7.9, 0.4], [12.5, 14.4, 6.05, 7.9, 0.4]];

  const muro = (ops, y0, y1, c) => {
    let s = 0;
    for (const o of ops) {
      q(s, o[0], y0, y1, 0, 'concreto', c);
      q(o[0], o[1], y0, o[2], 0, 'concreto', c);
      q(o[0], o[1], o[3], y1, 0, 'concreto', c);
      const r = -o[4];
      cuad(P(o[0], o[2], 0), P(o[0], o[2], r), P(o[0], o[3], r), P(o[0], o[3], 0), 'concreto', c);
      cuad(P(o[1], o[2], 0), P(o[1], o[2], r), P(o[1], o[3], r), P(o[1], o[3], 0), 'concreto', c);
      cuad(P(o[0], o[2], 0), P(o[1], o[2], 0), P(o[1], o[2], r), P(o[0], o[2], r), 'concreto', c);
      cuad(P(o[0], o[3], 0), P(o[1], o[3], 0), P(o[1], o[3], r), P(o[0], o[3], r), 'concreto', c);
      s = o[1];
    }
    q(s, L, y0, y1, 0, 'concreto', c);
  };
  muro(bajos, 0, 4.0, BAJO);
  q(0, L, 4.0, 6.0, 0, 'concreto', GRIS);
  muro(altos, 6.0, T, GRIS);

  // Panel joints, interrupted at the openings
  const hj = (ops, y, a, b) => {
    let s = a;
    for (const o of ops) {
      if (y > o[2] && y < o[3] && o[1] > a && o[0] < b) {
        if (o[0] > s) q(s, o[0], y - 0.015, y + 0.015, 0.012, 'liso', JUNTA);
        s = o[1];
      }
    }
    if (b > s) q(s, b, y - 0.015, y + 0.015, 0.012, 'liso', JUNTA);
  };
  const vj = (ops, s, a, b) => {
    let y = a;
    for (const o of ops) {
      if (s > o[0] && s < o[1]) {
        if (o[2] > y) q(s - 0.015, s + 0.015, y, o[2], 0.012, 'liso', JUNTA);
        y = o[3];
      }
    }
    if (b > y) q(s - 0.015, s + 0.015, y, b, 0.012, 'liso', JUNTA);
  };
  for (const y of [7.2, 8.4]) hj(altos, y, 0, L);
  for (let i = 1; i < 15; i++) vj(altos, i * L / 15, 6.0, T);
  for (const y of [0.8, 1.95, 3.1]) { hj(bajos, y, 0, 2.8); hj(bajos, y, 15.7, L); }
  for (const s of [1.4, 17.0, 18.4, 19.75]) vj(bajos, s, 0, 4.0);
  for (const s of [4.2, 6.8, 9.0, 11.0, 13.4]) vj(bajos, s, 0, 0.8);

  // ---------- upper windows ----------
  altos.forEach((o, i) => {
    const r = -o[4];
    q(o[0], o[1], o[2], o[3], r, 'vidrio', 0x59626a);
    marco(o[0], o[1], o[2], o[3], r, r + 0.07, i < 2 ? 0.04 : 0.08, BLANCO);
  });

  // ---------- shopfronts ----------
  for (let i = 0; i < 24; i++) {          // louvre
    const y = 0.84 + i * 0.129;
    cuad(P(2.85, y, -0.12), P(3.9, y, -0.12), P(3.9, y + 0.12, -0.2), P(2.85, y + 0.12, -0.2), 'metal', 0xb3b7b8);
  }
  q(2.8, 3.95, 0.8, 3.95, -0.22, 'metal', 0x62676a);
  q(3.95, 6.5, 0.8, 3.95, -0.25, 'vidrio', 0x848c90);
  marco(3.95, 6.5, 0.8, 3.95, -0.25, -0.17, 0.06, 0xa9adae);
  q(7.1, 10.8, 0.8, 3.95, -0.25, 'vidrio', 0x4a5258);
  marco(7.1, 10.8, 0.8, 3.95, -0.25, -0.15, 0.07, 0xa9adae);
  q(11.2, 15.7, 0.8, 3.95, -0.25, 'vidrio', 0x252c31);
  marco(11.2, 15.7, 0.8, 3.95, -0.25, -0.17, 0.06, 0x3a3d40);
  for (const s of [12.7, 14.2]) qb(s - 0.025, s + 0.025, 0.86, 3.89, -0.25, -0.19, 'metal', 0x3a3d40);
  // white pillars between the shopfronts
  qb(6.55, 7.05, 0.8, 4.0, 0, 0.08, 'liso', BLANCO);
  qb(10.83, 11.17, 0.8, 4.0, 0, 0.08, 'liso', BLANCO);
  // sill
  qb(2.8, 15.7, 0.74, 0.82, 0, 0.05, 'concreto', 0xaaa8a4);

  // ---------- stroke lettering ----------
  const PB = [[0, 0], [0, 1], [0.75, 1], [1, 0.85], [1, 0.67], [0.75, 0.52], [0, 0.52]];
  const G = {
    B: [PB, [[0.75, 0.52], [1, 0.36], [1, 0.15], [0.75, 0], [0, 0]]],
    U: [[[0, 1], [0, 0.2], [0.25, 0], [0.75, 0], [1, 0.2], [1, 1]]],
    R: [PB, [[0.5, 0.5], [1, 0]]],
    P: [PB],
    G: [[[1, 0.82], [0.75, 1], [0.25, 1], [0, 0.75], [0, 0.25], [0.25, 0], [0.75, 0], [1, 0.15], [1, 0.45], [0.6, 0.45]]],
    E: [[[1, 1], [0, 1], [0, 0], [1, 0]], [[0, 0.5], [0.85, 0.5]]],
    K: [[[0, 0], [0, 1]], [[1, 1], [0.1, 0.5], [1, 0]]],
    I: [[[0, 0], [0, 1]]],
    N: [[[0, 0], [0, 1], [1, 0], [1, 1]]],
    Z: [[[0, 1], [1, 1], [0, 0], [1, 0]]],
    A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.35], [0.8, 0.35]]],
    M: [[[0, 0], [0, 1], [0.5, 0.4], [1, 1], [1, 0]]],
    S: [[[1, 0.9], [0.7, 1], [0.1, 1], [0, 0.65], [1, 0.4], [0.9, 0], [0, 0]]],
    D: [[[0, 0], [0, 1], [0.6, 1], [1, 0.7], [1, 0.3], [0.6, 0], [0, 0]]],
    O: [[[0, 0.25], [0, 0.75], [0.25, 1], [0.75, 1], [1, 0.75], [1, 0.25], [0.75, 0], [0.25, 0], [0, 0.25]]],
    Y: [[[0, 1], [0.5, 0.5], [1, 1]], [[0.5, 0.5], [0.5, 0]]],
    L: [[[0, 1], [0, 0], [1, 0]]],
    o: [[[0, 0.15], [0, 0.5], [0.3, 0.65], [0.7, 0.65], [1, 0.5], [1, 0.15], [0.7, 0], [0.3, 0], [0, 0.15]]],
    m: [[[0, 0], [0, 0.65], [0.5, 0.62], [0.5, 0]], [[0.5, 0.62], [1, 0.6], [1, 0]]],
    i: [[[0, 0], [0, 0.6]], [[0, 0.88], [0, 0.98]]],
    n: [[[0, 0], [0, 0.65], [0.7, 0.65], [1, 0.5], [1, 0]]],
    s: [[[1, 0.6], [0.2, 0.65], [0, 0.48], [1, 0.2], [0.8, 0], [0, 0.03]]],
    "'": [[[0, 1], [0, 0.78]]],
    '1': [[[0.2, 0.8], [0.6, 1], [0.6, 0]]],
    '9': [[[1, 0.5], [0, 0.5], [0, 1], [1, 1], [1, 0], [0.1, 0]]],
    '0': [[[0, 0], [0, 1], [1, 1], [1, 0], [0, 0]]],
    '.': [[[0, 0], [0, 0.05]]]
  };
  const letra = (ch, s0, y0, w, h, t, d0, d1, c) => {
    for (const li of G[ch]) for (let k = 0; k + 1 < li.length; k++) {
      let as = s0 + li[k][0] * w, ay = y0 + li[k][1] * h;
      let bs = s0 + li[k + 1][0] * w, by = y0 + li[k + 1][1] * h;
      const l = Math.sqrt((bs - as) * (bs - as) + (by - ay) * (by - ay));
      const vx = (bs - as) / l, vy = (by - ay) / l, e = t * 0.35;
      as -= vx * e; ay -= vy * e; bs += vx * e; by += vy * e;
      const nx = -vy * t / 2, ny = vx * t / 2;
      const c4 = [[as + nx, ay + ny], [bs + nx, by + ny], [bs - nx, by - ny], [as - nx, ay - ny]];
      cuad(P(c4[0][0], c4[0][1], d1), P(c4[1][0], c4[1][1], d1), P(c4[2][0], c4[2][1], d1), P(c4[3][0], c4[3][1], d1), 'liso', c);
      if (d1 - d0 > 0.03) for (let j = 0; j < 4; j++) {
        const a = c4[j], b = c4[(j + 1) % 4];
        cuad(P(a[0], a[1], d0), P(b[0], b[1], d0), P(b[0], b[1], d1), P(a[0], a[1], d1), 'liso', c);
      }
    }
  };
  const texto = (str, s0, s1, y0, h, t, d, c) => {
    const p = (s1 - s0) / str.length;
    for (let i = 0; i < str.length; i++) letra(str[i], s0 + i * p + t / 2, y0, p - t * 1.7, h, t, d, d, c);
  };
  const disco = (s, y, r, d, c, a0, a1, n) => {
    for (let i = 0; i < n; i += 2) {
      const f = k => { const a = a0 + (a1 - a0) * k / n; return P(s + r * Math.cos(a), y + r * Math.sin(a), d); };
      cuad(P(s, y, d), f(i), f(i + 1), f(i + 2), 'liso', c);
    }
  };

  // ---------- posters ----------
  q(7.25, 9.15, 0.95, 3.8, -0.21, 'liso', 0xcdbb9c);
  q(9.15, 10.65, 0.95, 3.8, -0.21, 'liso', 0xa52a2d);
  q(7.4, 9.0, 3.4, 3.65, -0.2, 'liso', 0xb52d30);
  texto('PIZZAS', 7.4, 8.95, 2.9, 0.36, 0.08, -0.195, 0x2b3a5c);
  texto('MEDIANAS', 7.4, 9.0, 2.38, 0.34, 0.07, -0.195, 0x2b3a5c);
  texto('19.900', 7.4, 9.0, 1.4, 0.5, 0.1, -0.195, 0x2a559c);
  disco(9.72, 2.45, 0.9, -0.2, 0xb9793a, 0, Math.PI * 2, 20);
  disco(9.72, 2.45, 0.78, -0.19, 0xd9a24a, 0, Math.PI * 2, 20);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.2 + 0.055 * i;
    disco(9.72 + r * Math.cos(a), 2.45 + r * Math.sin(a), 0.1, -0.18, i % 3 ? 0xa8392a : 0x5f7a35, 0, Math.PI * 2, 6);
  }
  q(11.5, 12.25, 1.5, 3.25, -0.16, 'liso', 0xb5282e);
  texto('19.900', 11.57, 12.2, 2.9, 0.2, 0.04, -0.15, 0xf0e6d8);
  for (let i = 0; i < 4; i++) disco(11.7 + (i % 2) * 0.35, 2.55 - Math.floor(i / 2) * 0.45, 0.14, -0.15, 0xc98a45, 0, Math.PI * 2, 8);
  q(11.6, 11.95, 1.6, 1.8, -0.15, 'liso', 0xe9e4da);
  q(12.95, 13.75, 1.4, 3.25, -0.16, 'liso', 0xe6e1d6);
  q(12.95, 13.75, 1.4, 2.35, -0.155, 'liso', 0xc9a25c);
  texto('ROYAL', 13.03, 13.68, 2.92, 0.2, 0.05, -0.15, 0x24211f);
  texto('KING', 13.05, 13.66, 2.62, 0.2, 0.05, -0.15, 0x24211f);
  for (let i = 0; i < 4; i++) disco(13.17 + (i % 2) * 0.36, 2.15 - Math.floor(i / 2) * 0.42, 0.15, -0.145, 0x8d5528, 0, Math.PI * 2, 8);
  q(14.4, 15.15, 1.45, 3.3, -0.16, 'liso', 0x3a2119);
  q(14.45, 14.75, 2.7, 3.25, -0.15, 'liso', 0xe8e3dc);
  q(14.65, 15.0, 1.6, 1.95, -0.15, 'liso', 0xc33a2c);
  q(14.67, 14.98, 1.95, 2.2, -0.15, 'liso', 0xe0b34f);

  // ---------- timber fascia and red corrugated strip ----------
  const LB = (20.42 - 0.7 - uz * 0.12) / ux, zc = P(LB, 0, 0.12)[2];
  const FB = 9;                       // return along the side street
  for (let i = 0; i < 8; i++) {
    const y0 = 4.0 + i * 0.2;
    q(0, LB, y0, y0 + 0.2, 0.12, 'liso', MADERA[i % 4]);
    q(0, LB, y0 - 0.008, y0 + 0.008, 0.125, 'liso', 0x7c5e36);
    pano('der', zc, FB, y0, y0 + 0.2, 20.42, 'liso', MADERA[i % 4]);
  }
  cuad(P(0, 4, 0), P(L, 4, 0), P(LB, 4, 0.12), P(0, 4, 0.12), 'liso', 0x80623a);
  cuad(P(0, 4, 0), P(0, 4, 0.12), P(0, 5.6, 0.12), P(0, 5.6, 0), 'liso', 0x8d6b3e);
  cuad([20.3, 4, 0.07], [20.42, 4, zc], [20.42, 4, FB], [20.3, 4, FB], 'liso', 0x80623a);
  cuad([20.3, 4, FB], [20.42, 4, FB], [20.42, 5.6, FB], [20.3, 5.6, FB], 'liso', 0x8d6b3e);
  q(0, LB, 5.6, 6.0, 0.12, 'metal', CHAPA);
  for (let s = 0.1; s < LB - 0.1; s += 0.2) q(s, s + 0.07, 5.6, 6.0, 0.135, 'metal', 0x7c242c);
  cuad(P(0, 6, 0), P(L, 6, 0), P(LB, 6, 0.12), P(0, 6, 0.12), 'metal', CHAPA);
  cuad(P(0, 5.6, 0), P(0, 5.6, 0.12), P(0, 6, 0.12), P(0, 6, 0), 'metal', CHAPA);
  pano('der', zc, FB, 5.6, 6.0, 20.42, 'metal', CHAPA);
  for (let z = 0.1; z < FB - 0.1; z += 0.25) pano('der', z, z + 0.08, 5.6, 6.0, 20.435, 'metal', 0x7c242c);
  cuad([20.3, 6, 0.07], [20.42, 6, zc], [20.42, 6, FB], [20.3, 6, FB], 'metal', CHAPA);
  cuad([20.3, 5.6, FB], [20.42, 5.6, FB], [20.42, 6, FB], [20.3, 6, FB], 'metal', CHAPA);

  // BURGER KING channel letters
  const t = 0.25;
  'BURGER'.split('').forEach((ch, i) => letra(ch, 10.98 + i * 0.89 + t / 2, 4.42, 0.55, 0.75, t, 0.12, 0.32, ROJO));
  letra('K', 16.62, 4.42, 0.66, 0.75, t, 0.12, 0.32, ROJO);
  letra('I', 17.67, 4.42, 0.1, 0.75, t, 0.12, 0.32, ROJO);
  letra('N', 18.04, 4.42, 0.76, 0.75, t, 0.12, 0.32, ROJO);
  letra('G', 19.2, 4.42, 0.76, 0.75, t, 0.12, 0.32, ROJO);
  disco(20.32, 5.32, 0.06, 0.13, 0xe0dcd4, 0, Math.PI * 2, 8);

  // round Burger King logo
  const cs = 10.12, cy = 4.8, TAU = Math.PI * 2;
  for (let i = 0; i < 24; i++) {
    const a = i * TAU / 24, b = (i + 1) * TAU / 24, r = 0.68;
    cuad(P(cs + r * Math.cos(a), cy + r * Math.sin(a), 0.12), P(cs + r * Math.cos(b), cy + r * Math.sin(b), 0.12),
      P(cs + r * Math.cos(b), cy + r * Math.sin(b), 0.28), P(cs + r * Math.cos(a), cy + r * Math.sin(a), 0.28), 'liso', 0xd8d8d8);
  }
  disco(cs, cy, 0.68, 0.28, 0xe9e9e6, 0, TAU, 24);
  disco(cs, cy, 0.61, 0.29, 0x2c57a0, -2.5, 1.0, 16);
  disco(cs - 0.05, cy + 0.03, 0.54, 0.3, 0xe9e9e6, 0, TAU, 24);
  disco(cs - 0.03, cy + 0.24, 0.31, 0.31, 0xe5a53a, 0, Math.PI, 10);
  disco(cs - 0.03, cy - 0.22, 0.31, 0.31, 0xe5a53a, Math.PI, TAU, 10);
  texto('BURGER', cs - 0.48, cs + 0.44, cy + 0.04, 0.17, 0.055, 0.32, 0xc02c34);
  texto('KING', cs - 0.4, cs + 0.36, cy - 0.21, 0.17, 0.06, 0.32, 0xc02c34);

  // Domino's sign: tilted tile and lettering
  const rombo = (s, y, a, b, d, c) =>
    cuad(P(s - a, y, d), P(s, y - b, d), P(s + a, y, d), P(s, y + b, d), 'liso', c);
  const ds = 0.85, dy = 4.75;
  const pt = [[-0.6, 0], [0, -0.6], [0.6, 0], [0, 0.6]];
  for (let i = 0; i < 4; i++) {
    const a = pt[i], b = pt[(i + 1) % 4];
    cuad(P(ds + a[0], dy + a[1], 0.12), P(ds + b[0], dy + b[1], 0.12), P(ds + b[0], dy + b[1], 0.24), P(ds + a[0], dy + a[1], 0.24), 'liso', 0xe4e6e8);
  }
  rombo(ds, dy, 0.6, 0.6, 0.24, 0xe4e6e8);
  cuad(P(ds - 0.54, dy, 0.25), P(ds - 0.28, dy - 0.26, 0.25), P(ds + 0.26, dy + 0.28, 0.25), P(ds, dy + 0.54, 0.25), 'liso', 0xc23440);
  cuad(P(ds - 0.25, dy - 0.29, 0.25), P(ds, dy - 0.54, 0.25), P(ds + 0.54, dy, 0.25), P(ds + 0.29, dy + 0.25, 0.25), 'liso', 0x3568a8);
  disco(ds, dy + 0.27, 0.09, 0.26, 0xf0f0f0, 0, TAU, 8);
  disco(ds - 0.22, dy - 0.03 + 0.03, 0.09, 0.26, 0xf0f0f0, 0, TAU, 8);
  disco(ds + 0.14, dy - 0.13, 0.09, 0.26, 0xf0f0f0, 0, TAU, 8);
  const dom = [['D', 1.75, 0.6], ['o', 2.68, 0.42], ['m', 3.42, 0.68], ['i', 4.42, 0.1], ['n', 4.75, 0.42], ['o', 5.48, 0.42], ["'", 6.15, 0.1], ['s', 6.4, 0.36]];
  for (const g of dom) {
    letra(g[0], g[1], 4.42, g[2], 0.72, 0.27, 0.12, 0.2, 0xdfe5ec);
    letra(g[0], g[1], 4.42, g[2], 0.72, 0.17, 0.2, 0.27, 0x3b6cab);
  }

  // street nameplate at the corner
  q(19.85, 20.5, 3.35, 3.7, 0.02, 'metal', 0x2e6b57);
  q(19.9, 20.45, 3.6, 3.65, 0.03, 'liso', 0xd5dfd8);
  texto('19', 20.15, 20.4, 3.41, 0.13, 0.025, 0.03, 0xd5dfd8);

  // ---------- left party wall, back and right side ----------
  const A = [0.7, 6.4], B = [20.3, P(L, 0, 0)[2]], C = [20.3, 19.8], D = [0.02, 19.8];
  const pared = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  pared(D, A, 0, T, 'concreto', 0xb0b1ac);
  pano('fondo', D[0], C[0], 0, T, 19.8, 'concreto', 0xadaea9);
  pano('der', B[1], C[1], 0, 4.0, 20.3, 'concreto', BAJO);
  pano('der', B[1], C[1], 4.0, T, 20.3, 'concreto', GRIS);

  // right side: joints and openings
  const lat = [[1.8, 5.4, 0.8, 3.9], [6.0, 8.4, 0, 3.0], [10.2, 13.2, 0.8, 3.2], [15.6, 17.0, 0, 2.5],
    [3.0, 4.8, 6.05, 7.9], [7.4, 9.2, 6.05, 7.9], [11.8, 13.6, 6.05, 7.9], [16.0, 17.8, 6.05, 7.9]];
  for (let i = 1; i < 14; i++) {
    const z = i * 1.41;
    pano('der', z - 0.015, z + 0.015, 6.0, T, 20.312, 'liso', JUNTA);
    if (z > 9) pano('der', z - 0.015, z + 0.015, 0, 6.0, 20.312, 'liso', JUNTA);
  }
  for (const y of [7.2, 8.4]) pano('der', B[1], C[1], y - 0.015, y + 0.015, 20.312, 'liso', JUNTA);
  for (const y of [3.4, 4.8, 6.0]) pano('der', FB, C[1], y - 0.015, y + 0.015, 20.312, 'liso', JUNTA);
  lat.forEach((o, i) => {
    if (i === 3) {
      caja(20.28, 20.35, 0, 2.5, o[0], o[1], 'metal', 0x7d8182);
      return;
    }
    ventana('der', o[0], o[1], o[2], o[3], 20.33, {
      vidrio: i < 3 ? 0x2a3238 : 0x59626a, marco: i < 3 ? 0x3a3d40 : BLANCO,
      nx: i === 0 ? 3 : (i < 3 ? 2 : 1), ny: 1
    });
  });
  aviso('der', 1.4, 7.6, 4.25, 5.4, 20.45, 'BURGER KING', { fondo: 0xa98450, tinta: 0xb02f3f });

  // back
  for (let i = 0; i < 4; i++) {
    const x = 2.6 + i * 4.6;
    ventana('fondo', x, x + 1.5, 6.3, 7.8, 19.82, { vidrio: 0x59626a, marco: BLANCO, nx: 2 });
    if (i !== 1) ventana('fondo', x, x + 1.5, 2.1, 3.2, 19.82, { vidrio: 0x59626a, marco: BLANCO, nx: 2 });
  }
  caja(7.2, 8.4, 0, 2.3, 19.78, 19.88, 'metal', 0x74787a);

  // ---------- roof, parapet ----------
  const p0 = P(0.27, 0, -0.25);
  const s1 = (20.05 - 0.7 + uz * 0.25) / ux, p1 = P(s1, 0, -0.25);
  const Q = [A, B, C, D], I = [[p0[0], p0[2]], [p1[0], p1[2]], [20.05, 19.55], [0.3, 19.55]];
  cuad(...Q.map(v => [v[0], R, v[1]]), 'concreto', 0x8f908b);
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    cuad([Q[i][0], T, Q[i][1]], [Q[j][0], T, Q[j][1]], [I[j][0], T, I[j][1]], [I[i][0], T, I[i][1]], 'concreto', 0xa2a49e);
    pared(I[i], I[j], R, T, 'concreto', 0xa9aba6);
  }

  // glass balustrade of the terrace and its light posts
  for (let i = 0; i < 8; i++) {
    const a = 0.4 + i * 1.3;
    q(a + 0.03, a + 1.27, T, 10.4, -0.12, 'vidrio', 0xb4c8cc);
  }
  for (let i = 0; i <= 10; i++) {
    const s = 0.4 + i * 1.3;
    if (i > 8 || i % 2 === 0) {
      qb(s - 0.025, s + 0.025, T, 10.75, -0.15, -0.09, 'metal', 0xb9bdbe);
      qb(s - 0.07, s + 0.07, 10.75, 10.83, -0.18, -0.02, 'metal', 0xd0d3d3);
    } else qb(s - 0.02, s + 0.02, T, 10.42, -0.14, -0.1, 'metal', 0xb9bdbe);
  }
  // floodlights on arms
  for (const s of [4.6, 9.2]) {
    qb(s - 0.03, s + 0.03, 8.85, 9.4, 0, 0.06, 'metal', 0x6c7072);
    qb(s - 0.025, s + 0.025, 9.34, 9.4, 0.05, 0.6, 'metal', 0x6c7072);
    qb(s - 0.14, s + 0.14, 9.32, 9.44, 0.55, 0.9, 'metal', 0x565a5d);
  }

  // high party wall on the left and set-back top storey
  const H = 12.2;
  const prisma = (v, y0, y1, c) => {
    for (let i = 0; i < 4; i++) pared(v[i], v[(i + 1) % 4], y0, y1, 'concreto', c);
    cuad(...v.map(k => [k[0], y1, k[1]]), 'concreto', 0x999b96);
  };
  const w = P(0.26, 0, 0);
  prisma([[0.7, 6.4], [w[0], w[2]], [0.72, 11.4], [0.46, 11.2]], T, H, 0xc3c5c1);
  const f0 = P(-1.62, 0, -4.5), f1 = P(11, 0, -4.5);
  prisma([[f0[0], f0[2]], [f1[0], f1[2]], [f1[0], 19.75], [0.05, 19.75]], R, H, 0xc3c5c1);
  // terrace glazing on the set-back storey
  for (let i = 0; i < 4; i++) {
    const a = 0.8 + i * 2.5;
    q(a, a + 1.8, R + 0.1, 11.3, -4.47, 'vidrio', 0x59626a);
    marco(a, a + 1.8, R + 0.1, 11.3, -4.5, -4.42, 0.07, BLANCO);
  }
  ventana('der', 10.5, 12.5, 10.0, 11.4, f1[0] + 0.02, { vidrio: 0x59626a, marco: BLANCO, nx: 2 });
  ventana('der', 15, 17, 10.0, 11.4, f1[0] + 0.02, { vidrio: 0x59626a, marco: BLANCO, nx: 2 });

  // rooftop equipment
  caja(15.2, 17.2, R, 10.2, 11.5, 13.0, 'metal', 0xa7abac);
  caja(15.5, 16.9, 10.2, 10.3, 11.7, 12.8, 'metal', 0x5d6163);
  caja(17.8, 18.9, R, 9.9, 14.6, 15.7, 'metal', 0xb4b7b7);
  caja(14.6, 15.1, R, 10.6, 16.2, 16.7, 'metal', 0x8b8f90);
}
