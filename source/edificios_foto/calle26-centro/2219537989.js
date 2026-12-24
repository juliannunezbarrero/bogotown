export const medidas = { ancho: 15.4, fondo: 19.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.3, ZM = 12, ZB = 19.0, H = 10.5;
  const BRICK = 0x8b5847, BLUE = 0x27394e, LEDGE = 0x2c425d, CORN = 0xaaaa9c, FR = 0xc6c4b6,
        GL = 0x55626b, WHITE = 0xd9dadb, YEL = 0xe0a526, BLACK = 0x17171a, GREY = 0x8f8e88;

  // ---------- helpers ----------
  const P = (cara, a, y, p) => (cara === 'frente' || cara === 'fondo') ? [a, y, p] : [p, y, a];
  const blob = (cara, ca, cy, ra, ry, p, color, n = 6, wob = 0) => {
    for (let i = 0; i < n; i++) {
      const t0 = -0.97 + 1.94 * i / n, t1 = -0.97 + 1.94 * (i + 1) / n;
      const h0 = ry * Math.sqrt(1 - t0 * t0) * (1 + wob * Math.sin(i * 2.3));
      const h1 = ry * Math.sqrt(1 - t1 * t1) * (1 + wob * Math.sin((i + 1) * 2.3));
      cuad(P(cara, ca + ra * t0, cy - h0, p), P(cara, ca + ra * t1, cy - h1, p),
           P(cara, ca + ra * t1, cy + h1, p), P(cara, ca + ra * t0, cy + h0, p), 'liso', color);
    }
  };
  const linea = (cara, a0, y0, a1, y1, w, p, color) => {
    const dx = a1 - a0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * w / 2, ny = dx / L * w / 2;
    cuad(P(cara, a0 - nx, y0 - ny, p), P(cara, a1 - nx, y1 - ny, p),
         P(cara, a1 + nx, y1 + ny, p), P(cara, a0 + nx, y0 + ny, p), 'liso', color);
  };
  const traza = (cara, pts, w, p, color) => {
    for (let i = 0; i < pts.length - 1; i++)
      linea(cara, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, p, color);
  };
  // projecting slab, with its underside closed
  const alero = (x0, x1, y0, y1, z0, z1, mat, col, under) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0 - 0.005, z0], [x1, y0 - 0.005, z0], [x1, y0 - 0.005, z1], [x0, y0 - 0.005, z1], mat, under);
  };
  // security grille with staggered links
  const reja = (a0, a1, y0, y1, p, col) => {
    const n = Math.max(3, Math.round((a1 - a0) / 0.2)), s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) pano('frente', a0 + i * s - 0.01, a0 + i * s + 0.01, y0, y1, p, 'metal', col);
    for (let i = 0; i < n; i++) {
      const m = 3;
      for (let j = 0; j < m; j++) {
        const y = y0 + (y1 - y0) * (j + (i % 2 ? 0.3 : 0.7)) / m;
        pano('frente', a0 + i * s, a0 + (i + 1) * s, y - 0.01, y + 0.01, p, 'metal', col);
      }
    }
  };
  // casement leaf standing open; d = direction in x
  const hoja = (x, d, w, y0, y1) => {
    const bx = x + d * w * 0.55, bz = -w * 0.8, f = 0.045;
    const q = (t, y) => [x + (bx - x) * t, y, -0.02 + (bz + 0.02) * t];
    const e = f / w;
    cuad(q(e, y0 + f), q(1 - e, y0 + f), q(1 - e, y1 - f), q(e, y1 - f), 'vidrio', GL);
    cuad(q(0, y0), q(e, y0), q(e, y1), q(0, y1), 'metal', FR);
    cuad(q(1 - e, y0), q(1, y0), q(1, y1), q(1 - e, y1), 'metal', FR);
    cuad(q(e, y0), q(1 - e, y0), q(1 - e, y0 + f), q(e, y0 + f), 'metal', FR);
    cuad(q(e, y1 - f), q(1 - e, y1 - f), q(1 - e, y1), q(e, y1), 'metal', FR);
  };

  // ---------- massing ----------
  caja(0, W, 0, 5.25, 0.15, ZM, 'liso', BLUE);
  caja(0, W, 5.25, 10.1, 0, ZM, 'ladrillo', BRICK);
  caja(0, W, 0, 7.6, ZM, ZB, 'concreto', 0x9a9b92);
  alero(0, W, 10.1, H, -0.95, ZM + 0.35, 'concreto', CORN, 0x8d8d82);
  techo(0.15, W - 0.15, -0.8, ZM + 0.2, H + 0.01, 'concreto', 0x77766f);
  // stained drip line on the cornice
  pano('frente', 0, W, H - 0.07, H, -0.96, 'concreto', 0x6d6e66);
  for (let i = 0; i < 22; i++) {
    const x = 0.3 + i * 0.68;
    pano('frente', x, x + 0.1 + 0.05 * (i % 3), H - 0.16 - 0.05 * (i % 4), H - 0.07, -0.96, 'concreto', 0x85867b);
  }

  // ---------- horizontal blue ledges ----------
  caja(0, 3.3, 4.87, 5.38, -0.04, 0.2, 'liso', LEDGE);
  caja(3.0, W, 4.82, 5.12, 0, 0.2, 'liso', BLUE);
  alero(3.2, W, 5.12, 5.38, -0.65, 0.1, 'liso', LEDGE, 0x1d2b3c);
  alero(3.55, W, 7.68, 7.94, -0.65, 0.05, 'liso', LEDGE, 0x1d2b3c);
  caja(0, 3.55, 7.76, 7.88, -0.03, 0.05, 'concreto', 0x9a8d7c);

  // ---------- ground floor piers ----------
  caja(0, 0.32, 0, 4.87, 0, 0.2, 'liso', BLUE);
  [[2.98, 3.24], [5.33, 5.5], [8.12, 8.4], [10.45, 10.69], [12.7, 12.98], [15.0, W]].forEach((c, i) => {
    caja(c[0], c[1], 0, 4.85, 0, 0.2, 'liso', BLUE);
  });
  caja(3.24, 15.0, 2.86, 3.05, 0.03, 0.2, 'liso', BLUE);

  // ---------- mezzanine glazing ----------
  const PB = 0.15;
  [[3.24, 5.33], [5.5, 8.12], [8.4, 10.45], [10.69, 12.7], [12.98, 15.0]].forEach(b => {
    ventana('frente', b[0], b[1], 3.05, 4.82, PB, {vidrio: 0x66727a, marco: FR, grosor: 0.07, saliente: 0.07, nx: 2, ny: 2});
    reja(b[0] + 0.07, b[1] - 0.07, 3.12, 4.75, PB - 0.03, 0xb9b9ae);
  });
  aviso('frente', 10.8, 11.65, 3.15, 3.7, 0.06, 'ARRIENDA 3287817', {fondo: 0x3a83b8, tinta: 0xffffff});
  aviso('frente', 11.72, 12.6, 3.15, 3.7, 0.06, '3223453501', {fondo: 0xd5e0dc, tinta: 0x23483c});
  traza('frente', [[5.62, 3.6], [5.95, 3.68], [6.0, 3.9], [6.2, 3.62], [6.4, 3.85], [6.6, 3.6], [6.8, 3.85], [7.05, 3.55]], 0.05, 0.06, 0xf2f2f2);

  // ---------- left bay: gate + tall window ----------
  ventana('frente', 0.32, 2.98, 2.55, 4.87, PB, {vidrio: 0x5c676d, marco: 0xd2d2c8, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
  pano('frente', 0.4, 2.9, 3.5, 3.56, 0.09, 'metal', 0xd2d2c8);
  aviso('frente', 0.5, 1.5, 2.8, 3.45, 0.05, 'ARRIENDA 3287817', {fondo: 0x2f7fb9, tinta: 0xffffff});
  aviso('frente', 1.8, 2.75, 2.95, 3.48, 0.05, '3223453501 3118246852', {fondo: 0xe2e6e1, tinta: 0x2b4a3f});
  aviso('frente', 1.9, 2.7, 2.7, 2.92, 0.05, 'SE ARRIENDA', {fondo: 0x1f5a48, tinta: 0xffffff});
  caja(0.32, 2.98, 0, 2.55, 0.08, 0.2, 'metal', WHITE);
  for (let i = 0; i < 17; i++) pano('frente', 0.42 + i * 0.152, 0.435 + i * 0.152, 0.1, 2.05, 0.07, 'metal', 0xa9adb0);
  pano('frente', 1.93, 1.97, 0, 2.5, 0.06, 'metal', 0x74797d);
  [0.95, 1.6].forEach(y => pano('frente', 0.36, 1.92, y, y + 0.05, 0.06, 'metal', 0xc0c3c5));
  ventana('frente', 0.42, 1.85, 2.12, 2.46, 0.08, {vidrio: 0x4b555b, marco: WHITE, grosor: 0.04, saliente: 0.03, nx: 8, ny: 1});
  ventana('frente', 2.08, 2.85, 2.12, 2.46, 0.08, {vidrio: 0x4b555b, marco: WHITE, grosor: 0.04, saliente: 0.03, nx: 4, ny: 1});
  [[1.33, 2.0, 0.32, 0.2], [1.28, 1.55, 0.24, 0.24], [1.32, 1.08, 0.27, 0.22], [1.25, 0.55, 0.36, 0.28]].forEach(b => {
    blob('frente', b[0], b[1], b[2], b[3], 0.045, BLACK, 7);
    blob('frente', b[0], b[1], b[2] - 0.07, b[3] - 0.07, 0.03, 0xd3d5d6, 6);
  });
  traza('frente', [[0.45, 0.7], [0.6, 1.0], [0.65, 0.6], [0.82, 0.95], [0.9, 0.65]], 0.05, 0.045, 0x3c9cc9);

  // ---------- bay 2: blue panel with white tag ----------
  blob('frente', 4.15, 1.3, 0.9, 0.87, 0.125, BLACK, 10);
  blob('frente', 4.15, 1.3, 0.83, 0.8, 0.11, 0xd4d6d6, 10);
  blob('frente', 4.95, 1.75, 0.34, 0.4, 0.11, 0xd4d6d6, 7);
  blob('frente', 4.5, 1.45, 0.33, 0.28, 0.095, 0x2b3b4e, 7);
  blob('frente', 4.62, 1.5, 0.2, 0.15, 0.08, 0xd4d6d6, 6);
  aviso('frente', 3.6, 4.25, 1.25, 1.5, 0.08, 'CUIDADO PERRO', {fondo: 0xd4d6d6, tinta: 0x222222});
  aviso('frente', 3.7, 4.2, 0.98, 1.2, 0.08, 'TRISTE', {fondo: 0xd4d6d6, tinta: 0x222222});
  traza('frente', [[3.5, 2.3], [3.7, 2.45], [3.85, 2.3], [4.05, 2.46], [4.25, 2.32]], 0.06, 0.12, 0xb9812f);
  traza('frente', [[4.65, 2.42], [4.8, 2.6], [4.9, 2.42], [5.05, 2.58], [5.2, 2.45]], 0.05, 0.12, 0xb9812f);
  aviso('frente', 3.5, 4.8, 0.08, 0.38, 0.12, 'APH', {fondo: BLUE, tinta: 0xe5e5e5});

  // ---------- bay 3: white garage door ----------
  caja(5.5, 8.12, 0, 2.9, 0.07, 0.2, 'metal', 0xdadbdc);
  for (let i = 1; i < 14; i++) pano('frente', 5.5 + i * 0.187, 5.512 + i * 0.187, 0.05, 2.85, 0.06, 'metal', 0xb4b7ba);
  pano('frente', 6.8, 6.84, 0, 2.9, 0.055, 'metal', 0x858a8e);
  [0.7, 2.35].forEach(y => pano('frente', 5.5, 8.12, y, y + 0.04, 0.055, 'metal', 0xbfc2c4));
  traza('frente', [[5.65, 0.55], [5.95, 1.95], [6.45, 2.0], [6.55, 1.55], [6.15, 1.25], [6.75, 0.75], [7.0, 1.3], [7.3, 0.7], [7.85, 1.0], [7.65, 1.75], [7.15, 1.95], [6.85, 1.45]], 0.07, 0.04, 0x202022);
  traza('frente', [[6.3, 1.75], [6.7, 1.85], [6.95, 1.35], [7.2, 1.75], [7.5, 1.5], [7.25, 1.1]], 0.05, 0.03, 0xcf4a50);
  traza('frente', [[5.6, 2.1], [5.8, 2.28], [5.95, 2.08], [6.15, 2.28], [6.35, 2.08], [6.6, 2.26]], 0.08, 0.04, 0x202022);
  traza('frente', [[6.95, 2.1], [7.15, 2.28], [7.35, 2.1], [7.6, 2.28], [7.95, 2.1]], 0.08, 0.04, 0x202022);
  traza('frente', [[5.65, 0.42], [6.0, 0.47], [6.3, 0.4], [6.7, 0.47]], 0.05, 0.04, 0x202022);
  linea('frente', 7.05, 0.18, 7.05, 0.42, 0.05, 0.04, 0xcf3a3a);
  linea('frente', 6.93, 0.32, 7.17, 0.32, 0.05, 0.04, 0xcf3a3a);

  // ---------- bays 4-5: murals inside a yellow surround ----------
  caja(8.12, 8.4, 0, 3.0, -0.03, 0.2, 'liso', YEL);
  caja(12.7, 12.86, 0, 3.0, -0.03, 0.2, 'liso', YEL);
  caja(8.4, 12.7, 2.85, 3.0, -0.03, 0.2, 'liso', YEL);
  pano('frente', 8.4, 10.45, 0, 2.85, 0.135, 'liso', 0xb9647c);
  pano('frente', 10.69, 12.7, 0, 2.85, 0.135, 'liso', 0x6d2527);
  pano('frente', 10.45, 10.69, 0, 2.85, -0.012, 'liso', 0x7d3238);
  pano('frente', 8.4, 10.45, 0, 0.42, 0.12, 'liso', 0xc7972d);
  pano('frente', 10.69, 12.7, 0, 0.3, 0.12, 'liso', 0xb98a2c);
  blob('frente', 8.8, 2.45, 0.38, 0.3, 0.12, 0xd98a35, 6);
  blob('frente', 8.8, 2.4, 0.16, 0.24, 0.105, 0x45321f, 5);
  const letras = (x0, x1, y, r, borde, col, n) => {
    const s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) blob('frente', x0 + (i + 0.5) * s, y + 0.05 * Math.sin(i * 2), s * 0.62, r, 0.105, borde, 6);
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * s, yy = y + 0.05 * Math.sin(i * 2);
      blob('frente', c, yy, s * 0.5, r - 0.08, 0.09, col, 6);
      linea('frente', c - s * 0.15, yy - r * 0.3, c + s * 0.12, yy + r * 0.35, 0.045, 0.075, borde);
    }
  };
  letras(8.5, 10.4, 1.75, 0.48, 0x25344a, 0xa9b9c6, 5);
  letras(8.5, 10.4, 0.88, 0.46, 0x25344a, 0x8f9fc0, 4);
  letras(10.75, 12.62, 1.72, 0.48, 0x1d1c22, 0xb9c4c4, 4);
  letras(10.75, 12.62, 0.85, 0.44, 0x24182c, 0x9a5c9d, 5);
  aviso('frente', 8.5, 9.1, 0.08, 0.34, 0.1, '2093', {fondo: 0x2a2520, tinta: 0xe0a526});

  // ---------- bay 6: black memorial mural ----------
  pano('frente', 12.98, 15.0, 0.15, 2.86, 0.135, 'liso', BLACK);
  pano('frente', 15.0, W, 0.15, 2.95, -0.012, 'liso', 0x1c181a);
  aviso('frente', 13.2, 14.7, 2.35, 2.7, 0.115, 'FAMILIA', {fondo: BLACK, tinta: 0xc93c35});
  aviso('frente', 13.1, 14.8, 0.22, 0.55, 0.115, 'RESISTENCIA', {fondo: BLACK, tinta: 0xd0413a});
  blob('frente', 13.95, 1.35, 0.62, 0.78, 0.12, 0x47474a, 8);
  blob('frente', 13.9, 1.75, 0.25, 0.32, 0.105, 0xa8a6a2, 6);
  blob('frente', 14.12, 1.2, 0.3, 0.24, 0.105, 0xc0bdb7, 6);
  blob('frente', 13.72, 1.05, 0.25, 0.36, 0.105, 0x77767a, 6);
  [13.2, 14.75].forEach((x, k) => {
    for (let i = 0; i < 4; i++) linea('frente', x, 0.75 + i * 0.4, x + (k ? -0.15 : 0.15), 1.1 + i * 0.4, 0.04, 0.115, 0x8f2b2a);
  });
  'MEMORIA'.split('').forEach((c, i) =>
    aviso('frente', 15.03, 15.27, 2.5 - i * 0.29, 2.76 - i * 0.29, -0.03, c, {fondo: 0x1c181a, tinta: 0xd0413a}));

  // ---------- upper windows ----------
  const alto3 = [[0.85, 2.42, 8.72, 9.76, 2], [3.05, 4.55, 8.76, 9.74, 3], [8.86, 11.3, 8.6, 9.76, 3], [12.07, 14.75, 8.56, 9.76, 2]];
  const alto2 = [[0.72, 2.3, 6.32, 7.52, 2], [2.88, 4.42, 6.36, 7.52, 3], [8.75, 11.2, 6.22, 7.45, 4], [12.07, 14.8, 6.22, 7.45, 4]];
  alto3.concat(alto2).forEach((v, i) => {
    ventana('frente', v[0], v[1], v[2], v[3], 0, {vidrio: i === 3 ? 0x7d858a : GL, marco: FR, grosor: 0.08, saliente: 0.09, nx: v[4], ny: 1});
    caja(v[0] - 0.05, v[1] + 0.05, v[2] - 0.09, v[2], -0.13, 0.02, 'concreto', 0xb3ab99);
  });
  [alto3[1], alto2[1], alto2[2], alto2[3]].forEach(v => reja(v[0] + 0.08, v[1] - 0.08, v[2] + 0.08, v[3] - 0.08, -0.035, 0xc9c8bd));
  // curtains seen behind panes
  pano('frente', 1.85, 2.18, 6.42, 7.42, -0.02, 'liso', 0x8d4a55);
  pano('frente', 3.75, 4.1, 8.86, 9.64, -0.02, 'liso', 0xa9adad);
  hoja(0.87, -1, 0.5, 8.76, 9.72);
  hoja(3.07, -1, 0.4, 8.8, 9.7);
  hoja(2.9, -1, 0.4, 6.4, 7.48);
  hoja(8.9, -1, 0.5, 8.65, 9.72);
  hoja(11.27, 1, 0.5, 8.65, 9.72);
  hoja(12.1, -1, 0.42, 8.6, 9.72);
  aviso('frente', 9.75, 10.5, 9.02, 9.5, -0.1, 'ARRIENDO', {fondo: 0xe3c93e, tinta: 0x24508a});
  aviso('frente', 9.65, 10.65, 8.7, 8.98, -0.1, '3223453501', {fondo: 0xe8ebee, tinta: 0x24407a});
  aviso('frente', 13.0, 14.0, 8.95, 9.2, -0.1, '3223453501', {fondo: 0xe8ebee, tinta: 0x24407a});
  caja(4.05, 4.35, 8.02, 8.25, -0.05, 0.02, 'concreto', 0xb09a86);

  // ---------- wide planter windows ----------
  ventana('frente', 5.0, 8.2, 8.3, 9.85, 0, {vidrio: 0x4d5a5c, marco: FR, grosor: 0.08, saliente: 0.1, nx: 3, ny: 1});
  pano('frente', 5.08, 8.12, 9.42, 9.47, -0.05, 'metal', FR);
  alero(4.9, 8.25, 8.06, 8.32, -0.5, 0.02, 'concreto', 0xb5b1a0, 0x84806f);
  baranda('frente', 4.95, 8.2, 8.32, -0.45, {alto: 0.4, color: 0xc6c4b6, cada: 0.4});
  ventana('frente', 4.9, 8.15, 6.0, 7.55, 0, {vidrio: 0x68757a, marco: FR, grosor: 0.08, saliente: 0.1, nx: 3, ny: 1});
  reja(4.98, 8.07, 6.08, 7.47, -0.035, 0xc9c8bd);
  hoja(4.93, -1, 0.5, 6.05, 7.4);
  hoja(8.12, 1, 0.5, 6.05, 7.4);
  alero(4.85, 8.2, 5.68, 6.0, -0.55, 0.02, 'liso', LEDGE, 0x1d2b3c);
  const planta = (x, y, h, n, col) => {
    for (let i = 0; i < n; i++) {
      const a = (i + 0.5) / n * 2 - 1, r = h * 0.55, l = h * (0.75 + 0.25 * Math.sin(i * 3.1 + x));
      const tx = x + a * r, z = -0.28 - 0.13 * Math.cos(i * 1.9);
      cuad([x - 0.03, y, -0.28], [x + 0.03, y, -0.28], [tx + 0.09, y + l * 0.75, z], [tx - 0.05, y + l, z], 'liso', i % 2 ? col : 0x476335);
    }
  };
  [[5.15, 0.55], [5.75, 0.9], [6.2, 1.15], [6.65, 0.8], [7.15, 0.55], [7.6, 1.0], [8.0, 0.65]].forEach(q => planta(q[0], 8.32, q[1], 8, 0x687d42));
  [[5.6, 0.5], [6.1, 0.4], [6.5, 0.45], [6.95, 0.4], [7.35, 0.45], [7.75, 0.4]].forEach((q, i) => {
    caja(q[0] - 0.11, q[0] + 0.11, 6.0, 6.2, -0.39, -0.17, 'liso', i % 2 ? 0x8a5a45 : 0xdedfda);
    planta(q[0], 6.18, q[1], 8, 0x5d7a3c);
  });
  [3.95, 4.25, 4.55].forEach(x => planta(x, 5.38, 0.45, 8, 0x66733f));

  // satellite dish on the upper ledge
  caja(14.93, 14.97, 7.94, 8.35, -0.42, -0.38, 'metal', 0x55595d);
  blob('frente', 14.95, 8.38, 0.3, 0.32, -0.43, 0x26364a, 8);

  // ---------- right side: painted party wall ----------
  const L1 = W + 0.015, L2 = W + 0.03, L3 = W + 0.045, L4 = W + 0.06, L5 = W + 0.075;
  pano('der', 0.15, ZM, 2.8, 5.25, L1, 'liso', 0x9d9da3);
  pano('der', 0, ZM, 5.25, 10.1, L1, 'liso', 0xb8694b);
  pano('der', -0.95, 4.6, 10.1, H, L1, 'liso', 0x2d3c50);
  pano('der', 4.6, ZM + 0.35, 10.1, H, L1, 'liso', 0xb8694b);
  cuad([L2, 6.6, 0], [L2, 6.6, 2.2], [L2, 10.1, 4.9], [L2, 10.1, 0], 'liso', 0x2d3a4e);
  // orange palm leaves
  [[1.4, 9.35, 0.6, 10.0], [1.6, 9.35, 2.6, 9.85], [3.4, 9.3, 2.8, 10.0], [3.5, 9.3, 4.3, 9.95], [3.5, 9.3, 4.8, 9.6]].forEach(l =>
    linea('der', l[0], l[1], l[2], l[3], 0.2, L3, 0xc4704f));
  // misty hills
  for (let i = 0; i < 18; i++) {
    const z = i * 0.52, h = 6.5 + 0.35 * Math.sin(i * 1.7);
    cuad([L3, 5.0, z], [L3, 5.0, z + 0.52], [L3, h - 0.3, z + 0.5], [L3, h, z + 0.2], 'liso', i % 2 ? 0x8f8c9c : 0x85869a);
  }
  // big pale letters at the top
  const kst = (w, p, c) => {
    traza('der', [[0.75, 9.1], [1.0, 7.2]], w, p, c);
    traza('der', [[2.2, 9.0], [1.0, 8.1], [2.3, 7.2]], w, p, c);
    traza('der', [[4.0, 8.8], [2.9, 8.75], [2.95, 8.1], [3.9, 7.9], [3.8, 7.2], [2.7, 7.15]], w, p, c);
    traza('der', [[4.3, 8.8], [6.1, 8.6]], w, p, c);
    traza('der', [[5.1, 8.7], [5.2, 7.0], [6.2, 7.3]], w, p, c);
  };
  kst(0.72, L4, 0x23282d);
  kst(0.54, L5, 0xa5b1a4);
  // birds
  [[7.2, 9.1], [8.4, 8.7], [7.1, 8.3], [9.3, 8.1], [9.0, 9.0], [10.1, 7.6]].forEach(b => {
    linea('der', b[0] - 0.28, b[1] + 0.13, b[0], b[1], 0.1, L3, 0x38334c);
    linea('der', b[0], b[1], b[0] + 0.25, b[1] + 0.18, 0.1, L3, 0x38334c);
  });
  // green brush strokes blending toward the rear volume
  for (let i = 0; i < 9; i++) blob('der', 10.9 + 0.3 * Math.sin(i * 2), 5.5 + i * 0.46, 0.75 + 0.2 * Math.sin(i), 0.12, L3, 0x73a487, 5);
  pano('der', ZM, ZB, 2.8, 7.6, L1, 'liso', 0x76a78a);
  // middle graffiti band
  pano('der', 0.15, 10.4, 2.8, 3.7, L2, 'liso', 0x22262a);
  const banda = (z0, z1, y, r, n, borde, cols) => {
    const s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const c = z0 + (i + 0.5) * s, yy = y + 0.14 * Math.sin(i * 2.1);
      blob('der', c, yy, s * 0.62, r, L4, borde, 6, 0.12);
      blob('der', c, yy, s * 0.5, r - 0.1, L5, cols[i % cols.length], 6, 0.12);
      linea('der', c - s * 0.2, yy - r * 0.45, c + s * 0.15, yy + r * 0.5, 0.07, W + 0.09, borde);
    }
  };
  banda(0.3, 10.2, 4.45, 0.95, 11, 0x20302c, [0x7e9f8e, 0x91a99a, 0x6b8f80]);
  banda(10.7, 16.8, 4.0, 0.85, 8, 0x3b3f6b, [0xc58fa6, 0x8fb0c9, 0xb9738f, 0xa9a5cf]);
  banda(12.6, 16.6, 5.75, 0.5, 5, 0x3f6354, [0x8db59a, 0x9dbba6]);
  // black mural with orange lettering along the base
  pano('der', 0.15, ZB, 0, 2.85, L4, 'liso', BLACK);
  aviso('der', 0.35, 2.4, 2.12, 2.8, L5, 'AL', {fondo: BLACK, tinta: 0xeda02c});
  aviso('der', 0.4, 17.4, 0.25, 2.1, L5, 'CATATUMBO', {fondo: BLACK, tinta: 0xeda02c});
  traza('der', [[18.3, 2.3], [17.85, 1.35], [18.3, 1.4], [17.9, 0.5]], 0.18, L5, 0xeda02c);

  // ---------- rear lower volume with vaulted roof ----------
  techo(0, W, ZM, ZB, 7.61, 'concreto', 0x7b7a73);
  const zc = 14.7, rz = 2.6, rh = 0.95, N = 10;
  for (let i = 0; i < N; i++) {
    const a0 = Math.PI * i / N, a1 = Math.PI * (i + 1) / N;
    const z0 = zc - rz * Math.cos(a0), z1 = zc - rz * Math.cos(a1);
    const y0 = 7.6 + rh * Math.sin(a0), y1 = 7.6 + rh * Math.sin(a1);
    inclinado(0.1, W - 0.1, y0, z0, y1, z1, 'metal', 0x5f6c76);
    [0.1, W - 0.1].forEach(x => cuad([x, 7.58, z0], [x, 7.58, z1], [x, y1, z1], [x, y0, z0], 'liso', 0x2c3846));
    linea('der', z0, y0, z1, y1, 0.06, W - 0.07, 0x8b949a);
  }
  for (let i = 1; i < 12; i++) {
    const z = zc - rz + i * 2 * rz / 12;
    const top = q => 7.6 + rh * Math.sqrt(Math.max(0, 1 - Math.pow((q - zc) / rz, 2)));
    const za = z - 0.22, zb = z + 0.22, h = Math.min(top(za), top(zb));
    linea('der', za, 7.6, zb, h, 0.025, W - 0.08, 0x8b949a);
    linea('der', zb, 7.6, za, h, 0.025, W - 0.08, 0x8b949a);
  }

  // ---------- back and left (inferred) ----------
  rejilla(0.6, W - 0.6, 8.6, 9.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  }, {margenX: 0.45, margenY: 0});
  [[1.2, 2.5], [4.6, 5.9]].forEach(h => rejilla(0.6, W - 0.6, h[0], h[1], 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  }, {margenX: 0.6, margenY: 0}));

  // ---------- rooftop telecom equipment ----------
  const T = H, ST = 0x8b9094, PANEL = 0xd3d6d6;
  const mastil = (x, z, top, r) => {
    caja(x - r, x + r, T, top, z - r, z + r, 'metal', ST);
    caja(x - 0.25, x + 0.25, T, T + 0.12, z - 0.25, z + 0.25, 'concreto', GREY);
  };
  // left mast: cross arms, two panels and whip
  mastil(2.8, 2.2, 12.8, 0.06);
  caja(2.78, 2.82, 12.8, 14.15, 2.18, 2.22, 'metal', ST);
  [11.7, 12.3].forEach(y => caja(1.8, 3.8, y, y + 0.05, 2.17, 2.23, 'metal', ST));
  caja(1.62, 1.86, 11.3, 12.7, 2.05, 2.25, 'liso', PANEL);
  caja(3.52, 3.74, 12.2, 12.85, 2.05, 2.25, 'liso', PANEL);
  caja(3.76, 3.82, 11.2, 12.5, 2.17, 2.23, 'metal', ST);
  caja(2.6, 3.0, 11.2, 11.65, 2.0, 2.2, 'metal', 0x777b7c);
  linea('frente', 1.9, 12.3, 2.8, 11.72, 0.04, 2.19, ST);
  linea('frente', 2.8, 11.72, 3.75, 12.3, 0.04, 2.19, ST);
  // central cluster
  mastil(7.6, 3, 13.1, 0.035);
  [11.3, 11.8].forEach(y => caja(6.85, 8.4, y, y + 0.05, 2.97, 3.03, 'metal', ST));
  [6.8, 7.1, 8.05, 8.35].forEach((x, i) => caja(x - 0.07, x + 0.07, 11.05, 12.25 - 0.15 * (i % 2), 2.85, 3.0, 'liso', PANEL));
  [7.0, 8.2].forEach(x => caja(x - 0.03, x + 0.03, T, 11.85, 2.97, 3.03, 'metal', ST));
  caja(7.4, 7.8, 11.0, 11.4, 2.8, 2.98, 'metal', 0x5e6264);
  // right mast, the tallest
  mastil(11.8, 2.4, 13.9, 0.07);
  caja(12.05, 12.1, 11.7, 14.0, 2.37, 2.43, 'metal', ST);
  [11.75, 12.5, 13.2, 13.8].forEach(y => caja(11.5, 12.15, y, y + 0.05, 2.37, 2.43, 'metal', ST));
  caja(12.04, 12.26, 13.4, 14.1, 2.2, 2.4, 'liso', PANEL);
  caja(11.44, 11.6, 12.2, 13.3, 2.25, 2.42, 'liso', 0xb4b8ba);
  caja(11.45, 11.72, 11.5, 12.05, 2.15, 2.4, 'metal', 0x606568);
  caja(11.95, 12.3, 11.6, 12.15, 2.15, 2.4, 'metal', 0x6e7376);
  // cabinets along the right edge
  caja(13.9, 14.8, T, 11.8, 4.5, 5.4, 'metal', 0xd2d4d2);
  caja(14.0, 14.75, T, 11.35, 5.5, 6.2, 'metal', 0xc2c5c1);
  caja(14.1, 14.7, T, 11.1, 3.3, 4.1, 'metal', 0xa9adad);
  [3.0, 4.25].forEach(z => {
    mastil(14.4, z, 11.9, 0.04);
    caja(14.2, 14.6, 11.2, 11.75, z - 0.16, z + 0.16, 'metal', 0x6b6f70);
  });
  pano('der', 4.58, 5.32, 10.6, 11.7, 14.81, 'metal', 0xe0e2e0);
  // old TV aerial
  caja(14.77, 14.83, T, 12.5, 6.97, 7.03, 'metal', 0xb9bcbc);
  linea('der', 7.0, 12.4, 8.7, 13.0, 0.05, 14.8, 0x9a9d9d);
  for (let i = 0; i < 7; i++) {
    const z = 7.2 + i * 0.22, y = 12.47 + (z - 7.2) * 0.353;
    caja(14.55, 15.05, y - 0.012, y + 0.012, z - 0.012, z + 0.012, 'metal', 0x9a9d9d);
  }
  linea('der', 8.1, 12.79, 8.5, T, 0.025, 14.8, 0x55595d);
}
