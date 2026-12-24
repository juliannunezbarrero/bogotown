export const medidas = { ancho: 37.8, fondo: 23.1, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.3, X1 = 37.7, XB = 11.75, ZB = 23.0, ZL = 15.95;
  const W = 0.3; // recessed glazing plane
  const ALU = 0xb9bfc3, PANEL = 0xcdd0d4, DARK = 0x34363d, MINT = 0xb2c7c1;
  const GLASS = 0x2b363d, WALL = 0xc6c8c8, JOINT = 0x8b9196, WHITE = 0xe9ebec;
  const S = 2.3, G = 6.2, U = 7.5, T = 11.25, R = 12.5, P = 13.4;

  // ---------- main volumes ----------
  caja(X0, X1, 0, R, W, ZL, 'liso', WALL);
  caja(XB, X1, 0, R, ZL, ZB, 'liso', WALL);
  techo(X0, X1, W, ZL, R + 0.01, 'concreto', 0x9b9d9c);
  techo(XB, X1, ZL, ZB, R + 0.01, 'concreto', 0x9b9d9c);

  // ---------- dark plinth ----------
  caja(X0, X1, 0, S - 0.08, 0, W, 'liso', DARK);
  caja(X0, X1, S - 0.08, S + 0.04, -0.06, W, 'metal', ALU);
  for (let i = 1; i < 21; i++) {
    const x = X0 + (X1 - X0) * i / 21;
    pano('frente', x - 0.01, x + 0.01, 0, S - 0.08, -0.01, 'liso', 0x25272c);
  }
  for (let j = 1; j < 4; j++) {
    pano('frente', X0, X1, j * 0.55, j * 0.55 + 0.02, -0.01, 'liso', 0x25272c);
  }

  // ---------- main facade bays ----------
  const cols = [0.44, 6.5, 12.55, 18.6, 28.1, 37.56];
  for (let b = 0; b < cols.length - 1; b++) {
    const a = cols[b] + 0.1, c = cols[b + 1] - 0.1, w = c - a, big = b >= 3;
    // showroom glass
    ventana('frente', a, c, S + 0.04, G, W, {vidrio: GLASS, marco: ALU, grosor: 0.07, saliente: 0.08});
    const nj = big ? 4 : 3;
    for (let k = 1; k < nj; k++) {
      const x = a + w * k / nj;
      pano('frente', x - 0.012, x + 0.012, S + 0.11, G - 0.07, W - 0.06, 'liso', 0x151b1f);
    }
    // frosted glass spandrel
    caja(a, c, G, U, 0.1, W, 'liso', MINT);
    const js = big ? [0.24, 0.74] : [0.25, 0.5, 0.75];
    for (const f of js) {
      const x = a + w * f;
      pano('frente', x - 0.015, x + 0.015, G + 0.06, U - 0.06, 0.09, 'liso', 0x8ba29c);
    }
    // upper glazing, three rows
    for (let h = 0; h < 2; h++) {
      const u0 = a + w * h / 2, u1 = a + w * (h + 1) / 2;
      for (let r = 0; r < 3; r++) {
        const y0 = U + (T - U) * r / 3, y1 = U + (T - U) * (r + 1) / 3;
        ventana('frente', u0, u1, y0, y1, W, {vidrio: 0x36424a, marco: ALU, grosor: 0.05, saliente: 0.08});
      }
      const m = (u0 + u1) / 2;
      pano('frente', m - 0.01, m + 0.01, U + 0.05, T - 0.05, W - 0.06, 'liso', 0x1c2429);
    }
    const mx = a + w / 2;
    caja(mx - 0.05, mx + 0.05, U, T, 0.08, W, 'metal', ALU);
  }
  // continuous horizontal profiles
  for (const y of [G, U, U + (T - U) / 3, U + (T - U) * 2 / 3]) {
    caja(X0, X1, y - 0.06, y + 0.06, 0.02, W, 'metal', 0xcfd4d7);
  }
  // full-height double mullions
  for (const x of cols) {
    caja(x - 0.14, x + 0.14, S, T, -0.02, W, 'metal', 0xaeb5ba);
    caja(x - 0.05, x + 0.05, S, T, -0.12, -0.02, 'metal', 0xc8cdd1);
  }

  // ---------- projecting eave and metal parapet ----------
  const ZE = -0.9, ZP = -0.3;
  caja(X0, X1, T, 12.0, ZE, W, 'liso', 0xc3c5c7);
  cuad([X0, T, ZE], [X1, T, ZE], [X1, T, W], [X0, T, W], 'liso', 0x8f9294);
  inclinado(X0, X1, 12.0, ZE, 12.35, ZP, 'liso', 0xdadde0);
  caja(X0, X1, 12.0, P, ZP, W, 'liso', PANEL);
  for (const x of [X0, X1]) {
    cuad([x, 12.0, ZE], [x, 12.0, ZP], [x, 12.35, ZP], [x, 12.175, -0.6], 'liso', PANEL);
  }
  pano('frente', X0, X1, 12.36, 12.41, ZP - 0.01, 'liso', 0x55595e);
  caja(X0, X1, P, P + 0.06, ZP - 0.04, W + 0.04, 'metal', 0xdfe2e4);
  const js = [3.4, 6.5, 9.5, 12.55, 15.6, 18.6, 23.35, 28.1, 32.85];
  for (const x of js) {
    pano('frente', x - 0.015, x + 0.015, 12.41, P, ZP - 0.01, 'liso', JOINT);
    pano('frente', x - 0.015, x + 0.015, T, 12.0, ZE - 0.01, 'liso', JOINT);
  }

  // ---------- remaining parapets ----------
  caja(X0, X0 + 0.2, R, P, W, ZL, 'liso', PANEL);
  caja(X1 - 0.2, X1, R, P, W, ZB, 'liso', PANEL);
  caja(X0, XB, R, P, ZL - 0.2, ZL, 'liso', PANEL);
  caja(XB, XB + 0.2, R, P, ZL - 0.2, ZB, 'liso', PANEL);
  caja(XB, X1, R, P, ZB - 0.2, ZB, 'liso', PANEL);

  // ---------- sign band ----------
  const SZ = -0.5, s0 = 6.5, s1 = 7.86, f = SZ - 0.02;
  const signs = [[29.85, 31.6], [31.68, 33.46], [33.54, 35.38], [35.46, 37.28], [37.36, 37.7]];
  for (const q of signs) caja(q[0], q[1], s0, s1, SZ, -0.3, 'liso', WHITE);
  caja(29.8, X1, s0 + 0.1, s1 - 0.1, -0.3, 0.12, 'metal', 0x8c9297);
  caja(29.5, X1, 6.27, 6.43, -0.62, -0.42, 'metal', 0xc5cacd);
  for (const x of [29.75, 31.64, 33.5, 35.42, 37.32]) {
    caja(x - 0.05, x + 0.05, 6.25, 6.6, -0.55, 0.12, 'metal', 0x9aa0a4);
  }

  // BMW roundel
  const cx = 30.72, cy = 7.18, N = 32;
  const pt = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    cuad(pt(0.55, t0, f), pt(0.55, t1, f), pt(0.33, t1, f), pt(0.33, t0, f), 'liso', 0x15171a);
    cuad(pt(0.58, t0, f), pt(0.58, t1, f), pt(0.55, t1, f), pt(0.55, t0, f), 'metal', 0xb5babd);
    cuad(pt(0.33, t0, f), pt(0.33, t1, f), pt(0.3, t1, f), pt(0.3, t0, f), 'metal', 0xc5cacd);
  }
  for (let i = 0; i < 16; i++) {
    const d = Math.PI / 8, t0 = i * d, quarter = Math.floor(i / 4);
    cuad([cx, cy, f], pt(0.3, t0, f), pt(0.3, t0 + d / 2, f), pt(0.3, t0 + d, f),
      'liso', quarter % 2 === 1 ? 0x2f7fd6 : 0xf6f7f8);
  }
  // small B M W letter strokes on the black ring
  const stroke = (x0, y0, x1, y1, t) => {
    const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * t, ny = (x1 - x0) / l * t, z = f - 0.015;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', 0xf2f3f4);
  };
  const glyph = (ang, segs) => {
    const ox = cx + 0.44 * Math.cos(ang), oy = cy + 0.44 * Math.sin(ang), r = ang - Math.PI / 2;
    const q = (u, v) => [ox + u * Math.cos(r) - v * Math.sin(r), oy + u * Math.sin(r) + v * Math.cos(r)];
    for (const s of segs) {
      const a = q(s[0], s[1]), b = q(s[2], s[3]);
      stroke(a[0], a[1], b[0], b[1], 0.011);
    }
  };
  glyph(Math.PI * 0.76, [[-0.04, -0.06, -0.04, 0.06], [-0.04, 0.06, 0.04, 0.05], [-0.04, 0, 0.04, 0],
    [-0.04, -0.06, 0.04, -0.05], [0.04, 0.05, 0.04, -0.05]]);
  glyph(Math.PI * 0.5, [[-0.06, -0.06, -0.06, 0.06], [-0.06, 0.06, 0, -0.04], [0, -0.04, 0.06, 0.06], [0.06, 0.06, 0.06, -0.06]]);
  glyph(Math.PI * 0.24, [[-0.08, 0.06, -0.04, -0.06], [-0.04, -0.06, 0, 0.05], [0, 0.05, 0.04, -0.06], [0.04, -0.06, 0.08, 0.06]]);

  // BMW Motorrad
  aviso('frente', 31.74, 33.05, 7.42, 7.74, f, 'BMW', {fondo: WHITE, tinta: 0x777c80});
  aviso('frente', 31.74, 33.35, 7.1, 7.42, f, 'Motorrad', {fondo: WHITE, tinta: 0x777c80});

  // M logo: three slanted stripes and chrome M
  const slant = (x, w, y0, y1, k, col, mat) =>
    cuad([x, y0, f], [x + w, y0, f], [x + w + k, y1, f], [x + k, y1, f], mat, col);
  slant(33.78, 0.19, 6.95, 7.45, 0.26, 0x4a9bd8, 'liso');
  slant(33.97, 0.19, 6.95, 7.45, 0.26, 0x1d3275, 'liso');
  slant(34.16, 0.19, 6.95, 7.45, 0.26, 0xd32a35, 'liso');
  slant(34.37, 0.14, 6.95, 7.45, 0.26, 0x7d8387, 'metal');
  cuad([34.63, 7.45, f], [34.8, 7.45, f], [34.86, 6.95, f], [34.7, 6.95, f], 'metal', 0x92989c);
  slant(34.8, 0.12, 6.95, 7.45, 0.24, 0x7d8387, 'metal');
  cuad([35.04, 7.45, f], [35.22, 7.45, f], [35.22, 6.95, f], [35.04, 6.95, f], 'metal', 0x92989c);

  // BMW i logo
  slant(36.0, 0.58, 6.75, 7.6, 0.2, 0x9fb4c4, 'metal');
  cuad([36.08, 6.81, f - 0.01], [36.53, 6.81, f - 0.01], [36.7, 7.54, f - 0.01], [36.25, 7.54, f - 0.01], 'liso', 0xdce8f0);
  cuad([36.25, 6.88, f - 0.02], [36.4, 6.88, f - 0.02], [36.49, 7.26, f - 0.02], [36.34, 7.26, f - 0.02], 'liso', 0x3b8fd0);
  cuad([36.36, 7.33, f - 0.02], [36.51, 7.33, f - 0.02], [36.54, 7.46, f - 0.02], [36.39, 7.46, f - 0.02], 'liso', 0x3b8fd0);

  // ---------- side walls (party walls) ----------
  for (let i = 1; i < 4; i++) {
    const z = W + (ZL - W) * i / 4;
    pano('izq', z - 0.02, z + 0.02, 0, R, X0 - 0.01, 'liso', JOINT);
  }
  for (let i = 1; i < 6; i++) {
    const z = W + (ZB - W) * i / 6;
    pano('der', z - 0.02, z + 0.02, 0, R, X1 + 0.01, 'liso', JOINT);
  }
  pano('izq', W, ZL, 0, S, X0 - 0.015, 'liso', DARK);
  pano('der', W, ZB, 0, S, X1 + 0.015, 'liso', DARK);
  pano('izq', W, ZL, G, G + 0.06, X0 - 0.015, 'liso', JOINT);
  pano('der', W, ZB, G, G + 0.06, X1 + 0.015, 'liso', JOINT);

  // ---------- rear ----------
  rejilla(XB + 0.6, X1 - 0.6, 8.0, 10.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3a464d, marco: ALU, nx: 2, ny: 2});
  }, {margenX: 0.35, margenY: 0});
  rejilla(X0 + 0.5, XB - 0.5, 8.0, 10.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZL, {vidrio: 0x3a464d, marco: ALU, nx: 2, ny: 2});
  }, {margenX: 0.3, margenY: 0});
  rejilla(XB + 5, X1 - 0.6, 3.0, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x333e45, marco: ALU, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', XB + 0.8, XB + 4.4, 0, 3.6, ZB + 0.03, 'metal', 0x8f9599);
  for (let i = 1; i < 8; i++) {
    pano('fondo', XB + 0.8, XB + 4.4, i * 0.45, i * 0.45 + 0.03, ZB + 0.04, 'liso', 0x666c70);
  }

  // ---------- roof: low skylights and equipment, below parapet line ----------
  for (let i = 0; i < 4; i++) {
    const x = 14.5 + i * 5.4;
    caja(x, x + 3.2, R, R + 0.3, 6, 11, 'metal', 0xaab0b3);
    techo(x + 0.15, x + 3.05, 6.15, 10.85, R + 0.32, 'vidrio', 0x6f8791);
  }
  for (let i = 0; i < 3; i++) {
    const x = 16 + i * 4;
    caja(x, x + 2, R, R + 0.85, 17.5, 19.3, 'metal', 0x9da2a4);
    techo(x + 0.3, x + 1.7, 17.8, 19.0, R + 0.87, 'liso', 0x4b4f52);
  }
  caja(3, 5.5, R, R + 0.8, 10, 12.5, 'metal', 0xa5aaac);
}
