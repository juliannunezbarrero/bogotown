export const medidas = { ancho: 9.8, fondo: 23.3, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.8, D = 23.3;
  const BLANCO = 0xcfcdc6, BLANCO2 = 0xdad8d1, SUCIO = 0xb5b2aa, NARANJA = 0xc8683c;
  const NEGRO = 0x24242a, PAPEL = 0xb9b2a0, VERDE = 0x1f3b2c, HP = 4.85, HG = 2.72;

  // flat ellipse on the front plane
  const elipse = (cx, cy, rx, ry, z, color, n = 12) => {
    const P = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', color);
  };
  // painted stroke on the front plane
  const trazo = (x0, y0, x1, y1, g, z, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', color);
  };
  const linea = (pts, g, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g, z, color);
  };

  // ---------- Massing ----------
  caja(0, W, 0, 3.6, 0.35, D, 'concreto', BLANCO);
  caja(0, 0.2, 3.6, 4.5, 0.35, D, 'concreto', SUCIO);
  caja(W - 0.2, W, 3.6, 4.6, 0.35, D, 'concreto', SUCIO);
  caja(0.2, W - 0.2, 3.6, 4.1, D - 0.2, D, 'concreto', SUCIO);
  // upper front wall / parapet
  caja(0, W, HG, HP, 0, 0.35, 'concreto', BLANCO);
  caja(0, W, HP, HP + 0.05, -0.05, 0.38, 'concreto', SUCIO);
  caja(W - 0.22, W, HP, HP + 0.2, 0, 1.6, 'concreto', BLANCO2);

  // ---------- Sheet roof behind the parapet ----------
  inclinado(0.2, W - 0.2, 4.3, 0.35, 3.68, D - 0.2, 'metal', 0x8d9090);
  for (let i = 1; i < 24; i++) {
    const x = 0.2 + i * 9.4 / 24;
    inclinado(x - 0.04, x + 0.04, 4.33, 0.35, 3.71, D - 0.2, 'metal', 0xa5a8a7);
  }
  const yt = z => 4.3 - 0.62 * (z - 0.35) / (D - 0.55);
  for (const z of [6, 12, 18]) for (const x of [2.2, 6.4]) {
    inclinado(x, x + 1.2, yt(z) + 0.05, z, yt(z + 2.2) + 0.05, z + 2.2, 'vidrio', 0xa9bcc0);
  }

  // ---------- Ground floor piers ----------
  caja(0, 0.45, 0, HG, 0, 0.35, 'liso', NARANJA);
  caja(3.45, 4.9, 0, HG, 0, 0.35, 'liso', NARANJA);
  caja(6.6, 7.6, 0, HG, 0, 0.35, 'liso', NARANJA);
  caja(7.6, W, 0, HG, 0, 0.35, 'concreto', BLANCO);
  caja(0.45, 3.45, 0, 0.05, 0.05, 0.35, 'concreto', 0x85827b);
  caja(4.9, 6.6, 0, 0.1, 0.05, 0.35, 'concreto', 0x85827b);

  // ---------- Large gate: brown leaf + light grey leaf ----------
  pano('frente', 0.45, 2.2, 0.05, HG, 0.33, 'metal', 0x6e5a40);
  pano('frente', 2.2, 3.45, 0.05, HG, 0.33, 'metal', 0xa6a9ad);
  for (let i = 0; i <= 16; i++) {
    const x = 0.47 + i * 0.105;
    caja(x, x + 0.03, 0.05, HG, 0.17, 0.2, 'metal', 0x463a2b);
  }
  for (let i = 0; i <= 11; i++) {
    const x = 2.24 + i * 0.105;
    caja(x, x + 0.03, 0.05, HG, 0.17, 0.2, 'metal', 0x34363a);
  }
  for (const y of [0.08, 0.95, 1.75, 2.62]) {
    caja(0.45, 2.2, y, y + 0.06, 0.15, 0.22, 'metal', 0x463a2b);
    caja(2.2, 3.45, y, y + 0.06, 0.15, 0.22, 'metal', 0x34363a);
  }
  caja(2.16, 2.23, 0.05, HG, 0.14, 0.23, 'metal', 0x2b2925);

  // ---------- Green barred entrance ----------
  ventana('frente', 4.95, 6.55, 0.1, 2.68, 0.33, {vidrio: 0x22362d, marco: VERDE, nx: 2, ny: 2});
  for (let i = 0; i <= 14; i++) {
    const x = 4.94 + i * 0.114;
    caja(x, x + 0.03, 0.1, HG, 0.14, 0.17, 'metal', VERDE);
  }
  for (const y of [0.12, 0.9, 1.7, 2.62]) caja(4.9, 6.6, y, y + 0.06, 0.12, 0.19, 'metal', VERDE);
  caja(5.72, 5.79, 0.1, HG, 0.11, 0.2, 'metal', VERDE);

  // ---------- Barred high window ----------
  ventana('frente', 7.68, 9.12, 2.02, 2.66, 0, {vidrio: 0x3a4648, marco: 0x4a4d4b, nx: 3, ny: 1, saliente: 0.04});
  for (let i = 0; i <= 12; i++) {
    const x = 7.7 + i * 0.114;
    caja(x, x + 0.02, 2.02, 2.66, -0.07, 0, 'metal', 0x2d302f);
  }
  caja(7.68, 9.12, 2.33, 2.36, -0.075, 0, 'metal', 0x2d302f);

  // ---------- Upper band: piers around the recessed panels ----------
  const ZP = -0.07;
  caja(3.5, 5.0, 2.9, HP, ZP, 0, 'concreto', BLANCO2);
  caja(6.6, 7.55, 2.9, HP, ZP, 0, 'concreto', BLANCO2);
  caja(8.95, W, 2.9, HP, ZP, 0, 'concreto', BLANCO2);
  caja(3.5, W, 2.8, 2.93, -0.09, 0, 'concreto', SUCIO);
  // painted brick joints on the narrow pier
  for (let i = 1; i < 15; i++) pano('frente', 6.6, 7.55, 2.93 + i * 0.125, 2.942 + i * 0.125, ZP - 0.004, 'liso', 0xbcbab3);

  // ---------- Signs ----------
  aviso('frente', 1.35, 3.45, 3.02, 3.62, -0.012, 'Batán', {fondo: BLANCO, tinta: 0xc98f2e});
  cuad([0.72, 3.45, -0.014], [1.0, 3.95, -0.014], [1.28, 3.45, -0.014], [1.0, 3.05, -0.014], 'liso', 0xd39a34);
  caja(1.05, 3.15, 3.5, 4.45, -0.035, 0, 'liso', 0xd6d8d8);
  aviso('frente', 1.4, 2.8, 4.2, 4.41, -0.04, '¡NOS TRASLADAMOS!', {fondo: 0xd6d8d8, tinta: 0x34383c});
  aviso('frente', 1.5, 2.7, 4.04, 4.2, -0.04, 'WE ARE MOVING!', {fondo: 0xd6d8d8, tinta: 0x34383c});
  aviso('frente', 1.1, 3.1, 3.79, 4.02, -0.04, 'Celular: 320 963 2415', {fondo: 0xd6d8d8, tinta: 0x202428});
  aviso('frente', 1.65, 2.55, 3.53, 3.77, -0.04, 'Batán', {fondo: 0xd6d8d8, tinta: 0x4a5a5c});
  aviso('frente', 2.15, 2.75, 2.76, 2.98, -0.012, '75-75', {fondo: BLANCO, tinta: 0x1c1c1e});
  aviso('frente', 2.8, 3.4, 2.76, 2.98, -0.012, 'RATA', {fondo: BLANCO, tinta: 0xb8333a});
  aviso('frente', 7.72, 8.85, 2.94, 3.14, -0.012, 'MAWDEP', {fondo: BLANCO, tinta: 0xc9803a});
  // black tags at the left of the band
  linea([[0.15, 2.85], [0.3, 3.05], [0.42, 2.82], [0.6, 3.04], [0.75, 2.86], [0.95, 3.02], [1.1, 2.84], [1.3, 2.98], [1.55, 2.86], [2.0, 2.92]], 0.035, -0.012, NEGRO);

  // ---------- Paste-up posters on the upper band ----------
  for (let i = 0; i < 3; i++) {
    const x = 3.78 + i * 0.47, z = ZP - 0.006;
    pano('frente', x - 0.22, x + 0.22, 4.02, 4.72, z, 'liso', 0xb59a63);
    elipse(x, 4.28, 0.13, 0.17, z - 0.004, 0x4b3c29, 8);
    trazo(x - 0.2, 4.43, x + 0.2, 4.43, 0.06, z - 0.007, 0x2c251d);
    cuad([x - 0.12, 4.44, z - 0.007], [x + 0.12, 4.44, z - 0.007], [x + 0.04, 4.69, z - 0.007], [x - 0.03, 4.69, z - 0.007], 'liso', 0x2c251d);
  }
  for (const x of [3.8, 4.55]) {
    pano('frente', x - 0.17, x + 0.17, 3.45, 3.95, ZP - 0.006, 'liso', 0xa9a69c);
    linea([[x - 0.1, 3.5], [x, 3.88], [x + 0.1, 3.5]], 0.05, ZP - 0.011, NEGRO);
  }
  const cara = (x, y, z, e) => {
    elipse(x, y, 0.42 * e, 0.6 * e, z, 0xb4b1a8);
    elipse(x, y, 0.31 * e, 0.46 * e, z - 0.004, 0x2b2a2b);
    trazo(x - 0.19 * e, y + 0.1 * e, x - 0.05 * e, y + 0.07 * e, 0.05 * e, z - 0.008, 0x8d8a84);
    trazo(x + 0.05 * e, y + 0.07 * e, x + 0.19 * e, y + 0.1 * e, 0.05 * e, z - 0.008, 0x8d8a84);
    trazo(x, y + 0.04 * e, x, y - 0.13 * e, 0.05 * e, z - 0.008, 0x6d6a66);
    trazo(x - 0.11 * e, y - 0.23 * e, x + 0.11 * e, y - 0.23 * e, 0.04 * e, z - 0.008, 0x8d8a84);
  };
  cara(5.8, 4.02, -0.01, 1);
  cara(8.25, 3.9, -0.01, 1);
  pano('frente', 6.78, 7.36, 3.6, 4.45, ZP - 0.008, 'liso', PAPEL);
  cara(7.07, 4.02, ZP - 0.012, 0.65);
  aviso('frente', 5.35, 6.35, 3.05, 3.38, -0.012, 'CECO', {fondo: BLANCO, tinta: NEGRO});
  aviso('frente', 6.68, 7.48, 3.1, 3.38, ZP - 0.008, 'SENAR', {fondo: BLANCO2, tinta: NEGRO});
  pano('frente', 9.2, 9.62, 3.35, 4.2, ZP - 0.006, 'liso', 0x77736c);
  linea([[9.25, 3.45], [9.55, 3.75], [9.28, 3.9], [9.55, 4.12]], 0.05, ZP - 0.011, NEGRO);

  // ---------- Posters on the orange piers ----------
  const tonos = [0xb98a63, 0x9f5a37, 0xc79b74];
  rejilla(3.55, 4.8, 1.15, 2.55, 3, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.008, 'liso', tonos[(i + j) % 3]);
    const cx = (a0 + a1) / 2, cy = (y0 + y1) / 2;
    elipse(cx, cy, 0.12, 0.15, -0.013, 0x3c2b22, 8);
    trazo(cx - 0.15, cy + 0.1, cx + 0.15, cy + 0.1, 0.05, -0.017, 0x241c18);
  }, {margenX: 0.02, margenY: 0.02});
  for (const x of [3.55, 4.19]) {
    aviso('frente', x, x + 0.61, 0.72, 1.12, -0.009, 'RICARDO', {fondo: 0x1d1c1e, tinta: 0xe2ded4});
    aviso('frente', x, x + 0.61, 0.35, 0.72, -0.009, 'MONTANER', {fondo: 0x1d1c1e, tinta: 0xe2ded4});
  }
  rejilla(6.68, 7.52, 1.35, 2.55, 2, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.008, 'liso', tonos[(i + j + 1) % 3]);
    elipse((a0 + a1) / 2, (y0 + y1) / 2, 0.12, 0.13, -0.013, 0x4a3022, 8);
  }, {margenX: 0.02, margenY: 0.02});
  linea([[0.12, 0.7], [0.3, 1.0], [0.12, 1.2], [0.32, 1.5], [0.1, 1.75], [0.33, 2.0], [0.15, 2.35]], 0.04, -0.01, NEGRO);

  // ---------- Pallets against the pier ----------
  for (const x of [6.62, 7.08, 7.52]) caja(x, x + 0.08, 0, 1.35, -0.12, 0, 'liso', 0x8a6a48);
  for (let i = 0; i < 8; i++) caja(6.6, 7.62, 0.04 + i * 0.168, 0.15 + i * 0.168, -0.15, -0.12, 'liso', i % 2 ? 0xb08a60 : 0xa07b54);

  // ---------- Graffiti character and tags under the window ----------
  const G = -0.01;
  elipse(8.42, 1.3, 0.52, 0.48, G, NEGRO);
  elipse(8.42, 1.3, 0.47, 0.43, G - 0.004, 0xc2a64b);
  elipse(8.62, 0.82, 0.5, 0.26, G - 0.007, NEGRO);
  elipse(8.62, 0.82, 0.45, 0.21, G - 0.01, 0xcdb566);
  elipse(8.3, 1.45, 0.14, 0.12, G - 0.013, 0xe6e2d6, 8);
  elipse(8.62, 1.45, 0.14, 0.12, G - 0.013, 0xe6e2d6, 8);
  elipse(8.33, 1.43, 0.05, 0.05, G - 0.017, NEGRO, 8);
  elipse(8.65, 1.43, 0.05, 0.05, G - 0.017, NEGRO, 8);
  linea([[8.2, 0.85], [8.5, 0.78], [8.8, 0.8], [9.05, 0.9]], 0.04, G - 0.015, NEGRO);
  linea([[7.95, 1.7], [8.2, 1.85], [8.6, 1.82], [8.9, 1.65]], 0.06, G - 0.013, 0x6a5a8a);
  linea([[7.7, 0.35], [7.85, 0.55], [7.95, 0.3], [8.1, 0.5], [8.25, 0.3], [8.45, 0.48], [8.7, 0.3], [8.9, 0.45]], 0.035, G, NEGRO);
  linea([[9.3, 0.6], [9.55, 0.9], [9.3, 1.1], [9.6, 1.4], [9.35, 1.6], [9.6, 1.85], [9.4, 2.1]], 0.05, G, NEGRO);
  linea([[9.25, 1.2], [9.45, 1.45], [9.7, 1.15], [9.5, 0.75]], 0.05, G - 0.004, 0x8c9a3e);

  // ---------- Razor wire over the parapet ----------
  const N = 10, R = 0.25, CY = HP + 0.27;
  for (let k = 0; k < 34; k++) {
    const cx = 0.3 + k * 0.27;
    const P = (i, r) => {
      const t = i * 2 * Math.PI / N;
      return [cx + r * Math.cos(t), CY + r * Math.sin(t), 0.16 + 0.07 * Math.cos(t)];
    };
    for (let i = 0; i < N; i++) cuad(P(i, R), P(i + 1, R), P(i + 1, R - 0.018), P(i, R - 0.018), 'metal', 0x85888a);
  }
  for (let i = 0; i <= 6; i++) {
    const x = 0.1 + i * 1.57;
    caja(x, x + 0.03, HP, HP + 0.5, 0.15, 0.18, 'metal', 0x6e7072);
  }
  caja(0.1, 9.55, HP + 0.26, HP + 0.275, 0.158, 0.172, 'metal', 0x85888a);

  // ---------- Satellite dish ----------
  caja(4.68, 4.73, 4.1, 5.25, 0.5, 0.55, 'metal', 0x4a4c4e);
  const Q = i => {
    const t = i * Math.PI / 6, u = 0.33 * Math.cos(t), v = 0.33 * Math.sin(t);
    return [4.705 + u * 0.85, 5.23 + v * 0.9, 0.49 + v * 0.35 + u * 0.3];
  };
  for (let i = 0; i < 12; i += 2) cuad([4.705, 5.23, 0.49], Q(i), Q(i + 1), Q(i + 2), 'metal', 0x55585a);
  caja(4.69, 4.72, 5.21, 5.24, 0.2, 0.5, 'metal', 0x4a4c4e);

  // ---------- Rear (inferred) ----------
  pano('fondo', 1.0, 2.0, 0, 2.2, D - 0.0 , 'metal', 0x5b5f60);
  ventana('fondo', 3.0, 5.2, 1.1, 2.4, D - 0.06, {vidrio: 0x55656b, marco: 0x6b6e6e, nx: 3, saliente: 0.06});
  ventana('fondo', 6.4, 8.6, 1.1, 2.4, D - 0.06, {vidrio: 0x55656b, marco: 0x6b6e6e, nx: 3, saliente: 0.06});
}
