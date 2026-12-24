export const medidas = { ancho: 65, fondo: 35, alto: 10 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb3b1b5, PIL = 0xa3a2aa, JUNTA = 0x8d8b93, OSC = 0x45434f, AZUL = 0x2446a8,
        MARINO = 0x2a2a5e, NAR = 0xf0703a, VID = 0x3c444e, MARCO = 0x3a3a40, BLANCO = 0xf0f0f2, ROJO = 0xa8323a;
  const F = 5.55;   // front plane of the upper fascia
  const W = 6.0;    // recessed plane of the glazing
  const H = 9.4;    // parapet height
  const R = 9.1;    // roof height

  // ---------- main volumes ----------
  caja(1.4, 57.4, 0, R, W, 34.9, 'concreto', GRIS);
  caja(57.4, 64.2, 0, R, 11.7, 34.9, 'concreto', GRIS);
  techo(1.7, 57.4, 6.3, 34.6, R + 0.02, 'metal', 0x9b9da0);
  techo(57.4, 63.9, 11.7, 34.6, R + 0.02, 'metal', 0x9b9da0);
  // parapets
  caja(1.4, 1.65, R, H, W, 34.9, 'concreto', GRIS);
  caja(63.95, 64.2, R, H, 11.7, 34.9, 'concreto', GRIS);
  caja(1.4, 64.2, R, H, 34.65, 34.9, 'concreto', GRIS);

  // ---------- left projecting volume (white / red / grey) ----------
  caja(0.25, 6.2, 0, 8.2, 0.2, 6.1, 'liso', 0xe2e2e6);
  caja(0.22, 6.23, 6.7, 8.25, 0.15, 6.05, 'concreto', 0xa09fa8);
  caja(0.23, 6.22, 5.0, 5.75, 0.16, 6.05, 'liso', ROJO);
  caja(2.0, 2.45, 0, 5.0, 0.15, 0.25, 'liso', ROJO);
  caja(0.23, 6.22, 0, 0.4, 0.16, 6.05, 'concreto', 0x85858c);
  caja(2.6, 3.7, 6.95, 8.0, 0.11, 0.2, 'liso', ROJO);
  pano('frente', 2.8, 3.5, 7.15, 7.8, 0.1, 'liso', BLANCO);
  ventana('frente', 2.8, 5.8, 0.4, 2.9, 0.2, {vidrio: VID, marco: MARCO, nx: 3});
  aviso('der', 1.2, 2.7, 3.0, 4.5, 6.25, 'P', {fondo: 0x2d49a0, tinta: 0xffffff});

  // ---------- main facade: fascia, piers ----------
  caja(6.2, 8.7, 0, H, F, 6.3, 'concreto', GRIS);
  caja(8.7, 55.0, 6.25, H, F, 6.3, 'concreto', GRIS);
  caja(55.0, 57.32, 0, H, F, 6.3, 'concreto', GRIS);
  caja(8.7, 55.0, 0, 0.15, 5.7, 6.05, 'concreto', 0x7e7d84);
  for (let i = 1; i < 29; i++) {
    const x = 6.3 + i * 1.75;
    const y0 = (x < 8.7 || x > 55) ? 0.1 : 6.25;
    pano('frente', x - 0.02, x + 0.02, y0, H, F - 0.012, 'liso', JUNTA);
  }
  pano('frente', 6.3, 57.2, 8.68, 8.72, F - 0.012, 'liso', JUNTA);
  pano('frente', 8.7, 55, 6.25, 6.32, F - 0.013, 'liso', 0x77757e);
  // small floodlights on the parapet
  for (const x of [9.2, 23.9, 38.5, 53.6]) caja(x, x + 0.4, H, H + 0.16, F, F + 0.4, 'metal', 0x6d6d72);

  // sign bands
  caja(8.7, 20.6, 3.0, 4.65, F - 0.03, 6.1, 'liso', 0x77747f);
  caja(20.6, 46.0, 3.0, 4.65, 5.4, 6.1, 'liso', AZUL);
  caja(46.0, 55.2, 3.0, 4.65, 5.38, 6.1, 'liso', MARINO);
  for (let x = 23.1; x < 46; x += 2.54) pano('frente', x - 0.012, x + 0.012, 3.0, 4.65, 5.392, 'liso', 0x1d3a90);
  aviso('frente', 26.0, 33.2, 3.12, 4.53, 5.38, 'CENTRO', {fondo: AZUL, tinta: 0xe9a13a});
  aviso('frente', 33.4, 41.2, 3.12, 4.53, 5.38, 'corona', {fondo: AZUL, tinta: 0xffffff});

  // upper ribbon windows [x0, x1, divisions]
  const altas = [[8.8, 20.5, 7], [22.05, 24.9, 2], [25.3, 28.5, 2], [29.4, 34.3, 3],
                 [34.5, 38.4, 2], [38.6, 42.4, 2], [42.6, 46.4, 2], [46.6, 50.7, 2], [50.9, 54.9, 2]];
  altas.forEach(([a, b, n], i) => {
    ventana('frente', a, b, 4.68, 6.22, W, {vidrio: VID, marco: MARCO, nx: n});
    pano('frente', a + 0.07, b - 0.07, 5.98, 6.02, W - 0.05, 'metal', MARCO);
    if (i < altas.length - 1) caja(b, altas[i + 1][0], 4.6, 6.3, F + 0.06, 6.1, 'liso', GRIS);
  });

  // ground-floor shopfronts
  const bajas = [[8.9, 13.2, 3], [13.8, 18.0, 3], [18.5, 20.6, 2], [20.9, 25.1, 3], [25.6, 29.4, 3],
                 [29.9, 34.1, 4], [34.5, 38.3, 3], [38.7, 42.4, 3], [42.8, 46.1, 3], [46.4, 50.6, 3], [50.8, 54.8, 3]];
  bajas.forEach(([a, b, n], i) => {
    ventana('frente', a, b, 0.15, 3.0, W, {vidrio: VID, marco: 0x55555c, nx: n});
    if (i < bajas.length - 1) caja(b, bajas[i + 1][0], 0, 3.05, 5.68, 6.1, 'liso', PIL);
  });
  // Corona displays
  caja(21.6, 24.7, 0.3, 2.7, 5.91, 6.0, 'liso', 0x2d4fae);
  pano('frente', 22.0, 24.2, 1.7, 2.5, 5.9, 'liso', 0x4f86c4);
  pano('frente', 22.3, 23.3, 1.85, 2.35, 5.89, 'liso', 0xe0a040);
  rejilla(21.7, 24.6, 0.35, 1.55, 6, 3, (a, b, c, d) => {
    pano('frente', a, b, c, d, 5.89, 'liso', 0xd5dbe6);
    pano('frente', a, b, c + 0.08, c + 0.2, 5.88, 'liso', 0x3565b8);
  }, {margenX: 0.05, margenY: 0.05});
  rejilla(25.9, 29.1, 0.3, 1.7, 7, 3, (a, b, c, d) => {
    caja(a, b, c, d, 5.9, 6.0, 'liso', 0xd5dbe6);
    pano('frente', a, b, c + 0.1, c + 0.24, 5.89, 'liso', 0x3565b8);
  }, {margenX: 0.05, margenY: 0.04});
  // yellow entrance arch
  caja(30.1, 30.65, 0, 2.6, 5.62, 6.0, 'liso', 0xe2b02c);
  caja(32.4, 32.95, 0, 2.6, 5.62, 6.0, 'liso', 0xe2b02c);
  caja(30.4, 32.65, 2.3, 2.9, 5.62, 6.0, 'liso', 0xe2b02c);
  aviso('frente', 30.8, 32.25, 2.38, 2.82, 5.6, 'GRIVAL', {fondo: 0xe2b02c, tinta: 0x23488f});
  caja(33.1, 34.0, 0.4, 1.4, 5.85, 6.0, 'liso', 0xe8cf3a);
  pano('frente', 34.18, 34.44, 1.6, 2.2, 5.66, 'liso', 0x2c66c8);

  // Sonria posters
  caja(46.5, 50.5, 0.25, 2.95, 5.91, 6.0, 'liso', MARINO);
  aviso('frente', 46.7, 49.2, 2.45, 2.88, 5.89, 'Agenda tu cita', {fondo: MARINO, tinta: 0xffffff});
  aviso('frente', 46.7, 49.2, 2.08, 2.42, 5.89, 'por el mismo día', {fondo: MARINO, tinta: 0xffffff});
  aviso('frente', 46.7, 47.7, 1.2, 1.85, 5.89, '*262', {fondo: 0xe8e8f0, tinta: NAR});
  pano('frente', 47.95, 49.05, 0.85, 1.9, 5.89, 'liso', 0xffffff);
  rejilla(48.02, 48.98, 0.92, 1.83, 7, 7, (a, b, c, d, i, j) => {
    if ((i * 3 + j * 5 + i * j) % 3 !== 1) pano('frente', a, b, c, d, 5.88, 'liso', 0x23234a);
  });
  // smiling woman on the poster, simplified
  pano('frente', 49.45, 50.35, 0.9, 2.65, 5.895, 'liso', 0x4a3029);
  pano('frente', 49.65, 50.15, 1.6, 2.45, 5.885, 'liso', 0xd9a184);
  pano('frente', 49.4, 50.45, 0.28, 1.4, 5.88, 'liso', 0xdfe6f2);
  caja(50.9, 54.7, 0.25, 2.95, 5.91, 6.0, 'liso', 0xe0643c);
  aviso('frente', 51.2, 54.2, 2.4, 2.88, 5.89, 'VALORACIÓN', {fondo: 0xe0643c, tinta: 0xffffff});
  aviso('frente', 51.2, 54.2, 1.85, 2.35, 5.89, 'SIN COSTO', {fondo: 0xf0d9d0, tinta: 0xe0643c});
  rejilla(52.2, 54.5, 0.5, 1.7, 2, 3, (a, b, c, d) =>
    pano('frente', a, b, c, d, 5.89, 'liso', MARINO), {margenX: 0.08, margenY: 0.08});

  // ---------- oblique corner portal ----------
  const L = 6.243, ux = 5.3 / L, uz = 3.3 / L, nx = uz, nz = -ux;
  const Q = (s, y, d) => [57.6 + s * ux + d * nx, y, 5.1 + s * uz + d * nz];
  const plano = (s0, s1, y0, y1, d, m, c) => cuad(Q(s0, y0, d), Q(s1, y0, d), Q(s1, y1, d), Q(s0, y1, d), m, c);
  const bloque = (s0, s1, y0, y1, d0, d1, m, c) => {
    plano(s0, s1, y0, y1, d1, m, c);
    plano(s0, s1, y0, y1, d0, m, c);
    for (const s of [s0, s1]) cuad(Q(s, y0, d0), Q(s, y0, d1), Q(s, y1, d1), Q(s, y1, d0), m, c);
    for (const y of [y0, y1]) cuad(Q(s0, y, d0), Q(s1, y, d0), Q(s1, y, d1), Q(s0, y, d1), m, c);
  };
  bloque(0, 0.8, 0, 10, -1.2, 0, 'liso', OSC);
  bloque(5.6, L, 0, 10, -1.2, 0, 'liso', OSC);
  bloque(0.8, 5.6, 9.25, 10, -1.2, 0, 'liso', OSC);
  bloque(0.8, 5.6, 5.1, 9.25, -1.2, -0.45, 'concreto', 0xc3c0c0);
  for (const s of [2.0, 3.2, 4.4]) {
    plano(s - 0.015, s + 0.015, 5.15, 9.25, -0.435, 'liso', 0xa5a2a5);
    bloque(s - 0.1, s + 0.1, 9.17, 9.25, -0.3, -0.1, 'liso', 0xf4f0e4);
  }
  bloque(0.8, 5.6, 3.5, 5.1, -1.2, -0.22, 'liso', 0x77767e);
  for (let s = 0.95; s < 5.6; s += 0.24) plano(s - 0.012, s + 0.012, 3.5, 5.1, -0.21, 'liso', 0x65646c);
  // glazed entrance
  plano(0.8, 5.6, 0, 3.5, -1.0, 'vidrio', VID);
  plano(0.8, 5.6, 0, 3.5, -1.2, 'liso', 0x55555c);
  for (const s of [0.84, 2.0, 3.2, 4.4, 5.56]) bloque(s - 0.04, s + 0.04, 0, 3.5, -1.05, -0.92, 'metal', MARCO);
  bloque(0.8, 5.6, 2.55, 2.63, -1.05, -0.92, 'metal', MARCO);
  bloque(0.8, 5.6, 0, 0.1, -1.05, -0.92, 'metal', MARCO);
  bloque(3.08, 3.13, 0.9, 1.5, -1.0, -0.86, 'metal', 0xc8c8cc);
  bloque(3.27, 3.32, 0.9, 1.5, -1.0, -0.86, 'metal', 0xc8c8cc);
  // volume behind the portal
  const A = Q(0, 0, -1.2), B = Q(L, 0, -1.2);
  cuad([A[0], R, A[2]], [B[0], R, B[2]], [62.0, R, 9.6], [57.3, R, 9.6], 'metal', 0x9b9da0);
  cuad([57.3, R, 9.6], [62.0, R, 9.6], [64.2, R, 11.75], [57.3, R, 11.75], 'metal', 0x9b9da0);
  cuad([B[0], 0, B[2]], [62.0, 0, 9.6], [62.0, H, 9.6], [B[0], H, B[2]], 'concreto', GRIS);
  cuad([62.0, 0, 9.6], [64.2, 0, 11.7], [64.2, H, 11.7], [62.0, H, 9.6], 'concreto', GRIS);

  // ---------- Sonria lettering and smile, drawn with strokes ----------
  const trazo = (M, pts, w, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [a0, b0] = pts[i], [a1, b1] = pts[i + 1];
      const dx = a1 - a0, dy = b1 - b0, l = Math.sqrt(dx * dx + dy * dy);
      const ex = dx / l * w * 0.2, ey = dy / l * w * 0.2;
      const px = -dy / l * w / 2, py = dx / l * w / 2;
      cuad(M(a0 - ex + px, b0 - ey + py), M(a0 - ex - px, b0 - ey - py),
           M(a1 + ex - px, b1 + ey - py), M(a1 + ex + px, b1 + ey + py), 'liso', c);
    }
  };
  const aro = (cx) => {
    const p = [];
    for (let i = 0; i <= 10; i++) p.push([cx + 0.22 * Math.cos(i * Math.PI / 5), 0.3 + 0.24 * Math.sin(i * Math.PI / 5)]);
    return p;
  };
  const LETRAS = [
    [[0.5, 0.78], [0.38, 0.88], [0.18, 0.88], [0.07, 0.76], [0.09, 0.6], [0.24, 0.5], [0.4, 0.42], [0.5, 0.3], [0.45, 0.13], [0.3, 0.06], [0.14, 0.07], [0.04, 0.18]],
    aro(0.92),
    [[1.33, 0.02], [1.33, 0.56]],
    [[1.33, 0.4], [1.44, 0.52], [1.58, 0.53], [1.69, 0.42], [1.7, 0.02]],
    [[1.95, 0.02], [1.95, 0.56]],
    [[1.95, 0.38], [2.05, 0.51], [2.2, 0.54]],
    [[2.4, 0.02], [2.4, 0.56]],
    [[2.36, 0.7], [2.5, 0.88]],
    aro(2.84),
    [[3.06, 0.02], [3.06, 0.56]]
  ];
  const sonria = (P, a, y, k, c) => {
    const M = (u, v) => P(a + u * k, y + v * k);
    LETRAS.forEach(t => trazo(M, t, 0.145, c));
  };
  const sonrisa = (P, P2, a, y, w, h) => {
    // orange speech bubble, rounded at the bottom, with a dark smile
    const f = [[0, 1], [0.03, 0.62], [0.13, 0.38], [0.3, 0.22]];
    for (let i = 0; i < 3; i++) {
      const [e0, v0] = f[i], [e1, v1] = f[i + 1];
      cuad(P(a + e0 * w, y + v0 * h), P(a + (1 - e0) * w, y + v0 * h),
           P(a + (1 - e1) * w, y + v1 * h), P(a + e1 * w, y + v1 * h), 'liso', NAR);
    }
    cuad(P(a + 0.16 * w, y + 0.4 * h), P(a + 0.45 * w, y + 0.24 * h),
         P(a + 0.22 * w, y + 0.02 * h), P(a + 0.17 * w, y + 0.02 * h), 'liso', NAR);
    const p = [];
    for (let i = 0; i <= 8; i++) {
      const t = Math.PI * (1.08 + 0.84 * i / 8);
      p.push([a + w * (0.5 + 0.33 * Math.cos(t)), y + h * (0.8 + 0.36 * Math.sin(t))]);
    }
    trazo(P2, p, 0.09 * w, MARINO);
  };
  const PF = d => (a, y) => [a, y, 5.38 - d];
  const PP = d => (s, y) => Q(s, y, -0.22 + d);
  sonria(PF(0.03), 47.2, 3.2, 1.36, 0xffffff);
  sonrisa(PF(0.03), PF(0.045), 52.0, 3.15, 1.9, 1.48);
  sonria(PP(0.04), 1.0, 3.82, 1.05, 0x2f3f8c);
  sonrisa(PP(0.04), PP(0.055), 4.35, 3.65, 1.2, 1.3);

  // ---------- right side facade ----------
  const X = 64.2;
  const lado = [[12.1, 17.2, 'Sonría', MARINO], [17.5, 22.7, 'corona', AZUL],
                [23.0, 28.4, 'corona', 0xd9573a], [28.7, 34.3, 'corona', 0xc43a34]];
  lado.forEach(([a, b, t, c]) => {
    caja(X - 0.1, X + 0.18, 3.0, 4.5, a, b, 'liso', c);
    aviso('der', a + 0.5, b - 1.3, 3.15, 4.35, X + 0.2, t, {fondo: c, tinta: 0xffffff});
    ventana('der', a + 0.25, b - 0.25, 0.15, 2.95, X, {vidrio: VID, marco: 0x55555c, nx: 4});
    caja(X - 0.1, X + 0.12, 0, 3.0, a - 0.2, a + 0.2, 'liso', PIL);
  });
  const PD = d => (z, y) => [X + 0.2 + d, y, z];
  sonrisa(PD(0.0), PD(0.015), 15.9, 3.15, 1.2, 1.25);
  caja(X - 0.1, X + 0.12, 0, 3.0, 34.2, 34.6, 'liso', PIL);
  for (let z = 13.5; z < 34.5; z += 1.9) pano('der', z - 0.02, z + 0.02, 4.5, H, X + 0.012, 'liso', JUNTA);
  pano('der', 11.8, 34.8, 8.68, 8.72, X + 0.012, 'liso', JUNTA);

  // ---------- left party wall and back ----------
  for (let z = 9; z < 34; z += 3.6) pano('izq', z - 0.02, z + 0.02, 0.1, H, 1.388, 'liso', JUNTA);
  for (let i = 0; i < 12; i++) {
    const x = 4 + i * 5;
    pano('fondo', x - 1.02, x - 0.98, 0.1, H, 34.912, 'liso', JUNTA);
    if (i !== 5) ventana('fondo', x, x + 3, 4.8, 6.1, 34.9, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
  }
  for (const x of [12, 34, 50]) {
    pano('fondo', x, x + 3.4, 0, 3.1, 34.93, 'metal', 0x7d8086);
    for (let y = 0.4; y < 3; y += 0.4) pano('fondo', x, x + 3.4, y, y + 0.03, 34.94, 'metal', 0x5f6268);
  }

  // ---------- roof details ----------
  for (let x = 4; x < 62; x += 3) techo(x, x + 0.08, 12, 34.5, R + 0.05, 'metal', 0x808388);
  for (let i = 0; i < 5; i++) caja(8 + i * 10, 11 + i * 10, R, R + 0.2, 18, 26, 'liso', 0xc9d2d6);
  for (const x of [14, 29.5, 44.5]) {
    caja(x, x + 1.8, R, R + 0.8, 28.5, 30, 'metal', 0xb9bbbd);
    pano('frente', x + 0.2, x + 1.6, R + 0.15, R + 0.65, 28.49, 'metal', 0x6a6c70);
  }
}
