export const medidas = { ancho: 33.0, fondo: 18.7, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd6, GRIS = 0x9a9c9a, CUBIERTA = 0xb9bcbc, NERV = 0x969b9d;
  const VID = 0x2b343b, AZUL = 0x33486a, OSC = 0x3a3d40, ZOC = 0x74787c;
  const XD = 32.4, ZF = 4.2, ZB = 18.4;      // main wall planes
  const EX = 32.9, EZ0 = 3.7, EZ1 = 18.7;    // eaves
  const YE = 4.8, YR = 6.5, ZR = 11.2, XR = 26;

  // ---------- volumes ----------
  caja(0, XD, 0, 4.62, ZF, ZB, 'liso', BLANCO);
  caja(5.4, 15.4, 0, 4.0, 0, ZF + 0.05, 'liso', BLANCO);

  // ---------- eaves and hipped metal roof ----------
  caja(0, EX, 4.6, YE, EZ0, EZ1, 'liso', 0xe4e5e2);
  cuad([0, YE, EZ0], [EX, YE, EZ0], [XR, YR, ZR], [0, YR, ZR], 'metal', CUBIERTA);
  cuad([0, YE, EZ1], [EX, YE, EZ1], [XR, YR, ZR], [0, YR, ZR], 'metal', CUBIERTA);
  cuad([EX, YE, ZR], [EX, YE, EZ1], [XR, YR, ZR], [EX, YE, EZ0], 'metal', CUBIERTA);
  cuad([0, YE, ZR], [0, YE, EZ1], [0, YR, ZR], [0, YE, EZ0], 'liso', BLANCO);
  caja(0, XR, YR - 0.1, YR + 0.07, ZR - 0.15, ZR + 0.15, 'metal', NERV);

  // roof sheet ribs
  const h = 0.025, w = 0.09;
  for (let i = 0; i < 53; i++) {
    const x = 0.3 + i * 0.61;
    const t = x <= XR ? 1 : (EX - x - w) / (EX - XR);
    if (t < 0.04) continue;
    const y1 = YE + (YR - YE) * t + h;
    const dz = (ZR - EZ0) * t;
    cuad([x, YE + h, EZ0], [x + w, YE + h, EZ0], [x + w, y1, EZ0 + dz], [x, y1, EZ0 + dz], 'metal', NERV);
    cuad([x, YE + h, EZ1], [x + w, YE + h, EZ1], [x + w, y1, EZ1 - dz], [x, y1, EZ1 - dz], 'metal', NERV);
  }
  for (let i = 0; i < 24; i++) {
    const z = EZ0 + 0.4 + i * 0.61;
    const t = 1 - (Math.abs(z - ZR) + w) / (ZR - EZ0);
    if (t < 0.04) continue;
    const y1 = YE + (YR - YE) * t + h, x1 = EX - (EX - XR) * t;
    cuad([EX, YE + h, z], [EX, YE + h, z + w], [x1, y1, z + w], [x1, y1, z], 'metal', NERV);
  }
  // hip caps
  cuad([EX - 0.2, YE + 0.04, EZ0], [EX, YE + 0.04, EZ0 + 0.2], [XR + 0.1, YR + 0.04, ZR], [XR - 0.1, YR + 0.04, ZR], 'metal', NERV);
  cuad([EX - 0.2, YE + 0.04, EZ1], [EX, YE + 0.04, EZ1 - 0.2], [XR + 0.1, YR + 0.04, ZR], [XR - 0.1, YR + 0.04, ZR], 'metal', NERV);

  // ---------- projecting front body: flat roof, grey panels ----------
  caja(5.4, 15.4, 3.95, 4.3, -0.5, ZF + 0.05, 'liso', 0xe6e6e1);
  techo(5.6, 15.2, -0.3, 3.65, 4.32, 'concreto', 0x8f918f);
  rejilla(5.5, 15.3, 2.75, 3.9, 8, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.02, 'concreto', GRIS);
  }, { margenX: 0.03, margenY: 0.03 });
  ventana('frente', 5.8, 8.6, 0.7, 2.65, 0, { vidrio: VID, marco: AZUL, nx: 3, ny: 1 });
  ventana('frente', 9.2, 11.2, 0.05, 2.65, 0, { vidrio: VID, marco: AZUL, nx: 2, ny: 1 });
  ventana('frente', 11.8, 15.0, 0.7, 2.65, 0, { vidrio: VID, marco: AZUL, nx: 3, ny: 1 });
  pano('frente', 5.4, 9.1, 0, 0.6, -0.02, 'liso', ZOC);
  pano('frente', 11.3, 15.4, 0, 0.6, -0.02, 'liso', ZOC);
  pano('der', 0.05, 3.65, 0, 0.6, 15.42, 'liso', ZOC);
  ventana('der', 0.7, 3.0, 2.6, 3.7, 15.4, { vidrio: VID, marco: AZUL, nx: 2 });
  ventana('izq', 0.7, 3.0, 2.6, 3.7, 5.4, { vidrio: VID, marco: AZUL, nx: 2 });

  // ---------- left stretch: roller door ----------
  caja(0.7, 4.7, 2.95, 3.25, ZF - 0.2, ZF + 0.05, 'metal', 0x7f8486);
  pano('frente', 0.8, 4.6, 0, 2.95, ZF - 0.03, 'metal', 0x8b9092);
  for (let i = 1; i < 10; i++) {
    pano('frente', 0.8, 4.6, i * 0.29, i * 0.29 + 0.03, ZF - 0.05, 'metal', 0x5f6466);
  }
  ventana('frente', 0.8, 4.6, 3.45, 4.35, ZF, { vidrio: VID, marco: AZUL, nx: 4 });

  // ---------- main facade, right stretch ----------
  ventana('frente', 15.9, 18.5, 2.75, 4.4, ZF, { vidrio: VID, marco: AZUL, nx: 2 });
  ventana('frente', 19.5, 25.1, 2.75, 4.4, ZF, { vidrio: VID, marco: AZUL, nx: 4 });
  ventana('frente', 26.7, 30.5, 3.05, 4.4, ZF, { vidrio: VID, marco: AZUL, nx: 3 });
  for (const x of [15.45, 18.85, 25.7, 32.1]) {
    caja(x, x + 0.3, 0, 4.6, ZF - 0.12, ZF + 0.05, 'liso', 0xcfd0cb);
  }
  caja(19.3, 25.3, 2.58, 2.7, ZF - 0.14, ZF + 0.05, 'concreto', 0xb9bab5);
  caja(26.5, 30.7, 2.88, 3.0, ZF - 0.14, ZF + 0.05, 'concreto', 0xb9bab5);

  // graffiti: tall lettering above, blue-grey band below
  const pf = ZF - 0.025;
  pano('frente', 15.8, 18.8, 0, 1.25, pf, 'liso', 0x7488a0);
  aviso('frente', 15.8, 18.8, 1.3, 2.5, pf, 'SKOR', { fondo: 0xc9bf8d, tinta: 0x4b4630 });
  aviso('frente', 19.2, 25.6, 1.3, 2.5, pf, 'WEZKO', { fondo: 0xcdc089, tinta: 0x57503a });
  aviso('frente', 19.2, 22.3, 0.05, 1.25, pf, 'RUKS', { fondo: 0x6e87a6, tinta: 0xd4dbe2 });
  aviso('frente', 22.35, 25.6, 0.05, 1.25, pf, 'NOEK', { fondo: 0x8790a0, tinta: 0x35466b });
  aviso('frente', 26.1, 30.7, 1.35, 2.8, pf, 'MUSEK', { fondo: 0xd9d9d4, tinta: 0x17181a });
  aviso('frente', 30.75, 32.05, 1.5, 2.5, pf, 'CA', { fondo: 0xd2d5d0, tinta: 0x4f7a5c });
  aviso('frente', 26.1, 32.05, 0.05, 1.3, pf, 'BESTOK', { fondo: 0x8f9298, tinta: 0x4b5f86 });

  // ---------- right side (secondary street) ----------
  const pd = XD + 0.025;
  // glazing strip under the eave, partly covered by the sale banner
  ventana('der', 4.6, 7.0, 4.0, 4.5, XD, { vidrio: VID, marco: AZUL, nx: 2, saliente: 0.04 });
  aviso('der', 4.3, 11.3, 3.2, 4.0, XD + 0.09, 'SE VENDE   SE ARRIENDA', { fondo: 0xd2573d, tinta: 0xf4ece4 });
  aviso('der', 4.3, 11.3, 2.5, 3.2, XD + 0.09, '311 24 8875', { fondo: 0xd2573d, tinta: 0xf4ece4 });
  caja(XD - 0.05, XD + 0.08, 2.5, 4.0, 4.32, 11.28, 'liso', 0xb84a34);
  ventana('der', 11.7, 13.7, 2.8, 4.3, XD, { vidrio: VID, marco: AZUL, nx: 2 });
  aviso('der', 4.3, 7.6, 1.2, 2.45, pd, 'YESO', { fondo: 0xe0bd45, tinta: 0xf3ead0 });
  aviso('der', 7.65, 10.6, 1.2, 2.45, pd, 'ZEKR', { fondo: 0xd8d8d4, tinta: 0x1d1d20 });
  aviso('der', 10.65, 13.9, 1.2, 2.45, pd, 'COBE', { fondo: 0xcfd6cc, tinta: 0x3f6b50 });
  aviso('der', 4.3, 8.6, 0.05, 1.15, pd, 'RASTK', { fondo: 0x96979c, tinta: 0x55618a });
  aviso('der', 8.65, 13.9, 0.05, 1.15, pd, 'KRUMEN', { fondo: 0x8b8496, tinta: 0xe0dde6 });

  // glazed entrance bay with blue posts at the far end
  ventana('der', 14.4, 16.1, 0.05, 2.5, XD, { vidrio: 0x3c4a55, marco: AZUL, nx: 2 });
  ventana('der', 16.3, 18.1, 0.6, 2.5, XD, { vidrio: 0x3c4a55, marco: AZUL, nx: 2 });
  ventana('der', 14.4, 18.1, 2.75, 4.4, XD, { vidrio: 0x3c4a55, marco: AZUL, nx: 4 });
  for (const z of [14.1, 16.12, 18.18]) {
    caja(XD - 0.05, XD + 0.14, 0, 4.6, z, z + 0.16, 'metal', AZUL);
  }
  caja(XD - 0.05, EX, 2.54, 2.7, 14.1, 18.34, 'metal', 0xc8cbcb);

  // ---------- back: plain service wall with high windows ----------
  rejilla(1, 31.4, 3.1, 4.3, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: OSC, nx: 3 });
  }, { margenX: 0.7, margenY: 0 });
  pano('fondo', 0, XD, 0, 0.6, ZB + 0.02, 'liso', ZOC);
  pano('fondo', 14.6, 15.8, 0, 2.2, ZB + 0.05, 'metal', 0x5c6468);

  // ---------- left: blank party wall, rendered base ----------
  pano('izq', ZF, ZB, 0, 0.6, 0, 'concreto', GRIS);

  // downpipes
  caja(31.85, 31.97, 0, 4.62, ZF - 0.12, ZF + 0.03, 'metal', 0xc3c6c5);
  caja(XD - 0.03, XD + 0.12, 0, 4.62, 13.92, 14.04, 'metal', 0xc3c6c5);
}
