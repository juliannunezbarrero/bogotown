export const medidas = { ancho: 8.9, fondo: 13.8, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The street facade is oblique: s runs along it, o is the offset outwards
  const L = Math.hypot(8.9, 4.1), dx = 8.9 / L, dz = 4.1 / L;
  const P = (s, y, o) => [s * dx + o * dz, y, s * dz - o * dx];
  const Q = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  const B = (s0, s1, y0, y1, o0, o1, m, c) => {
    Q(s0, s1, y0, y1, o1, m, c);
    cuad(P(s0, y1, o1), P(s1, y1, o1), P(s1, y1, o0), P(s0, y1, o0), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o1), P(s1, y0, o0), P(s1, y1, o0), P(s1, y1, o1), m, c);
  };
  const W = (s0, s1, y0, y1, n, transom, glass, frame) => {
    const g = 0.06;
    Q(s0, s1, y0, y1, 0.02, 'vidrio', glass);
    B(s0, s1, y0, y0 + g, 0, 0.07, 'metal', frame);
    B(s0, s1, y1 - g, y1, 0, 0.07, 'metal', frame);
    for (let i = 0; i <= n; i++) {
      const c = s0 + (s1 - s0 - g) * i / n;
      B(c, c + g, y0 + g, y1 - g, 0, 0.065, 'metal', frame);
    }
    if (transom) B(s0 + g, s1 - g, transom, transom + 0.05, 0, 0.06, 'metal', frame);
  };

  const H = 6.2, R = 5.9, ZB = 13.7, XB = 8.4;
  const ORANGE = 0xa9583a, DARKOR = 0x8c452e, RED = 0x8e2830, WHITE = 0xdedfdb;
  const GREY = 0x9a958a, MAROON = 0x5c2a26;
  const R0 = 5.55, R1 = 9.5, RT = 2.85, RD = -1.1;

  // Main volume
  cuad([0, 0, 0], [0, 0, ZB], [0, H, ZB], [0, H, 0], 'concreto', GREY);
  cuad([8.9, 0, 4.1], [XB, 0, ZB], [XB, H, ZB], [8.9, H, 4.1], 'concreto', GREY);
  pano('fondo', 0, XB, 0, H, ZB, 'ladrillo', 0xa0664c);
  cuad([0, R, 0], [8.9, R, 4.1], [XB, R, ZB], [0, R, ZB], 'concreto', 0x7f7c76);

  // Front wall, open at the right-hand bay
  Q(0, L, RT, H, 0, 'liso', ORANGE);
  Q(0, R0, 0, RT, 0, 'liso', MAROON);
  Q(R1, L, 0, RT, 0, 'liso', ORANGE);

  // Recessed shop entrance
  Q(R0, R1, 0, RT, RD, 'liso', 0xb9b2a4);
  for (const s of [R0, R1])
    cuad(P(s, 0, 0), P(s, 0, RD), P(s, RT, RD), P(s, RT, 0), 'liso', 0xa8a195);
  for (const y of [0.03, RT])
    cuad(P(R0, y, 0), P(R1, y, 0), P(R1, y, RD), P(R0, y, RD), 'concreto', 0x8f8a80);
  Q(R0 + 0.3, 7.2, 0.7, 2.45, RD + 0.03, 'vidrio', 0x47525a);
  Q(7.45, 8.35, 0.05, 2.45, RD + 0.03, 'vidrio', 0x38434a);
  Q(8.55, 9.25, 0.7, 2.45, RD + 0.03, 'vidrio', 0x47525a);
  B(7.35, 7.45, 0.03, 2.5, RD, RD + 0.08, 'metal', WHITE);
  B(8.35, 8.45, 0.03, 2.5, RD, RD + 0.08, 'metal', WHITE);

  // White gates and posts
  for (const s of [R0, 7.25, 8.3, 9.4])
    B(s, s + 0.09, 0, RT, -0.09, 0.02, 'metal', WHITE);
  for (const [a, b] of [[R0 + 0.09, 7.25], [8.39, 9.4]]) {
    for (const y of [0.12, 1.05, 2.1])
      B(a, b, y, y + 0.06, -0.06, -0.01, 'metal', WHITE);
    const n = Math.round((b - a) / 0.16);
    for (let i = 1; i < n; i++) {
      const c = a + (b - a) * i / n;
      B(c - 0.015, c + 0.015, 0.12, 2.16, -0.05, -0.02, 'metal', WHITE);
    }
  }

  // Restaurant front under the awning
  B(0, R0, 0, 0.35, 0, 0.05, 'liso', 0x4a2723);
  W(0.4, 2.2, 0.85, 2.35, 3, 0, 0x30363a, 0x3a211d);
  W(2.55, 3.65, 0.05, 2.4, 2, 2.0, 0x282e32, 0x3a211d);
  W(4.0, 5.3, 0.85, 2.35, 2, 0, 0x30363a, 0x3a211d);
  for (const s of [0.05, 2.33, 3.78, 5.38])
    B(s, s + 0.12, 0, 2.6, 0, 0.09, 'liso', DARKOR);

  // Red awning with valance
  const A1 = 5.6, AO = 1.15;
  cuad(P(0, 3.15, 0), P(A1, 3.15, 0), P(A1, 2.7, AO), P(0, 2.7, AO), 'liso', RED);
  Q(0, A1, 2.45, 2.7, AO, 'liso', 0x7b2029);
  for (const s of [0, A1])
    cuad(P(s, 2.45, 0), P(s, 2.45, AO), P(s, 2.7, AO), P(s, 3.15, 0), 'liso', 0x7b2029);
  for (let i = 1; i < 7; i++) {
    const s = A1 * i / 7;
    cuad(P(s, 3.165, 0), P(s + 0.04, 3.165, 0), P(s + 0.04, 2.715, AO), P(s, 2.715, AO), 'liso', 0x74202a);
  }

  // Upper-storey windows
  for (const [a, b] of [[0.95, 4.1], [5.3, 8.4]]) {
    W(a, b, 4.3, 5.5, 4, 0, 0x9c9a8c, 0x6a5548);
    B(a - 0.08, b + 0.08, 4.2, 4.3, 0, 0.12, 'concreto', DARKOR);
  }

  // Parapet coping
  B(0, L - 0.08, H - 0.12, H, -0.15, 0.07, 'concreto', 0x7d4632);
  caja(0, 0.15, R, H, 0.2, ZB, 'concreto', GREY);
  caja(0.15, XB, R, H, ZB - 0.15, ZB, 'concreto', GREY);

  // Long restaurant banner with food pictures
  B(1.5, 6.3, 3.3, 4.08, 0, 0.09, 'liso', 0x35506e);
  Q(1.6, 2.6, 3.38, 4.0, 0.1, 'liso', 0xb58a4c);
  Q(2.7, 4.9, 3.66, 3.96, 0.1, 'liso', 0xd9c9a0);
  Q(2.7, 4.9, 3.4, 3.58, 0.1, 'liso', 0xa33a32);
  Q(5.0, 5.6, 3.38, 4.0, 0.1, 'liso', 0x8c5a3a);
  Q(5.7, 6.2, 3.38, 4.0, 0.1, 'liso', 0xc4a25e);

  // Shop signs on wedge-shaped boxes attached to the facade
  const sign = (x0, x1, y0, y1, text, fondo, tinta) => {
    const k = 4.1 / 8.9, p = x0 * k - 0.12;
    pano('frente', x0, x1, y0, y1, p, 'liso', fondo);
    for (const y of [y0, y1])
      cuad([x0, y, p], [x1, y, p], [x1, y, x1 * k], [x0, y, x0 * k], 'metal', 0x4a4c4c);
    for (const x of [x0, x1])
      cuad([x, y0, p], [x, y0, x * k], [x, y1, x * k], [x, y1, p], 'metal', 0x4a4c4c);
    aviso('frente', x0 + 0.03, x1 - 0.03, y0 + 0.03, y1 - 0.03, p - 0.02, text, {fondo, tinta});
  };
  sign(5.3, 6.75, 2.55, 3.28, 'ELITE', 0x241c1b, 0xe08a3c);
  sign(6.85, 8.7, 2.55, 3.4, 'SAN NICOLAS', 0x2f7f86, 0xe6d77a);

  // Set-back brick room with sheet-metal roof
  caja(4.2, 8.3, R, 7.6, 9, 13.5, 'ladrillo', 0xa5674b);
  ventana('frente', 4.8, 6.0, 6.45, 7.3, 9, {vidrio: 0x4c565b, marco: 0x77736b, nx: 2});
  ventana('frente', 6.6, 7.8, 6.45, 7.3, 9, {vidrio: 0x4c565b, marco: 0x77736b, nx: 2});
  for (const x of [4.2, 8.3])
    cuad([x, 7.6, 9], [x, 7.6, 13.5], [x, 7.98, 13.5], [x, 7.62, 9], 'ladrillo', 0xa5674b);
  pano('fondo', 4.2, 8.3, 7.6, 7.98, 13.5, 'ladrillo', 0xa5674b);
  inclinado(4.1, 8.35, 7.61, 8.85, 8.0, 13.55, 'metal', 0x8b8f8e);

  // Rear windows
  rejilla(0.6, 7.8, 0.9, 5.6, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x59646a, marco: 0x8a8780, nx: 2});
  }, {margenX: 0.5, margenY: 0.5});
}
