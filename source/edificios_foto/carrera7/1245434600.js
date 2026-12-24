export const medidas = { ancho: 18.9, fondo: 35, alto: 25.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08064, BR2 = 0xa67458, BT = 0xb6896c, BT2 = 0xab7e62, CAP = 0x8f6350;
  const DARK = 0x2b2826, GL = 0x66727a, FR = 0x2e2c2b, MET = 0x3a3a3a, ROOF = 0x8d8880;

  // ---------- STREET PODIUM: curved wall, dark slot, brick band ----------
  const L = 0.4, R = 4, N = 12, XR = 18.4;
  const path = (off, zEnd) => {
    const p = [[XR, -off], [L + R, -off]];
    for (let i = 1; i <= N; i++) {
      const t = (i / N) * Math.PI / 2, r = R + off;
      p.push([L + R - r * Math.sin(t), R - r * Math.cos(t)]);
    }
    p.push([L - off, zEnd]);
    return p;
  };
  const wall = (off, y0, y1, zEnd, mat, col) => {
    const p = path(off, zEnd);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const strip = (o1, o2, y, zEnd, mat, col) => {
    const p = path(o1, zEnd), q = path(o2, zEnd);
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1], c = q[i + 1], d = q[i];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], mat, col);
    }
  };
  // core behind the slot
  caja(L + R, XR, 0, 4.8, 0.5, 14.6, 'liso', DARK);
  caja(L + 0.5, L + R, 0, 4.8, R, 14.6, 'liso', DARK);
  wall(-0.5, 0, 4.8, 14.6, 'liso', DARK);
  // lower wall
  wall(0, 0, 3.5, 8.5, 'ladrillo', BR);
  strip(0, -0.5, 3.5, 8.5, 'ladrillo', CAP);
  pano('fondo', L, L + 0.5, 0, 3.5, 8.5, 'ladrillo', BR);
  // upper band with soldier course
  wall(0, 4.1, 5.4, 14.6, 'ladrillo', BR2);
  wall(0.03, 4.1, 4.42, 14.6, 'ladrillo', 0xb98a6c);
  strip(0.03, 0, 4.42, 14.6, 'ladrillo', CAP);
  strip(0.03, -0.5, 4.1, 14.6, 'concreto', 0x55504b);
  strip(0.03, -0.3, 5.4, 14.6, 'ladrillo', CAP);
  wall(0.03, 5.32, 5.4, 14.6, 'ladrillo', CAP);
  wall(-0.3, 4.8, 5.4, 14.6, 'ladrillo', BR2);
  strip(-0.3, -0.5, 4.8, 14.6, 'concreto', 0x5d6048);
  // terrace deck in the curved corner
  const q = path(-0.5, 14.6);
  for (let i = 1; i <= N; i++) {
    const a = q[i], b = q[i + 1], c = [L + R, 4.8, R];
    cuad([a[0], 4.8, a[1]], [b[0], 4.8, b[1]], c, [(a[0] + c[0]) / 2, 4.8, (a[1] + c[2]) / 2], 'concreto', 0x5d6048);
  }
  techo(L + R, XR, 0.5, 5.2, 4.81, 'concreto', 0x5d6048);
  // right party wall and rear closure
  caja(XR, 18.7, 0, 5.4, 0, 14.6, 'ladrillo', BR);
  caja(L, L + 0.5, 4.1, 5.4, 14.4, 14.6, 'ladrillo', BR2);
  pano('fondo', L + 0.5, 9.2, 0, 4.8, 14.62, 'ladrillo', BR);
  // concrete column in the slot, near the curve
  caja(4.6, 4.85, 3.5, 4.1, 0.2, 0.5, 'concreto', 0x8a847b);

  // side street entrance
  ventana('izq', 8.9, 11.4, 0.1, 3.1, L + 0.5, {vidrio: 0x4c565c, marco: FR, nx: 3, ny: 1});
  pano('izq', 11.7, 14.2, 0.05, 3.1, L + 0.47, 'metal', 0x4a4642);
  for (let i = 1; i < 6; i++) caja(L + 0.42, L + 0.5, i * 0.5, i * 0.5 + 0.05, 11.7, 14.2, 'metal', 0x66615b);

  // floodlights, street plate and frosted glass screen
  for (const x of [6.8, 11.6, 17.7]) {
    caja(x - 0.17, x + 0.17, 4.2, 4.38, -0.16, -0.02, 'metal', MET);
    pano('frente', x - 0.13, x + 0.13, 4.23, 4.35, -0.17, 'liso', 0xd6d6cf);
  }
  aviso('frente', 5.5, 6.2, 2.95, 3.28, -0.03, 'Cra 7 - Cl 93', {fondo: 0x1f6b45, tinta: 0xffffff});
  baranda('frente', 15.7, 18.4, 5.4, 0.15, {alto: 1.25, color: MET, vidrio: 0x9fb0ae});
  for (const x of [5.2, 8.6, 12.2]) caja(x, x + 0.05, 5.4, 6.4, 0.12, 0.17, 'metal', MET);

  // ---------- MAIN TOWER ----------
  const B = 4.8, H = 2.9, F = 5, BAND = 1.35;
  const T = B + F * H;      // terrace level, 19.3
  const TOP = T + H;        // 22.2
  const X0 = 0.7, XB = 17, XS = 18.4, ZF = 5.2, ZB = 14.6;
  caja(X0, XB, B, T, ZF, ZB, 'ladrillo', BT);
  // splayed right flank
  caja(XB, XS, B, TOP, 9.5, ZB, 'ladrillo', BT);
  cuad([XB, B, ZF], [XS, B, 9.5], [XS, TOP, 9.5], [XB, TOP, ZF], 'ladrillo', BT);
  cuad([XB, TOP, ZF], [XS, TOP, 9.5], [XB, TOP, 9.5], [XB, TOP, 7], 'concreto', ROOF);
  caja(16.7, XB, T, TOP, ZF, 6.6, 'ladrillo', BT);

  const mods = [3.2, 0.95, 0.95, 2.7, 0.95, 0.95, 1, 1, 3];
  let sum = 0;
  for (const m of mods) sum += m;
  const W0 = 1.45, W1 = 16.55;
  for (let f = 0; f < F; f++) {
    const y = B + f * H, w0 = y + BAND, w1 = y + H;
    // projecting brick spandrel
    caja(1.3, 16.8, y, w0, 4.6, ZF, 'ladrillo', BT);
    pano('frente', 1.3, 16.8, w0 - 0.08, w0, 4.59, 'ladrillo', BT2);
    pano('frente', 1.3, 16.8, y, y + 0.1, 4.59, 'ladrillo', BT2);
    // ribbon window with large and small panes
    let x = W0;
    for (const m of mods) {
      const w = m * (W1 - W0) / sum;
      ventana('frente', x, x + w, w0, w1 - 0.12, ZF - 0.03, {vidrio: GL, marco: FR, grosor: 0.05});
      x += w;
    }
    pano('frente', W0, W1, w1 - 0.12, w1, ZF - 0.04, 'liso', DARK);
    // left flank: blank at the front, ribbon behind
    caja(0.35, X0, y, w0, 8.6, ZB, 'ladrillo', BT);
    ventana('izq', 8.8, 14.4, w0, w1 - 0.1, X0, {vidrio: GL, marco: FR, nx: 5});
    // right flank: windows near the rear
    ventana('der', 11.3, 14.2, w0, w1 - 0.1, XS, {vidrio: 0x3f474c, marco: FR, nx: 3});
    pano('der', 11.1, 14.4, w0 - 0.12, w0, XS + 0.02, 'ladrillo', BT2);
    // rear
    ventana('fondo', 1.4, 8.4, w0, w1 - 0.1, ZB, {vidrio: GL, marco: FR, nx: 6});
  }
  ventana('fondo', 10, 17, T - H + BAND, T - 0.15, ZB, {vidrio: GL, marco: FR, nx: 6});

  // terrace parapet over the fifth floor
  caja(1.3, 16.8, T, T + 0.75, 4.6, 4.85, 'ladrillo', BT);
  caja(1.3, 16.8, T - 0.02, T + 0.04, 4.6, ZF, 'concreto', ROOF);
  caja(1.3, 1.55, T, T + 0.75, 4.85, ZF, 'ladrillo', BT);
  caja(16.55, 16.8, T, T + 0.75, 4.85, ZF, 'ladrillo', BT);
  caja(X0, X0 + 0.25, T, T + 0.75, ZF, ZB, 'ladrillo', BT);
  caja(X0, 1.55, T, T + 0.75, ZF, ZF + 0.25, 'ladrillo', BT);
  techo(X0, XB, ZF, ZB, T + 0.02, 'concreto', ROOF);
  baranda('frente', 1.35, 4.4, T + 0.75, 4.72, {alto: 0.6, color: MET, cada: 0.3});
  baranda('izq', ZF, ZB - 0.1, T + 0.75, X0 + 0.12, {alto: 0.6, color: MET, cada: 0.3});

  // ---------- PENTHOUSE ----------
  const P0 = 4.4;
  caja(P0, XB, T, TOP, 6.6, ZB, 'ladrillo', BT);
  ventana('frente', P0 + 0.4, 10.4, T + 0.1, TOP - 0.25, 6.6, {vidrio: GL, marco: FR, nx: 5});
  ventana('frente', 10.7, 16.5, T + 0.1, TOP - 0.25, 6.6, {vidrio: GL, marco: FR, nx: 5});
  ventana('izq', 7.4, 13.8, T + 0.1, TOP - 0.3, P0, {vidrio: GL, marco: FR, nx: 5});
  ventana('der', 11.3, 14.2, T + BAND, TOP - 0.2, XS, {vidrio: 0x3f474c, marco: FR, nx: 3});
  ventana('fondo', 5.2, 16.4, T + 1, TOP - 0.3, ZB, {vidrio: GL, marco: FR, nx: 8});
  // overhanging roof band and parapet
  caja(P0 - 0.3, XB, TOP - 0.1, TOP + 0.7, 5.0, ZB, 'ladrillo', BT);
  pano('frente', P0 - 0.3, XB, TOP + 0.6, TOP + 0.7, 4.99, 'ladrillo', BT2);
  caja(XB, XS, TOP, TOP + 0.7, 9.5, ZB, 'ladrillo', BT);
  cuad([XB, TOP, ZF], [XS, TOP, 9.5], [XS, TOP + 0.7, 9.5], [XB, TOP + 0.7, ZF], 'ladrillo', BT);
  cuad([XB, TOP + 0.7, ZF], [XS, TOP + 0.7, 9.5], [XB, TOP + 0.7, 9.5], [XB, TOP + 0.7, 7], 'concreto', ROOF);
  techo(P0, XS - 0.2, 9.5, ZB - 0.2, TOP + 0.72, 'concreto', ROOF);
  const RY = TOP + 0.7;
  baranda('frente', P0 - 0.2, XB, RY, 5.1, {alto: 0.9, color: MET, cada: 0.35});
  baranda('izq', 5.1, ZB - 0.1, RY, P0 - 0.2, {alto: 0.9, color: MET, cada: 0.35});
  baranda('der', 9.6, ZB - 0.1, RY, XS - 0.1, {alto: 0.9, color: MET, cada: 0.35});
  baranda('fondo', P0 - 0.2, XS - 0.1, RY, ZB - 0.1, {alto: 0.9, color: MET, cada: 0.5});
  // lift housing and antennas
  caja(11.5, 15, RY, RY + 1.3, 10.2, 13.4, 'ladrillo', BT2);
  techo(11.5, 15, 10.2, 13.4, RY + 1.32, 'concreto', ROOF);
  for (const x of [15.6, 16.1]) {
    caja(x, x + 0.07, RY, 25.2, 10.5, 10.57, 'metal', 0xb8b8b5);
    caja(x - 0.08, x + 0.15, 24.2, 25.1, 10.4, 10.5, 'metal', 0xd0d0cc);
  }

  // ---------- CONNECTOR AND REAR WING ----------
  const RT = B + 4 * H;     // 16.4
  caja(9.2, 17.8, 0, RT, ZB, 18.3, 'ladrillo', BT);
  techo(9.2, 17.8, ZB, 18.3, RT + 0.02, 'concreto', ROOF);
  const A0 = 8.6, A1 = 18.6, Z0 = 18.3, Z1 = 34.7;
  caja(A0, A1, 0, RT, Z0, Z1, 'ladrillo', BT);
  techo(A0, A1, Z0, Z1, RT + 0.02, 'concreto', ROOF);
  caja(A0, A1, RT, RT + 0.9, Z0, Z0 + 0.25, 'ladrillo', BT);
  caja(A0, A1, RT, RT + 0.9, Z1 - 0.25, Z1, 'ladrillo', BT);
  caja(A0, A0 + 0.25, RT, RT + 0.9, Z0 + 0.25, Z1 - 0.25, 'ladrillo', BT);
  caja(A1 - 0.25, A1, RT, RT + 0.9, Z0 + 0.25, Z1 - 0.25, 'ladrillo', BT);
  caja(12, 15.5, RT, RT + 2.2, 25, 29, 'ladrillo', BT2);
  techo(12, 15.5, 25, 29, RT + 2.22, 'concreto', ROOF);
  for (let f = -1; f < 4; f++) {
    const y = B + f * H, w0 = y + BAND, w1 = y + H - 0.1;
    ventana('izq', 19.4, 26, w0, w1, A0, {vidrio: GL, marco: FR, nx: 6});
    ventana('izq', 27, 33.8, w0, w1, A0, {vidrio: GL, marco: FR, nx: 6});
    ventana('fondo', 9.6, 17.6, w0, w1, Z1, {vidrio: GL, marco: FR, nx: 7});
    ventana('der', 21, 24, w0, w1, A1, {vidrio: GL, marco: FR, nx: 3});
    ventana('der', 29, 32, w0, w1, A1, {vidrio: GL, marco: FR, nx: 3});
    ventana('izq', 15.3, 17.7, w0, w1, 9.2, {vidrio: GL, marco: FR, nx: 2});
    pano('izq', Z0, Z1, w0 - 0.12, w0 - 0.03, A0 - 0.02, 'ladrillo', BT2);
    pano('fondo', A0, A1, w0 - 0.12, w0 - 0.03, Z1 + 0.02, 'ladrillo', BT2);
  }
}
