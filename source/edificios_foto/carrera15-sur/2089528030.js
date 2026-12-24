export const medidas = { ancho: 12, fondo: 15.5, alto: 9.4 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAMA = 0x3a2f45, HUECO = 0x17131d, ROJO = 0xb5281f, BLANCO = 0xf0f0ee;
  const MURO = 0xb9b5ab, NEGRO = 0x1b1b1f, VID = 0x3c4850, ALU = 0xc4c7c8;
  const H = 8.2, YB = 2.3, YT = 8.7, ZF = -0.6;

  // ---------- main volumes (with side light-well) ----------
  caja(0, 12, 0, YB, 1.2, 8.1, 'liso', 0x35343a);
  caja(0, 12, YB, H, 0.25, 8.1, 'concreto', MURO);
  caja(3.9, 12, 0, H, 8.1, 10.8, 'concreto', MURO);
  caja(0, 12, 0, H, 10.8, 15.2, 'concreto', MURO);
  // party walls, ground floor front
  caja(0, 0.3, 0, YB, 0.25, 1.2, 'liso', NEGRO);
  caja(11.9, 12, 0, YB, 0.25, 1.2, 'liso', NEGRO);

  // ---------- louvred screen overhanging the shops ----------
  caja(0.05, 11.95, YB, YT - 0.04, ZF + 0.1, 0.25, 'liso', HUECO);
  const n = 42, paso = (YT - YB) / n;
  for (let i = 0; i < n; i++) {
    const y = YB + i * paso;
    caja(0, 12, y + paso * 0.4, y + paso, ZF, ZF + 0.13, 'metal', i % 5 === 2 ? 0x352d46 : LAMA);
  }
  caja(0, 12, YB - 0.05, YB + 0.05, ZF, 0.25, 'liso', 0x201b27);

  // ---------- extruded shapes for logo and letters ----------
  function prisma(q, z0, z1, col) {
    cuad([q[0][0], q[0][1], z0], [q[1][0], q[1][1], z0], [q[2][0], q[2][1], z0], [q[3][0], q[3][1], z0], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], 'liso', col);
    }
  }
  const L0 = -0.78, L1 = -0.57;
  function barra(x0, x1, y0, y1) { caja(x0, x1, y0, y1, L0, L1, 'liso', BLANCO); }
  function arco(cx, cy, rx, ry, gx, gy, t0, t1, seg) {
    for (let i = 0; i < seg; i++) {
      const a = t0 + (t1 - t0) * i / seg, b = t0 + (t1 - t0) * (i + 1) / seg;
      prisma([
        [cx + rx * Math.cos(a), cy + ry * Math.sin(a)],
        [cx + rx * Math.cos(b), cy + ry * Math.sin(b)],
        [cx + (rx - gx) * Math.cos(b), cy + (ry - gy) * Math.sin(b)],
        [cx + (rx - gx) * Math.cos(a), cy + (ry - gy) * Math.sin(a)]
      ], L0, L1, BLANCO);
    }
  }

  // Big ECOLOR
  const y0 = 4.43, y1 = 5.6, ym = (y0 + y1) / 2, ry = (y1 - y0) / 2, g = 0.28;
  let x = 5.65;
  // E
  barra(x, x + g, y0, y1);
  barra(x + g, x + 0.85, y0, y0 + 0.26);
  barra(x + g, x + 0.78, ym - 0.12, ym + 0.12);
  barra(x + g, x + 0.85, y1 - 0.26, y1);
  x += 0.93;
  // C
  arco(x + 0.52, ym, 0.52, ry, 0.29, 0.26, Math.PI * 0.2, Math.PI * 1.8, 16);
  x += 1.08;
  // O
  arco(x + 0.525, ym, 0.525, ry, 0.29, 0.26, 0, Math.PI * 2, 20);
  x += 1.13;
  // L
  barra(x, x + g, y0, y1);
  barra(x + g, x + 0.8, y0, y0 + 0.26);
  x += 0.86;
  // O
  arco(x + 0.525, ym, 0.525, ry, 0.29, 0.26, 0, Math.PI * 2, 20);
  x += 1.13;
  // R
  barra(x, x + g, y0, y1);
  barra(x + g, x + 0.56, y1 - 0.23, y1);
  barra(x + g, x + 0.56, y1 - 0.7, y1 - 0.48);
  arco(x + 0.56, y1 - 0.35, 0.35, 0.35, 0.27, 0.23, -Math.PI / 2, Math.PI / 2, 8);
  prisma([[x + 0.36, y1 - 0.69], [x + 0.66, y1 - 0.69], [x + 0.95, y0], [x + 0.63, y0]], L0, L1, BLANCO);

  // Four-colour diamond logo
  const cx = 1.4, cy = 7.7, d = 0.225, r = 0.21;
  const rombos = [[0, d, 0xd9b65c], [d, 0, 0xc0404a], [0, -d, 0x3f62b0], [-d, 0, 0x3c8054]];
  for (const [dx, dy, col] of rombos) {
    const a = cx + dx, b = cy + dy;
    prisma([[a, b + r], [a + r, b], [a, b - r], [a - r, b]], -0.74, L1, col);
  }
  aviso('frente', 0.75, 2.05, 6.83, 7.12, -0.63, 'ECOLOR', {fondo: 0x2a2333, tinta: 0xf0f0ee});

  // Lower lettering
  aviso('frente', 2.5, 7.7, 2.6, 3.15, -0.63, 'CENTRO DE TECNOLOGÍA', {fondo: 0x2a2333, tinta: 0xf5f5f3});
  aviso('frente', 7.9, 8.5, 2.38, 2.57, -0.63, '79 47', {fondo: 0x2a2333, tinta: 0xf0f0ee});
  aviso('frente', 10.2, 11.85, 2.6, 3.15, -0.63, 'ECOLOR', {fondo: 0x2a2333, tinta: 0xf5f5f3});

  // Hanging banner
  caja(0.5, 1.95, 2.85, 4.15, -0.65, -0.58, 'liso', 0xc9d6dc);
  aviso('frente', 0.5, 1.95, 3.93, 4.15, -0.665, 'SE ARRIENDAN LOCALES', {fondo: 0x2d74b8, tinta: 0xffffff});
  pano('frente', 0.58, 1.87, 3.3, 3.88, -0.66, 'liso', 0x7d9c98);
  pano('frente', 0.75, 1.3, 3.42, 3.72, -0.67, 'liso', 0xdfe5e4);
  pano('frente', 1.38, 1.8, 3.36, 3.62, -0.67, 'liso', 0x4c6b62);
  pano('frente', 0.58, 1.18, 2.92, 3.22, -0.66, 'liso', 0xb8453f);
  pano('frente', 1.26, 1.87, 2.92, 3.22, -0.66, 'liso', 0xe9ecec);
  // Small floodlight above the banner
  caja(1.05, 1.25, 4.2, 4.3, -0.8, -0.58, 'metal', 0xb9bcc0);

  // ---------- ground floor shops ----------
  // red pillars
  for (const px of [0.3, 3.0, 6.1, 9.25]) {
    caja(px, px + 0.27, 0, YB, 0.05, 1.2, 'liso', ROJO);
  }
  caja(11.7, 11.9, 0, YB, 0.05, 1.2, 'liso', ROJO);

  function vitrina(a0, a1, nx) {
    caja(a0, a1, 0, YB, 0.3, 1.2, 'liso', NEGRO);
    caja(a0, a1, 0, 0.16, 0.2, 0.3, 'liso', ROJO);
    ventana('frente', a0 + 0.04, a1 - 0.04, 0.18, 1.98, 0.3,
      {vidrio: VID, marco: ALU, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1});
  }
  // bay 1: display and glazed door
  vitrina(0.57, 2.05, 2);
  caja(2.05, 3.0, 0, YB, 0.3, 1.2, 'liso', NEGRO);
  ventana('frente', 2.12, 2.95, 0.03, 1.98, 0.3, {vidrio: 0x2b363b, marco: 0x4c5254, grosor: 0.06});
  caja(2.8, 2.84, 0.75, 1.25, 0.2, 0.3, 'metal', ALU);
  // bay 2: wide display window
  vitrina(3.27, 6.1, 2);
  aviso('frente', 3.75, 4.65, 2.02, 2.22, 0.27, 'MEMORIAS', {fondo: 0x15131f, tinta: 0xb9b4ff});
  // bay 3: recessed open entrance plus display
  ventana('frente', 6.45, 7.65, 0.03, 2.1, 1.2, {vidrio: 0x232b30, marco: 0x55595c, grosor: 0.06, nx: 2});
  caja(6.37, 7.75, 0, 0.05, 0.25, 1.2, 'concreto', 0x9a968e);
  vitrina(7.75, 9.25, 2);
  aviso('frente', 7.9, 8.5, 1.68, 1.93, 0.23, 'DE', {fondo: 0x1a0f10, tinta: 0xff4a3c});
  aviso('frente', 7.82, 9.18, 0.2, 0.34, 0.23, 'VENTA DE COMPUTADORES', {fondo: 0x20242a, tinta: 0xe8e8e8});
  // small product posters on the display glass
  rejilla(7.85, 8.35, 0.5, 1.55, 2, 4, (a0, a1, b0, b1, i, j) => {
    const cols = [0x8fa58a, 0xc9c4b2, 0x6e8791, 0xa85a4c];
    pano('frente', a0, a1, b0, b1, 0.235, 'liso', cols[(i + j) % 4]);
  }, {margenX: 0.03, margenY: 0.03});
  // bay 4
  vitrina(9.52, 11.7, 3);
  // "Locales" poster on the pillar
  aviso('frente', 9.27, 9.5, 1.05, 1.5, 0.035, 'LOCALES', {fondo: 0xc8323a, tinta: 0xffffff});
  pano('frente', 9.27, 9.5, 1.5, 2.0, 0.035, 'liso', 0xd9dde2);

  // ---------- rear facade ----------
  rejilla(0.4, 11.6, 2.7, 7.9, 4, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 15.2, {vidrio: 0x56656d, marco: 0xd5d5d0, nx: 3});
    caja(a0 - 0.08, a1 + 0.08, b0 - 0.1, b0, 15.2, 15.28, 'concreto', 0x9d998f);
  }, {margenX: 0.45, margenY: 0.6});
  ventana('fondo', 1.2, 3.6, 1.1, 2.1, 15.2, {vidrio: 0x56656d, marco: 0xd5d5d0, nx: 3});
  ventana('fondo', 8.2, 10.6, 1.1, 2.1, 15.2, {vidrio: 0x56656d, marco: 0xd5d5d0, nx: 3});
  caja(5.4, 6.5, 0, 2.15, 15.2, 15.26, 'metal', 0x565a5d);

  // light-well windows
  for (const b of [0.9, 3.4, 6.0]) {
    ventana('izq', 8.6, 10.3, b, b + 1.25, 3.9, {vidrio: 0x56656d, marco: 0xd5d5d0, nx: 2});
  }

  // ---------- roof ----------
  techo(0.15, 11.85, 0.3, 8.0, H + 0.015, 'concreto', 0x85837e);
  techo(4.05, 11.85, 8.0, 10.9, H + 0.015, 'concreto', 0x85837e);
  techo(0.15, 11.85, 10.9, 15.05, H + 0.015, 'concreto', 0x85837e);
  const P = H + 0.35;
  caja(0, 0.15, H, P, 0.25, 8.1, 'concreto', MURO);
  caja(0, 0.15, H, P, 10.8, 15.2, 'concreto', MURO);
  caja(11.85, 12, H, P, 0.25, 15.2, 'concreto', MURO);
  caja(0.15, 11.85, H, P, 15.05, 15.2, 'concreto', MURO);
  caja(0.15, 3.9, H, P, 7.95, 8.1, 'concreto', MURO);
  caja(0.15, 3.9, H, P, 10.8, 10.95, 'concreto', MURO);
  caja(3.9, 4.05, H, P, 7.95, 10.95, 'concreto', MURO);
  // screen bracing behind the louvres
  for (let i = 0; i < 5; i++) {
    const bx = 1 + i * 2.5;
    inclinado(bx, bx + 0.08, YT - 0.08, 0.25, H, 0.95, 'metal', 0x6c6d70);
  }
  // rooftop railing seen above the screen at the right
  baranda('frente', 8.6, 11.6, H, 2.2, {alto: 1.05, color: 0xa9adaf, cada: 0.75});
  // skylights and stair head
  for (const sx of [2.2, 5.6]) {
    caja(sx, sx + 1.8, H, H + 0.25, 3.6, 6.0, 'metal', 0x9da1a3);
    techo(sx + 0.1, sx + 1.7, 3.7, 5.9, H + 0.265, 'vidrio', 0x6f8790);
  }
  caja(8.4, 11.2, H, 9.3, 11.6, 14.2, 'concreto', 0xc4c0b6);
  caja(8.3, 11.3, 9.3, 9.4, 11.5, 14.3, 'concreto', 0x8d8b86);
}
