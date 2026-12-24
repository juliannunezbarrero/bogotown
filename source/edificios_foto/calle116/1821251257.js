export const medidas = { ancho: 20.1, fondo: 38.3, alto: 17 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd8cdb2, CREMA2 = 0xcfc5ac, ROJO = 0x7c2f2b, CORNISA = 0x8c3a31;
  const LADR = 0xa8603f, GRIS = 0x9b9a95, OSC = 0x25272a, BLANCO = 0xe2dfd6;
  const CLARO = 0xb4b9b9, MEDIO = 0x8b9497, OSCURO = 0x4f5a61;
  const W = 20.1, F = 38.3, H = 13.9;
  const Z1 = 15, Z2 = 24.5;           // front block / rear block limits
  const RX0 = 7.1, RXM = 11.1, RX1 = 14.8; // ground floor recess

  // ---------- massing ----------
  caja(0, W, 3.05, H, 0, Z1, 'liso', CREMA);
  caja(0, RX0, 0, 3.05, 0, Z1, 'liso', CREMA);
  caja(RX1, W, 0, 3.05, 0, Z1, 'liso', CREMA);
  caja(RX0, RXM, 0, 3.05, 1.8, Z1, 'liso', CREMA2);
  caja(RXM, RX1, 0, 3.05, 3.6, Z1, 'liso', CREMA2);
  cuad([RX0, 3.04, 0], [RX1, 3.04, 0], [RX1, 3.04, 3.6], [RX0, 3.04, 3.6], 'liso', 0xbdb49d);
  caja(5, 15.1, 0, H, Z1, Z2, 'liso', CREMA2);
  caja(0, W, 0, H, Z2, F, 'liso', CREMA2);

  // brick pier on the left edge
  caja(0, 0.85, 0, 14.45, -0.45, 0.5, 'ladrillo', LADR);
  caja(0, 0.85, 14.45, 14.53, -0.45, 0.5, 'concreto', 0x8d7b6c);

  // red eave
  caja(0.85, W, 13.85, 14.2, -0.45, 0.35, 'liso', CORNISA);
  cuad([0.85, 13.85, -0.45], [W, 13.85, -0.45], [W, 13.85, 0], [0.85, 13.85, 0], 'liso', 0x6e2d27);

  // ---------- roof ----------
  techo(0, W, 0.35, Z1, H + 0.02, 'concreto', 0x8a8781);
  techo(5, 15.1, Z1, Z2, H + 0.02, 'concreto', 0x8a8781);
  techo(0, W, Z2, F, H + 0.02, 'concreto', 0x8a8781);
  caja(0, 0.2, H, 14.2, 0.5, Z1, 'liso', CREMA2);
  caja(W - 0.2, W, H, 14.2, 0.35, Z1, 'liso', CREMA2);
  caja(0, 0.2, H, 14.2, Z2, F, 'liso', CREMA2);
  caja(W - 0.2, W, H, 14.2, Z2, F, 'liso', CREMA2);
  caja(0.2, W - 0.2, H, 14.2, F - 0.2, F, 'liso', CREMA2);
  // stair and tank housing
  caja(11.8, 16.6, H, 15.5, 6, 11, 'liso', BLANCO);
  caja(11.65, 16.75, 15.5, 15.65, 5.85, 11.15, 'concreto', GRIS);
  ventana('frente', 12.6, 14.2, 14.5, 15.2, 6, {vidrio: OSCURO, marco: 0x555555, nx: 2});
  // chimneys
  for (const [cx, cz] of [[7.6, 2.4], [13.7, 2.4], [6.5, 28], [13.5, 28]]) {
    caja(cx, cx + 0.65, H, 15.05, cz, cz + 0.65, 'concreto', 0xb9b5aa);
    caja(cx - 0.08, cx + 0.73, 15.05, 15.17, cz - 0.08, cz + 0.73, 'concreto', 0x77736c);
  }
  // TV antenna
  caja(13.1, 13.15, H, 16.9, 4, 4.05, 'metal', 0x77797b);
  caja(12.6, 13.65, 16.6, 16.64, 4, 4.04, 'metal', 0x77797b);
  caja(12.75, 13.5, 16.2, 16.24, 4, 4.04, 'metal', 0x77797b);

  // ---------- main facade windows ----------
  const Y0 = 1.45, PASO = 2.65, HV = 1.55;
  const barra = (x, y0, y1) => caja(x - 0.02, x + 0.02, y0, y1, -0.05, 0, 'metal', 0x34302f);
  const doble = (a0, a1, y0, y1, c1, c2, partes) => {
    const m = (a0 + a1) / 2;
    ventana('frente', a0, m, y0, y1, 0, {vidrio: c1, marco: ROJO, grosor: 0.07, saliente: 0.07});
    ventana('frente', m, a1, y0, y1, 0, {vidrio: c2, marco: ROJO, grosor: 0.07, saliente: 0.07});
    for (const f of partes) {
      barra(a0 + (m - a0) * f, y0 + 0.07, y1 - 0.07);
      barra(m + (a1 - m) * f, y0 + 0.07, y1 - 0.07);
    }
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.06, y0, -0.1, 0, 'liso', ROJO);
  };
  const izqC = [[MEDIO, OSCURO], [CLARO, OSCURO], [CLARO, MEDIO], [MEDIO, OSCURO], [CLARO, CLARO]];
  const cenC = [[OSCURO, OSCURO], [OSCURO, CLARO], [MEDIO, CLARO], [OSCURO, CLARO], [CLARO, MEDIO]];
  const derC = [[MEDIO, CLARO], [MEDIO, CLARO], [OSCURO, CLARO], [OSCURO, CLARO], [CLARO, CLARO]];
  for (let j = 0; j < 5; j++) {
    const y = Y0 + j * PASO;
    doble(2.3, 5.2, y, y + HV, izqC[j][0], izqC[j][1], [0.5]);
    if (j > 0) doble(6.9, 14.0, y, y + HV, cenC[j][0], cenC[j][1], [0.22, 0.78]);
    doble(15.6, 18.7, y, y + HV, derC[j][0], derC[j][1], [0.5]);
  }
  // ground floor security grilles
  const reja = (a0, a1, color) => {
    const n = 15;
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, Y0, Y0 + HV, -0.11, 0, 'metal', color);
    }
    for (let k = 1; k < 4; k++) {
      const y = Y0 + HV * k / 4;
      caja(a0, a1, y - 0.012, y + 0.012, -0.115, 0, 'metal', color);
    }
  };
  reja(2.3, 5.2, 0xc9bfb6);
  reja(15.6, 18.7, 0x74302d);

  // basement vent strip
  pano('frente', 2.5, 5.3, 0.1, 0.38, -0.02, 'liso', OSC);

  // sign
  aviso('frente', 7.75, 10.05, 3.5, 3.82, -0.02, 'ED. VIRGINIA', {fondo: CREMA, tinta: 0x2b2624});
  aviso('frente', 7.75, 10.05, 3.24, 3.46, -0.02, 'AV. CALLE 116 Nº 50-53', {fondo: CREMA, tinta: 0x2b2624});
  aviso('frente', 6.45, 6.95, 2.5, 2.68, -0.02, '50-53', {fondo: CREMA, tinta: 0x2b2624});
  // wall lamps
  for (const x of [6.0, 15.15]) {
    caja(x - 0.04, x + 0.04, 2.45, 2.75, -0.18, 0, 'metal', 0x3a3a3a);
    caja(x - 0.1, x + 0.1, 2.75, 3.0, -0.25, 0, 'liso', 0xe9e6da);
  }

  // ---------- entrance: platform, glass, stairs, ramp ----------
  const P = 0.95;
  caja(RX0, RXM, 0, P, 0, 1.8, 'concreto', GRIS);
  ventana('frente', RX0 + 0.05, 9.0, P, 3.0, 1.8, {vidrio: OSCURO, marco: ROJO, nx: 2});
  ventana('frente', 9.0, 10.2, P, 3.0, 1.8, {vidrio: 0x3d474c, marco: 0x3b3431, nx: 2});
  ventana('frente', 10.2, RXM - 0.05, P, 3.0, 1.8, {vidrio: MEDIO, marco: ROJO});
  caja(9.52, 9.56, 1.7, 2.2, 1.7, 1.8, 'metal', 0xc9c9c4);
  caja(9.64, 9.68, 1.7, 2.2, 1.7, 1.8, 'metal', 0xc9c9c4);

  // landing and steps
  caja(RX0, 8.0, 0, P, -1.5, 0, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    caja(8.0, 10.85, 0, P * (i + 1) / 6, -1.5 + i * 0.3, -1.2 + i * 0.3, 'concreto', i % 2 ? 0xa5a39d : 0x9a9892);
  }
  // sloped white cheek wall between stairs and garage
  const xa = 10.85, xb = 11.1;
  for (const x of [xa, xb]) {
    cuad([x, 0, -1.5], [x, 0, 0], [x, 1.85, 0], [x, 0.75, -1.5], 'liso', BLANCO);
  }
  cuad([xa, 0, -1.5], [xb, 0, -1.5], [xb, 0.75, -1.5], [xa, 0.75, -1.5], 'liso', BLANCO);
  cuad([xa, 0.75, -1.5], [xb, 0.75, -1.5], [xb, 1.85, 0], [xa, 1.85, 0], 'liso', BLANCO);
  caja(xa, xb, 0, 1.85, 0, 1.8, 'liso', BLANCO);

  // access ramp along the facade
  const r0 = 2.7, zr0 = -1.5, zr1 = -0.5;
  cuad([r0, 0.03, zr0], [RX0, P, zr0], [RX0, P, zr1], [r0, 0.03, zr1], 'concreto', 0xa9a7a1);
  cuad([r0, 0, zr0], [RX0, 0, zr0], [RX0, P, zr0], [r0, 0.03, zr0], 'concreto', GRIS);
  cuad([r0, 0, zr1], [RX0, 0, zr1], [RX0, P, zr1], [r0, 0.03, zr1], 'concreto', GRIS);
  for (const z of [-1.46, -0.56]) {
    for (let i = 0; i <= 4; i++) {
      const x = r0 + 0.1 + (RX0 - r0 - 0.15) * i / 4;
      const y = P * (x - r0) / (RX0 - r0);
      caja(x - 0.02, x + 0.02, 0, y + 0.92, z - 0.02, z + 0.02, 'metal', 0xb4b6b6);
    }
    for (const h of [0.5, 0.88]) {
      cuad([r0 + 0.1, h, z], [RX0, P + h, z], [RX0, P + h + 0.045, z], [r0 + 0.1, h + 0.045, z], 'metal', 0xb4b6b6);
      cuad([r0 + 0.1, h + 0.045, z - 0.02], [RX0, P + h + 0.045, z - 0.02], [RX0, P + h + 0.045, z + 0.02], [r0 + 0.1, h + 0.045, z + 0.02], 'metal', 0xb4b6b6);
    }
  }
  baranda('frente', RX0, 8.0, P, -1.45, {alto: 0.92, color: 0xb4b6b6, cada: 0.45});

  // ---------- garage bay ----------
  techo(RXM, RX1, 0, 3.6, 0.02, 'concreto', 0x6f6e6b);
  pano('frente', RXM + 0.1, RX1 - 0.1, 0.02, 1.75, 3.57, 'liso', OSC);
  for (let i = 1; i < 5; i++) {
    caja(RXM + 0.1, RX1 - 0.1, i * 0.35 - 0.015, i * 0.35 + 0.015, 3.54, 3.6, 'metal', 0x44474a);
  }
  ventana('frente', RXM + 0.1, RX1 - 0.1, 1.95, 2.98, 3.6, {vidrio: OSCURO, marco: ROJO, nx: 4});

  // ---------- rear and courtyards ----------
  for (let j = 0; j < 5; j++) {
    const y = Y0 + j * PASO;
    const o = {vidrio: j % 2 ? MEDIO : OSCURO, marco: ROJO, nx: 4};
    const o2 = {vidrio: j % 2 ? OSCURO : MEDIO, marco: ROJO, nx: 2};
    // back facade
    ventana('fondo', 1.6, 4.6, y, y + HV, F, o);
    ventana('fondo', 6.5, 9.4, y, y + HV, F, o);
    ventana('fondo', 10.7, 13.6, y, y + HV, F, o);
    ventana('fondo', 15.5, 18.5, y, y + HV, F, o);
    // courtyard faces
    ventana('fondo', 1.4, 3.6, y, y + HV, Z1, o2);
    ventana('fondo', 16.5, 18.7, y, y + HV, Z1, o2);
    ventana('frente', 1.4, 3.6, y, y + HV, Z2, o2);
    ventana('frente', 16.5, 18.7, y, y + HV, Z2, o2);
    for (const z of [16.4, 20.6]) {
      ventana('izq', z, z + 2.2, y, y + HV, 5, o2);
      ventana('der', z, z + 2.2, y, y + HV, 15.1, o2);
    }
  }
  pano('fondo', 9.6, 10.5, 0, 2.2, F + 0 , 'metal', 0x5a3a34);
}
