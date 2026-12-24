export const medidas = { ancho: 6.4, fondo: 42.4, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb57a5a, BR2 = 0xa86e50, CO = 0xa9a79e, CO2 = 0x8f9089;
  const VI = 0x6f7f88, MA = 0xd8d8d2, NE = 0x1d1f21, RO = 0x8a8780;
  const F = 0.12, B = 42.25, R = 6.1, L = 1.48, H = 7.8, P = 8.2;

  // ---------- main massing ----------
  caja(L, R, 0, H, F, B, 'ladrillo', BR);
  techo(L, R, F, B, H + 0.01, 'concreto', RO);
  caja(0.15, L, 0, H, 20.55, 27.3, 'ladrillo', BR);
  caja(0.08, L, 0, H, 32.55, 39.35, 'ladrillo', BR);
  techo(0.15, L, 20.55, 27.3, H + 0.01, 'concreto', RO);
  techo(0.08, L, 32.55, 39.35, H + 0.01, 'concreto', RO);

  // oblique left walls following the lot
  const muro = (a, b) => cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], P, b[1]], [a[0], P, a[1]], 'ladrillo', BR);
  const p0 = [0.2, F], p1 = [L, 3.5], p2 = [0.2, 8.6], p3 = [0.28, 15.3], p4 = [L, 20.5];
  const q0 = [0.08, 39.35], q1 = [1.12, B];
  muro(p0, p1); muro(p1, p2); muro(p2, p3); muro(p3, p4); muro(q0, q1);
  pano('frente', 0.2, L, 0, H, F, 'ladrillo', BR);
  pano('fondo', 1.12, L, 0, H, B, 'ladrillo', BR);
  cuad([0.2, H, F], [L, H, F], [L, H, 3.5], [0.84, H, 1.81], 'concreto', RO);
  cuad([p1[0], H, p1[1]], [p2[0], H, p2[1]], [p3[0], H, p3[1]], [p4[0], H, p4[1]], 'concreto', RO);
  cuad([q0[0], H, q0[1]], [q1[0], H, q1[1]], [L, H, B], [L, H, 39.35], 'concreto', RO);

  // ---------- parapets ----------
  caja(0.2, R, H, P, F, 0.32, 'ladrillo', BR);
  caja(0.2, R, P, P + 0.05, F - 0.02, 0.34, 'concreto', BR2);
  caja(1.12, R, H, P, B - 0.2, B, 'ladrillo', BR);
  caja(0.15, 0.33, H, P, 20.55, 27.3, 'ladrillo', BR);
  caja(0.15, L, H, P, 20.55, 20.73, 'ladrillo', BR);
  caja(0.15, L, H, P, 27.12, 27.3, 'ladrillo', BR);
  caja(L, L + 0.18, H, P, 27.12, 32.73, 'ladrillo', BR);
  caja(0.08, L, H, P, 32.55, 32.73, 'ladrillo', BR);
  caja(0.08, 0.26, H, P, 32.55, 39.35, 'ladrillo', BR);

  // ---------- main facade: left window column, blank brick to the right ----------
  caja(0.38, 1.82, 2.4, 5.15, F - 0.04, F + 0.08, 'concreto', CO);
  caja(0.34, 1.86, 7.02, 7.16, F - 0.05, F + 0.08, 'concreto', CO2);
  ventana('frente', 0.38, 1.82, 5.15, 7.02, F, {vidrio: VI, marco: MA, nx: 2, ny: 1, grosor: 0.08});
  ventana('frente', 0.38, 1.82, 0.1, 2.4, F, {vidrio: VI, marco: MA, nx: 2, ny: 1, grosor: 0.08});
  caja(0.26, 1.94, 5.05, 5.15, -0.3, F, 'metal', NE);
  baranda('frente', 0.28, 1.92, 5.15, -0.27, {alto: 0.75, color: NE, cada: 0.12});
  baranda('izq', -0.27, F, 5.15, 0.28, {alto: 0.75, color: NE, cada: 0.12});
  baranda('der', -0.27, F, 5.15, 1.92, {alto: 0.75, color: NE, cada: 0.12});

  // ---------- right side: brick piers, concrete roof beam, three repeated houses ----------
  const pil = [[F, 0.85], [13.2, 14.0], [27.2, 28.0], [41.45, B]];
  for (const [a, b] of pil) {
    caja(5.45, 6.37, 0, 8.52, a, b, 'ladrillo', BR);
    caja(5.43, 6.39, 8.52, 8.58, a, b, 'concreto', BR2);
  }
  for (let i = 0; i < 3; i++) {
    const a = pil[i][1], b = pil[i + 1][0];
    caja(R - 0.2, 6.33, 7.35, 7.95, a, b, 'concreto', CO);
    const o = i * 13.9;
    const w = (z0, z1, y0, y1, nx) =>
      ventana('der', o + z0, o + z1, y0, y1, R, {vidrio: VI, marco: MA, nx: nx, ny: 1});
    // top floor: tall narrow windows
    w(1.4, 2.4, 5.2, 7.3, 1);
    w(6.2, 7.3, 5.2, 7.3, 1);
    caja(R - 0.05, R + 0.05, 2.75, 7.35, o + 10.7, o + 11.5, 'concreto', CO);
    // concrete lintels and middle floor
    caja(R - 0.05, R + 0.1, 4.75, 5.15, o + 1.0, o + 3.4, 'concreto', CO);
    caja(R - 0.05, R + 0.1, 4.75, 5.0, o + 6.1, o + 9.4, 'concreto', CO);
    w(1.0, 3.4, 2.9, 4.75, 3);
    w(6.2, 9.3, 2.9, 4.75, 3);
    // ground floor
    w(1.0, 3.4, 0.5, 2.3, 3);
    w(6.2, 8.4, 0.5, 2.3, 2);
    caja(R - 0.05, R + 0.05, 0, 2.3, o + 10.6, o + 11.6, 'metal', 0x4a3a30);
    caja(R - 0.05, 6.36, 2.35, 2.5, o + 10.3, o + 11.9, 'concreto', CO);
  }

  // ---------- left side: windows on the oblique and straight walls ----------
  const obl = (a, b, t0, t1, y0, y1) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / l, uz = dz / l;
    const q = (s0, s1, h0, h1, d, m, c) => {
      const f = (s, h) => [a[0] + ux * s - uz * d, h, a[1] + uz * s + ux * d];
      cuad(f(s0, h0), f(s1, h0), f(s1, h1), f(s0, h1), m, c);
    };
    q(t0, t1, y0, y1, 0.025, 'metal', MA);
    const mid = (t0 + t1) / 2;
    q(t0 + 0.07, mid - 0.03, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', VI);
    q(mid + 0.03, t1 - 0.07, y0 + 0.07, y1 - 0.07, 0.045, 'vidrio', VI);
  };
  for (const [y0, y1] of [[0.6, 2.2], [3.1, 4.6], [5.6, 7.1]]) {
    obl(p1, p2, 0.7, 2.0, y0, y1);
    obl(p1, p2, 3.0, 4.4, y0, y1);
    obl(p2, p3, 2.6, 4.2, y0, y1);
    obl(p3, p4, 1.6, 3.2, y0, y1);
    ventana('izq', 21.6, 23.0, y0, y1, 0.15, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('izq', 24.8, 26.2, y0, y1, 0.15, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('izq', 29.2, 30.8, y0, y1, L, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('izq', 33.8, 35.2, y0, y1, 0.08, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('izq', 36.8, 38.2, y0, y1, 0.08, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    // back facade
    ventana('fondo', 1.7, 3.1, y0, y1, B, {vidrio: VI, marco: MA, nx: 2, ny: 1});
    ventana('fondo', 3.7, 5.1, y0, y1, B, {vidrio: VI, marco: MA, nx: 2, ny: 1});
  }

  // ---------- chimneys and roof details ----------
  for (const z of [9.2, 23.2, 35.4]) {
    caja(0.45, 1.35, H - 0.1, 8.5, z, z + 0.9, 'ladrillo', BR);
    caja(0.4, 1.4, 8.5, 8.58, z - 0.05, z + 0.95, 'concreto', CO2);
  }
  for (const z of [7, 20.5, 34.5]) {
    caja(3.0, 4.2, H, 8.05, z, z + 1.2, 'concreto', CO2);
    techo(3.1, 4.1, z + 0.1, z + 1.1, 8.07, 'vidrio', VI);
  }
  // party walls between the houses
  for (const z of [13.5, 27.5]) caja(L, 5.45, H, 8.1, z, z + 0.2, 'ladrillo', BR);
}
