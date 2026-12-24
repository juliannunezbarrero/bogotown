export const medidas = { ancho: 12.2, fondo: 28.6, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbbd9c, MURO = 0xbfae88, CLARO = 0xd6cfbd, TEJA = 0xa9553b, TEJA2 = 0xc0694b;
  const MARRON = 0x4a2b22, MADERA = 0x5e2c22, VID = 0x2b3236, REJA = 0x2a2220, BORDE = 0xb9ad92;

  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const sube = (p, h) => [p[0], p[1] + h, p[2]];

  // Clay tile slope: A-B is the eave, D-C the ridge
  function falda(A, B, C, D, paso, alto) {
    cuad(A, B, C, D, 'liso', TEJA);
    const L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    const n = Math.max(1, Math.round(L / paso));
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.14) / n, tm = (i + 0.5) / n, t1 = (i + 0.86) / n;
      const pm = sube(mez(A, B, tm), alto), qm = sube(mez(D, C, tm), alto);
      const col = i % 5 === 2 ? 0xb05d42 : TEJA2;
      cuad(mez(A, B, t0), pm, qm, mez(D, C, t0), 'liso', col);
      cuad(pm, mez(A, B, t1), mez(D, C, t1), qm, 'liso', col);
    }
  }

  // Wall with real openings. eje 'x' = parallel to the front, 'z' = parallel to the side
  function muro(eje, p0, p1, a0, a1, h, huecos, color, pBarra) {
    const bx = (u0, u1, y0, y1) => {
      if (u1 - u0 < 0.005 || y1 - y0 < 0.005) return;
      if (eje === 'x') caja(u0, u1, y0, y1, p0, p1, 'concreto', color);
      else caja(p0, p1, y0, y1, u0, u1, 'concreto', color);
    };
    const pt = (a, y, p) => eje === 'x' ? [a, y, p] : [p, y, a];
    let cur = a0;
    for (const o of huecos) {
      bx(cur, o.a, 0, h);
      bx(o.a, o.b, 0, o.y0);
      const r = o.r || 0;
      const curva = (t) => o.y1 - r + r * Math.sqrt(Math.max(0, 1 - (2 * t - 1) * (2 * t - 1)));
      if (r > 0) {
        const N = 10;
        for (let k = 0; k < N; k++) {
          const t0 = k / N, t1 = (k + 1) / N;
          const u0 = o.a + (o.b - o.a) * t0, u1 = o.a + (o.b - o.a) * t1;
          const c0 = curva(t0), c1 = curva(t1);
          for (const p of [p0, p1]) cuad(pt(u0, c0, p), pt(u1, c1, p), pt(u1, h, p), pt(u0, h, p), 'concreto', color);
          cuad(pt(u0, c0, p0), pt(u1, c1, p0), pt(u1, c1, p1), pt(u0, c0, p1), 'concreto', color);
        }
      } else bx(o.a, o.b, o.y1, h);
      if (!o.libre) {
        const w = o.b - o.a, nb = Math.max(1, Math.round(w / 0.15) - 1);
        for (let k = 1; k <= nb; k++) {
          const t = k / (nb + 1), u = o.a + w * t, yt = r > 0 ? curva(t) : o.y1;
          cuad(pt(u - 0.012, o.y0, pBarra), pt(u + 0.012, o.y0, pBarra), pt(u + 0.012, yt, pBarra), pt(u - 0.012, yt, pBarra), 'metal', REJA);
        }
        if (w > 0.6) {
          for (const f of [0.12, 0.6]) {
            const y = o.y0 + (o.y1 - o.y0) * f;
            cuad(pt(o.a, y, pBarra), pt(o.b, y, pBarra), pt(o.b, y + 0.04, pBarra), pt(o.a, y + 0.04, pBarra), 'metal', REJA);
          }
        }
      }
      cur = o.b;
    }
    bx(cur, a1, 0, h);
  }
  const arco = (a, b) => ({ a, b, y0: 0.6, y1: 2.12, r: Math.min(0.62, (b - a) * 0.45) });
  const ran = (a) => ({ a, b: a + 0.18, y0: 0.5, y1: 2.12, libre: true });

  // ---------- PERIMETER WALL ----------
  const H = 2.45;
  muro('x', 0, 0.25, 0.08, 12.0, H, [
    arco(0.6, 1.5), arco(2.0, 3.0), ran(3.25), ran(3.65), arco(4.1, 6.0), ran(6.3),
    arco(6.9, 8.8), ran(9.2), ran(9.8), ran(10.55), ran(11.15)
  ], MURO, 0.12);
  pano('frente', 10.05, 10.47, 0.2, 2.35, -0.012, 'liso', 0xdedfdd);
  pano('frente', 0.08, 12.0, 0, 0.2, -0.01, 'concreto', 0x837b66);
  falda([0, 2.45, -0.25], [12.2, 2.45, -0.25], [12.2, 2.75, 0.15], [0, 2.75, 0.15], 0.3, 0.09);
  falda([0, 2.45, 0.5], [12.2, 2.45, 0.5], [12.2, 2.75, 0.15], [0, 2.75, 0.15], 0.3, 0.09);

  // Side street, with the entrance gate beside the corner
  muro('z', 11.75, 12.0, 0.25, 21.0, H, [
    { a: 0.6, b: 2.7, y0: 0, y1: 2.35 }, ran(3.2), ran(3.8), arco(4.6, 5.9), ran(6.3), ran(6.8),
    { a: 7.5, b: 8.7, y0: 0, y1: 2.3 }, ran(9.2), arco(9.9, 11.4), arco(12.1, 13.6), ran(14.1),
    arco(14.8, 16.3), arco(17.0, 18.5), ran(19.0), ran(19.6)
  ], MURO, 11.88);
  const tramo = (z0, z1) => {
    falda([12.19, 2.45, z0], [12.19, 2.45, z1], [11.86, 2.75, z1], [11.86, 2.75, z0], 0.3, 0.09);
    falda([11.5, 2.45, z0], [11.5, 2.45, z1], [11.86, 2.75, z1], [11.86, 2.75, z0], 0.3, 0.09);
  };
  tramo(0.1, 0.45);
  tramo(2.85, 21.1);
  // Raised tiled canopy over the gate
  caja(11.72, 12.03, 2.4, 2.72, 0.4, 2.9, 'concreto', MURO);
  falda([12.19, 2.68, 0.3], [12.19, 2.68, 3.0], [11.7, 3.05, 3.0], [11.7, 3.05, 0.3], 0.27, 0.09);
  falda([11.2, 2.68, 0.3], [11.2, 2.68, 3.0], [11.7, 3.05, 3.0], [11.7, 3.05, 0.3], 0.27, 0.09);
  caja(12.0, 12.06, 0, 2.6, 2.72, 2.8, 'metal', MARRON);

  // Left wall with vertical slots, brick plinth
  muro('z', 0.08, 0.3, 0.25, 4.5, 2.85, [0.8, 1.55, 2.3, 3.05].map(a => ({ a, b: a + 0.24, y0: 1.0, y1: 2.45, libre: true })), CLARO, 0.2);
  pano('izq', 0, 4.5, 0, 0.7, 0.07, 'ladrillo', 0xa65b3c);
  caja(0.01, 0.1, 0.7, 0.84, 0, 4.5, 'liso', 0x77808f);

  // Dark corrugated cover over the front yard
  inclinado(0.3, 6.6, 2.65, 0.25, 2.98, 4.5, 'metal', 0x4b4e52);
  for (let i = 0; i < 21; i++) {
    const x = 0.4 + i * 0.3;
    inclinado(x, x + 0.08, 2.68, 0.25, 3.01, 4.5, 'metal', 0x64686c);
  }
  caja(6.5, 6.6, 0, 2.62, 0.25, 0.35, 'metal', MARRON);

  // Flat-roofed ground floor volume in front of the gable
  caja(0.3, 6.6, 0, 3.15, 4.5, 7.5, 'concreto', CREMA);
  caja(0.22, 6.68, 3.15, 3.25, 4.42, 7.5, 'liso', 0x75523f);
  ventana('frente', 1.0, 3.2, 0.9, 2.3, 4.5, { vidrio: VID, marco: MARRON, nx: 3 });
  ventana('frente', 4.0, 6.0, 0.9, 2.3, 4.5, { vidrio: VID, marco: MARRON, nx: 3 });
  ventana('der', 5.2, 6.8, 0.9, 2.3, 6.6, { vidrio: VID, marco: MARRON, nx: 2 });
  caja(5.2, 5.35, 3.25, 3.5, 4.55, 4.7, 'metal', 0x33302e);

  // ---------- MAIN HOUSE: TWO GABLED WINGS ----------
  const X0 = 0.35, X1 = 7.45, XR = 3.9, YR = 7.4, YE = 4.9;
  const Z1 = 7.5, Z2 = 14.0, Z3 = 20.4, ZR = 17.2, YR2 = 7.2, XG = 11.2;
  caja(X0, X1, 0, 5.1, Z1, Z3, 'concreto', CREMA);
  caja(X1, XG, 0, 5.1, Z2, Z3, 'concreto', CREMA);

  for (const z of [Z1, Z3]) {
    cuad([X0, 5.1, z], [X1, 5.1, z], [XR, YR - 0.03, z], [(X0 + XR) / 2, (5.1 + YR - 0.03) / 2, z], 'concreto', CREMA);
  }
  cuad([XG, 5.1, Z2], [XG, 5.1, Z3], [XG, YR2 - 0.03, ZR], [XG, (5.1 + YR2 - 0.03) / 2, (Z2 + ZR) / 2], 'concreto', CREMA);

  // Roofs
  const ZA = 7.1, ZB = 20.75;
  falda([7.8, YE, ZA], [7.8, YE, ZB], [XR, YR, ZB], [XR, YR, ZA], 0.27, 0.07);
  falda([0.0, YE, ZA], [0.0, YE, ZB], [XR, YR, ZB], [XR, YR, ZA], 0.27, 0.07);
  const XB = 11.65;
  falda([XR, YE, 13.6], [XB, YE, 13.6], [XB, YR2, ZR], [XR, YR2, ZR], 0.27, 0.07);
  falda([XR, YE, 20.8], [XB, YE, 20.8], [XB, YR2, ZR], [XR, YR2, ZR], 0.27, 0.07);
  caja(XR - 0.12, XR + 0.12, YR - 0.05, YR + 0.12, ZA, ZB, 'liso', 0x8f4a36);
  caja(XR, XB, YR2 - 0.05, YR2 + 0.12, ZR - 0.12, ZR + 0.12, 'liso', 0x8f4a36);

  // Barge boards
  for (const z of [ZA, ZB]) for (const xe of [0.0, 7.8]) {
    cuad([xe, YE - 0.24, z], [XR, YR - 0.26, z], [XR, YR + 0.03, z], [xe, YE + 0.03, z], 'liso', BORDE);
  }
  for (const ze of [13.6, 20.8]) {
    cuad([XB, YE - 0.24, ze], [XB, YR2 - 0.26, ZR], [XB, YR2 + 0.03, ZR], [XB, YE + 0.03, ze], 'liso', BORDE);
  }
  // Eaves, soffits and gutters
  caja(X1, 7.8, 4.76, 4.9, ZA, 13.7, 'liso', BORDE);
  caja(7.72, 7.88, 4.8, 4.93, ZA, 12.0, 'metal', MARRON);
  caja(0.02, X0, 4.76, 4.9, ZA, ZB, 'liso', BORDE);
  caja(X1, XB, 4.72, 4.9, 13.6, Z2, 'liso', BORDE);
  caja(9.6, XB, 4.82, 4.94, 13.52, 13.62, 'metal', MARRON);
  caja(X1, XB, 4.74, 4.9, Z3, 20.8, 'liso', BORDE);

  // Chimney on the front gable
  caja(3.4, 4.5, 0, 7.98, 7.0, 7.85, 'concreto', CREMA);
  caja(3.36, 4.54, 7.98, 8.1, 6.96, 7.89, 'concreto', 0xa99c80);

  // Upper front window with its for-sale sign
  ventana('frente', 5.05, 6.75, 3.45, 4.85, Z1, { vidrio: VID, marco: MARRON, nx: 3, grosor: 0.09 });
  pano('frente', 5.12, 5.6, 3.52, 4.78, Z1 - 0.07, 'liso', 0x6b3a29);
  for (let i = 0; i < 9; i++) pano('frente', 5.7 + i * 0.115, 5.72 + i * 0.115, 3.5, 4.8, Z1 - 0.075, 'metal', REJA);
  aviso('frente', 5.85, 6.55, 4.1, 4.65, Z1 - 0.09, 'VENDO', { fondo: 0xc4402f, tinta: 0xffffff });

  // ---------- DIAGONAL BAY IN THE INNER CORNER ----------
  const A = [X1, 11.6], B = [9.85, Z2], s = Math.SQRT1_2;
  const dg = (t, y, d) => [A[0] + (B[0] - A[0]) * t + s * d, y, A[1] + (B[1] - A[1]) * t - s * d];
  const pd = (t0, t1, y0, y1, d, m, c) => cuad(dg(t0, y0, d), dg(t1, y0, d), dg(t1, y1, d), dg(t0, y1, d), m, c);
  pd(0, 1, 0, 5.0, 0, 'concreto', CREMA);
  pd(0.1, 0.9, 3.05, 4.78, 0.03, 'liso', MARRON);
  pd(0.13, 0.87, 3.15, 4.7, 0.05, 'vidrio', VID);
  for (let i = 0; i <= 16; i++) {
    const t = 0.13 + 0.74 * i / 16, w = i % 4 === 0 ? 0.009 : 0.003;
    pd(t - w, t + w, 3.12, 4.72, 0.08, 'metal', REJA);
  }
  for (const y of [3.65, 4.2]) pd(0.12, 0.88, y, y + 0.03, 0.085, 'metal', REJA);
  cuad(dg(0.1, 3.05, 0), dg(0.9, 3.05, 0), dg(0.9, 3.05, 0.12), dg(0.1, 3.05, 0.12), 'liso', MARRON);
  // Projecting brown cap
  pd(-0.08, 1.08, 4.8, 5.03, 0.4, 'liso', MARRON);
  for (const y of [4.8, 5.03]) {
    cuad(dg(-0.08, y, 0.4), dg(1.08, y, 0.4), [9.95, y, 14.05], [X1, y, 14.05], 'liso', 0x5a352a);
  }
  // Ground floor window under the bay
  pd(0.2, 0.8, 0.85, 2.3, 0.03, 'liso', MARRON);
  pd(0.23, 0.77, 0.93, 2.22, 0.05, 'vidrio', VID);

  // Downpipes
  caja(X1, X1 + 0.1, 0, 4.8, 11.3, 11.4, 'metal', MARRON);
  caja(9.98, 10.08, 0, 4.8, Z2 - 0.1, Z2, 'metal', MARRON);

  // Ground floor openings onto the yard
  ventana('frente', 10.2, 11.0, 0.9, 2.3, Z2, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('der', 8.0, 9.0, 0.05, 2.25, X1, { vidrio: 0x3a2a24, marco: MARRON });
  ventana('der', 9.5, 11.0, 0.9, 2.3, X1, { vidrio: VID, marco: MARRON, nx: 2 });

  // ---------- SIDE STREET GABLE: TIMBER PANEL ----------
  caja(XG, XG + 0.08, 2.6, 6.45, 16.3, 18.1, 'liso', MADERA);
  cuad([XG + 0.08, 6.45, 16.3], [XG + 0.08, 6.45, 18.1], [XG + 0.08, 7.0, ZR], [XG + 0.08, 6.72, 16.75], 'liso', MADERA);
  for (let i = 1; i < 12; i++) {
    const z = 16.3 + i * 0.15;
    pano('der', z - 0.01, z + 0.01, 2.6, 6.45, XG + 0.09, 'liso', 0x3f1c17);
  }
  ventana('der', 16.4, 18.0, 3.75, 5.3, XG + 0.1, { vidrio: VID, marco: MARRON, nx: 4, ny: 3, saliente: 0.08 });
  ventana('der', 15.0, 16.6, 0.9, 2.2, XG, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('der', 17.6, 19.2, 0.9, 2.2, XG, { vidrio: VID, marco: MARRON, nx: 2 });

  // ---------- BACK ----------
  ventana('fondo', 1.4, 3.0, 3.6, 4.8, Z3, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('fondo', 4.8, 6.4, 3.6, 4.8, Z3, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('fondo', 8.4, 10.0, 3.4, 4.6, Z3, { vidrio: VID, marco: MARRON, nx: 2 });
  // Low rear service volume
  caja(X0, 7.0, 0, 2.9, Z3, 28.4, 'concreto', CREMA);
  caja(X0 - 0.07, 7.07, 2.9, 3.02, Z3, 28.47, 'liso', 0x75523f);
  techo(X0 + 0.15, 6.85, Z3 + 0.4, 28.2, 3.03, 'concreto', 0x8d8a83);
  ventana('der', 22.0, 23.6, 0.9, 2.2, 7.0, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('der', 25.0, 26.6, 0.9, 2.2, 7.0, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('fondo', 1.5, 3.0, 0.9, 2.2, 28.4, { vidrio: VID, marco: MARRON, nx: 2 });
  ventana('fondo', 4.4, 5.9, 0.9, 2.2, 28.4, { vidrio: VID, marco: MARRON, nx: 2 });
  // Rear return of the perimeter wall
  caja(7.0, 12.0, 0, H, 21.0, 21.2, 'concreto', MURO);
  caja(7.0, 12.05, H, H + 0.1, 20.95, 21.25, 'liso', TEJA);
}
