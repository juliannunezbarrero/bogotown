export const medidas = { ancho: 42.1, fondo: 19.3, alto: 19.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xa49c94, C2 = 0x9a928a, CL = 0xb0a8a0, DK = 0x5c534e, SOF = 0xb5b1ac;
  const G = 0x8fa3b0, GD = 0x3a4248, M = 0x2b2c2e, ROOF = 0x8b8781;
  const soffit = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- LEFT WING: folded blank concrete wall, set back ----------
  const HW = 17.7;
  caja(0, 5.3, 0, HW, 6.5, 12.1, 'concreto', C);
  const folds = 6, fw = 5.3 / folds;
  for (let i = 0; i < folds; i++) {
    const a = i * fw, m = a + fw * 0.5, b = a + fw, zv = 6.4, zp = 6.02;
    cuad([a, 0, zv], [m, 0, zp], [m, HW, zp], [a, HW, zv], 'concreto', CL);
    cuad([m, 0, zp], [b, 0, zv], [b, HW, zv], [m, HW, zp], 'concreto', C2);
    cuad([a, HW, zv], [m, HW, zp], [m, HW, 6.5], [a, HW, 6.5], 'concreto', DK);
    cuad([m, HW, zp], [b, HW, zv], [b, HW, 6.5], [m, HW, 6.5], 'concreto', DK);
  }
  cuad([0, 0, 6.4], [0, 0, 6.5], [0, HW, 6.5], [0, HW, 6.4], 'concreto', C);
  cuad([5.3, 0, 6.4], [5.3, 0, 6.5], [5.3, HW, 6.5], [5.3, HW, 6.4], 'concreto', C);
  techo(0.2, 5.1, 6.7, 11.9, HW + 0.02, 'concreto', ROOF);
  for (let r = 0; r < 4; r++) {
    const y = 3 + r * 3.7;
    ventana('fondo', 0.8, 2.3, y, y + 1.9, 12.1 - 0.0, { vidrio: G, marco: M, nx: 2, saliente: 0.04 });
    ventana('fondo', 3.0, 4.5, y, y + 1.9, 12.1 - 0.0, { vidrio: G, marco: M, nx: 2, saliente: 0.04 });
  }

  // ---------- RECESSED GLAZED LINK ----------
  caja(5.3, 7.3, 0, 17.1, 8, 10.2, 'concreto', 0x77706b);
  for (let r = 0; r < 3; r++) {
    const y = 6.6 + r * 3.7;
    ventana('frente', 5.4, 7.2, y + 1.15, y + 2.5, 8, { vidrio: G, marco: M });
    if (r < 2) pano('frente', 5.45, 7.15, y, y + 1.15, 7.96, 'liso', 0xd0c9c6);
    else ventana('frente', 5.4, 7.2, y, y + 1.15, 8, { vidrio: G, marco: M });
  }
  ventana('frente', 5.5, 7.1, 0, 2.6, 8, { vidrio: GD, marco: 0x1c1c1e, nx: 2, grosor: 0.1 });

  // ---------- CENTRAL BLOCK ----------
  const X0 = 7.3, X1 = 28.8, S = 4.8, T = 17.4, W = 0.7;
  caja(X0, X1, S, T, W, 10.2, 'concreto', C);
  // roof slab / cornice
  caja(7, X1, T, 18.2, 0, 10.2, 'concreto', C);
  soffit(7, X1, 0, W, T - 0.01, C2);
  soffit(7, 7.3, W, 10.2, T - 0.01, C2);
  techo(7.4, 28.4, 0.4, 9.8, 18.22, 'concreto', ROOF);
  caja(13, 17.5, 18.2, 19.1, 5, 8.5, 'concreto', C2);
  // ground floor, set back beneath the overhang
  caja(X0, 23, 0, S, 4.5, 10.2, 'concreto', DK);
  caja(23, X1, 2.5, S, 4.5, 10.2, 'concreto', 0x746a63);
  caja(23, X1, 0, 2.5, 8.6, 10.2, 'liso', 0x2a2726);
  soffit(23, X1, 4.5, 8.6, 2.49, 0x4a4542);
  soffit(X0, X1, W, 4.5, S - 0.01, SOF);
  // soffit light slots
  for (let i = 0; i < 6; i++) {
    const x = 9.2 + i * 3.3;
    cuad([x, S - 0.03, 1.6], [x + 0.07, S - 0.03, 1.6], [x + 0.07, S - 0.03, 3.4], [x, S - 0.03, 3.4], 'liso', 0x55504c);
  }
  // windows and signs above the garage
  [21.4, 23.5, 25.2, 27.1].forEach((x) => {
    ventana('frente', x, x + 1, 3.05, 4.45, 4.5, { vidrio: GD, marco: 0x1c1c1e });
  });
  aviso('frente', 24.0, 24.9, 2.58, 2.92, 4.46, 'VISITANTES', { fondo: 0xe4e4e4, tinta: 0x333333 });
  aviso('frente', 26.6, 27.6, 2.58, 2.92, 4.46, 'RESIDENTES', { fondo: 0xe4e4e4, tinta: 0x333333 });
  // lobby doors in the porch
  ventana('frente', 15.0, 17.2, 0, 2.6, 4.5, { vidrio: GD, marco: 0x1c1c1e, nx: 2 });

  // full-height piers
  const P = 3.3, PW = 0.7;
  for (let i = 0; i < 5; i++) {
    const x = 7 + i * P;
    caja(x, x + PW, 0, T, 0, W + 0.1, 'concreto', CL);
  }
  caja(28.2, 28.8, S, T, 0, W, 'concreto', CL);
  soffit(28.2, 28.8, 0, W, S - 0.01, C2);

  // hanging framed panels with the narrow windows
  const rows = [7.4, 11.0, 14.6], WH = 2.4;
  const panel = (a, b, blank, louver, lattice) => {
    const yb = 5.8, rib = 0.16, zi = 0.42, zr = 0.24;
    const ia = a + rib, ib = b - rib;
    caja(a, ia, yb, T, zr, W, 'concreto', CL);
    caja(ib, b, yb, T, zr, W, 'concreto', CL);
    // bevelled sill
    caja(ia, ib, yb, yb + 0.14, zr, W, 'concreto', CL);
    inclinado(ia, ib, yb + 0.14, zr, yb + 0.42, zi, 'concreto', 0xc0b9b1);
    soffit(a, b, zr, W, yb - 0.005, 0x6f6862);
    if (blank) {
      caja(ia, ib, yb + 0.14, T, zi, W, 'concreto', C);
      cuad([ib - 0.65, yb + 0.42, zi - 0.01], [ib, yb + 0.42, zr + 0.03], [ib, T, zr + 0.03], [ib - 0.65, T, zi - 0.01], 'concreto', C2);
      return;
    }
    const wb = ia + (ib - ia) * 0.7;
    caja(wb, ib, yb + 0.14, T, zi, W, 'concreto', C2);
    let y = yb + 0.14;
    rows.forEach((r, k) => {
      caja(ia, wb, y, r, zi, W, 'concreto', C);
      const o = { vidrio: G, marco: M, grosor: 0.06, saliente: 0.05 };
      if (k === 0 && louver) { o.vidrio = 0x24272a; o.ny = 10; }
      if (k === 0 && lattice) { o.nx = 3; o.ny = 6; o.grosor = 0.05; }
      ventana('frente', ia, wb, r, r + WH, W, o);
      soffit(ia, wb, zi, W, r + WH - 0.005, DK);
      y = r + WH;
    });
    caja(ia, wb, y, T, zi, W, 'concreto', C);
  };
  for (let i = 0; i < 4; i++) {
    const x = 7 + i * P + PW;
    panel(x + 0.35, x + P - PW - 0.3, false, i >= 2, false);
  }
  panel(21.4, 23.3, false, false, true);
  panel(23.8, 25.7, false, false, true);
  panel(26.2, 28.1, true, false, false);

  // left side: vertical ribs
  [1.6, 3.2, 4.8, 6.4].forEach((z) => caja(7, 7.3, S, T, z, z + 0.6, 'concreto', CL));
  [1.6, 3.2, 4.8, 6.4].forEach((z) => cuad([7, S, z], [7.3, S, z], [7.3, S, z + 0.6], [7, S, z + 0.6], 'concreto', C2));

  // back of the central block
  for (let i = 0; i < 6; i++) {
    const x = 8.6 + i * 3.35;
    rows.forEach((r) => ventana('fondo', x, x + 1.6, r, r + 2, 10.2, { vidrio: G, marco: M, nx: 2, saliente: 0.05 }));
    ventana('fondo', x, x + 1.6, 2.6, 4.1, 10.2, { vidrio: GD, marco: M, nx: 2, saliente: 0.05 });
  }

  // ---------- RIGHT CORNER BLOCK ----------
  const D = 12.2, CH = 11.35, F = 0.4, XR = 42, XI = 41.7, TOP = 15.6;
  caja(28.8, XI, 0, D, F, 12.3, 'concreto', C);
  const fl = [3.0, 6.2, 9.4], wh = 1.75;
  // front: recessed window channels between broad piers
  const cols = [[30.9, 32.8], [34.9, 36.8], [38.9, 40.8]];
  let px = 28.8;
  cols.forEach(([a, b]) => {
    caja(px, a, 0, CH, 0, F, 'concreto', C);
    caja(a, a + 0.15, 0, CH, 0.2, F, 'concreto', CL);
    fl.forEach((y) => ventana('frente', a + 0.15, b, y, y + wh, F, { vidrio: 0x6f808b, marco: M, nx: 2, grosor: 0.08 }));
    soffit(a, b, 0, F, CH - 0.005, C2);
    px = b;
  });
  caja(px, XR, 0, CH, 0, F, 'concreto', C);
  caja(28.8, XR, CH, D, 0, F, 'concreto', C);

  // right side: two window channels
  const sc = [[3.2, 5.1], [6.4, 8.3]];
  let pz = F;
  sc.forEach(([a, b]) => {
    caja(XI, XR, 0, CH, pz, a, 'concreto', C);
    caja(XI, XI + 0.15, 0, CH, b - 0.15, b, 'concreto', CL);
    fl.forEach((y) => ventana('der', a, b - 0.15, y, y + wh, XI, { vidrio: G, marco: M, nx: 2, grosor: 0.08 }));
    soffit(XI, XR, a, b, CH - 0.005, C2);
    pz = b;
  });
  caja(XI, XR, 0, CH, pz, 12.3, 'concreto', C);
  caja(XI, XR, CH, D, F, 12.3, 'concreto', C);

  // roof terrace and its big concrete frame
  techo(29, 41.8, 0.8, 12, D + 0.02, 'concreto', 0x9c948b);
  caja(28.8, 29.5, D, 14.1, 0, 0.7, 'concreto', C);
  caja(41.4, XR, D, 14.1, 0, 0.7, 'concreto', C);
  caja(28.8, XR, 14.1, TOP, 0, 0.7, 'concreto', C);
  soffit(29.5, 41.4, 0, 0.7, 14.09, C2);
  caja(41.4, XR, D, TOP, 0.7, 2.6, 'concreto', C);
  ventana('frente', 29.5, 41.4, D, 14.05, 0.5, { vidrio: 0x9db0ba, marco: 0x6a6d6e, nx: 9, grosor: 0.03, saliente: 0.03 });
  pano('fondo', 29.5, 41.4, D, 14.05, 0.54, 'vidrio', 0x9db0ba);
  baranda('der', 2.6, 10, D, 41.9, { alto: 1.25, color: 0x8a8d8e, vidrio: 0xa9bcc4 });
  // back wall and corner of the terrace
  caja(41.4, XR, D, TOP - 0.2, 10, 12.3, 'concreto', C);
  caja(35, 41.4, D, TOP - 0.2, 11.8, 12.3, 'concreto', C);
  baranda('fondo', 28.9, 35, D, 12.2, { alto: 1.1, color: 0x8a8d8e, vidrio: 0xa9bcc4 });
  // shade sail
  cuad([41.6, 15.3, 0.65], [33.5, 15.2, 0.65], [36, 14.5, 11.85], [41.5, 14.9, 10.1], 'liso', 0xb9b4ae);

  // back windows above the low wing
  for (let i = 0; i < 3; i++) {
    const x = 30.2 + i * 3.9;
    ventana('fondo', x, x + 1.9, 9.4, 11.15, 12.3, { vidrio: G, marco: M, nx: 2 });
  }

  // ---------- LOW REAR WING ----------
  const HL = 6.8;
  caja(28.8, 40.5, 0, HL, 12.3, 19.1, 'concreto', 0xb3ada8);
  techo(29, 40.3, 12.4, 18.9, HL + 0.02, 'concreto', ROOF);
  [13.2, 14.65, 16.3, 17.75].forEach((z, i) => {
    ventana('der', z, z + 0.92, 3.1, 4.6, 40.5, {
      vidrio: i < 2 ? 0x59646b : 0xb4bfc2, marco: M, grosor: 0.08
    });
  });
  caja(40.5, 40.6, 0, HL, 18.82, 19.1, 'metal', 0x2e3238);
  baranda('der', 12.4, 19.0, HL, 40.4, { alto: 0.75, color: M, cada: 0.2 });
  baranda('fondo', 28.9, 40.4, HL, 19.0, { alto: 0.75, color: M, cada: 0.4 });
  baranda('izq', 12.4, 19.0, HL, 28.9, { alto: 0.75, color: M, cada: 0.4 });
  for (let i = 0; i < 3; i++) {
    const x = 30.4 + i * 3.5;
    ventana('fondo', x, x + 1.4, 3.1, 4.6, 19.1, { vidrio: G, marco: M, nx: 2 });
  }
}
