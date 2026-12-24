export const medidas = { ancho: 24.3, fondo: 13.4, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 15.25, XG = 18.3, X1 = 24.05, ZB = 13.35;
  const NEGRO = 0x1d1c1f, ZINC = 0x8b8e90, PANEL = 0x55534f, CREMA = 0xb9b4a6;
  // roof height of the graffiti shed: rises to the right, falls to the back
  const H = (x, z) => 5.75 + 0.85 * (x - X0) / (X1 - X0) - 0.6 * z / 13.4;

  // drawing helpers for the painted walls (front face)
  const trazo = (ax, ay, bx, by, w, z, c) => {
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', c);
  };
  const linea = (pts, w, z, c) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, c);
  };
  const disco = (cx, cy, rx, ry, z, c) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const xa = Math.max(0.01, rx * Math.cos(a)), xb = Math.max(0.01, rx * Math.cos(b));
      const ya = cy + ry * Math.sin(a), yb = cy + ry * Math.sin(b);
      cuad([cx - xa, ya, z], [cx + xa, ya, z], [cx + xb, yb, z], [cx - xb, yb, z], 'liso', c);
    }
  };

  // ===== RIGHT WING: two-level shed with the graffiti wall =====
  caja(XG, X1, 0, 3.7, 0, ZB, 'concreto', 0xaaa79d);
  caja(X0, XG, 0, 3.7, 0.7, ZB, 'liso', 0x242325);
  caja(X0, X1, 3.7, 4.95, 0, ZB, 'metal', PANEL);

  // walls up to the sloping roof
  const XV = 20.3;
  cuad([X0, 4.95, 0], [XV, 4.95, 0], [XV, H(XV, 0), 0], [X0, H(X0, 0), 0], 'metal', PANEL);
  cuad([XV, 4.95, 0], [XV, 4.95, 0.9], [XV, H(XV, 0.9), 0.9], [XV, H(XV, 0), 0], 'metal', 0x3a3937);
  cuad([XV, 4.95, 0.9], [X1, 4.95, 0.9], [X1, H(X1, 0.9), 0.9], [XV, H(XV, 0.9), 0.9], 'liso', 0x1b1b1d);
  cuad([X0, 4.95, 0], [X0, 4.95, ZB], [X0, H(X0, ZB), ZB], [X0, H(X0, 0), 0], 'metal', 0x77797a);
  cuad([X1, 4.95, 0], [X1, 4.95, ZB], [X1, H(X1, ZB), ZB], [X1, H(X1, 0), 0], 'metal', 0x9a9fa3);
  cuad([X0, 4.95, ZB], [X1, 4.95, ZB], [X1, H(X1, ZB), ZB], [X0, H(X0, ZB), ZB], 'metal', 0x85888a);

  // dark opening under the roof
  ventana('frente', XV + 0.1, X1 - 0.2, 4.98, 5.95, 0.88, {vidrio: 0x17191c, marco: 0x2e2d2c, grosor: 0.05, nx: 4, ny: 1});
  // duct inside the opening
  caja(22.3, 23.1, 5.55, 5.75, 0.25, 0.9, 'metal', 0x9b9b96);
  caja(22.5, 23.7, 4.95, 5.2, 0.3, 0.8, 'metal', 0x5b5a57);

  // corrugated roof with overhang and fascia
  const ZF = -0.4;
  cuad([X0, H(X0, ZF) + 0.04, ZF], [X1, H(X1, ZF) + 0.04, ZF], [X1, H(X1, ZB) + 0.04, ZB], [X0, H(X0, ZB) + 0.04, ZB], 'metal', 0x85878a);
  cuad([X0, H(X0, ZF) - 0.06, ZF], [X1, H(X1, ZF) - 0.06, ZF], [X1, H(X1, ZF) + 0.05, ZF], [X0, H(X0, ZF) + 0.05, ZF], 'metal', 0x4d4c4b);
  cuad([X0, H(X0, ZF) - 0.02, ZF], [X1, H(X1, ZF) - 0.02, ZF], [X1, H(X1, 0) - 0.02, 0], [X0, H(X0, 0) - 0.02, 0], 'metal', 0x3c3a39);
  for (let x = X0 + 0.15; x < X1 - 0.15; x += 0.4) {
    cuad([x, H(x, ZF) + 0.06, ZF], [x + 0.12, H(x + 0.12, ZF) + 0.06, ZF], [x + 0.12, H(x + 0.12, ZB) + 0.06, ZB], [x, H(x, ZB) + 0.06, ZB], 'metal', 0x6c6e71);
  }

  // upper panel joints, poles and frames
  for (const x of [16.9, 18.5, 21.9]) {
    const top = x < XV ? H(x, 0) - 0.05 : 4.95;
    pano('frente', x, x + 0.04, 3.72, top, -0.015, 'metal', 0x2f2e2d);
  }
  pano('frente', X0, 16.7, 4.6, 5.65, -0.01, 'metal', 0x625d55);
  pano('frente', 19.9, XV, 4.95, 5.95, -0.012, 'metal', 0x68665f);
  caja(19.75, 19.85, 3.7, H(19.8, 0), -0.08, 0, 'metal', 0xaaa9a3);
  caja(XV, X1, 4.9, 4.97, -0.03, 0.05, 'metal', 0x716e68);
  // yellow corner post
  caja(X1 - 0.16, X1, 3.7, H(X1 - 0.16, 0), -0.05, 0.12, 'liso', 0xb59448);

  // concrete beam, brick band and lower lintel
  caja(X0, X1, 3.5, 3.72, -0.12, 0.7, 'concreto', CREMA);
  caja(X0, X1, 3.42, 3.5, -0.03, 0.7, 'concreto', 0x37322e);
  pano('frente', XG, X1, 2.98, 3.42, -0.02, 'ladrillo', 0x9a4a36);
  for (const x of [19.9, 21.6, 23.1]) pano('frente', x, x + 0.12, 2.98, 3.42, -0.03, 'concreto', 0x7d6b5e);
  caja(XG - 0.05, X1, 2.84, 2.98, -0.08, 0.1, 'concreto', CREMA);

  // painted wall
  pano('frente', XG, X1, 0, 2.84, -0.01, 'liso', 0xb5b5ab);
  pano('frente', XG, X1, 0, 0.18, -0.014, 'liso', 0x67655f);
  pano('frente', 20.2, 21.7, 2.35, 2.8, -0.014, 'liso', 0x3c4950);
  pano('frente', XG + 0.05, 18.9, 1.9, 2.75, -0.014, 'liso', 0x71877f);
  linea([[18.4, 0.55], [19, 0.42], [19.7, 0.62], [20.4, 0.42], [21.1, 0.6], [21.8, 0.4], [22.6, 0.52], [23.4, 0.36], [23.95, 0.5]], 0.12, -0.02, 0x4f8579);
  linea([[21.9, 0.2], [22.1, 0.42], [22.3, 0.2], [22.5, 0.44], [22.7, 0.2], [22.95, 0.42], [23.2, 0.2], [23.45, 0.42], [23.7, 0.2]], 0.05, -0.024, 0x252528);
  // blue bubble letters: dark outline, then fill
  const burbujas = [[19.25, 2.05, 0.42, 0.5], [19.35, 1.4, 0.5, 0.5], [20.2, 1.95, 0.42, 0.62], [20.25, 1.25, 0.62, 0.42], [18.85, 1.05, 0.34, 0.3], [19.6, 0.95, 0.65, 0.28], [18.65, 1.4, 0.2, 0.2]];
  for (const b of burbujas) disco(b[0], b[1], b[2] + 0.06, b[3] + 0.06, -0.026, 0x20304c);
  for (const b of burbujas) disco(b[0], b[1], b[2], b[3], -0.034, 0x9db2cc);
  linea([[19.1, 2.3], [19.25, 1.7], [19.7, 1.55], [19.85, 2.2]], 0.06, -0.042, 0x26385a);
  linea([[19.2, 1.15], [19.8, 1.2], [20.5, 1.5]], 0.06, -0.042, 0x26385a);
  // yellow and red round face
  const cx = 22.65, cy = 1.55;
  disco(cx, cy, 1.23, 1.16, -0.026, 0xc9ad4b);
  disco(cx, cy, 1.12, 1.06, -0.034, 0xa3372f);
  disco(cx, cy, 0.92, 0.87, -0.042, 0xb9a23c);
  linea([[cx - 0.85, cy + 0.2], [cx - 0.3, cy + 0.05], [cx + 0.3, cy + 0.25], [cx + 0.8, cy + 0.1]], 0.16, -0.05, 0xa3372f);
  linea([[cx - 0.5, cy + 0.6], [cx, cy + 0.3], [cx + 0.45, cy + 0.65]], 0.12, -0.05, 0xa3372f);
  linea([[cx - 0.6, cy - 0.2], [cx - 0.15, cy - 0.45], [cx + 0.4, cy - 0.4], [cx + 0.65, cy - 0.1]], 0.12, -0.05, 0xa3372f);
  linea([[cx + 0.1, cy + 0.2], [cx + 0.2, cy - 0.1], [cx - 0.1, cy - 0.2]], 0.07, -0.05, 0x5d6b35);
  // black tag over brick
  linea([[18.5, 3.3], [18.8, 3.05], [19, 3.35], [19.2, 3.05], [19.45, 3.35], [19.7, 3.1]], 0.07, -0.04, 0x1f1b1b);

  // graffiti on the upper panels
  const ZT = -0.03, BL = 0xc6c6c1;
  disco(16.1, 4.4, 0.42, 0.24, ZT, 0x9c3b34);
  disco(16.95, 4.4, 0.38, 0.4, ZT, 0x332526);
  disco(16.95, 4.4, 0.3, 0.32, -0.038, 0x9c3b34);
  linea([[16.75, 4.5], [16.95, 4.35], [17.15, 4.5]], 0.06, -0.045, 0x2b2021);
  linea([[18, 4.4], [18.25, 4.75], [18.45, 4.4], [18.1, 4.35], [18.6, 4.7], [18.65, 4.35], [18.95, 4.75], [19.05, 4.4], [19.4, 4.8]], 0.035, ZT, BL);
  linea([[18.7, 4.8], [18.85, 5.25], [18.6, 5.05], [19.15, 4.95]], 0.035, ZT, BL);
  linea([[18.5, 4.15], [19.3, 4.2], [18.8, 3.85]], 0.03, ZT, BL);
  linea([[20.1, 4.4], [20.6, 4.45], [20.15, 3.95], [20.75, 4]], 0.04, ZT, BL);
  linea([[21.2, 4.4], [20.95, 4.15], [21.2, 3.95], [21.35, 4.3], [21.6, 4]], 0.035, ZT, BL);
  linea([[22.15, 4.45], [22.15, 3.95], [22.15, 4.2], [22.45, 4.2], [22.45, 4.45], [22.45, 3.95]], 0.04, ZT, BL);
  linea([[22.65, 4.3], [22.8, 4], [22.95, 4.3], [22.65, 4.3]], 0.035, ZT, BL);
  linea([[23.1, 4.35], [23.2, 4], [23.35, 4.25], [23.5, 4], [23.65, 4.4]], 0.035, ZT, BL);
  linea([[20.4, 4.65], [20.9, 4.8], [21.1, 4.6], [21.5, 4.82]], 0.03, ZT, 0x99998f);

  // yellow gate behind black bars
  caja(X0, XG - 0.25, 0.08, 2.5, 0.12, 0.72, 'liso', 0x3a3222);
  for (let i = 0; i < 9; i++) {
    const a = X0 + 0.08 + i * 0.3;
    pano('frente', a, a + 0.23, 0.12, 2.48, 0.1, 'metal', i % 3 === 1 ? 0x9a7a30 : 0xb18d3a);
  }
  for (let i = 0; i < 14; i++) {
    const a = X0 + 0.03 + i * 0.21;
    caja(a, a + 0.045, 0, 2.62, 0, 0.13, 'metal', NEGRO);
  }
  for (const y of [0.25, 1.35, 2.35]) caja(X0, XG, y, y + 0.08, -0.02, 0.13, 'metal', NEGRO);
  caja(XG - 0.25, XG, 0, 3.5, 0, 0.72, 'concreto', 0x34302e);
  caja(X0, X0 + 0.14, 0, 3.5, -0.03, 0.15, 'liso', 0x9b7d3a);
  // dark gap over the gate
  ventana('frente', X0 + 0.2, XG - 0.3, 2.65, 3.4, 0.7, {vidrio: 0x1d2124, marco: 0x353331, nx: 3, ny: 1});

  // right side: pale painted wall, horizontal corrugated sheet above
  pano('der', 0, ZB, 0, 5.05, X1 + 0.02, 'liso', 0xaab0bc);
  pano('der', 0, ZB, 0, 0.25, X1 + 0.03, 'liso', 0x868a92);
  for (let y = 5.15; y < 6.5; y += 0.13) {
    const fin = Math.min(ZB, (6.6 - y - 0.07) * 13.4 / 0.6);
    if (fin > 0.5) pano('der', 0.02, fin, y, y + 0.05, X1 + 0.02, 'metal', 0x747b80);
  }
  // left side of the wing towards the yard
  for (let z = 0.8; z < 8.6; z += 0.6) pano('izq', z, z + 0.06, 3.75, 5.2, X0 - 0.015, 'metal', 0x55575a);
  // back
  for (let x = 16; x < 23.8; x += 0.8) pano('fondo', x, x + 0.06, 3.7, 5.05, ZB + 0.015, 'metal', 0x606366);

  // ===== REAR SHED across the yard =====
  const RA = 8.1, RB = X0;
  caja(RA, RB, 0, 4.3, 10, ZB, 'liso', 0x2b2a2b);
  cuad([RA, 4.95, 9.05], [RB, 4.95, 9.05], [RB, 4.35, ZB], [RA, 4.35, ZB], 'metal', 0x7f8284);
  caja(RA, RB, 4.7, 4.95, 9.05, 9.2, 'metal', 0x4b4a49);
  cuad([RA, 4.2, 10], [RB, 4.2, 10], [RB, 4.82, 10], [RA, 4.82, 10], 'liso', 0x242426);
  cuad([RA, 0, 9.05], [RA, 0, ZB], [RA, 4.35, ZB], [RA, 4.95, 9.05], 'metal', 0x737577);
  cuad([RA, 4.28, ZB], [RB, 4.28, ZB], [RB, 4.36, ZB], [RA, 4.36, ZB], 'metal', 0x6b6d6f);
  for (let i = 0; i < 4; i++) {
    const x = RA + i * (RB - RA - 0.14) / 3;
    caja(x, x + 0.14, 0, 4.75, 9.06, 9.2, 'metal', 0x5a5752);
  }
  for (let x = RA + 0.2; x < RB - 0.2; x += 0.5)
    cuad([x, 4.97, 9.05], [x + 0.12, 4.97, 9.05], [x + 0.12, 4.37, ZB], [x, 4.37, ZB], 'metal', 0x66686b);
  rejilla(RA + 0.2, RB - 0.2, 2.8, 4.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 10, {vidrio: 0x23282b, marco: 0x494744, nx: 3, ny: 1});
  }, {margenX: 0.15, margenY: 0.05});

  // ===== LEFT WING: low shed behind the stained sheet-metal fence =====
  const LA = 0.35, LB = 8.1;
  caja(LA, LB, 0, 2.3, 0.2, ZB, 'metal', 0x6f7172);
  cuad([LA, 2.32, 0.2], [LB, 2.32, 0.2], [LB, 2.95, ZB], [LA, 2.95, ZB], 'metal', 0x818384);
  cuad([LA, 2.3, 0.2], [LA, 2.3, ZB], [LA, 2.95, ZB], [LA, 2.32, 0.2], 'metal', 0x6f7172);
  cuad([LB, 2.3, 0.2], [LB, 2.3, ZB], [LB, 2.95, ZB], [LB, 2.32, 0.2], 'metal', 0x6f7172);
  cuad([LA, 2.3, ZB], [LB, 2.3, ZB], [LB, 2.95, ZB], [LA, 2.95, ZB], 'metal', 0x6f7172);
  for (let x = LA + 0.2; x < LB - 0.2; x += 0.6)
    cuad([x, 2.34, 0.2], [x + 0.12, 2.34, 0.2], [x + 0.12, 2.97, ZB], [x, 2.97, ZB], 'metal', 0x686a6c);

  // corrugated fence sheets, bars and rails
  const nS = 26, paso = (LB - LA) / nS;
  const tonos = [ZINC, 0x77797b, 0x96999a, 0x5e5e61];
  for (let i = 0; i < nS; i++) {
    const a = LA + i * paso, alto = 2.72 + 0.05 * ((i * 7) % 4);
    const manchado = i > 7;
    caja(a, a + paso, 0.05, alto, 0.08, 0.21, 'metal', tonos[(i * 5 + (i >> 2)) % 4]);
    if (manchado) {
      const h = 0.7 + 0.35 * ((i * 3) % 5);
      pano('frente', a + 0.02, a + paso * 0.8, 2.6 - h, 2.6, 0.065, 'liso', 0x242125);
      if (i % 3 === 0) pano('frente', a, a + paso, 0.15, 1.1, 0.06, 'liso', 0x2d292c);
    }
    caja(a, a + 0.05, 0, 2.62, 0, 0.1, 'metal', NEGRO);
  }
  for (const y of [0.3, 1.35, 2.3]) caja(LA, LB, y, y + 0.08, -0.02, 0.1, 'metal', NEGRO);
  // faded red paint and black diagonal
  linea([[2.9, 2.1], [3.7, 2.25], [4.1, 1.75], [3.3, 1.55]], 0.14, 0.05, 0x8e4343);
  linea([[4.6, 0.7], [5.2, 1.1], [5.7, 0.6]], 0.12, 0.05, 0x804044);
  linea([[6.4, 2.1], [6.9, 1.5], [7.5, 1.9]], 0.12, 0.05, 0x7b3c40);
  linea([[3.4, 1.9], [4.5, 1.2], [5.6, 0.5]], 0.28, 0.045, 0x1f1c20);
  // pale green pennants on the fence
  for (let i = 0; i < 7; i++) {
    const x = LA + 0.4 + i * 1.1;
    caja(x, x + 0.03, 2.5, 3.1, 0.05, 0.09, 'metal', 0x4a4a48);
    cuad([x + 0.03, 3.1, 0.07], [x + 0.06, 3.1, 0.07], [x + 0.25, 2.72, 0.07], [x + 0.03, 2.74, 0.07], 'liso', 0xb5d3a4);
  }
}
