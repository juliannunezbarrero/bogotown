export const medidas = { ancho: 22.2, fondo: 32.0, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc39d84, BR2 = 0xb08870, GR = 0x5f6166, WH = 0xd6d3cc, FR = 0x1b1c1f;
  const DK = 0x55636e, LT = 0xc3c8c8, MID = 0x87939a, WOOD = 0x3d271d, WOODB = 0x17100d;
  const S = 3.2, R = 14.5, H = 15.5;
  const X0 = 0.05, XR = 20.7, ZF = 0.1;
  const F = i => 3.4 + 2.75 * i;
  const P = z => 22.12 - 0.6 * (z - 12.5) / 16.3; // oblique side facade
  const tint = k => [DK, LT, MID, LT, DK, MID, DK][k % 7];

  // ---------- ground floor (set back under the upper floors) ----------
  caja(X0, 20.2, 0, S, 0.8, 12.5, 'ladrillo', BR);
  caja(X0, XR, 0, S, 12.5, 15.5, 'ladrillo', BR);
  caja(5.7, XR, 0, S, 15.5, 20.5, 'ladrillo', BR);
  caja(0.2, XR, 0, S, 20.5, 27.9, 'ladrillo', BR);
  caja(16.05, XR, 0, S, 27.9, 31.9, 'ladrillo', BR);

  // ---------- upper volumes ----------
  caja(X0, 4.1, S, R, ZF, 1.7, 'ladrillo', BR);
  caja(11.2, XR, S, R, ZF, 1.7, 'ladrillo', BR);
  caja(X0, XR, S, R, 1.7, 8.8, 'ladrillo', BR);
  caja(X0, 19.2, S, R, 8.8, 12.5, 'ladrillo', BR);
  caja(X0, XR, S, R, 12.5, 15.5, 'ladrillo', BR);
  caja(5.7, XR, S, R, 15.5, 20.5, 'ladrillo', BR);
  caja(0.2, XR, S, R, 20.5, 27.9, 'ladrillo', BR);
  caja(16.05, XR, S, R, 27.9, 31.9, 'ladrillo', BR);
  // projecting corner bay on the main street
  caja(18.7, XR, S, H, -0.5, ZF, 'ladrillo', BR);
  // projecting oblique block on the side street
  caja(XR, 21.4, S, H, 12.5, 28.8, 'ladrillo', BR);
  cuad([P(12.5), S, 12.5], [P(28.8), S, 28.8], [P(28.8), H, 28.8], [P(12.5), H, 12.5], 'ladrillo', BR);
  cuad([21.4, S, 12.5], [P(12.5), S, 12.5], [P(12.5), H, 12.5], [21.4, H, 12.5], 'ladrillo', BR);
  cuad([21.4, S, 28.8], [P(28.8), S, 28.8], [P(28.8), H, 28.8], [21.4, H, 28.8], 'ladrillo', BR);
  cuad([21.3, H + 0.01, 12.5], [P(12.5), H + 0.01, 12.5], [P(28.8), H + 0.01, 28.8], [21.3, H + 0.01, 28.8], 'ladrillo', BR2);

  // soffits
  const sof = (x0, x1, z0, z1, y) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', WH);
  sof(X0, XR, ZF, 0.8, S - 0.02);
  sof(18.7, XR, -0.5, ZF, S - 0.02);
  sof(20.2, XR, 0.8, 12.5, S - 0.02);
  cuad([XR, S - 0.02, 12.5], [P(12.5), S - 0.02, 12.5], [P(28.8), S - 0.02, 28.8], [XR, S - 0.02, 28.8], 'liso', WH);

  // pale slab edge and soldier course
  const edge = (a0, a1, p, cara) => {
    const s = cara === 'der' ? 1 : -1;
    pano(cara, a0, a1, S - 0.02, S + 0.09, p + s * 0.03, 'liso', WH);
    pano(cara, a0, a1, S + 0.09, S + 0.33, p + s * 0.02, 'ladrillo', BR2);
  };
  edge(X0, 4.1, ZF, 'frente');
  edge(11.2, 18.7, ZF, 'frente');
  edge(18.7, XR, -0.5, 'frente');
  edge(-0.5, 8.8, XR, 'der');
  const obl = (z0, z1, y0, y1, o, mat, col) =>
    cuad([P(z0) + o, y0, z0], [P(z1) + o, y0, z1], [P(z1) + o, y1, z1], [P(z0) + o, y1, z0], mat, col);
  obl(12.5, 28.8, S - 0.02, S + 0.09, 0.03, 'liso', WH);
  obl(12.5, 28.8, S + 0.09, S + 0.33, 0.02, 'ladrillo', BR2);

  // ---------- parapets ----------
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, H, z0, z1, 'ladrillo', BR);
    techo(x0, x1, z0, z1, H + 0.01, 'ladrillo', BR2);
  };
  par(X0, 4.1, ZF, 0.3);
  par(3.9, 4.1, 0.3, 1.7);
  par(11.2, 18.7, ZF, 0.3);
  par(11.2, 11.4, 0.3, 1.7);
  techo(18.7, XR, -0.5, ZF, H + 0.01, 'ladrillo', BR2);
  par(20.5, XR, ZF, 8.8);
  par(19.2, 20.5, 8.6, 8.8);
  par(19.2, XR, 12.5, 12.7);
  par(X0, 0.25, 0.3, 15.5);
  par(0.25, 5.7, 15.3, 15.5);
  par(5.7, 5.9, 15.3, 20.7);
  par(0.2, 5.7, 20.5, 20.7);
  par(0.2, 0.4, 20.7, 27.9);
  par(0.4, 16.05, 27.7, 27.9);
  par(16.05, XR, 28.6, 28.8);
  par(16.05, 16.25, 27.7, 28.6);
  // roof surface
  const RF = 0x8b8780;
  techo(0.25, 20.5, 1.7, 8.6, R + 0.02, 'concreto', RF);
  techo(0.25, 19.2, 8.6, 15.3, R + 0.02, 'concreto', RF);
  techo(19.2, XR, 12.7, 15.3, R + 0.02, 'concreto', RF);
  techo(5.9, XR, 15.3, 20.7, R + 0.02, 'concreto', RF);
  techo(0.4, XR, 20.7, 27.7, R + 0.02, 'concreto', RF);
  techo(16.25, XR, 27.7, 28.6, R + 0.02, 'concreto', RF);
  techo(16.05, XR, 28.8, 31.9, R + 0.02, 'ladrillo', BR2);
  // stair / lift housing and chimney
  caja(9, 13, R, 16.6, 14, 18.5, 'liso', 0x85868a);
  ventana('der', 15, 16, R + 0.7, R + 1.5, 13, {vidrio: DK, marco: FR});
  caja(7.15, 7.8, R, 16.2, 1.7, 2.4, 'ladrillo', BR);
  caja(7.1, 7.85, 16.2, 16.3, 1.65, 2.45, 'concreto', GR);

  // ---------- main facade windows ----------
  const winF = (x0, x1, y0, y1, p, v, nx) => {
    ventana('frente', x0, x1, y0, y1, p, {vidrio: v, marco: FR, nx: nx, ny: 1});
    caja(x0 - 0.06, x1 + 0.06, y0 - 0.12, y0, p - 0.07, p, 'ladrillo', BR2);
  };
  for (let i = 0; i < 4; i++) {
    const y0 = F(i) + 0.95, y1 = F(i) + 2.45;
    winF(0.7, 3.05, y0, y1, ZF, tint(i + 1), 2);
    winF(12.0, 14.1, y0, y1, ZF, tint(i * 2 + 1), 2);
    winF(15.0, 17.15, y0, y1, ZF, tint(i * 3), 2);
    ventana('frente', 17.85, 18.3, F(i) + 1.55, F(i) + 2.05, ZF, {vidrio: 0x2b3238, marco: FR, grosor: 0.05});
    // corner bay window turning the corner
    winF(19.0, XR, y0, y1, -0.5, tint(i + 3), 2);
    ventana('der', -0.5, 0.45, y0, y1, XR, {vidrio: tint(i + 3), marco: FR});
  }

  // ---------- front balconies ----------
  for (let i = 0; i < 4; i++) {
    const y = F(i);
    caja(4.1, 11.2, y - 0.25, y + 0.3, 0.0, 1.7, 'liso', GR);
    sof(4.1, 11.2, 0.0, 1.7, y - 0.27);
    pano('frente', 4.1, 11.2, y - 0.25, y - 0.17, -0.02, 'liso', WH);
    const b = [[4.15, 7.3], [7.6, 11.15]];
    for (let k = 0; k < 2; k++) {
      const a = b[k][0], c = b[k][1];
      ventana('frente', a + 0.05, c - 0.15, y + 0.3, y + 2.3, 1.7, {vidrio: tint(i * 2 + k + 1), marco: FR, nx: 2, ny: 1});
      baranda('frente', a, c, y + 0.3, 0.08, {alto: 0.85, color: 0x3a2b27, cada: 0.8});
      for (let h = 1; h < 5; h++)
        caja(a, c, y + 0.3 + h * 0.16, y + 0.325 + h * 0.16, 0.07, 0.095, 'metal', 0x3a2b27);
    }
  }
  caja(7.3, 7.6, S - 0.05, R + 0.3, -0.03, 1.72, 'liso', GR);
  // pergola glass over top balconies + roof terrace railing
  const slope = (x0, x1, o, mat, col) =>
    cuad([x0, 14.0 + o, 0.0], [x1, 14.0 + o, 0.0], [x1, 14.45 + o, 1.7], [x0, 14.45 + o, 1.7], mat, col);
  slope(4.1, 7.3, 0, 'liso', 0xb9bebe);
  slope(7.6, 11.2, 0, 'liso', 0xb9bebe);
  for (let k = 0; k < 4; k++) {
    slope(4.1 + k * 1.04, 4.18 + k * 1.04, -0.04, 'metal', FR);
    slope(7.6 + k * 1.17, 7.68 + k * 1.17, -0.04, 'metal', FR);
  }
  caja(4.1, 11.2, 13.92, 14.04, -0.02, 0.06, 'metal', FR);
  baranda('frente', 4.1, 11.2, R, 1.8, {alto: 0.9, color: FR, cada: 0.7});
  caja(4.4, 7.0, R, R + 0.55, 1.95, 2.3, 'liso', 0x5d7440);
  caja(8.1, 10.9, R, R + 0.5, 1.95, 2.3, 'liso', 0x5d7440);

  // ---------- ground floor, main street ----------
  const garF = (x0, x1, p) => {
    pano('frente', x0, x1, 0, 3.05, p - 0.02, 'liso', WOODB);
    for (let y = 0.08; y < 2.95; y += 0.19) caja(x0, x1, y, y + 0.12, p - 0.07, p, 'metal', WOOD);
    for (let k = 0; k <= 4; k++) {
      const x = x0 + (x1 - x0 - 0.08) * k / 4;
      caja(x, x + 0.08, 0, 3.05, p - 0.1, p, 'metal', WOOD);
    }
  };
  const garD = (z0, z1, p) => {
    pano('der', z0, z1, 0, 3.05, p + 0.02, 'liso', WOODB);
    for (let y = 0.08; y < 2.95; y += 0.19) caja(p, p + 0.07, y, y + 0.12, z0, z1, 'metal', WOOD);
    for (let k = 0; k <= 4; k++) {
      const z = z0 + (z1 - z0 - 0.08) * k / 4;
      caja(p, p + 0.1, 0, 3.05, z, z + 0.08, 'metal', WOOD);
    }
  };
  caja(X0, 0.4, 0, S, 0.35, 0.8, 'liso', GR);
  garF(0.4, 4.05, 0.8);
  aviso('frente', 2.2, 2.6, 2.05, 2.3, 0.68, 'AVISO', {fondo: 0xe3c62c, tinta: 0x222222});
  caja(4.05, 7.3, 0, 0.35, 0.74, 0.8, 'concreto', 0x7a7a7c);
  caja(7.3, 7.65, 0, S, 0.55, 0.8, 'liso', GR);
  caja(7.65, 14.6, 0, 0.35, 0.7, 0.8, 'concreto', 0x7a7a7c);
  ventana('frente', 7.65, 14.6, 0.35, 3.1, 0.8, {vidrio: 0x14352a, marco: FR, nx: 3, ny: 1});
  // bamboo graphics on the shop glass
  const G1 = 0x2f9a3c, G2 = 0x4fb848;
  const bambF = (x, h) => {
    pano('frente', x, x + 0.07, 0.42, 0.42 + h, 0.71, 'liso', G2);
    for (let k = 0; k < 4; k++) {
      const y = 0.6 + h * (k + 1) / 5, s = k % 2 ? 1 : -1;
      cuad([x, y, 0.705], [x + s * 0.3, y + 0.05, 0.705], [x + s * 0.42, y + 0.24, 0.705], [x + s * 0.1, y + 0.13, 0.705], 'liso', G1);
    }
  };
  [[8.1, 2.1], [8.45, 1.5], [8.9, 1.8], [10.9, 1.1], [11.4, 1.6], [11.75, 1.9], [13.0, 1.3], [13.5, 1.8], [13.95, 1.5]]
    .forEach(q => bambF(q[0], q[1]));
  aviso('frente', 11.65, 13.05, 2.5, 2.92, 0.7, 'GREEN', {fondo: 0x14352a, tinta: 0xe8ece8});
  caja(14.6, 15.0, 0, S, 0.5, 0.8, 'liso', GR);
  garF(15.0, 19.85, 0.8);
  caja(19.85, 20.25, 0, S, 0.5, 0.85, 'liso', GR);

  // ---------- ground floor, side street ----------
  caja(20.2, 20.3, 0, 0.45, 0.85, 12.5, 'ladrillo', BR2);
  ventana('der', 1.6, 5.8, 0.45, 3.1, 20.2, {vidrio: 0x14352a, marco: FR, nx: 2, ny: 1});
  caja(20.2, 20.45, 0, S, 5.8, 6.4, 'liso', GR);
  ventana('der', 6.4, 12.4, 0.45, 3.1, 20.2, {vidrio: 0x14352a, marco: FR, nx: 3, ny: 1});
  for (let k = 0; k < 10; k++) {
    const z = k < 4 ? 1.9 + k * 1.0 : 6.7 + (k - 4) * 1.0;
    pano('der', z, z + 0.07, 0.52, 1.5 + (k * 5 % 4) * 0.22, 20.29, 'liso', G2);
    cuad([20.295, 1.2, z], [20.295, 1.3, z + 0.3], [20.295, 1.5, z + 0.4], [20.295, 1.33, z + 0.1], 'liso', G1);
    cuad([20.295, 0.9, z], [20.295, 1.0, z - 0.25], [20.295, 1.2, z - 0.3], [20.295, 1.03, z - 0.1], 'liso', G1);
  }
  aviso('der', 9.0, 10.5, 2.4, 2.85, 20.3, 'GREEN', {fondo: 0x14352a, tinta: 0xe8ece8});

  caja(XR, 20.95, 0, S, 12.5, 13.4, 'liso', GR);
  // glazed lobby with frosted stripes and double door
  ventana('der', 13.4, 18.6, 0.05, 3.1, XR, {vidrio: 0x53645f, marco: 0x3c4244, nx: 4, ny: 1});
  for (let k = 0; k < 7; k++)
    pano('der', 13.5, 18.5, 1.45 + k * 0.19, 1.45 + k * 0.19 + (k % 2 ? 0.06 : 0.1), XR + 0.08, 'liso', 0xa3b0ab);
  caja(XR, XR + 0.14, 0.9, 1.65, 15.85, 15.9, 'metal', FR);
  caja(XR, XR + 0.14, 0.9, 1.65, 16.1, 16.15, 'metal', FR);
  caja(XR, 20.95, 0, S, 18.6, 19.5, 'liso', GR);
  caja(XR, XR + 0.05, 1.4, 1.65, 19.85, 20.0, 'metal', 0xc8c8c8);
  garD(20.4, 25.5, XR);
  aviso('der', 22.45, 22.8, 2.0, 2.4, XR + 0.12, 'P', {fondo: 0xf0f0f0, tinta: 0xc02020});
  caja(XR, 20.95, 0, S, 25.5, 25.8, 'liso', GR);
  garD(27.6, 31.5, XR);
  aviso('der', 28.8, 29.1, 2.0, 2.35, XR + 0.12, 'P', {fondo: 0xf0f0f0, tinta: 0xc02020});
  aviso('der', 29.55, 29.85, 2.0, 2.35, XR + 0.12, 'P', {fondo: 0x2450b0, tinta: 0xffffff});

  // ---------- side street upper floors ----------
  const winO = (z0, z1, y0, y1, v, low) => {
    obl(z0, z1, y0, y1, 0.03, 'metal', FR);
    const g = 0.08, m = (z0 + z1) / 2, t = low ? y0 + (y1 - y0) * 0.22 : y0;
    [[z0 + g, m - 0.03], [m + 0.03, z1 - g]].forEach(q => {
      obl(q[0], q[1], low ? t + 0.04 : y0 + g, y1 - g, 0.065, 'vidrio', v);
      if (low) obl(q[0], q[1], y0 + g, t - 0.03, 0.065, 'vidrio', v);
    });
    obl(z0 - 0.06, z1 + 0.06, y0 - 0.12, y0, 0.04, 'ladrillo', BR2);
  };
  for (let i = 0; i < 4; i++) {
    const y = F(i), y0 = y + 0.72, y1 = y + 2.47;
    // slot window beside the balconies
    ventana('der', 7.75, 8.6, y + 0.85, y + 2.4, XR, {vidrio: tint(i + 2), marco: FR});
    // recessed balcony
    caja(19.2, XR + 0.03, y - 0.25, y + 0.3, 8.8, 12.5, 'liso', GR);
    sof(19.2, XR + 0.03, 8.8, 12.5, y - 0.27);
    ventana('der', 9.1, 12.3, y + 0.3, y + 2.3, 19.2, {vidrio: tint(i + 1), marco: FR, nx: 3, ny: 1});
    baranda('der', 8.85, 12.45, y + 0.3, XR - 0.05, {alto: 0.85, color: 0x3a2b27, cada: 0.8});
    for (let h = 1; h < 5; h++)
      caja(XR - 0.065, XR - 0.04, y + 0.3 + h * 0.16, y + 0.325 + h * 0.16, 8.8, 12.5, 'metal', 0x3a2b27);
    // strip window (glass + louvre) and square vent
    winO(12.9, 15.0, y + 1.55, y + 2.4, MID, false);
    for (let k = 0; k < 5; k++)
      obl(14.0, 14.92, y + 1.65 + k * 0.14, y + 1.74 + k * 0.14, 0.09, 'metal', 0x2c2624);
    obl(13.1, 13.45, y + 0.5, y + 0.85, 0.03, 'metal', 0x5a3b30);
    // three large windows
    winO(15.7, 18.15, y0, y1, tint(i + 1 + (i > 1 ? 1 : 0)), true);
    winO(18.95, 21.4, y0, y1, tint(i * 2 + 1), true);
    winO(22.4, 24.85, y0, y1, i === 0 ? LT : tint(i * 2), true);
    // corner window with glazed return
    winO(25.8, 28.78, y + 1.15, y1, tint(i + 3), false);
    ventana('fondo', 20.85, P(28.8), y + 1.15, y1, 28.8, {vidrio: tint(i + 3), marco: FR});
    // small windows on the set-back end
    ventana('der', 29.35, 30.0, y + 1.5, y + 2.0, XR, {vidrio: 0x3a444c, marco: FR, grosor: 0.05, nx: 2, ny: 1});
  }
  // pergola and terrace railing over side balconies
  cuad([XR, 14.0, 8.8], [XR, 14.0, 12.5], [19.2, 14.45, 12.5], [19.2, 14.45, 8.8], 'liso', 0xb9bebe);
  for (let k = 0; k < 5; k++) {
    const z = 8.8 + k * 0.905;
    cuad([XR, 13.96, z], [XR, 13.96, z + 0.08], [19.2, 14.41, z + 0.08], [19.2, 14.41, z], 'metal', FR);
  }
  caja(XR - 0.08, XR, 13.92, 14.04, 8.8, 12.5, 'metal', FR);
  baranda('der', 8.8, 12.5, R, 19.1, {alto: 0.9, color: FR, cada: 0.7});
  caja(18.6, 18.95, R, R + 0.55, 9.0, 12.3, 'liso', 0x5d7440);
  // set-back end: slab edge and black downpipe
  pano('der', 28.8, 31.9, S - 0.05, S + 0.08, XR + 0.03, 'liso', WH);
  caja(XR, XR + 0.12, 0, R + 0.1, 31.68, 31.82, 'metal', 0x151618);

  // ---------- party wall (left), light well and back ----------
  pano('izq', ZF, 15.5, S, H, 0.02, 'liso', 0x808287);
  pano('izq', 0.8, 15.5, 0, S, 0.02, 'liso', 0x808287);
  pano('izq', 20.5, 27.9, 0, H, 0.17, 'liso', 0x808287);
  for (let i = 0; i < 4; i++) {
    const y = F(i);
    ventana('izq', 16.6, 17.8, y + 1.0, y + 2.3, 5.7, {vidrio: DK, marco: FR, nx: 2, ny: 1});
    ventana('izq', 18.4, 19.6, y + 1.0, y + 2.3, 5.7, {vidrio: DK, marco: FR, nx: 2, ny: 1});
    rejilla(0.8, 15.6, y + 0.85, y + 2.4, 4, 1, (a0, a1, b0, b1, c) => {
      ventana('fondo', a0, a1, b0, b1, 27.9, {vidrio: tint(i + c), marco: FR, nx: 2, ny: 1});
    }, {margenX: 0.7, margenY: 0});
    ventana('fondo', 17.4, 19.4, y + 0.95, y + 2.4, 31.9, {vidrio: tint(i + 2), marco: FR, nx: 2, ny: 1});
  }
  ventana('fondo', 2, 5, 0.2, 2.5, 27.9, {vidrio: DK, marco: FR, nx: 2, ny: 1});
  ventana('fondo', 9, 12, 0.2, 2.5, 27.9, {vidrio: DK, marco: FR, nx: 2, ny: 1});
}
