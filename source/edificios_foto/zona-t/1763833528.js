export const medidas = { ancho: 14, fondo: 33, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a29c, OSC = 0x2b2d31, ACERO = 0x34363b, LAD = 0xa4614a, AMA = 0xd9bd45, AMA2 = 0xb99b32;
  const NEG = 0x17181b, CREMA = 0xd9c79a, BLANCO = 0xf0ece0;
  const AZUL = 0x4f8fc0, NAR = 0xe6a765, ROSA = 0xd98da0, MORA = 0x7d4f7c, ROJO = 0xb5303a;

  // ---------- massing ----------
  caja(0, 14, 0, 4.66, 2.9, 32.8, 'concreto', GRIS);
  caja(0, 14, 4.66, 11.5, 4, 32.8, 'concreto', GRIS);
  caja(0.3, 13.7, 11.5, 15, 4.3, 17, 'liso', OSC);
  // lower roof parapets
  caja(0, 0.2, 11.5, 12, 4.3, 32.8, 'concreto', 0x918f89);
  caja(13.8, 14, 11.5, 12, 4.3, 32.8, 'concreto', 0x918f89);
  caja(0.2, 13.8, 11.5, 12, 32.6, 32.8, 'concreto', 0x918f89);
  techo(0.2, 13.8, 17, 32.6, 11.53, 'concreto', 0x77756f);
  // upper roof parapets
  caja(0.3, 13.7, 15, 15.2, 4.3, 4.5, 'liso', OSC);
  caja(0.3, 13.7, 15, 15.2, 16.8, 17, 'liso', OSC);
  caja(0.3, 0.5, 15, 15.2, 4.5, 16.8, 'liso', OSC);
  caja(13.5, 13.7, 15, 15.2, 4.5, 16.8, 'liso', OSC);
  techo(0.5, 13.5, 4.5, 16.8, 15.03, 'concreto', 0x6d6c68);
  // roof equipment
  caja(2, 4, 11.5, 12.9, 20, 22, 'metal', 0xa9adb0);
  caja(5, 6.6, 11.5, 12.6, 20.3, 21.8, 'metal', 0xb5b8ba);
  caja(8.5, 12, 11.5, 11.9, 23, 28, 'metal', 0x8d9194);
  techo(8.7, 11.8, 23.2, 27.8, 11.93, 'vidrio', 0x6f8790);

  // ---------- ground floor ----------
  caja(0, 14, 0, 4.66, 2.6, 2.9, 'ladrillo', LAD);
  // left: light tiled wall, roller shutter, dark window
  pano('frente', 0.1, 4.3, 0, 4.25, 2.57, 'liso', 0xb9b6ad);
  for (let i = 1; i < 14; i++) pano('frente', 0.1, 4.3, 2.6 + i * 0.12, 2.615 + i * 0.12, 2.55, 'liso', 0x8f8c84);
  caja(0.4, 3.3, 0, 2.5, 2.5, 2.6, 'metal', 0x25272b);
  for (let i = 0; i < 12; i++) caja(0.45, 3.25, 0.1 + i * 0.2, 0.15 + i * 0.2, 2.46, 2.5, 'metal', 0x3b3e43);
  ventana('frente', 1.5, 3.3, 2.75, 3.55, 2.55, {vidrio: 0x1d2428, marco: 0x24262a, nx: 3});
  // black entrance and round sign
  caja(4.5, 5.9, 0, 2.75, 2.5, 2.6, 'metal', NEG);
  ventana('frente', 4.65, 5.75, 0.25, 2.55, 2.5, {vidrio: 0x20282c, marco: 0x111214, nx: 2});
  caja(4.5, 5.8, 2.85, 4.15, 2.45, 2.6, 'liso', NEG);

  function disco(cx, cy, rx, ry, z, col, n = 12){
    const P = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
    for (let k = 0; k < n; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', col);
  }
  for (let k = 0; k < 6; k++) disco(5.15, 3.5, 0.56 - k * 0.09, 0.56 - k * 0.09, 2.43 - k * 0.012, k % 2 ? NEG : 0xb9a880, 16);

  // cream pillars
  caja(6.15, 6.6, 0, 3.4, 2.35, 2.6, 'liso', CREMA);
  caja(6.05, 6.7, 3.4, 3.6, 2.28, 2.6, 'liso', CREMA);
  caja(13.45, 13.9, 0, 3.4, 2.35, 2.6, 'liso', CREMA);
  caja(13.35, 13.98, 3.4, 3.6, 2.28, 2.6, 'liso', CREMA);
  // restaurant front
  caja(6.75, 13.3, 0, 0.35, 2.45, 2.6, 'liso', 0x2a2320);
  rejilla(6.75, 13.3, 0.35, 2.85, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      ventana('frente', a0, a1, 0.05, y1, 2.44, {vidrio: 0x2b383d, marco: 0x1c1a19, nx: 2, ny: 2, grosor: 0.09});
    } else {
      ventana('frente', a0, a1, y0, y1, 2.58, {vidrio: 0x34444a, marco: 0x1c1a19, nx: 2, ny: 3});
    }
  }, {margenX: 0.03, margenY: 0});
  caja(6.7, 13.35, 2.88, 3.5, 2.3, 2.6, 'liso', 0x4a2a22);
  aviso('frente', 6.85, 13.2, 2.93, 3.45, 2.28, 'COLOMBIAN', {fondo: 0x4a2a22, tinta: 0xd8c08a});
  // dark arched recess over the sign
  for (let k = 0; k < 10; k++) {
    const f = q => 3.5 + 0.68 * Math.sin(Math.PI * q / 10);
    const x0 = 7.1 + k * 0.58, x1 = x0 + 0.58;
    cuad([x0, 3.49, 2.56], [x1, 3.49, 2.56], [x1, f(k + 1), 2.56], [x0, f(k), 2.56], 'liso', 0x211d1c);
    cuad([x0, f(k), 2.54], [x1, f(k + 1), 2.54], [x1, f(k + 1) + 0.1, 2.54], [x0, f(k) + 0.1, 2.54], 'ladrillo', 0x8a4a38);
  }
  // planters with hedges, tied to the facade by low side walls
  for (const [a, b] of [[7, 9.2], [10.7, 13.2]]) {
    caja(a, b, 0, 0.6, 0.6, 1.2, 'liso', 0x292425);
    caja(a, a + 0.12, 0, 0.6, 1.2, 2.6, 'liso', 0x292425);
    caja(b - 0.12, b, 0, 0.6, 1.2, 2.6, 'liso', 0x292425);
    caja(a + 0.05, b - 0.05, 0.6, 1.15, 0.65, 1.15, 'liso', 0x3f6130);
    for (let x = a + 0.1; x < b - 0.4; x += 0.42) caja(x, x + 0.3, 1.1, 1.28, 0.7, 1.1, 'liso', 0x50763b);
  }

  // ---------- curved steel terrace ----------
  const zf = x => { const t = x / 7 - 1; return -1.2 + 3 * t * t; };
  const Y0 = 4.25, Y1 = 4.72, N = 14;
  for (let i = 0; i < N; i++) {
    const a = i, b = i + 1, za = zf(a), zb = zf(b);
    cuad([a, Y1, za], [b, Y1, zb], [b, Y1, 4], [a, Y1, 4], 'concreto', 0x6b6863);
    cuad([a, Y0, za], [b, Y0, zb], [b, Y0, 2.6], [a, Y0, 2.6], 'metal', 0x222327);
    cuad([a, Y0, za], [b, Y0, zb], [b, Y1, zb], [a, Y1, za], 'metal', ACERO);
    cuad([a, Y1 - 0.06, za - 0.05], [b, Y1 - 0.06, zb - 0.05], [b, Y1, zb - 0.05], [a, Y1, za - 0.05], 'metal', 0x4a4d53);
    cuad([a, Y0, za - 0.05], [b, Y0, zb - 0.05], [b, Y0 + 0.06, zb - 0.05], [a, Y0 + 0.06, za - 0.05], 'metal', 0x4a4d53);
    // joists below
    if (i > 0) caja(a - 0.04, a + 0.04, Y0 - 0.14, Y0 + 0.02, za + 0.1, 2.6, 'metal', 0x2a2b2f);
  }
  for (const x of [0, 14]) cuad([x, Y0, 1.8], [x, Y0, 4], [x, Y1, 4], [x, Y1, 1.8], 'metal', ACERO);
  // supporting columns
  for (const x of [0.4, 3.6, 7, 10.4, 13.6]) {
    const z = zf(x) + 0.3;
    caja(x - 0.08, x + 0.08, 0, Y0 + 0.02, z - 0.08, z + 0.08, 'metal', 0x54575d);
    caja(x - 0.16, x + 0.16, 0, 0.05, z - 0.16, z + 0.16, 'metal', 0x54575d);
  }
  // railing: heavy posts, diagonal tubes and wire mesh
  const H = 1.65;
  function barra(p, q, w, col){
    const d = w / 2;
    cuad([p[0], p[1] - d, p[2]], [q[0], q[1] - d, q[2]], [q[0], q[1] + d, q[2]], [p[0], p[1] + d, p[2]], 'metal', col);
    cuad([p[0], p[1], p[2] - d], [q[0], q[1], q[2] - d], [q[0], q[1], q[2] + d], [p[0], p[1], p[2] + d], 'metal', col);
  }
  for (let i = 0; i <= 7; i++) {
    const x = Math.min(13.9, Math.max(0.1, i * 2)), z = zf(x) + 0.06;
    caja(x - 0.09, x + 0.09, Y1 - 0.05, Y1 + H + 0.08, z - 0.06, z + 0.06, 'metal', 0x2d2f34);
    if (i < 7) {
      const a = i * 2 + 0.1, b = i * 2 + 1.9;
      const lo = Y1 + 0.12, hi = Y1 + H - 0.12;
      barra([a, i % 2 ? hi : lo, zf(a) + 0.09], [b, i % 2 ? lo : hi, zf(b) + 0.09], 0.07, 0x9a9da0);
    }
  }
  for (let i = 0; i < N; i++) {
    const a = i, b = i + 1, za = zf(a) + 0.05, zb = zf(b) + 0.05;
    barra([a, Y1 + H, za], [b, Y1 + H, zb], 0.09, 0x2d2f34);
    barra([a, Y1 + 0.08, za], [b, Y1 + 0.08, zb], 0.06, 0x2d2f34);
    for (let j = 1; j < 12; j++) {
      const y = Y1 + 0.08 + j * 0.13;
      cuad([a, y, za], [b, y, zb], [b, y + 0.012, zb], [a, y + 0.012, za], 'metal', 0x44474c);
    }
    for (let j = 0; j < 8; j++) {
      const t = (j + 0.5) / 8, x = a + t, z = za + (zb - za) * t;
      cuad([x - 0.006, Y1, z], [x + 0.006, Y1, z], [x + 0.006, Y1 + H, z], [x - 0.006, Y1 + H, z], 'metal', 0x44474c);
    }
  }
  baranda('izq', 1.85, 4, Y1, 0.1, {alto: H, color: 0x2d2f34, cada: 0.14});
  baranda('der', 1.85, 4, Y1, 13.9, {alto: H, color: 0x2d2f34, cada: 0.14});

  // ---------- brick base of the terrace wall ----------
  caja(0.25, 13.95, 4.7, 6.05, 3.94, 4, 'ladrillo', 0xb0705a);
  for (const x of [5.2, 10.4]) {
    caja(x, x + 0.6, 5.3, 5.75, 3.9, 3.95, 'liso', 0xd8d6cf);
    for (let k = 0; k < 4; k++) pano('frente', x + 0.05, x + 0.55, 5.36 + k * 0.1, 5.4 + k * 0.1, 3.88, 'liso', 0x77766f);
  }

  // ---------- mural ----------
  const L = k => 3.965 - k * 0.015;
  const poly = (k, col, a, b, c, d) => {
    const e = d || [(c[0] + a[0]) / 2, (c[1] + a[1]) / 2];
    cuad([a[0], a[1], L(k)], [b[0], b[1], L(k)], [c[0], c[1], L(k)], [e[0], e[1], L(k)], 'liso', col);
  };
  const dis = (k, col, x, y, rx, ry, n) => disco(x, y, rx, ry, L(k), col, n);
  const rec = (k, col, a, b, y0, y1) => pano('frente', a, b, y0, y1, L(k), 'liso', col);
  const estrella = (k, col, x, y, r, n = 5, f = 0.42) => {
    for (let i = 0; i < n; i++) {
      const p = (q, s) => [x + s * Math.sin(q * Math.PI / n), y + s * Math.cos(q * Math.PI / n)];
      poly(k, col, [x, y], p(2 * i - 1, r * f), p(2 * i, r), p(2 * i + 1, r * f));
    }
  };
  rec(0, NAR, 0.25, 13.95, 6.05, 11.4);
  // coloured background shapes
  poly(1, AZUL, [0.25, 6.05], [2.6, 6.05], [1.7, 11.4], [0.25, 11.4]);
  poly(1, AZUL, [6.2, 9.4], [12.9, 9.7], [13.3, 11.4], [5.6, 11.4]);
  poly(1, 0x76abd0, [5.6, 6.05], [8.2, 6.05], [6.9, 9], [5.7, 8.6]);
  poly(1, ROSA, [2.3, 8.2], [3.6, 9.2], [3.2, 11.4], [2.1, 11.4]);
  poly(1, ROSA, [0.25, 6.6], [2.4, 7.2], [2.2, 7.9], [0.25, 7.7]);
  poly(1, MORA, [2.2, 11.4], [5.4, 11.4], [3.4, 10.5]);
  poly(1, MORA, [7.7, 6.1], [9.7, 6.3], [8.6, 6.95]);
  poly(1, ROSA, [9.7, 6.7], [11.4, 6.2], [11.6, 7.3]);
  poly(1, AZUL, [10.9, 7.7], [13.95, 6.6], [13.95, 8.1]);
  poly(1, 0xd6673f, [12.2, 9.2], [13.95, 8.3], [13.95, 9.6]);
  poly(1, MORA, [6.3, 8.9], [7.2, 9.6], [6.5, 10.1]);
  // gold mask, upper left
  dis(2, NEG, 1.2, 10.55, 0.75, 0.72, 16);
  dis(3, 0xd9c39a, 1.2, 10.6, 0.62, 0.57, 16);
  rec(4, NEG, 0.65, 1.75, 10.45, 10.62);
  for (let i = 0; i < 5; i++) rec(4, NEG, 0.78 + i * 0.19, 0.86 + i * 0.19, 10.7, 11);
  rec(4, NEG, 0.95, 1.45, 10.16, 10.27);
  dis(3, NEG, 0.5, 10.05, 0.2, 0.2); dis(3, NEG, 1.9, 10.05, 0.2, 0.2);
  dis(4, BLANCO, 0.5, 10.05, 0.1, 0.1); dis(4, BLANCO, 1.9, 10.05, 0.1, 0.1);
  // pink sun with palms
  dis(2, 0xe79aa6, 1.45, 8.75, 0.85, 0.8, 20);
  poly(3, NEG, [0.8, 8.25], [2.1, 8.25], [1.8, 8.4], [1.1, 8.4]);
  for (const [x, y] of [[1.2, 9.05], [1.75, 8.95]]) {
    poly(3, NEG, [x - 0.03, 8.3], [x + 0.05, 8.3], [x + 0.03, y], [x - 0.03, y]);
    estrella(4, NEG, x, y, 0.34, 7, 0.25);
  }
  // white triangles
  for (let j = 0; j < 3; j++) for (let i = 0; i <= j; i++) {
    const x = 0.75 + i * 0.3, y = 7.75 - j * 0.28;
    poly(2, BLANCO, [x, y], [x + 0.26, y], [x + 0.26, y + 0.24]);
  }
  // crown, lower left
  rec(2, NEG, 1.9, 3, 6.2, 6.32); rec(2, NEG, 1.9, 3, 6.5, 6.6);
  for (let i = 0; i < 5; i++) {
    const x = 1.95 + i * 0.25;
    poly(2, NEG, [x - 0.03, 6.55], [x + 0.05, 6.55], [x + 0.03, 7.15], [x - 0.02, 7.15]);
    dis(2, NEG, x, 7.2, 0.08, 0.08, 8);
  }
  // man: hair, face, jacket
  poly(2, 0x2c4c66, [3.1, 6.05], [6.7, 6.05], [5.9, 7.7], [3.7, 7.7]);
  poly(3, ROJO, [4.2, 6.05], [5.5, 6.05], [5.35, 7.6], [4.3, 7.6]);
  poly(4, NEG, [4.6, 6.05], [5.15, 6.05], [5.2, 7.5], [4.5, 7.5]);
  dis(2, NEG, 4.75, 9.65, 1.3, 1.2, 20);
  for (let k = 0; k < 11; k++) {
    const g = -0.35 + k * 0.385;
    dis(2.5, NEG, 4.75 + 1.18 * Math.cos(g), 9.65 + 1.08 * Math.sin(g), 0.27, 0.26, 8);
  }
  rec(3.5, 0xc9c4b8, 4.45, 5.15, 7.35, 8.2);
  dis(4, BLANCO, 4.85, 8.95, 0.72, 0.98, 18);
  poly(5, NEG, [4.12, 8.5], [4.5, 8], [4.55, 9.6], [4.15, 9.6]);
  rec(5, NEG, 4.62, 4.95, 9.18, 9.27); rec(5, NEG, 5.12, 5.42, 9.18, 9.27);
  dis(5, NEG, 4.79, 9.05, 0.13, 0.06, 8); dis(5, NEG, 5.26, 9.05, 0.13, 0.06, 8);
  poly(5, NEG, [4.92, 8.62], [5.2, 8.62], [5.06, 8.75]);
  rec(5, NEG, 4.75, 5.3, 8.4, 8.5);
  rec(5, 0x8c8780, 4.85, 5.2, 8.28, 8.34);
  // burst
  estrella(2, BLANCO, 7.1, 8.25, 0.85, 12, 0.65);
  aviso('frente', 6.7, 7.5, 8.08, 8.42, L(3), 'QUÉ RICO', {fondo: 0xf0ece0, tinta: 0xd6673f});
  // bull: horns, ears, head
  const cx = 9.5;
  for (const s of [-1, 1]) {
    const c = [[0.35, 9.25, 0.2], [0.95, 9.12, 0.19], [1.45, 9.3, 0.15], [1.66, 9.65, 0.1], [1.6, 9.98, 0.02]];
    for (let i = 0; i < 4; i++) {
      const [a, ya, wa] = c[i], [b, yb, wb] = c[i + 1];
      const v = i > 1 ? 1 : 0;
      poly(3, NEG, [cx + s * (a - v * wa), ya - (1 - v) * wa], [cx + s * (b - (i > 0 ? wb : 0)), yb - (i > 0 ? 0 : wb)],
        [cx + s * (b + (i > 0 ? wb : 0)), yb + (i > 0 ? 0 : wb)], [cx + s * (a + v * wa), ya + (1 - v) * wa]);
    }
    poly(3, 0x24506e, [cx + s * 0.5, 9.0], [cx + s * 1.15, 8.75], [cx + s * 0.6, 8.6]);
  }
  poly(4, 0x1d2a33, [cx - 0.68, 9.3], [cx + 0.68, 9.3], [cx + 0.38, 7.9], [cx - 0.38, 7.9]);
  dis(4, NEG, cx, 7.85, 0.5, 0.32, 14);
  poly(5, ROJO, [cx - 0.5, 9.1], [cx - 0.12, 8.9], [cx - 0.16, 8.1], [cx - 0.33, 8.1]);
  poly(5, ROJO, [cx + 0.5, 9.1], [cx + 0.12, 8.9], [cx + 0.16, 8.1], [cx + 0.33, 8.1]);
  poly(5, 0x3f9a7c, [cx, 8.95], [cx + 0.12, 8.5], [cx, 8.05], [cx - 0.12, 8.5]);
  estrella(6, 0xe9c34c, cx, 9.12, 0.3, 8, 0.45);
  for (const s of [-1, 1]) {
    dis(6, BLANCO, cx + s * 0.36, 8.72, 0.1, 0.07, 8);
    dis(5, 0xc9826a, cx + s * 0.2, 7.86, 0.11, 0.09, 8);
  }
  // chiva bus
  rec(2, NEG, 7.55, 9, 7.0, 7.6);
  rec(3, 0xd9a13b, 7.6, 8.95, 7.05, 7.2);
  rec(3, ROJO, 7.55, 9.05, 7.55, 7.66);
  for (let i = 0; i < 5; i++) rec(3, 0x9cc3d6, 7.63 + i * 0.26, 7.82 + i * 0.26, 7.26, 7.5);
  dis(4, NEG, 7.9, 6.98, 0.15, 0.15, 10); dis(4, NEG, 8.7, 6.98, 0.15, 0.15, 10);
  // dancing couple
  for (const x of [11.3, 11.75]) {
    dis(2, 0x6b3b2a, x, 7.95, 0.14, 0.16, 10);
    poly(2, x < 11.5 ? BLANCO : 0xc9826a, [x - 0.2, 7.2], [x + 0.2, 7.2], [x + 0.14, 7.8], [x - 0.14, 7.8]);
    poly(2, 0x6b3b2a, [x - 0.15, 6.5], [x - 0.02, 6.5], [x + 0.12, 7.2], [x - 0.12, 7.2]);
  }
  // woman at right
  dis(2, NEG, 13.05, 10.1, 0.55, 0.55, 16);
  dis(3, 0x9a5a3c, 13.0, 9.92, 0.27, 0.36, 12);
  poly(2, 0x9a5a3c, [12.5, 8.5], [13.7, 8.5], [13.4, 9.5], [12.75, 9.5]);
  poly(3, 0x3f9a7c, [12.55, 8.1], [13.65, 8.1], [13.55, 9.05], [12.65, 9.05]);
  // stars and flashes
  estrella(3, BLANCO, 6.15, 11.0, 0.3);
  estrella(3, BLANCO, 12.1, 9.4, 0.22);
  estrella(3, BLANCO, 10.6, 7.6, 0.2);
  estrella(3, ROJO, 6.75, 9.65, 0.32, 4, 0.3);
  // lettering
  aviso('frente', 6.7, 12.2, 10.3, 11.2, L(3), 'COLOMBIA', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 8.2, 11.2, 9.93, 10.28, L(3), '¡¡¡ PURO VACILE!', {fondo: AZUL, tinta: 0xffffff});
  // edges of the mural
  caja(0, 0.25, 4.7, 11.5, 3.85, 4, 'concreto', 0xb4b3ae);
  caja(0, 14, 11.4, 11.54, 3.84, 4.3, 'liso', 0xb3252d);

  // ---------- PALENQUE: yellow house balcony ----------
  const A = 4.8, B = 12.8;
  caja(A, B, 12.2, 12.4, 2.6, 4.35, 'liso', AMA);
  inclinado(A, B, 11.56, 3.86, 12.2, 2.66, 'liso', AMA2);
  for (let i = 0; i <= 16; i++) {
    const x = A + 0.05 + i * (B - A - 0.1) / 16;
    cuad([x - 0.03, 11.54, 3.82], [x + 0.03, 11.54, 3.82], [x + 0.03, 12.2, 2.62], [x - 0.03, 12.2, 2.62], 'liso', AMA);
  }
  for (const x of [A, B]) cuad([x, 11.54, 3.86], [x, 12.2, 2.62], [x, 12.2, 4.3], [x, 11.54, 4.3], 'liso', AMA);
  caja(5.5, 12.1, 11.62, 12.36, 2.5, 2.62, 'liso', 0x242320);
  aviso('frente', 5.6, 12, 11.86, 12.33, 2.48, 'PALENQUE', {fondo: 0x242320, tinta: 0xe5cf72});
  aviso('frente', 7.6, 10.4, 11.64, 11.86, 2.48, 'Tropical House', {fondo: 0x242320, tinta: 0xe5cf72});
  for (const x of [6, 8.8, 11.6]) caja(x - 0.04, x + 0.04, 11.66, 12.3, 2.6, 3.7, 'metal', AMA2);
  // yellow wall and balcony doors
  caja(A, B, 12.4, 14.65, 4.18, 4.32, 'liso', AMA);
  rejilla(A + 0.2, B - 0.2, 12.45, 14.35, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 4.18, {vidrio: 0x3b4a4e, marco: 0xf0dc8a, nx: 2, ny: 3, grosor: 0.09});
  }, {margenX: 0.25, margenY: 0.02});
  baranda('frente', A + 0.05, B - 0.05, 12.4, 2.7, {alto: 0.95, color: 0xead36c, cada: 0.17});
  baranda('izq', 2.7, 4.2, 12.4, A + 0.06, {alto: 0.95, color: 0xead36c, cada: 0.17});
  baranda('der', 2.7, 4.2, 12.4, B - 0.06, {alto: 0.95, color: 0xead36c, cada: 0.17});
  for (let i = 0; i <= 5; i++) {
    const x = A + 0.08 + i * (B - A - 0.16) / 5;
    caja(x - 0.07, x + 0.07, 12.4, 14.6, 2.64, 2.78, 'liso', 0xe6cc5c);
    caja(x - 0.12, x + 0.12, 14.35, 14.6, 2.6, 2.82, 'liso', AMA);
  }
  caja(A - 0.05, B + 0.05, 14.58, 14.75, 2.5, 4.35, 'liso', AMA);
  inclinado(A - 0.05, B + 0.05, 14.75, 2.5, 15.1, 4.35, 'liso', AMA2);
  for (const x of [A - 0.05, B + 0.05]) cuad([x, 14.75, 2.5], [x, 14.75, 4.35], [x, 15.1, 4.35], [x, 14.92, 3.42], 'liso', AMA);

  // ---------- sides and rear (inferred) ----------
  for (const [c, p] of [['izq', 0.3], ['der', 13.7]]) {
    for (let i = 0; i < 3; i++) ventana(c, 6.5 + i * 3.5, 8.3 + i * 3.5, 12.9, 14.2, p, {vidrio: 0x46565c, marco: 0x1c1d20, nx: 2});
  }
  rejilla(1, 13, 5, 11, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.8, {vidrio: 0x55666c, marco: 0x3a3c40, nx: 3});
  }, {margenX: 0.5, margenY: 0.75});
  caja(1.5, 4.5, 0, 3, 32.8, 32.9, 'metal', 0x4b4e53);
  ventana('fondo', 6, 8, 1.2, 2.8, 32.8, {vidrio: 0x55666c, marco: 0x3a3c40, nx: 2});
  caja(10.5, 11.6, 0, 2.3, 32.8, 32.9, 'metal', 0x3a3c40);
  rejilla(1.5, 12.5, 12.6, 14.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 17, {vidrio: 0x46565c, marco: 0x1c1d20, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
}
