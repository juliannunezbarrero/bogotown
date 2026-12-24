export const medidas = { ancho: 6.9, fondo: 48.3, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5754f, BR2 = 0xa66a48, CON = 0x9a9a92, GRIS = 0xa9afaa;
  const MARCO = 0xd9d9d2, OSC = 0x3a3d3e, VID = 0x8b979b, VOSC = 0x4a555a, CUB = 0x8a857c;
  const H = 7.9, T = 8.25;

  // ---------- Main volumes ----------
  caja(0.55, 5.7, 0, H, 0, 2.6, 'ladrillo', BR);
  caja(0, 0.55, 0, 7.1, 0.7, 2.6, 'ladrillo', BR2);      // recessed lower strip at the left
  caja(0, 6.75, 0, H, 2.6, 6.6, 'ladrillo', BR);
  caja(0, 6.75, 0, 5.4, 6.6, 9.5, 'ladrillo', BR);       // lower floors, flush
  caja(0, 6.15, 5.4, H, 6.6, 9.5, 'ladrillo', BR);       // top floor, recessed
  caja(0, 5.5, 0, H, 9.5, 14.6, 'ladrillo', BR);
  caja(0, 6.65, 0, H, 14.6, 21.4, 'ladrillo', BR);
  caja(0, 5.35, 0, H, 21.4, 26.5, 'ladrillo', BR);
  caja(0, 6.5, 0, H, 26.5, 33.4, 'ladrillo', BR);
  caja(0, 6.45, 0, H, 33.4, 45.5, 'ladrillo', BR);
  caja(0, 5.1, 0, H, 45.5, 48.2, 'ladrillo', BR);

  // ---------- Oblique walls (following the lot) ----------
  // Panel on an oblique wall from A to B, t in metres along it, off = projection
  const obl = (w, t0, t1, y0, y1, off, mat, col) => {
    const dx = w[2] - w[0], dz = w[3] - w[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * off, nz = -ux * off;
    const xa = w[0] + ux * t0 + nx, za = w[1] + uz * t0 + nz;
    const xb = w[0] + ux * t1 + nx, zb = w[1] + uz * t1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  };
  const largo = w => Math.sqrt((w[2] - w[0]) * (w[2] - w[0]) + (w[3] - w[1]) * (w[3] - w[1]));
  const W1 = [5.7, 0, 6.75, 2.6];
  const W2 = [5.5, 9.5, 6.65, 14.6];
  const W3 = [6.45, 45.5, 5.1, 48.2];
  for (const w of [W1, W2, W3]) {
    obl(w, 0, largo(w), 0, T, 0, 'ladrillo', BR);
    obl(w, 0, largo(w), T - 0.1, T, 0.02, 'concreto', CON);
  }
  cuad([5.7, H, 0], [6.75, H, 2.6], [6.2, H, 2.6], [5.7, H, 2.6], 'concreto', CUB);
  cuad([5.5, H, 9.5], [6.65, H, 14.6], [6.0, H, 14.6], [5.5, H, 14.6], 'concreto', CUB);
  cuad([6.45, H, 45.5], [5.1, H, 48.2], [5.1, H, 47], [5.1, H, 45.5], 'concreto', CUB);

  // ---------- Roof surfaces and parapets ----------
  const cub = [[0.55, 5.7, 0, 2.6], [0, 6.75, 2.6, 6.6], [0, 6.15, 6.6, 9.5], [0, 5.5, 9.5, 14.6],
    [0, 6.65, 14.6, 21.4], [0, 5.35, 21.4, 26.5], [0, 6.5, 26.5, 33.4], [0, 6.45, 33.4, 45.5], [0, 5.1, 45.5, 48.2]];
  for (const c of cub) techo(c[0], c[1], c[2], c[3], H + 0.02, 'concreto', CUB);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, H, T - 0.06, z0, z1, 'ladrillo', BR);
    caja(x0, x1, T - 0.06, T, z0, z1, 'concreto', CON);
  };
  pret(0.55, 5.7, 0, 0.18);
  pret(0.55, 0.73, 0.18, 2.6);
  pret(0, 0.18, 2.6, 48.02);
  pret(0.18, 0.55, 2.6, 2.78);
  pret(6.57, 6.75, 2.6, 6.6);
  pret(5.97, 6.15, 6.6, 9.5);
  pret(5.5, 5.97, 9.32, 9.5);
  pret(6.47, 6.65, 14.6, 21.4);
  pret(5.35, 6.47, 21.22, 21.4);
  pret(5.17, 5.35, 21.4, 26.5);
  pret(5.35, 6.5, 26.5, 26.68);
  pret(6.32, 6.5, 26.68, 33.4);
  pret(6.27, 6.45, 33.4, 45.5);
  pret(0, 5.1, 48.02, 48.2);
  // party walls between the house units
  pret(0.18, 5.17, 23.9, 24.08);
  techo(0, 0.55, 0.7, 2.6, 7.12, 'concreto', CON);

  // ---------- Main facade: narrow vertical window strip ----------
  const a0 = 1.7, a1 = 2.6;
  pano('frente', a0, a1, 0.3, 7.35, -0.015, 'concreto', GRIS);
  ventana('frente', a0, a1, 5.4, 7.3, -0.02, {vidrio: VOSC, marco: CON, nx: 1, ny: 3});
  ventana('frente', a0, a1, 2.7, 4.0, -0.02, {vidrio: VOSC, marco: CON, nx: 1, ny: 2});
  ventana('frente', a0, a1, 0.4, 1.7, -0.02, {vidrio: VOSC, marco: CON, nx: 1, ny: 2});
  caja(a0 - 0.08, a1 + 0.08, 7.3, 7.5, -0.09, 0.02, 'concreto', CON);
  caja(a0 - 0.04, a1 + 0.04, 5.32, 5.4, -0.09, 0.02, 'concreto', CON);
  // rainwater head and downpipe at the left corner
  caja(0.32, 0.56, 6.4, 7.8, 0.35, 0.71, 'concreto', 0x74756f);
  caja(0.44, 0.56, 0, 6.4, 0.5, 0.62, 'metal', 0xc9c2b4);

  // ---------- Right side: windows with concrete lintels ----------
  const pisos = [[0.9, 2.2], [3.3, 4.65], [5.9, 7.3]];
  const vent = (p, z0, z1, y0, y1, nx) => {
    ventana('der', z0, z1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx, ny: 1});
    caja(p - 0.02, p + 0.08, y1, y1 + 0.18, z0 - 0.08, z1 + 0.08, 'concreto', CON);
    caja(p - 0.02, p + 0.08, y0 - 0.07, y0, z0 - 0.04, z1 + 0.04, 'concreto', CON);
  };
  // recessed top-floor window, flush ones below
  vent(6.15, 7.2, 8.8, 5.75, 7.2, 2);
  techo(6.15, 6.75, 6.6, 9.5, 5.42, 'concreto', CON);
  vent(6.75, 7.1, 8.9, 3.2, 4.65, 2);

  // oblique wall windows
  const ventObl = (w, t0, t1, y0, y1) => {
    const m = (t0 + t1) / 2;
    obl(w, t0, t1, y0, y1, 0.03, 'metal', MARCO);
    obl(w, t0 + 0.07, m - 0.03, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID);
    obl(w, m + 0.03, t1 - 0.07, y0 + 0.07, y1 - 0.07, 0.05, 'vidrio', VID);
    obl(w, t0 - 0.08, t1 + 0.08, y1, y1 + 0.18, 0.05, 'concreto', CON);
  };
  for (const f of pisos) {
    ventObl(W2, 1.7, 3.6, f[0], f[1]);
    vent(6.65, 15.3, 17.0, f[0], f[1], 2);
    vent(6.65, 18.4, 20.3, f[0], f[1], 2);
    vent(5.35, 23.0, 24.4, f[0], f[1], 2);
    vent(6.5, 27.6, 29.3, f[0], f[1], 2);
    vent(6.5, 30.8, 32.5, f[0], f[1], 2);
    vent(6.45, 34.6, 36.3, f[0], f[1], 2);
    vent(6.45, 38.2, 39.9, f[0], f[1], 2);
    vent(6.45, 41.8, 43.5, f[0], f[1], 2);
  }
  // slightly raised central bar on the last visible top window
  caja(6.63, 6.74, 6.88, 6.94, 18.45, 20.25, 'metal', MARCO);

  // entrance doors on the inner side
  const puerta = (p, z0) => {
    caja(p - 0.02, p + 0.05, 0, 2.2, z0, z0 + 1.05, 'liso', 0x5b4030);
    caja(p - 0.02, p + 0.2, 2.2, 2.36, z0 - 0.15, z0 + 1.2, 'concreto', CON);
  };
  puerta(6.75, 7.5);
  puerta(5.35, 25.1);

  // ---------- Chimneys ----------
  const chim = (x0, x1, z0, z1) => {
    caja(x0, x1, H, 8.7, z0, z1, 'ladrillo', BR2);
    caja(x0 + 0.12, x1 - 0.12, 8.7, 8.86, z0 + 0.12, z1 - 0.12, 'liso', OSC);
    caja(x0, x1, 8.86, 9.0, z0, z1, 'concreto', CON);
  };
  chim(5.75, 6.66, 20.4, 21.41);
  chim(5.5, 6.46, 44.3, 45.4);

  // ---------- Low blue-framed rooflights ----------
  const luz = (x0, x1, z0, z1) => {
    caja(x0, x1, H, 8.38, z0, z1, 'metal', 0x3f5f91);
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, 8.4, 'vidrio', 0x7f9bb5);
  };
  luz(3.2, 5.2, 11.0, 13.2);
  luz(3.4, 5.6, 17.4, 19.6);
  luz(3.2, 5.4, 35.5, 38.0);

  // ---------- Back ----------
  for (const f of pisos) {
    for (const x of [0.7, 3.0]) {
      ventana('fondo', x, x + 1.5, f[0], f[1], 48.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      caja(x - 0.08, x + 1.58, f[1], f[1] + 0.18, 48.18, 48.28, 'concreto', CON);
    }
  }
}
