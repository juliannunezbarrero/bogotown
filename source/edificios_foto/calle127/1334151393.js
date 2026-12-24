export const medidas = { ancho: 6.5, fondo: 18.1, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.5;
  const BLANCO = 0xe6e4df, BLANCO2 = 0xd8d5ce, TEJA = 0x8a4b3a, TEJA2 = 0x9c5a45;
  const LADR = 0xa5543f, HUELLA = 0x8f4a38, MARRON = 0x4a372f, VID = 0x7f8a8c, REJA = 0xe9e6df;
  const ZF = 3.6;   // ground / main floor wall (behind the front stair)
  const ZU = 3.9;   // upper floor wall
  const ZR = 5.1;   // recessed upper wall beside the chimney
  const ZB = 14.6;  // back wall
  const PISO = 1.6; // main floor level
  const XU = 4.8;   // right end of the projecting upper volume

  // ---------- helpers ----------
  // tiled slope with raised barrel-tile ribs
  function tejado(x0, x1, y0, z0, y1, z1){
    inclinado(x0, x1, y0, z0, y1, z1, 'liso', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.23));
    const s = (x1 - x0) / n, h = 0.055;
    for (let i = 0; i < n; i++){
      const a = x0 + i * s + s * 0.18, b = x0 + (i + 1) * s - s * 0.18, m = (a + b) / 2;
      const c = i % 3 === 1 ? 0x7d4335 : TEJA2;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
    }
  }
  // diagonal white security grille on a front-facing plane
  function celosia(a0, a1, y0, y1, z, nx, ny, color){
    const t = 0.024;
    rejilla(a0, a1, y0, y1, nx, ny, (a, b, c, d) => {
      cuad([a, c, z], [b, d - t, z], [b, d, z], [a, c + t, z], 'liso', color);
      cuad([a, d - t, z], [b, c, z], [b, c + t, z], [a, d, z], 'liso', color);
    }, {margenX: 0, margenY: 0});
  }
  // stair parapet, sloping along z, with brick coping
  function murete(x0, x1, z0, y0, z1, y1){
    cuad([x0, 0, z0], [x0, 0, z1], [x0, y1, z1], [x0, y0, z0], 'concreto', BLANCO);
    cuad([x1, 0, z0], [x1, 0, z1], [x1, y1, z1], [x1, y0, z0], 'concreto', BLANCO);
    cuad([x0, 0, z0], [x1, 0, z0], [x1, y0, z0], [x0, y0, z0], 'concreto', BLANCO);
    cuad([x0, 0, z1], [x1, 0, z1], [x1, y1, z1], [x0, y1, z1], 'concreto', BLANCO);
    const a = Math.max(0, x0 - 0.03), b = x1 + 0.03, h = 0.08;
    inclinado(a, b, y0 + h, z0, y1 + h, z1, 'liso', LADR);
    cuad([a, y0, z0], [a, y1, z1], [a, y1 + h, z1], [a, y0 + h, z0], 'liso', LADR);
    cuad([b, y0, z0], [b, y1, z1], [b, y1 + h, z1], [b, y0 + h, z0], 'liso', LADR);
    cuad([a, y0, z0], [b, y0, z0], [b, y0 + h, z0], [a, y0 + h, z0], 'liso', LADR);
    cuad([a, y1, z1], [b, y1, z1], [b, y1 + h, z1], [a, y1 + h, z1], 'liso', LADR);
  }

  // ---------- main volumes ----------
  caja(0, 4.2, 0, 4.2, ZF, ZB, 'concreto', BLANCO);
  caja(4.2, W, PISO, 4.2, ZF, ZB, 'concreto', BLANCO);
  caja(4.2, W, 0, PISO, 4.2, ZB, 'concreto', BLANCO2);
  caja(6.35, W, 0, PISO, ZF, 4.2, 'concreto', BLANCO);
  caja(0, XU, 4.2, 6.45, ZU, ZB, 'concreto', BLANCO);
  caja(XU, W, 4.2, 6.62, ZR, ZB, 'concreto', BLANCO);

  // ---------- recessed garage door ----------
  pano('frente', 4.2, 6.35, 0, PISO, 4.18, 'liso', 0x3a2a25);
  for (let i = 0; i < 12; i++){
    const x = 4.24 + i * 0.176;
    caja(x, x + 0.13, 0.04, 1.5, 4.14, 4.19, 'liso', 0x49342c);
  }
  caja(4.2, 6.35, 1.5, PISO, 4.1, 4.2, 'liso', 0x2e221e);

  // ---------- front stair ----------
  const R = PISO / 9;
  const XS0 = 0.18, XS1 = 1.6, XS2 = 2.5;
  function peldano(x0, x1, alto, z0, z1){
    caja(x0, x1, 0, alto - 0.05, z0 + 0.03, z1, 'liso', 0xa8604c);
    caja(x0, x1, alto - 0.05, alto, z0, z1, 'liso', HUELLA);
  }
  for (let i = 0; i < 4; i++) peldano(XS0, XS2, R * (i + 1), 0.08 + i * 0.28, 0.36 + i * 0.28);
  peldano(XS0, XS2, R * 5, 1.2, 2.06);
  for (let i = 0; i < 3; i++) peldano(XS0, XS1, R * (6 + i), 2.06 + i * 0.28, 2.34 + i * 0.28);
  peldano(XS0, XS1, PISO, 2.9, ZF);

  murete(0.03, XS0, 0.05, 0.5, ZF, 2.35);
  murete(XS1, XS1 + 0.17, 2.06, 1.55, ZF, 2.45);
  murete(XS2, XS2 + 0.18, 0.05, 0.5, 1.35, 1.35);
  // level part of the parapet and its return
  caja(XS2, XS2 + 0.18, 0, 1.43, 1.35, 2.2, 'concreto', BLANCO);
  caja(XS1, XS2 + 0.18, 0, 1.43, 2.06, 2.22, 'concreto', BLANCO);
  // planter behind the return wall
  caja(XS1 + 0.17, XS2 + 0.18, 0, 1.2, 2.22, ZF, 'concreto', BLANCO2);

  // ---------- entrance ----------
  pano('frente', 0.1, 1.42, PISO, 3.68, ZF - 0.015, 'liso', 0xdcd9d2);
  ventana('frente', 0.12, 0.94, PISO + 0.03, 3.65, ZF - 0.02, {vidrio: 0x4b4f50, marco: REJA, grosor: 0.06, saliente: 0.05});
  celosia(0.17, 0.89, PISO + 0.09, 3.6, ZF - 0.075, 4, 10, REJA);
  caja(0.86, 0.9, 2.5, 2.72, ZF - 0.11, ZF, 'metal', 0x6b6660);
  caja(0.98, 1.4, PISO, 3.65, ZF - 0.05, ZF, 'liso', 0xe2dfd8);
  ventana('frente', 1.03, 1.35, 2.55, 3.58, ZF - 0.05, {vidrio: 0x4b4f50, marco: REJA, grosor: 0.04, saliente: 0.03});
  celosia(1.07, 1.31, 2.6, 3.54, ZF - 0.085, 2, 6, REJA);
  pano('frente', 1.05, 1.33, 1.75, 2.42, ZF - 0.055, 'liso', 0xcfcbc3);
  // house number plate
  caja(1.5, 1.74, 3.22, 3.34, ZF - 0.03, ZF, 'liso', 0x33302e);

  // ---------- triple windows: small-paned casements + centre pane ----------
  function ventanal(a0, a1, y0, y1, p, lado, ny){
    ventana('frente', a0, a0 + lado, y0, y1, p, {vidrio: VID, marco: MARRON, grosor: 0.07, saliente: 0.07, nx: 2, ny});
    ventana('frente', a1 - lado, a1, y0, y1, p, {vidrio: VID, marco: MARRON, grosor: 0.07, saliente: 0.07, nx: 2, ny});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, p - 0.13, p, 'liso', MARRON);
    caja(a0 - 0.02, a1 + 0.02, y1, y1 + 0.05, p - 0.09, p, 'liso', MARRON);
  }
  // main floor
  ventanal(1.82, 4.65, 2.32, 3.55, ZF, 0.55, 4);
  ventana('frente', 2.37, 4.1, 2.32, 3.55, ZF, {vidrio: 0x9a9c94, marco: MARRON, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  celosia(2.44, 3.21, 2.39, 3.48, ZF - 0.035, 4, 5, 0xc9c5ba);
  celosia(3.26, 4.03, 2.39, 3.48, ZF - 0.035, 4, 5, 0xc9c5ba);
  // upper floor
  ventanal(2.05, 4.0, 4.92, 6.02, ZU, 0.44, 4);
  ventana('frente', 2.49, 3.56, 4.92, 6.02, ZU, {vidrio: 0x9fabad, marco: MARRON, grosor: 0.07, saliente: 0.06});
  ventana('frente', 0.38, 0.98, 4.92, 6.02, ZU, {vidrio: VID, marco: MARRON, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1});
  caja(0.33, 1.03, 4.83, 4.92, ZU - 0.13, ZU, 'liso', MARRON);
  // small window in the recess, beside the chimney
  ventana('frente', 6.0, 6.38, 5.4, 6.05, ZR, {vidrio: VID, marco: MARRON, grosor: 0.06, saliente: 0.05});

  // ---------- projecting fascia and tiled skirt roof ----------
  caja(0, W, 3.74, 4.2, 2.9, ZF, 'concreto', BLANCO);
  caja(0, W, 4.12, 4.2, 2.85, 2.9, 'liso', BLANCO2);
  const P = 0.38;
  const yS = z => 4.21 + (z - 2.83) * P;
  tejado(0, XU, 4.21, 2.83, yS(ZU), ZU);
  tejado(XU, W, 4.21, 2.83, yS(ZR), ZR);
  cuad([0, 4.2, 2.85], [0, 4.2, ZU], [0, yS(ZU), ZU], [0, 4.21, 2.85], 'concreto', BLANCO);
  cuad([W, 4.2, 2.85], [W, 4.2, ZR], [W, yS(ZR), ZR], [W, 4.21, 2.85], 'concreto', BLANCO);

  // ---------- main tiled roof ----------
  const ZC = 9.25, YC = 7.45, Z0 = 3.72, Y0 = 6.46;
  const m = (YC - Y0) / (ZC - Z0);
  const yR = z => Y0 + (z - Z0) * m;
  caja(0, XU + 0.08, 6.3, 6.45, Z0 + 0.03, ZU, 'liso', BLANCO2);
  caja(XU + 0.08, W, 6.5, 6.64, ZR - 0.15, ZR, 'liso', BLANCO2);
  tejado(0, XU + 0.08, Y0, Z0, YC, ZC);
  tejado(XU + 0.08, W, yR(ZR - 0.18), ZR - 0.18, YC, ZC);
  tejado(0, W, Y0, ZB + 0.18, YC, ZC);
  caja(0, W, 6.3, 6.45, ZB, ZB + 0.15, 'liso', BLANCO2);
  caja(0, W, YC - 0.03, YC + 0.1, ZC - 0.12, ZC + 0.12, 'liso', TEJA);
  // gable ends
  cuad([0, 6.4, Z0 + 0.03], [0, 6.4, ZB + 0.15], [0, YC, ZC + 0.01], [0, YC, ZC - 0.01], 'concreto', BLANCO);
  cuad([W, 6.4, ZR], [W, 6.4, ZB + 0.15], [W, YC, ZC], [W, yR(ZR), ZR], 'concreto', BLANCO);
  // exposed side of the roof where the upper volume projects
  cuad([XU, 6.4, Z0 + 0.03], [XU, 6.4, ZR], [XU, yR(ZR), ZR], [XU, Y0, Z0 + 0.03], 'concreto', BLANCO);

  // ---------- chimney ----------
  const C0 = 5.05, C1 = 5.8, CZ0 = 4.3, CZ1 = 5.15;
  caja(C0, C1, 4.3, 7.55, CZ0, CZ1, 'concreto', BLANCO);
  // flared base
  cuad([C0 - 0.17, 4.6, CZ0], [C1 + 0.32, 4.6, CZ0], [C1, 5.45, CZ0 - 0.01], [C0, 5.45, CZ0 - 0.01], 'concreto', BLANCO);
  cuad([C1 + 0.32, 4.6, CZ0], [C1 + 0.32, 4.6, CZ1], [C1, 5.45, CZ1], [C1, 5.45, CZ0], 'concreto', BLANCO);
  cuad([C0 - 0.17, 4.6, CZ0], [C0 - 0.17, 4.6, CZ1], [C0, 5.45, CZ1], [C0, 5.45, CZ0], 'concreto', BLANCO);
  // smoke openings and cap
  pano('frente', C0 + 0.25, C1 - 0.25, 7.2, 7.45, CZ0 - 0.012, 'liso', 0x2b2725);
  pano('izq', CZ0 + 0.28, CZ1 - 0.28, 7.2, 7.45, C0 - 0.012, 'liso', 0x2b2725);
  pano('der', CZ0 + 0.28, CZ1 - 0.28, 7.2, 7.45, C1 + 0.012, 'liso', 0x2b2725);
  caja(C0 - 0.05, C1 + 0.05, 7.55, 7.65, CZ0 - 0.05, CZ1 + 0.05, 'concreto', BLANCO2);
  caja(C0 - 0.13, C1 + 0.13, 7.65, 7.73, CZ0 - 0.13, CZ1 + 0.13, 'liso', TEJA);
  const cx = (C0 + C1) / 2, cz = (CZ0 + CZ1) / 2;
  const a = C0 - 0.13, b = C1 + 0.13, c = CZ0 - 0.13, d = CZ1 + 0.13, e = 0.06;
  cuad([a, 7.73, c], [b, 7.73, c], [cx + e, 7.93, cz - e], [cx - e, 7.93, cz - e], 'liso', TEJA2);
  cuad([a, 7.73, d], [b, 7.73, d], [cx + e, 7.93, cz + e], [cx - e, 7.93, cz + e], 'liso', TEJA2);
  cuad([a, 7.73, c], [a, 7.73, d], [cx - e, 7.93, cz + e], [cx - e, 7.93, cz - e], 'liso', TEJA2);
  cuad([b, 7.73, c], [b, 7.73, d], [cx + e, 7.93, cz + e], [cx + e, 7.93, cz - e], 'liso', TEJA2);
  techo(cx - e, cx + e, cz - e, cz + e, 7.93, 'liso', TEJA2);

  // ---------- TV antenna ----------
  caja(2.4, 2.43, 6.6, 8.08, 5.5, 5.53, 'metal', 0x77797a);
  caja(1.95, 2.9, 7.93, 7.95, 5.505, 5.525, 'metal', 0x77797a);
  for (let i = 0; i < 6; i++){
    const x = 1.98 + i * 0.17;
    caja(x, x + 0.015, 7.932, 7.948, 5.27, 5.76, 'metal', 0x77797a);
  }

  // ---------- back facade and patio (inferred) ----------
  ventana('fondo', 0.5, 2.6, 4.8, 6.0, ZB, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.8, 4.8, 6.0, ZB, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 0.5, 2.6, 2.3, 3.5, ZB, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.8, 1.62, 3.6, ZB, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  caja(0, W, 0, 0.12, ZB, 18.1, 'concreto', 0x9b8d80);
  for (let i = 0; i < 8; i++) caja(3.6, 5.9, 0.1, 1.6 - i * 0.18, ZB + i * 0.27, ZB + (i + 1) * 0.27, 'liso', HUELLA);
  caja(0, 0.15, 0, 2.6, ZB, 18.1, 'concreto', BLANCO2);
  caja(W - 0.15, W, 0, 2.6, ZB, 18.1, 'concreto', BLANCO2);
  caja(0.15, W - 0.15, 0, 2.6, 17.95, 18.1, 'concreto', BLANCO2);
}
