export const medidas = { ancho: 20.5, fondo: 30.6, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The tall billboard pole stands just beyond the right limit of the lot, so it is not modelled.
  const H = 5.9;

  // ---------- flat mural drawing helpers (on the front wall) ----------
  const q = (a, b, c, d, p, col) => cuad([a[0], a[1], p], [b[0], b[1], p], [c[0], c[1], p], [d[0], d[1], p], 'liso', col);
  const elipse = (cx, cy, rx, ry, p, col, n = 16) => {
    const pt = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2) q([cx, cy], pt(i), pt(i + 1), pt(i + 2), p, col);
  };
  const trazo = (a, b, w, p, col) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
    const ux = dx / l * w, uy = dy / l * w;
    q([a[0] - ux - uy, a[1] - uy + ux], [b[0] + ux - uy, b[1] + uy + ux],
      [b[0] + ux + uy, b[1] + uy - ux], [a[0] - ux + uy, a[1] - uy - ux], p, col);
  };
  const linea = (pts, w, p, col) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i], pts[i + 1], w, p, col);
  };
  const flor = (cx, cy, r, p, col, centro) => {
    for (let i = 0; i < 5; i++) {
      const t = Math.PI / 2 + i * 2 * Math.PI / 5;
      const c = Math.cos(t), s = Math.sin(t);
      q([cx, cy], [cx + r * 0.65 * c - r * 0.35 * s, cy + r * 0.65 * s + r * 0.35 * c],
        [cx + r * c, cy + r * s], [cx + r * 0.65 * c + r * 0.35 * s, cy + r * 0.65 * s - r * 0.35 * c], p, col);
    }
    elipse(cx, cy, r * 0.22, r * 0.22, p - 0.006, centro, 8);
  };
  const corona = (cx, cy, rx, ry, n, largo, p, colores) => {
    for (let i = 0; i < n; i++) {
      const t = i * 2 * Math.PI / n;
      const x = cx + rx * Math.cos(t), y = cy + ry * Math.sin(t);
      const d = t + 1.1, c = Math.cos(d) * largo, s = Math.sin(d) * largo;
      q([x - c, y - s], [x - s * 0.4, y + c * 0.4], [x + c, y + s], [x + s * 0.4, y - c * 0.4], p, colores[i % colores.length]);
    }
  };

  // ---------- low body and perimeter walls ----------
  caja(0.2, 19.7, 0, 4.5, 0.3, 28.5, 'concreto', 0x8f8a80);
  techo(0.2, 19.7, 0.3, 28.5, 4.52, 'metal', 0x85888a);
  for (let i = 0; i < 10; i++) caja(0.6 + i * 1.08, 0.66 + i * 1.08, 4.5, 4.58, 0.3, 9.9, 'metal', 0x74787a);
  cuad([20.45, 0, 0.3], [19.82, 0, 28.5], [19.82, 4.7, 28.5], [20.45, 4.7, 0.3], 'concreto', 0x9a8f7c);
  cuad([20.45, 4.7, 0.3], [19.82, 4.7, 28.5], [19.6, 4.7, 28.5], [19.6, 4.7, 0.3], 'concreto', 0x8b8375);
  cuad([19.6, 0, 28.5], [19.82, 0, 28.5], [19.82, 4.7, 28.5], [19.6, 4.7, 28.5], 'concreto', 0x9a8f7c);

  // ---------- mural wall ----------
  caja(0, 20.48, 0, H, 0, 0.3, 'concreto', 0xa9a79f);
  caja(0, 20.48, H, H + 0.06, 0, 0.3, 'concreto', 0x77736b);
  pano('frente', 0, 20.48, 0, 0.12, -0.014, 'concreto', 0x6d675e);

  // purple section
  pano('frente', 0, 2.8, 0.12, H, -0.01, 'liso', 0x3c3580);
  pano('frente', 0, 2.8, 0.12, 1.1, -0.018, 'liso', 0x4a4590);
  elipse(0.42, 1.25, 0.4, 0.8, -0.028, 0xb8405a);
  elipse(0.36, 1.35, 0.26, 0.52, -0.036, 0xdb8593);
  aviso('frente', 0.25, 1.75, 2.42, 2.82, -0.026, '?   /', { fondo: 0x3c3580, tinta: 0xc9b98a });
  aviso('frente', 1.05, 2.35, 1.55, 1.95, -0.026, 'ABORTO', { fondo: 0x3c3580, tinta: 0xd8d8ea });
  aviso('frente', 1.05, 2.35, 1.12, 1.52, -0.026, 'LIBRE', { fondo: 0x3c3580, tinta: 0xd8d8ea });
  // silver bubble graffiti
  const burb = [[0.75, 4.45, 0.42, 0.52], [1.2, 4.2, 0.42, 0.55], [1.65, 4.25, 0.45, 0.6], [1.95, 4.65, 0.25, 0.25]];
  for (const b of burb) elipse(b[0], b[1], b[2], b[3], -0.03, 0x14141c, 12);
  for (const b of burb) elipse(b[0], b[1], b[2] - 0.08, b[3] - 0.08, -0.04, 0xcfd1d6, 12);
  linea([[0.95, 4.65], [0.65, 4.5], [0.9, 4.3], [0.6, 4.15]], 0.025, -0.05, 0x14141c);
  linea([[1.15, 4.0], [1.25, 4.45], [1.4, 4.05]], 0.025, -0.05, 0x14141c);
  linea([[1.85, 4.45], [1.55, 4.35], [1.8, 4.2], [1.55, 4.0]], 0.025, -0.05, 0x14141c);

  // peeling pale section over a checkerboard of posters
  pano('frente', 2.8, 5.65, 3.05, H, -0.01, 'liso', 0xaeb9c3);
  const parches = [[3.3, 3.5, 0.5, 0.35], [4.1, 4.9, 0.6, 0.3], [4.7, 3.4, 0.5, 0.45], [3.6, 5.3, 0.4, 0.25], [5.0, 4.4, 0.35, 0.4], [3.9, 4.0, 0.35, 0.3]];
  parches.forEach((r, i) => pano('frente', r[0], r[0] + r[2], r[1], r[1] + r[3], -0.018, 'liso', [0x8c8071, 0xc6cdd2, 0x6f8193][i % 3]));
  const dam = [0xb9683a, 0x4d7550, 0x3b6488, 0xa8b2b8];
  rejilla(2.8, 5.65, 0.12, 2.95, 5, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.012, 'liso', dam[(i * 3 + j * 2 + (i * j) % 3) % 4]);
  }, { margenX: 0.025, margenY: 0.025 });
  linea([[2.75, 4.7], [3.15, 4.45], [2.75, 4.2], [3.2, 3.95], [2.8, 3.65], [3.15, 3.3], [2.8, 2.9]], 0.07, -0.032, 0xc98a2c);
  linea([[2.95, 4.8], [2.95, 2.75]], 0.04, -0.038, 0x5b3a1c);

  // blue and orange poster grid
  pano('frente', 5.65, 17.95, 0.12, H, -0.008, 'liso', 0x8fa3ab);
  const azul = [0x2f608f, 0x3a6f9c, 0x29527c], naranja = [0xc9823c, 0xd49a50, 0xb9713a];
  rejilla(5.65, 17.95, 0.12, H, 22, 8, (a0, a1, y0, y1, i, j) => {
    const f = (i * 0.55 - j * 1.25 + 40) % 5;
    let c = f < 1.9 ? naranja[(i + j) % 3] : azul[(i * 2 + j) % 3];
    if (j === 7 && i > 16) c = 0x5d8059;
    if (j < 2 && (i * 7 + j * 5) % 11 === 0) c = 0xb5bdbd;
    pano('frente', a0, a1, y0, y1, -0.014, 'liso', c);
    if (f >= 1.9) pano('frente', a0 + 0.12, a1 - 0.12, y0 + 0.16, y1 - 0.14, -0.02, 'liso', (i + j) % 2 ? 0x5d8bad : 0x1f4166);
  }, { margenX: 0.022, margenY: 0.022 });
  const diag = [[9.2, 3.5, 11.9, 4.6], [9.5, 4.6, 12.0, 5.5], [10.8, 2.2, 13.6, 2.8], [13.0, 5.3, 15.4, 5.65], [14.0, 1.2, 17.3, 1.9], [10.6, 1.0, 12.4, 1.6]];
  diag.forEach((d, i) => q([d[0], d[1]], [d[2], d[3]], [d[2] - 0.2, d[3] + 0.3], [d[0] + 0.3, d[1] + 0.32], -0.028, naranja[i % 3]));
  pano('frente', 15.2, 16.7, 0.65, 0.95, -0.03, 'liso', 0xb9bfbd);

  // right end background
  pano('frente', 17.95, 20.48, 0.12, H, -0.01, 'liso', 0xa69a85);
  rejilla(17.95, 20.48, 0.12, 2.95, 4, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.016, 'liso', [0xb58a56, 0x9da39d, 0x5b7a8c][(i + j * 2) % 3]);
  }, { margenX: 0.03, margenY: 0.03 });

  // horizontal joint of the wall
  caja(0, 20.48, 2.95, 3.05, -0.035, 0, 'concreto', 0x34384a);

  // ---------- portrait 1: old man in a green wreath ----------
  {
    const cx = 7.15, cy = 2.55;
    elipse(cx, cy, 1.95, 2.42, -0.042, 0x1c2440, 24);
    elipse(cx, cy, 1.85, 2.3, -0.048, 0x8d9c33, 24);
    elipse(cx, cy, 1.5, 1.95, -0.054, 0x1c2440, 24);
    elipse(cx, cy, 1.42, 1.86, -0.06, 0x7fb0cf, 24);
    corona(cx, cy, 1.68, 2.12, 22, 0.3, -0.062, [0x5f7a28, 0xb4b94a, 0x39521f]);
    q([6.1, 1.4], [7.0, 0.85], [8.1, 1.0], [7.9, 1.75], -0.066, 0x1e3152);
    q([6.55, 2.6], [6.75, 1.5], [7.8, 1.45], [7.9, 2.6], -0.07, 0x8fa0b4);
    elipse(7.25, 2.75, 0.85, 1.15, -0.074, 0x9fadbe);
    elipse(6.95, 3.55, 0.92, 0.62, -0.078, 0xe4e2dc);
    elipse(6.42, 2.85, 0.24, 0.42, -0.08, 0x24304c, 12);
    q([6.65, 2.6], [6.95, 1.6], [7.15, 1.7], [6.95, 3.1], -0.082, 0x35435f);
    q([7.05, 3.1], [7.5, 3.0], [7.5, 2.9], [7.05, 2.92], -0.084, 0x1c2440);
    q([7.65, 3.0], [8.0, 3.08], [8.0, 2.92], [7.65, 2.88], -0.084, 0x1c2440);
    linea([[7.62, 2.95], [7.75, 2.4], [7.5, 2.35]], 0.03, -0.084, 0x24304c);
    linea([[7.3, 2.05], [7.8, 2.08]], 0.035, -0.084, 0x24304c);
    linea([[7.15, 2.4], [7.2, 1.95]], 0.025, -0.084, 0x24304c);
    linea([[6.9, 3.35], [7.8, 3.38]], 0.02, -0.084, 0x7f8895);
    flor(6.5, 4.55, 0.42, -0.084, 0xd9b23a, 0x7b3c1c);
    flor(7.2, 4.72, 0.48, -0.084, 0xe5c04a, 0x7b3c1c);
    flor(7.9, 4.45, 0.36, -0.084, 0xd9b23a, 0x7b3c1c);
    flor(6.9, 0.7, 0.42, -0.084, 0xe5c04a, 0x7b3c1c);
    flor(7.65, 0.72, 0.42, -0.084, 0xd9b23a, 0x7b3c1c);
  }

  // raised hand
  {
    const dedos = [[[9.5, 1.1], [9.25, 1.8]], [[9.75, 1.2], [9.7, 2.1]], [[10.0, 1.2], [10.15, 2.05]], [[10.2, 1.05], [10.5, 1.7]], [[10.1, 0.7], [10.7, 0.95]]];
    for (const d of dedos) trazo(d[0], d[1], 0.14, -0.044, 0x1d2b48);
    elipse(9.8, 0.85, 0.55, 0.65, -0.044, 0x1d2b48);
    for (const d of dedos) trazo(d[0], d[1], 0.095, -0.052, 0xa9bccd);
    elipse(9.8, 0.85, 0.49, 0.59, -0.052, 0xa9bccd);
    linea([[9.5, 0.95], [9.85, 0.75], [9.95, 0.4]], 0.02, -0.06, 0x1d2b48);
    linea([[9.6, 1.15], [10.15, 0.95]], 0.02, -0.06, 0x1d2b48);
  }

  // turquoise bowl
  q([11.9, 1.0], [12.4, 0.35], [13.7, 0.35], [14.2, 1.0], -0.04, 0x1f4a5c);
  q([12.1, 0.92], [12.5, 0.45], [13.6, 0.45], [14.0, 0.92], -0.048, 0x4fb0b5);

  // ---------- SAKS lettering ----------
  pano('frente', 12.15, 17.95, 3.12, 4.98, -0.04, 'liso', 0xbcc3c8);
  {
    const S = x => [[x + 0.95, 4.55], [x + 0.35, 4.62], [x + 0.2, 4.25], [x + 0.9, 3.95], [x + 0.8, 3.55], [x + 0.15, 3.55]];
    const letras = [
      S(12.4),
      [[13.8, 3.55], [14.2, 4.6], [14.65, 3.55]],
      [[13.98, 3.85], [14.45, 3.85]],
      [[15.05, 4.62], [15.05, 3.55]],
      [[15.85, 4.6], [15.15, 4.08], [15.9, 3.55]],
      S(16.15)
    ];
    for (const l of letras) linea(l, 0.235, -0.05, 0x101014);
    for (const l of letras) linea(l, 0.16, -0.06, 0xe9e9e6);
  }
  linea([[17.75, 4.8], [17.5, 4.65], [17.75, 4.5], [17.5, 4.35]], 0.03, -0.055, 0x2a2622);
  linea([[17.5, 4.2], [17.8, 4.2], [17.65, 4.2], [17.65, 3.85]], 0.03, -0.055, 0x2a2622);
  linea([[17.8, 3.7], [17.5, 3.7], [17.5, 3.3], [17.8, 3.3]], 0.03, -0.055, 0x2a2622);

  // ---------- portrait 2: laurel, banner and red flowers ----------
  {
    const cx = 19.18, cy = 2.95;
    elipse(cx, cy, 1.18, 1.95, -0.042, 0x33204a, 20);
    elipse(cx, cy, 0.82, 1.5, -0.05, 0x58a9c8, 20);
    corona(cx, cy, 0.95, 1.65, 22, 0.27, -0.056, [0x6f8f35, 0x3f6a34, 0x9aa83e, 0x4b2c5e]);
    q([18.55, 1.75], [19.85, 1.75], [19.6, 2.35], [18.85, 2.35], -0.06, 0x2c2450);
    q([18.98, 2.7], [19.0, 1.95], [19.4, 1.95], [19.45, 2.7], -0.064, 0xb9c0d2);
    elipse(19.2, 3.0, 0.42, 0.68, -0.068, 0xdadde4);
    elipse(19.15, 3.6, 0.55, 0.36, -0.072, 0x3b3263);
    q([18.75, 3.5], [18.8, 2.7], [18.95, 2.6], [19.0, 3.5], -0.074, 0x3b3263);
    linea([[19.05, 3.12], [19.2, 3.12]], 0.03, -0.076, 0x2c2450);
    linea([[19.36, 3.12], [19.5, 3.12]], 0.03, -0.076, 0x2c2450);
    linea([[19.3, 3.0], [19.38, 2.78]], 0.02, -0.076, 0x2c2450);
    linea([[19.15, 2.58], [19.38, 2.58]], 0.025, -0.076, 0x2c2450);
    flor(18.55, 4.55, 0.33, -0.07, 0xa92a4c, 0xe0b040);
    flor(19.18, 4.8, 0.38, -0.07, 0xc23a55, 0xe0b040);
    flor(19.8, 4.55, 0.33, -0.07, 0xa92a4c, 0xe0b040);
    const cinta = [[18.02, 1.65], [18.45, 1.3], [18.9, 1.12], [19.45, 1.12], [19.9, 1.3], [20.33, 1.65]];
    for (let i = 0; i < 5; i++) {
      const a = cinta[i], b = cinta[i + 1];
      q([a[0], a[1] - 0.06], [b[0], b[1] - 0.06], [b[0], b[1] + 0.5], [a[0], a[1] + 0.5], -0.078, 0x3a2430);
      q([a[0], a[1]], [b[0], b[1]], [b[0], b[1] + 0.44], [a[0], a[1] + 0.44], -0.084, i % 4 === 0 ? 0xb87a2c : 0xd9ad45);
    }
    aviso('frente', 18.6, 19.75, 1.25, 1.48, -0.09, 'EDUARDO GARZON', { fondo: 0xd9ad45, tinta: 0x3a2430 });
    flor(19.18, 0.65, 0.45, -0.07, 0xb83342, 0xe5c04a);
    flor(18.72, 0.72, 0.28, -0.064, 0xd0912f, 0x5b2440);
    flor(19.64, 0.72, 0.28, -0.064, 0xd0912f, 0x5b2440);
  }

  // ---------- pink shed with blue party wall, right behind the mural ----------
  const PX0 = 11.4, PX1 = 17.5, PZ0 = 0.5, PZ1 = 16;
  caja(PX0, PX1, 0, 6.4, PZ0, PZ1, 'concreto', 0xb99aa0);
  cuad([PX0, 6.4, PZ0], [PX1, 6.4, PZ0], [PX1, 7.6, PZ0], [PX0, 6.6, PZ0], 'concreto', 0xb99aa0);
  cuad([PX1, 6.4, PZ0], [PX1, 6.4, PZ1], [PX1, 7.6, PZ1], [PX1, 7.6, PZ0], 'liso', 0x6d92bd);
  pano('der', PZ0, PZ1, 4.5, 6.4, PX1 + 0.015, 'liso', 0x6d92bd);
  cuad([PX0, 6.4, PZ0], [PX0, 6.4, PZ1], [PX0, 6.6, PZ1], [PX0, 6.6, PZ0], 'concreto', 0x9c8a86);
  cuad([PX0, 6.6, PZ0], [PX1, 7.6, PZ0], [PX1, 7.6, PZ1], [PX0, 6.6, PZ1], 'metal', 0x7d7a76);
  cuad([PX0, 6.52, PZ0 - 0.03], [PX1, 7.52, PZ0 - 0.03], [PX1, 7.64, PZ0 - 0.03], [PX0, 6.64, PZ0 - 0.03], 'liso', 0x54403c);
  caja(PX1, PX1 + 0.06, 7.5, 7.62, PZ0, PZ1, 'concreto', 0x5c6674);

  // ---------- grey-brown rear volume, left ----------
  caja(2.7, 7.2, 0, 9.75, 10.3, 28.5, 'concreto', 0x7c7161);
  techo(2.8, 7.2, 10.4, 28.4, 9.78, 'concreto', 0x77736c);
  caja(2.65, 7.2, 9.75, 9.9, 10.25, 10.45, 'concreto', 0x5e564b);
  caja(2.65, 2.85, 9.75, 9.9, 10.45, 28.5, 'concreto', 0x5e564b);
  caja(2.85, 7.2, 9.75, 9.9, 28.3, 28.5, 'concreto', 0x5e564b);
  ventana('frente', 6.45, 7.1, 8.75, 9.4, 10.3, { vidrio: 0x3c5f8c, marco: 0xb8b8b0, nx: 2 });
  // courtyard windows (inferred): below the sight line over the mural wall, so not visible in the photos
  for (const x of [3.0, 5.15]) {
    ventana('frente', x, x + 1.8, 4.8, 6.25, 10.3, { vidrio: 0x46525a, marco: 0x8a857b, nx: 3, ny: 2 });
    ventana('frente', x, x + 1.8, 6.5, 7.8, 10.3, { vidrio: 0x46525a, marco: 0x8a857b, nx: 3, ny: 2 });
  }
  // satellite dishes
  for (const d of [[3.3, 0.24], [4.2, 0.32]]) {
    caja(d[0] - 0.03, d[0] + 0.03, 9.75, 10.35, 10.8, 10.86, 'metal', 0x77777a);
    elipse(d[0], 10.35, d[1], d[1], 10.79, 0xb7b9bb, 12);
  }

  // ---------- brick house, centre ----------
  const BX0 = 7.2, BX1 = 11.3, BM = 9.2, BZ0 = 10, BZ1 = 28.5;
  caja(BX0, BX1, 0, 10.6, BZ0, BZ1, 'concreto', 0x94836a);
  pano('frente', BX0, BX1, 4.5, 10.6, BZ0 - 0.015, 'ladrillo', 0x8d5141);
  for (const z of [BZ0 - 0.015, BZ1]) {
    const mat = z < 15 ? 'ladrillo' : 'concreto', col = z < 15 ? 0x8d5141 : 0x94836a;
    cuad([BX0, 10.6, z], [BM, 10.6, z], [BM, 11.5, z], [BX0, 10.95, z], mat, col);
    cuad([BM, 10.6, z], [BX1, 10.6, z], [BX1, 11.0, z], [BM, 11.5, z], mat, col);
  }
  cuad([BX0, 10.6, BZ0], [BX0, 10.6, BZ1], [BX0, 10.95, BZ1], [BX0, 10.95, BZ0], 'ladrillo', 0x855040);
  cuad([BX1, 10.6, BZ0], [BX1, 10.6, BZ1], [BX1, 11.0, BZ1], [BX1, 11.0, BZ0], 'concreto', 0x94836a);
  pano('izq', BZ0, 10.3, 4.5, 10.6, BX0 - 0.012, 'ladrillo', 0x855040);
  // gable roof with dark overhanging edge
  const rz0 = BZ0 - 0.25, rz1 = BZ1 + 0.1;
  cuad([BX0 - 0.15, 10.91, rz0], [BM, 11.52, rz0], [BM, 11.52, rz1], [BX0 - 0.15, 10.91, rz1], 'metal', 0x6b5a50);
  cuad([BM, 11.52, rz0], [BX1 + 0.3, 10.94, rz0], [BX1 + 0.3, 10.94, rz1], [BM, 11.52, rz1], 'metal', 0x6b5a50);
  cuad([BX0 - 0.15, 10.79, rz0], [BM, 11.4, rz0], [BM, 11.54, rz0], [BX0 - 0.15, 10.93, rz0], 'liso', 0x3b332e);
  cuad([BM, 11.4, rz0], [BX1 + 0.3, 10.82, rz0], [BX1 + 0.3, 10.96, rz0], [BM, 11.54, rz0], 'liso', 0x3b332e);
  caja(BX1, BX1 + 0.28, 10.72, 10.88, BZ0 - 0.2, 16, 'concreto', 0x4a413a);
  // weathered concrete frame
  caja(BX1 - 0.4, BX1, 4.5, 10.6, BZ0 - 0.06, BZ0, 'concreto', 0x7b6a58);
  caja(BX0, BX1, 8.42, 8.62, BZ0 - 0.05, BZ0, 'concreto', 0x74594b);
  caja(9.85, 10.02, 4.5, 8.42, BZ0 - 0.05, BZ0, 'concreto', 0x74594b);
  ventana('frente', 8.0, 9.75, 6.85, 8.32, BZ0 - 0.015, { vidrio: 0x39434a, marco: 0x5b5148, nx: 4, ny: 3 });
  ventana('frente', 10.1, 10.82, 7.1, 8.3, BZ0 - 0.015, { vidrio: 0x39434a, marco: 0x5b5148, ny: 2 });
  // lower courtyard windows (inferred), hidden from the street by the mural wall
  ventana('frente', 7.5, 9.75, 4.8, 6.45, BZ0 - 0.015, { vidrio: 0x39434a, marco: 0x5b5148, nx: 4, ny: 3 });
  ventana('frente', 10.1, 10.82, 4.8, 6.45, BZ0 - 0.015, { vidrio: 0x39434a, marco: 0x5b5148, ny: 3 });
  // windowed right side
  for (let i = 0; i < 3; i++) {
    const z = 10.6 + i * 1.75;
    ventana('der', z, z + 1.25, 8.5, 10.2, BX1, { vidrio: 0x46525a, marco: 0x5d564b, nx: 3, ny: 3 });
  }
  caja(BX1, BX1 + 0.12, 8.2, 8.35, 10.2, 16, 'concreto', 0x6d604f);
  caja(BX1, BX1 + 0.1, 6.5, 10.7, 15.75, 15.87, 'metal', 0x4c4a47);

  // ---------- beige rear volume, right ----------
  const GX1 = 18.6, GZ0 = 16, GH = 11.5;
  caja(BX1, GX1, 0, GH, GZ0, 28.5, 'concreto', 0x9a8a6c);
  techo(BX1, GX1, GZ0, 28.5, GH + 0.02, 'concreto', 0x7f796e);
  caja(BX1 + 0.3, GX1 + 0.05, GH, GH + 0.18, GZ0 - 0.05, GZ0 + 0.2, 'concreto', 0x5a5146);
  caja(GX1 - 0.2, GX1 + 0.05, GH, GH + 0.18, GZ0 + 0.2, 28.5, 'concreto', 0x5a5146);
  caja(BX1 + 0.3, GX1 - 0.2, GH, GH + 0.18, 28.3, 28.5, 'concreto', 0x5a5146);
  pano('der', 21.5, 28.5, 4.5, GH, GX1 + 0.015, 'concreto', 0x73685a);
  ventana('frente', 12.6, 13.5, 8.1, 9.3, GZ0, { vidrio: 0x4b5a63, marco: 0xa7a298, nx: 2 });
  ventana('frente', 15.4, 17.0, 8.1, 9.5, GZ0, { vidrio: 0x4b5a63, marco: 0xa7a298, nx: 3, ny: 2 });
  // water stains under the parapet
  for (let i = 0; i < 7; i++) {
    const x = 11.9 + i * 0.93;
    pano('frente', x, x + 0.35, GH - 0.35 - (i * 3 % 4) * 0.17, GH, GZ0 - 0.012, 'concreto', 0x7a6d58);
  }
  // water tank
  {
    const cx = 16.3, cz = 17.4, r = 0.45, y0 = GH, y1 = 12.35, n = 10;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r * Math.cos(a), y0, cz + r * Math.sin(a)], [cx + r * Math.cos(b), y0, cz + r * Math.sin(b)],
        [cx + r * Math.cos(b), y1, cz + r * Math.sin(b)], [cx + r * Math.cos(a), y1, cz + r * Math.sin(a)], 'concreto', 0x8a867c);
    }
    for (let i = 0; i < n; i += 2) {
      const f = k => [cx + r * Math.cos(k * 2 * Math.PI / n), y1, cz + r * Math.sin(k * 2 * Math.PI / n)];
      cuad([cx, y1, cz], f(i), f(i + 1), f(i + 2), 'concreto', 0x9a968c);
    }
  }
  // TV antenna
  caja(14.38, 14.43, GH, 13.95, 16.6, 16.65, 'metal', 0x6d6d6d);
  caja(13.95, 14.86, 13.75, 13.79, 16.6, 16.64, 'metal', 0x6d6d6d);
  for (let i = 0; i < 5; i++) caja(14.0 + i * 0.2, 14.03 + i * 0.2, 13.75, 13.79, 16.35, 16.9, 'metal', 0x6d6d6d);

  // ---------- back facade (inferred) ----------
  for (const y of [1.2, 4.9, 8.0]) {
    ventana('fondo', 3.6, 5.0, y, y + 1.3, 28.5, { vidrio: 0x46525a, marco: 0x8a857b, nx: 2 });
    ventana('fondo', 8.4, 10.0, y, y + 1.3, 28.5, { vidrio: 0x46525a, marco: 0x8a857b, nx: 2 });
    ventana('fondo', 12.6, 14.1, y, y + 1.3, 28.5, { vidrio: 0x46525a, marco: 0x8a857b, nx: 2 });
    ventana('fondo', 15.8, 17.3, y, y + 1.3, 28.5, { vidrio: 0x46525a, marco: 0x8a857b, nx: 2 });
  }
}
