export const medidas = { ancho: 15, fondo: 34.4, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb56c4c, LAD2 = 0xa55d41, CON = 0xa39c8c, BLA = 0xe4dfd4;
  const VID = 0x6f8791, VOS = 0x46555c, MAR = 0xd2d4d2, OSC = 0x25211f, REJ = 0x8d8064;
  const H0 = 3.4, h = 2.95, n = 7, R = H0 + n * h, RB = R - h;
  const XI = 1.3, XD = 14.85, XT = 11.2, XC = 10.2, ZT = 0.9, ZB = 5.5, ZM = 17, XB = 5.5, ZF = 34.2;

  // ---------- Main volumes ----------
  caja(XT, XD, 0, R, ZT, ZB, 'ladrillo', LAD);
  caja(XI, XD, 0, R, ZB, ZM, 'ladrillo', LAD);
  caja(XB, XD, 0, RB, ZM, ZF, 'ladrillo', LAD);

  // ---------- Balcony slabs and brick parapets (last level is the roof) ----------
  for (let k = 0; k <= n; k++) {
    const f = H0 + k * h, top = k === n;
    const y0 = f - 0.45, y1 = top ? f + 0.8 : f + 0.3;
    caja(XI + 0.15, XC, f - 0.4, f, 0.15, ZB, 'liso', BLA);
    caja(XC, XT, f - 0.4, f, ZT, ZB, 'liso', BLA);
    cuad([XC, f - 0.4, 0], [XT, f - 0.4, ZT], [10.7, f - 0.4, ZT], [XC, f - 0.4, ZT], 'liso', BLA);
    cuad([XC, y1, 0], [XT, y1, ZT], [10.7, y1, ZT], [XC, y1, ZT], 'ladrillo', LAD2);
    caja(XI, XC, y0, y1, 0, 0.18, 'ladrillo', LAD);
    caja(XI, XI + 0.18, y0, y1, 0.18, ZB, 'ladrillo', LAD);
    cuad([XC, y0, 0], [XT, y0, ZT], [XT, y1, ZT], [XC, y1, 0], 'ladrillo', LAD);
    if (top) continue;

    // glass balustrades wrapping the left corner
    baranda('frente', XI + 0.08, XC, y1, 0.09, {alto: 0.75, color: MAR, vidrio: 0xa9c0c4});
    baranda('izq', 0.09, ZB, y1, XI + 0.09, {alto: 0.75, color: MAR, vidrio: 0xa9c0c4});

    // oblique glazed wall at the back of the terrace
    const A = [XC, 1.2], B = [3.4, ZB], yv = f + 2.1, yt = f + h - 0.4;
    const P = (t, y, o) => [A[0] + (B[0] - A[0]) * t - 0.534 * o, y, A[1] + (B[1] - A[1]) * t - 0.845 * o];
    cuad(P(0, f, 0), P(1, f, 0), P(1, yv, 0), P(0, yv, 0), 'vidrio', VID);
    cuad(P(0, yv, 0.02), P(1, yv, 0.02), P(1, yt, 0.02), P(0, yt, 0.02), 'ladrillo', LAD2);
    for (let i = 0; i <= 5; i++) {
      const t = i / 5 * 0.985;
      cuad(P(t, f, 0.03), P(t + 0.012, f, 0.03), P(t + 0.012, yv, 0.03), P(t, yv, 0.03), 'metal', MAR);
    }
    cuad(P(0, yv - 0.08, 0.04), P(1, yv - 0.08, 0.04), P(1, yv, 0.04), P(0, yv, 0.04), 'metal', MAR);
    ventana('frente', 1.65, 3.3, f + 0.05, f + 2.2, ZB, {vidrio: VID, marco: MAR, nx: 2});

    // white end wall and chamfered corner window beside the brick tower
    cuad([XC, f, 0.1], [XC, f, 1.2], [XC, yt, 1.2], [XC, yt, 0.1], 'liso', BLA);
    const ya = f + 0.3, yb = f + h - 0.45;
    cuad([XC, ya, 0.03], [XT, ya, ZT], [XT, yb, ZT], [XC, yb, 0.03], 'vidrio', VID);
    for (const t of [0, 0.47, 0.93]) {
      const xa = XC + t, xb = xa + 0.07, za = 0.9 * t, zb = 0.9 * (t + 0.07);
      cuad([xa, ya, za], [xb, ya, zb], [xb, yb, zb], [xa, yb, za], 'metal', MAR);
    }

    // concrete boxes on the outer edge of the tower
    caja(14.0, 15, f - 0.35, f + 0.4, 0.4, 1.5, 'concreto', CON);
  }

  // ---------- Ground floor ----------
  caja(7.2, XT, 0, H0 - 0.4, 3, ZB, 'ladrillo', LAD2);
  pano('frente', 1.6, 7.1, 0, 2.7, ZB - 0.03, 'liso', OSC);
  for (let i = 0; i < 9; i++) caja(1.7 + i * 0.62, 1.76 + i * 0.62, 0, 2.7, ZB - 0.08, ZB, 'metal', 0x4a4540);
  ventana('frente', 7.8, 10.6, 1.1, 2.5, 3, {vidrio: VOS, marco: 0x5a5149, nx: 3});
  caja(XI + 0.15, XI + 0.6, 0, H0 - 0.4, 0.3, 0.8, 'concreto', CON);
  caja(6.8, 7.2, 0, H0 - 0.4, 0.3, 0.8, 'concreto', CON);
  caja(XC - 0.45, XC, 0, H0 - 0.4, 0.3, 0.8, 'concreto', CON);
  caja(4.4, 10, H0 - 0.6, H0 - 0.4, 0.3, 0.42, 'liso', BLA);

  // concrete planter with slatted fence
  caja(4.3, 14.9, 0, 0.85, -1.2, -1.0, 'concreto', CON);
  caja(4.3, 14.9, 0, 0.7, -1.0, 0.9, 'liso', 0x3f5230);
  caja(4.3, 4.5, 0, 0.85, -1.0, 0.9, 'concreto', CON);
  caja(14.7, 14.9, 0, 0.85, -1.0, 0.9, 'concreto', CON);
  baranda('frente', 6.6, XT, 0.7, 0.2, {alto: 1.5, color: REJ, cada: 0.17});
  aviso('frente', 8.0, 8.6, 0.35, 0.65, -1.22, '18-51', {fondo: 0xb0a68c, tinta: 0x3a3226});

  // street entrance: pillars, gate, number and brick steps
  caja(0.05, 0.75, 0, 2.3, -0.5, 0.1, 'concreto', CON);
  caja(3.1, 4.3, 0, 2.5, -0.5, 0.1, 'concreto', CON);
  caja(0.75, 3.1, 0, 0.3, -0.7, 0.1, 'ladrillo', LAD2);
  caja(0.75, 3.1, 0, 0.15, -1.1, -0.7, 'ladrillo', LAD2);
  baranda('frente', 0.75, 3.1, 0.3, -0.2, {alto: 2.0, color: REJ, cada: 0.13});
  aviso('frente', 3.2, 4.2, 1.75, 2.3, -0.52, 'Calle 86 18-51', {fondo: CON, tinta: 0x2c2925});
  caja(4.3, 6.5, 0, 2.3, 0.2, 0.32, 'liso', OSC);
  caja(4.3, 6.6, 2.3, 2.5, 0.1, 0.42, 'concreto', CON);

  // ---------- Side facades of the front block ----------
  for (let k = 0; k < n; k++) {
    const f = H0 + k * h;
    // left: wide stacked windows, then narrower ones
    ventana('izq', 7.4, 10.6, f + 0.6, f + 2.35, XI, {vidrio: VID, marco: MAR, nx: 3});
    ventana('izq', 13.2, 14.7, f + 0.8, f + 2.3, XI, {vidrio: VID, marco: MAR, nx: 2});
    // right: large glazed bays with railing, then square windows
    ventana('der', 5.2, 9.6, f + 0.15, f + 2.4, XD, {vidrio: VID, marco: MAR, nx: 4});
    for (let i = 1; i <= 3; i++) caja(XD, XD + 0.08, f + 0.15 + i * 0.27, f + 0.19 + i * 0.27, 5.2, 9.6, 'metal', MAR);
    ventana('der', 12.2, 14.2, f + 0.75, f + 2.3, XD, {vidrio: VOS, marco: MAR, nx: 2});
    // rear of the stepped-in corner
    ventana('fondo', 2.4, 4.3, f + 0.8, f + 2.3, ZM, {vidrio: VID, marco: MAR, nx: 2});
  }
  ventana('izq', 7.4, 10.6, 1.2, 2.6, XI, {vidrio: VOS, marco: MAR, nx: 3});
  ventana('izq', 13.2, 14.7, 1.2, 2.6, XI, {vidrio: VOS, marco: MAR, nx: 2});
  ventana('der', 12.2, 14.2, 1.2, 2.6, XD, {vidrio: VOS, marco: MAR, nx: 2});

  // ---------- Rear block ----------
  for (let k = 0; k < n - 1; k++) {
    const f = H0 + k * h;
    for (const z of [18.8, 23.8, 28.8]) {
      ventana('der', z, z + 1.9, f + 0.85, f + 2.15, XD, {vidrio: VOS, marco: MAR, nx: 2});
      ventana('der', z + 2.4, z + 3.4, f + 0.85, f + 2.15, XD, {vidrio: VID, marco: MAR});
      ventana('izq', z, z + 2.4, f + 0.8, f + 2.25, XB, {vidrio: VID, marco: MAR, nx: 2});
    }
    rejilla(XB + 0.4, XD - 0.4, f + 0.75, f + 2.3, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MAR, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  }
  caja(9.2, 10.4, 0, 2.3, ZF, ZF + 0.06, 'metal', 0x5b5852);

  // ---------- Roofs, parapets and rooftop volumes ----------
  const pt = R + 0.8, e = 0.2, GR = 0x8c8982;
  techo(XI + 0.18, XT, 0.18, ZB, R + 0.02, 'concreto', GR);
  techo(XI, XD, ZB, ZM, R + 0.02, 'concreto', GR);
  techo(XT, XD, ZT, ZB, R + 0.02, 'concreto', GR);
  caja(XT, XD, R, pt, ZT, ZT + e, 'ladrillo', LAD);
  caja(XD - e, XD, R, pt, ZT + e, ZM, 'ladrillo', LAD);
  caja(XI, XI + e, R, pt, ZB, ZM, 'ladrillo', LAD);
  caja(XI + e, XD - e, R, pt, ZM - e, ZM, 'ladrillo', LAD);
  caja(XI, XC, pt, pt + 0.07, 0, 0.24, 'concreto', CON);
  caja(XI, XI + 0.24, pt, pt + 0.07, 0.24, ZM, 'concreto', CON);
  caja(XT, XD, pt, pt + 0.07, ZT, ZT + 0.24, 'concreto', CON);
  caja(XD - 0.24, XD, pt, pt + 0.07, ZT + 0.24, ZM, 'concreto', CON);

  techo(XB, XD, ZM, ZF, RB + 0.02, 'concreto', GR);
  caja(XB, XB + e, RB, RB + 0.8, ZM, ZF, 'ladrillo', LAD);
  caja(XD - e, XD, RB, RB + 0.8, ZM, ZF, 'ladrillo', LAD);
  caja(XB + e, XD - e, RB, RB + 0.8, ZF - e, ZF, 'ladrillo', LAD);
  ventana('fondo', 7, 9.4, RB + 0.7, RB + 2.25, ZM, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 11, 13.4, RB + 0.7, RB + 2.25, ZM, {vidrio: VID, marco: MAR, nx: 2});

  // lift and stair core
  caja(7.6, 12.4, R, R + 2.7, 9, 14, 'ladrillo', LAD2);
  caja(7.45, 12.55, R + 2.7, R + 2.88, 8.85, 14.15, 'concreto', CON);
  ventana('frente', 8.4, 9.8, R + 1.3, R + 2.2, 9, {vidrio: VOS, marco: MAR, nx: 2});
  caja(11, 11.9, R, R + 2.1, 8.94, 9, 'metal', 0x6b6862);
  caja(4, 5.6, R, R + 1.2, 11, 12.8, 'metal', 0x9a9c9a);
}
