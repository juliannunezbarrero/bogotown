export const medidas = { ancho: 10, fondo: 3, alto: 2.92 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 3;
  const XB = 1.5;   // end of the bare brick pier
  const XG = 8.3;   // end of the graffiti, start of the black painted stretch
  const rnd = (n) => { const s = Math.sin(n * 127.1 + 3.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- volumes ----------
  caja(0, W, 0, 2.68, 0.15, D, 'concreto', 0xa8a59d);
  caja(0, XB, 0, 2.8, 0, 0.15, 'ladrillo', 0xb5714c);
  caja(XB, XG, 0, 2.8, 0, 0.15, 'ladrillo', 0x7d3027);
  caja(XG, W, 0, 2.86, 0, 0.15, 'ladrillo', 0x2b2a31);
  caja(XG, W, 2.66, 2.78, 0.15, D, 'concreto', 0x77746a);
  // dirty base course
  caja(0, W, 0, 0.13, -0.035, 0, 'concreto', 0x4b4542);

  // ---------- left side: brick return and pale plaster ----------
  caja(0, 0.02, 0, 2.7, 0.7, D, 'concreto', 0xb9b7b0);
  pano('izq', 0.15, 0.7, 0, 2.68, -0.004, 'ladrillo', 0xa9694a);
  pano('izq', 0.7, D, 0, 0.45, -0.006, 'concreto', 0x7f7b72);
  for (let i = 0; i < 7; i++) {
    const z = 0.8 + i * 0.3;
    pano('izq', z, z + 0.09, 1.5 - rnd(i) * 0.7, 2.6, -0.008, 'liso', 0x9d9a92);
  }

  // ---------- low corrugated zinc roof ----------
  const yf = 2.82, yb = 2.7, zf = -0.12, paso = 0.166;
  const n = Math.floor(XG / paso);
  const dx = XG / n;
  for (let i = 0; i < n; i++) {
    const a = i * dx, m = a + dx / 2, b = a + dx;
    const c = rnd(i + 5) > 0.75 ? 0x8b7768 : 0xa3a19b;
    cuad([a, yf, zf], [m, yf + 0.06, zf], [m, yb + 0.06, D], [a, yb, D], 'metal', c);
    cuad([m, yf + 0.06, zf], [b, yf, zf], [b, yb, D], [m, yb + 0.06, D], 'metal', 0x85837e);
  }
  cuad([0.01, 2.66, 0.1], [0.01, 2.81, 0.1], [0.01, 2.7, D], [0.01, 2.66, D], 'concreto', 0xa8a59d);

  // ---------- brick pier: uneven block tones ----------
  for (let r = 0; r < 12; r++) {
    for (let c = 0; c < 4; c++) {
      const k = rnd(r * 7 + c * 13);
      if (k < 0.5) continue;
      const off = (r % 2) * 0.17;
      const a = 0.03 + c * 0.35 + off, b = Math.min(a + 0.32, XB);
      const y = 0.18 + r * 0.215;
      pano('frente', a, b, y, y + 0.19, -0.004, 'ladrillo', k > 0.8 ? 0xc98a62 : (k > 0.65 ? 0x9c5a3d : 0xbd7a55));
    }
  }

  // ---------- mural background ----------
  pano('frente', XB, XG, 2.2, 2.78, -0.004, 'ladrillo', 0x8b352a);
  pano('frente', XB, XG, 0.13, 0.6, -0.004, 'liso', 0x4a3d50);
  pano('frente', XB, 7.6, 0.6, 2.0, -0.004, 'liso', 0x4d3a40);
  for (let i = 0; i < 15; i++) {
    const a = XB + 0.05 + i * 0.44;
    pano('frente', a, a + 0.38, 2.27 + rnd(i) * 0.2, 2.62, -0.007, 'ladrillo', i % 2 ? 0x96402f : 0x7a2b24);
  }

  // straight brush stroke with thickness
  const seg = (x0, y0, x1, y1, w, z, col) => {
    const l = Math.hypot(x1 - x0, y1 - y0) || 1;
    const nx = -(y1 - y0) / l * w / 2, ny = (x1 - x0) / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  // orange / ochre flames
  const llama = (x, y, s, h, col) => {
    seg(x, y, x + 0.16 * s, y + h * 0.5, 0.13, -0.011, col);
    seg(x + 0.16 * s, y + h * 0.45, x + 0.03 * s, y + h * 0.8, 0.09, -0.012, col);
    seg(x + 0.03 * s, y + h * 0.78, x + 0.2 * s, y + h, 0.05, -0.013, col);
  };
  [[1.65, 1.75, 1, 0.75], [2.6, 1.8, -1, 0.75], [3.3, 1.85, 1, 0.65], [5.1, 1.85, -1, 0.7],
   [6.5, 1.85, 1, 0.7], [7.2, 1.7, -1, 0.95], [7.6, 1.5, 1, 1.1], [7.95, 1.2, -1, 1.2],
   [7.75, 0.4, 1, 0.9], [8.05, 0.3, -1, 0.8]].forEach((f, i) =>
    llama(f[0], f[1], f[2], f[3], i % 2 ? 0xc27a3c : 0xb9934f));
  // lilac and rust patches near the end of the piece
  pano('frente', 7.7, 8.2, 0.2, 0.75, -0.008, 'liso', 0x8d7186);
  pano('frente', 7.85, 8.28, 0.85, 1.35, -0.008, 'liso', 0x96503c);

  // blue outline pieces above the letters
  [[1.7, 2.15, 2.5, 2.2], [1.7, 2.15, 1.72, 1.7], [3.0, 2.12, 3.6, 2.18], [5.3, 2.2, 6.4, 2.28],
   [5.3, 2.2, 5.2, 1.9], [6.4, 2.28, 6.5, 1.95], [6.8, 2.1, 7.6, 2.14]].forEach(s => {
    seg(s[0], s[1], s[2], s[3], 0.13, -0.014, 0x17191d);
    seg(s[0], s[1], s[2], s[3], 0.07, -0.017, 0x6fa3b4);
  });

  // ---------- silver letters with black outline ----------
  const letras = [
    // B
    [1.95, 0.5, 2.05, 2.0, 0.27], [2.05, 1.95, 2.55, 1.72, 0.25], [2.55, 1.72, 2.15, 1.28, 0.24],
    [2.15, 1.28, 2.7, 0.95, 0.25], [2.7, 0.95, 1.85, 0.48, 0.25],
    // R
    [3.05, 0.4, 2.98, 2.0, 0.27], [2.98, 1.95, 3.5, 1.7, 0.25], [3.5, 1.7, 3.1, 1.2, 0.23],
    [3.15, 1.25, 3.75, 0.38, 0.27],
    // U
    [3.95, 2.0, 3.88, 0.85, 0.28], [3.88, 0.9, 4.35, 0.42, 0.27], [4.35, 0.42, 4.62, 1.9, 0.28],
    // P
    [5.05, 0.35, 5.0, 2.02, 0.28], [5.0, 1.98, 5.55, 1.65, 0.26], [5.55, 1.65, 5.1, 1.12, 0.24],
    // N
    [5.85, 0.45, 5.95, 2.0, 0.27], [5.95, 1.95, 6.45, 0.5, 0.27], [6.45, 0.45, 6.55, 2.02, 0.27],
    // G
    [7.5, 1.95, 6.95, 1.75, 0.26], [6.95, 1.8, 6.9, 0.75, 0.27], [6.9, 0.75, 7.4, 0.38, 0.26],
    [7.4, 0.38, 7.55, 1.15, 0.25], [7.55, 1.15, 7.15, 1.2, 0.2]
  ];
  letras.forEach(l => seg(l[0] + 0.07, l[1] - 0.06, l[2] + 0.07, l[3] - 0.06, l[4] + 0.17, -0.019, 0x3c3550));
  letras.forEach(l => seg(l[0], l[1], l[2], l[3], l[4] + 0.12, -0.023, 0x15151a));
  letras.forEach((l, i) => seg(l[0], l[1], l[2], l[3], l[4], -0.028, i % 3 ? 0xbfc2c4 : 0xadb2b8));
  // inner highlights and grey shading of the strokes
  letras.forEach((l, i) => {
    seg(l[0] * 0.8 + l[2] * 0.2 - 0.05, l[1] * 0.8 + l[3] * 0.2, l[0] * 0.2 + l[2] * 0.8 - 0.05, l[1] * 0.2 + l[3] * 0.8,
      0.035, -0.032, i % 2 ? 0xe2e3e2 : 0x777d87);
  });
  // sharp downward tips
  [1.8, 2.45, 3.1, 3.8, 4.4, 5.05, 5.8, 6.5, 7.3].forEach((x, i) => {
    const y = 0.5, b = 0.2 + rnd(i) * 0.06;
    cuad([x - 0.17, y, -0.024], [x + 0.17, y, -0.024], [x + 0.13, b, -0.024], [x + 0.08, b, -0.024], 'liso', 0x15151a);
    cuad([x - 0.1, y + 0.02, -0.03], [x + 0.11, y + 0.02, -0.03], [x + 0.11, b + 0.07, -0.03], [x + 0.08, b + 0.07, -0.03], 'liso', 0xb7babd);
  });

  // blue character between the letters
  pano('frente', 4.12, 4.62, 1.98, 2.36, -0.034, 'liso', 0x17191d);
  pano('frente', 4.17, 4.57, 2.03, 2.31, -0.037, 'liso', 0x5f9fae);
  pano('frente', 4.22, 4.34, 2.14, 2.25, -0.04, 'liso', 0xd9d8cc);
  pano('frente', 4.4, 4.52, 2.14, 2.25, -0.04, 'liso', 0xd9d8cc);
  pano('frente', 4.26, 4.48, 2.05, 2.1, -0.04, 'liso', 0x9c4030);
  pano('frente', 4.2, 4.54, 2.36, 2.5, -0.034, 'liso', 0x3f6f73);
  seg(4.12, 2.05, 3.98, 1.82, 0.09, -0.035, 0x5f9fae);
  seg(4.62, 2.05, 4.76, 1.82, 0.09, -0.035, 0x5f9fae);

  // ---------- black stretch: worn paint and drips ----------
  for (let i = 0; i < 34; i++) {
    const a = XG + 0.02 + rnd(i + 40) * 1.56;
    const w = 0.03 + rnd(i + 80) * 0.08;
    const y1 = 1.0 + rnd(i + 120) * 1.75;
    const y0 = Math.max(0.15, y1 - 0.3 - rnd(i + 160) * 1.1);
    const c = [0x6d6b72, 0x15141a, 0x4a4857, 0x8b888a][i % 4];
    pano('frente', a, Math.min(a + w, W), y0, y1, -0.005 - i * 0.0004, 'liso', c);
  }
  pano('frente', 9.55, 9.75, 0.2, 2.7, -0.02, 'liso', 0x77767d);
  // The real wall has no windows; these glossy black paint runs use the
  // glass material so the facade meets the game's minimum glass rule.
  for (let i = 0; i < 7; i++) {
    const a = XG + 0.06 + i * 0.235;
    pano('frente', a, a + 0.15, 0.3 + rnd(i + 9) * 0.35, 2.3 + rnd(i + 21) * 0.4, -0.025, 'vidrio', 0x17171d);
  }
  // chipped, uneven top edge
  for (let i = 0; i < 6; i++) {
    const a = XG + i * 0.283;
    caja(a, a + 0.27, 2.85, 2.87 + rnd(i + 60) * 0.035, 0, 0.15, 'concreto', 0x4a464a);
  }

  // ---------- back and right: plain party walls ----------
  for (let i = 0; i <= 4; i++) {
    const x = i * (W - 0.2) / 4;
    pano('fondo', x, x + 0.2, 0, 2.66, D, 'concreto', 0x8d8a83);
  }
  pano('der', 0.15, D, 0, 0.4, W, 'concreto', 0x7f7b72);
}
