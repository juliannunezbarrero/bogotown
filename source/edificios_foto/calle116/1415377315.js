export const medidas = { ancho: 29.9, fondo: 39.5, alto: 23 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9644a, BR2 = 0x8f503b, BRP = 0xb06c50, SOF = 0xcfcabd, CREMA = 0xe2dccb;
  const MARCO = 0x3f3a33, VID = 0x8b9aa3, VOSC = 0x2b3136, NEGRO = 0x1d1c1c, GRIS = 0x85807a;
  const VERDE = 0x4f6b32, VERDE2 = 0x6d8438;
  const Y0 = 3.9, FH = 2.55, NF = 6, RY = 19.3, PY = 19.9;
  const X = 28.8, ZF = 38.3, S = Math.SQRT1_2;
  const yb = f => Y0 + FH * f;

  // ---------- helpers ----------
  const soff = (a, b, c, d, y = Y0 - 0.01) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'liso', SOF);
  const soffR = (x0, x1, z0, z1, y) => soff([x0, z0], [x1, z0], [x1, z1], [x0, z1], y);
  const win = (cara, a0, a1, y0, y1, p, nx = 2, ny = 1, vidrio = VID) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio, marco: MARCO, grosor: 0.06, saliente: 0.05, nx, ny });
    const o = (cara === 'der' || cara === 'fondo') ? 0.015 : -0.015;
    pano(cara, a0 - 0.05, a1 + 0.05, y0 - 0.16, y0, p + o, 'ladrillo', BR2);
  };
  // oblique window between plan points A and B, facing N
  const vo = (A, B, N, y0, y1, nx, ny, vid, marco = MARCO) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    let ox = dz, oz = -dx;
    if (ox * N[0] + oz * N[1] < 0) { ox = -ox; oz = -oz; }
    const pt = (s, y, o) => [A[0] + dx * s + ox * o, y, A[1] + dz * s + oz * o];
    const r = (s0, s1, a, b, o, m, c) => cuad(pt(s0, a, o), pt(s1, a, o), pt(s1, b, o), pt(s0, b, o), m, c);
    r(0, L, y0, y1, 0.03, 'vidrio', vid);
    const g = 0.06;
    r(0, L, y0, y0 + g, 0.06, 'metal', marco);
    r(0, L, y1 - g, y1, 0.06, 'metal', marco);
    r(0, g, y0, y1, 0.06, 'metal', marco);
    r(L - g, L, y0, y1, 0.06, 'metal', marco);
    for (let i = 1; i < nx; i++) r(L * i / nx - g / 2, L * i / nx + g / 2, y0, y1, 0.06, 'metal', marco);
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      r(0, L, y - g / 2, y + g / 2, 0.06, 'metal', marco);
    }
  };
  // sloped handrail from a (top) to b (bottom), both at floor level
  const pasamanos = (a, b) => {
    for (const h of [0.9, 0.5])
      cuad([a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], [b[0], b[1] + h - 0.06, b[2]], [a[0], a[1] + h - 0.06, a[2]], 'metal', NEGRO);
    for (const t of [0, 0.5, 1]) {
      const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
      caja(x - 0.03, x + 0.03, Math.max(0, y - 0.15), y + 0.92, z - 0.03, z + 0.03, 'metal', NEGRO);
    }
  };

  // ---------- main masses ----------
  caja(0, 23.1, 0, Y0, 7, 37.1, 'ladrillo', BR);
  caja(23.1, 27.6, 0, Y0, 10.9, 32.6, 'ladrillo', BR);
  caja(0, 23.6, Y0, RY, 7, ZF, 'ladrillo', BR);
  caja(23.6, X, Y0, RY, 10.4, 33.1, 'ladrillo', BR);
  techo(0.2, 23.6, 7, ZF - 0.2, RY + 0.03, 'concreto', GRIS);
  techo(23.6, X - 0.2, 10.4, 33.1, RY + 0.03, 'concreto', GRIS);
  // parapets
  caja(0, 0.25, RY, PY, 7, ZF, 'ladrillo', BR);
  caja(0.25, 2.6, RY, PY, 7, 7.25, 'ladrillo', BR);
  caja(0.25, 23.6, RY, PY, ZF - 0.25, ZF, 'ladrillo', BR);
  caja(X - 0.25, X, RY, PY, 10.4, 33.1, 'ladrillo', BR);

  // ---------- stepped main facade: [x0, x1, z, ground z] ----------
  const esc = [[2.6, 3.9, 0.8], [9.0, 11.4, 1.1], [11.4, 14, 1.9], [14, 17, 3.5], [17, 23.6, 5.2]];
  esc.forEach(([x0, x1, z], i) => {
    caja(x0, x1, Y0, RY, z, 7, 'ladrillo', BR);
    techo(x0, x1, z + 0.2, 7, RY + 0.03, 'concreto', GRIS);
    caja(x0, x1, RY, PY, z, z + 0.25, 'ladrillo', BR);
    if (i > 0 && i < 4) caja(x1 - 0.25, x1, RY, PY, z + 0.25, esc[i + 1][2] + 0.25, 'ladrillo', BR);
  });
  caja(2.6, 2.85, RY, PY, 1.05, 7.25, 'ladrillo', BR);
  // blank tower with its small shoulder
  caja(3.9, 8.2, Y0, 21.4, 0.3, 7, 'ladrillo', BRP);
  caja(8.2, 9.0, Y0, 21.4, 0.65, 7, 'ladrillo', BR);
  techo(4.1, 8.8, 0.8, 6.8, 21.43, 'concreto', GRIS);
  // ground floor walls, recessed below
  caja(2.6, 9.2, 0, Y0, 1.7, 7, 'ladrillo', BR);
  caja(9.2, 13.9, 0, Y0, 3.1, 7, 'ladrillo', BR);
  caja(13.9, 17, 0, Y0, 4.9, 7, 'ladrillo', BR);
  caja(17, 23.1, 0, Y0, 6.4, 7, 'ladrillo', BR);
  // soffits
  soffR(2.6, 3.9, 0.8, 1.7); soffR(3.9, 8.2, 0.3, 1.7); soffR(8.2, 9, 0.65, 1.7);
  soffR(9, 11.4, 1.1, 3.1); soffR(11.4, 14, 1.9, 3.1); soffR(14, 17, 3.5, 4.9);
  soff([17, 5.2], [23.6, 5.2], [23.1, 6.4], [17, 6.4]);
  soff([X, 10.4], [X, 33.1], [27.6, 32.6], [27.6, 10.9]);
  soff([0, ZF], [23.6, ZF], [23.1, 37.1], [0, 37.1]);
  // pier beside Torre B
  caja(22.9, 23.6, Y0, 20.7, 4.85, 5.8, 'ladrillo', BRP);
  soffR(22.9, 23.6, 4.85, 5.2);

  // ---------- main facade windows ----------
  for (let f = 0; f < NF; f++) {
    const b = yb(f), y0 = b + 0.85, y1 = b + 2.2;
    win('frente', 2.68, 3.82, y0 - 0.15, y1, 0.8, 1);
    win('izq', 0.88, 2.1, y0 - 0.15, y1, 2.6, 1);
    // little stair windows of the tower
    ventana('frente', 6.2, 6.75, b + 2.25, b + 2.75, 0.3, { vidrio: VOSC, marco: 0x5b4a40, grosor: 0.06 });
    win('frente', 9.25, 11.15, b + 0.5, y1, 1.1, 2);
    pano('frente', 9.28, 11.12, b + 0.86, b + 0.91, 1.03, 'metal', MARCO);
    win('frente', 11.75, 13.65, y0, y1, 1.9, 2);
    win('frente', 14.45, 16.45, y0, y1, 3.5, 2);
    win('frente', 17.5, 19.2, y0, y1, 5.2, 2);
    win('frente', 19.8, 20.7, y0, y1, 5.2, 2);
    win('frente', 21.1, 22.6, y0, y1, 5.2, 2);
    // recessed balconies on the left, above the shop
    win('frente', 0.4, 2.2, b + 0.15, y1, 7, 2, 1, VOSC);
    caja(0.1, 2.6, b - 0.2, b + 0.1, 5.7, 7, 'ladrillo', BR);
    soffR(0.1, 2.6, 5.7, 7, b - 0.21);
    caja(0.1, 2.6, b + 0.1, b + 0.5, 5.7, 5.85, 'ladrillo', BR);
    baranda('frente', 0.1, 2.6, b + 0.5, 5.77, { alto: 0.5, color: NEGRO, cada: 0.2 });
  }
  pano('frente', 4.4, 5.6, Y0 + 0.75, Y0 + 1.25, 0.28, 'liso', 0xc79c86);
  caja(19.45, 19.53, Y0, RY, 5.12, 5.2, 'metal', 0x6e4636);

  // ---------- main street terrace, steps and shops ----------
  caja(0, 17, 0, 1.0, 0, 7, 'ladrillo', 0x7b4a3d);
  techo(0, 17, 0, 5, 1.015, 'concreto', 0x6f625c);
  for (let i = 0; i < 6; i++)
    caja(0, 16.6, i / 6, (i + 1) / 6, -1.5 + 0.25 * i, 0, 'ladrillo', i < 2 ? 0x8a4334 : 0x65483f);
  pasamanos([8, 1.0, 0], [8, 0.17, -1.4]);
  // La Reserva
  caja(0, 2.6, 0, 3.75, 0.6, 7, 'ladrillo', BR);
  techo(0, 2.6, 0.6, 7, 3.77, 'concreto', GRIS);
  ventana('frente', 0.15, 2.4, 1.1, 2.9, 0.6, { vidrio: 0x59646a, marco: 0xe6e6e2, nx: 2, ny: 1 });
  baranda('frente', 0.15, 2.4, 1.03, 0.5, { alto: 0.95, color: 0xe6e6e2, cada: 0.15 });
  inclinado(0.1, 2.5, 2.88, 0.2, 3.05, 0.6, 'metal', 0xdfe2e2);
  caja(0.03, 2.57, 3.08, 3.74, 0.45, 0.6, 'liso', NEGRO);
  aviso('frente', 0.05, 1.7, 3.1, 3.72, 0.43, 'LA RESERVA', { fondo: 0x171717, tinta: 0xf0f0f0 });
  aviso('frente', 1.7, 2.55, 3.1, 3.72, 0.43, 'LICORES', { fondo: 0x171717, tinta: 0xd8b45a });
  // corner store + ferreteria under the tower
  aviso('frente', 2.95, 3.5, 2.2, 2.5, 1.68, 'pepsi', { fondo: 0x1f4fa3, tinta: 0xffffff });
  pano('frente', 3.05, 3.4, 3.0, 3.45, 1.68, 'liso', 0xdedbd2);
  ventana('frente', 3.9, 5.5, 1.02, 3.3, 1.7, { vidrio: VOSC, marco: 0xb9b6ae, nx: 2, ny: 1 });
  caja(5.5, 6.05, 1.0, 2.95, 1.35, 1.7, 'liso', 0x1d3f8f);
  pano('frente', 5.56, 5.99, 1.25, 2.5, 1.34, 'vidrio', 0x35506e);
  ventana('frente', 6.35, 8.25, 1.02, 3.2, 1.7, { vidrio: VOSC, marco: 0x4a4038, nx: 4, ny: 2 });
  aviso('frente', 6.35, 8.25, 3.3, 3.65, 1.66, 'FERRETERIA', { fondo: 0xd8cfae, tinta: 0x2a211c });
  caja(8.5, 9.1, 0, Y0, 1.4, 1.7, 'ladrillo', BR);
  // papeleria
  ventana('frente', 9.6, 13.2, 1.02, 3.0, 3.1, { vidrio: VOSC, marco: 0xa9a9a4, nx: 4, ny: 2 });
  caja(9.5, 13.3, 3.1, 3.72, 2.95, 3.1, 'liso', 0xb9bcbc);
  aviso('frente', 9.5, 13.3, 3.12, 3.7, 2.93, 'PAPELERIA', { fondo: 0xc3c6c6, tinta: 0x2c3a44 });
  caja(13.4, 14.1, 0, Y0, 2.6, 4.9, 'ladrillo', BR);
  ventana('frente', 14.7, 16.2, 1.02, 3.1, 4.9, { vidrio: VOSC, marco: MARCO, nx: 2 });
  caja(16.6, 17.2, 0, Y0, 4.4, 6.4, 'ladrillo', BR);
  ventana('frente', 17.9, 19.2, 1.5, 3.2, 6.4, { vidrio: VOSC, marco: MARCO, nx: 2 });
  ventana('frente', 20.4, 21.4, 1.35, 3.3, 6.4, { vidrio: VOSC, marco: MARCO, nx: 2 });
  // planter
  caja(17, 22.8, 0, 1.3, 4.2, 6.4, 'ladrillo', BR);
  techo(17.2, 22.8, 4.45, 6.4, 1.32, 'liso', VERDE);
  caja(17.3, 22.4, 1.3, 1.6, 4.6, 5.2, 'liso', VERDE2);
  baranda('frente', 17.2, 22.7, 1.3, 5.6, { alto: 0.9, color: NEGRO, cada: 0.3 });

  // ---------- Carrera 11 facade ----------
  const pilar = (z0, z1, h) => {
    caja(X - 0.5, X + 0.35, Y0, h, z0, z1, 'ladrillo', BRP);
    soffR(X, X + 0.35, z0, z1);
  };
  pilar(12.8, 14.6, 20.9);
  pilar(21.6, 22.5, 20.7);
  pilar(31.5, 33.1, 20.7);
  // slim projecting bay with the small windows
  caja(X, X + 0.2, Y0 + 0.65, PY, 26.9, 28.6, 'ladrillo', BR);
  caja(X, X + 0.12, Y0 + 0.45, Y0 + 0.65, 26.95, 28.55, 'ladrillo', BR2);
  for (let f = 0; f < NF; f++) {
    const b = yb(f), y0 = b + 0.85, y1 = b + 2.2;
    win('der', 10.95, 12.05, y0, y1, X, 2);
    pano('der', 12.3, 12.55, b + 0.35, b + 0.6, X + 0.02, 'liso', 0x5d3a2e);
    win('der', 14.95, 16.15, y0, y1, X, 2);
    win('der', 16.65, 17.2, y0 + 0.2, y1, X, 1, 1, VOSC);
    win('der', 17.7, 18.45, y0 - 0.1, y1, X, 2);
    win('der', 18.95, 21.2, y0, y1, X, 3);
    win('der', 22.9, 25.15, y0, y1, X, 3);
    win('der', 25.65, 26.6, y0 - 0.1, y1, X, 2);
    win('der', 27.3, 28.2, y0 + 0.1, y1, X + 0.2, 2);
    win('der', 28.95, 31.1, y0, y1, X, 3);
  }
  for (const z of [12.65, 16.4, 31.3])
    caja(X, X + 0.09, Y0, RY, z, z + 0.09, 'metal', 0x7a4a3a);

  // ground floor of Carrera 11
  for (const [z0, z1] of [[15.2, 15.9], [16.5, 17.2], [19.4, 20.3], [23.2, 24.2], [26.6, 27.6], [32.0, 32.6]])
    caja(27.6, 28.3, 0, Y0, z0, z1, 'ladrillo', BR);
  ventana('der', 11.6, 13.4, 1.5, 3.3, 27.6, { vidrio: VOSC, marco: MARCO, nx: 3 });
  ventana('der', 13.9, 14.8, 1.35, 3.3, 27.6, { vidrio: VOSC, marco: MARCO, nx: 2 });
  const porton = (z0, z1) => {
    pano('der', z0, z1, 0.9, 3.6, 27.63, 'metal', 0x24221f);
    for (let i = 0; i < 9; i++)
      pano('der', z0, z1, 0.98 + i * 0.29, 1.13 + i * 0.29, 27.68, 'metal', 0xb9ad8c);
  };
  porton(17.2, 19.4);
  porton(20.3, 23.2);
  pano('der', 24.2, 26.6, 3.25, 3.8, 27.62, 'liso', 0x1f1b19);
  for (let i = 0; i < 9; i++)
    pano('der', 24.3 + i * 0.26, 24.42 + i * 0.26, 3.25, 3.8, 27.65, 'ladrillo', BR);
  pano('der', 15.95, 16.45, 3.2, 3.7, 27.62, 'liso', 0x1f1b19);
  ventana('der', 28.1, 28.9, 1.35, 3.4, 27.6, { vidrio: VOSC, marco: MARCO, nx: 2 });
  ventana('der', 29.6, 31.7, 1.5, 3.4, 27.6, { vidrio: VOSC, marco: MARCO, nx: 3 });
  // Dejar libre todo el ancho de los dos portones, incluida la rampa del segundo.
  cuad([29.88, 0.02, 17], [29.88, 0.02, 23.2], [27.6, 0.9, 23.2], [27.6, 0.9, 17], 'concreto', 0x97938a);
  cuad([29.87, 0.04, 17.02], [29.87, 0.04, 17.9], [27.62, 0.92, 17.9], [27.62, 0.92, 17.02], 'liso', 0x2c4a9a);
  // planters with brick vents
  for (const [z0, z1] of [[11.2, 17], [23.2, 32.3]]) {
    caja(27.6, 29.8, 0, 1.3, z0, z1, 'ladrillo', BR);
    caja(29.45, 29.88, 1.18, 1.36, z0, z1, 'ladrillo', BRP);
    techo(27.6, 29.45, z0, z1, 1.32, 'liso', VERDE);
    caja(27.75, 28.25, 1.3, 1.75, z0 + 0.4, z1 - 0.6, 'liso', VERDE2);
    baranda('der', z0 + 0.1, z1 - 0.1, 1.3, 28.6, { alto: 0.9, color: NEGRO, cada: 0.3 });
    for (let z = z0 + 0.6; z < z1 - 1; z += 1.5)
      for (let k = 0; k < 4; k++)
        pano('der', z + k * 0.21, z + k * 0.21 + 0.12, 0.4, 0.68, 29.82, 'liso', 0x2a1c17);
  }

  // ---------- Calle 115 facade ----------
  const pilarF = (x0, x1, h) => {
    caja(x0, x1, Y0, h, ZF - 0.5, ZF + 0.35, 'ladrillo', BRP);
    soffR(x0, x1, ZF, ZF + 0.35);
  };
  pilarF(21.9, 23.6, 20.7);
  pilarF(14.9, 15.8, 20.5);
  pilarF(6.0, 6.9, 20.5);
  for (let f = 0; f < NF; f++) {
    const b = yb(f), y0 = b + 0.85, y1 = b + 2.2;
    win('fondo', 21.2, 21.55, y0 - 0.1, y1, ZF, 1, 1, VOSC);
    win('fondo', 19.5, 20.95, y0, y1, ZF, 2);
    win('fondo', 17.4, 18.85, y0, y1, ZF, 2);
    win('fondo', 16.2, 16.9, y0, y1, ZF, 1);
    win('fondo', 11.9, 14.4, b + 0.15, y1, ZF, 3, 1, VOSC);
    if (f > 0) {
      caja(11.6, 14.7, b - 0.2, b + 0.95, ZF, ZF + 0.8, 'ladrillo', BR);
      soffR(11.6, 14.7, ZF, ZF + 0.8, b - 0.21);
    }
    win('fondo', 9.4, 10.9, y0, y1, ZF, 2);
    win('fondo', 7.4, 8.8, y0, y1, ZF, 2);
    win('fondo', 3.6, 5.4, y0, y1, ZF, 2);
    win('fondo', 1.2, 2.7, y0, y1, ZF, 2);
    // party side: a few small service windows only
    if (f > 1) ventana('izq', 20, 20.8, b + 1.1, b + 2, 0, { vidrio: VOSC, marco: MARCO });
  }
  for (const x of [1.2, 4, 9, 12, 16.2, 19.4])
    ventana('fondo', x, x + 1.9, 1.5, 3.3, 37.1, { vidrio: VOSC, marco: MARCO, nx: 3 });
  for (const x of [3.3, 6.2, 11.1, 14.9, 18.4])
    caja(x, x + 0.6, 0, Y0, 37.1, 37.7, 'ladrillo', BR);
  caja(8, 22.8, 0, 1.3, 37.1, 39.3, 'ladrillo', BR);
  techo(8.2, 22.8, 37.1, 39.05, 1.32, 'liso', VERDE);
  caja(8.4, 22.4, 1.3, 1.8, 38.3, 38.85, 'liso', VERDE2);

  // ---------- chamfered corners ----------
  const esquina = (mz, sg, torreA) => {
    // u runs along the chamfer toward Carrera 11, v points outward
    const P = (u, v, y) => [26.2 + S * (u + v), y, mz + sg * S * (v - u)];
    const H = (u, v) => { const p = P(u, v, 0); return [p[0], p[2]]; };
    const N = [S, sg * S];
    const muro = (u0, v0, u1, v1, y0, y1, m, c) =>
      cuad(P(u0, v0, y0), P(u1, v1, y0), P(u1, v1, y1), P(u0, v0, y1), m, c);
    const plano = (pts, y, m, c) => cuad(...pts.map(p => P(p[0], p[1], y)), m, c);

    // walls, roof and soffit
    muro(-3.18, -1.2, 3.18, -1.2, 0, Y0, 'ladrillo', BR);
    muro(-3.68, 0, 3.68, 0, Y0, PY, 'ladrillo', BR);
    plano([[-3.68, 0], [3.68, 0], [0, -3.68], [-1.84, -1.84]], RY + 0.03, 'concreto', GRIS);
    plano([[-3.68, 0], [3.68, 0], [3.18, -1.2], [-3.18, -1.2]], Y0 - 0.01, 'liso', SOF);

    // fascia / canopy
    const dosel = (y0, y1, m, c) => {
      const p = [[-3.68, 0], [-2.4, 1.28], [2.4, 1.28], [3.68, 0]];
      for (let i = 0; i < 3; i++) muro(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], y0, y1, m, c);
      plano(p, y1, m, c);
      plano(p, y0, 'liso', SOF);
    };
    dosel(3.8, 4.7, 'ladrillo', BRP);
    muro(-2.4, 1.295, 2.4, 1.295, 4.58, 4.7, 'ladrillo', BR2);

    // semi-octagonal steps
    const T = 1.15, n = 7;
    for (let k = 0; k < n; k++) {
      const F = 1.5 + 0.2 * k, h = 1.9 + 0.083 * k, e = F + h - 3.4;
      const y1 = T * (n - k) / n, y0 = T * (n - k - 1) / n;
      const cr = torreA ? 0x4d4a4a : (k === n - 1 ? 0x84432f : 0x54403b);
      const ct = torreA ? 0x605d5c : 0x6b5750;
      muro(-h, F, h, F, y0, y1, 'ladrillo', cr);
      plano([[-h, F], [h, F], [h, -1.2], [-h, -1.2]], y1, 'concreto', ct);
      for (const d of [-1, 1]) {
        muro(d * h, F, d * 3.4, e, y0, y1, 'ladrillo', cr);
        muro(d * 3.4, e, d * 3.4, -1.2, y0, y1, 'ladrillo', cr);
        plano([[d * h, F], [d * 3.4, e], [d * 3.4, -1.2], [d * h, -1.2]], y1, 'concreto', ct);
      }
    }

    for (const d of [-1, 1]) {
      // wedge planters flanking the steps
      muro(d * 3.4, 1.7, d * 4.95, 0.14, 0, 1.3, 'ladrillo', BR);
      muro(d * 3.4, 1.7, d * 3.4, -1.42, 0, 1.3, 'ladrillo', BR);
      plano([[d * 3.4, 1.7], [d * 4.95, 0.14], [d * 3.4, -1.42], [d * 3.4, 0.14]], 1.31, 'liso', VERDE);
      pasamanos(P(d * 3.25, 0.15, T), P(d * 3.25, 1.7, 0.17));
      // pairs of round columns
      for (const u of [1.65, 2.15]) {
        const [cx, cz] = H(d * u, 0.8), r = 0.15;
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
          const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
          const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
          cuad([x0, T, z0], [x1, T, z1], [x1, 3.8, z1], [x0, 3.8, z0], 'liso', CREMA);
        }
        caja(cx - 0.2, cx + 0.2, T, T + 0.14, cz - 0.2, cz + 0.2, 'liso', CREMA);
        caja(cx - 0.2, cx + 0.2, 3.64, 3.8, cz - 0.2, cz + 0.2, 'liso', CREMA);
      }
    }

    // entrance gate
    vo(H(-1.15, -1.2), H(1.15, -1.2), N, T, 3.45, torreA ? 12 : 3, torreA ? 2 : 1, VOSC, NEGRO);

    if (!torreA) {
      // two stacked glazed corner bays
      for (const c of [-1.75, 1.75]) {
        muro(c - 1.45, 0, c, 0.8, 4.7, 19.5, 'ladrillo', BR);
        muro(c, 0.8, c + 1.45, 0, 4.7, 19.5, 'ladrillo', BR);
        for (let f = 0; f < NF; f++) {
          const y0 = yb(f) + 0.82, y1 = yb(f) + 2.25;
          vo(H(c - 1.27, 0.1), H(c - 0.03, 0.783), N, y0, y1, 2, 1, VID);
          vo(H(c + 0.03, 0.783), H(c + 1.27, 0.1), N, y0, y1, 2, 1, VID);
          muro(c - 1.27, 0.17, c, 0.87, y0 + 0.36, y0 + 0.41, 'metal', MARCO);
          muro(c, 0.87, c + 1.27, 0.17, y0 + 0.36, y0 + 0.41, 'metal', MARCO);
        }
      }
      dosel(19.5, 19.85, 'concreto', 0xb5aca0);
    } else {
      // tall glazed shaft and the brick prow above it
      const yt = 10.4;
      vo(H(-1.35, 0), H(0, 0.95), N, 4.7, yt, 1, 3, 0x9fb0b8);
      vo(H(0, 0.95), H(1.35, 0), N, 4.7, yt, 1, 3, 0x9fb0b8);
      muro(-1.5, 0, 0, 1.15, yt, 20.6, 'ladrillo', BRP);
      muro(0, 1.15, 1.5, 0, yt, 20.6, 'ladrillo', BRP);
      muro(-1.5, 0, 1.5, 0, PY, 20.6, 'ladrillo', BR);
      plano([[-1.5, 0], [0, 1.15], [1.5, 0], [0, 0]], yt, 'ladrillo', BR2);
      plano([[-1.5, 0], [0, 1.15], [1.5, 0], [0, 0]], 20.6, 'concreto', GRIS);
      muro(-1.5, 0.03, 0, 1.18, yt, yt + 0.35, 'ladrillo', BR2);
      muro(0, 1.18, 1.5, 0.03, yt, yt + 0.35, 'ladrillo', BR2);
      for (const d of [-1, 1]) for (let f = 0; f < NF; f++) {
        const b = yb(f);
        vo(H(d * 1.75, 0), H(d * 3.35, 0), N, f < 2 ? b + 0.82 : b + 0.1, b + 2.2, 2, 1, f < 1 ? VID : VOSC);
        if (f < 2) continue;
        // solid brick balcony, flush with the street facade
        const p = [[1.5, 0], [1.9, 0.95], [2.73, 0.95], [3.68, 0]].map(q => [d * q[0], q[1]]);
        for (let i = 0; i < 3; i++)
          muro(p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], b - 0.25, b + 0.9, 'ladrillo', BR);
        plano(p, b - 0.25, 'liso', SOF);
        plano(p, b + 0.05, 'concreto', GRIS);
      }
    }
  };
  esquina(7.8, -1, false);
  esquina(35.7, 1, true);

  // Los dos letreros siguen la cara diagonal de cada dosel en la ficha del predio.

  // ---------- roof ----------
  caja(9, 14, RY, 21.9, 14, 19, 'ladrillo', BR);
  techo(9.1, 13.9, 14.1, 18.9, 21.92, 'concreto', GRIS);
  caja(17, 21.5, RY, 21.7, 27, 31.5, 'ladrillo', BR);
  techo(17.1, 21.4, 27.1, 31.4, 21.72, 'concreto', GRIS);
  pano('der', 28, 28.9, RY + 0.05, 21.3, 21.52, 'metal', 0x55524e);
  for (const [x, z] of [[25.5, 21.6], [26.1, 22.2], [25.6, 22.8]]) {
    caja(x - 0.04, x + 0.04, RY, 22.9, z - 0.04, z + 0.04, 'metal', 0x9a9c9c);
    caja(x - 0.12, x + 0.12, 21.3, 22.5, z - 0.1, z + 0.1, 'metal', 0xc9cbca);
  }
}
