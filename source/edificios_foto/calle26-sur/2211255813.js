export const medidas = { ancho: 74.1, fondo: 78.3, alto: 38 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ST = 0xb3a99b, RED = 0x6d3c32, RED2 = 0x5a3029, PIER = 0x94866f, GL = 0x62727a, GLD = 0x3a464c,
        FR = 0x24272a, DARK = 0x2b2523, ROOF = 0x85827c, GREY = 0x78706a, GOLD = 0xc79a45, JOINT = 0x8d8478;
  const X = 0.1, H = 34.2, HT = 37.4, D = 44, XR = 57.8, HR = 33.5;
  const W0 = j => 10.2 + 3.2 * j, W1 = j => 12.0 + 3.2 * j;

  // box on a facade: d0..d1 = depth measured inward from the facade plane
  const bx = (c, a0, a1, y0, y1, d0, d1, col, m = 'concreto') => {
    if (a1 - a0 < 0.02) return;
    if (c === 'frente') caja(a0, a1, y0, y1, d0, d1, m, col);
    else caja(X + d0, X + d1, y0, y1, a0, a1, m, col);
  };
  const pl = (c, d) => c === 'frente' ? d : X + d;
  // light window for faces not seen from the main street: dark frame + two glass panes (6 triangles)
  const hueco = (c, a0, a1, y0, y1, p) => {
    const s = c === 'fondo' || c === 'der' ? 1 : -1, m = (a0 + a1) / 2;
    pano(c, a0, a1, y0, y1, p + s * 0.02, 'metal', FR);
    pano(c, a0 + 0.08, m - 0.04, y0 + 0.08, y1 - 0.08, p + s * 0.04, 'vidrio', GL);
    pano(c, m + 0.04, a1 - 0.08, y0 + 0.08, y1 - 0.08, p + s * 0.04, 'vidrio', GL);
  };
  // one storey of wall with recessed windows [a0, a1, panes]
  const fila = (c, a0, a1, j, holes, col, m) => {
    let a = a0;
    for (const h of holes) {
      bx(c, a, h[0], W0(j), W1(j), 0, 0.45, col, m);
      ventana(c, h[0], h[1], W0(j), W1(j), pl(c, 0.4), {vidrio: (j * 3 + Math.round(h[0])) % 4 === 0 ? 0x7d8a8e : GL, marco: FR, nx: h[2], ny: 1});
      a = h[1];
    }
    bx(c, a, a1, W0(j), W1(j), 0, 0.45, col, m);
  };

  // ---------- CORES ----------
  caja(8.5, 48, 5.7, HR, 0.45, D, 'concreto', ST);
  caja(8.5, 48, 0, 5.7, 1.5, D, 'liso', RED2);
  caja(X + 0.45, 8.5, 7.4, HR, 0.45, D, 'concreto', ST);
  caja(X + 1.5, 8.5, 0, 7.4, 8.5, D, 'liso', RED2);
  techo(X + 0.45, 48, 0.45, D, HR + 0.02, 'concreto', ROOF);
  // right prow
  caja(48, 57, 5.7, HR, 0.45, 2, 'concreto', ST);
  caja(48, 57, 0, 5.7, 1.5, 2, 'liso', RED2);
  cuad([XR, 0, 0.45], [48, 0, 20], [48, 10.2, 20], [XR, 10.2, 0.45], 'liso', RED);
  cuad([XR, 10.2, 0.45], [48, 10.2, 20], [48, H, 20], [XR, H, 0.45], 'concreto', ST);
  cuad([48, HR + 0.02, 0.45], [XR, HR + 0.02, 0.45], [52.9, HR + 0.02, 10.2], [48, HR + 0.02, 20], 'concreto', ROOF);
  for (let j = 0; j < 7; j++) for (const t of [0.3, 0.62]) {
    const P = (u, y, o) => [XR - 9.8 * u + 0.894 * o, y, 0.45 + 19.55 * u + 0.448 * o];
    cuad(P(t - 0.01, W0(j) - 0.1, 0.02), P(t + 0.17, W0(j) - 0.1, 0.02), P(t + 0.17, W1(j) + 0.1, 0.02), P(t - 0.01, W1(j) + 0.1, 0.02), 'metal', FR);
    cuad(P(t, W0(j), 0.05), P(t + 0.16, W0(j), 0.05), P(t + 0.16, W1(j), 0.05), P(t, W1(j), 0.05), 'vidrio', GL);
  }

  // ---------- LEFT CORNER BLOCK (both street faces) ----------
  for (const c of ['frente', 'izq']) {
    const s = c === 'frente' ? X : 0.45;
    bx(c, s, 8.5, 7.4, W0(0), 0, 0.45, RED, 'liso');
    for (let j = 0; j < 7; j++) {
      const red = j < 2;
      const holes = j < 5 ? [[1.9, 3.8, 2], [4.9, 6.8, 2]] : [[1.85, 6.7, 4]];
      fila(c, s, 8.5, j, holes, red ? RED : ST, red ? 'liso' : 'concreto');
      if (j === 5) {
        bx(c, s, 1.85, W1(j), W0(j + 1), 0, 0.45, ST);
        bx(c, 6.7, 8.5, W1(j), W0(j + 1), 0, 0.45, ST);
        bx(c, 1.85, 6.7, W1(j), W0(j + 1), 0.15, 0.45, RED, 'liso');
      } else if (j < 6) bx(c, s, 8.5, W1(j), W0(j + 1), 0, 0.45, red ? RED : ST, red ? 'liso' : 'concreto');
    }
    bx(c, s, 8.5, W1(6), H, 0, 0.45, ST);
  }
  caja(X, 8.5, H, HT, 0, 8.5, 'concreto', ST);
  techo(X, 8.5, 0, 8.5, HT + 0.01, 'concreto', ROOF);
  // Colmena signs
  for (const c of ['frente', 'izq']) {
    pano(c, 1.7, 6.6, 32.85, 36.5, pl(c, -0.02), 'metal', 0x59656a);
    pano(c, 1.8, 6.5, 32.95, 36.4, pl(c, -0.03), 'liso', 0x2583a8);
    aviso(c, 2.0, 6.3, 33.9, 34.8, pl(c, -0.05), 'Colmena', {fondo: 0x2583a8, tinta: 0xffffff});
    aviso(c, 4.1, 6.3, 33.3, 33.85, pl(c, -0.05), 'Seguros', {fondo: 0x2583a8, tinta: 0xffffff});
    const q = (a, y) => c === 'frente' ? [a, y, -0.06] : [X - 0.06, y, a];
    cuad(q(3.5, 35.3), q(4.15, 34.93), q(4.15, 36.27), q(3.5, 35.9), 'liso', 0xf2a51f);
    cuad(q(4.15, 34.93), q(4.8, 35.3), q(4.8, 35.9), q(4.15, 36.27), 'liso', 0xf2a51f);
  }

  // Recessed corner entrance under the overhang
  caja(7, 8.5, 0, 7.4, 0, 8.5, 'liso', RED);
  caja(X, 7, 0, 7.4, 7, 8.5, 'liso', RED);
  cuad([X, 7.39, 0], [7, 7.39, 0], [7, 7.39, 7], [X, 7.39, 7], 'liso', 0x4a2a24);
  ventana('frente', 1.2, 6.4, 0, 3.3, 7, {vidrio: GLD, marco: FR, nx: 5, ny: 1, grosor: 0.1});
  ventana('izq', 1.2, 6.4, 0, 3.3, 7, {vidrio: GLD, marco: FR, nx: 5, ny: 1, grosor: 0.1});
  caja(0.6, 6.8, 3.3, 3.6, 6.4, 7, 'liso', RED2);
  aviso('frente', 3.3, 4.5, 4.7, 6.0, 6.96, 'C', {fondo: RED, tinta: 0xd8d4cc});
  aviso('frente', 3.0, 4.8, 4.2, 4.65, 6.96, 'Colmena', {fondo: RED, tinta: 0xd8d4cc});

  // ---------- MAIN FACADE ----------
  const B = [[8.7, 14.6, 4], [15.95, 21.9, 4], [23.1, 29.1, 4], [30.2, 41, 8], [42.1, 48, 4]];
  for (let j = 0; j < 7; j++) {
    if (j < 2) fila('frente', 8.5, 22.6, j, B.slice(0, 2), ST);
    else {
      fila('frente', 8.5, 23.1, j, B.slice(0, 2), ST);
      for (const h of B.slice(2))
        ventana('frente', h[0], h[1], W0(j), W1(j), 0.4, {vidrio: j === 5 ? 0x4c5a62 : GL, marco: FR, nx: h[2], ny: 1});
      bx('frente', 29.1, 30.2, W0(j), W1(j), 0.15, 0.45, PIER);
      bx('frente', 41, 42.1, W0(j), W1(j), 0.15, 0.45, PIER);
    }
    if (j < 6) bx('frente', 8.5, 48, W1(j), W0(j + 1), 0, 0.45, ST);
  }
  bx('frente', 8.5, 48, W1(6), H, 0, 0.45, ST);
  bx('frente', 8.5, 22.6, 5.7, 10.2, 0, 0.45, RED, 'liso');
  bx('frente', 22.6, 48, 5.7, 10.2, 0.2, 0.45, RED, 'liso');

  // Curved projecting bay: granite bands and continuous glazing
  const N = 14, bxX = i => 22.6 + 25.7 * i / N, bz = i => -1.3 * Math.sin(Math.PI * 0.83 * i / N);
  const bands = [[7.6, 10.2], [12.0, 13.4], [15.2, 16.6]];
  for (let i = 0; i < N; i++) {
    const a = bxX(i), b = bxX(i + 1), za = bz(i) - 0.03, zb = bz(i + 1) - 0.03;
    for (const [y0, y1] of bands) {
      cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'liso', RED);
      cuad([a, y1, za], [b, y1, zb], [b, y1, 0.45], [a, y1, 0.45], 'liso', RED);
      cuad([a, y0, za], [b, y0, zb], [b, y0, 0.45], [a, y0, 0.45], 'liso', RED2);
    }
    for (let j = 0; j < 2; j++) {
      cuad([a, W0(j), za + 0.28], [b, W0(j), zb + 0.28], [b, W1(j), zb + 0.28], [a, W1(j), za + 0.28], 'vidrio', (i * 5 + j) % 4 === 0 ? 0x8b979a : GL);
      cuad([a, W0(j), za + 0.24], [b, W0(j), zb + 0.24], [b, W0(j) + 0.1, zb + 0.24], [a, W0(j) + 0.1, za + 0.24], 'metal', FR);
      caja(a, a + 0.07, W0(j), W1(j), za + 0.2, za + 0.3, 'metal', FR);
    }
  }
  const ze = bz(N) - 0.03;
  for (const [y0, y1] of bands) pano('der', ze, 0.45, y0, y1, 48.3, 'liso', RED);
  for (let j = 0; j < 2; j++) pano('der', ze + 0.28, 0.45, W0(j), W1(j), 48.3, 'vidrio', GL);

  // Right blind block with its small stepped windows
  bx('frente', 48, XR, 5.7, 10.2, 0, 0.45, RED, 'liso');
  for (let j = 0; j < 6; j++) {
    bx('frente', 48, 50.4, W0(j), W1(j), 0, 0.45, ST);
    bx('frente', 53.5, XR, W0(j), W1(j), 0, 0.45, ST);
    ventana('frente', 50.4, 52.8, W0(j), W1(j), 0.4, {vidrio: GLD, marco: FR, nx: 2, ny: 1});
    // splayed reveal
    cuad([52.8, W0(j), 0.42], [53.5, W0(j), 0], [53.5, W1(j), 0], [52.8, W1(j), 0.42], 'concreto', ST);
    if (j % 2 === 0) {
      bx('frente', 48, 50.4, W1(j), W0(j + 1), 0, 0.45, ST);
      bx('frente', 53.5, XR, W1(j), W0(j + 1), 0, 0.45, ST);
      bx('frente', 50.4, 53.5, W1(j) + 0.1, W0(j + 1) - 0.1, 0.08, 0.45, RED, 'liso');
    } else if (j < 5) bx('frente', 48, XR, W1(j), W0(j + 1), 0, 0.45, ST);
  }
  bx('frente', 48, XR, W1(5), H, 0, 0.45, ST);
  // right tower on the prow
  caja(48, XR, H, HT, 0, 0.45, 'concreto', ST);
  cuad([XR, H, 0.45], [54, H, 8], [54, HT, 8], [XR, HT, 0.45], 'concreto', ST);
  pano('fondo', 48, 54, HR, HT, 8, 'concreto', ST);
  pano('izq', 0, 8, HR, HT, 48, 'concreto', ST);
  cuad([48, HT, 0], [XR, HT, 0.45], [54, HT, 8], [48, HT, 8], 'concreto', ROOF);
  pano('frente', 49.95, 55.2, 31.5, 36.3, -0.02, 'liso', 0x5c5650);
  pano('frente', 50.1, 55.05, 31.65, 36.15, -0.03, 'metal', GREY);
  for (let k = 0; k < 14; k++) pano('frente', 50.1, 55.05, 31.9 + k * 0.3, 31.95 + k * 0.3, -0.04, 'metal', 0x5e5752);

  // cornice groove and stone joints
  pano('frente', 8.5, 49.9, 32.6, 32.78, -0.015, 'liso', 0x5f574e);
  pano('frente', 55.25, XR, 34.1, 34.28, -0.015, 'liso', 0x5f574e);
  pano('izq', 8.5, D, 32.6, 32.78, X - 0.015, 'liso', 0x5f574e);
  for (let y = 10.9; y < 37; y += 0.8) {
    if (y < 31.4) {
      pano('frente', 53.6, XR, y, y + 0.03, -0.012, 'liso', JOINT);
      pano('frente', 48.35, 50.3, y, y + 0.03, -0.012, 'liso', JOINT);
    }
    if (y > 16.6) {
      pano('frente', X, 1.7, y, y + 0.03, -0.012, 'liso', JOINT);
      pano('frente', 6.9, 8.5, y, y + 0.03, -0.012, 'liso', JOINT);
      pano('izq', 0, 1.7, y, y + 0.03, X - 0.012, 'liso', JOINT);
      pano('izq', 6.9, 8.5, y, y + 0.03, X - 0.012, 'liso', JOINT);
    }
  }
  pano('frente', 25, 26.6, 33.2, 33.7, -0.02, 'liso', DARK);

  // ---------- GROUND FLOOR, FRONT ----------
  const G = [[8.5, 14.7], [15.9, 21.9], [23.1, 29], [30.2, 36], [37.2, 42.8], [44, 49.6], [51, 55.5]];
  for (let i = 0; i < G.length; i++) {
    const [a, b] = G[i], n = i < 6 ? G[i + 1][0] : 57.2;
    caja(b, n, 0, 5.7, 0, 1.5, 'liso', RED);
    if (i < 2) {
      caja(a, b, 3.6, 5.7, 0.2, 1.5, 'liso', RED);
      pano('frente', a, b, 5.45, 5.55, 0.18, 'liso', DARK);
      cuad([a, 3.6, 0.2], [b, 3.6, 0.2], [b, 3.6, 1.5], [a, 3.6, 1.5], 'liso', DARK);
      ventana('frente', a, b, 0.1, 2.75, 1.42, {vidrio: GLD, marco: FR, nx: 5, ny: 1});
      pano('frente', a, b, 2.75, 3.6, 1.4, 'liso', DARK);
    } else {
      cuad([a, 5.69, 0], [b, 5.69, 0], [b, 5.69, 1.5], [a, 5.69, 1.5], 'liso', DARK);
      ventana('frente', a, b, 3.7, 5.65, 1.42, {vidrio: GLD, marco: FR, nx: 4, ny: 1});
      caja(a, b, 2.7, 3.55, 0.3, 1.5, 'liso', 0x80503e);
      caja(a, b, 3.55, 3.7, 0.2, 1.5, 'liso', 0xa08a72);
      cuad([a, 2.7, 0.3], [b, 2.7, 0.3], [b, 2.7, 1.5], [a, 2.7, 1.5], 'liso', DARK);
      if (i < 6) ventana('frente', a, b, 0.1, 2.65, 1.42, {vidrio: GLD, marco: FR, nx: 5, ny: 1});
      else {
        caja(a, b, 0, 1.1, 0.4, 1.5, 'ladrillo', RED);
        ventana('frente', a + 0.3, b - 0.3, 1.2, 2.65, 1.42, {vidrio: GLD, marco: FR, nx: 3, ny: 1});
      }
    }
  }
  caja(57.2, XR, 0, 5.7, 0, 0.45, 'liso', RED);
  aviso('frente', 17, 20.8, 2.85, 3.45, 1.36, 'RENT A CAR', {fondo: DARK, tinta: 0xe2b23c});
  aviso('frente', 30.8, 35.4, 2.8, 3.45, 0.26, 'NOTARIA 73', {fondo: 0x80503e, tinta: GOLD});
  aviso('frente', 31, 35.2, 4.2, 5.0, 1.32, 'NOTARIA 73', {fondo: 0x22282b, tinta: 0xc9ccca});
  // shop posters and lit panels
  pano('frente', 18.8, 21.3, 0.4, 2.2, 1.33, 'liso', 0x2f7f93);
  pano('frente', 24.8, 26.6, 1.7, 2.5, 1.33, 'liso', 0x3157a0);
  pano('frente', 33.2, 34.2, 0.8, 2.2, 1.33, 'liso', 0x3f8f6a);
  pano('frente', 44.2, 45.2, 0.4, 2.4, 1.33, 'liso', 0xa8352f);
  pano('frente', 48.2, 49.3, 0.4, 2.4, 1.33, 'liso', 0xb2453a);
  pano('frente', 46.1, 47.5, 2.9, 3.35, 0.27, 'liso', GOLD);
  pano('frente', 51.7, 54.8, 2.9, 3.35, 0.27, 'liso', GOLD);

  // ---------- LEFT SIDE ----------
  const S = [[8.7, 13.6, 4], [14.9, 19.9, 4], [20.9, 26.3, 4], [27.2, 32.1, 4], [33.2, 40.6, 5]];
  for (let j = 0; j < 7; j++) {
    fila('izq', 8.5, D, j, S, ST);
    bx('izq', 8.5, D, W1(j), j < 6 ? W0(j + 1) : H, 0, 0.45, ST);
  }
  bx('izq', 8.5, D, 5.7, 10.2, 0, 1.5, RED, 'liso');
  const GS = [[9.5, 14.5], [16, 21], [22.5, 27.5], [29, 34], [35.5, 40.5]];
  let za = 8.5;
  for (const [a, b] of GS) {
    bx('izq', za, a, 0, 5.7, 0, 1.5, RED, 'liso');
    ventana('izq', a, b, 0.1, 3.2, X + 1.42, {vidrio: GLD, marco: FR, nx: 4, ny: 1});
    bx('izq', a, b, 3.2, 5.7, 0.3, 1.5, RED2, 'liso');
    cuad([X + 0.3, 3.2, a], [X + 1.5, 3.2, a], [X + 1.5, 3.2, b], [X + 0.3, 3.2, b], 'liso', DARK);
    za = b;
  }
  bx('izq', za, D, 0, 5.7, 0, 1.5, RED, 'liso');
  // rear-left tower
  caja(X, 8.5, HR, HT, 36, D, 'concreto', ST);
  techo(X, 8.5, 36, D, HT + 0.01, 'concreto', ROOF);
  pano('izq', 37.6, 42.4, 33, 36.4, X - 0.02, 'metal', GREY);

  // ---------- BACK AND INNER RIGHT SIDE OF THE MAIN BLOCK ----------
  caja(X + 0.45, 48, HR, H, D - 0.4, D, 'concreto', ST);
  caja(47.6, 48, HR, H, 20, D - 0.4, 'concreto', ST);
  pano('fondo', X + 0.5, 48, 3.2, 10, D + 0.02, 'liso', RED);
  pano('der', 20, D, 3.2, 10, 48.02, 'liso', RED);
  for (let j = 0; j < 7; j++) {
    for (let i = 0; i < 6; i++) hueco('fondo', 2 + i * 7.7, 7.8 + i * 7.7, W0(j), W1(j), D);
    for (let i = 0; i < 3; i++) hueco('der', 21.5 + i * 7.5, 27 + i * 7.5, W0(j), W1(j), 48);
  }

  // ---------- ROOF ----------
  caja(13, 40, HR, 34.9, 5, 18, 'concreto', ST);
  techo(13, 40, 5, 18, 34.91, 'concreto', ROOF);
  caja(16, 26, HR, 35.6, 24, 34, 'concreto', 0xa39a8d);
  caja(30, 33, HR, 34.9, 26, 29, 'metal', 0x9a9d9e);
  caja(35, 38, HR, 34.9, 26, 29, 'metal', 0x9a9d9e);
  caja(15.4, 15.5, 34.9, 38, 6, 6.1, 'metal', 0x55585a);

  // ---------- STAIRS, TERRACE AND REAR WINGS ----------
  for (let k = 0; k < 10; k++) caja(50, 74, 0, 0.32 * (k + 1), 12 + k, k === 9 ? 26 : 13 + k, 'concreto', 0x9c948a);
  caja(56, 65, 0, 1.1, 7.2, 12, 'ladrillo', RED);
  caja(48, 74, 0, 3.2, 22, D, 'concreto', 0x958d83);
  caja(0.2, 74, 0, 3.2, D, 77.8, 'liso', RED2);
  techo(0.2, 58, D, 62, 3.22, 'concreto', 0x958d83);
  caja(58, 74, 3.2, 25.6, 30, 77.8, 'concreto', ST);
  caja(64, 74, 25.6, 28.4, 30, 60, 'concreto', ST);
  caja(0.2, 58, 3.2, 22.4, 62, 77.8, 'concreto', ST);
  techo(58, 74, 30, 77.8, 25.62, 'concreto', ROOF);
  techo(64, 74, 30, 60, 28.42, 'concreto', ROOF);
  techo(0.2, 58, 62, 77.8, 22.42, 'concreto', ROOF);
  pano('frente', 58, 74, 3.2, 6.4, 29.98, 'liso', RED);
  pano('frente', 58, 64, 24.4, 24.6, 29.98, 'liso', 0x5f574e);
  pano('frente', 64, 74, 27.2, 27.4, 29.98, 'liso', 0x5f574e);
  for (let j = 0; j < 6; j++) {
    const y = 7 + 3 * j;
    for (const a of [59.5, 62, 66, 68.6, 71.2])
      ventana('frente', a, a + 1.6, y, y + 1.7, 30, {vidrio: GLD, marco: FR});
    for (let i = 0; i < 6; i++) {
      hueco('der', 32 + i * 7.6, 37 + i * 7.6, y, y + 1.7, 74);
      if (i < 4) hueco('izq', 32 + i * 7.4, 37 + i * 7.4, y, y + 1.7, 58);
    }
    if (j < 5) for (let i = 0; i < 7; i++) {
      hueco('fondo', 2 + i * 8, 7.5 + i * 8, y, y + 1.7, 77.8);
      hueco('frente', 2 + i * 8, 7.5 + i * 8, y, y + 1.7, 62);
    }
    if (j < 5) for (const z of [64, 71])
      hueco('izq', z, z + 5, y, y + 1.7, 0.2);
  }
}
