export const medidas = { ancho: 9.7, fondo: 18.9, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb8b2a8, JUNTA = 0x9d978d, MORADO = 0x4b4b86, MORADO2 = 0x35355f;
  const NEGRO = 0x24262a, CANOPY = 0x74767b, AZUL = 0x607cd0, VID = 0x2c3640, BLANCO = 0xd9dad8;

  // Oblique facade frame: u along the facade, d outwards to the street
  const ex = 0.98886, ez = 0.14886;
  const P = (u, y, d) => [u * ex + d * ez, y, u * ez - d * ex];
  const prisma = (q, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], m, c);
    cuad([q[0][0], y0, q[0][1]], [q[3][0], y0, q[3][1]], [q[2][0], y0, q[2][1]], [q[1][0], y0, q[1][1]], m, c);
  };
  const ob = (u0, u1, y0, y1, d0, d1, m, c) => {
    const f = (u, d) => { const p = P(u, 0, d); return [p[0], p[2]]; };
    prisma([f(u0, d1), f(u1, d1), f(u1, d0), f(u0, d0)], y0, y1, m, c);
  };
  const plano = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const linea = (u0, y0, u1, y1, w, d, m, c) => {
    const l = Math.sqrt((u1 - u0) * (u1 - u0) + (y1 - y0) * (y1 - y0));
    const a = -(y1 - y0) / l * w / 2, b = (u1 - u0) / l * w / 2;
    cuad(P(u0 + a, y0 + b, d), P(u1 + a, y1 + b, d), P(u1 - a, y1 - b, d), P(u0 - a, y0 - b, d), m, c);
  };
  const marco = (u0, u1, y0, y1, d0, d1, g, c) => {
    ob(u0, u0 + g, y0, y1, d0, d1, 'metal', c);
    ob(u1 - g, u1, y0, y1, d0, d1, 'metal', c);
    ob(u0 + g, u1 - g, y0, y0 + g, d0, d1, 'metal', c);
    ob(u0 + g, u1 - g, y1 - g, y1, d0, d1, 'metal', c);
  };

  // ---------- Main body, party walls, back and roof ----------
  prisma([[0.1, 0.52], [9.2, 1.89], [9.55, 18.65], [0.1, 17.8]], 0, 6.3, 'concreto', 0x9c9890);
  prisma([[0.01, 0.52], [0.18, 0.54], [0.18, 17.85], [0.01, 17.83]], 0, 6.75, 'concreto', 0xaaa59b);
  prisma([[9.12, 1.88], [9.285, 1.9], [9.65, 18.72], [9.48, 18.7]], 0, 6.75, 'concreto', 0xaaa59b);
  const zb = x => 17.88 + x * 0.0885;
  prisma([[0.01, zb(0) - 0.18], [9.64, zb(9.64) - 0.18], [9.64, zb(9.64)], [0.01, zb(0)]], 0, 6.78, 'concreto', 0xa7a197);
  const atras = (x0, x1, y0, y1, o, m, c) =>
    cuad([x0, y0, zb(x0) + o], [x1, y0, zb(x1) + o], [x1, y1, zb(x1) + o], [x0, y1, zb(x0) + o], m, c);
  for (const x of [1.2, 4.0, 6.8]) {
    atras(x - 0.07, x + 1.77, 3.93, 5.37, 0.015, 'metal', 0x55585c);
    atras(x, x + 0.82, 4, 5.3, 0.03, 'vidrio', 0x3c4a55);
    atras(x + 0.88, x + 1.7, 4, 5.3, 0.03, 'vidrio', 0x3c4a55);
  }
  atras(4.2, 5.2, 0, 2.2, 0.02, 'metal', 0x4a4c50);
  atras(1.2, 2.9, 1, 2.2, 0.02, 'vidrio', 0x3c4a55);
  atras(6.8, 8.5, 1, 2.2, 0.02, 'vidrio', 0x3c4a55);
  // roof finish, skylights and equipment
  cuad([0.18, 6.32, 0.56], [9.13, 6.32, 1.9], [9.48, 6.32, 18.5], [0.18, 6.32, 17.7], 'concreto', 0x85847f);
  for (const z of [5, 8.5, 12]) {
    caja(2, 3.6, 6.3, 6.5, z, z + 1.8, 'metal', 0x9a9da0);
    techo(2.1, 3.5, z + 0.1, z + 1.7, 6.52, 'vidrio', 0x70818c);
  }
  caja(6.4, 7.5, 6.3, 6.95, 9, 9.9, 'metal', 0xb4b7b8);
  caja(6.2, 7.6, 6.3, 7.1, 14, 15.4, 'liso', 0x70757a);

  // ---------- ALMA facade: light grey block, u 0.08..5.45 ----------
  const S = 5.45;
  ob(0.08, S, 3.05, 7.0, -0.5, 0, 'concreto', GRIS);
  ob(0.08, 0.7, 0, 3.05, -0.5, 0, 'concreto', GRIS);
  ob(1.9, 2.75, 0, 3.05, -0.5, 0, 'concreto', GRIS);
  ob(5.35, S, 0, 3.05, -0.5, 0, 'concreto', GRIS);
  ob(0.08, S, 7.0, 7.06, -0.5, 0.03, 'concreto', 0x9e998f);
  // large tile joints
  for (const y of [5.75, 6.15, 6.58]) linea(0.08, y, S, y, 0.018, 0.006, 'liso', JUNTA);
  for (let r = 0; r < 4; r++) {
    const y0 = [5.5, 5.75, 6.15, 6.58][r], y1 = [5.75, 6.15, 6.58, 7.0][r];
    for (let u = r % 2 ? 0.75 : 1.35; u < S; u += 1.2) linea(u, y0, u, y1, 0.015, 0.006, 'liso', JUNTA);
  }
  for (const y of [0.6, 1.2, 1.8, 2.4]) {
    linea(0.08, y, 0.7, y, 0.015, 0.006, 'liso', JUNTA);
    linea(1.9, y, 2.75, y, 0.015, 0.006, 'liso', JUNTA);
  }

  // entrance door, recessed, dark horizontal boards
  plano(0.7, 1.9, 0, 3.05, -0.44, 'metal', NEGRO);
  ob(0.7, 1.9, 0, 0.16, -0.5, -0.02, 'concreto', 0x8f8c85);
  marco(0.7, 1.9, 0.16, 3.05, -0.44, -0.3, 0.07, 0x1b1c1f);
  for (let i = 0; i < 7; i++) ob(0.78, 1.82, 0.27 + i * 0.39, 0.62 + i * 0.39, -0.45, -0.38, 'metal', 0x303238);
  ob(1.66, 1.7, 1.05, 1.5, -0.4, -0.3, 'metal', 0xa0a2a4);

  // wide glazed entrance with dark gate and diagonal bars
  plano(2.75, 5.35, 0, 3.05, -0.45, 'vidrio', 0x20262b);
  marco(2.75, 5.35, 0, 3.05, -0.46, -0.32, 0.08, NEGRO);
  ob(2.83, 5.27, 2.4, 2.5, -0.46, -0.32, 'metal', NEGRO);
  for (const u of [3.62, 4.46]) ob(u - 0.035, u + 0.035, 0.08, 2.97, -0.46, -0.34, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    const a = 2.83 + i * 0.82, b = a + 0.8;
    linea(a, 0.1, b, 1.25, 0.035, -0.38, 'metal', 0x4a4d52);
    linea(b, 0.1, a, 1.25, 0.035, -0.375, 'metal', 0x4a4d52);
    linea(a, 1.25, b, 2.4, 0.035, -0.38, 'metal', 0x4a4d52);
    linea(b, 1.25, a, 2.4, 0.035, -0.375, 'metal', 0x4a4d52);
  }

  // projecting grey fascia with small lettering
  ob(0.3, S, 3.08, 3.67, -0.02, 0.36, 'metal', CANOPY);
  ob(0.3, S, 3.62, 3.69, -0.02, 0.39, 'metal', 0x8b8d92);
  for (let i = 0; i < 15; i++) {
    const u = 2.15 + i * 0.1;
    plano(u, u + 0.055, 3.32, 3.4, 0.367, 'liso', 0xb8bcc4);
  }
  for (let i = 0; i < 11; i++) {
    const u = 3.8 + i * 0.125;
    ob(u, u + 0.08, 3.28, 3.45, 0.35, 0.385, 'liso', 0x7895e0);
  }

  // vertical garden
  ob(0.52, S - 0.02, 3.67, 5.5, -0.02, 0.09, 'liso', 0x24482a);
  const verdes = [0x2d5e30, 0x3b7539, 0x1d3f25, 0x4b8442, 0x295333];
  const nx = 26, ny = 10, du = 4.86 / nx, dy = 1.79 / ny;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const k = (i * 7 + j * 11 + i * j * 3) % 5, h = (i * 5 + j * 3) % 4;
    const u = 0.54 + i * du, y = 3.69 + j * dy, d = 0.1 + h * 0.012;
    cuad(P(u + du * 0.5, y, d), P(u + du, y + dy * 0.45, d + 0.035),
         P(u + du * 0.55, y + dy, d), P(u, y + dy * 0.55, d + 0.02), 'liso', verdes[k]);
  }

  // ALMA: thick blue rounded letters
  const L0 = 3.92, L1 = 5.02, G = 0.2;
  const barra = (a, b, y0, y1) => ob(a, b, y0, y1, 0.07, 0.25, 'liso', AZUL);
  const esquina = (u, s) => { // chamfered top corner
    const v = u + s * G;
    cuad(P(u, L1 - G, 0.25), P(v, L1 - G, 0.25), P(v, L1, 0.25), P(u + s * 0.1, L1 - 0.03, 0.25), 'liso', AZUL);
    cuad(P(u, L1 - G, 0.07), P(u, L1 - G, 0.25), P(u + s * 0.1, L1 - 0.03, 0.25), P(u + s * 0.1, L1 - 0.03, 0.07), 'liso', AZUL);
    cuad(P(u + s * 0.1, L1 - 0.03, 0.07), P(u + s * 0.1, L1 - 0.03, 0.25), P(v, L1, 0.25), P(v, L1, 0.07), 'liso', AZUL);
  };
  const letraA = a => {
    const b = a + 0.68;
    barra(a, a + G, L0, L1 - G);
    barra(b - G, b, L0, L1 - G);
    barra(a + G, b - G, L1 - G, L1);
    barra(a + G, b - G, L0 + 0.3, L0 + 0.48);
    esquina(a, 1); esquina(b, -1);
  };
  letraA(1.3);
  barra(2.12, 2.12 + G, L0, L1);
  barra(2.12 + G, 2.64, L0, L0 + G);
  barra(2.76, 2.96, L0, L1 - G);
  barra(3.12, 3.31, L0, L1 - G);
  barra(3.47, 3.67, L0, L1 - G);
  barra(2.96, 3.47, L1 - G, L1);
  esquina(2.76, 1); esquina(3.67, -1);
  letraA(3.81);

  // lamps above the garden
  for (const u of [1.0, 2.3, 3.6, 4.8]) {
    ob(u - 0.015, u + 0.015, 5.68, 5.71, -0.02, 0.5, 'metal', NEGRO);
    ob(u - 0.015, u + 0.015, 5.56, 5.7, 0.47, 0.5, 'metal', NEGRO);
    ob(u - 0.11, u + 0.11, 5.48, 5.57, 0.37, 0.59, 'metal', 0x4c3a30);
  }
  // meter box, menu frame, round house-number plaque
  ob(0.14, 0.54, 0.5, 1.2, -0.02, 0.08, 'metal', 0xc9c9c4);
  plano(0.19, 0.49, 0.88, 1.13, 0.086, 'vidrio', 0x4d5559);
  for (const y of [0.6, 0.68, 0.76]) linea(0.2, y, 0.48, y, 0.025, 0.086, 'metal', 0x85867f);
  ob(2.14, 2.5, 1.35, 1.98, -0.02, 0.06, 'metal', NEGRO);
  plano(2.19, 2.45, 1.41, 1.92, 0.066, 'vidrio', 0x4b5054);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4, r = 0.14;
    const q = t => P(2.32 + r * Math.cos(t), 2.74 + r * Math.sin(t), 0.012);
    cuad(P(2.32, 2.74, 0.012), q(a), q(b), q(c), 'liso', 0x4b3932);
  }

  // ---------- Purple panelled volume, u 5.45..9.38 ----------
  const E = 9.36, A = 5.75, B = 8.86, F = 0.1;
  ob(S, A, 0, 7.4, -0.5, F, 'liso', MORADO);
  ob(B, E, 0, 7.4, -0.5, F, 'liso', MORADO);
  ob(A, B, 5.85, 7.4, -0.5, F, 'liso', MORADO);
  ob(A, B, 0, 0.4, -0.5, F, 'liso', MORADO);
  ob(S, E, 7.4, 7.44, -0.5, F + 0.02, 'metal', MORADO2);
  // panel joints
  linea(S, 6.62, E, 6.62, 0.025, F + 0.006, 'liso', MORADO2);
  linea(S, 5.85, A, 5.85, 0.02, F + 0.006, 'liso', MORADO2);
  linea(B, 5.85, E, 5.85, 0.02, F + 0.006, 'liso', MORADO2);
  for (const u of [6.75, 7.8, B]) linea(u, 5.85, u, 7.4, 0.025, F + 0.006, 'liso', MORADO2);
  for (const y of [1.3, 2.45, 3.6, 4.75]) {
    linea(S, y, A, y, 0.02, F + 0.006, 'liso', MORADO2);
    linea(B, y, E, y, 0.02, F + 0.006, 'liso', MORADO2);
  }
  for (const u of [6.75, 7.8]) linea(u, 0, u, 0.4, 0.02, F + 0.006, 'liso', MORADO2);
  // white slab band between storeys
  ob(A, B, 3.2, 3.65, -0.5, -0.06, 'liso', BLANCO);
  // upper glazing
  plano(A, B, 3.65, 5.85, -0.16, 'vidrio', VID);
  marco(A, B, 3.65, 5.85, -0.2, -0.09, 0.05, NEGRO);
  ob(7.28, 7.32, 3.7, 5.8, -0.2, -0.11, 'metal', NEGRO);
  // lower shopfront glazing with diagonal lattice
  plano(A, B, 0.4, 3.2, -0.16, 'vidrio', VID);
  marco(A, B, 0.4, 3.2, -0.2, -0.09, 0.05, NEGRO);
  for (const u of [6.78, 7.82]) ob(u - 0.02, u + 0.02, 0.45, 3.15, -0.2, -0.11, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const a = 5.8 + i * 1.003, b = a + 1.003, y0 = 0.45 + j * 1.35, y1 = y0 + 1.35;
    linea(a, y0, b, y1, 0.028, -0.13, 'metal', 0x6b6f7b);
    linea(b, y0, a, y1, 0.028, -0.125, 'metal', 0x6b6f7b);
  }
  // small wall lights on the right edge
  for (const y of [4.75, 5.7]) ob(9.12, 9.26, y, y + 0.14, F - 0.02, F + 0.14, 'metal', 0xd0d0cd);
}
