export const medidas = { ancho: 15.3, fondo: 12.9, alto: 10.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa65f45, LAD2 = 0x97543d, BLANCO = 0xe6e6e1, VERDE = 0x7fa678, VERDE2 = 0x5f8b78;
  const VID = 0x46545c, OSC = 0x2b2c2e, GRIS = 0xb9b7b0;

  // ---------- helpers ----------
  // diagonal security lattice on a front-facing plane
  function celosia(a0, a1, y0, y1, z, paso, t) {
    const h = y1 - y0;
    for (let c = a0 - h + paso / 2; c < a1; c += paso) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + h);
      if (xb - xa < 0.06) continue;
      const u0 = xa - c, u1 = xb - c;
      cuad([xa, y0 + u0 - t, z], [xb, y0 + u1 - t, z], [xb, y0 + u1 + t, z], [xa, y0 + u0 + t, z], 'liso', BLANCO);
      cuad([xa, y1 - u0 - t, z], [xb, y1 - u1 - t, z], [xb, y1 - u1 + t, z], [xa, y1 - u0 + t, z], 'liso', BLANCO);
    }
  }
  // white vertical-bar gate
  function porton(a0, a1, y0, y1, z) {
    pano('frente', a0, a1, y0, y1, z - 0.02, 'liso', 0x55585a);
    caja(a0, a1, y1 - 0.1, y1, z - 0.09, z, 'liso', BLANCO);
    caja(a0, a1, y0, y0 + 0.55, z - 0.09, z, 'liso', BLANCO);
    caja(a0, a1, y0 + 1.25, y0 + 1.33, z - 0.09, z, 'liso', BLANCO);
    const n = Math.max(2, Math.round((a1 - a0) / 0.17));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.05) * i / n;
      caja(x, x + 0.05, y0, y1, z - 0.08, z, 'liso', BLANCO);
    }
  }

  // ---------- main volumes ----------
  caja(4.4, 6.9, 0, 8.1, 0, 12.9, 'ladrillo', LAD);        // flat-roofed left bay
  caja(6.9, 9.4, 0, 7.2, 0, 12.9, 'ladrillo', LAD);        // middle bay
  caja(9.4, 15.1, 0, 8.0, 0, 12.9, 'ladrillo', LAD);       // gabled bay
  caja(6.7, 9.6, 7.0, 9.4, 2.5, 9.0, 'ladrillo', LAD2);    // raised brick block behind

  // flat roof: finish and low parapet
  techo(4.55, 6.7, 0.15, 12.75, 8.12, 'concreto', 0x8f8b84);
  caja(4.4, 6.9, 8.1, 8.25, 0, 0.15, 'ladrillo', LAD2);
  caja(4.4, 4.55, 8.1, 8.25, 0.15, 12.9, 'ladrillo', LAD2);
  caja(4.55, 6.9, 8.1, 8.25, 12.75, 12.9, 'ladrillo', LAD2);
  techo(6.8, 9.5, 2.6, 8.9, 9.42, 'concreto', 0x8f8b84);
  techo(6.9, 9.4, 9.0, 12.9, 7.22, 'concreto', 0x8f8b84);

  // satellite dish
  caja(4.75, 4.81, 8.1, 8.7, 0.6, 0.66, 'metal', 0x6a6c6e);
  cuad([4.5, 8.6, 0.55], [5.0, 8.5, 0.55], [5.1, 8.95, 0.7], [4.6, 9.05, 0.7], 'metal', 0x6a6c6e);

  // ---------- middle bay lean-to roof ----------
  inclinado(6.9, 9.4, 7.25, -0.35, 8.1, 2.5, 'metal', VERDE);
  caja(6.85, 9.4, 7.02, 7.25, -0.35, 0, 'liso', BLANCO);

  // ---------- gable roof ----------
  const xe0 = 9.1, xc = 12.2, xe1 = 15.3, ye = 7.8, yr = 10.6, zf = -0.5, zb = 12.9;
  const k = (yr - ye) / (xc - xe0);
  const g = 0.28;
  cuad([xe0, ye, zf], [xc, yr, zf], [xc, yr, zb], [xe0, ye, zb], 'metal', VERDE);
  cuad([xc, yr, zf], [xe1, ye, zf], [xe1, ye, zb], [xc, yr, zb], 'metal', VERDE);
  // white bargeboards, soffits and eaves
  for (const z of [zf, zb]) {
    cuad([xe0, ye - g, z], [xc, yr - g, z], [xc, yr, z], [xe0, ye, z], 'liso', BLANCO);
    cuad([xc, yr - g, z], [xe1, ye - g, z], [xe1, ye, z], [xc, yr, z], 'liso', BLANCO);
  }
  cuad([xe0, ye - g, zf], [xc, yr - g, zf], [xc, yr - g, 0], [xe0, ye - g, 0], 'liso', BLANCO);
  cuad([xc, yr - g, zf], [xe1, ye - g, zf], [xe1, ye - g, 0], [xc, yr - g, 0], 'liso', BLANCO);
  cuad([xe0, ye - g, zf], [xe0, ye, zf], [xe0, ye, zb], [xe0, ye - g, zb], 'liso', BLANCO);
  cuad([xe1, ye - g, zf], [xe1, ye, zf], [xe1, ye, zb], [xe1, ye - g, zb], 'liso', BLANCO);
  cuad([15.1, ye - g, 0], [xe1, ye - g, 0], [xe1, ye - g, zb], [15.1, ye - g, zb], 'liso', BLANCO);

  // brick gable ends
  for (const z of [0, 12.88]) {
    cuad([9.4, 7.95, z], [xc, 7.95, z], [xc, yr - 0.03, z], [9.4, ye + 0.3 * k - 0.03, z], 'ladrillo', LAD);
    cuad([xc, 7.95, z], [15.1, 7.95, z], [15.1, ye + 0.2 * k - 0.03, z], [xc, yr - 0.03, z], 'ladrillo', LAD);
  }

  // white projecting band under the attic
  caja(9.2, 15.3, 7.0, 7.25, -0.4, 0, 'liso', BLANCO);

  // attic glazing following the gable
  const gx0 = 10.2, gx1 = 14.2, gy = 7.55, gs = 8.45, gt = gs + 2 * k;
  cuad([gx0, gy, -0.04], [xc, gy, -0.04], [xc, gt, -0.04], [gx0, gs, -0.04], 'vidrio', 0x65747c);
  cuad([xc, gy, -0.04], [gx1, gy, -0.04], [gx1, gs, -0.04], [xc, gt, -0.04], 'vidrio', 0x65747c);
  cuad([gx0, gs - 0.05, -0.09], [xc, gt - 0.05, -0.09], [xc, gt + 0.05, -0.09], [gx0, gs + 0.05, -0.09], 'liso', BLANCO);
  cuad([xc, gt - 0.05, -0.09], [gx1, gs - 0.05, -0.09], [gx1, gs + 0.05, -0.09], [xc, gt + 0.05, -0.09], 'liso', BLANCO);
  caja(gx0, gx1, gy - 0.08, gy, -0.12, 0, 'liso', BLANCO);
  caja(gx0, gx1, 8.92, 8.99, -0.09, 0, 'liso', BLANCO);
  for (const x of [gx0, 10.85, 11.75, 12.65, 13.55, gx1 - 0.07]) {
    const yt = gs + (2 - Math.abs(x + 0.035 - xc)) * k;
    caja(x, x + 0.07, gy, Math.min(yt, (x === gx0 || x === gx1 - 0.07) ? yt : 8.95), -0.09, 0, 'liso', BLANCO);
  }

  // ---------- front windows, left bay ----------
  ventana('frente', 4.7, 6.6, 6.0, 6.65, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(4.6, 6.7, 6.68, 6.8, -0.14, 0, 'liso', BLANCO);
  caja(4.6, 6.7, 5.88, 5.98, -0.14, 0, 'liso', BLANCO);
  ventana('frente', 4.75, 6.65, 3.4, 4.05, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  celosia(4.82, 6.58, 3.47, 3.98, -0.05, 0.3, 0.012);
  caja(4.65, 6.75, 4.07, 4.17, -0.14, 0, 'liso', BLANCO);
  caja(4.65, 6.75, 3.28, 3.38, -0.14, 0, 'liso', BLANCO);

  // ---------- front windows, middle bay ----------
  ventana('frente', 7.1, 7.5, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 7.5, 8.6, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 8.6, 9.05, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO, nx: 1, ny: 3});
  caja(7.0, 9.15, 5.28, 5.38, -0.14, 0, 'liso', BLANCO);
  ventana('frente', 7.15, 7.6, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 7.6, 9.15, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  celosia(7.22, 9.08, 2.97, 4.03, -0.05, 0.3, 0.012);
  caja(7.05, 9.25, 2.78, 2.88, -0.14, 0, 'liso', BLANCO);

  // ---------- front windows, gabled bay ----------
  ventana('frente', 10.15, 10.7, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 10.7, 12.35, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 12.35, 13.8, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 13.8, 14.35, 5.4, 6.7, 0, {vidrio: VID, marco: BLANCO});
  caja(10.05, 14.45, 5.28, 5.38, -0.14, 0, 'liso', BLANCO);
  ventana('frente', 10.2, 10.75, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO});
  ventana('frente', 10.75, 12.4, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 12.4, 14.05, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('frente', 14.05, 14.6, 2.9, 4.1, 0, {vidrio: VID, marco: BLANCO});
  celosia(10.27, 14.53, 2.97, 4.03, -0.05, 0.3, 0.012);
  caja(10.1, 14.7, 2.78, 2.88, -0.14, 0, 'liso', BLANCO);

  // rental sign
  caja(10.75, 14.05, 4.45, 5.1, -0.06, 0, 'liso', 0xc77950);
  aviso('frente', 10.77, 14.03, 4.47, 5.08, -0.08, 'Se Arrienda', {fondo: 0xc77950, tinta: 0x3a2a24});

  // small wall lamps and downpipe
  for (const x of [6.95, 9.65]) caja(x, x + 0.14, 4.75, 4.9, -0.14, 0, 'liso', BLANCO);
  caja(14.9, 15.0, 0, 7.0, -0.1, 0, 'metal', GRIS);

  // ---------- ground floor ----------
  caja(4.4, 15.1, 2.4, 2.6, -0.1, 0, 'liso', BLANCO);
  pano('frente', 4.65, 7.0, 0, 2.35, -0.02, 'liso', OSC);
  caja(4.55, 7.3, 2.2, 2.4, -0.8, 0, 'metal', OSC);          // dark canopy
  ventana('frente', 5.85, 6.9, 0.9, 2.1, -0.02, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  caja(4.8, 5.7, 0, 2.1, -0.08, 0, 'liso', 0x4a3a30);        // entrance door
  caja(5.55, 5.6, 0.95, 1.15, -0.12, 0, 'metal', GRIS);
  porton(7.35, 9.3, 0, 2.2, 0);
  porton(9.65, 12.1, 0, 2.2, 0);
  porton(12.35, 14.8, 0, 2.2, 0);

  // ---------- recessed left annex ----------
  const za = 6.75;
  caja(0, 4.4, 0, 6.4, za, 12.9, 'ladrillo', LAD);
  inclinado(0, 4.4, 6.5, 6.5, 7.2, 12.9, 'metal', VERDE2);
  caja(0, 4.4, 6.32, 6.5, 6.52, za, 'liso', 0x6f8f80);
  cuad([0, 6.38, za], [0, 6.38, 12.9], [0, 7.2, 12.9], [0, 6.52, za], 'ladrillo', LAD);
  cuad([0, 6.38, 12.9], [4.4, 6.38, 12.9], [4.4, 7.2, 12.9], [0, 7.2, 12.9], 'ladrillo', LAD);
  for (let i = 1; i < 9; i++) {                             // roof sheet ribs
    const x = i * 0.49;
    cuad([x, 6.52, 6.5], [x + 0.05, 6.52, 6.5], [x + 0.05, 7.22, 12.88], [x, 7.22, 12.88], 'metal', 0x4f7768);
  }
  // large latticed window
  ventana('frente', 0.35, 4.05, 3.95, 6.15, za, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  celosia(0.42, 3.98, 4.02, 6.08, za - 0.05, 0.36, 0.018);
  caja(0, 4.35, 3.25, 3.75, za - 0.2, za, 'liso', BLANCO);
  // garage with white grille
  pano('frente', 0.25, 4.15, 0, 3.1, za - 0.02, 'liso', OSC);
  ventana('frente', 0.25, 4.15, 2.15, 3.1, za - 0.02, {vidrio: VID, marco: BLANCO, nx: 6, ny: 2});
  porton(0.25, 2.15, 0, 2.1, za);
  porton(2.25, 4.15, 0, 2.1, za);
  caja(4.2, 4.3, 0, 6.35, za - 0.1, za, 'metal', GRIS);

  // ---------- rear (inferred) ----------
  const m = {vidrio: VID, marco: BLANCO, nx: 2, ny: 1, saliente: 0};
  const zt = 12.9;
  for (const y of [0.9, 3.2, 5.5]) {
    ventana('fondo', 5.0, 6.4, y, y + 1.1, zt, m);
    ventana('fondo', 7.4, 8.9, y, y + 1.1, zt, m);
    ventana('fondo', 10.2, 11.8, y, y + 1.1, zt, m);
    ventana('fondo', 12.7, 14.3, y, y + 1.1, zt, m);
  }
  ventana('fondo', 1.2, 3.2, 4.2, 5.4, zt, m);
  pano('fondo', 1.6, 2.6, 0, 2.1, zt, 'metal', 0x6a6c6e);

  // ---------- right side (inferred, mostly blank wall) ----------
  for (const y of [3.3, 5.6]) {
    ventana('der', 4.2, 5.2, y, y + 0.8, 15.1, {vidrio: VID, marco: BLANCO});
    ventana('der', 8.4, 9.4, y, y + 0.8, 15.1, {vidrio: VID, marco: BLANCO});
  }
}
