export const medidas = { ancho: 15.9, fondo: 34.1, alto: 23.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e5e2, BL2 = 0xdcdbd8, GR = 0x8f908e, MARCO = 0xb9bcbd, OSC = 0x2b2a2a;
  const VD = 0x252b31, VG = 0x4a545c, VA = 0x5f83ad;
  const X0 = 0.32, W = 15.8, XC = 15.3, XB = 15.2, ZB = 0.8, ZM = 29.4, ZF = 34.0;
  const YS = 3.2, YC0 = 7.0, YC1 = 17.5, YR = 20.0, YT = 20.7;
  const CX0 = 5.0, CX1 = 11.2, CZ0 = 7.6, CZ1 = 22.4;
  const piso = k => 4.5 + 2.75 * (k - 2);
  const HV = 1.25;

  // ---------- Massing ----------
  caja(X0, XB, 0, YS, ZB, ZM, 'liso', BL);
  caja(4.15, XB, 0, YS, ZM, ZF, 'liso', BL);
  caja(X0, XC, YS, YR, 0.5, ZM, 'liso', BL);
  caja(4.15, XC, YS, YR, ZM, ZF, 'liso', BL);

  // front skin, leaving the central curtain wall recessed
  caja(X0, W, YS, YC0, 0, 0.5, 'liso', BL);
  caja(X0, CX0, YC0, YC1, 0, 0.5, 'liso', BL);
  caja(CX1, W, YC0, YC1, 0, 0.5, 'liso', BL);
  caja(X0, W, YC1, YT, 0, 0.5, 'liso', BL);
  // right side skin
  caja(XC, W, YS, YC0, 0.5, ZF, 'liso', BL);
  caja(XC, W, YC0, YC1, 0.5, CZ0, 'liso', BL);
  caja(XC, W, YC0, YC1, CZ1, ZF, 'liso', BL);
  caja(XC, W, YC1, YT, 0.5, ZF, 'liso', BL);

  // soffits of overhangs and recesses
  cuad([X0, YS, 0], [W, YS, 0], [W, YS, ZB], [X0, YS, ZB], 'liso', BL2);
  cuad([XB, YS, ZB], [W, YS, ZB], [W, YS, ZF], [XB, YS, ZF], 'liso', BL2);
  cuad([CX0, YC1, 0], [CX1, YC1, 0], [CX1, YC1, 0.5], [CX0, YC1, 0.5], 'liso', BL2);
  cuad([XC, YC1, CZ0], [W, YC1, CZ0], [W, YC1, CZ1], [XC, YC1, CZ1], 'liso', BL2);

  // ---------- Roof ----------
  techo(X0, XC, 0.5, ZM, YR + 0.02, 'concreto', GR);
  techo(4.15, XC, ZM, ZF, YR + 0.02, 'concreto', GR);
  caja(X0, X0 + 0.25, YR, YT, 0.5, ZM, 'liso', BL2);
  caja(X0, 4.4, YR, YT, ZM - 0.25, ZM, 'liso', BL2);
  caja(4.15, 4.4, YR, YT, ZM, ZF, 'liso', BL2);
  caja(4.4, XC, YR, YT, ZF - 0.25, ZF, 'liso', BL2);
  // weathered coping
  caja(X0, W, YT, YT + 0.06, 0, 0.5, 'concreto', 0xb4b3af);
  caja(XC, W, YT, YT + 0.06, 0.5, ZF, 'concreto', 0xb4b3af);
  // rooftop machine room, with its small window and ladder
  caja(5.5, 15.1, YR, 22.9, 13.5, 26, 'liso', BL);
  caja(5.4, 15.2, 22.9, 23.05, 13.4, 26.1, 'concreto', 0xb4b3af);
  ventana('der', 20, 22.2, 21.4, 22.1, 15.1, {vidrio: VG, marco: MARCO, nx: 3});
  ventana('frente', 7, 9, 21.2, 22.1, 13.5, {vidrio: VG, marco: MARCO, nx: 2});
  caja(15.1, 15.2, YR, 23.05, 24.6, 24.65, 'metal', GR);
  caja(15.1, 15.2, YR, 23.05, 25.1, 25.15, 'metal', GR);
  for (let i = 0; i < 8; i++) {
    const y = 20.3 + i * 0.34;
    caja(15.1, 15.18, y, y + 0.04, 24.65, 25.1, 'metal', GR);
  }
  caja(9.5, 12, YR, 21.1, 29, 31, 'metal', 0xa5a7a7);

  // ---------- Windows with upper hopper strip ----------
  const vent = (cara, a0, a1, y0, p, nx, vidrio) => {
    const y1 = y0 + HV, t = y1 - 0.32;
    ventana(cara, a0, a1, y0, y1, p, {vidrio, marco: MARCO, nx, grosor: 0.055, saliente: 0.05});
    if (cara === 'frente') caja(a0, a1, t, t + 0.05, p - 0.05, p, 'metal', MARCO);
    else if (cara === 'der') caja(p, p + 0.05, t, t + 0.05, a0, a1, 'metal', MARCO);
    else caja(a0, a1, t, t + 0.05, p, p + 0.05, 'metal', MARCO);
  };

  // main facade: 2nd floor continuous ribbon
  vent('frente', 1.0, 15.76, piso(2), 0, 10, VD);
  // floors 3 to 6: left window, right corner window
  for (let k = 3; k <= 6; k++) {
    vent('frente', 1.4, 4.25, piso(k), 0, 2, VD);
    vent('frente', 11.9, 15.76, piso(k), 0, 3, VG);
  }
  // 7th floor ribbon
  vent('frente', 1.4, 15.76, piso(7), 0, 10, VG);

  // central recessed curtain wall
  ventana('frente', CX0, CX1, YC0, YC1, 0.5, {vidrio: VD, marco: MARCO, nx: 6, ny: 8, grosor: 0.055, saliente: 0.06});
  for (let k = 3; k <= 6; k++) {
    const y = piso(k) + HV - 0.3;
    caja(CX0, CX1, y, y + 0.05, 0.43, 0.5, 'metal', MARCO);
    if (k > 3) caja(CX0, CX1, piso(k) - 0.55, piso(k) - 0.47, 0.42, 0.5, 'metal', MARCO);
  }

  // ---------- Right side facade ----------
  vent('der', 0.04, 7.4, piso(2), W, 5, VG);
  vent('der', 15.2, 33.4, piso(2), W, 12, VG);
  for (let k = 3; k <= 6; k++) {
    vent('der', 0.04, 6.6, piso(k), W, 5, VG);
    vent('der', 23.3, 33.4, piso(k), W, 7, VG);
  }
  vent('der', 0.04, 33.4, piso(7), W, 22, VG);
  // slim corner posts joining both ribbons
  for (let k = 2; k <= 7; k++) {
    caja(W - 0.06, W + 0.05, piso(k), piso(k) + HV, -0.05, 0.06, 'metal', MARCO);
  }
  // large side curtain wall, recessed
  ventana('der', CZ0, CZ1, YC0, YC1, XC, {vidrio: VA, marco: MARCO, nx: 10, ny: 8, grosor: 0.055, saliente: 0.06});
  // a few open awning panes
  const paso = (CZ1 - CZ0) / 10;
  [[1, 8.7], [3, 11.4], [4, 8.7], [6, 14.1], [8, 11.4], [2, 14.1]].forEach(([i, y]) => {
    const a = CZ0 + i * paso + 0.08, b = a + paso - 0.16;
    cuad([XC + 0.05, y + 0.55, a], [XC + 0.05, y + 0.55, b], [XC + 0.32, y + 0.08, b], [XC + 0.32, y + 0.08, a], 'vidrio', 0xb9c9d6);
  });
  // building name over the entrance
  aviso('der', 8.6, 14.0, 5.0, 5.5, W + 0.03, 'EDIFICIO', {fondo: BL, tinta: 0x55585a});

  // ---------- Ground floor, main street ----------
  // dark plinth on the white piers
  caja(X0, 1.3, 0, 0.25, ZB - 0.04, ZB, 'liso', OSC);
  caja(4.6, 5.2, 0, 0.18, ZB - 0.04, ZB, 'liso', OSC);
  caja(13.1, 13.9, 0, 0.18, ZB - 0.04, ZB, 'liso', OSC);

  // Servientrega
  caja(1.3, 4.6, 2.48, 3.18, ZB - 0.14, ZB, 'liso', 0x23743a);
  aviso('frente', 1.4, 4.5, 2.53, 3.13, ZB - 0.17, 'servientrega', {fondo: 0x23743a, tinta: 0xe8f2e6});
  ventana('frente', 1.35, 3.45, 0.08, 2.48, ZB, {vidrio: 0x4b4d4c, marco: 0x3a2c26, nx: 2});
  for (let i = 0; i < 15; i++) {
    const x = 1.5 + i * 0.13;
    caja(x, x + 0.025, 0.2, 2.38, ZB - 0.05, ZB, 'metal', 0xd4d4d0);
  }
  caja(1.42, 3.38, 1.25, 1.4, ZB - 0.07, ZB, 'metal', 0xd4d4d0);
  ventana('frente', 3.5, 4.55, 0.02, 2.48, ZB, {vidrio: 0x59625f, marco: 0x3a2c26, nx: 2});
  // small round-type yellow blade sign and red graffiti on the pier
  caja(4.72, 4.98, 2.2, 2.65, ZB - 0.12, ZB, 'liso', 0xd9b02c);
  cuad([4.68, 1.15, ZB - 0.02], [5.1, 1.3, ZB - 0.02], [5.1, 1.36, ZB - 0.02], [4.68, 1.21, ZB - 0.02], 'liso', 0xd0505a);
  cuad([4.75, 1.4, ZB - 0.02], [5.05, 1.2, ZB - 0.02], [5.05, 1.25, ZB - 0.02], [4.75, 1.45, ZB - 0.02], 'liso', 0xd0505a);

  // El Chócolo
  const ROJO = 0xd2472a;
  caja(5.2, XB, 2.58, 3.18, ZB - 0.14, ZB, 'liso', ROJO);
  aviso('frente', 9.05, 12.1, 2.6, 3.16, ZB - 0.17, 'El Chócolo', {fondo: ROJO, tinta: 0xf6e3d3});
  pano('frente', 8.55, 9.0, 2.6, 3.16, ZB - 0.16, 'liso', 0x55702c);
  pano('frente', 8.7, 8.9, 2.68, 3.08, ZB - 0.18, 'liso', 0xe2b338);
  ventana('frente', 5.2, 8.1, 0.05, 2.58, ZB, {vidrio: 0x59605f, marco: MARCO, nx: 2});
  ventana('frente', 8.1, 9.85, 0.05, 2.58, ZB, {vidrio: 0x4d5453, marco: MARCO, nx: 2});
  ventana('frente', 10.55, 13.1, 0.05, 2.58, ZB, {vidrio: 0x59605f, marco: MARCO, nx: 2});
  ventana('frente', 13.9, 15.17, 0.05, 2.58, ZB, {vidrio: 0x6a7373, marco: MARCO, ny: 2});
  // menu poster column
  caja(9.85, 10.55, 0, 2.58, ZB - 0.05, ZB, 'liso', 0x4a2c22);
  [[0.75, 0xc98a3c], [1.35, 0xe0b765], [1.95, 0xb8542c]].forEach(([y, c]) => {
    pano('frente', 9.92, 10.48, y, y + 0.5, ZB - 0.07, 'liso', c);
  });
  // green panels and frosted strip behind the glass line
  const VERDE = 0x86b52c;
  pano('frente', 7.45, 8.0, 0.15, 1.0, ZB - 0.03, 'liso', VERDE);
  pano('frente', 14.02, 15.05, 0.15, 1.0, ZB - 0.03, 'liso', VERDE);
  pano('frente', 5.3, 7.3, 1.25, 1.38, ZB - 0.03, 'liso', 0xcfd4d2);
  pano('frente', 10.65, 13.0, 1.25, 1.38, ZB - 0.03, 'liso', 0xcfd4d2);

  // ---------- Ground floor, side street ----------
  caja(XB, XB + 0.12, 2.58, 3.18, ZB, 4.0, 'liso', 0x4b3029);
  aviso('der', 1.0, 3.9, 2.62, 3.14, XB + 0.15, 'El Chócolo', {fondo: 0x4b3029, tinta: 0xf0d9b8});
  ventana('der', 0.84, 2.4, 0.05, 2.58, XB, {vidrio: 0x6a7373, marco: MARCO, nx: 2, ny: 2});
  ventana('der', 2.4, 4.0, 0.02, 2.58, XB, {vidrio: 0x59605f, marco: MARCO, nx: 2});
  pano('der', 0.95, 1.55, 0.15, 1.0, XB + 0.03, 'liso', VERDE);
  ventana('der', 4.5, 7.3, 0.05, 2.7, XB, {vidrio: 0x4d5453, marco: OSC, nx: 3});
  // main entrance portal
  caja(XB, W, 0, YS, 7.7, 8.2, 'liso', BL);
  caja(XB, W, 0, YS, 12.4, 12.9, 'liso', BL);
  ventana('der', 8.3, 12.3, 0.02, 2.95, XB, {vidrio: VG, marco: MARCO, nx: 4});
  caja(XB, XB + 0.08, 2.2, 2.28, 8.3, 12.3, 'metal', MARCO);
  caja(XB, XB + 0.14, 0.9, 1.4, 10.22, 10.26, 'metal', 0xd0d2d2);
  // remaining storefronts
  for (let i = 0; i < 5; i++) {
    const a = 13.4 + i * 4.1;
    ventana('der', a, a + 3.5, 0.1, 2.5, XB, {vidrio: VG, marco: MARCO, nx: 3});
    caja(XB, XB + 0.1, 2.58, 3.1, a, a + 3.5, 'liso', i % 2 ? 0x6d7376 : 0xc9cac8);
  }

  // ---------- Back facade ----------
  for (let k = 2; k <= 7; k++) {
    vent('fondo', 5.2, 9.2, piso(k), ZF, 3, VG);
    vent('fondo', 10.6, 14.6, piso(k), ZF, 3, VG);
    vent('fondo', 1.2, 3.2, piso(k), ZM, 2, VG);
  }
  ventana('fondo', 6, 7.2, 0.02, 2.3, ZF, {vidrio: VG, marco: GR});
  ventana('fondo', 10.6, 14.2, 1.0, 2.4, ZF, {vidrio: VG, marco: MARCO, nx: 3});
}
