export const medidas = { ancho: 62.5, fondo: 86.1, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5957d, BR2 = 0xa98870, BRD = 0x8f5f49, COP = 0xa07f69;
  const ROOF = 0x8d8880, MET = 0x8b8778, OCRE = 0x9a8a68, GL = 0x9fb0b8, GLD = 0x46545c, DARK = 0x3c3a37;

  // solid volume with roof finish and parapet
  function bloque(x0, x1, y0, y1, z0, z1, col) {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', col);
    techo(x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, y1 + 0.03, 'concreto', ROOF);
    caja(x0, x1, y1, y1 + 0.3, z0, z0 + 0.25, 'ladrillo', COP);
    caja(x0, x1, y1, y1 + 0.3, z1 - 0.25, z1, 'ladrillo', COP);
    caja(x0, x0 + 0.25, y1, y1 + 0.3, z0 + 0.25, z1 - 0.25, 'ladrillo', COP);
    caja(x1 - 0.25, x1, y1, y1 + 0.3, z0 + 0.25, z1 - 0.25, 'ladrillo', COP);
  }

  // ---------- FRONT: recessed ground floor ----------
  caja(0.15, 32.5, 0, 2.8, 4, 14, 'ladrillo', BRD);
  for (let i = 0; i < 9; i++) {
    const a = 1 + i * 3.45;
    ventana('frente', a, a + 2.8, 0.35, 2.45, 4, {vidrio: GLD, marco: DARK, nx: 2, ny: 1});
  }
  [0.5, 11, 22.7, 32].forEach(function (x) {
    caja(x - 0.3, x + 0.3, 0, 2.8, 2.5, 3.1, 'ladrillo', BRD);
  });

  // ---------- "Paseo Real" volume ----------
  bloque(0.15, 11, 2.8, 10.5, 2, 14, BR);
  aviso('frente', 1.2, 9.6, 6.9, 8.4, 1.95, 'Paseo Real', {fondo: BR, tinta: 0xffffff});
  aviso('frente', 1.2, 9.6, 6.3, 6.85, 1.95, 'Centro Empresarial y de Negocios', {fondo: BR, tinta: 0xffffff});

  // ---------- central window section ----------
  bloque(11, 22.5, 2.8, 9.5, 3, 14, BR2);
  caja(11, 22.5, 2.8, 4.2, 1.9, 3, 'ladrillo', BR2);
  caja(20.6, 22.5, 4.2, 9.5, 2, 3, 'ladrillo', BR2);
  caja(11, 20.6, 8.7, 9.5, 2.6, 3, 'ladrillo', BR2);
  inclinado(11, 20.6, 4.2, 2.1, 8.7, 2.85, 'vidrio', GL);
  // pale panel at the left end of the strip
  cuad([11.2, 4.3, 2.08], [13.5, 4.3, 2.08], [13.5, 8.6, 2.79], [11.2, 8.6, 2.79], 'liso', 0xc9cbc8);
  // sloping steel fins
  for (let i = 0; i <= 10; i++) {
    const x = 11.1 + i * 0.94;
    cuad([x, 4.2, 1.92], [x, 4.2, 2.3], [x, 9.0, 2.7], [x, 9.0, 2.3], 'metal', MET);
    cuad([x - 0.05, 4.2, 1.92], [x + 0.05, 4.2, 1.92], [x + 0.05, 9.0, 2.3], [x - 0.05, 9.0, 2.3], 'metal', MET);
  }
  caja(11, 20.6, 8.75, 8.87, 2.2, 2.7, 'metal', MET);
  caja(11, 20.6, 4.2, 4.3, 1.88, 2.3, 'metal', MET);

  // ---------- "Carulla" volume ----------
  bloque(22.5, 32.5, 2.8, 9.7, 1, 14, BR);
  const cx = 27.2, cy = 7.75, rx = 2.35, ry = 1.1, N = 20;
  function elipse(k, z, col) {
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
      const xa = cx - rx * k * Math.cos(t0), xb = cx - rx * k * Math.cos(t1);
      const ha = ry * k * Math.sin(t0), hb = ry * k * Math.sin(t1);
      cuad([xa, cy - ha, z], [xb, cy - hb, z], [xb, cy + hb, z], [xa, cy + ha, z], 'liso', col);
    }
  }
  caja(cx - 1.6, cx + 1.6, cy - 0.65, cy + 0.65, 0.86, 1, 'liso', 0x6fae2c);
  elipse(1, 0.84, 0xa5d65a);
  elipse(0.93, 0.81, 0x72b62b);
  aviso('frente', cx - 1.6, cx + 1.6, cy - 0.55, cy + 0.6, 0.77, 'Carulla', {fondo: 0x72b62b, tinta: 0xffffff});
  aviso('frente', cx - 2.5, cx + 2.5, 5.95, 6.4, 0.95, 'su plaza preferida', {fondo: BR, tinta: 0x6fa52e});

  // ---------- plain recessed wall ----------
  bloque(32.5, 37, 0, 8.9, 3.2, 14, BR2);
  caja(32.5, 37, 4.1, 4.2, 3.14, 3.2, 'ladrillo', COP);

  // ---------- glazed atrium ----------
  const ax0 = 37, ax1 = 49.8, yb = 4.1, yt = 10.95, zb = 0.6, zt = 3.3, zf = 14;
  const zAt = function (y) { return zb + (y - yb) * (zt - zb) / (yt - yb); };
  // entrance level
  caja(ax0, ax1, 0, yb, 3.2, zf, 'ladrillo', BRD);
  caja(ax0, ax1, 3.85, yb, zb, 3.2, 'metal', MET);
  caja(ax0, ax0 + 0.35, 0, 3.85, zb, 3.2, 'ladrillo', BR2);
  caja(ax1 - 0.35, ax1, 0, 3.85, zb, 3.2, 'ladrillo', BR2);
  for (let i = 0; i < 5; i++) {
    const a = ax0 + 0.6 + i * 2.35;
    ventana('frente', a, a + 2.2, 0.05, 3.6, 3.2, {vidrio: GLD, marco: 0x77756c, nx: 2, ny: 2});
  }
  // glass skin
  inclinado(ax0, ax1, yb, zb, yt, zt, 'vidrio', GL);
  techo(ax0, ax1, zt, zf, yt, 'vidrio', GL);
  [ax0, ax1].forEach(function (x) {
    cuad([x, yb, zb], [x, yb, zf], [x, yt, zf], [x, yt, zt], 'vidrio', GL);
  });
  pano('fondo', ax0, ax1, yb, yt, zf, 'ladrillo', BR2);
  // front mullions, with depth
  const NC = 11;
  for (let i = 0; i <= NC; i++) {
    const x = ax0 + 0.06 + (ax1 - ax0 - 0.12) * i / NC;
    cuad([x - 0.06, yb, zb - 0.12], [x + 0.06, yb, zb - 0.12], [x + 0.06, yt, zt - 0.12], [x - 0.06, yt, zt - 0.12], 'metal', OCRE);
    cuad([x, yb, zb - 0.12], [x, yb, zb], [x, yt, zt], [x, yt, zt - 0.12], 'metal', OCRE);
    caja(x - 0.05, x + 0.05, yt, yt + 0.1, zt - 0.1, zf, 'metal', OCRE);
  }
  [yb + 0.1, 6.3, 8.6, yt - 0.08].forEach(function (y) {
    const z = zAt(y);
    caja(ax0, ax1, y - 0.05, y + 0.05, z - 0.1, z + 0.08, 'metal', OCRE);
  });
  // side framing
  [ax0 - 0.04, ax1 - 0.04].forEach(function (x) {
    for (let k = 0; k < 6; k++) {
      const z = 1.7 + k * 2.3;
      const top = z < zt ? yb + (z - zb) * (yt - yb) / (zt - zb) : yt;
      caja(x, x + 0.08, yb, top, z - 0.05, z + 0.05, 'metal', OCRE);
    }
    [6.3, 8.6, yt - 0.08].forEach(function (y) {
      caja(x, x + 0.08, y - 0.05, y + 0.05, zAt(y), zf, 'metal', OCRE);
    });
  });
  // sloping entrance canopy and its truss
  const c0 = ax0 + 0.9, c1 = ax1 - 0.5;
  cuad([c0, 4.0, -1.2], [c1, 4.0, -1.2], [c1, 4.9, 0.95], [c0, 4.9, 0.95], 'metal', 0x9aa1a5);
  caja(c0, c1, 3.88, 4.02, -1.28, -1.16, 'metal', 0x7d8284);
  for (let i = 0; i <= 8; i++) {
    const x = c0 + 0.05 + (c1 - c0 - 0.1) * i / 8;
    caja(x - 0.04, x + 0.04, 3.86, 3.95, -1.2, 0.65, 'metal', OCRE);
    cuad([x, 3.9, -1.2], [x, 3.9, 0.65], [x, 4.8, 0.8], [x, 4.0, -1.2], 'metal', OCRE);
  }
  [c0 + 0.2, c1 - 0.2].forEach(function (x) {
    caja(x - 0.08, x + 0.08, 0, 3.9, -0.9, -0.74, 'metal', MET);
  });

  // ---------- brick wing right of the atrium ----------
  bloque(ax1, 52.4, 0, 8.6, 4, 14, BR);
  ventana('frente', 50.3, 51.9, 0.3, 2.9, 4, {vidrio: GLD, marco: DARK, nx: 2});

  // ---------- main body behind ----------
  bloque(0.15, 30, 0, 8.9, 14, 39.9, BR2);
  bloque(30, 52.4, 0, 9.4, 14, 39.9, BR);
  // oblique right-hand corner
  cuad([52.4, 0, 29.9], [55.6, 0, 38.95], [55.6, 8.4, 38.95], [52.4, 8.4, 29.9], 'ladrillo', BR);
  cuad([52.4, 0, 39.9], [55.6, 0, 38.95], [55.6, 8.4, 38.95], [52.4, 8.4, 39.9], 'ladrillo', BR);
  cuad([52.4, 8.4, 29.9], [55.6, 8.4, 38.95], [55.6, 8.4, 39.9], [52.4, 8.4, 39.9], 'concreto', ROOF);

  bloque(0.15, 30, 0, 8.2, 39.9, 56.8, BR);
  bloque(30, 61.6, 0, 8.6, 39.9, 61.2, BR2);
  bloque(33.7, 61.6, 0, 8.2, 61.2, 75.9, BR);
  bloque(37, 58.4, 0, 7.6, 75.9, 85.5, BR2);

  // oblique rear-left wing following the lot
  const h = 7.6, P = [[0.15, 56.8], [15.7, 70.1], [24.1, 61.9], [30, 61.2]];
  for (let i = 0; i < 3; i++) {
    const a = P[i], b = P[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], h, b[1]], [a[0], h, a[1]], 'ladrillo', BR2);
  }
  cuad([0.15, h, 56.8], [15.7, h, 70.1], [24.1, h, 61.9], [24.1, h, 56.8], 'concreto', ROOF);
  cuad([24.1, h, 56.8], [24.1, h, 61.9], [30, h, 61.2], [30, h, 56.8], 'concreto', ROOF);

  // ---------- left side: office strips with pale bands ----------
  for (let i = 0; i < 9; i++) {
    const a = 15.2 + i * 4.5;
    ventana('izq', a, a + 3.5, 4.9, 6.7, 0.15, {vidrio: GLD, marco: 0xd8d5cc, nx: 3});
    ventana('izq', a, a + 3.5, 1.1, 2.9, 0.15, {vidrio: GLD, marco: 0xd8d5cc, nx: 3});
  }
  caja(0.07, 0.15, 6.85, 7.25, 14.8, 55.5, 'concreto', 0xd3cec3);
  caja(0.07, 0.15, 3.05, 3.4, 14.8, 55.5, 'concreto', 0xd3cec3);
  ventana('izq', 5.5, 10.5, 5.2, 7.2, 0.15, {vidrio: GLD, marco: 0xd8d5cc, nx: 4});

  // ---------- right side ----------
  for (let i = 0; i < 4; i++) {
    const a = 15.2 + i * 3.6;
    ventana('der', a, a + 2.4, 5.2, 7.2, 52.4, {vidrio: GLD, marco: DARK, nx: 2});
    ventana('der', a, a + 2.4, 0.8, 2.8, 52.4, {vidrio: GLD, marco: DARK, nx: 2});
  }
  for (let i = 0; i < 7; i++) {
    const a = 41.5 + i * 4.8;
    ventana('der', a, a + 2.8, 5, 6.8, 61.6, {vidrio: GLD, marco: DARK, nx: 2});
    ventana('der', a, a + 2.8, 1, 2.8, 61.6, {vidrio: GLD, marco: DARK, nx: 2});
  }

  // ---------- back ----------
  for (let i = 0; i < 5; i++) {
    const a = 38.4 + i * 4;
    ventana('fondo', a, a + 2.6, 4.6, 6.4, 85.5, {vidrio: GLD, marco: DARK, nx: 2});
  }
  caja(39, 43.5, 0, 3.4, 85.5, 85.6, 'metal', 0x777a7a);
  caja(46, 50.5, 0, 3.4, 85.5, 85.6, 'metal', 0x777a7a);
  caja(53, 54.2, 0, 2.3, 85.5, 85.6, 'metal', 0x55585a);

  // ---------- roof: skylights and plant ----------
  for (let i = 0; i < 4; i++) {
    const z = 18 + i * 5;
    caja(8, 22, 8.9, 9.3, z, z + 2.2, 'concreto', 0xa9a59b);
    techo(8.15, 21.85, z + 0.15, z + 2.05, 9.33, 'vidrio', GL);
  }
  for (let i = 0; i < 3; i++) {
    const x = 34 + i * 6;
    caja(x, x + 2.6, 9.4, 10.7, 22, 24.2, 'metal', 0xa7aaa9);
    caja(x, x + 2.2, 8.6, 9.9, 48, 50, 'metal', 0xa7aaa9);
    caja(x + 4, x + 6, 8.2, 9.3, 66, 68, 'metal', 0xa7aaa9);
  }
  caja(24, 28.5, 8.2, 10.6, 43, 48, 'ladrillo', BR2);
  techo(24, 28.5, 43, 48, 10.62, 'concreto', ROOF);
}
