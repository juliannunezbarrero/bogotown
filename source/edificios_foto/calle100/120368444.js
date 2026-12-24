export const medidas = { ancho: 29.9, fondo: 38, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 29.9, ZB = 37.85;
  const BROWN = 0x4f3b31, BROWN2 = 0x46342b, JOINT = 0x35271f;
  const DARK = 0x25262a, SLAT = 0x3d3e42, BLACK = 0x17181b;
  const WALL = 0xb9b4a8, INNER = 0xcfcabd, WHITE = 0xf2f3f5;

  // ---------- main volumes ----------
  caja(0, 19.7, 0, 8.2, 0.5, 14, 'concreto', WALL);
  caja(0, W, 0, 8.2, 14, ZB, 'concreto', WALL);
  caja(29.6, W, 0, 8.2, 0.5, 14, 'concreto', WALL);
  caja(19.7, 29.6, 7.9, 8.2, 0.5, 14, 'metal', 0x9a9c9b);

  // ---------- low gabled roof behind the parapet ----------
  const RX = 14.95, RY = 9.3, EY = 8.25;
  cuad([0.25, EY, 0.5], [RX, RY, 0.5], [RX, RY, ZB], [0.25, EY, ZB], 'metal', 0x8d9091);
  cuad([W - 0.25, EY, 0.5], [RX, RY, 0.5], [RX, RY, ZB], [W - 0.25, EY, ZB], 'metal', 0x858889);
  cuad([0, 8.2, ZB], [RX, 8.2, ZB], [RX, RY, ZB], [0, EY, ZB], 'concreto', WALL);
  cuad([W, 8.2, ZB], [RX, 8.2, ZB], [RX, RY, ZB], [W, EY, ZB], 'concreto', WALL);
  caja(RX - 0.2, RX + 0.2, RY - 0.1, RY + 0.06, 0.5, ZB, 'metal', 0x747778);
  const ry = x => EY + (RY - EY) * (x < RX ? (x - 0.25) / (RX - 0.25) : (W - 0.25 - x) / (RX - 0.25)) + 0.03;
  for (let k = 0; k < 5; k++) {
    const z0 = 5 + k * 6.4, z1 = z0 + 3.2;
    for (const [a, b] of [[4, 5.2], [9, 10.2], [19.7, 20.9], [24.7, 25.9]])
      cuad([a, ry(a), z0], [b, ry(b), z0], [b, ry(b), z1], [a, ry(a), z1], 'liso', 0xd5dcda);
  }
  // side parapets
  caja(0, 0.25, 8.2, 9.9, 0.5, 4, 'metal', DARK);
  caja(W - 0.25, W, 8.2, 9.9, 0.5, 4, 'metal', DARK);
  caja(0, 0.25, 8.2, 8.75, 4, ZB, 'concreto', WALL);
  caja(W - 0.25, W, 8.2, 8.75, 4, ZB, 'concreto', WALL);

  // ---------- front: brown panelled fascia ----------
  caja(0, 4.4, 5.1, 8.6, 0, 0.5, 'liso', BROWN);
  caja(4.4, W, 6.4, 8.6, 0, 0.5, 'liso', BROWN);
  caja(28.8, W, 0, 6.4, 0, 0.5, 'liso', BROWN2);
  for (let i = 1; i < 12; i++) {
    const x = i * 2.49;
    pano('frente', x - 0.012, x + 0.012, x < 4.4 ? 5.1 : 6.4, 8.6, -0.01, 'liso', JOINT);
  }
  pano('frente', 0, W, 7.5, 7.524, -0.01, 'liso', JOINT);
  pano('frente', 0, 4.4, 6.39, 6.414, -0.01, 'liso', JOINT);
  for (const y of [1.6, 3.2, 4.8, 6.4]) pano('frente', 28.8, W, y, y + 0.024, -0.01, 'liso', JOINT);

  // ---------- slatted black crown ----------
  caja(0, W, 8.6, 9.9, 0.1, 0.5, 'metal', BLACK);
  for (let i = 0; i < 12; i++) {
    const y = 8.6 + i * 0.108;
    caja(0, W, y, y + 0.06, 0, 0.1, 'metal', SLAT);
  }
  caja(0, W, 9.88, 9.95, 0, 0.5, 'metal', DARK);

  // ---------- black band and louvre above the showroom ----------
  caja(4.4, 19.4, 5.75, 6.4, 0.08, 0.5, 'liso', 0x242427);
  caja(4.4, 19.4, 5.1, 5.75, 0.34, 0.5, 'metal', BLACK);
  for (let i = 0; i < 5; i++) {
    const y = 5.13 + i * 0.125;
    caja(4.4, 19.4, y, y + 0.065, 0.2, 0.34, 'metal', 0x85827b);
  }
  for (let i = 0; i <= 6; i++) {
    const x = 4.4 + i * 2.49;
    caja(x, x + 0.06, 5.1, 5.75, 0.17, 0.34, 'metal', 0x2b2b2d);
  }
  // louvred lintel over the vehicle entrance
  caja(19.4, 28.8, 5.15, 6.4, 0.16, 0.5, 'metal', BLACK);
  for (let i = 0; i < 11; i++) {
    const y = 5.17 + i * 0.112;
    caja(19.4, 28.8, y, y + 0.058, 0.05, 0.16, 'metal', 0x5b5c5e);
  }

  // ---------- showroom glass front with printed vinyls ----------
  caja(0, 0.35, 0, 5.1, 0.05, 0.5, 'liso', 0x1d1c1d);
  caja(19.3, 19.7, 0, 5.15, 0.1, 0.5, 'metal', 0x2a2c2e);
  caja(0.35, 19.3, 0, 5.1, 0.34, 0.5, 'liso', BLACK);
  const q = (a, b, c, d, z, col, mat) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], mat || 'liso', col);
  const G = 0.31, S1 = 0.29, S2 = 0.275, S3 = 0.26, S4 = 0.245;
  // panel 1: grey dusk sky
  pano('frente', 0.35, 4.3, 3.2, 5.1, G, 'vidrio', 0x8d8f90);
  pano('frente', 0.35, 4.3, 2.2, 3.2, G, 'vidrio', 0xa08f7d);
  pano('frente', 0.35, 4.3, 0, 2.2, G, 'vidrio', 0x202226);
  // panel 2: dark red forest
  pano('frente', 4.3, 9.6, 2.8, 5.1, G, 'vidrio', 0x43261f);
  pano('frente', 4.3, 9.6, 0, 2.8, G, 'vidrio', 0x1f1816);
  // panel 3: glass city
  pano('frente', 9.6, 19.3, 1.5, 5.1, G, 'vidrio', 0x3e617f);
  pano('frente', 9.6, 19.3, 0, 1.5, G, 'vidrio', 0x1c2126);

  // car 1, front view
  q([1.45, 3.5], [3.5, 3.5], [3.95, 2.6], [1.0, 2.6], S1, 0x15171a);
  q([1.6, 3.38], [3.35, 3.38], [3.65, 2.75], [1.3, 2.75], S2, 0x343a40);
  q([0.9, 2.6], [4.05, 2.6], [4.2, 0.9], [0.75, 0.9], S1, 0x101114);
  for (let i = 0; i < 9; i++) pano('frente', 1.6 + i * 0.21, 1.65 + i * 0.21, 1.4, 1.95, S2, 'liso', 0x6d7074);
  const octo = (cx, cy, rx, r, z, col) => {
    const k = 0.42;
    q([cx - rx, cy - r * k], [cx + rx, cy - r * k], [cx + rx, cy + r * k], [cx - rx, cy + r * k], z, col);
    q([cx - rx, cy + r * k], [cx + rx, cy + r * k], [cx + rx * k, cy + r], [cx - rx * k, cy + r], z, col);
    q([cx - rx, cy - r * k], [cx + rx, cy - r * k], [cx + rx * k, cy - r], [cx - rx * k, cy - r], z, col);
  };
  octo(1.1, 2.0, 0.2, 0.2, S3, 0xfff6d8);
  octo(3.85, 2.15, 0.2, 0.2, S3, 0xfff6d8);

  // car 2, rear view
  q([5.7, 4.2], [8.4, 4.2], [9.2, 3.2], [5.0, 3.2], S1, 0x2c2a2b);
  q([5.9, 4.08], [8.2, 4.08], [8.7, 3.6], [5.5, 3.6], S2, 0x4a4444);
  q([4.8, 3.2], [9.3, 3.2], [9.2, 1.0], [4.7, 1.0], S1, 0x141315);
  pano('frente', 5.4, 8.9, 3.38, 3.46, S3, 'liso', 0xe0392c);
  q([5.2, 1.7], [6.3, 1.7], [6.05, 2.35], [5.45, 2.2], S3, 0xc8712c);
  q([5.5, 1.75], [6.0, 1.75], [5.9, 2.15], [5.65, 2.1], S4, 0xf4c25a);

  // city background and car 3
  for (let i = 0; i < 6; i++) {
    const y = 2.2 + i * 0.48;
    q([15.6, y], [19.3, y + 0.22], [19.3, y + 0.34], [15.6, y + 0.1], S1, 0xa7bac7);
  }
  for (let i = 0; i < 5; i++) pano('frente', 9.8 + i * 0.75, 10.1 + i * 0.75, 2.4, 5.0, S1, 'liso', i % 2 ? 0x6f8ba0 : 0x24384c);
  pano('frente', 17.6, 19.3, 1.05, 1.5, S1, 'liso', 0x5d7a35);
  q([12.0, 4.05], [15.0, 4.05], [16.6, 3.0], [11.4, 3.0], S2, 0x52656d);
  q([12.2, 3.85], [13.5, 3.85], [13.6, 3.1], [11.8, 3.1], S3, 0x1b2329);
  q([13.7, 3.9], [14.9, 3.9], [16.3, 3.05], [14.0, 3.05], S3, 0x2c3a43);
  q([11.3, 3.0], [16.6, 3.0], [17.6, 2.5], [11.2, 2.5], S2, 0x647a82);
  q([11.2, 2.5], [17.6, 2.5], [17.7, 1.1], [11.4, 1.3], S2, 0x43555d);
  q([14.5, 2.2], [17.65, 2.3], [17.6, 0.85], [14.6, 0.85], S3, 0x14171a);
  pano('frente', 14.4, 15.0, 2.2, 2.32, S4, 'liso', 0xf4f8ff);
  pano('frente', 17.1, 17.6, 2.25, 2.35, S4, 'liso', 0xf4f8ff);
  for (const [cx, r] of [[11.7, 0.62], [13.7, 0.75]]) {
    octo(cx, 1.45, r * 0.7, r, S3, 0x0e0f10);
    octo(cx, 1.45, r * 0.48, r * 0.7, S4, 0x8f979b);
    octo(cx, 1.45, r * 0.18, r * 0.28, 0.235, 0x1b1d1f);
  }
  // vinyl lettering
  aviso('frente', 0.5, 3.4, 0.35, 0.72, S4, 'TECNOLOGÍA', {fondo: 0x202226, tinta: 0xf0f0f0});
  aviso('frente', 6.4, 9.35, 0.35, 0.72, S4, 'SEGURIDAD', {fondo: 0x1b1716, tinta: 0xf0f0f0});
  aviso('frente', 10.1, 14.1, 0.68, 0.98, 0.225, 'CONOCE MÁS', {fondo: 0x1c2126, tinta: 0xf0f0f0});
  aviso('frente', 10.1, 14.1, 0.3, 0.62, 0.225, 'VOYAHCOLOMBIA.COM', {fondo: 0x1c2126, tinta: 0xf0f0f0});
  aviso('frente', 16.1, 19.1, 0.4, 0.82, 0.225, 'GEZPOMOTOR', {fondo: 0x1c2126, tinta: 0xffffff});
  // glazing joints and sills
  for (const x of [4.27, 9.57]) caja(x, x + 0.05, 0, 5.1, 0.22, 0.34, 'metal', 0x202124);
  caja(0.35, 19.3, 0, 0.1, 0.15, 0.34, 'metal', 0x2b2d30);
  caja(0.35, 19.3, 5.02, 5.1, 0.15, 0.34, 'metal', 0x2b2d30);

  // ---------- raised lettering ----------
  const prism = (p, zf, zb, col) => {
    q(p[0], p[1], p[2], p[3], zf, col);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], zb], [a[0], a[1], zb], 'liso', 0xb9bbbe);
    }
  };
  const stroke = (x1, y1, x2, y2, w, zf, zb, col) => {
    const dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), h = w / 2;
    if (Math.abs(dy) < 0.001) {
      const a = Math.min(x1, x2) - h, b = Math.max(x1, x2) + h;
      prism([[a, y1 - h], [b, y1 - h], [b, y1 + h], [a, y1 + h]], zf, zb, col);
    } else {
      const o = h * L / Math.abs(dy), s = h / Math.abs(dy);
      const ax = x1 - dx * s, ay = y1 - dy * s, bx = x2 + dx * s, by = y2 + dy * s;
      prism([[ax - o, ay], [ax + o, ay], [bx + o, by], [bx - o, by]], zf, zb, col);
    }
  };
  const F = {
    V: [[0, 1, .5, 0], [1, 1, .5, 0]],
    O: [[0, 0, 1, 0], [0, 1, 1, 1], [0, 0, 0, 1], [1, 0, 1, 1]],
    Y: [[0, 1, .5, .42], [1, 1, .5, .42], [.5, .42, .5, 0]],
    A: [[0, 0, .5, 1], [1, 0, .5, 1]],
    H: [[0, 0, 0, 1], [1, 0, 1, 1], [0, .5, 1, .5]],
    G: [[0, 1, 1, 1], [0, 0, 0, 1], [0, 0, 1, 0], [1, 0, 1, .5], [.55, .5, 1, .5]],
    E: [[0, 0, 0, 1], [0, 1, 1, 1], [0, .5, .85, .5], [0, 0, 1, 0]],
    Z: [[0, 1, 1, 1], [1, 1, 0, 0], [0, 0, 1, 0]],
    P: [[0, 0, 0, 1], [0, 1, 1, 1], [1, .45, 1, 1], [0, .45, 1, .45]],
    M: [[0, 0, 0, 1], [1, 0, 1, 1], [0, 1, .5, .3], [1, 1, .5, .3]],
    T: [[0, 1, 1, 1], [.5, 0, .5, 1]],
    R: [[0, 0, 0, 1], [0, 1, 1, 1], [1, .45, 1, 1], [0, .45, 1, .45], [.5, .45, 1, 0]]
  };
  const letter = (c, x0, x1, y0, y1, w, zf, zb) => {
    for (const s of F[c]) stroke(x0 + s[0] * (x1 - x0), y0 + s[1] * (y1 - y0),
      x0 + s[2] * (x1 - x0), y0 + s[3] * (y1 - y0), w, zf, zb, WHITE);
  };
  const VO = [['V', 4.7, 5.95], ['O', 6.25, 7.35], ['Y', 7.7, 8.85], ['A', 9.02, 10.18], ['H', 10.55, 11.7]];
  for (const [c, a, b] of VO) letter(c, a, b, 7.2, 7.88, 0.16, -0.14, 0);
  const GZ = 'GEZPOMOTOR';
  for (let i = 0; i < GZ.length; i++) {
    const x = 22.85 + i * 0.465;
    letter(GZ[i], x, x + 0.28, 9.12, 9.48, 0.075, -0.12, 0.1);
  }
  // Voyah winged emblem (large on the fascia, small on the vinyls)
  const emblem = (cx, cy, s, zf, zb) => {
    for (const m of [-1, 1]) {
      const t = (x, y) => [cx + m * x * s, cy + y * s];
      prism([t(1.03, 1.35), t(0.98, 0.78), t(0.45, 0.2), t(0.45, 0.72)], zf, zb, WHITE);
      prism([t(0.45, 0.72), t(0.45, 0.2), t(0.17, -0.95), t(0.17, 0.42)], zf, zb, WHITE);
    }
    prism([[cx - 0.1 * s, cy + 0.68 * s], [cx + 0.1 * s, cy + 0.68 * s],
      [cx + 0.05 * s, cy - 1.35 * s], [cx - 0.05 * s, cy - 1.35 * s]], zf, zb, WHITE);
  };
  emblem(2.38, 6.9, 1, -0.14, 0);
  for (const x of [1.35, 10.5]) {
    emblem(x, 4.3, 0.25, 0.24, 0.31);
    let k = 0;
    for (const c of 'VOYAH') {
      const a = x + 0.45 + k * 0.38;
      letter(c, a, a + 0.26, 4.2, 4.38, 0.045, 0.24, 0.31);
      k++;
    }
  }

  // ---------- open vehicle entrance, recessed hall ----------
  techo(19.7, 29.6, 0, 14, 0.03, 'concreto', 0x8f8a80);
  pano('der', 0.5, 14, 0.03, 7.9, 19.72, 'liso', 0x77746d);
  pano('izq', 0.5, 14, 0.03, 7.9, 29.58, 'liso', INNER);
  pano('frente', 19.7, 29.6, 0.03, 7.9, 13.97, 'liso', 0xb5b0a5);
  ventana('frente', 20.0, 24.6, 0.1, 2.5, 13.95, {vidrio: 0x1b2024, marco: 0x202225, nx: 4});
  ventana('frente', 20.0, 24.6, 2.9, 5.0, 13.95, {vidrio: 0x232a2e, marco: 0x202225, nx: 4});
  for (const z of [3, 6.5, 10]) {
    caja(19.7, 29.6, 5.9, 6.0, z, z + 0.1, 'metal', 0xc9cac6);
    caja(19.7, 29.6, 7.2, 7.3, z, z + 0.1, 'metal', 0xc9cac6);
    for (let i = 0; i < 8; i++) {
      const a = 19.7 + i * 1.2375, b = a + 1.2375;
      const ya = i % 2 ? 7.2 : 5.95, yb = i % 2 ? 5.95 : 7.2;
      cuad([a, ya, z + 0.05], [a, ya + 0.08, z + 0.05], [b, yb + 0.08, z + 0.05], [b, yb, z + 0.05], 'metal', 0xc9cac6);
    }
  }
  for (const x of [21.8, 26.2]) caja(x, x + 0.18, 5.82, 5.9, 3, 10.1, 'liso', 0xf7f8f2);
  // folded green glass doors at the right jamb
  const doors = [[26.9, 1.7, 27.5, 0.6], [27.5, 0.6, 27.95, 1.7], [27.95, 1.7, 28.4, 0.6], [28.4, 0.6, 28.8, 1.7]];
  for (const [xa, za, xb, zb] of doors) {
    cuad([xa, 0.03, za], [xb, 0.03, zb], [xb, 5.15, zb], [xa, 5.15, za], 'vidrio', 0x1f5a4c);
    for (const [x, z] of [[xa, za], [xb, zb]])
      caja(x - 0.03, x + 0.03, 0, 5.2, z - 0.03, z + 0.03, 'metal', 0x1d2322);
    for (const y of [0.03, 2.5, 5.05])
      cuad([xa, y, za - 0.02], [xb, y, zb - 0.02], [xb, y + 0.1, zb - 0.02], [xa, y + 0.1, za - 0.02], 'metal', 0x1d2322);
  }
  caja(26.8, 28.85, 5.12, 5.22, 0.45, 1.75, 'metal', 0x2a2c2e);

  // ---------- rear facade ----------
  rejilla(1, 28.9, 5.4, 7.2, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4b5a60, marco: 0x3a3c3e, nx: 3});
  }, {margenX: 0.6, margenY: 0.1});
  pano('fondo', 12.5, 16.5, 0, 4, ZB + 0.02, 'metal', 0x6d7173);
  for (let i = 1; i < 10; i++) pano('fondo', 12.5, 16.5, i * 0.4, i * 0.4 + 0.03, ZB + 0.035, 'metal', 0x4c5052);
  pano('fondo', 19, 20, 0, 2.2, ZB + 0.02, 'metal', 0x4a4d50);
}
