export const medidas = { ancho: 11.5, fondo: 17.4, alto: 4.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x4fa52b, VERDE2 = 0x429222, OSC = 0x20262a, BLANCO = 0xe9ebea,
        ROJO = 0xd3242c, AMA = 0xe0a81c, GRIS = 0xa3a6ab, TINTA = 0x1c2a33, NARANJA = 0xf0a020;

  // ---------- curved corner: s = 0 at x 8.2, runs round the corner and back along the right side ----------
  const CX = 8.2, CZ = 2.9, R0 = 2.9, ARC = R0 * Math.PI / 2, SFIN = ARC + 14.5;
  const P = (s, y, R) => {
    if (s <= 0) return [CX + s, y, CZ - R];
    if (s >= ARC) return [CX + R, y, CZ + (s - ARC)];
    const t = s / R0;
    return [CX + R * Math.sin(t), y, CZ - R * Math.cos(t)];
  };
  const cortes = (s0, s1) => {
    const c = [s0];
    for (let i = 0; i <= 14; i++) {
      const v = ARC * i / 14;
      if (v > s0 + 0.001 && v < s1 - 0.001) c.push(v);
    }
    c.push(s1);
    return c;
  };
  const banda = (s0, s1, y0, y1, R, mat, col) => {
    const c = cortes(s0, s1);
    for (let i = 0; i < c.length - 1; i++)
      cuad(P(c[i], y0, R), P(c[i + 1], y0, R), P(c[i + 1], y1, R), P(c[i], y1, R), mat, col);
  };
  const anillo = (s0, s1, y, Ra, Rb, mat, col) => {
    const c = cortes(s0, s1);
    for (let i = 0; i < c.length - 1; i++)
      cuad(P(c[i], y, Ra), P(c[i], y, Rb), P(c[i + 1], y, Rb), P(c[i + 1], y, Ra), mat, col);
  };
  const tapa = (s, y0, y1, Ra, Rb, mat, col) =>
    cuad(P(s, y0, Ra), P(s, y0, Rb), P(s, y1, Rb), P(s, y1, Ra), mat, col);

  // ---------- drawing helpers on any mapped surface M(u, v, offset) ----------
  const trazo = (M, u0, v0, u1, v1, w, col, o) => {
    const du = u1 - u0, dv = v1 - v0, L = Math.sqrt(du * du + dv * dv) || 1;
    const nu = -dv / L * w / 2, nv = du / L * w / 2;
    cuad(M(u0 + nu, v0 + nv, o), M(u1 + nu, v1 + nv, o), M(u1 - nu, v1 - nv, o), M(u0 - nu, v0 - nv, o), 'liso', col);
  };
  const disco = (M, u, v, ru, rv, col, o, n = 12) => {
    const q = i => M(u + ru * Math.cos(2 * Math.PI * i / n), v + rv * Math.sin(2 * Math.PI * i / n), o);
    for (let i = 0; i < n; i += 2) cuad(M(u, v, o), q(i), q(i + 1), q(i + 2), 'liso', col);
  };
  const arco = (M, u, v, ru, rv, a0, a1, w, col, o, n) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const q = (t, k) => M(u + (ru - k) * Math.cos(t), v + (rv - k) * Math.sin(t), o);
      cuad(q(a, 0), q(b, 0), q(b, w), q(a, w), 'liso', col);
    }
  };
  const rect = (M, u0, u1, v0, v1, col, o) =>
    cuad(M(u0, v0, o), M(u1, v0, o), M(u1, v1, o), M(u0, v1, o), 'liso', col);
  const F = {
    V: [[0, 1, .5, 0], [.5, 0, 1, 1]],
    e: [[0, .37, 1, .37], [1, .37, 1, .7], [1, .7, 0, .7], [0, .7, 0, 0], [0, 0, 1, 0]],
    t: [[.4, 1, .4, 0], [0, .7, 1, .7], [.4, 0, 1, 0]],
    r: [[.1, 0, .1, .7], [.1, .7, .9, .7]],
    i: [[.5, 0, .5, .7], [.5, .87, .5, 1]],
    n: [[0, 0, 0, .7], [0, .7, 1, .7], [1, .7, 1, 0]],
    a: [[0, .7, 1, .7], [1, .7, 1, 0], [1, 0, 0, 0], [0, 0, 0, .38], [0, .38, 1, .38]],
    G: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0], [1, 0, 1, .5], [1, .5, .5, .5]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, .5, .8, .5], [0, 0, 1, 0]],
    S: [[1, 1, 0, 1], [0, 1, 0, .5], [0, .5, 1, .5], [1, .5, 1, 0], [1, 0, 0, 0]],
    D: [[0, 0, 0, 1], [0, 1, .7, 1], [.7, 1, 1, .7], [1, .7, 1, .3], [1, .3, .7, 0], [.7, 0, 0, 0]],
    O: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, 0], [1, 0, 0, 0]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, 1, 1, .5], [1, .5, 0, .5], [.4, .5, 1, 0]],
    Y: [[0, 1, .5, .5], [1, 1, .5, .5], [.5, .5, .5, 0]],
    A: [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .35, .8, .35]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    I: [[.5, 0, .5, 1]],
    B: [[0, 0, 0, 1], [0, 1, .9, 1], [.9, 1, .9, .5], [0, .5, 1, .5], [1, .5, 1, 0], [1, 0, 0, 0]]
  };
  const texto = (M, str, u0, u1, v, h, w, col, o) => {
    const paso = (u1 - u0) / str.length, an = paso * 0.66;
    for (let k = 0; k < str.length; k++) {
      const g = F[str[k]];
      if (!g) continue;
      for (const q of g)
        trazo(M, u0 + k * paso + q[0] * an, v + q[1] * h, u0 + k * paso + q[2] * an, v + q[3] * h, w, col, o);
    }
  };
  // Dido logo: 2.35 wide, bottom of the letters at v
  const logo = (M, u, v, k) => {
    const o = 0.03, H = 0.8 * k, w = 0.16 * k, PI = Math.PI;
    rect(M, u, u + w, v, v + H, ROJO, o);
    trazo(M, u - 0.08 * k, v + 0.06 * k, u + 0.2 * k, v + 0.06 * k, 0.12 * k, ROJO, o + 0.004);
    arco(M, u + 0.2 * k, v + H / 2, 0.46 * k, H / 2, -PI / 2, PI / 2, w, ROJO, o, 8);
    rect(M, u + w, u + 0.21 * k, v + H - w, v + H, ROJO, o);
    rect(M, u + w, u + 0.21 * k, v, v + w, ROJO, o);
    rect(M, u + 0.8 * k, u + 0.95 * k, v, v + 0.54 * k, ROJO, o);
    disco(M, u + 0.875 * k, v + 0.7 * k, 0.09 * k, 0.09 * k, ROJO, o, 8);
    arco(M, u + 1.33 * k, v + 0.28 * k, 0.28 * k, 0.28 * k, 0, 2 * PI, 0.14 * k, ROJO, o, 12);
    rect(M, u + 1.47 * k, u + 1.62 * k, v, v + H, ROJO, o);
    disco(M, u + 2.03 * k, v + 0.31 * k, 0.33 * k, 0.33 * k, ROJO, o, 16);
    trazo(M, u + 1.62 * k, v + 0.56 * k, u + 2.04 * k, v + 0.86 * k, 0.09 * k, NARANJA, o + 0.012);
    trazo(M, u + 2.02 * k, v + 0.86 * k, u + 2.46 * k, v + 0.56 * k, 0.09 * k, NARANJA, o + 0.012);
    disco(M, u + 2.03 * k, v + 0.4 * k, 0.14 * k, 0.12 * k, BLANCO, o + 0.012, 8);
    disco(M, u + 2.03 * k, v + 0.18 * k, 0.11 * k, 0.14 * k, BLANCO, o + 0.012, 8);
    trazo(M, u + 1.93 * k, v + 0.44 * k, u + 1.91 * k, v + 0.57 * k, 0.07 * k, BLANCO, o + 0.012);
    trazo(M, u + 2.13 * k, v + 0.44 * k, u + 2.15 * k, v + 0.57 * k, 0.07 * k, BLANCO, o + 0.012);
    disco(M, u + 1.98 * k, v + 0.42 * k, 0.02 * k, 0.025 * k, TINTA, o + 0.02, 6);
    disco(M, u + 2.08 * k, v + 0.42 * k, 0.02 * k, 0.025 * k, TINTA, o + 0.02, 6);
    texto(M, 'Veterinaria', u + 0.02 * k, u + 2.45 * k, v - 0.4 * k, 0.29 * k, 0.055 * k, TINTA, o);
  };

  // ---------- massing ----------
  caja(0.1, 8.2, 0, 4.3, 0.6, 17.4, 'liso', VERDE);
  caja(8.2, 11.1, 0, 4.3, 2.9, 17.4, 'liso', VERDE);
  caja(0.1, 3.1, 0, 4.3, 0, 0.6, 'liso', VERDE);
  caja(6.0, 8.2, 0, 4.3, 0, 0.6, 'liso', VERDE);
  caja(3.1, 6.0, 2.4, 4.3, 0, 0.6, 'liso', VERDE);
  caja(0, 0.55, 0, 4.6, -0.28, 0.9, 'liso', VERDE);
  banda(0, ARC, 0, 4.3, R0, 'liso', VERDE);
  for (let i = 0; i < 14; i += 2)
    cuad([CX, 4.3, CZ], P(ARC * i / 14, 4.3, R0), P(ARC * (i + 1) / 14, 4.3, R0), P(ARC * (i + 2) / 14, 4.3, R0), 'concreto', 0x8b8d89);

  // plinth
  caja(0.55, 3.1, 0, 0.5, -0.08, 0, 'liso', VERDE2);
  caja(6.0, 8.2, 0, 0.5, -0.08, 0, 'liso', VERDE2);
  banda(0, SFIN, 0, 0.5, 2.98, 'liso', VERDE2);
  anillo(0, SFIN, 0.5, 2.9, 2.98, 'liso', VERDE);

  // ---------- projecting fascia ----------
  caja(0.55, 8.2, 3.25, 4.5, -0.25, 0.1, 'liso', VERDE);
  banda(0, SFIN, 3.25, 4.5, 3.15, 'liso', VERDE);
  banda(0, SFIN, 4.3, 4.5, 2.85, 'liso', VERDE2);
  anillo(0, SFIN, 4.5, 2.85, 3.15, 'liso', VERDE2);
  anillo(0, SFIN, 3.25, 2.9, 3.15, 'liso', VERDE2);
  tapa(SFIN, 3.25, 4.5, 2.85, 3.15, 'liso', VERDE);

  // sign panel over the entrance
  caja(2.7, 6.1, 3.2, 4.58, -0.3, -0.2, 'liso', VERDE);
  caja(6.1, 6.16, 3.25, 4.52, -0.27, -0.2, 'liso', VERDE2);
  logo((u, v, o) => [2.7 + u, v, -0.3 - o], 0.6, 3.69, 0.94);

  // large curved sign at the corner
  const A = -0.6, B = 3.2;
  banda(A, B, 3.2, 4.85, 3.2, 'liso', VERDE);
  banda(A, B, 4.3, 4.85, 3.0, 'liso', VERDE2);
  anillo(A, B, 4.85, 3.0, 3.2, 'liso', VERDE2);
  anillo(A, B, 3.2, 2.9, 3.2, 'liso', VERDE2);
  tapa(A, 3.2, 4.85, 2.9, 3.2, 'liso', VERDE2);
  tapa(B, 3.2, 4.85, 2.9, 3.2, 'liso', VERDE2);
  logo((u, v, o) => P(A + u, v, 3.2 + o), 0.65, 3.81, 1.08);

  // ---------- left shop window ----------
  ventana('frente', 0.65, 2.85, 2.42, 3.22, 0, {vidrio: 0x39444a, marco: 0xb9bdbd, grosor: 0.05, nx: 4, ny: 2});
  const MI = (u, v, o) => [0.65 + u, v, -o];
  rect(MI, 0, 2.2, 0.52, 2.38, 0xb9c4cc, 0.02);
  rect(MI, 0, 2.2, 0.52, 1.0, 0x234f94, 0.032);
  disco(MI, 1.35, 1.65, 0.6, 0.6, 0xe8e6e2, 0.032, 14);
  disco(MI, 1.55, 2.08, 0.32, 0.24, 0x3a3634, 0.044, 10);
  disco(MI, 0.85, 1.5, 0.28, 0.36, 0x8f8a86, 0.044, 10);
  disco(MI, 1.35, 1.5, 0.12, 0.09, 0x2a2626, 0.044, 8);
  aviso('frente', 0.75, 2.75, 0.62, 0.9, -0.045, 'MEJOR VIDA', {fondo: 0x234f94, tinta: 0xffffff});
  caja(0.6, 2.9, 2.36, 2.44, -0.06, 0, 'metal', 0xc9cccb);
  caja(2.9, 3.1, 0, 3.25, -0.1, 0, 'liso', VERDE);

  // ---------- entrance ----------
  caja(3.1, 6.0, 2.4, 3.25, -0.05, 0, 'liso', VERDE);
  pano('frente', 3.12, 5.98, 2.66, 3.24, -0.065, 'liso', 0xd63a30);
  const ME = (u, v, o) => [3.1 + u, v, -0.065 - o];
  for (let i = 0; i < 3; i++) {
    const u = 0.65 + i * 0.75;
    disco(ME, u, 3.03, 0.15, 0.15, 0xd5e6c4, 0.015, 12);
    disco(ME, u, 3.03, 0.09, 0.08, 0x7fae6a, 0.027, 8);
    rect(ME, u - 0.2, u + 0.2, 2.8, 2.83, BLANCO, 0.015);
    rect(ME, u - 0.15, u + 0.15, 2.74, 2.77, BLANCO, 0.015);
  }
  disco(ME, 2.72, 3.08, 0.13, 0.12, BLANCO, 0.015, 8);
  aviso('frente', 3.15, 5.95, 2.43, 2.64, -0.065, 'PBX (601) 917 2122  www.didopet.com', {fondo: 0x2f6f22, tinta: 0xffffff});
  caja(3.1, 6.0, 0, 0.06, 0, 0.6, 'concreto', 0x77766f);
  pano('frente', 3.1, 5.0, 0.06, 2.4, 0.585, 'liso', 0x14181a);
  ventana('frente', 3.12, 3.65, 0.08, 2.38, 0.57, {vidrio: 0x2b3438, marco: 0x8d9292, grosor: 0.05, ny: 3});
  ventana('frente', 3.65, 4.98, 0.08, 2.38, 0.57, {vidrio: 0x1d2528, marco: 0x8d9292, grosor: 0.05, nx: 2});
  // shutter panel to the right of the door
  caja(5.0, 6.0, 0, 0.55, -0.04, 0.6, 'liso', VERDE);
  caja(5.0, 6.0, 0.55, 2.4, 0.06, 0.6, 'metal', OSC);
  ventana('frente', 5.02, 5.98, 0.57, 2.38, 0.06, {vidrio: 0x39444a, marco: 0x9aa09f, grosor: 0.05, nx: 2});
  for (let i = 1; i < 12; i++) caja(5.05, 5.95, 0.57 + i * 0.15, 0.585 + i * 0.15, 0.02, 0.06, 'metal', 0x7f8585);
  pano('frente', 5.1, 5.42, 1.5, 2.2, 0.005, 'liso', 0xe6ddd2);
  pano('frente', 5.13, 5.39, 1.85, 2.12, -0.008, 'liso', 0xd2452c);
  caja(6.0, 6.3, 0, 3.25, -0.12, 0, 'liso', VERDE);

  // ---------- long shop window wrapping the corner ----------
  const V0 = -1.9, V1 = 5.55, V2 = 5.8, V3 = 7.9;
  const vitrina = (a, b, n) => {
    banda(a, b, 2.44, 3.23, 2.925, 'vidrio', 0x323d43);
    banda(a, b, 2.36, 2.45, 2.96, 'metal', 0xc9cccb);
    anillo(a, b, 2.45, 2.9, 2.96, 'metal', 0xc9cccb);
    banda(a, b, 3.19, 3.25, 2.95, 'metal', 0x9da2a2);
    for (let i = 0; i <= n; i++) {
      const s = a + 0.02 + (b - a - 0.04) * i / n;
      banda(s - 0.018, s + 0.018, 2.44, 3.23, 2.945, 'metal', 0x858b8b);
    }
    for (let j = 1; j < 4; j++) banda(a, b, 2.44 + j * 0.19, 2.452 + j * 0.19, 2.937, 'metal', 0x59615f);
  };
  vitrina(V0, V1, 9);
  vitrina(V2, V3, 3);
  // printed panels
  banda(V0, 1.55, 0.52, 2.36, 2.92, 'liso', AMA);
  banda(1.55, 3.95, 0.52, 2.36, 2.92, 'liso', 0xc3c6cd);
  banda(3.95, V1, 0.52, 2.36, 2.92, 'liso', 0xc9722c);
  banda(V2, V3, 0.52, 2.36, 2.92, 'liso', 0x4b5358);
  banda(1.55, 3.95, 0.52, 0.62, 2.932, 'liso', 0xc4262d);
  for (const s of [-0.1, 1.55, 2.8, 3.95]) banda(s - 0.012, s + 0.012, 0.52, 2.36, 2.95, 'metal', 0xa7a9a6);
  // green pier on the side
  banda(V1, V2, 0, 3.25, 3.0, 'liso', VERDE);
  tapa(V1, 0, 3.25, 2.9, 3.0, 'liso', VERDE);
  tapa(V2, 0, 3.25, 2.9, 3.0, 'liso', VERDE);
  banda(V3, V3 + 0.3, 0, 3.25, 3.0, 'liso', VERDE);
  tapa(V3, 0, 3.25, 2.9, 3.0, 'liso', VERDE);
  tapa(V3 + 0.3, 0, 3.25, 2.9, 3.0, 'liso', VERDE);

  const MV = (u, v, o) => P(u, v, 2.92 + o);
  // yellow panel: headline, bags and dog
  cuad(MV(-1.9, 1.95, .012), MV(-1.9, 2.36, .012), MV(-1.45, 2.36, .012), MV(-1.75, 2.1, .012), 'liso', ROJO);
  trazo(MV, -1.3, 2.18, -0.35, 2.24, 0.13, 0xd8452a, 0.014);
  trazo(MV, -1.4, 2.0, -0.25, 2.07, 0.17, 0xf4f2ea, 0.02);
  trazo(MV, -1.25, 2.0, -0.4, 2.055, 0.07, 0x24386b, 0.028);
  trazo(MV, -1.2, 1.84, -0.4, 1.89, 0.12, 0x2d78bd, 0.014);
  const bolsas = [0x2b3b52, 0x8a5a2c, 0x8c1f22, 0x3b2022];
  for (let i = 0; i < 4; i++) {
    const u = -1.72 + i * 0.4;
    rect(MV, u, u + 0.37, 0.8, 1.62 - (i % 2) * 0.05, bolsas[i], 0.014);
    rect(MV, u + 0.08, u + 0.29, 0.88, 1.08, 0xb98848, 0.024);
    disco(MV, u + 0.185, 1.48, 0.07, 0.04, 0xe0b34a, 0.024, 6);
  }
  texto(MV, 'BONES', -1.6, -0.25, 1.22, 0.13, 0.03, 0xf3e6c8, 0.034);
  trazo(MV, -1.7, 0.64, -0.9, 0.64, 0.06, 0x2d78bd, 0.014);
  texto(MV, 'GESDOG', 0.3, 1.05, 2.08, 0.15, 0.035, 0xb3262a, 0.016);
  cuad(MV(1.3, 0.52, .012), MV(1.55, 0.52, .012), MV(1.55, 1.6, .012), MV(1.45, 1.2, .012), 'liso', ROJO);
  disco(MV, 0.85, 0.9, 0.5, 0.36, 0x1d1b1c, 0.02, 12);
  disco(MV, 0.62, 1.42, 0.3, 0.27, 0x1d1b1c, 0.026, 12);
  disco(MV, 0.86, 1.34, 0.12, 0.26, 0x2a2424, 0.032, 8);
  disco(MV, 0.4, 1.32, 0.17, 0.1, 0x8a4a26, 0.034, 8);
  trazo(MV, 0.5, 1.4, 0.55, 1.66, 0.07, 0xf0eeea, 0.04);
  disco(MV, 0.27, 1.37, 0.05, 0.04, 0x0c0c0c, 0.042, 6);
  disco(MV, 0.55, 0.92, 0.16, 0.22, 0xe8e4dd, 0.034, 8);
  trazo(MV, 0.35, 0.62, 1.2, 0.68, 0.05, 0xf4ead0, 0.044);
  // white panel: kitten and brand
  disco(MV, 2.15, 1.18, 0.18, 0.32, 0x5d5f63, 0.016, 10);
  disco(MV, 2.1, 1.6, 0.2, 0.17, 0x6b6d70, 0.024, 10);
  trazo(MV, 1.96, 1.66, 1.93, 1.85, 0.09, 0x55575a, 0.024);
  trazo(MV, 2.24, 1.66, 2.27, 1.85, 0.09, 0x55575a, 0.024);
  for (const u of [2.02, 2.27]) trazo(MV, u, 0.76, u, 1.1, 0.09, 0x4b4d50, 0.022);
  trazo(MV, 2.3, 1.0, 2.44, 1.45, 0.07, 0x55575a, 0.022);
  for (let i = 0; i < 4; i++) trazo(MV, 2.02, 1.0 + i * 0.12, 2.28, 1.03 + i * 0.12, 0.03, 0x2b2c2e, 0.03);
  disco(MV, 2.04, 1.62, 0.03, 0.03, 0xd9d5a8, 0.034, 6);
  disco(MV, 2.17, 1.62, 0.03, 0.03, 0xd9d5a8, 0.034, 6);
  for (let i = 0; i < 5; i++) disco(MV, 3.13 + i * 0.07, 2.16 + (i === 2 ? 0.06 : i % 2 ? 0.04 : 0), 0.03, 0.035, ROJO, 0.016, 6);
  rect(MV, 3.12, 3.42, 2.05, 2.1, ROJO, 0.016);
  texto(MV, 'ROYAL CANIN', 2.88, 3.72, 1.88, 0.12, 0.026, ROJO, 0.016);
  for (let i = 0; i < 3; i++) rect(MV, 2.95, 3.45, 1.4 + i * 0.13, 1.45 + i * 0.13, 0x8f949c, 0.016);
  rect(MV, 3.0, 3.4, 1.26, 1.31, ROJO, 0.016);
  texto(MV, 'DIDO', 2.98, 3.45, 0.93, 0.16, 0.04, ROJO, 0.016);
  rect(MV, 2.98, 3.4, 0.83, 0.87, TINTA, 0.016);
  disco(MV, 3.75, 1.1, 0.13, 0.42, 0x25272b, 0.016, 10);
  disco(MV, 3.72, 1.62, 0.12, 0.17, 0x2e3035, 0.022, 8);
  // orange panel
  disco(MV, 4.65, 1.98, 0.24, 0.24, 0xe9e2d6, 0.016, 12);
  disco(MV, 4.65, 1.98, 0.18, 0.18, 0xd96a28, 0.026, 12);
  disco(MV, 4.75, 1.05, 0.42, 0.42, 0x4a2f22, 0.016, 12);
  disco(MV, 4.55, 1.45, 0.2, 0.2, 0xe6ddd0, 0.026, 10);

  // blank rear part of the right side: shallow pilasters and a service door
  for (const z of [9.6, 13.2, 17.1]) caja(11.1, 11.2, 0, 3.25, z, z + 0.28, 'liso', VERDE2);
  ventana('der', 10.6, 12.4, 2.3, 3.0, 11.1, {vidrio: 0x39444a, marco: 0x8d9292, nx: 3});
  caja(11.1, 11.19, 0, 2.2, 14.3, 15.3, 'metal', 0x4c5654);

  // ---------- left side: painted brick wall with the MAK mural ----------
  pano('izq', 0.9, 17.4, 0, 4.3, 0.085, 'ladrillo', GRIS);
  caja(0.03, 0.1, 3.72, 3.84, 0.9, 17.4, 'concreto', 0x595a58);
  pano('izq', 0.9, 17.4, 3.84, 4.3, 0.07, 'concreto', 0x57524a);
  baranda('izq', 1.0, 17.3, 4.3, 0.16, {alto: 0.32, color: 0x6a6863, cada: 0.3});
  const MM = (u, v, o) => [0.085 - o, v, 17.2 - u];
  const NEG = 0x1b1b20, PLA = 0xb4b7bd;
  const eme = [[0.35, 0.6, 0.35, 3.0], [0.35, 3.0, 1.45, 1.3], [1.45, 1.3, 2.55, 3.0], [2.55, 3.0, 2.55, 0.6]];
  const aa = [[0.2, 0.6, 1.35, 3.0], [1.35, 3.0, 2.5, 0.6], [0.7, 1.35, 2.0, 1.35]];
  const ka = [[0.35, 0.6, 0.35, 3.0], [0.5, 1.7, 2.4, 3.05], [0.9, 1.9, 2.7, 0.55]];
  const letras = [[eme, 3.5], [aa, 6.75], [ka, 9.9]];
  for (const [g, u] of letras) {
    for (const q of g) trazo(MM, u + q[0] - 0.12, q[1] - 0.05, u + q[2] - 0.12, q[3] - 0.05, 1.05, NEG, 0.012);
  }
  for (const [g, u] of letras) {
    let k = 0;
    for (const q of g) {
      trazo(MM, u + q[0], q[1], u + q[2], q[3], 0.56, PLA, 0.026 + 0.003 * k);
      k++;
    }
  }
  // hooded figure with staff
  disco(MM, 13.65, 1.35, 0.42, 0.65, NEG, 0.03, 12);
  disco(MM, 13.6, 2.2, 0.3, 0.3, 0xc9cbce, 0.036, 10);
  trazo(MM, 13.15, 2.5, 14.05, 2.5, 0.12, NEG, 0.044);
  trazo(MM, 13.35, 2.72, 13.85, 2.72, 0.36, NEG, 0.044);
  disco(MM, 13.5, 2.22, 0.05, 0.06, NEG, 0.048, 6);
  disco(MM, 13.72, 2.22, 0.05, 0.06, NEG, 0.048, 6);
  trazo(MM, 13.45, 0.9, 13.3, 0.4, 0.16, NEG, 0.03);
  trazo(MM, 13.85, 0.9, 14.0, 0.4, 0.16, NEG, 0.03);
  trazo(MM, 14.4, 0.35, 14.4, 2.9, 0.1, NEG, 0.03);
  arco(MM, 14.62, 2.85, 0.27, 0.32, 0, Math.PI, 0.1, NEG, 0.03, 6);
  // pink and blue characters
  disco(MM, 15.4, 1.75, 0.3, 0.35, 0x9a7088, 0.03, 10);
  disco(MM, 15.5, 1.05, 0.38, 0.42, 0x9a7088, 0.034, 10);
  disco(MM, 15.3, 0.5, 0.25, 0.22, 0x9a7088, 0.03, 8);
  disco(MM, 15.32, 1.8, 0.06, 0.08, NEG, 0.044, 6);
  disco(MM, 15.52, 1.8, 0.06, 0.08, NEG, 0.044, 6);
  disco(MM, 1.6, 2.0, 0.4, 0.4, 0x4d93b8, 0.03, 10);
  disco(MM, 1.7, 1.3, 0.35, 0.45, 0x8a6aa0, 0.034, 10);
  trazo(MM, 1.9, 2.0, 2.3, 1.9, 0.18, 0xd9b23c, 0.04);

  // ---------- back ----------
  caja(0.1, 11.1, 4.3, 4.5, 17.2, 17.4, 'liso', VERDE2);
  ventana('fondo', 1.5, 3.3, 2.2, 3.1, 17.4 - 0.07, {vidrio: 0x39444a, marco: 0x8d9292, nx: 3, saliente: 0.06});

  // ---------- roof ----------
  techo(0.35, 11.0, 2.95, 17.2, 4.315, 'metal', 0x90948f);
  for (let i = 0; i < 9; i++) caja(0.4, 10.95, 4.3, 4.35, 3.6 + i * 1.6, 3.66 + i * 1.6, 'metal', 0x7b7f7b);
  for (let i = 0; i < 3; i++) caja(2.2 + i * 3, 3.2 + i * 3, 4.3, 4.4, 7.0, 9.4, 'liso', 0xc7d0cf);
  caja(7.6, 8.8, 4.3, 4.8, 13.6, 14.7, 'metal', 0xa9adab);
}
