export const medidas = { ancho: 12.2, fondo: 20.5, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e6, W2 = 0xd3d5d8, NAVY = 0x14223f, BLACK = 0x1b1c20, GREY = 0x8b8a88;
  const BLUE = 0x1f3f8f, YEL = 0xd9c63a;
  const FL = [0x3f8fe0, 0xb6e04a, 0xf07a3c, 0xc23a78, 0xf2914a, 0x4a86d8, 0xa8dc58, 0xe0457a];
  const GA = 4.9, GB = 3.4;   // gate planes, following the lot outline
  const HA = 7.5, HB = 6.2;   // house front walls behind the patios

  // flat disc facing the street
  const disco = (cx, cy, rx, ry, z, col) => {
    const P = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      P.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z]);
    }
    for (let i = 0; i < 12; i += 2) cuad([cx, cy, z], P[i], P[i + 1], P[(i + 2) % 12], 'liso', col);
  };

  // ---------- patio floors and low left wall ----------
  caja(0, 2.4, 0, 0.05, 0, GA, 'concreto', 0xaaa79f);
  caja(0, 5.2, 0, 0.06, GA, HA, 'concreto', 0x85807d);
  caja(5.2, 12.1, 0, 0.06, GB, HB, 'concreto', 0x85807d);
  caja(0, 0.24, 0, 0.85, 0.05, GA, 'concreto', 0x7b6b57);
  caja(0, 0.3, 0.85, 0.93, 0.02, GA, 'concreto', 0x91816b);

  // ---------- main volumes ----------
  caja(0, 5.2, 0, 3.0, HA, 18.5, 'liso', W);
  caja(5.2, 8.2, 0, 3.0, HB, 18.5, 'liso', W);
  caja(8.2, 12.1, 0, 3.0, HB, 20.5, 'liso', W);
  // patio side walls
  caja(0, 0.2, 0, 2.95, GA + 0.4, HA, 'liso', W);
  caja(5.0, 5.2, 0, 2.95, GA + 0.4, HB + 0.1, 'liso', W);
  caja(11.9, 12.1, 0, 2.7, GB + 0.4, HB, 'liso', W);

  // ---------- pillars ----------
  const pilar = (x0, x1, z, h) => {
    caja(x0, x1, 0.5, h, z, z + 0.45, 'liso', W);
    caja(x0, x1, 0, 0.5, z, z + 0.45, 'liso', BLACK);
    for (const y of [1.15, 1.8]) pano('frente', x0, x1, y, y + 0.015, z - 0.006, 'liso', 0xb9bbbd);
  };
  pilar(0, 0.5, GA, 2.7);
  pilar(3.95, 5.2, GA, 2.7);
  pilar(5.2, 5.45, GB, 2.65);
  pilar(8.0, 8.6, GB, 2.65);
  pilar(11.5, 12.1, GB, 2.65);
  caja(5.2, 5.4, 0, 2.95, GB + 0.45, GA + 0.45, 'liso', W);

  // ---------- gates of horizontal bars ----------
  const reja = (x0, x1, z, h) => {
    const m = (x0 + x1) / 2;
    caja(x0, x0 + 0.16, 0, h, z, z + 0.1, 'metal', NAVY);
    caja(x1 - 0.1, x1, 0, h, z, z + 0.1, 'metal', NAVY);
    caja(m - 0.06, m + 0.06, 0.04, h, z, z + 0.1, 'metal', NAVY);
    for (const y of [0.06, 1.42, h - 0.1]) caja(x0, x1, y, y + 0.09, z, z + 0.08, 'metal', NAVY);
    for (let y = 0.24; y < h - 0.14; y += 0.125) {
      if (Math.abs(y - 1.46) < 0.07) continue;
      caja(x0 + 0.1, x1 - 0.05, y, y + 0.028, z + 0.02, z + 0.05, 'metal', NAVY);
    }
  };
  // hanging bunting
  const banderines = (x0, x1, y, sag, z, n, off) => {
    const f = t => y - sag * 4 * t * (1 - t);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.12) / n, t1 = (i + 0.88) / n, tm = (t0 + t1) / 2;
      const a = x0 + (x1 - x0) * t0, b = x0 + (x1 - x0) * t1, c = (a + b) / 2;
      cuad([a, f(t0), z], [b, f(t1), z], [c + 0.012, f(tm) - 0.21, z], [c - 0.012, f(tm) - 0.21, z], 'liso', FL[(i + off) % 8]);
      const u0 = i / n, u1 = (i + 1) / n;
      const p = x0 + (x1 - x0) * u0, q = x0 + (x1 - x0) * u1;
      cuad([p, f(u0), z], [q, f(u1), z], [q, f(u1) + 0.014, z], [p, f(u0) + 0.014, z], 'liso', 0xe8e8e8);
    }
  };
  reja(0.5, 3.95, GA + 0.05, 2.6);
  banderines(0.55, 3.9, 2.0, 0.22, GA + 0.035, 10, 0);
  banderines(0.55, 3.9, 1.22, 0.62, GA + 0.035, 11, 2);
  reja(5.45, 8.0, GB + 0.05, 2.5);
  banderines(5.5, 7.95, 1.95, 0.2, GB + 0.035, 8, 3);
  banderines(5.5, 7.95, 1.2, 0.5, GB + 0.035, 8, 5);
  reja(8.6, 11.5, GB + 0.05, 2.5);
  banderines(8.65, 11.45, 1.95, 0.2, GB + 0.035, 9, 1);
  banderines(8.65, 11.45, 1.2, 0.5, GB + 0.035, 9, 4);

  // ---------- thin beam over the treedu gate ----------
  caja(0, 5.2, 2.7, 2.79, GA, GA + 0.5, 'liso', W);
  caja(0.4, 4.1, 2.6, 2.7, GA + 0.05, GA + 0.2, 'metal', BLACK);

  // ---------- fascia and slab of the right section ----------
  caja(5.2, 12.1, 2.65, 3.5, GB, GB + 0.2, 'liso', W);
  caja(5.2, 12.1, 2.8, 2.95, GB + 0.2, HB, 'concreto', W2);
  caja(5.2, 12.1, 2.55, 2.65, GB, GB + 0.14, 'metal', BLACK);
  caja(5.2, 12.1, 3.5, 3.55, GB, GB + 0.25, 'liso', W2);

  // ---------- parapet with the treedu sign ----------
  caja(0, 5.2, 3.0, 3.82, HA, HA + 0.2, 'liso', W);
  caja(0, 5.2, 3.82, 3.87, HA - 0.03, HA + 0.23, 'liso', W2);
  caja(0.45, 3.05, 2.9, 3.8, HA - 0.06, HA, 'liso', BLUE);
  const zs = HA - 0.07;
  disco(1.55, 3.64, 0.34, 0.13, zs, YEL);
  disco(1.95, 3.66, 0.36, 0.12, zs, YEL);
  disco(1.7, 3.54, 0.22, 0.12, zs, YEL);
  // curved trunk and branches
  let px = 2.05, py = 3.7;
  for (let i = 1; i <= 7; i++) {
    const a = i / 7 * Math.PI / 2;
    const x = 2.05 + 0.9 * Math.sin(a), y = 2.93 + 0.77 * Math.cos(a);
    cuad([px, py - 0.06, zs], [x - 0.06, y - 0.03, zs], [x + 0.06, y + 0.03, zs], [px, py + 0.06, zs], 'liso', YEL);
    px = x; py = y;
  }
  cuad([2.55, 3.55, zs], [2.62, 3.5, zs], [3.0, 3.74, zs], [2.95, 3.78, zs], 'liso', YEL);
  cuad([2.75, 3.38, zs], [2.8, 3.32, zs], [3.03, 3.5, zs], [3.03, 3.57, zs], 'liso', YEL);
  pano('frente', 2.5, 2.52, 3.2, 3.6, zs, 'liso', YEL);
  disco(2.51, 3.13, 0.13, 0.12, zs, YEL);
  disco(2.51, 3.13, 0.06, 0.055, zs - 0.006, BLUE);
  aviso('frente', 0.52, 1.9, 2.98, 3.38, zs - 0.004, 'treedu', {fondo: BLUE, tinta: YEL});

  // ---------- Kids sign: doll and red lettering ----------
  const zk = GB - 0.05;
  caja(5.72, 6.1, 2.88, 3.13, zk, GB, 'liso', 0x2f62b8);
  caja(5.82, 6.0, 2.88, 3.12, zk - 0.02, GB, 'liso', 0x3f9a4a);
  caja(5.6, 5.73, 2.93, 3.03, zk, GB, 'liso', 0xd9a07c);
  caja(6.09, 6.22, 2.93, 3.03, zk, GB, 'liso', 0xd9a07c);
  caja(5.74, 5.89, 2.74, 2.88, zk, GB, 'liso', 0x26345e);
  caja(5.93, 6.08, 2.74, 2.88, zk, GB, 'liso', 0x26345e);
  disco(5.91, 3.29, 0.2, 0.17, zk, 0x23201f);
  disco(5.91, 3.23, 0.15, 0.12, zk - 0.012, 0xe0ab88);
  pano('frente', 5.84, 5.87, 3.23, 3.26, zk - 0.02, 'liso', BLACK);
  pano('frente', 5.95, 5.98, 3.23, 3.26, zk - 0.02, 'liso', BLACK);
  aviso('frente', 6.4, 10.2, 2.78, 3.36, GB - 0.015, 'Kids Academy', {fondo: W, tinta: 0xc8323c});

  // ---------- house number and splash logo ----------
  aviso('frente', 4.12, 4.62, 2.05, 2.24, GA - 0.02, 'CALLE 108 48-65', {fondo: 0x24406f, tinta: 0xffffff});
  const sx = 4.8, sy = 1.68, zz = GA - 0.015;
  disco(sx, sy, 0.07, 0.07, zz, 0xa8264a);
  for (let i = 0; i < 7; i++) {
    const a = i * Math.PI * 2 / 7;
    disco(sx + 0.09 * Math.cos(a), sy + 0.09 * Math.sin(a), 0.03, 0.03, zz - 0.004, i % 2 ? 0x7b2350 : 0xc23044);
  }

  // ---------- house front behind the treedu patio ----------
  caja(0.35, 2.75, 0.06, 2.5, HA - 0.06, HA, 'metal', 0xdadcdf);
  for (let x = 0.5; x < 2.7; x += 0.15) pano('frente', x, x + 0.02, 0.1, 2.45, HA - 0.067, 'liso', 0xa9adb2);
  ventana('frente', 2.95, 3.85, 0.1, 2.35, HA, {vidrio: 0x2a3138, marco: BLACK, nx: 2, ny: 3});
  ventana('frente', 4.0, 4.9, 0.95, 2.35, HA, {vidrio: 0x37424c, marco: NAVY, nx: 2, ny: 2});

  // ---------- house front behind the right gates ----------
  ventana('frente', 5.6, 7.6, 0.75, 2.4, HB, {vidrio: 0x3a4650, marco: NAVY, nx: 4, ny: 2});
  ventana('frente', 8.0, 9.1, 0.08, 2.4, HB, {vidrio: 0x2a3138, marco: BLACK, nx: 2, ny: 3});
  ventana('frente', 9.5, 11.6, 0.75, 2.4, HB, {vidrio: 0x3a4650, marco: NAVY, nx: 4, ny: 2});

  // ---------- pitched tile roofs ----------
  const tejado = (x0, x1, z0, zr, z1, ye, yr, c1, c2) => {
    const n = Math.round((x1 - x0) / 0.2), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const c = i % 2 ? c1 : c2, a = x0 + i * d;
      inclinado(a, a + d, ye, z0, yr, zr, 'liso', c);
      inclinado(a, a + d, yr, zr, ye, z1, 'liso', c);
    }
    for (const x of [x0, x1]) {
      cuad([x, 3.0, z0], [x, 3.0, z1], [x, ye, z1], [x, ye, z0], 'liso', W2);
      cuad([x, ye, z0], [x, ye, z1], [x, yr, zr + 0.01], [x, yr, zr - 0.01], 'liso', W2);
    }
    pano('frente', x0, x1, 2.95, ye, z0, 'liso', W2);
    pano('fondo', x0, x1, 2.95, ye, z1, 'liso', W2);
    caja(x0, x1, yr - 0.06, yr + 0.06, zr - 0.1, zr + 0.1, 'liso', c1);
  };
  tejado(0, 5.2, HA + 0.2, 12.5, 18.5, 3.15, 4.2, 0x77706a, 0x8c847c);
  tejado(5.2, 8.2, HB, 12.5, 18.5, 3.1, 4.2, 0x77706a, 0x8c847c);
  tejado(8.2, 12.1, HB, 13.0, 20.5, 3.1, 4.45, 0xa8623f, 0xbd7a55);

  // ---------- black water tank on its stand ----------
  const tx = 2.05, tz = 10.2;
  caja(tx - 0.5, tx + 0.5, 3.3, 4.1, tz - 0.45, tz + 0.45, 'concreto', GREY);
  caja(tx - 0.6, tx + 0.6, 4.1, 4.17, tz - 0.5, tz + 0.5, 'metal', 0x3a3a3c);
  const anillo = (y0, r0, y1, r1, col) => {
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([tx + r0 * Math.cos(a), y0, tz + r0 * Math.sin(a)], [tx + r0 * Math.cos(b), y0, tz + r0 * Math.sin(b)],
        [tx + r1 * Math.cos(b), y1, tz + r1 * Math.sin(b)], [tx + r1 * Math.cos(a), y1, tz + r1 * Math.sin(a)], 'liso', col);
    }
  };
  anillo(4.17, 0.34, 4.8, 0.43, 0x202124);
  anillo(4.8, 0.46, 4.87, 0.46, 0x2b2c30);
  anillo(4.87, 0.46, 4.98, 0.15, 0x26272a);
  anillo(4.98, 0.15, 5.0, 0.01, 0x26272a);
  for (const s of [-1, 1]) {
    const x = tx + s * 0.57;
    caja(x - 0.02, x + 0.02, 4.17, 4.85, tz - 0.47, tz - 0.43, 'metal', 0x4a4038);
  }
  baranda('frente', tx - 0.57, tx + 0.57, 4.17, tz - 0.45, {alto: 0.3, color: 0x4a4038, cada: 0.3});

  // ---------- TV antenna ----------
  const ax = 4.1, az = 11.5;
  caja(ax - 0.02, ax + 0.02, 3.8, 5.65, az - 0.02, az + 0.02, 'metal', 0x6d6f72);
  caja(ax - 0.75, ax + 0.75, 5.5, 5.53, az - 0.015, az + 0.015, 'metal', 0x6d6f72);
  for (let i = 0; i < 7; i++) {
    const x = ax - 0.7 + i * 0.23;
    caja(x - 0.01, x + 0.01, 5.505, 5.525, az - 0.3, az + 0.3, 'metal', 0x6d6f72);
  }

  // ---------- back facade ----------
  ventana('fondo', 0.8, 2.4, 1.0, 2.3, 18.5, {vidrio: 0x3a4650, marco: 0xd0d2d4, nx: 2});
  ventana('fondo', 3.2, 4.1, 0.05, 2.2, 18.5, {vidrio: 0x2f383f, marco: 0x55585c, ny: 2});
  ventana('fondo', 5.4, 7.4, 1.0, 2.3, 18.5, {vidrio: 0x3a4650, marco: 0xd0d2d4, nx: 3});
  ventana('fondo', 9.0, 11.2, 1.0, 2.3, 20.5 - 0.07, {vidrio: 0x3a4650, marco: 0xd0d2d4, nx: 3, saliente: 0.06});

  // ---------- party walls: weathered base bands ----------
  pano('izq', HA, 18.5, 0, 0.4, -0.005, 'concreto', 0xb5b3ae);
  pano('der', HB, 20.5, 0, 0.4, 12.106, 'concreto', 0xb5b3ae);
}
