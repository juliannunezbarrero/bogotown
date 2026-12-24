export const medidas = { ancho: 24, fondo: 28.1, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa58b7a, BR2 = 0x9c8271, SOF = 0x57443a, GL = 0x59666b, GD = 0x39444a;
  const MA = 0x8b8778, OL = 0x776e58, WOOD = 0x71402c, WOOD2 = 0x5c3223, DOOR = 0x8c4d33, RAIL = 0xb4b5b0;
  const X1 = 23.9, Z1 = 27.9;      // right and back wall planes
  const XW = 0.7, XB = 0.1;        // left wall plane, left balcony plane
  const XC = 2.2, ZC = 1.5;        // recessed core planes
  const ZB = -0.6;                 // front balcony plane
  const H = 2.9, F0 = 3.9, TOP = 22.1, ROOF = 21.3;
  const Z = u => 28 - u;           // u: distance from the left end of the side-street facade

  // ---- massing ----
  caja(XW, X1, 0, 3.4, 0, Z1, 'ladrillo', BR);
  caja(XC, X1, 3.4, ROOF, ZC, Z1, 'ladrillo', BR2);
  caja(XW, XC, 3.4, TOP, 0, ZC, 'ladrillo', BR);          // street corner pier
  caja(22.3, X1, 3.4, TOP, 0, ZC, 'ladrillo', BR);        // right pier
  caja(XW, XC, 3.4, TOP, 26.3, Z1, 'ladrillo', BR);       // back-left pier

  // ---- balcony bands on both streets, plus crown ----
  for (let k = 0; k < 7; k++) {
    const f = F0 + k * H, a = f - 0.5, b = f + 0.8;
    // side street
    caja(XB + 0.2, XC, a, f, 0.8, 26.5, 'liso', SOF);
    caja(XB, XB + 0.2, a, b, 0.8, 26.5, 'ladrillo', BR);
    caja(XB + 0.2, XW, a, b, 0.8, 1.0, 'ladrillo', BR);
    caja(XB + 0.2, XW, a, b, 26.3, 26.5, 'ladrillo', BR);
    // main street
    caja(1.0, 22.5, a, f, ZB + 0.2, ZC, 'liso', SOF);
    caja(1.0, 22.5, a, b, ZB, ZB + 0.2, 'ladrillo', BR);
    caja(1.0, 1.2, a, b, ZB + 0.2, 0, 'ladrillo', BR);
    caja(22.3, 22.5, a, b, ZB + 0.2, 0, 'ladrillo', BR);
    // railings
    baranda('izq', 0.9, 26.4, b, XB + 0.1, {alto: 0.36, color: RAIL, cada: 1.4});
    if (k === 3 || k === 4) {
      baranda('frente', 1.1, 7.0, b, ZB + 0.1, {alto: 0.36, color: RAIL, cada: 1.4});
      baranda('frente', 13.4, 22.4, b, ZB + 0.1, {alto: 0.36, color: RAIL, cada: 1.4});
    } else {
      baranda('frente', 1.1, 22.4, b, ZB + 0.1, {alto: 0.36, color: RAIL, cada: 1.4});
    }
    // small vents in the brick bands
    pano('izq', Z(10.4), Z(9.5), a + 0.18, a + 0.32, XB - 0.02, 'liso', 0x3b332e);
    pano('izq', Z(12.3), Z(12.1), a + 0.18, a + 0.36, XB - 0.02, 'liso', 0x3b332e);
    pano('frente', 8.4, 9.0, a + 0.18, a + 0.32, ZB - 0.02, 'liso', 0x3b332e);
    pano('frente', 11.2, 11.8, a + 0.18, a + 0.32, ZB - 0.02, 'liso', 0x3b332e);
  }

  // ---- side-street facade, floor by floor (u from its left end) ----
  // r: recessed terraces; s: brick wall segments; w: windows [u0, u1, sill, head, nx]
  const upper = {
    r: [[1.7, 12.8]], s: [[12.8, 23.4]], r2: [[23.4, 26.5]],
    w: [[13.4, 14.2, 1.1, 2.1, 1], [14.8, 17.4, 0.7, 2.25, 2], [18.6, 19.6, 1.1, 2.1, 1], [20.4, 22.6, 0.8, 2.2, 2]]
  };
  const floors = [
    { r: [[1.7, 6.5]], s: [[6.5, 26.5]], r2: [],
      w: [[7.2, 8.6, 0.7, 2.2, 1], [9.5, 10.8, 0.8, 2.2, 1], [11.7, 12.6, 1.1, 2.2, 1], [13.4, 14.2, 1.1, 2.2, 1],
          [14.8, 17.4, 0.7, 2.25, 2], [18.6, 19.6, 1.1, 2.1, 1], [20.3, 21.1, 1.1, 2.1, 1], [22.4, 25.4, 0.7, 2.25, 3]] },
    { r: [[1.7, 7.9]], s: [[7.9, 23.4]], r2: [[23.4, 26.5]],
      w: [[8.4, 10.8, 0.5, 2.25, 2], [11.6, 12.5, 1.1, 2.1, 1], [13.3, 14.3, 1.1, 2.1, 1],
          [14.8, 17.4, 0.7, 2.25, 2], [20.2, 21.0, 1.1, 2.1, 1], [21.8, 22.6, 1.1, 2.1, 1]] },
    { r: [[1.7, 10.9]], s: [[10.9, 23.4]], r2: [[23.4, 26.5]],
      w: [[11.7, 12.6, 1.1, 2.1, 1], [13.4, 14.2, 1.1, 2.1, 1], [14.7, 17.5, 0.7, 2.25, 2],
          [20.2, 21.0, 1.1, 2.1, 1], [21.8, 22.6, 1.1, 2.1, 1]] },
    upper, upper, upper
  ];
  for (let k = 0; k < 6; k++) {
    const f = F0 + k * H, d = floors[k];
    for (const q of d.s)
      caja(XW, XC, f, f + 2.4, Z(q[1]), Z(q[0]), 'ladrillo', BR);
    for (const q of d.r.concat(d.r2)) {
      const L = q[1] - q[0];
      if (L > 8) {
        // dark terrace with a brick stretch between two glazed fronts
        ventana('izq', Z(q[0] + 5.2), Z(q[0] + 0.4), f + 0.05, f + 2.3, XC, {vidrio: GD, marco: MA, nx: 3});
        ventana('izq', Z(q[1] - 0.3), Z(q[0] + 6.6), f + 0.05, f + 2.3, XC, {vidrio: GL, marco: MA, nx: 3});
      } else {
        ventana('izq', Z(q[1] - 0.3), Z(q[0] + 0.3), f + 0.05, f + 2.3, XC,
          {vidrio: GD, marco: MA, nx: Math.max(2, Math.round(L / 1.6))});
      }
    }
    for (const w of d.w)
      ventana('izq', Z(w[1]), Z(w[0]), f + w[2], f + w[3], XW, {vidrio: GL, marco: MA, nx: w[4]});
  }

  // ---- main facade, upper floors ----
  for (let k = 0; k < 6; k++) {
    const f = F0 + k * H;
    if (k === 3 || k === 4) {
      // flush brick centre with two square windows, terraces on both sides
      caja(7.0, 13.4, f - 0.5, f + 2.4, ZB, ZC, 'ladrillo', BR);
      ventana('frente', 7.5, 9.6, f + 0.75, f + 2.2, ZB, {vidrio: 0x8da0a8, marco: MA});
      ventana('frente', 10.4, 12.6, f + 0.75, f + 2.2, ZB, {vidrio: 0x8da0a8, marco: MA});
      ventana('frente', 2.5, 6.7, f + 0.05, f + 2.3, ZC, {vidrio: GL, marco: MA, nx: 3});
      ventana('frente', 13.8, 21.9, f + 0.05, f + 2.3, ZC, {vidrio: GL, marco: MA, nx: 5});
    } else {
      ventana('frente', 2.5, 7.4, f + 0.05, f + 2.3, ZC, {vidrio: GL, marco: MA, nx: 3});
      ventana('frente', 8.2, 13.2, f + 0.05, f + 2.3, ZC, {vidrio: GL, marco: MA, nx: 3});
      ventana('frente', 14.2, 19.4, f + 0.05, f + 2.3, ZC, {vidrio: GL, marco: MA, nx: 3});
      ventana('frente', 20.4, 21.9, f + 0.6, f + 2.2, ZC, {vidrio: GL, marco: MA});
    }
  }

  // ---- main facade, ground floor ----
  const gf = [[2.2, 3.7, 1], [5.2, 8.0, 2], [9.0, 12.2, 2], [13.3, 16.6, 2], [17.2, 21.4, 2]];
  for (const g of gf)
    ventana('frente', g[0], g[1], 0.35, 3.05, 0, {vidrio: GD, marco: OL, grosor: 0.09, nx: g[2]});

  // ---- side-street ground floor: garage gates ----
  const gate = [[1.75, 3.35], [3.6, 5.2], [5.45, 6.45]];
  pano('izq', Z(6.65), Z(1.55), 0, 2.85, XW - 0.02, 'metal', OL);
  for (const g of gate) {
    pano('izq', Z(g[1]), Z(g[0]), 0.08, 2.72, XW - 0.03, 'liso', 0x2e1c16);
    for (let i = 0; i < 9; i++) {
      const y = 0.1 + i * 0.29;
      caja(XW - 0.08, XW, y, y + 0.25, Z(g[1]), Z(g[0]), 'liso', i % 3 === 1 ? WOOD2 : WOOD);
    }
  }
  for (const u of [1.65, 3.475, 5.325, 6.55])
    caja(XW - 0.13, XW, 0, 2.85, Z(u + 0.1), Z(u - 0.1), 'metal', OL);
  pano('izq', Z(3.25), Z(2.85), 1.45, 1.68, XW - 0.1, 'liso', 0xe4e2dc);
  pano('izq', Z(4.4), Z(3.75), 1.45, 1.68, XW - 0.1, 'liso', 0xe4e2dc);
  // lamp above the gates
  caja(XW - 0.35, XW, 3.05, 3.18, Z(3.5), Z(3.0), 'liso', 0xd9d4c4);

  // ---- lobby entrance ----
  ventana('izq', Z(21.4), Z(19.7), 0.35, 2.85, XW, {vidrio: GD, marco: 0x4a4038});
  ventana('izq', Z(26.8), Z(24.9), 0.35, 2.85, XW, {vidrio: GD, marco: 0x4a4038});
  ventana('izq', Z(24.8), Z(21.5), 0.02, 2.95, XW, {vidrio: GL, marco: DOOR, grosor: 0.18, saliente: 0.1, nx: 1});
  for (const u of [22.15, 23.15, 24.15])
    caja(XW - 0.12, XW, 0.02, 2.85, Z(u + 0.09), Z(u - 0.09), 'liso', DOOR);
  caja(XW - 0.12, XW, 0.02, 0.3, Z(24.7), Z(21.6), 'liso', DOOR);
  for (const u of [22.95, 23.35])
    caja(XW - 0.2, XW, 0.8, 1.9, Z(u + 0.025), Z(u - 0.025), 'metal', 0xc9c6bd);

  // ---- back facade ----
  for (let k = 0; k < 6; k++) {
    const f = F0 + k * H;
    const back = [[3.3, 5.8, 2], [7.4, 9.2, 1], [11.0, 13.6, 2], [15.2, 17.0, 1], [18.8, 21.6, 2]];
    for (const w of back)
      ventana('fondo', w[0], w[1], f + 0.7, f + 2.2, Z1, {vidrio: GL, marco: MA, nx: w[2]});
  }
  ventana('fondo', 11.0, 13.6, 1.0, 2.6, Z1, {vidrio: GD, marco: MA, nx: 2});
  ventana('fondo', 18.8, 21.6, 1.0, 2.6, Z1, {vidrio: GD, marco: MA, nx: 2});
  // cream downpipe near the side-street corner
  caja(1.9, 2.1, 2.2, 21.6, Z1, Z1 + 0.15, 'liso', 0xc8b89c);

  // ---- right side: mostly blank brick with a few windows ----
  for (let k = 0; k < 6; k++) {
    const f = F0 + k * H;
    for (const w of [[6.0, 7.4], [12.0, 13.4], [15.2, 16.6], [21.8, 23.2]])
      ventana('der', w[0], w[1], f + 0.9, f + 2.1, X1, {vidrio: GL, marco: MA});
  }

  // ---- roof ----
  caja(X1 - 0.2, X1, ROOF, TOP, ZC, Z1, 'ladrillo', BR);
  caja(XC, X1 - 0.2, ROOF, TOP, Z1 - 0.2, Z1, 'ladrillo', BR);
  techo(XC, X1 - 0.2, ZC, Z1 - 0.2, ROOF + 0.02, 'concreto', 0x8d8a84);
  caja(11.5, 17.0, ROOF, 23.4, 14.0, 20.0, 'ladrillo', BR2);
  caja(11.35, 17.15, 23.4, 23.6, 13.85, 20.15, 'concreto', 0x938e86);
  pano('frente', 12.3, 13.2, ROOF + 0.05, 23.2, 13.97, 'metal', 0x6d6a62);
  caja(6.5, 8.0, ROOF, 22.0, 17.0, 18.5, 'metal', 0x9a9a96);
  caja(18.8, 20.0, ROOF, 21.9, 9.0, 10.2, 'metal', 0x9a9a96);
}
