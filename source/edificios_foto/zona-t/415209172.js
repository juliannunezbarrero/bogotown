export const medidas = { ancho: 10.1, fondo: 3.0, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1d1f, ACERO = 0x29292b, PANEL = 0x303032, VID = 0x8fa3a3, VOSC = 0x3a4446;
  const LETRA = 0xd4d5d6, CANTO = 0x55575a, MARRON = 0x35292a, ORO = 0xb59a5a, BLOQUE = 0x8b8b88;
  const X0 = 0.1, X1 = 10.0, XE = 2.5, ZB = 2.92;

  // ---------- main volumes ----------
  caja(XE, X1, 0, 4.4, 0.12, ZB, 'liso', PANEL);
  caja(X0, XE, 0, 4.4, 1.7, ZB, 'liso', PANEL);
  caja(X0, XE, 0, 0.08, 0, 1.7, 'concreto', 0x77736e);
  caja(X0, X1, 4.4, 4.5, 0, ZB, 'metal', ACERO);

  // ---------- top beam carrying the letters ----------
  caja(0.02, 10.08, 4.45, 4.75, -0.2, 0.15, 'metal', NEGRO);
  caja(0.02, 10.08, 4.38, 4.45, -0.25, 0.15, 'metal', ACERO);
  caja(X0, X0 + 0.14, 4.4, 4.7, 0.15, ZB, 'metal', NEGRO);
  caja(X1 - 0.14, X1, 4.4, 4.7, 0.15, ZB, 'metal', NEGRO);
  caja(X0, X1, 4.4, 4.7, ZB - 0.14, ZB, 'metal', NEGRO);

  // ---------- glazed roof with steel rafters ----------
  rejilla(0.24, 9.86, 0.15, 2.78, 8, 1, (a0, a1, b0, b1) => {
    techo(a0 + 0.04, a1 - 0.04, b0, b1, 4.53, 'vidrio', 0x7d8c8e);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i <= 8; i++) {
    const x = 0.24 + i * 9.62 / 8;
    caja(x - 0.04, x + 0.04, 4.45, 4.62, 0.1, 2.85, 'metal', NEGRO);
  }
  caja(0.2, 9.9, 4.5, 4.6, 1.42, 1.5, 'metal', NEGRO);

  // ---------- front steel frame ----------
  const bays = 4, bw = (X1 - XE) / bays;
  for (let i = 0; i <= bays; i++) {
    const x = Math.min(X1 - 0.07, Math.max(XE + 0.07, XE + i * bw));
    caja(x - 0.07, x + 0.07, 0, 4.4, -0.06, 0.14, 'metal', NEGRO);
  }
  caja(XE, X1, 2.78, 3.06, -0.12, 0.14, 'metal', NEGRO);
  caja(XE, X1, 0, 0.16, -0.04, 0.14, 'metal', NEGRO);

  // upper glazed band
  for (let i = 0; i < bays; i++) {
    const a = XE + i * bw + 0.07, b = XE + (i + 1) * bw - 0.07;
    ventana('frente', a, b, 3.06, 4.38, 0.12, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});
  }
  // curved braces, each spanning two bays
  const arco = (xa, xb, y0, y1, z) => {
    const n = 10, t = 0.035;
    for (let k = 0; k < n; k++) {
      const u0 = k / n * Math.PI / 2, u1 = (k + 1) / n * Math.PI / 2;
      const ax = xb + (xa - xb) * Math.cos(u0), ay = y0 + (y1 - y0) * Math.sin(u0);
      const bx = xb + (xa - xb) * Math.cos(u1), by = y0 + (y1 - y0) * Math.sin(u1);
      const l = Math.hypot(bx - ax, by - ay), nx = -(by - ay) / l * t, ny = (bx - ax) / l * t;
      cuad([ax - nx, ay - ny, z], [bx - nx, by - ny, z], [bx + nx, by + ny, z], [ax + nx, ay + ny, z], 'metal', NEGRO);
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx + nx, by + ny, z + 0.08], [ax + nx, ay + ny, z + 0.08], 'metal', NEGRO);
    }
  };
  arco(XE + 0.1, XE + 2 * bw, 3.04, 4.36, 0.0);
  arco(XE + 2 * bw + 0.1, X1 - 0.07, 3.04, 4.36, 0.0);

  // ---------- ground floor ----------
  // double glass door
  ventana('frente', XE + 0.16, XE + bw - 0.09, 0.16, 2.3, 0.12, {vidrio: VOSC, marco: NEGRO, grosor: 0.09, saliente: 0.06, nx: 2, ny: 1});
  ventana('frente', XE + 0.16, XE + bw - 0.09, 2.34, 2.76, 0.12, {vidrio: VOSC, marco: NEGRO, grosor: 0.05, nx: 2, ny: 1});
  caja(XE + 0.88, XE + 0.91, 0.9, 1.5, 0.02, 0.12, 'metal', 0xa0a0a0);
  caja(XE + 1.04, XE + 1.07, 0.9, 1.5, 0.02, 0.12, 'metal', 0xa0a0a0);
  // dark shopfront glazing over a low panelled base
  for (let i = 1; i < bays; i++) {
    const a = XE + i * bw + 0.07, b = XE + (i + 1) * bw - 0.07;
    caja(a, b, 0.1, 0.8, 0.04, 0.14, 'liso', 0x28282a);
    ventana('frente', a, b, 0.8, 2.76, 0.12, {vidrio: VOSC, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  }
  // small round yellow emblem beside the door
  for (let k = 0; k < 4; k++) {
    const a0 = k * Math.PI / 4, a1 = a0 + Math.PI / 4, r = 0.14, cx = XE + 0.2, cy = 2.6;
    cuad([cx + r * Math.cos(a0), cy + r * Math.sin(a0), -0.065], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), -0.065],
         [cx - r * Math.cos(a0), cy - r * Math.sin(a0), -0.065], [cx - r * Math.cos(a1), cy - r * Math.sin(a1), -0.065], 'liso', 0xd2c63c);
  }
  // black planter boxes against the facade
  for (let i = 0; i < 5; i++) {
    const a = XE + bw + 0.1 + i * 1.12;
    caja(a, a + 0.92, 0, 0.68, -0.72, 0.05, 'liso', 0x202123);
    techo(a + 0.06, a + 0.86, -0.66, -0.08, 0.69, 'liso', 0x3c3527);
  }

  // ---------- open entrance bay on the left ----------
  caja(X0, X0 + 0.12, 0, 4.4, 0, 0.12, 'metal', NEGRO);
  caja(1.78, 1.87, 0, 4.4, -0.1, 0.0, 'metal', NEGRO);
  caja(X0, X0 + 0.12, 2.8, 3.0, 0.1, 1.72, 'metal', NEGRO);
  // concrete-block wall
  caja(X0, 1.75, 0, 1.6, 1.35, 1.72, 'concreto', BLOQUE);
  for (let j = 1; j < 8; j++) pano('frente', X0, 1.75, j * 0.2 - 0.008, j * 0.2 + 0.008, 1.342, 'liso', 0x646462);
  for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) {
    const x = X0 + 0.22 + i * 0.4 + (j % 2) * 0.18;
    if (x < 1.72) pano('frente', x - 0.007, x + 0.007, j * 0.2, j * 0.2 + 0.2, 1.341, 'liso', 0x646462);
  }
  ventana('frente', X0 + 0.1, 1.72, 1.7, 2.75, 1.7, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1});
  ventana('frente', 1.8, 2.45, 0.1, 2.75, 1.7, {vidrio: VOSC, marco: NEGRO, nx: 1, ny: 1});
  ventana('frente', X0 + 0.1, 2.45, 3.05, 4.3, 1.7, {vidrio: VID, marco: NEGRO, nx: 3, ny: 1});
  ventana('izq', 0.25, 1.6, 3.06, 4.36, XE, {vidrio: VID, marco: NEGRO, nx: 1, ny: 1});
  ventana('izq', 0.25, 1.6, 0.2, 2.76, XE, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  for (let i = 1; i < 4; i++) caja(X0, XE, 4.26, 4.4, i * 0.42, i * 0.42 + 0.07, 'metal', NEGRO);

  // hanging signs
  caja(0.2, 1.8, 3.35, 4.4, -0.16, -0.02, 'liso', MARRON);
  aviso('frente', 0.26, 1.74, 3.42, 4.28, -0.17, '4.40', {fondo: MARRON, tinta: 0xe9e9e9});
  caja(0.45, 0.5, 3.1, 3.4, -0.1, -0.05, 'metal', NEGRO);
  caja(1.5, 1.55, 3.1, 3.4, -0.1, -0.05, 'metal', NEGRO);
  caja(0.2, 1.8, 2.78, 3.14, -0.16, -0.02, 'liso', 0x161617);
  aviso('frente', 0.23, 1.77, 2.81, 3.11, -0.17, '4.40 MUSIC HALL', {fondo: 0x161617, tinta: 0xe9e9e9});

  // ---------- gold ring lamps with white globes ----------
  const aro = (cx, cy, r) => {
    const n = 18, t = 0.018, z = -0.2;
    for (let k = 0; k < n; k++) {
      const u = k / n * 2 * Math.PI, v = (k + 1) / n * 2 * Math.PI;
      const p = (q, s) => [cx + s * Math.cos(q), cy + s * Math.sin(q), z];
      cuad(p(u, r - t), p(v, r - t), p(v, r + t), p(u, r + t), 'metal', ORO);
    }
    caja(cx - r - 0.02, cx + r + 0.02, cy - 0.015, cy + 0.015, -0.215, -0.1, 'metal', ORO);
    const gx = cx - r * 0.55, gy = cy;
    caja(gx - 0.1, gx + 0.1, gy - 0.06, gy + 0.06, -0.31, -0.11, 'liso', 0xeeeae0);
    caja(gx - 0.06, gx + 0.06, gy - 0.1, gy + 0.1, -0.29, -0.13, 'liso', 0xeeeae0);
  };
  aro(XE + 0.35, 2.95, 0.4);
  aro(XE + 2 * bw + 0.1, 2.95, 0.4);
  aro(X1 - 0.6, 2.95, 0.4);

  // floodlights under the beam
  for (const x of [3.5, 5.4, 7.3, 9.2]) {
    caja(x - 0.02, x + 0.02, 4.28, 4.42, -0.16, -0.12, 'metal', NEGRO);
    caja(x - 0.11, x + 0.11, 4.16, 4.3, -0.22, -0.1, 'metal', NEGRO);
    pano('frente', x - 0.08, x + 0.08, 4.18, 4.28, -0.225, 'liso', 0xe8e6da);
  }

  // ---------- three-dimensional letters standing on the beam ----------
  const BASE = 4.745;
  const G = {
    '4': [[.75, 0, .75, 1], [.75, 1, 0, .32], [0, .32, 1, .32]],
    '0': [[.3, 0, .7, 0], [.7, 0, 1, .25], [1, .25, 1, .75], [1, .75, .7, 1], [.7, 1, .3, 1], [.3, 1, 0, .75], [0, .75, 0, .25], [0, .25, .3, 0]],
    'M': [[0, 0, 0, 1], [0, 1, .5, .3], [.5, .3, 1, 1], [1, 1, 1, 0]],
    'U': [[0, 1, 0, .2], [0, .2, .25, 0], [.25, 0, .75, 0], [.75, 0, 1, .2], [1, .2, 1, 1]],
    'S': [[1, .85, .75, 1], [.75, 1, .2, 1], [.2, 1, 0, .8], [0, .8, .15, .55], [.15, .55, .85, .45], [.85, .45, 1, .2], [1, .2, .8, 0], [.8, 0, .2, 0], [.2, 0, 0, .15]],
    'I': [[.5, 0, .5, 1]],
    'C': [[1, .8, .75, 1], [.75, 1, .25, 1], [.25, 1, 0, .75], [0, .75, 0, .25], [0, .25, .25, 0], [.25, 0, .75, 0], [.75, 0, 1, .2]],
    'H': [[0, 0, 0, 1], [1, 0, 1, 1], [0, .5, 1, .5]],
    'A': [[0, 0, .5, 1], [.5, 1, 1, 0], [.2, .35, .8, .35]],
    'L': [[0, 1, 0, 0], [0, 0, 1, 0]]
  };
  const letra = (c, x, w, h, t, sh, z0, z1) => {
    for (const s of G[c]) {
      const mx = q => x + t / 2 + q * (w - t), my = q => t / 2 + q * (h - t);
      let ax = mx(s[0]), ay = my(s[1]), bx = mx(s[2]), by = my(s[3]);
      const l = Math.hypot(bx - ax, by - ay), dx = (bx - ax) / l, dy = (by - ay) / l;
      const e = (dx === 0 || dy === 0) ? t / 2 : t / 5;
      ax -= dx * e; ay -= dy * e; bx += dx * e; by += dy * e;
      const nx = -dy * t / 2, ny = dx * t / 2;
      const P = [[ax - nx, ay - ny], [bx - nx, by - ny], [bx + nx, by + ny], [ax + nx, ay + ny]]
        .map(p => { const y = Math.max(0, Math.min(h, p[1])); return [p[0] + sh * y, BASE + y]; });
      cuad([...P[0], z0], [...P[1], z0], [...P[2], z0], [...P[3], z0], 'liso', LETRA);
      cuad([...P[0], z1], [...P[1], z1], [...P[2], z1], [...P[3], z1], 'liso', CANTO);
      for (let k = 0; k < 4; k++) {
        const a = P[k], b = P[(k + 1) % 4];
        cuad([...a, z0], [...b, z0], [...b, z1], [...a, z1], 'liso', CANTO);
      }
    }
  };
  letra('4', 1.2, 0.85, 0.9, 0.2, 0.2, -0.17, 0.05);
  caja(2.14, 2.34, BASE, BASE + 0.2, -0.17, 0.05, 'liso', LETRA);
  letra('4', 2.42, 0.85, 0.9, 0.2, 0.2, -0.17, 0.05);
  letra('0', 3.36, 0.85, 0.9, 0.2, 0.2, -0.17, 0.05);
  let x = 4.85;
  for (const c of 'MUSIC HALL') {
    if (c === ' ') { x += 0.3; continue; }
    const w = c === 'M' ? 0.54 : c === 'I' ? 0.14 : 0.42;
    letra(c, x, w, 0.62, 0.1, 0, -0.14, 0.02);
    x += w + 0.11;
  }

  // ---------- right side ----------
  for (let i = 0; i < 2; i++) {
    const a = 0.25 + i * 1.32, b = a + 1.22;
    ventana('der', a, b, 3.06, 4.34, X1, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 1, ny: 1});
    pano('der', a, b, 0.2, 2.76, X1 + 0.01, 'liso', 0x28282a);
  }
  caja(X1 - 0.05, X1 + 0.06, 2.78, 3.04, 0, ZB, 'metal', NEGRO);

  // ---------- left side (behind the open bay) ----------
  ventana('izq', 1.85, 2.8, 3.06, 4.34, X0, {vidrio: VID, marco: NEGRO, grosor: 0.05, nx: 1, ny: 1});
  pano('izq', 1.8, 2.85, 0.1, 2.8, X0 - 0.01, 'liso', 0x28282a);

  // ---------- back: plain panelled party wall ----------
  for (let i = 0; i <= 6; i++) {
    const xx = 0.16 + i * 9.78 / 6;
    caja(xx - 0.05, xx + 0.05, 0, 4.45, ZB - 0.02, ZB + 0.05, 'metal', NEGRO);
  }
  caja(X0, X1, 2.8, 3.0, ZB - 0.02, ZB + 0.05, 'metal', NEGRO);
}
