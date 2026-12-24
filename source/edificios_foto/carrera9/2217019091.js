export const medidas = { ancho: 10.1, fondo: 27.7, alto: 7.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2a56c4, NEGRO = 0x1d1f25, ROJO = 0xc4202b, BLANCO = 0xe4e6e4, OSCURO = 0x2b2d31, OXIDO = 0x54382c;
  const zf = (x) => 0.8 * (x - 5.9) / 4.2; // oblique front line of the lot

  function prisma(pts, y0, y1, mat, col, colTecho) {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([pts[0][0], y1, pts[0][1]], [pts[1][0], y1, pts[1][1]], [pts[2][0], y1, pts[2][1]], [pts[3][0], y1, pts[3][1]], 'concreto', colTecho);
  }
  // box that follows the oblique front
  function obl(x0, x1, y0, y1, d0, d1, mat, col) {
    prisma([[x0, zf(x0) + d0], [x1, zf(x1) + d0], [x1, zf(x1) + d1], [x0, zf(x0) + d1]], y0, y1, mat, col, col);
  }
  function oblPano(x0, x1, y0, y1, d, mat, col) {
    cuad([x0, y0, zf(x0) + d], [x1, y0, zf(x1) + d], [x1, y1, zf(x1) + d], [x0, y1, zf(x0) + d], mat, col);
  }
  function disco(cx, cy, r, z, col, n = 12) {
    const p = (i) => [cx + r * Math.cos(2 * Math.PI * i / n), cy + r * Math.sin(2 * Math.PI * i / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  }

  // ---------- yard floor ----------
  caja(0, 5.9, 0, 0.06, 0.05, 21.9, 'concreto', 0x727f92);
  caja(0.6, 5.9, 0, 0.08, 0, 0.3, 'concreto', 0xb39a4e);

  // ---------- right-hand volume (shop) ----------
  prisma([[5.9, 0.7], [10.1, 1.5], [10.1, 11], [5.9, 11]], 0, 4.2, 'liso', 0x35509a, 0x77777a);
  caja(5.9, 10.1, 0, 3.8, 11, 21.9, 'concreto', 0xa7a59f);
  obl(5.9, 7.3, 0, 4.35, 0, 0.75, 'liso', AZUL);
  obl(7.3, 10.1, 3.6, 4.35, 0, 0.75, 'liso', 0x35479a);
  caja(5.9, 6.05, 4.2, 4.35, 0.7, 11, 'liso', 0x2c3140);
  caja(9.95, 10.1, 4.2, 4.35, 1.5, 11, 'concreto', 0x8c8a86);
  caja(5.9, 10.1, 4.2, 4.35, 10.85, 11, 'concreto', 0x8c8a86);

  // black diagonal stripes on the blue wall
  const yMax = 4.35, N = 12, x0 = 5.9, dx = 1.4 / N, s = 1.05;
  for (let b = -2; b < 5; b++) {
    const c = b * 1.02 + 0.35;
    for (let i = 0; i < N; i++) {
      const a = x0 + i * dx, e = a + dx;
      const cl = (v) => Math.max(0.01, Math.min(yMax, v));
      const l0 = cl(c + s * i * dx), l1 = cl(c + s * (i + 1) * dx);
      const h0 = cl(c + 0.52 + s * i * dx), h1 = cl(c + 0.52 + s * (i + 1) * dx);
      if (h0 - l0 < 0.01 || h1 - l1 < 0.01) continue;
      cuad([a, l0, zf(a) - 0.015], [e, l1, zf(e) - 0.015], [e, h1, zf(e) - 0.015], [a, h0, zf(a) - 0.015], 'liso', NEGRO);
    }
  }
  // address plate, round yellow notice, meter box, small barred window
  obl(6.08, 6.38, 2.88, 3.0, -0.035, 0, 'liso', 0x3d7fc0);
  obl(6.1, 6.36, 2.05, 2.28, -0.035, 0, 'liso', 0xe6d23a);
  disco(6.23, 2.58, 0.17, 0.02, 0xe8c928);
  disco(6.23, 2.58, 0.1, 0.012, 0x3a3420);
  obl(6.32, 6.6, 1.65, 2.35, -0.1, 0, 'metal', 0xa9acab);
  oblPano(6.37, 6.55, 1.95, 2.25, -0.108, 'vidrio', 0x39434a);
  obl(6.02, 6.2, 1.3, 1.75, -0.05, 0, 'metal', 0xc6c8c6);
  oblPano(6.78, 7.2, 0.68, 1.32, -0.025, 'vidrio', 0x20262c);
  for (let i = 0; i < 6; i++) obl(6.77 + i * 0.08, 6.795 + i * 0.08, 0.65, 1.35, -0.06, 0, 'metal', 0xe6e6e2);
  for (let j = 0; j < 4; j++) obl(6.77, 7.2, 0.66 + j * 0.22, 0.685 + j * 0.22, -0.065, 0, 'metal', 0xe6e6e2);

  // red shop portal
  caja(7.3, 7.68, 0, 3.7, 0.2, 1.4, 'liso', ROJO);
  caja(9.8, 10.1, 0, 3.7, 0.2, 1.7, 'liso', ROJO);
  caja(7.68, 9.8, 2.72, 3.7, 0.2, 1.4, 'liso', ROJO);
  caja(7.68, 9.8, 0, 0.12, 0.25, 1.4, 'liso', 0x9c1c25);
  caja(7.6, 9.9, 0, 2.75, 0.95, 1.6, 'liso', 0x25201f);
  aviso('frente', 7.38, 10.02, 2.84, 3.27, 0.18, 'EMPANADAS, ABORRAJADOS & MARRANITAS', { fondo: 0x201d20, tinta: 0xf1ede2 });
  for (let i = 0; i < 4; i++) caja(7.68, 9.8, 2.5 + i * 0.06, 2.545 + i * 0.06, 0.32, 0.42, 'metal', 0xa81d26);
  caja(7.68, 7.95, 0.12, 2.5, 0.75, 0.96, 'liso', 0xd9dcda);
  pano('frente', 7.72, 7.91, 1.7, 2.2, 0.74, 'liso', 0x4b8fc4);
  pano('frente', 7.72, 7.91, 1.1, 1.55, 0.74, 'liso', 0xd8b23a);
  ventana('frente', 7.95, 9.05, 1.0, 2.5, 0.94, { vidrio: 0x2b3438, marco: 0x55585a, nx: 2, ny: 2 });
  ventana('frente', 9.05, 9.8, 0.12, 2.5, 0.94, { vidrio: 0x1d2326, marco: 0x3b3d40 });
  // glass display counter
  caja(7.95, 9.05, 0.12, 0.55, 0.5, 0.96, 'liso', 0xb8242c);
  caja(7.98, 9.02, 0.55, 1.35, 0.54, 0.96, 'vidrio', 0x8fa5a0);
  for (let j = 0; j < 3; j++) caja(7.95, 9.05, 0.55 + j * 0.4, 0.59 + j * 0.4, 0.51, 0.96, 'metal', 0xc9ccc8);

  // projecting snack sign with round logo
  caja(8.05, 10.1, 3.4, 3.84, -0.08, 0.22, 'liso', 0x241f1e);
  aviso('frente', 8.62, 10.08, 3.61, 3.82, -0.1, 'EMPANADAS', { fondo: 0xc92a2c, tinta: 0xffffff });
  aviso('frente', 8.62, 10.08, 3.42, 3.61, -0.1, 'ABORRAJADOS', { fondo: 0x241f1e, tinta: 0xf0c53a });
  disco(8.35, 3.65, 0.31, -0.1, 0xe9b52c, 16);
  disco(8.35, 3.65, 0.22, -0.11, 0x7a3b1c, 16);
  disco(8.35, 3.71, 0.12, -0.12, 0xf2dfb0);

  // loose corrugated sheets on the parapet
  for (let i = 0; i < 5; i++) caja(7.5 + i * 0.12, 10.05, 4.34 + i * 0.055, 4.4 + i * 0.055, 0.85 + i * 0.07, 2.2 - i * 0.07, 'metal', i % 2 ? 0x8d7d78 : 0xb5aeaa);

  // ---------- attendant booth ----------
  caja(4.2, 5.9, 0, 2.75, 3, 6.5, 'liso', BLANCO);
  caja(4.05, 5.9, 2.75, 2.92, 2.75, 6.6, 'liso', AZUL);
  ventana('frente', 4.5, 5.25, 1.15, 2.45, 3, { vidrio: 0x2a343b, marco: 0x3c5fae, nx: 2 });
  ventana('izq', 4.0, 5.4, 1.15, 2.3, 4.2, { vidrio: 0x2a343b, marco: 0x3c5fae, nx: 2 });
  baranda('frente', 5.35, 5.88, 0.06, 2.92, { alto: 2.6, color: 0xb9cbe6, cada: 0.1 });
  caja(5.83, 5.9, 0, 4.1, 0.75, 0.95, 'metal', AZUL);

  // ---------- carport ----------
  const xa = 0.3, xb = 5.9, ya = 3.45, yb = 4.15, z0 = 1.4, z1 = 21.9, nt = 20;
  for (let i = 0; i < nt; i++) {
    const a = z0 + (z1 - z0) * i / nt, b = z0 + (z1 - z0) * (i + 1) / nt;
    cuad([xa, ya, a], [xb, yb, a], [xb, yb, b], [xa, ya, b], 'metal', i % 2 ? 0x4b4f53 : 0x5b5f62);
  }
  cuad([xa, ya - 0.2, z0], [xb, yb - 0.2, z0], [xb, yb + 0.03, z0], [xa, ya + 0.03, z0], 'metal', 0x2a2c30);
  cuad([xa, ya - 0.15, z0], [xa, ya - 0.15, z1], [xa, ya + 0.03, z1], [xa, ya + 0.03, z0], 'metal', 0x35383c);
  for (let i = 0; i < 5; i++) {
    const z = 1.6 + i * 5;
    caja(0.3, 0.42, 0, ya, z, z + 0.12, 'metal', 0x33363b);
    cuad([xa, ya - 0.18, z], [xb, yb - 0.18, z], [xb, yb, z], [xa, ya, z], 'metal', 0x33363b);
  }

  // ---------- rear volume, oblique back ----------
  prisma([[0, 21.9], [10.1, 21.9], [10.1, 27.7], [0, 26.6]], 0, 4.5, 'concreto', 0xc3c5c1, 0x8b8d8c);
  caja(0, 10.1, 4.5, 4.65, 21.9, 22.05, 'concreto', 0xa9aba8);
  caja(0, 0.15, 4.5, 4.65, 22.05, 26.6, 'concreto', 0xa9aba8);
  caja(9.95, 10.1, 4.5, 4.65, 22.05, 27.6, 'concreto', 0xa9aba8);
  pano('frente', 0.1, 5.88, 0.06, 3.3, 21.88, 'liso', 0x254a9e);
  caja(0.8, 2.6, 0.06, 2.5, 21.8, 21.9, 'metal', 0x41464c);
  ventana('frente', 3.3, 5.0, 1.2, 2.4, 21.87, { vidrio: 0x303b42, marco: 0xd5d8d8, nx: 3 });
  ventana('izq', 23.2, 24.8, 2.4, 3.6, 0.07, { vidrio: 0x38454d, marco: 0xd5d8d8, nx: 2 });

  // ---------- left side fence ----------
  caja(0.08, 0.2, 0, 0.45, 0.25, 21.9, 'concreto', 0x9b8272);
  for (let i = 0; i < 21; i++) {
    const a = 0.3 + i * 1.028;
    caja(0.1, 0.17, 0.45, 1.7, a, a + 1.028, 'metal', i % 2 ? 0x82b394 : 0x2f63bd);
    caja(0.07, 0.2, 0.45, 3.1, a, a + 0.08, 'metal', AZUL);
  }
  caja(0.08, 0.19, 1.66, 1.75, 0.3, 21.9, 'metal', AZUL);
  caja(0.08, 0.19, 3.03, 3.1, 0.3, 21.9, 'metal', AZUL);
  baranda('izq', 0.3, 4, 1.7, 0.14, { alto: 1.35, color: AZUL, cada: 0.16 });
  baranda('izq', 17, 21.9, 1.7, 0.14, { alto: 1.35, color: AZUL, cada: 0.16 });
  caja(0.05, 0.13, 1.72, 3.08, 4, 17, 'liso', 0x24272c);
  aviso('izq', 5.8, 15.4, 2.2, 3.03, 0.035, 'Autolavado Chaia', { fondo: 0xc4dce9, tinta: 0x15181d });
  aviso('izq', 5.8, 15.4, 1.77, 2.2, 0.035, 'CAMBIO DE ACEITE - MECANICA RAPIDA - MONTALLANTAS', { fondo: 0x1c1f24, tinta: 0xffffff });
  pano('izq', 4.4, 5.4, 1.95, 2.5, 0.035, 'liso', 0xb03a35);
  pano('izq', 15.7, 16.7, 1.95, 2.6, 0.035, 'liso', 0x6d7177);

  // ---------- entrance pillar and open gate leaf ----------
  caja(0.02, 0.5, 0, 0.3, 0, 0.3, 'concreto', 0xc9c2b2);
  caja(0.02, 0.5, 0.3, 3.5, 0, 0.3, 'metal', 0x26282d);
  for (let i = 0; i < 10; i++) caja(0.5, 0.57, 0.1, 3.15, 0.1 + i * 0.25, 0.35 + i * 0.25, 'metal', [0x86b58c, 0x2f63bd, 0x34483f][i % 3]);
  // rusty posts, slightly leaning
  for (const px of [0.16, 0.42]) {
    cuad([px, 3.3, 0.02], [px + 0.1, 3.3, 0.02], [px + 0.24, 5.05, 0.02], [px + 0.14, 5.05, 0.02], 'metal', OXIDO);
    cuad([px + 0.1, 3.3, 0.02], [px + 0.1, 3.3, 0.14], [px + 0.24, 5.05, 0.14], [px + 0.24, 5.05, 0.02], 'metal', OXIDO);
    cuad([px, 3.3, 0.02], [px, 3.3, 0.14], [px + 0.14, 5.05, 0.14], [px + 0.14, 5.05, 0.02], 'metal', OXIDO);
    cuad([px, 3.3, 0.14], [px + 0.1, 3.3, 0.14], [px + 0.24, 5.05, 0.14], [px + 0.14, 5.05, 0.14], 'metal', OXIDO);
  }
  // hanging tyre
  disco(0.36, 3.62, 0.35, -0.03, 0x17181a, 16);
  disco(0.36, 3.62, 0.23, -0.04, 0xd9b92c, 16);
  disco(0.36, 3.62, 0.17, -0.05, 0x2a2b2d, 16);
  // round MONTALLANTAS light box
  const cx = 1.22, cy = 4.3, R = 0.52;
  caja(0.4, 1.3, 4.26, 4.34, 0.06, 0.12, 'metal', OXIDO);
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * i / 8, b = Math.PI * (i + 1) / 8;
    const p = [cx + R * Math.cos(a), cy + R * Math.sin(a)], q = [cx + R * Math.cos(b), cy + R * Math.sin(b)];
    cuad([p[0], p[1], -0.04], [q[0], q[1], -0.04], [q[0], q[1], 0.2], [p[0], p[1], 0.2], 'metal', 0xc3c6c6);
    const m = (a + b) / 2;
    const u = [cx + 0.34 * Math.cos(m), cy + 0.34 * Math.sin(m)];
    if (i % 2 === 0) cuad([cx, cy, -0.065], [cx + 0.14 * Math.cos(m - 0.4), cy + 0.14 * Math.sin(m - 0.4), -0.065], [u[0], u[1], -0.065], [cx + 0.14 * Math.cos(m + 0.4), cy + 0.14 * Math.sin(m + 0.4), -0.065], 'liso', 0xf4efe6);
  }
  disco(cx, cy, R, 0.2, 0xb9bcbc, 16);
  disco(cx, cy, R, -0.04, 0x26301f, 16);
  disco(cx, cy, 0.37, -0.055, 0xc9272d, 16);
  disco(cx, cy, 0.1, -0.075, 0xc9272d);
  aviso('frente', 0.86, 1.58, 4.6, 4.72, -0.06, 'MONTALLANTAS', { fondo: 0x26301f, tinta: 0xf0d84a });

  // ---------- big sign over the whole front ----------
  const zs = -0.3, sy0 = 4.9, sy1 = 7.2;
  caja(0, 10.1, sy0, sy1, zs, 0.02, 'metal', 0x25272b);
  // supports
  for (const px of [5.95, 6.4]) caja(px, px + 0.1, 4.1, 5.3, 0, 0.16, 'metal', 0x3a2f2c);
  for (const px of [7.9, 9.85]) {
    caja(px, px + 0.1, 4.1, 5.9, 0.8, 0.9, 'metal', 0x3a2f2c);
    caja(px, px + 0.1, 5.1, 5.18, 0, 0.9, 'metal', 0x3a2f2c);
    caja(px, px + 0.1, 5.8, 5.88, 0, 0.9, 'metal', 0x3a2f2c);
  }
  // rear framing of the panel
  for (let i = 0; i < 9; i++) caja(0.1 + i * 1.22, 0.16 + i * 1.22, sy0, sy1, 0.02, 0.07, 'metal', 0x6b6e70);
  // printed background: dark photo, blue-white gradient, dark photo
  const arriba = [0x211d21, 0x24232a, 0x4f6f8c, 0x86aecb, 0xa9cbe2, 0xb5d3e8, 0xa6cbe6, 0x8fbce0, 0x74a8d6, 0x40586e, 0x2a2b2f];
  const medio = [0x2a2529, 0x34353c, 0x86a5ba, 0xcfe2ec, 0xd6e7f0, 0xd6e7f0, 0xd6e7f0, 0xcbe1ee, 0xb4d3ea, 0x59656e, 0x34363a];
  const abajo = [0x484c52, 0x6d7982, 0x5c94c4, 0x3f8fd2, 0x3488d2, 0x2f84d2, 0x2c80d0, 0x2a7ccc, 0x2a74c0, 0x2c4c70, 0x26282d];
  const xs = [0.05, 0.95, 1.65, 2.15, 3.2, 4.3, 5.4, 6.5, 7.6, 8.85, 9.45, 10.05];
  for (let i = 0; i < 11; i++) {
    pano('frente', xs[i], xs[i + 1], 6.72, 7.16, zs - 0.01, 'liso', arriba[i]);
    pano('frente', xs[i], xs[i + 1], 5.78, 6.72, zs - 0.01, 'liso', medio[i]);
    pano('frente', xs[i], xs[i + 1], 4.94, 5.78, zs - 0.01, 'liso', abajo[i]);
  }
  aviso('frente', 2.15, 8.85, 5.8, 6.7, zs - 0.03, 'Autolavado Chaia', { fondo: 0xd6e7f0, tinta: 0x14171c });
  aviso('frente', 2.0, 8.88, 5.3, 5.76, zs - 0.03, 'CAMBIO DE ACEITE - MECANICA RAPIDA - MONTALLANTAS', { fondo: 0x1b1d22, tinta: 0xffffff });
  // foamy red car on the left
  const zc = zs - 0.025;
  const q = (a, b, c, d, col, k = 0) => cuad([a[0], a[1], zc - k], [b[0], b[1], zc - k], [c[0], c[1], zc - k], [d[0], d[1], zc - k], 'liso', col);
  q([0.08, 5.35], [0.95, 5.2], [1.0, 6.2], [0.08, 6.45], 0xb9b6b8);
  q([0.08, 6.4], [0.95, 6.1], [0.75, 6.65], [0.2, 6.8], 0x8f2a2b);
  q([0.25, 6.45], [0.8, 6.28], [0.68, 6.56], [0.3, 6.68], 0x2c3036, 0.006);
  q([0.9, 5.6], [1.45, 5.75], [1.4, 6.1], [0.9, 6.4], 0xb02a2a);
  q([0.08, 5.75], [0.6, 5.6], [0.6, 5.85], [0.08, 6.0], 0xe7e8ea, 0.006);
  q([1.15, 5.45], [1.75, 6.1], [1.8, 6.2], [1.35, 5.4], 0xdde6ec, 0.004);
  disco(0.92, 5.55, 0.36, zc - 0.012, 0x17181b, 16);
  disco(0.92, 5.55, 0.25, zc - 0.018, 0x9a9da1, 16);
  disco(0.92, 5.55, 0.09, zc - 0.024, 0x2a2b2e);
  // washer figure
  q([1.72, 6.05], [1.98, 6.05], [1.95, 6.75], [1.76, 6.75], 0x2b2f38);
  disco(1.86, 6.84, 0.09, zc - 0.008, 0x4a3a34);
  // engine photo on the right
  q([9.0, 5.2], [10.0, 5.1], [9.95, 5.8], [9.1, 5.95], 0x5d6166);
  q([9.15, 6.05], [9.95, 6.1], [9.85, 6.6], [9.3, 6.75], 0x777b80);
  q([9.3, 5.75], [9.6, 5.7], [9.9, 6.3], [9.7, 6.4], 0xb58c74, 0.006);
  disco(9.35, 5.5, 0.16, zc - 0.012, 0x222428);
  // bubbles
  const burb = [[1.72, 7.0, 0.07], [1.62, 6.5, 0.09], [1.95, 6.6, 0.13], [1.65, 6.15, 0.08], [2.1, 6.95, 0.1], [2.75, 6.82, 0.1], [3.1, 6.98, 0.07], [3.45, 6.86, 0.12], [3.75, 6.76, 0.07], [4.5, 6.95, 0.09], [5.15, 6.8, 0.1], [5.5, 6.9, 0.06], [6.2, 6.85, 0.08], [6.6, 6.95, 0.1], [7.05, 6.8, 0.07], [7.4, 6.92, 0.09], [7.9, 6.82, 0.1], [8.3, 6.95, 0.07], [8.65, 6.82, 0.09], [2.3, 5.1, 0.06], [5.0, 5.12, 0.06], [8.4, 5.1, 0.07]];
  for (const [bx, by, br] of burb) {
    disco(bx, by, br, zs - 0.045, 0x2f7fe0);
    disco(bx - br * 0.3, by + br * 0.3, br * 0.35, zs - 0.052, 0xb7dcff, 8);
  }
  // frame edge
  caja(0, 10.1, 7.16, 7.25, zs - 0.03, 0.04, 'metal', 0x1f2024);
  caja(0, 10.1, 4.87, 4.94, zs - 0.03, 0.04, 'metal', 0x1f2024);
  // floodlight under the sign
  caja(6.42, 6.5, 4.7, 4.9, -0.2, -0.12, 'metal', 0x2a2b2e);
  caja(6.34, 6.58, 4.6, 4.72, -0.28, -0.08, 'metal', 0x3a3c40);
}
