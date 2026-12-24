export const medidas = { ancho: 9.2, fondo: 23.8, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5040, LAD2 = 0x74402f, LADC = 0x9a5d45, BL = 0xe6e4df, BL2 = 0xc9c8c6;
  const VID = 0x6f7c80, OSC = 0x2a2523, GRIS = 0x8b8780;
  const L = 0.06, R = 9.2, Q = 7.4, B = 14.7;
  const zG = 0.4, zU = 0.35, zD = 1.25, zE = 2.4;

  // Diamond lattice over a front-facing pane, clipped to its rectangle
  function rombos(x0, x1, y0, y1, z, paso, color){
    const s = 1.5, g = 0.022, h = y1 - y0 - g;
    const w = x1 - x0, extra = h / s;
    const n = Math.ceil((w + extra) / paso);
    for (let k = 1; k < n; k++){
      const c = x0 - extra + k * paso;
      const a = Math.max(x0, c), b = Math.min(x1, c + extra);
      if (b - a < 0.04) continue;
      const ya = y0 + s * (a - c), yb = y0 + s * (b - c);
      cuad([a, ya, z], [b, yb, z], [b, yb + g, z], [a, ya + g, z], 'liso', color);
      const ma = x0 + x1 - a, mb = x0 + x1 - b;
      cuad([ma, ya, z], [mb, yb, z], [mb, yb + g, z], [ma, ya + g, z], 'liso', color);
    }
  }

  // ---- Ground floor volumes ----
  caja(L, 6.2, 0, 2.75, zG, B, 'ladrillo', LADC);
  caja(6.2, 8.3, 0, 2.75, zE, B, 'ladrillo', LAD2);
  caja(8.3, R, 0, 2.75, zD, B, 'ladrillo', LAD);
  caja(L, 0.32, 0, 2.75, 0.1, zG, 'ladrillo', LAD);
  // entrance floor
  caja(6.2, Q, 0, 0.12, zG, zE, 'concreto', 0x9a958a);
  caja(Q, 8.3, 0, 0.12, zD, zE, 'concreto', 0x9a958a);

  // ---- Projecting brick band between floors ----
  caja(L, Q, 2.75, 3.6, 0, zD, 'ladrillo', LAD);
  caja(L, R, 2.75, 3.6, zD, B, 'ladrillo', LAD);
  // white fascias at the bottom of the band
  caja(L, Q, 2.67, 2.79, -0.05, 0.4, 'liso', BL);
  caja(Q, R, 2.67, 2.79, 1.12, 1.3, 'liso', BL);
  // white ledge on top of the band
  caja(L, Q, 3.58, 3.69, -0.05, zU, 'liso', BL);
  caja(Q, R, 3.5, 3.59, 1.12, zD, 'liso', BL);

  // ---- Upper floor ----
  caja(L, Q, 3.6, 5.95, zU, zD, 'ladrillo', LAD);
  caja(L, R, 3.6, 5.95, zD, B, 'ladrillo', LAD);
  // brick piers beside the windows
  caja(L, 0.84, 3.69, 5.3, 0.27, zU, 'ladrillo', LAD);
  caja(2.96, 3.79, 3.69, 5.3, 0.25, zU, 'ladrillo', LAD2);
  caja(6.26, Q, 3.69, 5.3, 0.25, zU, 'ladrillo', LAD2);
  // white lintels
  caja(L, Q, 5.3, 5.41, 0.12, zU, 'liso', BL);
  caja(Q, 8.95, 5.22, 5.32, 1.12, zD, 'liso', BL);

  // ---- Upper windows: fixed lattice pane plus narrow sashes ----
  const y0 = 3.86, y1 = 5.24;
  const op = {vidrio: VID, marco: BL, grosor: 0.07, saliente: 0.06};
  ventana('frente', 0.9, 1.2, y0, y1, zU, op);
  ventana('frente', 1.2, 2.9, y0, y1, zU, op);
  rombos(1.27, 2.83, y0 + 0.07, y1 - 0.07, zU - 0.045, 0.24, 0xd5d5d0);
  ventana('frente', 3.85, 5.65, y0, y1, zU, op);
  rombos(3.92, 5.58, y0 + 0.07, y1 - 0.07, zU - 0.045, 0.24, 0xd5d5d0);
  ventana('frente', 5.65, 6.2, y0, y1, zU, op);
  ventana('frente', 7.45, 8.38, 3.8, 5.2, zD, op);
  rombos(7.52, 8.31, 3.87, 5.13, zD - 0.045, 0.24, 0xa9adab);
  ventana('frente', 8.38, 8.88, 3.8, 5.2, zD, op);

  // ---- Garage ----
  const g0 = 0.36, g1 = 5.62;
  caja(g0, g1, 0, 2.67, zG - 0.05, zG, 'liso', BL);
  rejilla(g0 + 0.05, g1 - 0.05, 2.38, 2.63, 6, 1, (a, b, c, d) => {
    pano('frente', a + 0.03, b - 0.03, c, d, zG - 0.06, 'vidrio', 0x353b3d);
  });
  const mid = (g0 + g1) / 2;
  for (let h = 0; h < 2; h++){
    const a = h ? mid + 0.02 : g0 + 0.04, b = h ? g1 - 0.04 : mid - 0.02;
    const zp = zG - (h ? 0.09 : 0.12);
    caja(a, b, 0.04, 2.33, zp, zG - 0.04, 'liso', BL2);
    // frame of the leaf
    caja(a, b, 2.2, 2.33, zp - 0.03, zp, 'liso', BL);
    caja(a, b, 0.04, 0.24, zp - 0.03, zp, 'liso', BL);
    // vertical boards
    const n = 8, w = (b - a) / n;
    for (let i = 0; i <= n; i++){
      const c = a + i * w;
      caja(Math.max(a, c - 0.105), Math.min(b, c + 0.105), 0.24, 2.2, zp - 0.03, zp, 'liso', BL);
    }
  }
  pano('frente', mid - 0.02, mid + 0.02, 0.04, 2.33, zG - 0.055, 'liso', 0x55524e);

  // ---- Recessed entrance ----
  ventana('frente', 6.35, 7.0, 0.12, 2.5, zE, {vidrio: 0x2f3435, marco: OSC, grosor: 0.05});
  ventana('frente', 7.0, 7.65, 0.12, 2.5, zE, {vidrio: 0x2f3435, marco: OSC, grosor: 0.05});
  rombos(6.4, 6.95, 0.18, 2.44, zE - 0.05, 0.2, 0xd8d5cb);
  rombos(7.05, 7.6, 0.18, 2.44, zE - 0.05, 0.2, 0xd8d5cb);
  caja(6.93, 7.07, 1.05, 1.25, zE - 0.1, zE, 'metal', 0x1e1c1b);
  caja(7.68, 8.28, 0.12, 2.6, zE - 0.06, zE, 'ladrillo', 0x4e2c25);
  // wall lamp on the pier beside the garage
  caja(5.86, 6.0, 2.15, 2.4, zG - 0.14, zG, 'metal', 0x25282a);
  // emblem and number plate on the set-back band
  caja(7.95, 8.2, 3.02, 3.32, zD - 0.08, zD, 'metal', 0x4a3029);
  caja(8.05, 8.5, 2.81, 2.93, zD - 0.04, zD, 'liso', 0x4d5f68);

  // planter at the foot of the pier
  caja(5.7, 6.55, 0, 0.3, 0.02, 0.42, 'ladrillo', LAD);
  caja(5.67, 6.58, 0.3, 0.37, 0, 0.44, 'liso', BL);
  techo(5.75, 6.5, 0.07, 0.38, 0.375, 'liso', 0x40372a);

  // ---- Parapets and flat roof ----
  const p0 = 5.95, p1 = 6.3, t = 0.18;
  caja(L, Q, p0, p1, zU, zU + t, 'ladrillo', LAD);
  caja(Q - t, Q, p0, p1, zU + t, zD, 'ladrillo', LAD);
  caja(Q - t, R, p0, p1, zD, zD + t, 'ladrillo', LAD);
  caja(L, L + t, p0, p1, zU + t, B, 'ladrillo', LAD);
  caja(R - t, R, p0, p1, zD + t, B, 'ladrillo', LAD);
  caja(L + t, R - t, p0, p1, B - t, B, 'ladrillo', LAD);
  // soldier course along the top edge
  caja(L, Q, 6.06, 6.32, zU - 0.04, zU + t + 0.02, 'ladrillo', LAD2);
  caja(Q, R, 6.06, 6.32, zD - 0.04, zD + t + 0.02, 'ladrillo', LAD2);
  for (let x = L + 0.12; x < Q - 0.05; x += 0.12)
    pano('frente', x, x + 0.015, 6.07, 6.31, zU - 0.046, 'liso', 0x56332a);
  for (let x = Q + 0.12; x < R - 0.05; x += 0.12)
    pano('frente', x, x + 0.015, 6.07, 6.31, zD - 0.046, 'liso', 0x56332a);
  // taller pier at the left corner
  caja(L, 0.3, 5.41, 6.48, 0.24, 0.7, 'ladrillo', LAD2);
  // roof surfaces
  techo(L + t, Q - t, zU + t, zD + t, 5.97, 'concreto', GRIS);
  techo(L + t, R - t, zD + t, B - t, 5.97, 'concreto', GRIS);
  // greenish water tank
  caja(0.45, 1.25, 5.95, 6.62, 1.1, 1.9, 'liso', 0x5d6d5d);
  caja(0.55, 1.15, 6.62, 6.75, 1.2, 1.8, 'liso', 0x6c7c6a);
  // small floodlight on the parapet
  caja(5.35, 5.55, 6.32, 6.44, zU, zU + 0.14, 'metal', 0x3a3a3a);
  // skylight over the stairs
  caja(5.2, 6.8, 5.95, 6.25, 7, 8.6, 'liso', BL2);
  techo(5.3, 6.7, 7.1, 8.5, 6.26, 'vidrio', 0x87979c);

  // ---- Single-storey rear wing ----
  const wx0 = 0.12, wx1 = 4.4, wz = 23.65;
  caja(wx0, wx1, 0, 2.8, B, wz, 'ladrillo', LADC);
  caja(wx0, wx0 + 0.15, 2.8, 3.05, B, wz, 'ladrillo', LAD);
  caja(wx1 - 0.15, wx1, 2.8, 3.05, B, wz, 'ladrillo', LAD);
  caja(wx0 + 0.15, wx1 - 0.15, 2.8, 3.05, wz - 0.15, wz, 'ladrillo', LAD);
  techo(wx0 + 0.15, wx1 - 0.15, B, wz - 0.15, 2.82, 'concreto', GRIS);
  for (let i = 0; i < 3; i++){
    const z = 15.6 + i * 2.7;
    ventana('der', z, z + 1.7, 0.9, 2.3, wx1, {vidrio: VID, marco: BL, nx: 2});
  }
  ventana('fondo', 1.3, 3.2, 1.0, 2.3, wz, {vidrio: VID, marco: BL, nx: 2});

  // ---- Back facade of the main volume ----
  ventana('fondo', 5.1, 7.4, 0.1, 2.35, B, {vidrio: VID, marco: BL, nx: 3});
  ventana('fondo', 7.9, 8.75, 0.9, 2.35, B, {vidrio: VID, marco: BL});
  ventana('fondo', 0.9, 2.9, 3.9, 5.2, B, {vidrio: VID, marco: BL, nx: 3});
  ventana('fondo', 3.7, 5.7, 3.9, 5.2, B, {vidrio: VID, marco: BL, nx: 3});
  ventana('fondo', 6.6, 8.5, 3.9, 5.2, B, {vidrio: VID, marco: BL, nx: 3});
  caja(0.7, 8.7, 5.28, 5.38, B, B + 0.08, 'liso', BL);
}
