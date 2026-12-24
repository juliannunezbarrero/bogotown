export const medidas = { ancho: 12, fondo: 9.8, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a3a1, GRIS2 = 0x969695, JUNTA = 0x5c5d5e, PIEDRA = 0x3b3b3c, PIEDRA2 = 0x4a4a4b;
  const NEGRO = 0x242527, BLANCO = 0xe9e9e5, VID = 0x6d7b7e;
  const K = 0.15;            // the main facade is oblique: z = K * x
  const B = 9.7;             // back wall
  const Y1 = 3.2, YF = 9.2, YW = 8.8;
  const XW = 0.8;            // set-back wing on the left side
  const xr = z => 12 - 0.025 * (z - 1.8);

  // vertical prism over a four-point plan
  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  // piece parallel to the oblique front; i0 and i1 are inward distances
  function fr(x0, x1, y0, y1, i0, i1, mat, col){
    prisma([[x0, K * x0 + i0], [x1, K * x1 + i0], [x1, K * x1 + i1], [x0, K * x0 + i1]], y0, y1, mat, col);
  }
  const F = (s, y, d) => [s, y, K * s - d];
  const L = (s, y, d) => [XW - d, y, B - s];
  function plano(P, s0, s1, y0, y1, d, mat, col){
    cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), mat, col);
  }

  // ---------- Upper volumes ----------
  prisma([[0, 0], [12, 1.8], [xr(3), 3], [0, 3]], Y1, 8.6, 'liso', GRIS);
  prisma([[XW, 3], [xr(3), 3], [xr(B), B], [XW, B]], Y1, 8.3, 'liso', GRIS2);
  // front block parapets
  prisma([[0, 0], [12, 1.8], [11.99, 2.0], [0, 0.2]], 8.6, YF, 'liso', GRIS);
  prisma([[0, 0.2], [0.2, 0.23], [0.2, 3], [0, 3]], 8.6, YF, 'liso', GRIS);
  caja(0.2, xr(3), 8.3, YF, 2.82, 3, 'liso', GRIS);
  prisma([[11.79, 1.97], [11.99, 2.0], [xr(2.82), 2.82], [11.77, 2.82]], 8.6, YF, 'liso', GRIS);
  // wing parapets
  caja(XW, XW + 0.2, 8.3, YW, 3, B, 'liso', GRIS2);
  caja(XW + 0.2, xr(B), 8.3, YW, B - 0.2, B, 'liso', GRIS2);
  prisma([[xr(3) - 0.2, 3], [xr(3), 3], [xr(B - 0.2), B - 0.2], [xr(B) - 0.2, B - 0.2]], 8.3, YW, 'liso', GRIS2);
  // roof finish and equipment
  techo(XW + 0.2, 11.6, 3, B - 0.2, 8.31, 'concreto', 0x77756f);
  caja(3, 4.6, 8.3, 8.75, 5, 6.6, 'metal', 0xb4b6b6);
  caja(7.2, 8.4, 8.3, 9.1, 5.4, 6.4, 'metal', 0xa9acad);
  caja(9.2, 10.2, 8.3, 8.95, 7, 8, 'metal', 0xb4b6b6);

  // cladding joints
  for (let i = 1; i < 5; i++){
    const y = Y1 + 1.2 * i;
    plano(F, 0, 12, y - 0.018, y + 0.018, 0.012, 'liso', JUNTA);
    cuad([-0.01, y - 0.018, 0], [-0.01, y - 0.018, 3], [-0.01, y + 0.018, 3], [-0.01, y + 0.018, 0], 'liso', JUNTA);
    const w = Y1 + 1.12 * i;
    pano('izq', 3, B, w - 0.018, w + 0.018, XW - 0.01, 'liso', JUNTA);
    pano('fondo', XW, 11.8, w - 0.018, w + 0.018, B + 0.01, 'liso', JUNTA);
  }

  // ---------- Ground floor ----------
  prisma([[0.4, 0.46], [11.98, 2.2], [xr(3), 3], [0.4, 3]], 0, Y1, 'liso', PIEDRA);
  prisma([[0.9, 3], [xr(3), 3], [xr(B), B], [0.9, B]], 0, Y1, 'concreto', PIEDRA);
  // stone corner, columns, plinth and lintel on the front
  fr(0.08, 2.2, 0, Y1, 0.08, 0.45, 'concreto', PIEDRA);
  const bahias = [[2.2, 4.2], [4.6, 7.0], [7.4, 11.4]];
  [[4.2, 4.6], [7.0, 7.4], [11.4, 11.98]].forEach(c => {
    fr(c[0], c[1], 0, Y1, 0.08, 0.41, 'concreto', PIEDRA);
    const m = (c[0] + c[1]) / 2;
    fr(m - 0.06, m + 0.06, 2.15, 2.33, -0.01, 0.09, 'metal', NEGRO);
  });
  bahias.forEach(b => {
    const x0 = b[0], x1 = b[1];
    fr(x0, x1, 0, 0.14, 0.1, 0.41, 'concreto', PIEDRA);
    fr(x0, x1, 0.14, 0.3, 0.12, 0.41, 'liso', BLANCO);
    fr(x0, x1, 3.08, Y1, 0.12, 0.41, 'liso', NEGRO);
    fr(x0, x1, 2.98, 3.08, 0.24, 0.41, 'liso', BLANCO);
    fr(x0, x0 + 0.08, 0.3, 2.98, 0.24, 0.41, 'liso', BLANCO);
    fr(x1 - 0.24, x1, 0.3, 2.98, 0.2, 0.41, 'liso', BLANCO);
    // cuad vertices ordered so the pane faces the street
    cuad(F(x1 - 0.24, 0.3, -0.35), F(x0 + 0.08, 0.3, -0.35), F(x0 + 0.08, 2.98, -0.35), F(x1 - 0.24, 2.98, -0.35), 'vidrio', VID);
  });
  // stone courses on the corner
  for (let i = 1; i < 8; i++){
    plano(F, 0.08, 2.2, i * 0.4 - 0.008, i * 0.4 + 0.008, -0.07, 'liso', i % 2 ? 0x2c2c2d : PIEDRA2);
    pano('izq', 5.0, B, i * 0.4 - 0.008, i * 0.4 + 0.008, 0.89, 'liso', i % 2 ? 0x2c2c2d : PIEDRA2);
  }
  // left side: shop windows below the projecting block
  caja(0.08, 0.41, 0, Y1, 1.4, 1.68, 'concreto', PIEDRA);
  caja(0.08, 0.91, 0, Y1, 2.62, 3, 'concreto', PIEDRA);
  [[0.52, 1.4], [1.68, 2.62]].forEach(v => {
    caja(0.1, 0.41, 0, 0.16, v[0], v[1], 'concreto', PIEDRA);
    caja(0.14, 0.41, 0.16, 0.28, v[0], v[1], 'liso', BLANCO);
    caja(0.12, 0.41, 3.08, Y1, v[0], v[1], 'liso', NEGRO);
    ventana('izq', v[0], v[1], 0.28, 3.08, 0.4, {vidrio: VID, marco: BLANCO, grosor: 0.09});
  });
  // side entrance with its canopy
  ventana('izq', 3.1, 4.7, 0.05, 2.8, 0.9, {vidrio: 0x56646a, marco: NEGRO, grosor: 0.09, nx: 2});
  caja(0.5, 0.91, 2.82, 3.14, 3.0, 5.0, 'metal', 0x77797b);
  caja(0.82, 0.91, 0, 2.82, 4.75, 4.95, 'metal', NEGRO);
  // plausible service openings at the back
  ventana('fondo', 2.2, 3.4, 5.9, 6.7, B, {vidrio: VID, marco: 0x55585a, nx: 2});
  ventana('fondo', 8.4, 9.6, 5.9, 6.7, B, {vidrio: VID, marco: 0x55585a, nx: 2});
  pano('fondo', 5.2, 6.2, 0, 2.2, B + 0.015, 'metal', 0x55585a);

  // ---------- Stroke lettering ----------
  const O = [[0.25, 0], [0.75, 0], [1, 0.22], [1, 0.78], [0.75, 1], [0.25, 1], [0, 0.78], [0, 0.22], [0.25, 0]];
  const R = [[0, 0], [0, 1], [0.8, 1], [1, 0.85], [1, 0.62], [0.8, 0.48], [0, 0.48]];
  const N = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const E = [[1, 0], [0, 0], [0, 1], [1, 1]];
  const S = [[0, 0.05], [0.8, 0], [1, 0.25], [0.8, 0.48], [0.2, 0.55], [0, 0.78], [0.2, 1], [1, 0.95]];
  const letras = {
    A: [[[0, 0], [0.5, 1], [1, 0]], [[0.2, 0.32], [0.8, 0.32]]],
    a: [[[0, 0], [0.5, 1], [1, 0]]],
    B: [R, [[0.8, 0.48], [1, 0.33], [1, 0.14], [0.8, 0], [0, 0]]],
    C: [[[1, 0], [0.25, 0], [0, 0.22], [0, 0.78], [0.25, 1], [1, 1]]],
    D: [[[0, 0], [0, 1], [0.7, 1], [1, 0.75], [1, 0.25], [0.7, 0], [0, 0]]],
    d: [[[0, 1], [0.7, 1], [1, 0.75], [1, 0.25], [0.7, 0], [0.15, 0]], [[0.3, 0.78], [0.3, 0.2]]],
    E: [E, [[0, 0.5], [0.85, 0.5]]],
    F: [[[0, 0], [0, 1], [1, 1]], [[0, 0.5], [0.85, 0.5]]],
    G: [[[1, 1], [0.25, 1], [0, 0.78], [0, 0.22], [0.25, 0], [1, 0], [1, 0.48], [0.55, 0.48]]],
    H: [[[0, 0], [0, 1]], [[1, 0], [1, 1]], [[0, 0.5], [1, 0.5]]],
    I: [[[0.5, 0], [0.5, 1]]],
    J: [[[1, 1], [1, 0.2], [0.75, 0], [0.25, 0], [0, 0.2]]],
    L: [[[0, 1], [0, 0], [1, 0]]],
    M: [[[0, 0], [0, 1], [0.5, 0.35], [1, 1], [1, 0]]],
    N: [N],
    O: [O],
    P: [R],
    Q: [O, [[0.6, 0.25], [1, 0]]],
    R: [R, [[0.55, 0.48], [1, 0]]],
    S: [S],
    T: [[[0.5, 0], [0.5, 1]], [[0, 1], [1, 1]]],
    U: [[[0, 1], [0, 0.22], [0.25, 0], [0.75, 0], [1, 0.22], [1, 1]]],
    V: [[[0, 1], [0.5, 0], [1, 1]]],
    Z: [[[0, 1], [1, 1], [0, 0], [1, 0]]],
    '\u00d1': [N, [[0.2, 1.3], [0.8, 1.3]]],
    '\u00c9': [E, [[0, 0.5], [0.85, 0.5]], [[0.4, 1.22], [0.7, 1.4]]],
    '?': [[[0, 0.85], [0.25, 1], [0.8, 1], [1, 0.78], [0.5, 0.45], [0.5, 0.28]], [[0.5, 0.06], [0.5, 0]]],
    '\u00bf': [[[1, 0.15], [0.75, 0], [0.2, 0], [0, 0.22], [0.5, 0.55], [0.5, 0.72]], [[0.5, 0.94], [0.5, 1]]],
    '-': [[[0.2, 0.45], [0.8, 0.45]]]
  };
  // d0 = back, d1 = front; volumetric when they differ
  function texto(P, t, s0, s1, y0, y1, g, col, d0, d1){
    const w = (s1 - s0) / t.length, h = g / 2;
    for (let i = 0; i < t.length; i++){
      const trazos = letras[t[i]];
      if (!trazos) continue;
      const a0 = s0 + i * w + w * 0.09 + h, lw = w * 0.82 - g, lh = y1 - y0 - g;
      trazos.forEach(tr => {
        for (let k = 0; k + 1 < tr.length; k++){
          let ax = a0 + tr[k][0] * lw, ay = y0 + h + tr[k][1] * lh;
          let bx = a0 + tr[k + 1][0] * lw, by = y0 + h + tr[k + 1][1] * lh;
          const len = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const ux = (bx - ax) / len * h, uy = (by - ay) / len * h;
          ax -= ux * 0.7; ay -= uy * 0.7; bx += ux * 0.7; by += uy * 0.7;
          const q = [[ax + uy, ay - ux], [bx + uy, by - ux], [bx - uy, by + ux], [ax - uy, ay + ux]];
          cuad(P(q[0][0], q[0][1], d1), P(q[1][0], q[1][1], d1), P(q[2][0], q[2][1], d1), P(q[3][0], q[3][1], d1), 'liso', col);
          if (d1 - d0 > 0.03){
            for (let m = 0; m < 4; m++){
              const u = q[m], v = q[(m + 1) % 4];
              cuad(P(u[0], u[1], d0), P(v[0], v[1], d0), P(v[0], v[1], d1), P(u[0], u[1], d1), 'liso', 0xc9cac9);
            }
          }
        }
      });
    }
  }
  // dimensional logos: main facade and left wing
  texto(F, 'dECORCERaMICa', 4.85, 11.8, 5.55, 6.8, 0.13, 0xf3f3f1, 0, 0.16);
  texto(L, 'dECORCERaMICa', 1.1, 5.9, 5.6, 6.45, 0.09, 0xf3f3f1, 0, 0.13);

  // ---------- Giant corner billboard ----------
  const S0 = 0.6, SW = 3.6, YT = 9.45, SH = 6.3, D = 0.3;
  fr(S0, S0 + SW, YT - SH, YT, -D, 0.02, 'metal', 0x2d2f32);
  for (let i = 0; i < 9; i++){
    const y = YT - SH + 0.3 + i * 0.7;
    cuad([S0 - 0.01, y, K * S0 - D], [S0 - 0.01, y, K * S0], [S0 - 0.01, y + 0.05, K * S0], [S0 - 0.01, y + 0.05, K * S0 - D], 'metal', 0x73767a);
  }
  const pt = (u, v, n) => F(S0 + SW * u, YT - SH * v, D + 0.008 * n);
  const poli = (a, b, c, d, n, col) => cuad(pt(a[0], a[1], n), pt(b[0], b[1], n), pt(c[0], c[1], n), pt(d[0], d[1], n), 'liso', col);
  const rect = (u0, u1, v0, v1, n, col) => poli([u0, v1], [u1, v1], [u1, v0], [u0, v0], n, col);
  // upper picture: grey gradient and man with hat
  const grad = [0x55585c, 0x66696c, 0x7b7d7f, 0x919293, 0xa8a8a7, 0xb9b8b6];
  for (let i = 0; i < 6; i++) rect(i / 6, (i + 1) / 6, 0, 0.23, 1, grad[i]);
  poli([0.70, 0.23], [0.99, 0.23], [0.94, 0.125], [0.76, 0.125], 2, 0x5b2028);
  poli([0.81, 0.23], [0.89, 0.23], [0.88, 0.122], [0.81, 0.122], 3, 0xe6e1da);
  rect(0.80, 0.89, 0.062, 0.122, 4, 0xa87355);
  rect(0.80, 0.89, 0.10, 0.122, 5, 0x35251f);
  rect(0.73, 0.96, 0.053, 0.065, 5, 0xb9794f);
  rect(0.79, 0.90, 0.025, 0.055, 5, 0xc4865a);
  // lower picture: bathroom
  rect(0, 1, 0.23, 1, 1, 0x4b4e53);
  rect(0.58, 1, 0.23, 0.72, 2, 0x85847f);
  rect(0.58, 0.7, 0.23, 0.72, 3, 0x686966);
  poli([0.22, 1], [1, 1], [1, 0.72], [0.66, 0.68], 3, 0x77433a);
  poli([0.42, 0.96], [0.80, 1], [1, 0.84], [0.70, 0.80], 4, 0x86503f);
  poli([0.42, 0.90], [0.62, 0.90], [0.72, 0.57], [0.36, 0.57], 5, 0x777a7e);
  rect(0.35, 0.73, 0.56, 0.575, 6, 0xa7a9aa);
  rect(0.70, 1, 0.50, 0.63, 4, 0xd9d8d3);
  for (let i = 1; i < 5; i++) rect(0.70, 1, 0.50 + i * 0.026, 0.503 + i * 0.026, 5, 0x9d9c98);
  rect(0.68, 1, 0.485, 0.50, 5, 0xf0efeb);
  poli([0.76, 0.45], [0.92, 0.45], [0.97, 0.38], [0.71, 0.38], 4, 0xc6c9c9);
  poli([0.71, 0.38], [0.97, 0.38], [0.92, 0.31], [0.76, 0.31], 4, 0xc6c9c9);
  poli([0.78, 0.44], [0.90, 0.44], [0.94, 0.38], [0.74, 0.38], 5, 0x666c6e);
  poli([0.74, 0.38], [0.94, 0.38], [0.90, 0.32], [0.78, 0.32], 5, 0x666c6e);
  rect(0, 1, 0.23, 0.236, 6, 0xf0f0ee);
  // billboard lettering
  const linea = (t, u0, u1, v0, v1, g) =>
    texto(F, t, S0 + SW * u0, S0 + SW * u1, YT - SH * v1, YT - SH * v0, g, 0xf6f6f4, D + 0.06, D + 0.06);
  linea('\u00bfTU HOGAR', 0.04, 0.56, 0.062, 0.094, 0.04);
  linea('REFLEJA', 0.04, 0.70, 0.102, 0.158, 0.09);
  linea('QUI\u00c9N ERES?', 0.04, 0.68, 0.174, 0.206, 0.04);
  linea('HAZ QUE TU ESPACIO', 0.04, 0.92, 0.355, 0.385, 0.036);
  linea('LLEVE', 0.03, 0.80, 0.40, 0.50, 0.17);
  linea('TU', 0.03, 0.36, 0.52, 0.62, 0.17);
  linea('NOM', 0.03, 0.64, 0.64, 0.745, 0.17);
  linea('BRE', 0.03, 0.56, 0.765, 0.868, 0.17);
  linea('PISOS - PAREDES - BA\u00d1OS', 0.03, 0.97, 0.932, 0.962, 0.034);
}
