export const medidas = { ancho: 25.1, fondo: 36.9, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9b592, CREMA2 = 0xcdc9ac, LAD = 0x9c5f47, LAD2 = 0x84503d;
  const VERDE = 0x46594a, TEJA = 0x5e4438, CUB = 0x74806f, OSC = 0x2e2a28, VID = 0x46525a;

  // Gabled volume with its ridge along z; the two eaves may differ in height
  function nave(x0, xp, x1, yl, yp, yr, z0, z1, mat, col, ovI, ovD, oz0, oz1){
    const yb = Math.min(yl, yr);
    caja(x0, x1, 0, yb, z0, z1, mat, col);
    for (const z of [z0, z1]) {
      cuad([x0, yb, z], [xp, yb, z], [xp, yp, z], [x0, yl, z], mat, col);
      cuad([xp, yb, z], [x1, yb, z], [x1, yr, z], [xp, yp, z], mat, col);
    }
    if (yl > yb) pano('izq', z0, z1, yb, yl, x0, mat, col);
    if (yr > yb) pano('der', z0, z1, yb, yr, x1, mat, col);
    const si = (yp - yl) / (xp - x0), sd = (yp - yr) / (x1 - xp);
    const a = z0 - oz0, b = z1 + oz1, e = 0.06;
    const xi = x0 - ovI, xd = x1 + ovD;
    const yi = yl - ovI * si + e, yd = yr - ovD * sd + e;
    cuad([xi, yi, a], [xp, yp + e, a], [xp, yp + e, b], [xi, yi, b], 'metal', CUB);
    cuad([xp, yp + e, a], [xd, yd, a], [xd, yd, b], [xp, yp + e, b], 'metal', CUB);
    // edge boards on both gable ends
    for (const z of [a, b]) {
      cuad([xi, yi - 0.2, z], [xp, yp - 0.14, z], [xp, yp + e, z], [xi, yi, z], 'liso', TEJA);
      cuad([xp, yp - 0.14, z], [xd, yd - 0.2, z], [xd, yd, z], [xp, yp + e, z], 'liso', TEJA);
    }
  }

  // Scalloped tile edge running up a gable slope
  function tejas(xa, ya, xb, yb, za, zb){
    const n = Math.max(2, Math.round(Math.abs(xb - xa) / 0.32));
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t;
      caja(x - 0.1, x + 0.1, y - 0.12, y + 0.16, za, zb, 'liso', i % 2 ? TEJA : 0x6d4e3f);
    }
  }

  // ---------- LEFT BLOCK ----------
  // brick body, set back behind the cream gable and projecting to the left
  nave(0.35, 6.0, 14.1, 8.9, 12.2, 6.4, 1.6, 35.3, 'ladrillo', LAD, 0.3, 0.15, 0.12, 0.12);
  // cream gable ends, front and back
  nave(1.5, 6.0, 14.1, 8.9, 11.6, 6.3, 0, 1.6, 'liso', CREMA, 0.1, 0.1, 0.12, 0);
  nave(1.5, 6.0, 14.1, 8.9, 11.6, 6.3, 35.3, 36.75, 'liso', CREMA, 0.1, 0.1, 0, 0.1);
  tejas(1.4, 8.84, 6.0, 11.6, -0.2, 0.15);
  tejas(6.0, 11.6, 14.2, 6.23, -0.2, 0.15);
  // tile edge of the brick gable showing behind
  tejas(0.1, 8.76, 6.0, 12.2, 1.42, 1.75);
  // full-height green stripe
  caja(10.5, 11.4, 0, 8.0, -0.07, 0.02, 'liso', VERDE);
  cuad([10.5, 8.0, -0.07], [11.4, 8.0, -0.07], [11.4, 8.05, -0.07], [10.5, 8.64, -0.07], 'liso', VERDE);
  // pale corner strip and base course
  caja(1.47, 1.85, 0, 8.85, -0.03, 0.3, 'liso', CREMA2);
  caja(1.45, 14.1, 0, 0.35, -0.05, 0.05, 'concreto', 0x8f8c78);
  // faint construction joints
  for (const y of [2.8, 5.6]) {
    pano('frente', 1.85, 10.5, y, y + 0.03, -0.015, 'liso', 0xa7a383);
    pano('frente', 11.4, 14.1, y, y + 0.03, -0.015, 'liso', 0xa7a383);
  }

  // ---------- CENTRAL LINK, set back in the notch ----------
  caja(14.1, 16.7, 0, 5.8, 2.9, 36.7, 'liso', CREMA);
  techo(14.1, 16.7, 2.9, 36.7, 5.83, 'metal', 0x687068);
  caja(14.1, 16.7, 5.7, 5.95, 2.78, 2.95, 'liso', TEJA);
  ventana('frente', 14.45, 16.35, 3.4, 5.1, 2.9, {vidrio: VID, marco: OSC, nx: 3, ny: 2});
  ventana('frente', 15.5, 16.4, 0.9, 2.4, 2.9, {vidrio: VID, marco: OSC, nx: 2});
  ventana('frente', 14.35, 15.25, 0.05, 2.35, 2.9, {vidrio: VID, marco: OSC, ny: 3});

  // ---------- RIGHT BLOCK ----------
  nave(16.7, 21.0, 24.2, 7.4, 10.6, 8.7, 1.7, 35.3, 'ladrillo', LAD, 0.15, 0.3, 0.12, 0.12);
  nave(16.7, 21.0, 23.3, 7.2, 10.2, 8.8, 0.1, 1.7, 'liso', CREMA, 0.1, 0.1, 0.12, 0);
  nave(16.7, 21.0, 23.3, 7.2, 10.2, 8.8, 35.3, 36.75, 'liso', CREMA, 0.1, 0.1, 0, 0.1);
  tejas(16.6, 7.13, 21.0, 10.2, -0.1, 0.25);
  tejas(21.0, 10.2, 23.4, 8.74, -0.1, 0.25);
  caja(16.7, 23.35, 0, 0.35, 0.04, 0.15, 'concreto', 0x8f8c78);
  // this front is hidden by trees in the photos: restrained inferred windows
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 2.75;
    ventana('frente', 18.1, 19.4, y, y + 1.35, 0.1, {vidrio: VID, marco: OSC, nx: 2});
    ventana('frente', 20.9, 22.2, y, y + 1.35, 0.1, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- LONG BRICK FACADES: 3 storeys, repeated house modules ----------
  function lateral(cara, p, s, yAlero){
    const z0 = 1.6, z1 = 35.3, n = 6, w = (z1 - z0) / n;
    const c = (d0, d1, y0, y1, a, b, m, k) => {
      const q0 = p + s * d0, q1 = p + s * d1;
      caja(Math.min(q0, q1), Math.max(q0, q1), y0, y1, a, b, m, k);
    };
    // eaves gutter, base course and floor bands
    c(-0.05, 0.3, yAlero - 0.35, yAlero - 0.12, 1.75, 35.2, 'metal', OSC);
    c(-0.05, 0.05, 0, 0.35, 1.75, 35.2, 'concreto', 0x807a70);
    for (const y of [2.85, 5.6]) c(-0.05, 0.05, y, y + 0.14, 1.75, 35.2, 'ladrillo', LAD2);
    for (let i = 0; i < n; i++) {
      const a = z0 + i * w, m = i % 2;
      // alternate houses are mirrored
      const r = (u0, u1) => m ? [a + w - u1, a + w - u0] : [a + u0, a + u1];
      for (let f = 0; f < 3; f++) {
        const y = 0.95 + f * 2.75;
        const g = r(1.5, 3.2), h = r(4.1, 5.0);
        ventana(cara, g[0], g[1], y, y + 1.45, p, {vidrio: VID, marco: OSC, nx: 3, saliente: 0.08});
        c(-0.02, 0.12, y - 0.12, y, g[0] - 0.08, g[1] + 0.08, 'concreto', 0xa89f8c);
        if (f > 0) {
          ventana(cara, h[0], h[1], y, y + 1.45, p, {vidrio: VID, marco: OSC, ny: 2, saliente: 0.08});
          c(-0.02, 0.12, y - 0.12, y, h[0] - 0.08, h[1] + 0.08, 'concreto', 0xa89f8c);
        } else {
          // entrance door with canopy
          c(-0.02, 0.06, 0, 2.15, h[0], h[1], 'liso', 0x4a3428);
          c(-0.02, 0.3, 2.3, 2.42, h[0] - 0.2, h[1] + 0.2, 'concreto', CREMA2);
        }
      }
      // light vertical strip and dark downpipe on each party line
      if (i > 0) {
        c(-0.02, 0.05, 0, yAlero - 0.3, a - 0.2, a + 0.2, 'liso', CREMA2);
        c(0.03, 0.15, 0, yAlero - 0.3, a - 0.06, a + 0.06, 'metal', OSC);
      }
    }
  }
  lateral('izq', 0.35, -1, 8.9);
  lateral('der', 24.2, 1, 8.7);

  // ---------- BACK ----------
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 2.75;
    ventana('fondo', 4.2, 5.5, y, y + 1.3, 36.75, {vidrio: VID, marco: OSC, nx: 2});
    ventana('fondo', 20.3, 21.6, y, y + 1.3, 36.75, {vidrio: VID, marco: OSC, nx: 2});
    if (f < 2) ventana('fondo', 8.2, 9.5, y, y + 1.3, 36.75, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- ROOF DETAILS ----------
  // ridge caps
  caja(5.85, 6.15, 12.1, 12.32, 1.5, 35.4, 'liso', TEJA);
  caja(20.85, 21.15, 10.5, 10.75, 1.6, 35.4, 'liso', TEJA);
  // small brick chimneys on the right ridge
  for (let i = 0; i < 5; i++) {
    const z = 6.5 + i * 5.7;
    caja(20.7, 21.3, 10.0, 11.15, z, z + 0.7, 'ladrillo', LAD);
    caja(20.62, 21.38, 11.15, 11.27, z - 0.08, z + 0.78, 'concreto', 0x7c6a5e);
  }
  // TV antennas standing on two chimneys
  for (const z of [12.55, 23.95]) {
    caja(20.98, 21.02, 11.2, 12.3, z - 0.02, z + 0.02, 'metal', 0x8a8d8e);
    caja(20.6, 21.4, 12.1, 12.13, z - 0.02, z + 0.02, 'metal', 0x8a8d8e);
    caja(20.7, 21.3, 11.9, 11.93, z - 0.02, z + 0.02, 'metal', 0x8a8d8e);
  }
}
