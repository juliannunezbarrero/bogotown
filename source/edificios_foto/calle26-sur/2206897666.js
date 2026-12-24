export const medidas = { ancho: 62.8, fondo: 80.3, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x1c59c8, AZ2 = 0x174ba9, AZ3 = 0x123c8a, AM = 0xf0b81c;
  const GR = 0xb9bab4, OSC = 0x27323a, ROOF = 0x8b8f92, MARCO = 0xa9adb0;

  // Horizontal staggered tubes held by posts fixed to the wall (wall at zw)
  function lamas(x0, x1, y0, y1, zw, filas, sem) {
    const zf = zw - 0.42, zp = zw - 0.3;
    const n = Math.max(1, Math.round((x1 - x0) / 1.7));
    const paso = (x1 - x0 - 0.3) / n;
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.15 + i * paso;
      caja(x - 0.03, x + 0.03, y0, y1, zp, zw, 'metal', 0x7d8488);
    }
    const dy = (y1 - y0) / filas;
    for (let r = 0; r < filas; r++) {
      const y = y0 + (r + 0.5) * dy;
      const k = (r * 5 + sem) % 7;
      const largo = x1 - x0;
      if (largo < 4) {
        caja(x0, x1, y - 0.055, y + 0.055, zf, zp, 'metal', GR);
        continue;
      }
      const corte = x0 + largo * (0.3 + 0.06 * k);
      const ini = x0 + ((r * 3 + sem) % 4) * 0.22;
      const fin = x1 - ((r * 2 + sem) % 3) * 0.25;
      const hueco = (r % 3 === 1) ? 0.9 : 0.08;
      caja(ini, corte, y - 0.055, y + 0.055, zf, zp, 'metal', GR);
      caja(corte + hueco, fin, y - 0.055, y + 0.055, zf, zp, 'metal', (r % 2) ? 0xc6c7c1 : GR);
    }
  }
  // Facade panel joints
  function juntas(x0, x1, y0, y1, p, nx, ny) {
    for (let i = 1; i < nx; i++) {
      const x = x0 + (x1 - x0) * i / nx;
      pano('frente', x - 0.018, x + 0.018, y0, y1, p - 0.012, 'liso', AZ2);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      pano('frente', x0, x1, y - 0.018, y + 0.018, p - 0.012, 'liso', AZ2);
    }
  }

  // ===== LEFT FRONT SECTION (CENTRO corona) =====
  const zL = 5.4, wL = 6.0;
  caja(7.3, 27.5, 0, 6.7, wL, 9.5, 'liso', AZ);
  caja(7.3, 27.5, 6.7, 12.4, zL, 9.5, 'liso', AZ);
  cuad([7.3, 6.7, zL], [27.5, 6.7, zL], [27.5, 6.7, wL], [7.3, 6.7, wL], 'liso', AZ2);
  caja(7.3, 27.5, 12.4, 12.52, zL - 0.07, 9.5, 'metal', AZ3);
  juntas(7.3, 27.5, 6.8, 12.4, zL, 15, 3);
  aviso('frente', 8.8, 16.1, 8.1, 9.9, zL - 0.03, 'CENTRO', {fondo: AZ, tinta: 0xf2b632});
  aviso('frente', 16.4, 25.7, 8.1, 9.9, zL - 0.03, 'corona', {fondo: AZ, tinta: 0xf2f4f6});
  caja(7.3, 8.3, 0, 6.7, zL, wL, 'liso', AZ);
  caja(13.6, 15.6, 0, 6.7, zL, wL, 'liso', AZ);
  ventana('frente', 11.2, 13.3, 3.9, 6.2, wL, {vidrio: OSC, marco: MARCO, nx: 2});
  lamas(11.0, 13.5, 3.7, 6.4, wL, 10, 1);
  caja(16.3, 27.5, 6.58, 6.72, zL - 0.1, wL, 'metal', 0xc9cbc8);
  for (let i = 0; i < 4; i++) {
    const x = 16.9 + i * 2.7;
    ventana('frente', x, x + 1.9, 4.0, 6.15, wL, {vidrio: OSC, marco: MARCO, nx: 2});
  }
  lamas(16.4, 27.4, 3.7, 6.4, wL, 11, 2);
  ventana('frente', 18.2, 21.7, 0.3, 2.9, wL, {vidrio: 0x3c5158, marco: 0x59636a, nx: 3});
  ventana('frente', 25.0, 27.0, 0.05, 2.9, wL, {vidrio: OSC, marco: 0x59636a, nx: 2});
  ventana('frente', 9.0, 12.8, 0.3, 2.7, wL, {vidrio: OSC, marco: 0x59636a, nx: 3});
  caja(8.3, 13.6, 2.95, 3.2, zL + 0.02, wL, 'liso', AZ2);

  // ===== ENTRANCE TOWER, yellow base =====
  const zE = 3.85;
  caja(27.5, 29.0, 0, 5.9, zE, 9.5, 'liso', AM);
  caja(32.4, 34.0, 0, 5.9, zE, 9.5, 'liso', AM);
  caja(29.0, 32.4, 3.2, 5.9, zE, 9.5, 'liso', AM);
  caja(29.0, 32.4, 0, 3.2, 5.2, 9.5, 'liso', 0x5b4a22);
  cuad([29.0, 3.2, zE], [32.4, 3.2, zE], [32.4, 3.2, 5.2], [29.0, 3.2, 5.2], 'liso', 0xc89a1a);
  ventana('frente', 29.05, 32.35, 0.05, 3.1, 5.2, {vidrio: 0x33434a, marco: 0x2b2f33, nx: 4, ny: 2});
  caja(27.5, 34.0, 5.9, 13.2, zE, 9.5, 'liso', AZ);
  caja(27.45, 34.06, 13.2, 13.33, zE - 0.07, 9.5, 'metal', AZ3);
  juntas(27.5, 34.0, 5.9, 13.2, zE, 4, 4);
  pano('frente', 27.5, 34, 4.53, 4.56, zE - 0.012, 'liso', 0xcf9d18);

  // ===== RIGHT FRONT SECTION =====
  const zR = 4.4, wR = 5.0;
  caja(34.0, 44.9, 0, 6.7, wR, 9.5, 'liso', AZ);
  caja(34.0, 44.9, 6.7, 12.5, zR, 9.5, 'liso', AZ);
  cuad([34, 6.7, zR], [44.9, 6.7, zR], [44.9, 6.7, wR], [34, 6.7, wR], 'liso', AZ2);
  caja(34.0, 44.9, 12.5, 12.62, zR - 0.07, 9.5, 'metal', AZ3);
  juntas(34.0, 44.9, 6.8, 12.5, zR, 8, 3);
  caja(34.0, 44.7, 6.58, 6.72, zR - 0.12, wR, 'metal', 0xc9cbc8);
  const vr = [[34.3, 36.0], [37.1, 38.9], [39.6, 41.6], [42.5, 43.6]];
  for (const v of vr) ventana('frente', v[0], v[1], 4.0, 6.15, wR, {vidrio: OSC, marco: MARCO, nx: 2});
  lamas(34.1, 44.6, 3.7, 6.4, wR, 11, 4);
  ventana('frente', 34.3, 39.2, 0.15, 2.85, wR, {vidrio: 0x2f4148, marco: 0x4c565c, nx: 4});
  ventana('frente', 40.4, 44.6, 0.3, 2.85, wR, {vidrio: 0x47605f, marco: 0x4c565c, nx: 3});
  caja(39.4, 40.2, 0, 3.3, zR + 0.1, wR, 'liso', AZ);

  // ===== BANNER TOWER with recessed niche =====
  const zT = 1.1, zN = 1.7;
  caja(44.9, 50.7, 0, 12.9, zN, 10.5, 'liso', AZ);
  caja(44.9, 46.1, 0, 12.9, zT, zN, 'liso', AZ);
  caja(49.9, 50.7, 0, 12.9, zT, zN, 'liso', AZ);
  caja(46.1, 49.9, 0, 1.1, zT, zN, 'liso', AZ);
  caja(46.1, 49.9, 11.9, 12.9, zT, zN, 'liso', AZ);
  cuad([46.1, 11.9, zT], [49.9, 11.9, zT], [49.9, 11.9, zN], [46.1, 11.9, zN], 'liso', AZ3);
  pano('frente', 46.1, 49.9, 1.1, 11.9, zN - 0.015, 'liso', AZ2);
  caja(44.9, 50.76, 12.9, 13.02, zT - 0.07, 10.5, 'metal', AZ3);
  for (const y of [3.3, 6.5, 9.7]) {
    pano('frente', 44.9, 46.1, y, y + 0.035, zT - 0.012, 'liso', AZ2);
    pano('frente', 49.9, 50.7, y, y + 0.035, zT - 0.012, 'liso', AZ2);
  }
  // banner
  const b0 = 46.5, b1 = 49.45, zB = 1.2;
  caja(b0, b1, 1.8, 11.7, zB, zN, 'liso', 0x7a2c52);
  const p1 = zB - 0.02, p2 = zB - 0.04, p3 = zB - 0.06;
  aviso('frente', 47.2, 48.7, 10.25, 10.7, p1, 'DE LA', {fondo: 0xf3f3f5, tinta: 0x2458b8});
  aviso('frente', 47.0, 49.0, 9.77, 10.22, p1, 'MANO DE', {fondo: 0xf3f3f5, tinta: 0x2458b8});
  aviso('frente', 46.75, 49.15, 9.29, 9.74, p1, 'EXPERTOS,', {fondo: 0xf3f3f5, tinta: 0x2458b8});
  aviso('frente', 46.65, 49.3, 8.8, 9.25, p1, 'REMODELAR', {fondo: 0x7a2c52, tinta: 0xffffff});
  aviso('frente', 46.65, 49.3, 8.33, 8.78, p1, 'ES MÁS FÁCIL', {fondo: 0x7a2c52, tinta: 0xffffff});
  pano('frente', b0, b1, 4.6, 7.4, p1, 'liso', 0xa7bdb9);
  pano('frente', b0, b1, 2.55, 4.6, p1, 'liso', 0x8b8d8b);
  for (let i = 1; i < 8; i++) {
    const x = b0 + (b1 - b0) * i / 8;
    pano('frente', x - 0.01, x + 0.01, 4.6, 7.4, p1 - 0.008, 'liso', 0x8fa7a3);
  }
  // round mirror
  const cx = 47.95, cy = 6.0, rr = 0.78;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, c = (i + 1) * Math.PI / 6;
    cuad([cx + rr * Math.cos(a), cy + rr * Math.sin(a), p2], [cx + rr * Math.cos(c), cy + rr * Math.sin(c), p2],
      [cx + rr * Math.cos(c), cy - rr * Math.sin(c), p2], [cx + rr * Math.cos(a), cy - rr * Math.sin(a), p2], 'liso', 0xc3c8c7);
  }
  pano('frente', 47.7, 48.25, 6.05, 6.3, p3, 'liso', 0x3b3a39);
  pano('frente', 47.95, 48.35, 5.45, 5.85, p3, 'liso', 0x4b4641);
  pano('frente', 47.6, 48.5, 4.5, 4.8, p2, 'liso', 0x9b8778);
  pano('frente', 47.65, 48.75, 2.95, 4.25, p2, 'liso', 0xb7a591);
  pano('frente', 47.65, 48.75, 3.58, 3.62, p3, 'liso', 0x7d6c5c);
  aviso('frente', b0, b1, 1.8, 2.55, p1, 'centro corona', {fondo: 0x1d62cf, tinta: 0xffffff});
  // roof antennas
  caja(49.3, 49.36, 13.0, 14.6, 3, 3.06, 'metal', 0x54585c);
  caja(49.2, 49.46, 13.0, 13.4, 2.95, 3.12, 'metal', 0x54585c);
  caja(47.4, 47.7, 13.0, 13.3, 3, 3.3, 'metal', 0x44484c);

  // ===== RIGHT WING with terrace =====
  const zW = 1.75, wW = 2.25, xD = 62.5;
  caja(50.7, xD, 0, 3.3, zW, 26.3, 'liso', AZ);
  caja(50.7, xD, 3.3, 5.95, wW, 26.3, 'liso', AZ);
  caja(50.7, xD, 5.95, 6.9, zW, 26.3, 'liso', AZ);
  caja(xD - 0.25, xD, 3.3, 5.95, zW, wW, 'liso', AZ);
  cuad([50.7, 5.95, zW], [xD, 5.95, zW], [xD, 5.95, wW], [50.7, 5.95, wW], 'liso', AZ2);
  caja(50.7, xD, 3.22, 3.36, zW - 0.13, wW, 'metal', 0xc3c6c5);
  for (let i = 0; i < 5; i++) {
    const x = 50.95 + i * 2.28;
    ventana('frente', x, x + 1.95, 3.75, 5.8, wW, {vidrio: OSC, marco: MARCO, nx: 2});
  }
  lamas(50.8, xD - 0.3, 3.55, 5.85, wW, 11, 3);
  // roller shutter
  caja(56.6, 59.9, 0.05, 2.95, zW - 0.05, zW, 'metal', 0x4d6b70);
  for (let i = 1; i < 10; i++) pano('frente', 56.65, 59.85, 0.05 + i * 0.29, 0.08 + i * 0.29, zW - 0.062, 'metal', 0x3b565c);
  techo(50.7, xD, zW, 26.3, 6.92, 'concreto', 0x8f9294);
  baranda('frente', 50.75, xD - 0.05, 6.9, zW + 0.1, {alto: 0.95, color: 0xb4bcc2, cada: 1.3});
  baranda('der', zW + 0.1, 20, 6.9, xD - 0.1, {alto: 0.95, color: 0xb4bcc2, cada: 1.6});
  // set-back upper storey
  const zP = 4.8;
  caja(50.7, 59.3, 6.9, 9.95, zP, 20, 'liso', AZ);
  caja(50.7, 59.6, 9.95, 10.1, zP - 0.3, 20.1, 'metal', AZ3);
  caja(59.3, 60.9, 6.9, 9.3, zP + 0.5, 18, 'liso', AZ);
  caja(59.3, 61.1, 9.3, 9.43, zP + 0.25, 18.1, 'metal', AZ3);
  ventana('frente', 51.7, 52.8, 7.4, 8.85, zP, {vidrio: 0x39474a, marco: 0xc2c3bd, ny: 2});
  ventana('frente', 53.9, 56.2, 7.3, 9.05, zP, {vidrio: 0x9aa5a9, marco: 0xb7bab8, nx: 2});
  caja(56.55, 56.67, 6.9, 9.95, zP - 0.1, zP, 'liso', AZ2);
  pano('frente', 59.6, 60.6, 6.95, 8.95, zP + 0.48, 'liso', AZ2);
  caja(54.9, 55.1, 9.5, 9.7, zP - 0.15, zP, 'metal', 0x6d7275);
  for (let i = 0; i < 3; i++) ventana('der', 7 + i * 3.5, 8.8 + i * 3.5, 7.5, 8.8, 60.9, {vidrio: OSC, marco: MARCO, nx: 2});

  // ===== OFFICE VOLUME behind the facade =====
  const H = 9.8;
  caja(7.3, 50.7, 0, H, 9.5, 12.9, 'liso', AZ);
  caja(2.6, 50.7, 0, H, 12.9, 26.3, 'liso', AZ);
  const q = [[7.3, 8.0], [6.35, 8.15], [3.2, 10.4], [2.6, 12.9]];
  for (let i = 0; i < 3; i++) {
    const a = q[i], b = q[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], H, b[1]], [a[0], H, a[1]], 'liso', AZ);
  }
  cuad([7.3, H, 8.0], [6.35, H, 8.15], [3.2, H, 10.4], [7.3, H, 10.4], 'concreto', ROOF);
  cuad([7.3, H, 10.4], [3.2, H, 10.4], [2.6, H, 12.9], [7.3, H, 12.9], 'concreto', ROOF);
  techo(2.8, 50.6, 12.9, 26.1, H + 0.02, 'concreto', ROOF);
  // vertical fins with slot windows on the left side
  const m = 13.0 / 6;
  for (let i = 0; i <= 6; i++) {
    const z = 13.0 + i * m;
    const z1 = Math.min(z + 1.2, 26.25);
    caja(2.08, 2.6, 3.7, H + 0.12, z, z1, 'liso', AZ);
    if (i < 6) {
      ventana('izq', z + 1.23, z + m - 0.03, 6.7, 9.3, 2.6, {vidrio: OSC, marco: 0xc4c8ca, ny: 3});
      ventana('izq', z + 1.23, z + m - 0.03, 3.9, 6.2, 2.6, {vidrio: OSC, marco: 0xc4c8ca, ny: 2});
    }
  }
  // rooftop equipment
  for (let i = 0; i < 4; i++) {
    caja(14 + i * 8, 16.2 + i * 8, H, H + 1.1, 17, 18.8, 'metal', 0xaeb3b5);
  }

  // ===== REAR WAREHOUSE: oblique back wall, three gabled bays =====
  const E = 8.2, C = 9.5, W = 62.35, z0 = 26.3;
  const zb = (x) => 80.0 - 21.5 * x / 62.4;
  const X0 = 0.12;
  cuad([X0, 0, z0], [X0, 0, zb(X0)], [X0, E, zb(X0)], [X0, E, z0], 'liso', AZ);
  cuad([W, 0, z0], [W, 0, zb(W)], [W, E, zb(W)], [W, E, z0], 'liso', AZ);
  const an = (W - X0) / 3;
  for (let i = 0; i < 3; i++) {
    const a = X0 + i * an, c = a + an / 2, b = a + an;
    cuad([a, E, z0], [c, C, z0], [c, C, zb(c)], [a, E, zb(a)], 'metal', 0x9a9fa2);
    cuad([c, C, z0], [b, E, z0], [b, E, zb(b)], [c, C, zb(c)], 'metal', 0x8f9497);
    cuad([a, 0, zb(a)], [c, 0, zb(c)], [c, C, zb(c)], [a, E, zb(a)], 'liso', AZ);
    cuad([c, 0, zb(c)], [b, 0, zb(b)], [b, E, zb(b)], [c, C, zb(c)], 'liso', AZ);
    cuad([a, 0, z0], [c, 0, z0], [c, C, z0], [a, E, z0], 'liso', AZ);
    cuad([c, 0, z0], [b, 0, z0], [b, E, z0], [c, C, z0], 'liso', AZ);
    // skylight strips
    for (let k = 0; k < 4; k++) {
      const zs = 30 + k * 7;
      const xa = a + 2, xb = c - 1.5;
      const ya = E + (C - E) * (xa - a) / (an / 2) + 0.04;
      const yb = E + (C - E) * (xb - a) / (an / 2) + 0.04;
      cuad([xa, ya, zs], [xb, yb, zs], [xb, yb, zs + 1.2], [xa, ya, zs + 1.2], 'liso', 0xcfd8d8);
    }
    // loading door on the oblique rear wall
    const da = c - 2.2, db = c + 2.2;
    cuad([da, 0, zb(da) + 0.05], [db, 0, zb(db) + 0.05], [db, 4.2, zb(db) + 0.05], [da, 4.2, zb(da) + 0.05], 'metal', 0x7c868c);
    for (let k = 1; k < 7; k++) {
      cuad([da, k * 0.6, zb(da) + 0.07], [db, k * 0.6, zb(db) + 0.07], [db, k * 0.6 + 0.05, zb(db) + 0.07], [da, k * 0.6 + 0.05, zb(da) + 0.07], 'metal', 0x5f696f);
    }
  }
  // eaves, downpipes and small high windows on the left wall
  caja(0.03, 0.3, E - 0.12, E + 0.08, z0, 79.8, 'metal', AZ3);
  for (let i = 0; i < 9; i++) {
    const z = 28.5 + i * 6;
    caja(0.02, 0.12, 0, E - 0.1, z, z + 0.13, 'liso', AZ2);
    if (i < 8) {
      ventana('izq', z + 1.5, z + 2.7, 5.9, 7.2, X0, {vidrio: 0x2b343a, marco: AZ3, nx: 2, saliente: 0.05});
      if (i % 2 === 0) ventana('izq', z + 3.3, z + 4.5, 5.9, 7.2, X0, {vidrio: 0x2b343a, marco: AZ3, nx: 2, saliente: 0.05});
    }
  }
  caja(0.05, 0.12, 0, 3.6, 45.2, 49.0, 'metal', 0x7c868c);
  // right party wall: ribs only
  for (let i = 0; i < 5; i++) {
    const z = 29 + i * 6.8;
    caja(W - 0.1, W + 0.05, 0, E, z, z + 0.35, 'liso', AZ2);
  }
}
