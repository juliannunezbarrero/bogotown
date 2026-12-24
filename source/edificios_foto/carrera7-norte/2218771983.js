export const medidas = { ancho: 14.8, fondo: 25.6, alto: 8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, LADRILLO = 0xa8654c, TEJA = 0xc9cbc8, GRIS = 0x74777a;
  const VERDE = 0x7f9a5c, AMARILLO = 0xe0a83c, AZUL = 0x1f4a94, NEGRO = 0x25272b;
  const VID = 0x2c3a44, MARCO = 0xd8dad8, TEAL = 0x2f7f6c, ROJO = 0xa8432a;

  // Gabled volume with its ridge running along z
  function nave(x0, x1, z0, z1, yb, ye, ya, v, matl, colr){
    const xm = (x0 + x1) / 2;
    caja(x0, x1, 0, yb, z0, z1, matl, colr);
    for (const z of [z0, z1]) {
      cuad([x0, yb, z], [xm, yb, z], [xm, ya, z], [x0, ye, z], 'liso', BLANCO);
      cuad([xm, yb, z], [x1, yb, z], [x1, ye, z], [xm, ya, z], 'liso', BLANCO);
    }
    for (const x of [x0, x1]) cuad([x, yb, z0], [x, yb, z1], [x, ye, z1], [x, ye, z0], 'liso', BLANCO);
    const a = x0 - v, b = x1 + v, f = z0 - v, g = z1 + v, t = 0.16;
    const m = (ya - ye) / (xm - x0), yo = ye - m * v;
    cuad([a, yo + t, f], [xm, ya + t, f], [xm, ya + t, g], [a, yo + t, g], 'metal', TEJA);
    cuad([xm, ya + t, f], [b, yo + t, f], [b, yo + t, g], [xm, ya + t, g], 'metal', TEJA);
    cuad([a, yo, f], [xm, ya, f], [xm, ya, g], [a, yo, g], 'liso', BLANCO);
    cuad([xm, ya, f], [b, yo, f], [b, yo, g], [xm, ya, g], 'liso', BLANCO);
    for (const z of [f, g]) {
      cuad([a, yo, z], [xm, ya, z], [xm, ya + t, z], [a, yo + t, z], 'liso', 0xf2f2ee);
      cuad([xm, ya, z], [b, yo, z], [b, yo + t, z], [xm, ya + t, z], 'liso', 0xf2f2ee);
    }
    for (const x of [a, b]) cuad([x, yo, f], [x, yo, g], [x, yo + t, g], [x, yo + t, f], 'metal', 0xb4b8b8);
  }

  // Courtyard slab
  caja(1.2, 13.7, 0, 0.08, 1.4, 24.2, 'concreto', 0x9b9890);

  // ---------- Main two-storey brick building ----------
  const X0 = 1.3, X1 = 13.5, Z0 = 10, Z1 = 24.1, XM = 7.4;
  nave(X0, X1, Z0, Z1, 6.2, 6.75, 7.7, 0.14, 'ladrillo', LADRILLO);
  // White frame of the front and back gables
  for (const x of [X0, XM - 0.2, X1 - 0.4]) {
    caja(x, x + 0.4, 0, 6.2, Z0 - 0.07, Z0, 'liso', BLANCO);
    caja(x, x + 0.4, 0, 6.2, Z1, Z1 + 0.07, 'liso', BLANCO);
  }
  caja(X0, X1, 6.05, 6.3, Z0 - 0.07, Z0, 'liso', BLANCO);
  // Purlin ends under the front roof edge
  for (let i = 0; i < 12; i++) {
    const x = X0 + 0.5 + i * 1.0;
    const y = 7.7 - Math.abs(x + 0.06 - XM) * (0.95 / 6.1);
    caja(x, x + 0.12, y - 0.2, y - 0.04, Z0 - 0.12, Z0, 'metal', 0x6b665f);
  }
  // Long sides: structural bays and horizontal windows
  const bays = 5, bw = (Z1 - Z0) / bays;
  for (let i = 0; i <= bays; i++) {
    const z = Math.min(Z1 - 0.25, Math.max(Z0, Z0 + i * bw - 0.125));
    caja(X0 - 0.06, X0, 0, 6.2, z, z + 0.25, 'concreto', 0xc9c4b9);
    caja(X1, X1 + 0.06, 0, 6.2, z, z + 0.25, 'concreto', 0xc9c4b9);
  }
  caja(X0 - 0.06, X0, 3.05, 3.3, Z0, Z1, 'concreto', 0xc9c4b9);
  caja(X1, X1 + 0.06, 3.05, 3.3, Z0, Z1, 'concreto', 0xc9c4b9);
  for (let i = 0; i < bays; i++) {
    const a = Z0 + i * bw + 0.35, b = Z0 + (i + 1) * bw - 0.35;
    ventana('izq', a, b, 4.35, 5.75, X0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    if (i !== 2 && i !== 3) ventana('izq', a, b, 1.1, 2.6, X0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    ventana('der', a, b, 4.35, 5.75, X1, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    if (i < 2) ventana('der', a, b, 1.1, 2.6, X1, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
  }
  // Rear windows
  rejilla(X0 + 0.5, X1 - 0.5, 0.9, 5.9, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.5});

  // Small side annexes following the lot outline
  caja(0.15, X0, 0, 2.8, 17.35, 20.95, 'ladrillo', LADRILLO);
  caja(0.12, X0, 2.8, 2.95, 17.3, 21.0, 'concreto', 0xc4c2bb);
  ventana('izq', 18.2, 20.1, 1.2, 2.3, 0.15, {vidrio: VID, marco: MARCO, saliente: 0.03, nx: 3});
  caja(X1, 14.6, 0, 2.8, 16.2, 24.0, 'ladrillo', LADRILLO);
  caja(X1, 14.65, 2.8, 2.95, 16.15, 24.05, 'concreto', 0xc4c2bb);

  // ---------- Lower white gabled pavilion in front ----------
  const PZ = 5.2;
  nave(1.5, 12.3, PZ, Z0, 4.1, 4.5, 5.45, 0.13, 'liso', BLANCO);
  caja(1.5, 12.3, 0.08, 0.6, PZ - 0.05, PZ, 'liso', GRIS);
  for (const a of [4.9, 9.7]) {
    ventana('frente', a, a + 2.1, 1.0, 2.9, PZ, {vidrio: VID, marco: MARCO, nx: 3, ny: 2});
  }
  ventana('frente', 7.5, 9.2, 0.1, 2.9, PZ, {vidrio: VID, marco: 0x4a5054, nx: 2, ny: 2});
  // Institutional sign and small figure logo
  aviso('frente', 7.6, 9.6, 3.35, 4.05, PZ - 0.03, 'Barrancas', {fondo: 0xe9ebe8, tinta: 0x34383b});
  caja(6.95, 7.2, 3.35, 3.85, PZ - 0.04, PZ, 'liso', 0x6d7376);
  caja(6.99, 7.16, 3.85, 4.05, PZ - 0.04, PZ, 'liso', 0x6d7376);
  for (let i = 0; i < 2; i++) {
    ventana('izq', 5.8 + i * 2.1, 7.4 + i * 2.1, 1.1, 2.7, 1.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('der', 5.8 + i * 2.1, 7.4 + i * 2.1, 1.1, 2.7, 12.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }

  // Flat annex with the black water tank
  caja(1.5, 4.5, 0, 3.2, 3.2, PZ, 'liso', 0xd5d6d2);
  caja(1.45, 4.55, 3.2, 3.32, 3.15, PZ, 'concreto', 0xb9bab6);
  ventana('frente', 2.1, 3.9, 1.2, 2.5, 3.2, {vidrio: VID, marco: MARCO, nx: 3});
  const cx = 3.3, cz = 4.15, N = 10;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const P = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
    cuad(P(0.48, a, 3.32), P(0.48, b, 3.32), P(0.6, b, 4.3), P(0.6, a, 4.3), 'liso', NEGRO);
    cuad(P(0.64, a, 4.3), P(0.64, b, 4.3), P(0.64, b, 4.4), P(0.64, a, 4.4), 'liso', 0x34363a);
    cuad(P(0.64, a, 4.4), P(0.64, b, 4.4), P(0.1, b, 4.52), P(0.1, a, 4.52), 'liso', 0x34363a);
  }

  // ---------- Painted street wall, stepped along the oblique lot line ----------
  const xs = [1.12, 5.32, 9.55, 13.75], zs = [1.24, 0.88, 0.51];
  const H = 2.65, FT = 4.75;

  function estrella(x, y, z, r){
    for (let k = 0; k < 5; k++) {
      const t = Math.PI / 2 + k * 2 * Math.PI / 5, q = Math.PI / 5;
      cuad([x, y, z],
        [x + r * 0.45 * Math.cos(t - q), y + r * 0.45 * Math.sin(t - q), z],
        [x + r * Math.cos(t), y + r * Math.sin(t), z],
        [x + r * 0.45 * Math.cos(t + q), y + r * 0.45 * Math.sin(t + q), z], 'liso', ROJO);
    }
  }

  function malla(a, b, y0, y1, z){
    const h = y1 - y0, s = 0.3, w = 0.018;
    for (let c = a - h; c < b; c += s) {
      const l = Math.max(a, c), r = Math.min(b, c + h);
      if (r - l < 0.05) continue;
      const u0 = y0 + l - c, u1 = y0 + r - c;
      cuad([l, u0, z], [r, u1, z], [r, u1 + w, z], [l, u0 + w, z], 'metal', 0x4a4e50);
      const d0 = y1 - (l - c), d1 = y1 - (r - c);
      cuad([l, d0, z], [r, d1, z], [r, d1 - w, z], [l, d0 - w, z], 'metal', 0x4a4e50);
    }
  }

  for (let i = 0; i < 3; i++) {
    const a = xs[i], b = xs[i + 1], z = zs[i];
    const fin = i === 2 ? b - 1.5 : b;
    caja(a, fin, 0, H, z, z + 0.2, 'liso', VERDE);
    caja(a, fin, 0, 0.55, z - 0.07, z, 'concreto', GRIS);
    caja(a, fin, H, H + 0.07, z - 0.05, z + 0.25, 'liso', TEAL);
    const p0 = a + 0.4, p1 = fin - 0.15;
    caja(p0, p1, 1.12, 2.45, z - 0.03, z, 'liso', AMARILLO);
    caja(p0, p1, 0.98, 1.12, z - 0.07, z, 'concreto', 0x6c6f70);
    // Green pilasters
    caja(a, a + 0.32, 0, H, z - 0.08, z, 'liso', 0x88a565);
    if (i === 0) {
      caja(p0 + 0.15, p1 - 0.2, 1.42, 2.24, z - 0.045, z - 0.03, 'liso', AZUL);
      aviso('frente', p0 + 0.2, p1 - 0.25, 1.83, 2.22, z - 0.055, 'JARDIN INFANTIL', {fondo: AZUL, tinta: 0xf4f4ee});
      aviso('frente', p0 + 0.2, p1 - 0.7, 1.44, 1.83, z - 0.055, 'BARRANCAS', {fondo: AZUL, tinta: 0xf4f4ee});
    } else {
      caja(p0 + 0.3, p1 - 0.3, 1.42, 2.2, z - 0.045, z - 0.03, 'liso', 0x2a5ea8);
      // Simple painted hills
      const n = 4, w = (p1 - p0 - 0.6) / n;
      for (let k = 0; k < n; k++) {
        const x = p0 + 0.3 + k * w;
        cuad([x, 1.42, z - 0.055], [x + w, 1.42, z - 0.055], [x + w * 0.7, 1.75, z - 0.055], [x + w * 0.35, 1.8, z - 0.055], 'liso', k % 2 ? 0x4f9a5a : 0xe2c04a);
      }
    }
    const ne = i === 2 ? 3 : 5;
    for (let k = 0; k < ne; k++) {
      estrella(p0 + 0.25 + k * (p1 - p0 - 0.5) / (ne - 1), 2.34, z - 0.06, 0.09);
    }
    estrella(p0 + 0.3, 1.27, z - 0.06, 0.1);
    estrella(p0 + (p1 - p0) * 0.6, 1.26, z - 0.06, 0.09);

    // Fence above the wall: dark screen below, chain link above
    const fz = z + 0.1;
    caja(a, b, H, 3.65, fz - 0.015, fz + 0.015, 'liso', 0x2b2e33);
    malla(a, b, 3.65, FT, fz);
    caja(a, b, FT - 0.04, FT, fz - 0.02, fz + 0.02, 'metal', 0x3a3d40);
    for (let k = 0; k <= 2; k++) {
      const x = Math.min(b - 0.07, a + k * (b - a) / 2);
      caja(x, x + 0.07, H, FT + 0.12, fz - 0.035, fz + 0.035, 'metal', 0x2e3032);
    }
  }
  // Returns closing the steps between wall sections
  caja(xs[1], xs[1] + 0.2, 0, H, zs[1], zs[0] + 0.2, 'liso', VERDE);
  caja(xs[2], xs[2] + 0.2, 0, H, zs[2], zs[1] + 0.2, 'liso', VERDE);

  // Metal pedestrian gate at the right end
  const g0 = xs[3] - 1.5, g1 = xs[3], gz = zs[2];
  caja(g0, g1, 0, 2.4, gz + 0.08, gz + 0.14, 'metal', 0x3f6b55);
  caja(g0, g1, 2.4, H + 0.07, gz, gz + 0.2, 'liso', VERDE);
  caja(g1 - 0.2, g1, 0, H, gz - 0.02, gz + 0.2, 'liso', 0x88a565);
  for (let k = 0; k < 6; k++) {
    caja(g0 + 0.12 + k * 0.2, g0 + 0.15 + k * 0.2, 0.1, 2.35, gz + 0.05, gz + 0.08, 'metal', 0x2f5342);
  }

  // Side boundary walls and their railings
  caja(1.12, 1.27, 0, H, zs[0] + 0.2, Z0, 'liso', 0xb9b8ae);
  caja(13.55, 13.7, 0, H, zs[2] + 0.2, Z0, 'liso', 0xb9b8ae);
  baranda('izq', zs[0] + 0.2, Z0, H, 1.2, {alto: 1.6, color: 0x3a3d40, cada: 0.4});
  baranda('der', zs[2] + 0.2, Z0, H, 13.62, {alto: 1.6, color: 0x3a3d40, cada: 0.4});
}
