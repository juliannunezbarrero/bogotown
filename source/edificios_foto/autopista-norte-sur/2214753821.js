export const medidas = { ancho: 57.4, fondo: 71.4, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 57.4, CX = 28.7, F = 2.63, N = 4;
  const ZW = 1.5, ZC = 2.3, ZB = 13, ZF = 43, XW = 45.4, H = 11.5;
  const LAD = 0x9c5a42, LAD2 = 0x8a4c38, LAD3 = 0xa8644a;
  const MARCO = 0x8b8d8a, OSC = 0x4b4744, VID = 0x7f8d94, CON = 0xa39a8c, CUB = 0x77716a;
  const op = { vidrio: VID, marco: MARCO };

  // Main volumes: front bar and rear wing
  caja(0, W, 0, 11.2, ZC, ZB, 'ladrillo', LAD);
  caja(XW, W, 0, 11.2, ZB, ZF, 'ladrillo', LAD);
  techo(0.2, W - 0.2, ZC + 0.2, ZB - 0.2, 11.22, 'concreto', CUB);
  techo(XW + 0.2, W - 0.2, ZB - 0.2, ZF - 0.2, 11.22, 'concreto', CUB);

  // Parapets
  caja(0, W, 11.2, H, ZC, ZC + 0.2, 'ladrillo', LAD2);
  caja(0, XW, 11.2, H, ZB - 0.2, ZB, 'ladrillo', LAD2);
  caja(0, 0.2, 11.2, H, ZC + 0.2, ZB - 0.2, 'ladrillo', LAD2);
  caja(W - 0.2, W, 11.2, H, ZC + 0.2, ZF - 0.2, 'ladrillo', LAD2);
  caja(XW, XW + 0.2, 11.2, H, ZB, ZF - 0.2, 'ladrillo', LAD2);
  caja(XW, W, 11.2, H, ZF - 0.2, ZF, 'ladrillo', LAD2);

  // Main facade: two mirrored halves around the central joint
  for (const s of [-1, 1]) {
    const X = d => CX + s * d;
    const bx = (d0, d1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, c);
    const vt = (d0, d1, y0, y1, p, o) =>
      ventana('frente', Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, p, o);
    const br = (d0, d1, y, p) =>
      baranda('frente', Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y, p,
        { alto: 0.5, color: 0xb5b0a6, cada: 0.2 });

    // Flat brick wall in the centre
    bx(0, 5.4, 0, H, ZW, ZC, 'ladrillo', LAD);
    bx(0, 3.1, H, H + 0.08, ZW, ZC, 'ladrillo', LAD2);

    // Angled bay window
    const A = [3.1, ZW], B = [4.7, 0], C = [5.4, 0.5], D = [5.4, ZW], HB = 12.05;
    const wall = (P, Q, y0, y1, c) => cuad(
      [X(P[0]), y0, P[1]], [X(Q[0]), y0, Q[1]],
      [X(Q[0]), y1, Q[1]], [X(P[0]), y1, P[1]], 'ladrillo', c);
    for (const [P, Q] of [[A, B], [B, C], [C, D]]) {
      wall(P, Q, 0, 10.9, LAD);
      wall(P, Q, 10.9, HB, LAD2);
    }
    wall(A, D, H, HB, LAD2);
    cuad([X(A[0]), HB, A[1]], [X(B[0]), HB, B[1]],
      [X(C[0]), HB, C[1]], [X(D[0]), HB, D[1]], 'concreto', CUB);
    const len = Math.sqrt(1.6 * 1.6 + 1.5 * 1.5);
    const nd = -1.5 / len, nz = -1.6 / len;
    const obl = (t0, t1, y0, y1, o, m, c) => {
      const q = (t, y) => [X(3.1 + 1.6 * t + nd * o), y, ZW - 1.5 * t + nz * o];
      cuad(q(t0, y0), q(t1, y0), q(t1, y1), q(t0, y1), m, c);
    };

    for (let i = 0; i < N; i++) {
      const y = i * F;
      // Bay glazing
      obl(0.09, 0.97, y + 1.18, y + 2.65, 0.02, 'metal', MARCO);
      obl(0.13, 0.93, y + 1.27, y + 2.56, 0.045, 'vidrio', VID);
      obl(0.52, 0.55, y + 1.27, y + 2.56, 0.065, 'metal', MARCO);
      obl(0.07, 0.99, y + 1.08, y + 1.18, 0.05, 'ladrillo', LAD2);

      // Bedroom window next to the central joint
      vt(1.5, 3.0, y + 1.25, y + 2.62, ZW, { vidrio: VID, marco: MARCO, nx: 2 });
      bx(1.42, 3.05, y + 1.15, y + 1.25, ZW - 0.08, ZW, 'ladrillo', LAD2);

      // Recessed living-room windows with low railings
      vt(5.45, 8.0, y + 1.0, y + 2.88, ZC, { vidrio: VID, marco: OSC, nx: 3 });
      vt(8.2, 9.9, y + 1.0, y + 2.88, ZC, { vidrio: VID, marco: OSC, nx: 2 });
      br(5.45, 8.0, y + 1.0, ZW + 0.1);
      br(8.2, 9.9, y + 1.0, ZW + 0.1);

      // Windows in the set-back stretch beyond the chimney
      vt(12.2, 13.9, y + 1.2, y + 2.65, ZC, { vidrio: VID, marco: MARCO, nx: 2 });
      vt(14.8, 16.5, y + 1.2, y + 2.65, ZC, { vidrio: VID, marco: MARCO, nx: 2 });

      // Small windows on the blank projecting volume
      vt(21.7, 22.4, y + 1.6, y + 2.25, 0.3, { vidrio: 0x59636a, marco: OSC });

      // End recess
      vt(23.9, 26.2, y + 1.0, y + 2.88, ZC, { vidrio: VID, marco: OSC, nx: 2 });
      vt(26.4, 28.35, y + 1.0, y + 2.88, ZC, { vidrio: VID, marco: OSC, nx: 2 });
      br(23.85, 28.35, y + 1.0, ZW + 0.1);
    }

    // Brick spandrels between recesses
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? 0 : (i - 1) * F + 2.9;
      const y1 = i === N ? H : i * F + 1.0;
      const c = i === N ? LAD2 : LAD;
      bx(5.4, 9.9, y0, y1, ZW, ZC, 'ladrillo', c);
      bx(23.8, 28.7, y0, y1, ZW, ZC, 'ladrillo', c);
    }
    bx(8.02, 8.18, 0, H - 0.1, ZW + 0.03, ZC, 'ladrillo', LAD2);
    bx(26.22, 26.38, 0, H - 0.1, ZW + 0.03, ZC, 'ladrillo', LAD2);
    bx(28.4, 28.7, 0, H - 0.1, ZW + 0.01, ZC, 'ladrillo', LAD);

    // Chimney
    bx(9.9, 11.1, 0, 10.7, 1.1, ZC, 'ladrillo', LAD3);
    bx(9.75, 10.95, 10.7, 13.2, 1.1, 2.4, 'ladrillo', LAD2);
    bx(9.7, 11.0, 13.2, 13.35, 1.05, 2.45, 'concreto', CON);
    bx(10.0, 10.7, 12.65, 13.05, 1.07, 1.1, 'liso', 0x2c2927);

    // Blank projecting volume with raised parapet
    bx(17.3, 23.8, 0, 11.5, 0.3, ZC, 'ladrillo', LAD);
    bx(17.3, 23.8, 11.5, 12.1, 0.3, 2.8, 'ladrillo', LAD2);
    bx(19.6, 19.9, 12.1, 12.35, 0.6, 0.9, 'concreto', CON);

    // Sloped brick stair heads on the roof
    const a = Math.min(X(17.8), X(22.8)), b = Math.max(X(17.8), X(22.8));
    caja(a, b, 11.2, 11.8, 5, 9.5, 'ladrillo', LAD2);
    inclinado(a, b, 11.8, 5, 13.2, 9.5, 'ladrillo', LAD2);
    pano('fondo', a, b, 11.8, 13.2, 9.5, 'ladrillo', LAD2);
    for (const x of [a, b]) {
      cuad([x, 11.8, 5], [x, 11.8, 9.5], [x, 13.2, 9.5], [x, 11.8, 5], 'ladrillo', LAD2);
    }

    // Downpipe beside the bay and vents
    bx(3.08, 3.16, 0, 11.2, ZW - 0.09, ZW, 'metal', 0x6f4a3c);
    for (let i = 0; i < N; i++) {
      bx(2.65, 2.85, i * F + 0.75, i * F + 0.95, ZW - 0.05, ZW, 'liso', 0x3b3532);
    }
  }

  // Central construction joint
  caja(CX - 0.04, CX + 0.04, 0, H, ZW - 0.05, ZW, 'metal', 0x7a4a3a);

  // Rear facade
  rejilla(0.8, XW - 0.8, 0, N * F, 12, N, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && (i === 3 || i === 8)) {
      ventana('fondo', a0 + 0.8, a1 - 0.8, 0.05, 2.45, ZB, { vidrio: 0x59636a, marco: OSC, nx: 2 });
      caja(a0 + 0.4, a1 - 0.4, 2.55, 2.75, ZB, ZB + 1.2, 'concreto', CON);
    } else if (i % 3 === 0) {
      ventana('fondo', a0 + 1.2, a1 - 1.2, y0 + 1.5, y0 + 2.5, ZB, op);
    } else {
      ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 1.2, y0 + 2.6, ZB,
        { vidrio: VID, marco: MARCO, nx: 2 });
    }
  });

  // Rear wing: both long sides and its end
  rejilla(ZB + 1, ZF - 1, 0, N * F, 8, N, (a0, a1, y0) => {
    ventana('izq', a0 + 0.8, a1 - 0.8, y0 + 1.2, y0 + 2.6, XW,
      { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', a0 + 0.8, a1 - 0.8, y0 + 1.2, y0 + 2.6, W,
      { vidrio: VID, marco: MARCO, nx: 2, saliente: 0 });
  });
  rejilla(XW + 0.8, W - 0.8, 0, N * F, 3, N, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 1.2, y0 + 2.6, ZF,
      { vidrio: VID, marco: MARCO, nx: 2 });
  });

  // Mostly blank end walls with small windows
  for (let i = 0; i < N; i++) {
    for (const z of [5.2, 9.4]) {
      ventana('izq', z, z + 0.8, i * F + 1.6, i * F + 2.4, 0,
        { vidrio: 0x59636a, marco: OSC, saliente: 0 });
      ventana('der', z, z + 0.8, i * F + 1.6, i * F + 2.4, W,
        { vidrio: 0x59636a, marco: OSC, saliente: 0 });
    }
  }

  // Rooftop service volumes
  caja(26.5, 30.9, 11.2, 12.7, 7, 10.5, 'ladrillo', LAD2);
  caja(26.3, 31.1, 12.7, 12.85, 6.8, 10.7, 'concreto', CON);
  caja(49, 53.5, 11.2, 12.7, 26, 30, 'ladrillo', LAD2);
  caja(48.8, 53.7, 12.7, 12.85, 25.8, 30.2, 'concreto', CON);
}
