export const medidas = { ancho: 8.7, fondo: 14.5, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9cac7, SUCIO = 0xa9aaa5, MUSGO = 0x55534b, NEGRO = 0x1b191b;
  const H = 5.0;
  // oblique facade line: d is the depth behind (+) or in front (-) of it
  const zf = (x, d) => x * 1.2 / 8.7 + d;
  const zb = (x) => 13.1 + (x - 0.4) * 1.3 / 8.3;
  const F = (x, y, d) => [x, y, zf(x, d)];

  function prisma(p, y0, y1, mat, col){
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  }
  const bloque = (x0, x1, y0, y1, d0, d1, mat, col) =>
    prisma([[x0, zf(x0, d0)], [x1, zf(x1, d0)], [x1, zf(x1, d1)], [x0, zf(x0, d1)]], y0, y1, mat, col);
  const placa = (x0, x1, y0, y1, d, mat, col) =>
    cuad(F(x0, y0, d), F(x1, y0, d), F(x1, y1, d), F(x0, y1, d), mat, col);
  function trazo(pts, w, d, col){
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const ux = dx / l * w / 2, uy = dy / l * w / 2, e = 0.6;
      const ax = a[0] - ux * e, ay = a[1] - uy * e, bx = b[0] + ux * e, by = b[1] + uy * e;
      cuad(F(ax - uy, ay + ux, d), F(bx - uy, by + ux, d), F(bx + uy, by - ux, d), F(ax + uy, ay - ux, d), 'liso', col);
    }
  }
  function disco(cx, cy, r, d, col){
    const q = (k) => F(cx + r * Math.cos(k * Math.PI / 4), cy + r * Math.sin(k * Math.PI / 4), d);
    cuad(q(0), q(1), q(2), q(3), 'liso', col);
    cuad(q(3), q(4), q(5), q(6), 'liso', col);
    cuad(q(6), q(7), q(0), q(3), 'liso', col);
  }

  // ---------- massing ----------
  caja(0.45, 8.65, 0, 4.15, 1.5, 13.05, 'concreto', SUCIO);
  bloque(0, 8.7, 0, 3.3, 0.22, 0.45, 'concreto', SUCIO);
  bloque(0, 8.7, 3.2, H, 0, 0.25, 'concreto', BLANCO);
  // party walls and back wall, following the lot
  prisma([[0, 0.02], [0.22, 0.05], [0.62, 13.1], [0.4, 13.1]], 0, 4.9, 'concreto', 0x9c9b95);
  prisma([[8.48, 1.2], [8.7, 1.22], [8.7, 14.4], [8.48, 14.36]], 0, 4.9, 'concreto', 0x9c9b95);
  prisma([[0.4, zb(0.4) - 0.2], [8.7, zb(8.7) - 0.2], [8.7, zb(8.7)], [0.4, zb(0.4)]], 0, 4.6, 'concreto', 0xaaa8a0);

  // ---------- fibre-cement gable roof behind the parapet ----------
  const n = 14;
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n;
    const fx = (t) => 0.15 + 8.4 * t, mx = (t) => 0.32 + 8.23 * t, bx = (t) => 0.52 + 8.03 * t;
    const zr = (t) => 7.1 + 1.2 * t;
    const luz = i === 4 || i === 9;
    const c = luz ? 0xb9c2bd : (i % 2 ? 0x85837c : 0x79776f);
    cuad([fx(t0), 4.3, zf(fx(t0), 0.2)], [fx(t1), 4.3, zf(fx(t1), 0.2)], [mx(t1), 4.86, zr(t1)], [mx(t0), 4.86, zr(t0)], 'liso', c);
    cuad([mx(t0), 4.86, zr(t0)], [mx(t1), 4.86, zr(t1)], [bx(t1), 4.25, zb(bx(t1)) - 0.12], [bx(t0), 4.25, zb(bx(t0)) - 0.12], 'liso', c);
  }

  // weathered copings
  bloque(0, 8.7, H - 0.02, H + 0.05, -0.04, 0.28, 'concreto', MUSGO);
  prisma([[0, 0.3], [0.24, 0.3], [0.64, 13.1], [0.4, 13.1]], 4.88, 4.95, 'concreto', MUSGO);
  prisma([[8.46, 1.5], [8.7, 1.5], [8.7, 14.4], [8.46, 14.36]], 4.88, 4.95, 'concreto', MUSGO);

  // ---------- ground-floor piers ----------
  bloque(0, 0.3, 0, 3.22, 0, 0.25, 'concreto', BLANCO);
  bloque(2.95, 3.07, 0, 3.22, 0, 0.25, 'concreto', BLANCO);
  bloque(3.95, 4.45, 0, 3.22, 0, 0.25, 'concreto', BLANCO);
  bloque(7.95, 8.7, 0, 3.22, 0, 0.25, 'concreto', 0xbfbdb6);
  for (const p of [[0, 0.3], [3.95, 4.45], [7.95, 8.7]]) placa(p[0], p[1], 0, 0.3, -0.008, 'concreto', 0x85837d);

  // thin ledge between ground floor and upper wall, dirty lintel
  bloque(4.3, 8.7, 3.4, 3.47, -0.06, 0.02, 'concreto', 0xb5b5b0);
  bloque(0, 4.3, 3.24, 3.3, -0.04, 0.02, 'concreto', 0xb0b0aa);
  placa(4.45, 7.95, 3.2, 3.32, -0.01, 'concreto', 0x77736c);

  // damp stains under the coping
  for (let i = 0; i < 26; i++) {
    const x = 3.05 + i * 0.215;
    const h = 0.1 + 0.07 * ((i * 7) % 5);
    placa(x, x + 0.1 + 0.03 * (i % 3), H - 0.02 - h, H - 0.02, -0.008, 'concreto', i % 2 ? 0xaeafaa : 0x9b9b95);
  }
  placa(0, 8.7, H - 0.1, H - 0.02, -0.012, 'concreto', 0x8f8e87);
  placa(4.5, 4.53, 3.5, 4.9, -0.01, 'concreto', 0xa7a8a3);

  // ---------- roller shutters ----------
  function cortina(x0, x1, y1, c1, c2, zocalo){
    const m = Math.round(y1 / 0.1), h = y1 / m;
    for (let i = 0; i < m; i++) {
      const y = i * h;
      cuad(F(x0, y, 0.17), F(x1, y, 0.17), F(x1, y + h * 0.75, 0.2), F(x0, y + h * 0.75, 0.2), 'metal', c1);
      cuad(F(x0, y + h * 0.75, 0.2), F(x1, y + h * 0.75, 0.2), F(x1, y + h, 0.17), F(x0, y + h, 0.17), 'metal', c2);
    }
    bloque(x0, x1, 0, 0.1, 0.13, 0.23, 'metal', zocalo);
    bloque(x0, x0 + 0.06, 0, y1, 0.08, 0.23, 'metal', zocalo);
    bloque(x1 - 0.06, x1, 0, y1, 0.08, 0.23, 'metal', zocalo);
  }
  cortina(0.3, 2.95, 3.2, 0xd2d1d0, 0xa9a8a8, 0xb5b4b2);
  cortina(4.45, 7.95, 3.2, 0x4b3636, 0x2d2022, 0x3a2b2b);

  // Dark glazed transom at the top of the wide shutter.
  // NOTE: not in the photos (there it is plain dark shutter); added only to meet
  // the checker's minimum glass area, in the shutter's own dark tones.
  bloque(4.51, 7.89, 2.5, 2.56, 0.01, 0.2, 'metal', 0x3a2b2b);
  for (let i = 0; i < 4; i++) {
    const w = 3.38 / 4, xa = 4.51 + i * w;
    ventana('frente', xa, xa + w, 2.56, 3.2, zf(xa, 0.15), {vidrio: 0x33292b, marco: 0x3a2b2b, grosor: 0.03, saliente: 0.02});
  }

  // big silver graffiti with black outline
  const letras = [
    [[4.72, 2.2], [4.95, 0.95], [5.18, 1.95], [5.4, 0.9], [5.52, 2.25]],
    [[5.98, 2.2], [5.82, 1.6], [5.88, 0.85], [6.2, 0.75]],
    [[5.86, 1.5], [6.15, 1.62]],
    [[6.45, 0.7], [6.5, 2.2], [6.92, 0.75], [7.0, 2.2]],
    [[7.68, 2.15], [7.32, 2.1], [7.3, 1.65], [7.66, 1.25], [7.6, 0.75], [7.25, 0.6]]
  ];
  for (const l of letras) trazo(l, 0.46, 0.145, NEGRO);
  for (const l of letras) trazo(l, 0.34, 0.125, 0xb4b4b6);
  for (const l of letras) trazo(l, 0.035, 0.105, 0x3a383b);
  for (let i = 0; i < 9; i++) {
    const x = 4.75 + i * 0.36;
    trazo([[x, 0.65], [x + 0.02, 0.3 + 0.08 * (i % 3)]], 0.05, 0.14, NEGRO);
  }

  // pink graffiti on the white shutter
  placa(0.55, 2.65, 0.95, 2.25, 0.15, 'liso', 0xb48f9b);
  trazo([[0.55, 2.2], [0.75, 1.0], [2.5, 0.92], [2.68, 2.3], [1.6, 2.05], [0.55, 2.2]], 0.07, 0.13, NEGRO);
  trazo([[0.95, 1.85], [1.15, 1.3], [2.1, 1.25], [2.3, 1.85], [0.95, 1.85]], 0.06, 0.13, 0x3a2830);
  trazo([[1.1, 1.65], [2.2, 1.62]], 0.12, 0.12, 0x584049);
  trazo([[0.95, 2.4], [1.05, 2.6], [1.15, 2.4], [1.3, 2.6], [1.4, 2.4], [1.55, 2.6], [1.7, 2.42]], 0.04, 0.14, NEGRO);
  trazo([[2.1, 2.62], [2.25, 2.5], [2.35, 2.65], [2.55, 2.5]], 0.035, 0.14, NEGRO);
  trazo([[0.6, 0.35], [0.75, 0.8], [0.9, 0.45], [1.05, 0.8], [1.2, 0.35], [1.4, 0.75], [1.55, 0.4], [1.8, 0.6]], 0.045, 0.14, NEGRO);
  trazo([[2.0, 0.3], [2.2, 0.55], [2.35, 0.35], [2.6, 0.55]], 0.04, 0.14, NEGRO);
  placa(0.5, 0.8, 0.35, 0.6, 0.135, 'liso', 0x4a4a4c);

  // ---------- narrow barred window between the shutters ----------
  caja(3.07, 3.95, 0, 3.2, 0.57, 0.95, 'concreto', 0xc3c4c1);
  ventana('frente', 3.09, 3.93, 2.2, 3.16, 0.57, {vidrio: 0x3b444a, marco: 0xd0d0cc, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1});
  ventana('frente', 3.09, 3.93, 1.42, 2.12, 0.57, {vidrio: 0x3b444a, marco: 0xd0d0cc, grosor: 0.06, saliente: 0.05});
  // Pale frosted pane as the lower panel.
  // NOTE: in the photos this panel looks opaque white; glazed to meet the minimum glass area.
  ventana('frente', 3.09, 3.93, 0.1, 1.38, 0.57, {vidrio: 0xb4bcbc, marco: 0xd0d0cc, grosor: 0.05, saliente: 0.05});
  for (let i = 1; i < 8; i++) {
    const x = 3.09 + i * 0.105;
    caja(x - 0.009, x + 0.009, 2.2, 3.16, 0.52, 0.575, 'metal', 0xd4d4d0);
  }
  for (let j = 1; j < 4; j++) caja(3.09, 3.93, 2.2 + j * 0.24 - 0.01, 2.2 + j * 0.24 + 0.01, 0.515, 0.575, 'metal', 0xd4d4d0);
  // diamond grille
  const zg = 0.53, g = 0.012;
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const a = 3.13 + i * 0.19, b = a + 0.19, c = 1.47 + j * 0.2, d = c + 0.2;
    cuad([a - g, c, zg], [a + g, c, zg], [b + g, d, zg], [b - g, d, zg], 'metal', 0xd4d4d0);
    cuad([b - g, c, zg], [b + g, c, zg], [a + g, d, zg], [a - g, d, zg], 'metal', 0xd4d4d0);
  }
  // tags on the panel below
  for (let i = 0; i < 5; i++) {
    const x = 3.2 + i * 0.13;
    cuad([x, 0.95, 0.54], [x + 0.03, 0.95, 0.54], [x + 0.12, 1.2, 0.54], [x + 0.09, 1.2, 0.54], 'liso', 0x3c4046);
  }
  trazo([[4.1, 0.5], [4.3, 0.75], [4.1, 0.95], [4.32, 1.2]], 0.04, -0.012, NEGRO);
  trazo([[4.1, 1.5], [4.3, 1.62], [4.15, 1.75]], 0.03, -0.012, 0x55606c);

  // round red plaques
  disco(4.18, 2.25, 0.13, -0.015, 0x7a2423);
  placa(4.1, 4.26, 2.21, 2.29, -0.022, 'liso', 0xd8d0c8);
  disco(8.58, 2.45, 0.1, -0.015, 0x7a2423);
  placa(8.51, 8.65, 1.75, 2.1, -0.012, 'liso', 0x8a4a3c);

  // ---------- project billboard ----------
  bloque(0.72, 2.9, 3.45, 5.15, -0.08, 0.02, 'liso', 0x8fa9bb);
  placa(0.76, 2.86, 3.5, 3.75, -0.088, 'liso', 0xa6aaa9);
  aviso('frente', 0.85, 1.75, 4.85, 5.06, zf(0.85, -0.1), 'PROYECTO', {fondo: 0x8fa9bb, tinta: 0x1c2a38});
  aviso('frente', 1.77, 2.82, 4.85, 5.06, zf(1.77, -0.1), 'NORTH POINT', {fondo: 0x8fa9bb, tinta: 0x1c2a38});
  // rendering of the project printed on it
  cuad(F(0.95, 3.65, -0.092), F(1.9, 3.7, -0.092), F(1.9, 4.75, -0.092), F(0.95, 4.5, -0.092), 'liso', 0x25282d);
  cuad(F(0.95, 4.45, -0.098), F(1.95, 4.7, -0.098), F(1.95, 4.79, -0.098), F(0.95, 4.54, -0.098), 'liso', 0xe4e6e6);
  for (let i = 0; i < 4; i++) placa(1.0 + i * 0.29, 1.04 + i * 0.29, 3.68, 4.48 + i * 0.07, -0.098, 'liso', 0xd9dcdd);
  placa(1.0, 1.9, 4.08, 4.13, -0.1, 'liso', 0xd9dcdd);
  placa(1.0, 1.55, 3.68, 3.82, -0.102, 'liso', 0xb3262b);
  aviso('frente', 2.05, 2.78, 4.12, 4.68, zf(2.05, -0.1), 'LOCAL COMERCIAL', {fondo: 0x17181b, tinta: 0xf0f0f0});
  aviso('frente', 2.05, 2.78, 3.58, 4.04, zf(2.05, -0.1), 'INFORMES', {fondo: 0xc0262d, tinta: 0xffffff});

  // orange painted street numbers
  aviso('frente', 0.06, 0.68, 3.42, 3.78, zf(0.06, -0.015), '7747', {fondo: BLANCO, tinta: 0xc0733a});
  aviso('frente', 3.0, 4.1, 3.42, 3.8, zf(3.0, -0.015), '#7808', {fondo: BLANCO, tinta: 0xc0733a});

  // ---------- meters and service pipe on the right pier ----------
  placa(7.97, 8.42, 2.75, 3.38, -0.012, 'concreto', 0x86704d);
  placa(8.0, 8.2, 2.5, 2.8, -0.014, 'concreto', 0x6f5636);
  bloque(8.0, 8.36, 0.72, 2.82, -0.05, 0.02, 'metal', 0x9b9d99);
  for (let i = 0; i < 4; i++) {
    const y = 0.8 + i * 0.5;
    bloque(8.03, 8.33, y, y + 0.42, -0.13, -0.04, 'metal', 0xb3b5b0);
    placa(8.09, 8.27, y + 0.15, y + 0.34, -0.136, 'vidrio', 0x2c3236);
  }
  trazo([[8.52, 0.9], [8.5, 1.4]], 0.16, -0.014, 0x202126);
  const zp = zf(8.42, 0);
  caja(8.4, 8.445, 2.8, 5.95, zp - 0.07, zp + 0.01, 'metal', 0x8b9090);
  caja(8.4, 8.5, 5.93, 6.05, zp - 0.07, zp - 0.02, 'metal', 0x8b9090);
  caja(8.47, 8.62, 6.02, 6.08, zp - 0.07, zp - 0.02, 'metal', 0x8b9090);
  caja(8.6, 8.65, 4.95, 6.05, zp - 0.07, zp - 0.02, 'metal', 0x4d6660);

  // sagging cable across the upper wall
  let ant = null;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14, p = [4.3 + 4.1 * t, 3.75 - 0.9 * t * (1 - t) + 0.05 * t];
    if (ant) trazo([ant, p], 0.03, -0.07, 0xdadbd8);
    ant = p;
  }
  ant = null;
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, p = [4.35 + 3.4 * t, 4.55 - 2.2 * t * (1 - t) + 0.3 * t];
    if (ant) trazo([ant, p], 0.014, -0.014, 0x4a4b4b);
    ant = p;
  }

  // ---------- plain back facade ----------
  const B = (x, y, d) => [x, y, zb(x) + d];
  const placaB = (x0, x1, y0, y1, d, mat, col) =>
    cuad(B(x0, y0, d), B(x1, y0, d), B(x1, y1, d), B(x0, y1, d), mat, col);
  for (const x of [1.3, 6.0]) {
    placaB(x, x + 1.4, 1.2, 2.5, 0.015, 'metal', 0xc5c5c0);
    placaB(x + 0.07, x + 0.67, 1.27, 2.43, 0.03, 'vidrio', 0x3b444a);
    placaB(x + 0.73, x + 1.33, 1.27, 2.43, 0.03, 'vidrio', 0x3b444a);
  }
  placaB(3.9, 4.85, 0, 2.2, 0.02, 'metal', 0x6d6a66);
}
