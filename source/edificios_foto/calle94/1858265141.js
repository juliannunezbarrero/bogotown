export const medidas = { ancho: 19, fondo: 32.6, alto: 22.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x99654f, BR2 = 0x7d4f3f, BR3 = 0xa8705a, SLAB = 0xd2cfc8, TILE = 0x8a4a42;
  const MARCO = 0x24292b, DARK = 0x17191b, STEEL = 0x59636a, ROOF = 0x8d8780;
  const CORT = 0xaab5b3, AZUL = 0x5f7890, GRIS = 0x71807f;
  const F0 = 5.1, PISO = 2.7, NP = 5, SILL = 6.3, HV = 1.55, TOP = 19.8, LOSA = 19.0;
  const ZB = 17.75, XR = 15.4, XL = 3.8;
  const v = (cara, a0, a1, y0, y1, p, vidrio, nx) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio, marco: MARCO, nx: nx || 1, ny: 1 });

  // ---------- Ground floor ----------
  caja(0.1, 11.4, 0, F0, 1.3, ZB, 'ladrillo', BR);
  caja(11.4, 14.5, 2.5, F0, 1.3, ZB, 'ladrillo', BR);
  caja(11.4, 14.5, 0, 2.5, 2.1, ZB, 'ladrillo', BR2);
  caja(14.5, XR, 0, F0, 0.4, ZB, 'ladrillo', BR);

  // Ground-floor windows: two wide curtained panes plus a narrow one
  const bajos = [[0.6, 3.6], [4.2, 7.1], [7.7, 10.6]];
  for (const [a, b] of bajos) {
    v('frente', a, b - 0.4, 3.35, 4.9, 1.3, CORT, 2);
    v('frente', b - 0.4, b, 3.35, 4.9, 1.3, GRIS);
    caja(a - 0.05, b + 0.05, 3.2, 3.35, 1.22, 1.3, 'ladrillo', BR2);
  }
  v('frente', 11.5, 11.85, 3.35, 4.9, 1.3, GRIS);
  v('frente', 11.85, 14.4, 3.35, 4.9, 1.3, CORT, 2);
  caja(11.45, 14.45, 3.2, 3.35, 1.22, 1.3, 'ladrillo', BR2);

  // Recessed garage gate
  caja(11.4, 14.5, 0, 2.5, 2.0, 2.1, 'metal', DARK);
  for (let i = 0; i <= 10; i++) {
    const x = 11.42 + i * 0.302;
    caja(x, x + 0.05, 0, 2.5, 1.94, 2.0, 'metal', 0x2b2e30);
  }
  for (const y of [0.1, 1.2, 2.35]) caja(11.4, 14.5, y, y + 0.08, 1.92, 2.0, 'metal', 0x2b2e30);

  // Address pier
  aviso('frente', 14.55, 15.35, 3.85, 4.8, 0.37, 'CALLE 94 16-83', { fondo: BR, tinta: 0x17130f });
  caja(14.7, 15.1, 2.8, 3.35, 0.28, 0.4, 'metal', DARK);

  // ---------- Front terraces and brick planter walls ----------
  caja(0.1, 11.2, 0, 1.55, 0.05, 1.3, 'liso', TILE);
  caja(0.1, 10.4, 0, 1.9, -0.2, 0.05, 'ladrillo', BR3);
  caja(0.1, 10.4, 1.9, 1.97, -0.23, 0.08, 'ladrillo', BR2);
  caja(10.4, 11.4, 0, 2.4, -0.2, 1.3, 'ladrillo', BR3);
  caja(3.4, 11.1, 0, 0.3, -1.45, -0.2, 'liso', TILE);
  caja(0.1, 3.4, 0, 0.75, -1.45, -0.2, 'liso', TILE);
  caja(1.9, 3.3, 0.75, 1.15, -0.95, -0.2, 'liso', 0x7b4038);
  caja(11.1, 11.4, 0, 1.0, -1.45, -0.2, 'ladrillo', BR3);
  caja(11.07, 11.43, 1.0, 1.07, -1.48, -0.2, 'ladrillo', BR2);

  // Roof of the low left wing, with its iron fence
  techo(0.1, XL, 1.3, ZB, F0 + 0.01, 'concreto', ROOF);
  caja(0.1, XL, F0, F0 + 0.3, 1.3, 1.5, 'ladrillo', BR2);
  caja(0.1, 0.3, F0, F0 + 0.3, 1.5, ZB, 'ladrillo', BR2);
  baranda('frente', 0.15, XL, F0 + 0.3, 1.4, { alto: 1.0, color: 0x33251f, cada: 0.18 });
  baranda('izq', 1.4, 9, F0 + 0.3, 0.2, { alto: 1.0, color: 0x33251f, cada: 0.25 });

  // ---------- Tower: three staggered bays ----------
  const bays = [[XL, 7.2, 1.0], [7.2, 10.2, 0.55], [10.2, XR, 0.4]];
  for (const [a, b, z] of bays) {
    caja(a, b, F0, LOSA, z, ZB, 'ladrillo', BR);
    caja(a, b, LOSA, TOP, z, z + 0.2, 'ladrillo', BR);
    caja(a, b, TOP, TOP + 0.06, z - 0.03, z + 0.23, 'ladrillo', BR2);
    caja(a, b, F0 - 0.02, F0 + 0.13, z - 0.08, z + 0.1, 'liso', SLAB);
    techo(a, b, z + 0.2, 6, LOSA + 0.01, 'liso', 0x94604f);
  }
  caja(XL - 0.06, XL, F0 - 0.02, F0 + 0.13, 0.92, 1.3, 'liso', SLAB);
  // Terrace side parapets
  caja(XL, XL + 0.2, LOSA, TOP, 1.2, 6, 'ladrillo', BR);
  caja(XR - 0.2, XR, LOSA, TOP, 0.6, 6, 'ladrillo', BR);
  caja(7.2, 7.4, LOSA, TOP, 0.75, 1.2, 'ladrillo', BR);

  for (let j = 0; j < NP; j++) {
    const y0 = SILL + j * PISO, y1 = y0 + HV;
    const g1 = j >= 3 ? AZUL : (j % 2 ? CORT : GRIS);
    const g2 = j >= 3 ? AZUL : (j % 2 ? GRIS : CORT);
    // left bay, glazing turns the corner
    v('frente', XL + 0.03, 5.5, y0, y1, 1.0, g2);
    v('frente', 5.5, 7.1, y0, y1, 1.0, g1);
    v('izq', 1.0, 2.0, y0, y1, XL, CORT);
    // centre bay with a small side return
    v('frente', 7.23, 8.6, y0, y1, 0.55, g1);
    v('frente', 8.6, 10.0, y0, y1, 0.55, g2);
    v('izq', 0.57, 0.93, y0, y1, 7.2, CORT);
    // right bay: narrow pane and two wide ones
    v('frente', 12.0, 12.35, y0, y1, 0.4, GRIS);
    v('frente', 12.35, 13.85, y0, y1, 0.4, g1);
    v('frente', 13.85, 15.35, y0, y1, 0.4, j >= 3 ? AZUL : CORT);
    v('der', 0.42, 1.3, y0, y1, XR, j >= 3 ? AZUL : CORT);
    // soldier-course sills
    caja(XL, 7.2, y0 - 0.16, y0, 0.96, 1.0, 'ladrillo', BR2);
    caja(7.2, 10.1, y0 - 0.16, y0, 0.51, 0.55, 'ladrillo', BR2);
    caja(11.95, XR, y0 - 0.16, y0, 0.36, 0.4, 'ladrillo', BR2);

    // left side: high slot windows either side of the downpipe
    v('izq', 9.6, 12.6, y0 + 0.75, y1, XL, GRIS, 3);
    v('izq', 13.8, 15.8, y0 + 0.45, y1, XL, GRIS, 2);

    // right side: large / small / large
    v('der', 4.2, 6.4, y0, y1, XR, CORT, 2);
    v('der', 9.2, 10.0, y0 + 0.6, y1, XR, GRIS);
    v('der', 11.3, 14.0, y0, y1, XR, j % 2 ? GRIS : CORT, 2);
  }
  // Ground floor, right side
  v('der', 4.2, 6.4, 2.9, 4.6, XR, CORT, 2);
  v('der', 11.3, 14.0, 2.9, 4.6, XR, CORT, 2);
  // Downpipe on the left wall
  caja(XL - 0.1, XL, F0, 18.7, 13.15, 13.27, 'metal', 0x3a2c26);

  // ---------- Rear wing, full width of the lot ----------
  caja(0.1, 18.9, 0, TOP - 0.4, ZB, 32.5, 'ladrillo', BR);
  techo(0.1, 18.9, ZB, 32.5, TOP - 0.39, 'concreto', ROOF);
  caja(0.1, 18.9, TOP - 0.4, TOP, 32.3, 32.5, 'ladrillo', BR);
  caja(0.1, 0.3, TOP - 0.4, TOP, ZB, 32.3, 'ladrillo', BR);
  caja(18.7, 18.9, TOP - 0.4, TOP, ZB, 32.3, 'ladrillo', BR);
  caja(0.3, XL, TOP - 0.4, TOP, ZB, ZB + 0.2, 'ladrillo', BR);
  caja(XR, 18.7, TOP - 0.4, TOP, ZB, ZB + 0.2, 'ladrillo', BR);
  for (let j = 0; j < NP; j++) {
    const y0 = SILL + j * PISO, y1 = y0 + HV;
    v('frente', 16.3, 18.2, y0, y1, ZB, j % 2 ? CORT : GRIS, 2);
    rejilla(0.6, 18.4, y0, y1, 5, 1, (a0, a1, b0, b1, i) => {
      v('fondo', a0, a1, b0, b1, 32.5, (i + j) % 2 ? CORT : GRIS, 2);
    }, { margenX: 0.5, margenY: 0 });
  }
  rejilla(0.6, 18.4, 2.9, 4.6, 5, 1, (a0, a1, b0, b1) => {
    v('fondo', a0, a1, b0, b1, 32.5, GRIS, 2);
  }, { margenX: 0.5, margenY: 0 });
  // Residents' entrance at the end of the right-hand passage
  v('frente', 16.2, 18.3, 0.05, 3.3, ZB, 0x3c4646, 2);
  caja(15.7, 18.9, 3.45, 3.65, 17.62, ZB, 'liso', SLAB);

  // ---------- Roof: set-back upper volume, chimney, pergolas ----------
  const PT = 21.6;
  caja(XL, XR, LOSA, PT, 6, ZB, 'ladrillo', BR);
  caja(XL, XR, PT, PT + 0.08, 6, 6.2, 'ladrillo', BR2);
  techo(XL, XR, 6, ZB, PT + 0.01, 'concreto', ROOF);
  v('frente', 4.4, 9.8, LOSA + 0.05, 21.15, 6, AZUL, 4);
  v('frente', 11.6, 15.0, LOSA + 0.05, 21.15, 6, AZUL, 3);
  caja(6.5, 9.5, PT, 22.4, 11, 14.5, 'ladrillo', BR);
  techo(6.5, 9.5, 11, 14.5, 22.41, 'concreto', ROOF);

  // Chimney rising from the solid brick pier
  caja(10.2, 11.3, LOSA, 22.3, 0.4, 1.4, 'ladrillo', BR);
  caja(10.1, 11.4, 22.3, 22.5, 0.3, 1.5, 'ladrillo', BR2);
  caja(10.35, 11.15, 22.5, 22.65, 0.55, 1.25, 'concreto', 0x6d625a);

  // Glass balustrades on the parapet
  const gb = { alto: 0.8, color: STEEL, vidrio: 0xa9c0c8 };
  baranda('frente', XL + 0.05, 7.2, TOP + 0.05, 1.1, gb);
  baranda('frente', 7.25, 10.2, TOP + 0.05, 0.65, gb);
  baranda('frente', 11.3, XR - 0.05, TOP + 0.05, 0.5, gb);
  baranda('izq', 1.1, 6, TOP - 0.02, XL + 0.1, gb);
  baranda('der', 0.5, 6, TOP - 0.02, XR - 0.1, gb);

  // Steel pergolas
  const pergola = (a, b, z, n) => {
    caja(a, b, 21.3, 21.42, z + 0.05, z + 0.17, 'metal', STEEL);
    for (const x of [a, (a + b) / 2 - 0.05, b - 0.1])
      caja(x, x + 0.1, TOP, 21.3, z + 0.06, z + 0.16, 'metal', STEEL);
    for (let i = 0; i < n; i++) {
      const x = a + (b - a - 0.07) * i / (n - 1);
      caja(x, x + 0.07, 21.42, 21.55, z - 0.15, 6, 'metal', 0x4a5055);
    }
  };
  pergola(XL + 0.05, 7.15, 1.0, 7);
  pergola(7.25, 10.15, 0.55, 6);
  pergola(11.4, XR - 0.05, 0.4, 8);
}
