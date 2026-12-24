export const medidas = { ancho: 28.7, fondo: 13.1, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa99f8d, BEIGE2 = 0xb5ab98, CREMA = 0xbba985, BLANCO = 0xd6d4cc;
  const VID = 0x2c343a, VID2 = 0x20262a, NEGRO = 0x1d1f20, VERDE = 0x17402c;
  const AZUL = 0x1f5fae, NAVY = 0x14233f, PLATA = 0xa3a6a8, PLATA2 = 0x85898c;
  const ZB = 13.0, ZC = 1.0;

  // ---- helpers ----
  // stepped front volume: vertical faces along a plan polyline, capped back to zb
  const prisma = (pts, y0, y1, zb, mat, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [b[0], y1, zb], [a[0], y1, zb], mat, col);
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y0, zb], [a[0], y0, zb], mat, col);
    }
  };
  // rectangle on an oblique plan segment, t0..t1 along it, offset outwards
  const enSeg = (a, b, t0, t1, y0, y1, off, mat, col) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const p = [a[0] + dx * t0 + nx, a[1] + dz * t0 + nz];
    const q = [a[0] + dx * t1 + nx, a[1] + dz * t1 + nz];
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  };
  const mirador = (pts, div, y0, y1) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const L = Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
      enSeg(a, b, 0, 1, y0, y1, 0, 'vidrio', VID);
      const w = 0.05 / L;
      for (let k = 0; k <= div[i]; k++) {
        const t = Math.min(1 - w, Math.max(0, k / div[i] - w / 2));
        enSeg(a, b, t, t + w, y0, y1, 0.035, 'metal', NEGRO);
      }
      enSeg(a, b, 0, 1, y0, y0 + 0.07, 0.03, 'metal', NEGRO);
      enSeg(a, b, 0, 1, y1 - 0.07, y1, 0.03, 'metal', NEGRO);
    }
  };
  const arco = (cx, cy, r0, r1, g0, g1, n, z, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * Math.PI / 180;
      const b = (g0 + (g1 - g0) * (i + 1) / n) * Math.PI / 180;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], mat, col);
    }
  };
  const disco = (cx, cy, rx, ry, z, col) => {
    const P = k => [cx + rx * Math.cos(k * Math.PI / 6), cy + ry * Math.sin(k * Math.PI / 6), z];
    for (let k = 0; k < 12; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', col);
  };

  // ================= BEIGE BUILDING: core =================
  caja(0, 9.5, 0, 6.75, ZC, ZB, 'liso', BLANCO);
  caja(9.5, 13, 0, 6.75, ZC, ZB, 'concreto', CREMA);
  caja(13, 23, 0, 3.4, ZC, ZB, 'liso', BLANCO);
  caja(13, 23, 3.4, 6.75, ZC, ZB, 'concreto', BEIGE);
  caja(0, 23, 6.75, 10.8, ZC, ZB, 'concreto', BEIGE);

  // stepped top-floor facade and parapet
  const W = [[0, 0], [13, 0], [14.6, 0.55], [17.4, 0.55], [18, 0.95], [23, 0.95]];
  prisma(W, 6.75, 11.4, 1.2, 'concreto', BEIGE);
  pano('izq', 0, 1.2, 6.75, 11.4, 0, 'concreto', BEIGE);
  pano('der', 0.95, 1.2, 6.75, 11.4, 23, 'concreto', BEIGE);
  pano('fondo', 0, 23, 10.8, 11.4, 1.2, 'concreto', BEIGE);
  caja(0, 0.2, 10.8, 11.4, 1.2, ZB, 'concreto', BEIGE);
  caja(22.8, 23, 10.8, 11.4, 1.2, ZB, 'concreto', BEIGE);
  caja(0.2, 22.8, 10.8, 11.4, ZB - 0.2, ZB, 'concreto', BEIGE);
  techo(0.2, 22.8, 1.2, ZB - 0.2, 10.82, 'concreto', 0x77736b);

  // roof: stair head and unfinished steel by the front
  caja(8, 11, 10.8, 12.1, 7.5, 11, 'concreto', BEIGE);
  caja(16.7, 18.1, 10.8, 11.6, 1.4, 2.4, 'concreto', 0x6a665f);
  for (let i = 0; i < 4; i++) caja(16.9 + i * 0.3, 16.93 + i * 0.3, 11.6, 12.3, 1.7, 1.73, 'metal', 0x4a4038);

  // ---- top floor bay windows ----
  const S1 = [[0.45, 0], [1.2, -0.95], [7.0, -0.95], [7.85, 0]];
  const G1 = [[0.7, 0], [1.3, -0.8], [6.9, -0.8], [7.6, 0]];
  const S2 = [[9.3, 0], [10.05, -0.95], [13.1, -0.95], [14.1, -0.4], [17.35, -0.4], [18.05, 0], [20.7, 0], [21.7, 0.95]];
  const G2 = [[9.6, 0], [10.2, -0.8], [13.0, -0.8], [14.0, -0.25], [17.3, -0.25], [18.0, 0.15], [20.6, 0.15], [21.5, 0.95]];
  for (const S of [S1, S2]) {
    prisma(S, 6.75, 7.45, 1.05, 'concreto', BEIGE2);
    prisma(S, 9.9, 10.5, 1.05, 'concreto', BEIGE2);
  }
  mirador(G1, [2, 4, 2], 7.45, 9.9);
  mirador(G2, [2, 2, 1, 2, 1, 2, 2], 7.45, 9.9);

  // spotlight arms
  for (const q of [[4.2, 0], [10.6, 0], [13.6, 0.2], [15.2, 0.55], [19.4, 0.95]]) {
    caja(q[0], q[0] + 0.05, 10.75, 10.8, q[1] - 1.1, q[1] + 0.02, 'metal', 0x6d6a64);
    caja(q[0] - 0.09, q[0] + 0.14, 10.66, 10.8, q[1] - 1.25, q[1] - 1.08, 'metal', 0x55534f);
  }

  // panel joints on the plain wall
  const J = 0x857c6d;
  pano('frente', 21.72, 23, 7.08, 7.11, 0.935, 'liso', J);
  pano('frente', 21.72, 23, 9.9, 9.93, 0.935, 'liso', J);
  pano('frente', 21.75, 21.78, 4.3, 11.4, 0.935, 'liso', J);
  pano('frente', 7.9, 9.3, 9.9, 9.93, -0.015, 'liso', J);
  pano('frente', 8.6, 8.63, 6.75, 11.4, -0.015, 'liso', J);
  caja(22.3, 22.55, 4.7, 5.15, 0.82, 1, 'metal', 0x5c574e);

  // ================= BANK (left) =================
  caja(0, 0.6, 0, 6.75, 0, ZC, 'liso', BLANCO);
  caja(4.3, 6.1, 0, 6.75, 0, ZC, 'liso', BLANCO);
  caja(8.9, 9.5, 0, 6.75, 0, ZC, 'liso', BLANCO);
  caja(0.6, 4.3, 6.4, 6.75, 0, ZC, 'liso', BLANCO);
  caja(6.1, 8.9, 6.4, 6.75, 0, ZC, 'liso', BLANCO);
  caja(0.6, 4.3, 0, 6.4, 0.4, ZC, 'liso', BLANCO);
  caja(6.1, 8.9, 0, 6.4, 0.4, ZC, 'liso', BLANCO);
  ventana('frente', 0.6, 4.3, 4.05, 6.4, 0.4, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('frente', 6.1, 8.9, 4.05, 6.4, 0.4, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(0, 5.1, 3.1, 4.05, -0.12, 0.6, 'liso', NAVY);
  caja(5.1, 9.5, 3.1, 4.05, -0.12, 0.6, 'liso', AZUL);
  aviso('frente', 1.0, 4.9, 3.25, 3.9, -0.14, 'Banco de Occidente', {fondo: NAVY, tinta: 0xf2f4f8});
  cuad([0.62, 3.3, -0.14], [0.86, 3.57, -0.14], [0.62, 3.85, -0.14], [0.38, 3.57, -0.14], 'liso', 0x3a8be0);
  // entrance with white portal
  ventana('frente', 0.6, 1.2, 0.1, 3.1, 0.4, {vidrio: VID2, marco: NEGRO});
  caja(1.2, 1.45, 0, 3.1, 0.05, 0.4, 'liso', BLANCO);
  caja(3.05, 3.3, 0, 3.1, 0.05, 0.4, 'liso', BLANCO);
  caja(1.45, 3.05, 2.5, 3.1, 0.05, 0.4, 'liso', BLANCO);
  ventana('frente', 1.45, 3.05, 0.02, 2.5, 0.4, {vidrio: VID2, marco: NEGRO, nx: 2});
  ventana('frente', 3.3, 4.3, 0.1, 3.1, 0.4, {vidrio: VID2, marco: NEGRO});
  ventana('frente', 6.1, 8.9, 0.25, 3.1, 0.4, {vidrio: VID2, marco: NEGRO, nx: 2});

  // ================= COMFORT PLUS (arch) =================
  caja(9.5, 13, 0, 6.75, 0.6, ZC, 'concreto', CREMA);
  const ax = 11.35, ay = 4.45;
  for (let k = 0; k < 12; k += 2) {
    const P = m => [ax + 0.92 * Math.cos(m * Math.PI / 12), ay + 0.92 * Math.sin(m * Math.PI / 12), 0.57];
    cuad([ax, ay, 0.57], P(k), P(k + 1), P(k + 2), 'vidrio', VID2);
  }
  pano('frente', ax - 0.92, ax + 0.92, 4.2, ay, 0.57, 'vidrio', VID2);
  arco(ax, ay, 0.9, 1.15, 0, 180, 14, 0.5, 'liso', 0xc9b993);
  arco(ax, ay, 1.15, 1.2, 0, 180, 14, 0.54, 'liso', 0x8d7e60);
  arco(ax, ay, 1.2, 1.42, 0, 180, 14, 0.53, 'liso', 0xc4b48e);
  for (let g = 30; g < 180; g += 30) arco(ax, ay, 0.35, 0.92, g - 1.5, g + 1.5, 1, 0.55, 'metal', NEGRO);
  arco(ax, ay, 0.32, 0.37, 0, 180, 8, 0.55, 'metal', NEGRO);
  caja(9.6, ax - 0.9, 4.2, ay, 0.48, 0.6, 'liso', 0xc9b993);
  caja(ax + 0.9, 13, 4.2, ay, 0.48, 0.6, 'liso', 0xc9b993);
  caja(9.55, 13, 3.15, 4.2, 0.15, 0.6, 'liso', 0xb3262d);
  aviso('frente', 9.63, 11.75, 3.25, 4.1, 0.13, 'Comfort', {fondo: 0x2368b5, tinta: 0xf4f4f4});
  pano('frente', 11.75, 12.93, 3.25, 4.1, 0.13, 'liso', 0x2368b5);
  aviso('frente', 11.8, 12.65, 3.42, 3.95, 0.11, 'Plus', {fondo: 0xc4252b, tinta: 0xffffff});
  caja(9.5, 10.75, 0, 2.75, 0.45, 0.6, 'metal', 0x1d5fc0);
  for (let i = 0; i < 7; i++) caja(9.56 + i * 0.17, 9.62 + i * 0.17, 0.05, 2.7, 0.41, 0.45, 'metal', 0x174d9e);
  ventana('frente', 10.8, 13, 0.05, 2.75, 0.6, {vidrio: VID2, marco: 0x4d443a, nx: 4});
  caja(9.5, 13, 2.75, 3.15, 0.4, 0.6, 'metal', 0x4b463f);
  for (let i = 0; i < 12; i++) caja(10.85 + i * 0.18, 10.87 + i * 0.18, 0.05, 2.75, 0.5, 0.53, 'metal', 0x5a5148);

  // ================= SUBWAY =================
  // second-floor bay
  const G3 = [[13.1, 1], [13.4, -0.25], [17.3, -0.25], [18.0, 0.15], [20.6, 0.15], [21.5, 0.95]];
  mirador(G3, [2, 3, 1, 2, 2], 4.3, 6.75);
  enSeg(G3[1], G3[2], 0.05, 0.39, 4.4, 6.45, 0.02, 'liso', 0x6f5137);
  enSeg(G3[1], G3[2], 0.42, 0.88, 4.4, 6.5, 0.02, 'liso', 0x7a583a);
  enSeg(G3[3], G3[4], 0.02, 0.76, 4.38, 6.2, 0.02, 'liso', 0xc6cbc8);
  enSeg(G3[4], G3[5], 0.52, 0.94, 4.4, 6.3, 0.02, 'liso', 0x9fa5a3);
  // sign band
  const SG = [[12.98, 1], [13.03, -0.4], [17.4, -0.4], [18.0, 0], [20.7, 0], [21.7, 0.95]];
  prisma(SG, 3.4, 4.3, 1.05, 'liso', VERDE);
  aviso('frente', 13.2, 17.2, 3.45, 4.25, -0.42, 'SUBWAY', {fondo: VERDE, tinta: 0xf4ee9a});
  aviso('frente', 18.0, 20.68, 3.45, 4.25, -0.02, 'SUBWAY', {fondo: VERDE, tinta: 0xf4ee9a});
  // piers
  caja(13, 13.8, 0, 3.4, -0.2, ZC, 'liso', BLANCO);
  caja(16.25, 16.95, 0, 3.4, -0.2, ZC, 'liso', BLANCO);
  caja(16.95, 17.12, 0, 3.4, -0.1, ZC, 'liso', 0x1d5636);
  caja(13.8, 16.25, 2.95, 3.4, 0.3, ZC, 'liso', 0x23302a);
  aviso('frente', 13.2, 13.6, 2.85, 3.05, -0.22, '91-13', {fondo: 0x1c2a3c, tinta: 0xffffff});
  pano('frente', 16.45, 16.8, 2.7, 3.2, -0.22, 'liso', 0x24211e);
  // door
  ventana('frente', 13.85, 16.2, 0.08, 2.95, ZC, {vidrio: VID2, marco: NEGRO, nx: 3});
  pano('frente', 14.3, 14.75, 0.75, 1.75, 0.92, 'liso', 0xb9cdb4);
  pano('frente', 14.45, 14.75, 1.85, 2.15, 0.92, 'liso', 0xc9b03a);
  pano('frente', 15.2, 15.9, 0.8, 1.9, 0.92, 'liso', 0x4f8a35);
  for (let i = 0; i < 4; i++) pano('frente', 15.27, 15.83, 0.9 + i * 0.25, 1.03 + i * 0.25, 0.905, 'liso', 0xd9c04a);
  caja(15.0, 15.05, 0.95, 1.5, 0.86, 1, 'metal', 0xb9bcbe);
  // shop window
  ventana('frente', 17.3, 21.0, 0.15, 3.05, ZC, {vidrio: VID2, marco: NEGRO, nx: 3});
  pano('frente', 17.4, 20.9, 1.35, 1.43, 0.92, 'liso', 0x7a4c32);
  aviso('frente', 18.7, 19.75, 2.15, 2.6, 0.92, '571 2048', {fondo: 0x1f5a35, tinta: 0xe9f0d0});
  pano('frente', 20.2, 20.75, 1.6, 2.2, 0.92, 'liso', 0x6d5a35);

  // Subway arrow logo painted on the white wall
  const lx = 22.05, ly = 1.62, lz = 0.965;
  arco(lx, ly, 0.36, 0.66, 180, 70, 9, lz, 'liso', 0x1e6b41);
  cuad([lx + 0.12, ly + 0.2, lz], [lx + 0.68, ly + 0.55, lz], [lx + 0.2, ly + 0.9, lz], [lx + 0.16, ly + 0.55, lz], 'liso', 0x1e6b41);
  arco(lx, ly - 0.12, 0.36, 0.66, 0, -110, 9, lz, 'liso', 0xe0b92c);
  cuad([lx - 0.12, ly - 0.32, lz], [lx - 0.68, ly - 0.67, lz], [lx - 0.2, ly - 1.02, lz], [lx - 0.16, ly - 0.67, lz], 'liso', 0xe0b92c);
  arco(lx, ly + 0.1, 0.14, 0.27, 40, 260, 7, lz - 0.01, 'liso', 0x7fa98c);
  arco(lx, ly - 0.24, 0.14, 0.27, 90, -140, 7, lz - 0.01, 'liso', 0xe6cf6a);

  // ================= GREY ANNEX (right) =================
  const gx = 24.15, gr = 28.65, gz = 1.45;
  caja(23, gr, 0, 8.6, gz, ZB, 'liso', PLATA2);
  caja(23, gx, 0, 7.9, 1.05, gz, 'metal', PLATA);
  caja(23, gr, 7.9, 8.9, 1.05, gz + 0.2, 'metal', PLATA);
  caja(23, 23.2, 8.6, 8.9, gz + 0.2, ZB, 'metal', PLATA);
  caja(gr - 0.2, gr, 8.6, 8.9, gz + 0.2, ZB, 'metal', PLATA);
  caja(23.2, gr - 0.2, 8.6, 8.9, ZB - 0.2, ZB, 'metal', PLATA);
  techo(23.2, gr - 0.2, gz + 0.2, ZB - 0.2, 8.62, 'concreto', 0x6e6f6e);
  // cladding joints
  for (let i = 1; i < 8; i++) pano('frente', 23, gx, i * 1.0, i * 1.0 + 0.03, 1.035, 'liso', 0x55595c);
  for (let i = 0; i < 4; i++) pano('frente', gx + i * 1.12, gx + 0.03 + i * 1.12, 7.9, 8.9, 1.035, 'liso', 0x55595c);
  caja(23.55, 23.67, 0, 7.6, 0.93, 1.05, 'metal', 0x2f3234);
  // louvres
  caja(gx, gr, 7.3, 7.9, 1.25, gz, 'metal', 0x26292b);
  for (let i = 0; i < 4; i++) caja(gx, gr, 7.33 + i * 0.15, 7.39 + i * 0.15, 1.12, 1.25, 'metal', 0x4b4f52);
  caja(26.3, 26.42, 7.3, 7.9, 1.1, 1.25, 'metal', 0x4b4f52);
  // glazing, red band, lower shopfront
  ventana('frente', gx, gr, 5.1, 7.3, gz, {vidrio: 0x4a545c, marco: 0x4b4f52, nx: 3, grosor: 0.05});
  caja(gx, gr, 4.4, 5.1, 1.35, gz, 'liso', 0x7c1f2a);
  ventana('frente', gx, gr, 0.15, 4.4, gz, {vidrio: 0x4d5553, marco: 0x4b4f52, nx: 4, ny: 2, grosor: 0.05});
  // graffiti
  const T = [[24.95, 3.85, 0.45, 0.72], [25.55, 4.0, 0.42, 0.7], [26.1, 3.75, 0.42, 0.75], [26.7, 3.9, 0.42, 0.75], [27.3, 3.75, 0.45, 0.62]];
  for (const g of T) disco(g[0], g[1], g[2] + 0.12, g[3] + 0.12, 1.325, 0x25408f);
  for (const g of T) disco(g[0], g[1], g[2] - 0.02, g[3], 1.31, 0xc5cede);
  for (const g of T) disco(g[0], g[1] + 0.12, 0.09, 0.2, 1.295, 0x25408f);
  // right side cladding joints
  for (let i = 1; i < 8; i++) pano('der', gz, ZB, i * 1.08, i * 1.08 + 0.03, gr + 0.015, 'liso', 0x5d6164);
  for (let i = 1; i < 6; i++) pano('der', gz + i * 1.95, gz + i * 1.95 + 0.03, 0, 8.6, gr + 0.015, 'liso', 0x5d6164);

  // ================= BACK =================
  for (const y of [1.0, 4.4, 7.9]) {
    rejilla(0.8, 22.2, y, y + 1.6, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: 0x4a4a48, nx: 2});
    }, {margenX: 0.7, margenY: 0});
  }
  ventana('fondo', 24.4, 27.4, 5.2, 6.8, ZB, {vidrio: VID, marco: 0x4a4a48, nx: 3});
  pano('fondo', 24.8, 26, 0, 2.3, ZB + 0.02, 'metal', 0x55585a);
}
