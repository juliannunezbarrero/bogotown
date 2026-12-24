export const medidas = { ancho: 13.0, fondo: 14.8, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfccc5, JUNTA = 0xb0ada6, GRIS = 0x92948f;
  const LAD = 0xb5714c, LAD2 = 0xa35f3d, REMATE = 0x7a4a3a;
  const VID = 0x59646a, VOSC = 0x353d42, VCLARO = 0xb4bdc0, ALU = 0xc9cac5;
  const XR = 12, ZB = 14.7, PISO = 2.8, B0 = 3.3, HB = 1.45;
  const ROOF = 15.2, PAR = 15.75, TOP = 17.0;

  // ---------- main volumes ----------
  caja(0.1, XR, 0, ROOF, 0, ZB, 'concreto', BLANCO);
  caja(0, 0.1, 0, PAR, 0, ZB, 'concreto', GRIS); // left party wall
  caja(6.6, XR, ROOF, TOP, 0, 6.2, 'concreto', BLANCO); // stair tower
  // dark coping around the tower top
  caja(6.6, XR, TOP, TOP + 0.1, 0, 0.2, 'liso', REMATE);
  caja(6.6, XR, TOP, TOP + 0.1, 6.0, 6.2, 'liso', REMATE);
  caja(6.6, 6.8, TOP, TOP + 0.1, 0.2, 6.0, 'liso', REMATE);
  caja(XR - 0.2, XR, TOP, TOP + 0.1, 0.2, 6.0, 'liso', REMATE);
  techo(6.8, XR - 0.2, 0.2, 6.0, TOP + 0.02, 'concreto', 0x8c8b86);

  // terrace floor and parapets
  techo(0.1, 6.6, 0, ZB, ROOF + 0.02, 'concreto', 0x9b938a);
  techo(6.6, XR, 6.2, ZB, ROOF + 0.02, 'concreto', 0x918f89);
  caja(0.1, XR, ROOF, PAR, ZB - 0.2, ZB, 'concreto', BLANCO);
  caja(XR - 0.2, XR, ROOF, PAR, 6.2, ZB - 0.2, 'concreto', BLANCO);
  caja(0.1, 0.4, ROOF, PAR, 0, 0.2, 'concreto', BLANCO);

  // terrace access room
  caja(6.6, 9.6, ROOF, 17.0, 6.2, 9.2, 'concreto', BLANCO);
  ventana('izq', 6.7, 8.8, ROOF + 0.1, 16.7, 6.6, {vidrio: VID, marco: ALU, nx: 2});

  // formwork joints on the white walls
  for (let k = 0; k < 6; k++) {
    const y = B0 + k * PISO - 0.05;
    if (y > TOP) continue;
    if (k < 5) {
      pano('frente', 6.85, 7.75, y, y + 0.03, -0.012, 'liso', JUNTA);
      pano('frente', 9.7, XR, y, y + 0.03, -0.012, 'liso', JUNTA);
      pano('der', 0, 3.6, y, y + 0.03, XR + 0.012, 'liso', JUNTA);
      pano('der', 4.8, 6.4, y, y + 0.03, XR + 0.012, 'liso', JUNTA);
    }
  }
  pano('frente', 6.6, XR, 15.6, 15.63, -0.012, 'liso', JUNTA);
  pano('der', 0, 6.2, 15.6, 15.63, XR + 0.012, 'liso', JUNTA);

  // ---------- projecting front bay: brick bands and glass ----------
  const X0 = 0.4, X1 = 6.8, ZF = -0.9, ZG = -0.8;
  for (let k = 0; k < 5; k++) {
    const y = B0 + k * PISO;
    const yt = k === 4 ? PAR : y + HB;
    caja(X0, X1, y, yt, ZF, 0, 'ladrillo', LAD);
    caja(X0 - 0.03, X1 + 0.03, yt - 0.09, yt, ZF - 0.03, 0, 'ladrillo', k === 4 ? REMATE : LAD2);
  }
  // soffit
  caja(X0 + 0.05, X1 - 0.05, B0 - 0.05, B0, ZF + 0.05, 0, 'liso', BLANCO);

  // panes per floor: [start, end, colour] as fractions of the width
  const panos = [
    [[0, 0.23, VOSC], [0.23, 0.27, 0x20262a], [0.27, 0.48, VCLARO], [0.48, 0.70, VCLARO], [0.70, 1, VID]],
    [[0, 0.48, VCLARO], [0.48, 0.55, 0x8f8570], [0.55, 1, 0x7b868b]],
    [[0, 0.48, VCLARO], [0.48, 1, 0x7d878b]],
    [[0, 0.48, 0x9aa4a7], [0.48, 1, 0x838e92]]
  ];
  const abiertas = [[3], [2, 3], [0, 2, 3], []];
  const gx0 = X0 + 0.1, gx1 = X1 - 0.1, W = gx1 - gx0;
  for (let k = 0; k < 4; k++) {
    const y0 = B0 + k * PISO + HB, y1 = B0 + (k + 1) * PISO;
    const yr = y0 + 0.45;
    caja(gx0, gx1, y0, y1, ZG, 0, 'vidrio', VID);
    for (const q of panos[k]) {
      pano('frente', gx0 + q[0] * W, gx0 + q[1] * W, y0, y1, ZG - 0.012, 'vidrio', q[2]);
    }
    // horizontal rails, wrapping around the sides
    for (const yy of [y0, yr, y1 - 0.05]) {
      caja(gx0 - 0.03, gx1 + 0.03, yy, yy + 0.05, ZG - 0.05, ZG + 0.02, 'metal', ALU);
      caja(gx0 - 0.03, gx0 + 0.02, yy, yy + 0.05, ZG + 0.02, 0, 'metal', ALU);
      caja(gx1 - 0.02, gx1 + 0.03, yy, yy + 0.05, ZG + 0.02, 0, 'metal', ALU);
    }
    // upper mullion and lower divisions
    const xm = gx0 + 0.48 * W;
    caja(xm - 0.025, xm + 0.025, yr, y1, ZG - 0.04, ZG + 0.02, 'metal', ALU);
    for (let i = 0; i <= 4; i++) {
      const x = gx0 + i * W / 4;
      caja(x - 0.025, x + 0.025, y0, yr, ZG - 0.045, ZG + 0.02, 'metal', ALU);
    }
    // slim corner posts
    caja(gx0 - 0.02, gx0 + 0.02, yr, y1, ZG - 0.02, ZG + 0.02, 'metal', ALU);
    caja(gx1 - 0.02, gx1 + 0.02, yr, y1, ZG - 0.02, ZG + 0.02, 'metal', ALU);
    // tilted awning sashes
    for (const i of abiertas[k]) {
      const a = gx0 + i * W / 4 + 0.03, b = gx0 + (i + 1) * W / 4 - 0.03;
      const zt = ZG - 0.05, zb = ZG - 0.42, yb = y0 + 0.1;
      cuad([a, yr + 0.03, zt], [b, yr + 0.03, zt], [b, yb, zb], [a, yb, zb], 'metal', 0xdedfda);
      cuad([a + 0.06, yr - 0.02, zt - 0.075], [b - 0.06, yr - 0.02, zt - 0.075],
           [b - 0.06, yb + 0.05, zb + 0.02], [a + 0.06, yb + 0.05, zb + 0.02], 'vidrio', 0xc3cccf);
    }
  }
  // security camera at the bay corner
  caja(6.45, 6.55, 4.35, 4.45, ZF - 0.22, ZF, 'liso', 0xe4e4e0);

  // glass balustrade of the terrace and its light steel frame
  baranda('frente', X0, 6.6, PAR, ZF + 0.12, {alto: 0.9, color: ALU, vidrio: 0xa9c0bd});
  baranda('izq', ZF + 0.12, 0, PAR, X0 + 0.06, {alto: 0.9, color: ALU, vidrio: 0xa9c0bd});
  baranda('izq', 0, ZB - 0.1, PAR, 0.06, {alto: 0.9, color: ALU, vidrio: 0xa9c0bd});
  for (let i = 0; i < 5; i++) {
    const z = 0.3 + i * 1.5;
    caja(0.12, 0.2, ROOF, 16.7, z, z + 0.08, 'metal', ALU);
    caja(2.4, 2.48, ROOF, 16.7, z, z + 0.08, 'metal', ALU);
    caja(0.12, 2.48, 16.62, 16.7, z, z + 0.08, 'metal', ALU);
  }
  caja(0.12, 0.2, 16.62, 16.7, 0.3, 6.38, 'metal', ALU);
  caja(2.4, 2.48, 16.62, 16.7, 0.3, 6.38, 'metal', ALU);

  // ---------- vertical stair window strip with brick surround ----------
  const S0 = 7.95, S1 = 9.55, SB = 1.15, ST = 14.65;
  caja(S0, S0 + 0.2, SB, ST, -0.13, 0, 'ladrillo', LAD);
  caja(S1 - 0.2, S1, SB, ST, -0.13, 0, 'ladrillo', LAD);
  caja(S0 + 0.2, S1 - 0.2, SB, SB + 0.2, -0.13, 0, 'ladrillo', LAD2);
  caja(S0 + 0.2, S1 - 0.2, ST - 0.2, ST, -0.13, 0, 'ladrillo', LAD2);
  for (let k = 0; k < 5; k++) {
    const y0 = k === 0 ? 1.35 : 4.0 + (k - 1) * PISO;
    const y1 = k === 0 ? 3.1 : (k === 4 ? 14.45 : y0 + 1.9);
    ventana('frente', S0 + 0.2, S1 - 0.2, y0, y1, 0,
      {vidrio: k === 0 ? 0x23282b : 0x4b5559, marco: k === 0 ? 0x4a4640 : 0xaeb0ab, grosor: 0.05, saliente: 0.04});
    if (k > 0) {
      const ym = y0 + (y1 - y0) * 0.5;
      caja(S0 + 0.2, S1 - 0.2, ym - 0.03, ym + 0.03, -0.06, 0, 'metal', ALU);
      caja(S0 + 0.2, S1 - 0.2, ym - 0.36, ym - 0.32, -0.05, 0, 'metal', ALU);
    }
    if (k === 2 || k === 4) {
      const ym = y0 + (y1 - y0) * 0.5;
      cuad([S0 + 0.24, ym, -0.06], [S1 - 0.24, ym, -0.06],
           [S1 - 0.24, ym - 0.28, -0.32], [S0 + 0.24, ym - 0.28, -0.32], 'vidrio', 0xb9c3c6);
    }
  }

  // ---------- ground floor: garage door ----------
  const G0 = 0.6, G1 = 3.85, GH = 2.8, BEI = 0x9a8a70;
  pano('frente', G0, G1, 0, GH, -0.015, 'metal', 0x3d352b);
  caja(G0, G0 + 0.12, 0, GH, -0.1, 0, 'metal', BEI);
  caja(G1 - 0.28, G1, 0, GH, -0.1, 0, 'metal', BEI);
  caja(G0 + 0.12, G1 - 0.28, GH - 0.22, GH, -0.1, 0, 'metal', BEI);
  caja(G0 + 0.12, G1 - 0.28, 0, 0.14, -0.1, 0, 'metal', BEI);
  for (let i = 0; i < 16; i++) {
    const y = 0.2 + i * 0.148;
    caja(G0 + 0.12, G1 - 0.28, y, y + 0.09, -0.07, 0, 'metal', BEI);
  }

  // ---------- raised brick platform, wrapping the corner ----------
  caja(4.6, 13, 0, 0.92, -1.47, 0, 'ladrillo', LAD2);
  caja(XR, 13, 0, 0.92, 0, 6.0, 'ladrillo', LAD2);
  caja(4.6, 13, 0.92, 1.0, -1.5, 0, 'ladrillo', LAD);
  caja(XR, 13, 0.92, 1.0, 0, 6.0, 'ladrillo', LAD);
  techo(4.8, 12.8, -1.3, 0, 1.012, 'concreto', 0x9aa0a3);
  techo(XR, 12.8, 0, 5.8, 1.012, 'concreto', 0x9aa0a3);

  // ---------- right side: narrow brick-lined slit ----------
  caja(XR, XR + 0.12, 2.6, 14.65, 3.75, 3.98, 'ladrillo', LAD);
  caja(XR, XR + 0.12, 2.6, 14.65, 4.38, 4.6, 'ladrillo', LAD);
  caja(XR, XR + 0.12, 14.45, 14.65, 3.98, 4.38, 'ladrillo', LAD2);
  caja(XR, XR + 0.12, 2.6, 2.8, 3.98, 4.38, 'ladrillo', LAD2);
  pano('der', 3.98, 4.38, 2.8, 14.45, XR + 0.02, 'vidrio', VOSC);
  for (let k = 0; k < 5; k++) {
    const y = B0 + k * PISO;
    caja(XR, XR + 0.06, y, y + 0.3, 3.98, 4.38, 'ladrillo', LAD2);
  }

  // ---------- right side: projecting rear bay ----------
  const R0 = 6.4, R1 = 14.2, RX = 12.94;
  for (let k = 0; k < 5; k++) {
    const y = B0 + k * PISO;
    const yt = k === 4 ? PAR : y + HB;
    caja(XR, RX, y, yt, R0, R1, 'ladrillo', LAD);
    caja(XR, RX + 0.03, yt - 0.09, yt, R0 - 0.03, R1 + 0.03, 'ladrillo', k === 4 ? REMATE : LAD2);
    if (k < 4) {
      const y1 = y + PISO, gx = RX - 0.1, ga = R0 + 0.1, gb = R1 - 0.1;
      caja(XR, gx, yt, y1, ga, gb, 'vidrio', k % 2 ? 0x7d898e : VID);
      pano('der', ga + 2.0, ga + 4.0, yt, y1, gx + 0.012, 'vidrio', VCLARO);
      for (const yy of [yt, yt + 0.45, y1 - 0.05]) {
        caja(gx - 0.02, gx + 0.05, yy, yy + 0.05, ga - 0.03, gb + 0.03, 'metal', ALU);
        caja(XR, gx - 0.02, yy, yy + 0.05, ga - 0.03, ga + 0.02, 'metal', ALU);
        caja(XR, gx - 0.02, yy, yy + 0.05, gb - 0.02, gb + 0.03, 'metal', ALU);
      }
      for (let i = 0; i <= 4; i++) {
        const z = ga + i * (gb - ga) / 4;
        caja(gx - 0.02, gx + 0.045, yt, y1, z - 0.025, z + 0.025, 'metal', ALU);
      }
    }
  }

  // side entrance beneath the rear bay
  ventana('der', 7.0, 9.8, 0.05, 2.7, XR, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  caja(XR, XR + 0.1, 2.05, 2.12, 7.0, 9.8, 'metal', ALU);
  caja(XR, RX - 0.1, 2.85, 3.0, 6.7, 10.1, 'concreto', BLANCO);
  caja(XR, XR + 0.15, 0, 2.6, 10.2, R1, 'ladrillo', LAD);
  caja(XR, RX, 0, 0.15, 6.7, 10.1, 'concreto', 0x9b9992);

  // ---------- back facade ----------
  for (let k = 0; k < 4; k++) {
    const y = B0 + k * PISO;
    pano('fondo', 0.8, 11.2, y, y + 1.2, ZB + 0.015, 'ladrillo', LAD);
    rejilla(0.8, 11.2, y + 1.2, y + 2.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: ALU, nx: 2});
    }, {margenX: 0.2, margenY: 0.05});
  }
  ventana('fondo', 1.2, 4.2, 1.0, 2.5, ZB, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 8.6, 9.7, 0.05, 2.3, ZB, {vidrio: VOSC, marco: ALU});
}
