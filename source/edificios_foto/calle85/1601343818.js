export const medidas = { ancho: 10.2, fondo: 15.9, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, D = 15.9, S = 3.0, H = 9.4, R = 8.8;
  const RED = 0xb5303a, WHITE = 0xd3d5d8, SEAM = 0xa9adb1, DARK = 0x2b2c2e;
  const WOOD = 0x80594a, WOODD = 0x3e2a24, GREY = 0x6e7072, PARTY = 0x9b9a96;
  const LR = 0xc4202f, LW = 0xf2f1ee, LK = 0x17171a;

  // ---------- ground floor volumes ----------
  caja(0, 5.3, 0, S, 1.1, D, 'concreto', PARTY);
  caja(5.3, W, 0, S, 9, D, 'concreto', 0x4a4a4a);
  caja(0, 0.75, 0, S, 0.05, 1.1, 'liso', 0xc9cacb);
  caja(5.25, 5.6, 0, S, 0.05, 9, 'liso', GREY);
  caja(9.75, W, 0, S, 0.05, 9, 'liso', 0x56585b);

  // ---------- upper volume, parapet and roof ----------
  caja(0, W, S, R, 0, D, 'concreto', PARTY);
  cuad([0, S - 0.01, 0], [W, S - 0.01, 0], [W, S - 0.01, 9], [0, S - 0.01, 9], 'liso', 0x3a3a3c);
  techo(0.2, W - 0.2, 0.2, D - 0.2, R + 0.02, 'concreto', 0x7d7c78);
  caja(0, W, R, H, 0, 0.22, 'liso', RED);
  caja(0, 0.2, R, H - 0.1, 0.22, D, 'concreto', PARTY);
  caja(W - 0.2, W, R, H - 0.1, 0.22, D, 'concreto', PARTY);
  caja(0.2, W - 0.2, R, H - 0.1, D - 0.2, D, 'concreto', PARTY);

  // ---------- facade cladding ----------
  // red strip at the left
  caja(0, 1.15, S - 0.1, H, -0.08, 0, 'liso', RED);
  for (let i = 1; i < 9; i++) {
    const y = S - 0.1 + i * 0.72;
    pano('frente', 0, 1.15, y, y + 0.015, -0.09, 'liso', 0x98262f);
  }
  // white panels and red band at the right
  caja(4.65, W, S - 0.1, 8.25, -0.06, 0, 'liso', WHITE);
  caja(4.65, W, 8.25, H, -0.1, 0, 'liso', RED);
  pano('frente', 4.65, W, H - 0.06, H, -0.11, 'metal', 0x8b2730);
  for (const x of [6.5, 8.35]) pano('frente', x, x + 0.015, 8.25, H - 0.06, -0.11, 'liso', 0x98262f);
  for (const x of [5.55, 9.33]) pano('frente', x, x + 0.02, S - 0.1, 8.25, -0.07, 'liso', SEAM);
  for (const y of [3.95, 5.6, 7.36]) {
    pano('frente', 4.65, 5.55, y, y + 0.02, -0.07, 'liso', SEAM);
    pano('frente', 9.35, W, y, y + 0.02, -0.07, 'liso', SEAM);
  }
  pano('frente', 5.57, 9.33, 7.36, 7.38, -0.07, 'liso', SEAM);

  // wood-look vertical fins
  caja(1.15, 4.65, S - 0.15, 9.5, -0.14, 0, 'liso', WOODD);
  const n = 21, paso = 3.5 / n;
  for (let i = 0; i < n; i++) {
    const x = 1.15 + i * paso;
    caja(x + 0.02, x + 0.115, S - 0.2, 9.6, -0.36, -0.14, 'liso', i % 3 === 1 ? 0x89604f : WOOD);
  }
  for (const y of [5.15, 7.35]) pano('frente', 1.17, 4.62, y, y + 0.025, -0.365, 'liso', 0x5b3d32);

  // ---------- large first floor window ----------
  ventana('frente', 5.6, 9.3, 4.0, 7.3, -0.06, {vidrio: 0x59666b, marco: 0x6f7477, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
  caja(5.68, 9.22, 6.36, 6.42, -0.12, -0.06, 'metal', 0x6f7477);
  // menu posters stuck to the lower half
  pano('frente', 5.7, 9.2, 4.08, 5.6, -0.135, 'liso', 0xc92533);
  pano('frente', 5.7, 9.2, 4.1, 4.68, -0.14, 'liso', 0xe9e3dc);
  const menu = [['COMBO BBQ', 'CRUNCH', '$13.900'], ['ALMUERZO', 'KFC', '$14.900'], ['WOW BOX', 'DUO', '$32.900']];
  for (let i = 0; i < 3; i++) {
    const a = 5.76 + i * 1.16, b = a + 1.06;
    aviso('frente', a + 0.08, b - 0.08, 5.38, 5.55, -0.145, menu[i][0], {fondo: 0xc92533, tinta: 0xffffff});
    aviso('frente', a + 0.2, b - 0.2, 5.2, 5.37, -0.145, menu[i][1], {fondo: 0xc92533, tinta: 0xffffff});
    aviso('frente', a + 0.05, b - 0.05, 4.9, 5.18, -0.145, menu[i][2], {fondo: 0xc92533, tinta: 0xffffff});
    // burger / box and drink
    pano('frente', a + 0.12, a + 0.68, 4.2, 4.29, -0.15, 'liso', 0xc98a45);
    pano('frente', a + 0.1, a + 0.7, 4.29, 4.35, -0.15, 'liso', 0x6d9a3c);
    pano('frente', a + 0.13, a + 0.67, 4.35, 4.42, -0.15, 'liso', 0x8a4a28);
    pano('frente', a + 0.16, a + 0.64, 4.42, 4.55, -0.15, 'liso', 0xd79a50);
    pano('frente', a + 0.76, a + 0.94, 4.25, 4.75, -0.15, 'liso', i === 1 ? 0x3a1b18 : 0xb01f2b);
    pano('frente', a + 0.74, a + 0.96, 4.75, 4.79, -0.155, 'liso', 0xf4f4f4);
  }

  // lettering over the car park
  aviso('frente', 6.35, 8.4, 3.6, 3.83, -0.075, 'PARQUEADERO', {fondo: WHITE, tinta: 0x55585c});
  aviso('frente', 6.55, 8.2, 3.33, 3.56, -0.075, 'EXCLUSIVO', {fondo: WHITE, tinta: 0x55585c});
  aviso('frente', 6.65, 8.1, 3.06, 3.29, -0.075, 'CLIENTES', {fondo: WHITE, tinta: 0x55585c});
  pano('frente', 9.78, 10.0, 3.0, 3.24, -0.075, 'liso', 0xe3b820);
  pano('frente', 0.98, 1.12, 2.93, 3.1, -0.1, 'liso', 0xe3b820);

  // ---------- KFC logo box ----------
  const lx0 = 1.65, lx1 = 3.85, ly0 = 3.1, ly1 = 5.15;
  caja(lx0, lx1, ly0, ly1, -0.55, -0.34, 'liso', 0x232325);
  const p = -0.56;
  pano('frente', lx0 + 0.05, lx1 - 0.05, ly0 + 0.05, ly1 - 0.05, p, 'liso', LW);
  pano('frente', lx0 + 0.1, lx0 + 0.55, ly0 + 0.65, ly1 - 0.1, p - 0.01, 'liso', LR);
  pano('frente', lx1 - 0.55, lx1 - 0.1, ly0 + 0.65, ly1 - 0.1, p - 0.01, 'liso', LR);
  aviso('frente', lx0 + 0.3, lx1 - 0.3, ly0 + 0.08, ly0 + 0.61, p - 0.012, 'KFC', {fondo: LW, tinta: LK});
  const ovalo = (cx, cy, rx, ry, z, col) => {
    const m = 14;
    for (let i = 0; i < m; i += 2) {
      const q = k => [cx + rx * Math.cos(k * 2 * Math.PI / m), cy + ry * Math.sin(k * 2 * Math.PI / m), z];
      cuad([cx, cy, z], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  const cx = (lx0 + lx1) / 2, cy = 4.52;
  ovalo(cx, cy, 0.42, 0.5, p - 0.015, LK);
  ovalo(cx, cy - 0.02, 0.37, 0.44, p - 0.02, LW);
  // hairline, brows, glasses, nose, moustache, goatee
  cuad([cx - 0.3, cy + 0.2, p - 0.025], [cx - 0.2, cy + 0.33, p - 0.025], [cx + 0.24, cy + 0.3, p - 0.025], [cx + 0.02, cy + 0.24, p - 0.025], 'liso', LK);
  for (const s of [-1, 1]) {
    const a = cx + s * 0.17;
    pano('frente', a - 0.12, a + 0.12, cy - 0.02, cy + 0.13, p - 0.025, 'liso', LK);
    pano('frente', a - 0.09, a + 0.09, cy + 0.01, cy + 0.09, p - 0.03, 'liso', LW);
    pano('frente', a - 0.03, a + 0.03, cy + 0.02, cy + 0.07, p - 0.035, 'liso', LK);
    cuad([cx, cy - 0.15, p - 0.025], [cx + s * 0.2, cy - 0.21, p - 0.025], [cx + s * 0.18, cy - 0.25, p - 0.025], [cx, cy - 0.2, p - 0.025], 'liso', LK);
    // bow tie
    cuad([cx, cy - 0.55, p - 0.025], [cx + s * 0.24, cy - 0.47, p - 0.025], [cx + s * 0.24, cy - 0.64, p - 0.025], [cx, cy - 0.6, p - 0.025], 'liso', LK);
    cuad([cx, cy - 0.58, p - 0.025], [cx + s * 0.04, cy - 0.58, p - 0.025], [cx + s * 0.15, cy - 0.76, p - 0.025], [cx + s * 0.08, cy - 0.76, p - 0.025], 'liso', LK);
  }
  pano('frente', cx - 0.05, cx + 0.05, cy + 0.04, cy + 0.07, p - 0.03, 'liso', LK);
  cuad([cx - 0.08, cy - 0.28, p - 0.025], [cx + 0.08, cy - 0.28, p - 0.025], [cx + 0.03, cy - 0.46, p - 0.025], [cx - 0.03, cy - 0.46, p - 0.025], 'liso', LK);

  // ---------- recessed shopfront ----------
  techo(0.75, 5.25, 0.05, 1.1, 0.03, 'concreto', 0x77736e);
  ventana('frente', 0.78, 3.7, 0.12, 2.75, 1.1, {vidrio: 0x3b4649, marco: 0x55585a, nx: 4, ny: 1});
  caja(0.75, 5.25, 2.75, S, 0.95, 1.1, 'liso', DARK);
  ventana('frente', 3.75, 4.6, 0.04, 2.7, 1.1, {vidrio: 0x3b4649, marco: 0x8c2029, nx: 1, ny: 1});
  caja(3.84, 3.88, 0.9, 1.6, 0.98, 1.1, 'metal', 0xb9bcbe);
  pano('frente', 4.65, 5.22, 0.03, 2.75, 1.08, 'liso', 0xa3232d);
  pano('frente', 1.0, 1.42, 0.7, 2.2, 1.03, 'liso', 0xb3202c);
  aviso('frente', 1.03, 1.39, 1.75, 1.95, 1.02, 'KFC', {fondo: 0xb3202c, tinta: 0xffffff});
  baranda('frente', 0.8, 3.5, 0.03, 0.3, {alto: 0.9, color: 0x2a2b2c, cada: 0.45});

  // ---------- car park passage ----------
  techo(5.6, 9.75, 0.05, 9, 0.03, 'concreto', 0x5c5a57);
  pano('frente', 5.6, 9.75, 0.03, S, 8.98, 'liso', 0x353638);
  caja(5.6, 9.75, 2.72, S, 0.1, 0.35, 'metal', 0x3a3b3d);
  caja(5.6, 9.75, 2.6, S, 4.4, 4.7, 'concreto', 0x454546);
  for (const x of [5.75, 9.55]) techo(x, x + 0.08, 0.3, 8.8, 0.045, 'liso', 0xc9a52c);
  caja(5.6, 7.0, 0, S, 3.4, 9, 'liso', 0x3c3d3f);
  aviso('frente', 5.95, 6.55, 2.15, 2.5, 3.38, 'KFC', {fondo: 0x2c2c2e, tinta: 0xd8242f});
  pano('frente', 5.7, 6.9, 0.95, 2.0, 3.38, 'liso', 0xc92533);
  aviso('frente', 5.8, 6.8, 1.55, 1.85, 3.36, '$13.900', {fondo: 0xc92533, tinta: 0xffffff});
  pano('frente', 5.8, 6.8, 1.05, 1.45, 3.36, 'liso', 0xe2c9a4);
  // pillar bumpers
  pano('frente', 5.28, 5.57, 0.1, 0.7, 0.04, 'liso', 0xc9a52c);
  pano('frente', 9.8, 10.15, 0.1, 0.7, 0.04, 'liso', 0xc9a52c);

  // ---------- rear facade ----------
  rejilla(0.6, W - 0.6, 3.6, 8.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.45, y1 - 0.35, D, {vidrio: 0x56636a, marco: 0x5f6365, saliente: 0, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  pano('fondo', 1.0, 2.0, 0, 2.2, D, 'metal', 0x54575a);

  // ---------- rooftop equipment ----------
  // stair / plant room
  caja(6.6, 9.6, R, 10.5, 8.2, 12.2, 'concreto', 0x85837e);
  caja(6.5, 9.7, 10.5, 10.62, 8.1, 12.3, 'concreto', 0x5f5e5b);
  pano('frente', 7.0, 7.9, R + 0.02, 10.3, 8.19, 'metal', 0x4d5052);
  // black water tank on its base
  const tx = 5.0, tz = 3.6, r = 0.75, m = 12;
  caja(tx - 0.8, tx + 0.8, R, 9.35, tz - 0.8, tz + 0.8, 'concreto', 0x74726e);
  const pt = (k, rr, y) => [tx + rr * Math.cos(k * 2 * Math.PI / m), y, tz + rr * Math.sin(k * 2 * Math.PI / m)];
  for (let i = 0; i < m; i++) {
    cuad(pt(i, r, 9.35), pt(i + 1, r, 9.35), pt(i + 1, r, 10.5), pt(i, r, 10.5), 'liso', 0x242527);
    cuad(pt(i, r, 10.5), pt(i + 1, r, 10.5), pt(i + 1, 0.28, 10.78), pt(i, 0.28, 10.78), 'liso', 0x2f3032);
  }
  caja(tx - 0.3, tx + 0.3, 10.74, 10.88, tz - 0.3, tz + 0.3, 'liso', 0x242527);
  // air conditioning units
  for (const z of [5.5, 7.2]) {
    caja(1.4, 2.7, R, 9.75, z, z + 1.0, 'metal', 0xa7aaab);
    pano('frente', 1.55, 2.55, R + 0.12, 9.62, z - 0.01, 'metal', 0x4b4e50);
  }
  // slanted floodlight arms above the parapet
  for (const x of [1.9, 5.9, 8.4]) {
    caja(x - 0.03, x + 0.03, R, 9.75, 0.22, 0.28, 'metal', 0x3a3b3d);
    cuad([x - 0.03, 9.7, 0.25], [x + 0.03, 9.7, 0.25], [x + 0.03, 10.4, -0.9], [x - 0.03, 10.4, -0.9], 'metal', 0x3a3b3d);
    cuad([x, 9.67, 0.25], [x, 9.73, 0.25], [x, 10.43, -0.9], [x, 10.37, -0.9], 'metal', 0x3a3b3d);
    caja(x - 0.14, x + 0.14, 10.34, 10.44, -1.1, -0.85, 'metal', 0x4a4c4e);
  }
}
