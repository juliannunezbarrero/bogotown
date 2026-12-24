export const medidas = { ancho: 22.9, fondo: 26.5, alto: 30.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xd8d2c6, C2 = 0xcbc5b8, W = 0xe4e0d7, G = 0x6d8c96, GD = 0x3c4a4e;
  const M = 0xc6cbcd, MW = 0xe6e6e0, R = 0xaab1b4, VR = 0xa9c0c4, WOOD = 0x6b3f28, GREEN = 0x4d6a38;
  const F = i => 3.5 + (i - 2) * 2.95;   // floor level of storey i (2..9), F(10) = roof
  const ROOF = F(10), TOP = ROOF + 0.8;
  const X0 = 0.1, XT = 17.7, XR = 22.8, ZB = 25.3, ZR = 1.2;
  const WT = F(5) + 1.05;                // top of the low wing

  // railing with horizontal steel tubes
  const tubos = (a0, a1, y, p) => {
    baranda('frente', a0, a1, y, p, {alto: 1.0, color: R, cada: 1.2});
    for (let k = 1; k <= 4; k++) caja(a0, a1, y + k * 0.19, y + k * 0.19 + 0.025, p - 0.012, p + 0.012, 'metal', R);
  };

  // ---------- MASSING: tower ----------
  caja(X0, XT, 3.3, ROOF, ZR, ZB, 'concreto', C);
  caja(X0, 6.9, 0, 3.3, ZR, ZB, 'concreto', C);
  caja(6.9, 11.2, 0, 3.3, 4, ZB, 'concreto', C2);
  caja(11.2, XT, 0, 3.3, ZR, ZB, 'concreto', C);
  // full-height piers of the main facade
  caja(X0, 1.1, 0, TOP, 0, ZR, 'concreto', C);
  caja(6.2, 6.9, 0, TOP, 0, ZR, 'concreto', C);
  caja(10.6, 11.2, 0, TOP, 0, ZR, 'concreto', C);
  caja(16.4, XT, 0, TOP + 0.3, 0, ZR, 'concreto', W);

  // ---------- MASSING: low wing (4 storeys) ----------
  caja(XT, XR, 0, WT - 0.5, 0.35, 24.5, 'concreto', C);
  caja(XT, XR, WT - 0.5, WT, 0.35, 0.65, 'concreto', C);
  caja(XR - 0.3, XR, WT - 0.5, WT, 0.65, 24.5, 'concreto', C);
  caja(XT, XR - 0.3, WT - 0.5, WT, 24.2, 24.5, 'concreto', C);
  techo(XT, XR - 0.3, 0.65, 24.2, WT - 0.48, 'liso', 0x9a958b);
  caja(22.1, XR, 0, WT, 0.1, 0.35, 'concreto', W);

  // ---------- GROUND FLOOR ----------
  // left bay
  caja(1.1, 6.2, 0, 3.3, 0.2, ZR, 'concreto', C);
  ventana('frente', 1.7, 5.1, 0.6, 2.95, 0.2, {vidrio: GD, marco: MW, nx: 2, ny: 4});
  caja(5.55, 5.72, 1.75, 2.0, 0.08, 0.2, 'metal', 0x2b2b2b);
  // entrance porch
  caja(6.9, 11.2, 0, 0.2, 0.1, 4, 'concreto', 0xa39d92);
  caja(6.9, 11.2, 0.2, 0.4, 0.6, 4, 'concreto', 0xa39d92);
  caja(6.9, 11.2, 0.4, 0.58, 1.1, 4, 'concreto', 0xa39d92);
  pano('frente', 6.9, 9.3, 0.58, 3.3, 3.97, 'liso', WOOD);
  ventana('frente', 7.3, 8.9, 0.6, 2.8, 3.96, {vidrio: GD, marco: 0x4b2c1c, nx: 2, ny: 1});
  ventana('frente', 9.4, 11.1, 0.6, 3.0, 3.97, {vidrio: GD, marco: MW, nx: 1, ny: 4});
  // right bay
  caja(11.2, 16.4, 0, 3.3, 0.2, ZR, 'concreto', C);
  ventana('frente', 11.3, 16.3, 0.45, 3.0, 0.2, {vidrio: GD, marco: MW, nx: 3, ny: 4});
  // low wing
  ventana('frente', 17.85, 22.05, 0.45, 3.0, 0.35, {vidrio: GD, marco: MW, nx: 3, ny: 4});

  // ---------- LOW WING: upper windows ----------
  for (let i = 2; i <= 4; i++) {
    const y = F(i);
    ventana('frente', 17.9, 22.0, y + 0.2, y + 2.3, 0.35, {vidrio: G, marco: M, nx: 3, ny: 1});
    tubos(17.8, 22.08, y + 0.15, 0.24);
    caja(17.75, 22.1, y + 0.05, y + 0.16, 0.2, 0.36, 'concreto', C2);
  }
  // curtains and open leaf of the top window
  pano('frente', 20.7, 21.9, F(4) + 0.3, F(4) + 2.2, 0.31, 'liso', 0xd5d6d2);
  pano('frente', 17.99, 18.75, F(4) + 0.3, F(4) + 2.2, 0.31, 'liso', 0xcfd3d2);

  // ---------- BALCONY BAYS ----------
  const bahia = (a0, a1, first) => {
    // flush storeys below the first balcony
    caja(a0, a1, 3.3, F(first) - 0.6, 0.1, ZR, 'concreto', C);
    for (let i = 2; i < first; i++) {
      const y = F(i);
      ventana('frente', a0 + 0.2, a1 - 0.2, y + 0.2, y + 2.2, 0.1, {vidrio: G, marco: M, nx: 3, ny: 1});
      tubos(a0 + 0.1, a1 - 0.1, y + 0.15, 0.03);
    }
    for (let i = first; i <= 9; i++) {
      const y = F(i), b0 = a0 - 0.1, b1 = a1 + 0.05, zf = -1.15;
      caja(a0, a1, y - 0.6, y + 0.1, 0, ZR, 'concreto', C);
      caja(b0, b1, y - 0.6, y + 0.1, zf - 0.05, 0, 'concreto', W);
      ventana('frente', a0 + 0.1, a1 - 0.1, y + 0.12, y + 2.3, ZR, {vidrio: G, marco: M, nx: 4, ny: 1});
      if (i <= 5) {
        tubos(b0 + 0.05, b1 - 0.05, y + 0.1, zf);
        baranda('izq', zf, 0, y + 0.1, b0 + 0.06, {alto: 1.0, color: R, cada: 0.25});
        baranda('der', zf, 0, y + 0.1, b1 - 0.06, {alto: 1.0, color: R, cada: 0.25});
      } else {
        baranda('frente', b0 + 0.05, b1 - 0.05, y + 0.1, zf, {alto: 1.0, color: R, vidrio: VR});
        baranda('izq', zf, 0, y + 0.1, b0 + 0.06, {alto: 1.0, color: R, vidrio: VR});
        baranda('der', zf, 0, y + 0.1, b1 - 0.06, {alto: 1.0, color: R, vidrio: VR});
      }
    }
    // top beam and parapet
    caja(a0, a1, ROOF - 0.45, TOP, 0, ZR, 'concreto', C);
  };
  bahia(1.1, 6.2, 3);
  bahia(11.2, 16.4, 4);

  // planted balcony, sixth storey
  caja(11.3, 16.2, F(6) + 0.1, F(6) + 0.55, -1.05, -0.75, 'liso', 0x8a5a42);
  for (let k = 0; k < 14; k++) {
    const x = 11.32 + k * 0.345;
    caja(x, x + 0.3, F(6) + 0.55, F(6) + 1.15 + (k * 7 % 5) * 0.07, -1.04, -0.78, 'liso', k % 2 ? GREEN : 0x5d7a44);
  }

  // ---------- CENTRAL WINDOW BAY ----------
  caja(6.9, 10.6, 3.2, TOP, 0.15, ZR, 'concreto', C);
  caja(6.9, 11.2, 3.2, 3.3, ZR, 4, 'concreto', C2);
  for (let i = 2; i <= 9; i++) {
    const y = F(i);
    ventana('frente', 7.0, 10.5, y + 0.15, y + 2.3, 0.15, {vidrio: G, marco: M, nx: 3, ny: 1});
    if (i === 4) {
      caja(6.95, 10.55, y - 0.55, y + 0.1, -0.85, 0.15, 'concreto', W);
      tubos(7.0, 10.5, y + 0.1, -0.8);
      baranda('izq', -0.8, 0.1, y + 0.1, 7.01, {alto: 1.0, color: R, cada: 0.25});
      baranda('der', -0.8, 0.1, y + 0.1, 10.49, {alto: 1.0, color: R, cada: 0.25});
    } else if (i < 6) {
      tubos(6.95, 10.55, y + 0.12, 0.06);
    } else {
      baranda('frente', 6.95, 10.55, y + 0.12, 0.06, {alto: 0.95, color: R, vidrio: VR});
    }
  }

  // ---------- RIGHT SIDE OF THE TOWER (above the low wing) ----------
  caja(XT, XT + 0.55, WT - 0.55, TOP + 1.3, 5.4, 7.4, 'concreto', W);
  caja(XT - 1.2, XT, ROOF - 0.1, TOP + 1.3, 5.4, 7.4, 'concreto', W);
  const lados = [[1.9, 4.5], [8.4, 11.2], [12.6, 15.4], [16.8, 19.6], [21.0, 23.8]];
  for (let i = 5; i <= 9; i++) {
    const y0 = i === 5 ? WT + 0.15 : F(i) + 0.3;
    for (let k = 0; k < lados.length; k++) {
      const a = lados[k];
      ventana('der', a[0], a[1], y0, F(i) + 2.35, XT, {vidrio: G, marco: M, nx: 2, ny: 1});
      if (i > 5) baranda('der', a[0], a[1], y0, XT + 0.09, {alto: 0.75, color: R, cada: 0.65});
    }
  }

  // ---------- LEFT SIDE ----------
  for (let i = 2; i <= 9; i++) {
    const y = F(i);
    for (let k = 0; k < 5; k++) {
      const z = 2.6 + k * 4.6;
      const w = k % 2 ? 1.3 : 2.4;
      ventana('izq', z, z + w, y + (k % 2 ? 1.0 : 0.4), y + 2.3, X0, {vidrio: G, marco: M, nx: k % 2 ? 1 : 2, ny: 1});
    }
  }
  pano('izq', 14, 17, 0, 2.5, X0 - 0.02, 'metal', 0xb9bab5);

  // ---------- BACK ----------
  for (let i = 2; i <= 9; i++) {
    const y = F(i);
    ventana('fondo', 7.2, 10.4, y + 0.6, y + 2.3, ZB, {vidrio: G, marco: M, nx: 2, ny: 1});
    for (let k = 0; k < 2; k++) {
      const a = k ? 11.6 : 1.3, b = a + 4.7;
      ventana('fondo', a + 0.15, b - 0.15, y + 0.12, y + 2.3, ZB, {vidrio: G, marco: M, nx: 3, ny: 1});
      caja(a, b, y - 0.35, y + 0.08, ZB, ZB + 1.05, 'concreto', C);
      baranda('fondo', a + 0.05, b - 0.05, y + 0.08, ZB + 0.98, {alto: 1.0, color: R, vidrio: VR});
      baranda('izq', ZB, ZB + 0.98, y + 0.08, a + 0.06, {alto: 1.0, color: R, vidrio: VR});
      baranda('der', ZB, ZB + 0.98, y + 0.08, b - 0.06, {alto: 1.0, color: R, vidrio: VR});
    }
    if (i <= 4) ventana('fondo', 18.4, 22.1, y + 0.5, y + 2.3, 24.5, {vidrio: G, marco: M, nx: 3, ny: 1});
  }
  ventana('fondo', 2, 6, 0.8, 2.8, ZB, {vidrio: GD, marco: MW, nx: 3, ny: 2});
  ventana('fondo', 12, 16, 0.8, 2.8, ZB, {vidrio: GD, marco: MW, nx: 3, ny: 2});
  pano('fondo', 8.2, 9.6, 0, 2.4, ZB + 0.02, 'metal', 0x777c7e);

  // ---------- ROOF ----------
  techo(X0, XT, ZR, ZB, ROOF + 0.02, 'liso', 0x9c978d);
  caja(X0, X0 + 0.25, ROOF, TOP, ZR, ZB, 'concreto', C);
  caja(XT - 0.25, XT, ROOF, TOP, ZR, ZB, 'concreto', C);
  caja(X0 + 0.25, XT - 0.25, ROOF, TOP, ZB - 0.25, ZB, 'concreto', C);
  baranda('frente', 0.2, 16.4, TOP, 0.3, {alto: 0.6, color: R, vidrio: VR});
  baranda('der', 1.3, 5.3, TOP, XT - 0.12, {alto: 0.6, color: R, cada: 0.6});
  // terrace planters with small conifers
  for (let k = 0; k < 9; k++) {
    const x = 0.7 + k * 1.75;
    caja(x, x + 0.44, TOP - 0.02, TOP + 0.3, 0.5, 0.94, 'liso', 0x5a5650);
    caja(x + 0.05, x + 0.39, TOP + 0.3, TOP + 0.85, 0.55, 0.89, 'liso', 0x3d5733);
    caja(x + 0.13, x + 0.31, TOP + 0.85, TOP + 1.3, 0.63, 0.81, 'liso', 0x46623a);
  }
  // lift and stair housing
  caja(6.5, 12.3, ROOF, 30.05, 10, 16.5, 'concreto', C2);
  caja(6.35, 12.45, 30.05, 30.2, 9.85, 16.65, 'concreto', W);
  ventana('frente', 7.2, 9.4, ROOF + 0.9, ROOF + 2.3, 10, {vidrio: G, marco: M, nx: 2, ny: 1});
  pano('der', 12, 13, ROOF + 0.02, ROOF + 2.2, 12.32, 'metal', 0x7d8284);
  caja(13.6, 15.2, ROOF, ROOF + 1.1, 18, 20, 'metal', 0xa7abab);
  // equipment on the low wing roof
  caja(19.6, 21.0, WT - 0.5, WT + 0.5, 15, 16.6, 'metal', 0xa7abab);
}
