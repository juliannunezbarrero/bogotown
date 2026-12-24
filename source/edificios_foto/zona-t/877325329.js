export const medidas = { ancho: 10.1, fondo: 14.1, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 14.1;
  const CORTEN = 0x6b4030, CORTEN_L = 0x7d4a33, CORTEN_D = 0x452a21;
  const NEGRO = 0x1b1c1f, NEGRO2 = 0x292a2e, TEAL = 0x3fa79c, ROSA = 0xdcb4bc;
  const VID = 0x2a3438, ROJO = 0xc9242f;

  // helpers on front-facing planes
  const barra = (xa, ya, xb, yb, w, z, mat, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], mat, col);
  };
  const disco = (x, y, rx, ry, z, col) => {
    const p = [];
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3 + 0.3;
      p.push([x + rx * Math.cos(a), y + ry * Math.sin(a), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[3], p[4], p[5], p[0], 'liso', col);
  };
  const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  // ---------- main volumes ----------
  caja(0, W, 0, 4.2, 0.4, D, 'concreto', 0x55565a);
  caja(0, W, 4.2, 9.5, 1.0, D, 'concreto', 0x77787a);
  techo(0.15, W - 0.15, 1.1, D - 0.15, 9.52, 'concreto', 0x6d6e6e);
  // parapets
  caja(0, 0.15, 9.5, 9.85, 1.0, D, 'concreto', 0x6a6b6d);
  caja(W - 0.15, W, 9.5, 9.85, 1.0, D, 'concreto', 0x6a6b6d);
  caja(0.15, W - 0.15, 9.5, 9.85, D - 0.15, D, 'concreto', 0x6a6b6d);
  // rooftop elements
  caja(6.6, 9.0, 9.5, 10.3, 9.6, 12.4, 'concreto', 0x7c7d7d);
  caja(1.4, 2.7, 9.5, 10.2, 6.2, 7.3, 'metal', 0x9a9da0);
  caja(3.3, 4.2, 9.5, 10.05, 6.3, 7.2, 'metal', 0x8b8e91);
  caja(3.6, 6.2, 9.5, 9.7, 9.4, 11.4, 'metal', 0x55585c);
  techo(3.7, 6.1, 9.5, 11.3, 9.72, 'vidrio', 0x4b5a62);

  // ---------- weathering-steel frame ----------
  const FZ = -0.4, X0 = 0.85, X1 = 9.3, Y0 = 5.2, Y1 = 9.6;
  caja(0, X0, 4.2, 10.4, FZ, 1.0, 'metal', CORTEN);
  caja(X1, W, 4.2, 10.4, FZ, 1.0, 'metal', CORTEN);
  caja(X0, X1, 4.2, Y0, FZ, 1.0, 'metal', CORTEN_L);
  caja(X0, X1, Y1, 10.4, FZ, 1.0, 'metal', CORTEN);
  const fz = FZ - 0.015;
  // edge profiles
  barra(0, 10.36, W, 10.36, 0.07, fz, 'metal', CORTEN_D);
  barra(0, 4.24, W, 4.24, 0.07, fz, 'metal', CORTEN_D);
  barra(0.035, 4.2, 0.035, 10.4, 0.07, fz, 'metal', CORTEN_D);
  barra(W - 0.035, 4.2, W - 0.035, 10.4, 0.07, fz, 'metal', CORTEN_D);
  barra(X0, Y1 + 0.02, X1, Y1 + 0.02, 0.04, fz, 'metal', CORTEN_D);
  barra(X0, Y0 - 0.02, X1, Y0 - 0.02, 0.04, fz, 'metal', CORTEN_D);
  barra(X0 - 0.02, Y0, X0 - 0.02, Y1, 0.04, fz, 'metal', CORTEN_D);
  barra(X1 + 0.02, Y0, X1 + 0.02, Y1, 0.04, fz, 'metal', CORTEN_D);
  // truss showing through the mesh
  const paso = (X1 - X0) / 6;
  for (let i = 0; i < 6; i++) {
    const a = X0 + i * paso, b = a + paso, up = i % 2 === 0;
    barra(a, up ? 9.66 : 10.3, b, up ? 10.3 : 9.66, 0.035, fz, 'metal', CORTEN_D);
    barra(a, up ? 4.3 : 5.14, b, up ? 5.14 : 4.3, 0.03, fz, 'metal', 0x5b3527);
    barra(a, 9.64, a, 10.33, 0.03, fz, 'metal', CORTEN_D);
    barra(a, 4.28, a, 5.16, 0.025, fz, 'metal', 0x5b3527);
  }
  for (let i = 0; i < 4; i++) {
    const a = Y0 + i * 1.1, b = a + 1.1, up = i % 2 === 0;
    barra(up ? 0.09 : 0.79, a, up ? 0.79 : 0.09, b, 0.03, fz, 'metal', CORTEN_D);
    barra(up ? 9.36 : 10.01, a, up ? 10.01 : 9.36, b, 0.03, fz, 'metal', CORTEN_D);
    barra(0.08, a, 0.8, a, 0.025, fz, 'metal', CORTEN_D);
    barra(9.35, a, 10.02, a, 0.025, fz, 'metal', CORTEN_D);
  }
  // pale opening seen through the upper mesh
  barra(6.4, 10.18, 8.3, 10.18, 0.035, fz - 0.005, 'liso', 0xc9c5c0);
  barra(6.4, 9.78, 7.6, 9.78, 0.035, fz - 0.005, 'liso', 0xc9c5c0);
  barra(6.4, 9.78, 6.4, 10.18, 0.035, fz - 0.005, 'liso', 0xc9c5c0);
  pano('frente', 8.3, 8.75, 9.82, 10.2, fz - 0.005, 'liso', 0xa59b94);

  // ---------- perforated panels: 7 x 3 ----------
  caja(X0, X1, Y0, Y1, 0.12, 1.0, 'liso', 0x141517);
  const OSC = 0x3b3e43, MED = 0x55595e, CLA = 0x92969b, MIT = 0x2d2d2e;
  const tonos = [
    [OSC, OSC, CLA, OSC, CLA, MED, OSC],
    [MIT, MIT, MIT, MIT, MIT, MIT, MIT],
    [OSC, OSC, CLA, MED, CLA, OSC, OSC]
  ];
  const pw = (X1 - X0) / 7, ph = (Y1 - Y0) / 3;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 7; i++) {
    const a = X0 + i * pw, b = Y0 + j * ph;
    pano('frente', a + 0.012, a + pw - 0.012, b + 0.012, b + ph - 0.012, 0.1, 'metal', tonos[j][i]);
    const nx = 6, ny = 7;
    for (let v = 0; v < ny; v++) for (let u = 0; u < nx; u++) {
      const n = u + nx * (v + ny * (i + 7 * j)) + 1;
      const r = 0.022 + 0.043 * azar(n + 900);
      const cx = a + 0.07 + (u + 0.2 + 0.6 * azar(n)) * (pw - 0.14) / nx;
      const cy = b + 0.07 + (v + 0.2 + 0.6 * azar(n + 400)) * (ph - 0.14) / ny;
      const oliva = j === 1 || (i === 6 && azar(n + 77) > 0.4);
      disco(cx, cy, r, r, 0.085, oliva ? (azar(n + 33) > 0.45 ? 0x62563a : 0x17171a) : 0x0d0e10);
    }
  }
  // small pale plate, lower left
  pano('frente', 1.75, 2.55, 5.45, 5.9, 0.07, 'liso', 0xa7aaac);

  // ---------- red "1" ----------
  const cx = 4.72, by = 6.05, zf = -0.5, zb = 0.1;
  const L = [[-0.62, 0], [-0.62, 0.09], [-0.36, 0.2], [-0.26, 0.5], [-0.2, 2.65]];
  const R = [[0.62, 0], [0.62, 0.09], [0.38, 0.2], [0.29, 0.5], [0.24, 2.4]];
  const P = (q, z) => [cx + q[0], by + q[1], z];
  for (let k = 0; k < 4; k++) {
    cuad(P(L[k], zf), P(R[k], zf), P(R[k + 1], zf), P(L[k + 1], zf), 'liso', ROJO);
    cuad(P(L[k], zf), P(L[k + 1], zf), P(L[k + 1], zb), P(L[k], zb), 'liso', 0xa81c27);
    cuad(P(R[k], zf), P(R[k + 1], zf), P(R[k + 1], zb), P(R[k], zb), 'liso', 0x9b1822);
  }
  cuad(P(L[0], zf), P(R[0], zf), P(R[0], zb), P(L[0], zb), 'liso', 0x8c1620);
  cuad(P(L[4], zf), P(R[4], zf), P(R[4], zb), P(L[4], zb), 'liso', 0xd83a43);

  // ---------- right ground floor: black entrance 83-18 ----------
  const SX = 5.55;
  caja(SX, W, 3.1, 3.8, 0.05, 0.4, 'metal', NEGRO);
  caja(SX, W, 3.85, 4.0, -0.35, 0.4, 'metal', 0x4a4844);
  caja(SX, W, 3.8, 3.85, 0.1, 0.4, 'liso', 0x101113);
  caja(SX, W, 4.0, 4.2, 0.1, 0.4, 'liso', 0x17181a);
  aviso('frente', 5.65, 7.3, 3.17, 3.68, 0.03, '83-18', {fondo: 0x1b1c1f, tinta: 0xe4e4e2});
  caja(SX, 5.68, 0, 3.1, 0.1, 0.4, 'metal', NEGRO);
  caja(7.5, 7.68, 0, 3.1, 0.1, 0.4, 'metal', NEGRO);
  caja(9.82, W, 0, 3.85, 0.0, 0.4, 'metal', NEGRO2);
  caja(5.68, 9.82, 0, 0.12, 0.2, 0.4, 'concreto', 0x3a3a3b);
  const hojas = [[5.68, 6.59], [6.59, 7.5], [7.68, 8.75], [8.75, 9.82]];
  for (let k = 0; k < 4; k++) {
    const h = hojas[k];
    ventana('frente', h[0], h[1], 0.12, 3.08, 0.38, {vidrio: 0x30383d, marco: NEGRO, grosor: 0.1, saliente: 0.08});
    if (k % 2 === 0) {
      disco(h[0] + 0.25, 2.82, 0.13, 0.13, 0.29, 0xd9d23a);
      caja(h[1] - 0.09, h[1] - 0.04, 1.0, 1.45, 0.22, 0.38, 'metal', 0x8a8c8e);
    }
  }

  // ---------- left ground floor: Homies ----------
  const HZ = -1.25;
  caja(0, SX, 0, 3.45, HZ, 0.4, 'liso', 0x2c3a3b);
  caja(0, SX, 0, 0.42, HZ - 0.06, HZ, 'liso', TEAL);
  barra(0, 0.22, SX, 0.22, 0.04, HZ - 0.075, 'liso', 0x2b7f78);
  const col = [0.05, 1.72, 3.6, SX - 0.03];
  for (let i = 0; i < 3; i++) {
    const a = col[i], b = col[i + 1];
    if (i !== 1) {
      ventana('frente', a, b, 1.88, 3.42, HZ, {vidrio: VID, marco: TEAL, grosor: 0.08});
      ventana('frente', a, b, 0.42, 1.12, HZ, {vidrio: VID, marco: TEAL, grosor: 0.07});
    }
    pano('frente', a, b, 1.12, 1.88, HZ - 0.03, 'liso', TEAL);
    pano('frente', a + 0.09, b - 0.09, 1.2, 1.8, HZ - 0.045, 'liso', 0xe3c3c6);
  }
  // centre column posters
  pano('frente', col[1], col[2], 0.42, 1.12, HZ - 0.03, 'liso', TEAL);
  pano('frente', col[1] + 0.09, col[2] - 0.09, 0.5, 1.06, HZ - 0.045, 'liso', 0xdfb3ad);
  aviso('frente', col[1] + 0.25, col[2] - 0.25, 0.56, 1.0, HZ - 0.06, 'FRIES', {fondo: 0xdfb3ad, tinta: 0xd08a4e});
  pano('frente', col[1], col[2], 1.88, 3.42, HZ - 0.03, 'liso', TEAL);
  pano('frente', col[1] + 0.07, col[2] - 0.07, 1.94, 3.4, HZ - 0.045, 'liso', 0xd9b7a2);
  pano('frente', 2.3, 3.1, 3.05, 3.4, HZ - 0.05, 'liso', 0xb8567a);
  disco(2.12, 2.5, 0.27, 0.42, HZ - 0.055, 0xc98d6c);
  disco(3.2, 2.5, 0.27, 0.42, HZ - 0.055, 0xc98d6c);
  disco(2.66, 2.68, 0.52, 0.34, HZ - 0.065, 0xb86a2e);
  disco(2.66, 2.36, 0.5, 0.2, HZ - 0.07, 0xc47c3c);
  disco(2.66, 2.5, 0.52, 0.13, HZ - 0.08, 0x4a2718);
  barra(2.25, 2.58, 3.05, 2.56, 0.05, HZ - 0.09, 'liso', 0xe0b458);
  // small burgers on the middle strip
  const burger = (x, y, s) => {
    disco(x, y + 0.09 * s, 0.2 * s, 0.12 * s, HZ - 0.055, 0xc07a35);
    disco(x, y - 0.11 * s, 0.19 * s, 0.08 * s, HZ - 0.055, 0xc98945);
    barra(x - 0.2 * s, y - 0.03 * s, x + 0.2 * s, y - 0.03 * s, 0.09 * s, HZ - 0.065, 'liso', 0x4c2a1b);
    barra(x - 0.2 * s, y + 0.03 * s, x + 0.2 * s, y + 0.03 * s, 0.035 * s, HZ - 0.07, 'liso', 0x7f9a3c);
  };
  burger(1.2, 1.48, 0.95);
  burger(4.1, 1.48, 1);
  burger(5.0, 1.48, 1.1);
  pano('frente', 0.5, 0.68, 1.3, 1.65, HZ - 0.055, 'liso', 0xc23b3b);
  pano('frente', 0.3, 0.45, 1.3, 1.62, HZ - 0.055, 'liso', 0xd9a441);
  disco(2.66, 1.5, 0.22, 0.13, HZ - 0.055, 0xc56a4a);
  // teal posts
  for (let i = 0; i < 4; i++) {
    const x = Math.min(Math.max(col[i], 0.05), SX - 0.05);
    caja(x - 0.05, x + 0.05, 0, 3.45, HZ - 0.09, HZ, 'liso', TEAL);
  }
  // exposed right return of the shop
  ventana('der', HZ + 0.03, 0.05, 1.88, 3.42, SX, {vidrio: VID, marco: TEAL, grosor: 0.08});
  ventana('der', HZ + 0.03, 0.05, 0.42, 1.8, SX, {vidrio: VID, marco: TEAL, grosor: 0.08});
  pano('der', HZ, 0.1, 0, 0.42, SX + 0.015, 'liso', TEAL);
  // pink sign box
  caja(0, SX + 0.05, 3.45, 4.62, HZ - 0.15, FZ, 'liso', ROSA);
  caja(0, SX + 0.05, 4.62, 4.66, HZ - 0.17, FZ, 'metal', 0xe9d5d8);
  aviso('frente', 0.2, 4.3, 3.84, 4.55, HZ - 0.17, 'H o m i e s', {fondo: ROSA, tinta: 0x6f5a3c});
  aviso('frente', 0.3, 4.1, 3.52, 3.82, HZ - 0.17, 'Quality Made Burgers', {fondo: ROSA, tinta: 0x5a4337});

  // ---------- party walls: slab lines and dark cladding near the front ----------
  pano('der', 1.0, 3.2, 4.2, 9.5, W - 0.0, 'metal', 0x3a3d42);
  // ---------- back ----------
  for (let f = 0; f < 2; f++) {
    const y = f === 0 ? 5.2 : 7.7;
    for (let i = 0; i < 3; i++) {
      const a = 1.0 + i * 2.95;
      ventana('fondo', a, a + 2.1, y, y + 1.3, D, {vidrio: 0x3a464c, marco: 0x2b2c2f, nx: 3});
    }
  }
  ventana('fondo', 1.0, 4.0, 1.1, 2.8, D, {vidrio: 0x3a464c, marco: 0x2b2c2f, nx: 3});
  ventana('fondo', 6.9, 8.0, 0.05, 2.5, D, {vidrio: 0x2c3438, marco: 0x2b2c2f, ny: 2});
}
