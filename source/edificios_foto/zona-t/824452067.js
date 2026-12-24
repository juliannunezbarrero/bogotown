export const medidas = { ancho: 16.8, fondo: 9.0, alto: 12.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xdedddA, B2 = 0xd2d1ce, GR = 0x9b9a96, OS = 0x25272a, VI = 0x2b3238, FIN = 0x35302d;
  const xL = z => 0.15 + z * 0.1222; // oblique left side wall

  // vertical prism over a 4-point outline [x,z]
  const prisma = (p, y0, y1, mat, col, colTecho) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, colTecho === undefined ? col : colTecho);
    cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], mat, col);
  };
  // front wall skin with one truly recessed window
  const muro = (x0, x1, y0, y1, z0, z1, a0, a1, b0, b1, nx) => {
    caja(x0, a0, y0, y1, z0, z1, 'liso', B);
    caja(a1, x1, y0, y1, z0, z1, 'liso', B);
    caja(a0, a1, y0, b0, z0, z1, 'liso', B);
    caja(a0, a1, b1, y1, z0, z1, 'liso', B);
    ventana('frente', a0 + 0.03, a1 - 0.03, b0 + 0.03, b1 - 0.03, z1, {vidrio: VI, marco: OS, nx: nx, ny: 1});
  };
  // window on the oblique left wall
  const ventObl = (z0, z1, y0, y1, off, nx) => {
    const q = (a, b, c, d, s, m, col) => cuad([xL(a) + off - s, c, a], [xL(b) + off - s, c, b], [xL(b) + off - s, d, b], [xL(a) + off - s, d, a], m, col);
    q(z0, z1, y0, y1, 0.03, 'metal', OS);
    const w = (z1 - z0 - 0.07) / nx;
    for (let i = 0; i < nx; i++) q(z0 + 0.07 + i * w, z0 + (i + 1) * w, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VI);
  };
  // air conditioning unit in the oblique wall
  const aire = (z0, z1, y0, y1, off) => {
    prisma([[xL(z0) + off - 0.14, z0], [xL(z0) + off + 0.1, z0], [xL(z1) + off + 0.1, z1], [xL(z1) + off - 0.14, z1]], y0, y1, 'liso', 0xc9c7c0);
    const m = z0 + (z1 - z0) * 0.55, s = off - 0.147;
    cuad([xL(z0 + 0.08) + s, y0 + 0.08, z0 + 0.08], [xL(m) + s, y0 + 0.08, m], [xL(m) + s, y1 - 0.08, m], [xL(z0 + 0.08) + s, y1 - 0.08, z0 + 0.08], 'metal', 0x4a4b4b);
  };

  // ---------- GROUND FLOOR, LEFT (recessed under the overhang) ----------
  prisma([[1.0, 0.9], [6.8, 0.9], [6.8, 8.8], [1.9, 8.8]], 0, 3.0, 'concreto', B);
  caja(0.95, 1.3, 0, 3.0, 0.6, 0.95, 'liso', B);
  caja(6.3, 6.8, 0, 3.0, 0.05, 0.95, 'liso', B);
  ventana('frente', 2.3, 5.8, 0.95, 2.75, 0.9, {vidrio: 0x24272b, marco: OS, nx: 4, ny: 1});
  for (let i = 0; i < 23; i++) {
    const x = 2.42 + i * 0.148;
    caja(x, x + 0.025, 0.97, 2.73, 0.8, 0.9, 'metal', 0x2c2a29);
  }
  // worn patches in the plaster on the left wall, and side door
  const gx = z => 1.0 + (z - 0.9) * 0.9 / 7.9;
  const parche = (z0, z1, y0, y1, col, s, m) => cuad([gx(z0) - s, y0, z0], [gx(z1) - s, y0, z1], [gx(z1) - s, y1, z1], [gx(z0) - s, y1, z0], m, col);
  for (let i = 0; i < 12; i++) {
    const z = 1.4 + i * 0.41, y = 1.5 + ((i * 7) % 5) * 0.24;
    parche(z, z + 0.14 + (i % 3) * 0.06, y, y + 0.09 + (i % 2) * 0.06, 0xaaa79f, 0.012, 'concreto');
  }
  parche(6.75, 7.75, 0.05, 2.55, OS, 0.02, 'metal');
  parche(6.85, 7.65, 1.2, 2.45, VI, 0.035, 'vidrio');
  // plinth and white fence
  caja(0.2, 6.3, 0, 0.35, 0.05, 0.95, 'concreto', B2);
  prisma([[0.32, 0.9], [1.1, 0.9], [1.7, 6.4], [0.98, 6.4]], 0, 0.35, 'concreto', B2);
  baranda('frente', 0.25, 6.3, 0.35, 0.12, {alto: 0.8, color: 0xf0f0ee, cada: 0.16});
  const fx = z => 0.25 + z * 0.12;
  for (let i = 0; i < 39; i++) {
    const z = 0.15 + i * 0.16;
    cuad([fx(z), 0.3, z], [fx(z + 0.035), 0.3, z + 0.035], [fx(z + 0.035), 1.15, z + 0.035], [fx(z), 1.15, z], 'metal', 0xf0f0ee);
  }
  for (const y of [0.45, 1.02]) cuad([fx(0.12), y, 0.12], [fx(6.3), y, 6.3], [fx(6.3), y + 0.045, 6.3], [fx(0.12), y + 0.045, 0.12], 'metal', 0xf0f0ee);

  // ---------- GROUND FLOOR, RIGHT ----------
  caja(6.8, 9.2, 0, 3.0, 1.2, 8.75, 'liso', B2);
  caja(9.2, 10.6, 0, 3.0, 1.2, 6.05, 'liso', B2);
  caja(10.6, 16.65, 0, 3.0, 0.6, 6.05, 'liso', B2);
  // entrance under the tower
  ventana('frente', 6.9, 10.5, 0.05, 2.85, 1.2, {vidrio: 0x1d2024, marco: OS, nx: 4, ny: 2});
  // pillars
  caja(10.5, 10.85, 0, 3.0, 0.05, 1.2, 'liso', B);
  caja(12.9, 13.3, 0, 3.0, 0.05, 0.6, 'liso', B);
  caja(16.3, 16.65, 0, 3.0, 0.05, 0.6, 'liso', B);
  // blue shop
  ventana('frente', 10.95, 11.85, 0.05, 2.45, 0.6, {vidrio: 0x24323d, marco: OS});
  ventana('frente', 11.9, 12.85, 0.35, 2.45, 0.6, {vidrio: 0x2878a8, marco: 0x1f5f8c});
  aviso('frente', 10.95, 12.85, 2.5, 2.95, 0.57, 'RENOVADORA', {fondo: 0x1c5f95, tinta: 0xffffff});
  // tailor's shop
  caja(13.3, 16.3, 0, 0.45, 0.4, 0.6, 'liso', 0x2b2c30);
  ventana('frente', 13.35, 16.25, 0.45, 2.1, 0.6, {vidrio: 0x24272b, marco: OS, nx: 3, ny: 1});
  aviso('frente', 13.4, 16.2, 2.12, 2.42, 0.5, 'SASTRERIA - 3.42519645', {fondo: 0x202126, tinta: 0xb99a5c});
  caja(13.3, 16.3, 2.1, 2.45, 0.51, 0.6, 'liso', 0x202126);
  aviso('frente', 13.4, 16.2, 0.1, 0.38, 0.39, 'RENOVADORA DE CALZADO', {fondo: 0x202126, tinta: 0xb99a5c});
  caja(12.8, 16.0, 2.5, 3.15, -0.2, 0.6, 'liso', 0x292a30);
  aviso('frente', 12.85, 15.95, 2.54, 3.11, -0.215, 'W  Video Wilson', {fondo: 0x292a30, tinta: 0xc2a468});
  // round projecting sign (octagon)
  {
    const cx = 16.25, cy = 2.8, r = 0.36, p = [];
    caja(16.2, 16.3, 2.7, 2.9, -0.22, 0.1, 'metal', OS);
    for (let i = 0; i < 12; i++) p.push([cx + r * Math.cos(i * Math.PI / 6), cy + r * Math.sin(i * Math.PI / 6), -0.23]);
    for (let i = 0; i < 12; i += 2) cuad([cx, cy, -0.23], p[i], p[i + 1], p[(i + 2) % 12], 'liso', 0x17181b);
    aviso('frente', cx - 0.27, cx + 0.27, cy - 0.15, cy + 0.12, -0.245, 'SMOKING', {fondo: 0x17181b, tinta: 0xf2f2f2});
  }

  // ---------- SECOND FLOOR, LEFT: projecting oblique volume ----------
  prisma([[xL(0.4), 0.4], [6.8, 0.4], [6.8, 8.8], [xL(8.8), 8.8]], 3.0, 5.9, 'liso', B, GR);
  muro(0.2, 6.8, 3.0, 5.9, 0, 0.4, 2.75, 4.85, 4.05, 5.5, 3);
  // terrace parapet
  caja(0.2, 2.6, 5.9, 6.85, 0, 0.2, 'liso', B);
  prisma([[0.2, 0], [0.4, 0], [xL(8.8) + 0.2, 8.8], [xL(8.8), 8.8]], 5.9, 6.85, 'liso', B);
  ventObl(1.9, 3.3, 4.1, 5.5, 0, 2);
  aire(5.0, 6.1, 4.65, 5.15, 0);
  ventObl(6.8, 7.4, 3.5, 5.6, 0, 1);
  pano('frente', 0.35, 0.95, 3.3, 3.58, -0.015, 'liso', 0x1f6b45);
  pano('frente', 0.98, 1.14, 3.3, 3.58, -0.015, 'liso', 0x8c3a35);

  // ---------- THIRD FLOOR, LEFT ----------
  caja(2.6, 6.8, 5.9, 8.65, 0.4, 8.8, 'liso', B);
  muro(2.6, 6.8, 5.9, 8.65, 0, 0.4, 2.85, 4.85, 6.85, 8.2, 3);
  caja(2.6, 5.7, 8.65, 9.5, 0, 0.2, 'liso', B);
  caja(2.6, 2.8, 8.65, 9.5, 0.2, 1.8, 'liso', B);
  techo(2.8, 5.7, 0.2, 1.8, 8.67, 'concreto', GR);
  ventana('izq', 2.0, 3.5, 6.75, 8.0, 2.6, {vidrio: VI, marco: OS, nx: 2, ny: 1});

  // ---------- FOURTH FLOOR, LEFT ----------
  caja(2.6, 6.8, 8.65, 11.5, 2.2, 8.8, 'liso', B);
  muro(2.6, 5.7, 8.65, 11.5, 1.8, 2.2, 2.95, 5.2, 9.3, 10.75, 3);
  techo(2.75, 6.7, 2.4, 8.65, 11.52, 'concreto', GR);
  ventana('izq', 2.7, 3.9, 9.4, 10.75, 2.6, {vidrio: VI, marco: OS, nx: 2, ny: 1});
  // tall wall beside the glass tower
  caja(5.7, 6.8, 8.65, 12.1, 0, 3.4, 'liso', B);
  // rear left volume, stepped toward the side street
  prisma([[xL(5.6) + 0.5, 5.6], [2.7, 5.6], [2.7, 8.8], [xL(8.8) + 0.5, 8.8]], 5.9, 11.4, 'liso', B, GR);
  aire(6.3, 7.3, 6.95, 7.45, 0.5);
  aire(6.3, 7.3, 9.75, 10.25, 0.5);

  // ---------- GLASS TOWER ----------
  caja(6.8, 10.6, 3.0, 12.2, 0.1, 3.5, 'liso', B);
  caja(6.8, 10.6, 3.0, 3.4, -0.15, 0.1, 'liso', B);
  caja(6.8, 9.2, 3.0, 11.3, 3.5, 8.75, 'liso', B);
  caja(9.2, 10.6, 3.0, 11.3, 3.5, 6.05, 'liso', B);
  techo(6.9, 10.5, 0.2, 3.4, 12.22, 'concreto', GR);
  techo(6.9, 9.1, 3.6, 8.6, 11.32, 'concreto', GR);
  pano('frente', 6.82, 10.58, 3.4, 12.2, 0.08, 'metal', FIN);
  rejilla(6.85, 10.55, 3.45, 12.15, 5, 10, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + 0.035, y1 - 0.035, 0.055, 'vidrio', j % 3 === 2 ? 0x3a3835 : 0x2a2d30);
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i < 6; i++) {
    const x = 6.82 + i * 0.73;
    caja(x, x + 0.11, 3.4, 12.7, -0.32, 0.1, 'metal', FIN);
  }
  baranda('frente', 8.6, 10.6, 3.4, -0.13, {alto: 0.35, color: 0xe8e8e6, cada: 0.16});

  // ---------- RIGHT WING, FLOORS 2-3 ----------
  caja(10.6, 16.65, 3.0, 8.3, 0.4, 6.05, 'liso', B);
  for (const f of [[3.0, 5.75, 4.1, 5.5], [5.75, 8.3, 6.75, 8.1]]) {
    muro(10.6, 12.8, f[0], f[1], 0, 0.4, 11.35, 12.4, f[2], f[3], 2);
    muro(12.8, 16.65, f[0], f[1], 0, 0.4, 13.25, 14.35, f[2], f[3], 2);
  }
  caja(10.6, 16.65, 8.3, 9.1, 0, 0.2, 'liso', B);
  caja(16.45, 16.65, 8.3, 9.1, 0.2, 6.05, 'liso', B);
  caja(14.6, 16.45, 8.3, 9.1, 5.85, 6.05, 'liso', B);
  techo(10.6, 16.45, 0.2, 5.85, 8.32, 'concreto', GR);

  // ---------- RIGHT WING, FLOOR 4 (set back) ----------
  caja(10.6, 14.6, 8.3, 11.1, 1.3, 6.05, 'liso', B);
  techo(10.7, 14.5, 1.4, 5.95, 11.12, 'concreto', GR);
  ventana('frente', 11.5, 14.2, 9.15, 10.45, 1.3, {vidrio: VI, marco: OS, nx: 4, ny: 1});
  ventana('der', 2.6, 4.2, 9.3, 10.4, 14.6, {vidrio: VI, marco: OS, nx: 2, ny: 1});

  // ---------- REAR (inferred) ----------
  for (const y of [4.1, 6.8, 9.5]) {
    ventana('fondo', 3.2, 4.6, y, y + 1.2, 8.8, {vidrio: VI, marco: OS, nx: 2, ny: 1});
    ventana('fondo', 7.3, 8.5, y, y + 1.2, 8.75, {vidrio: VI, marco: OS, nx: 2, ny: 1});
    ventana('fondo', 11.6, 13.0, y, y + 1.2, 6.05, {vidrio: VI, marco: OS, nx: 2, ny: 1});
    if (y < 9) ventana('fondo', 14.6, 15.8, y, y + 1.2, 6.05, {vidrio: VI, marco: OS, nx: 2, ny: 1});
  }
}
