export const medidas = { ancho: 33.8, fondo: 28.0, alto: 28.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb08068, BR2 = 0xa87860, BR3 = 0x9d6f59;
  const DARK = 0x2b2523, SOF = 0x4a3730, FR = 0x3a302c;
  const GL = 0x59636b, GLD = 0x2c2a2b, ROOF = 0x8b8781;
  const Y0 = 2.5, BH = 1.35, P = 2.8, N = 8;
  const TOP = Y0 + N * P + BH; // 26.25
  const BODY = 25.3;
  const XL = 7, XR = 33, XI = 7.5, XJ = 32.4;
  const ZI = 0.7, ZB = 21.3, ZE = 21.9;

  // ---------- Main massing ----------
  caja(XI, XJ, 0, BODY, ZI, ZB, 'ladrillo', BR2);
  techo(XI, XJ, ZI, ZB, BODY + 0.02, 'concreto', ROOF);
  // single-storey left wing
  caja(0.1, XI, 0, 3.3, ZI, 27.9, 'ladrillo', BR2);
  techo(0.1, XI, ZI, 27.9, 3.32, 'concreto', ROOF);
  caja(0.1, 0.35, 3.3, Y0 + BH, ZI, 27.9, 'ladrillo', BR);
  caja(0.35, XI, 3.3, Y0 + BH, 27.65, 27.9, 'ladrillo', BR);
  // low rear volume
  caja(XI, 33.5, 0, 3.6, ZB, 27.9, 'ladrillo', BR2);
  techo(XI, 33.5, ZE, 27.9, 3.62, 'concreto', ROOF);
  caja(XI, 33.5, 3.6, 3.85, 27.65, 27.9, 'ladrillo', BR);
  caja(33.25, 33.5, 3.6, 3.85, ZE, 27.65, 'ladrillo', BR);

  // ---------- Projecting brick bands ----------
  for (let i = 0; i <= N; i++) {
    const y0 = Y0 + i * P, y1 = y0 + BH;
    if (i < N) {
      caja(XL, XR, y0, y1, 0, 1.2, 'ladrillo', BR);
      caja(31.5, XR, y0, y1, 1.2, 8, 'ladrillo', BR);
      caja(XL, XR, y0, y1, 20.5, ZE, 'ladrillo', BR);
      caja(31.5, XR, y0, y1, 19, 20.5, 'ladrillo', BR);
    } else {
      // top band works as parapet
      caja(XL, XR, y0, y1, 0, 0.75, 'ladrillo', BR);
      caja(32.3, XR, y0, y1, 0.75, 8, 'ladrillo', BR);
      caja(XL, 7.6, y0, y1, 0.75, 1.2, 'ladrillo', BR);
      caja(XL, XR, y0, y1, 21.2, ZE, 'ladrillo', BR);
      caja(32.3, XR, y0, y1, 19, 21.2, 'ladrillo', BR);
    }
    // soffits and dark lower edge
    cuad([XL, y0, 0], [XR, y0, 0], [XR, y0, ZI], [XL, y0, ZI], 'liso', SOF);
    cuad([XJ, y0, ZI], [XR, y0, ZI], [XR, y0, 8], [XJ, y0, 8], 'liso', SOF);
    cuad([XL, y0, ZB], [XR, y0, ZB], [XR, y0, ZE], [XL, y0, ZE], 'liso', SOF);
    cuad([XJ, y0, 19], [XR, y0, 19], [XR, y0, ZB], [XJ, y0, ZB], 'liso', SOF);
    pano('frente', XL, XR, y0, y0 + 0.07, -0.01, 'liso', BR3);
    pano('der', 0, 8, y0, y0 + 0.07, XR + 0.01, 'liso', BR3);
  }
  // left wing fascia, continuous with the tower's first band
  caja(0.1, XL, Y0, Y0 + BH, 0, ZI, 'ladrillo', BR);
  cuad([0.1, Y0, 0], [XL, Y0, 0], [XL, Y0, ZI], [0.1, Y0, ZI], 'liso', SOF);
  pano('frente', 0.1, XL, Y0, Y0 + 0.07, -0.01, 'liso', BR3);

  // ---------- Ribbon windows ----------
  for (let i = 0; i < N; i++) {
    const y0 = Y0 + BH + i * P, y1 = Y0 + (i + 1) * P;
    const g = i === 0 ? 0x34343a : GL;
    // front: 7 pairs of panes
    pano('frente', XI, XJ, y0, y1, 0.68, 'liso', DARK);
    const w = (XJ - XI) / 7;
    for (let k = 0; k < 7; k++) {
      const a = XI + k * w;
      ventana('frente', a + 0.07, a + w - 0.07, y0, y1, 0.66,
        {vidrio: g, marco: FR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
      if (k > 0) caja(a - 0.05, a + 0.05, y0, y1, 0.56, 0.7, 'metal', FR);
    }
    // back
    pano('fondo', XI, XJ, y0, y1, ZB + 0.02, 'liso', DARK);
    for (let k = 0; k < 7; k++) {
      const a = XI + k * w;
      ventana('fondo', a + 0.07, a + w - 0.07, y0, y1, ZB + 0.04,
        {vidrio: g, marco: FR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    }
    // right side, front portion
    pano('der', ZI, 8, y0, y1, XJ + 0.02, 'liso', DARK);
    for (let k = 0; k < 2; k++) {
      const a = ZI + k * 3.65;
      ventana('der', a + 0.07, a + 3.58, y0, y1, XJ + 0.04,
        {vidrio: g, marco: FR, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    }
    // right side, rear portion
    ventana('der', 19.05, ZB - 0.05, y0, y1, XJ + 0.04,
      {vidrio: g, marco: FR, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
    // left side: two columns of windows between brick piers
    ventana('izq', 5.75, 8.75, y0 - 0.1, y1 + 0.05, XI - 0.02,
      {vidrio: g, marco: FR, grosor: 0.07, nx: 2, ny: 1});
    ventana('izq', 12.75, 16.05, y0 - 0.1, y1 + 0.05, XI - 0.02,
      {vidrio: g, marco: FR, grosor: 0.07, nx: 2, ny: 1});
  }

  // ---------- Left side brick piers ----------
  caja(7.12, 8.6, 0, 26.6, 1.2, 5.4, 'ladrillo', BR2);
  caja(7.12, 8.6, 0, 26.6, 9.1, 12.4, 'ladrillo', BR2);
  caja(7.12, 8.6, 0, 26.6, 16.4, 20.5, 'ladrillo', BR2);
  caja(XI, 7.8, BODY, TOP, 5.4, 9.1, 'ladrillo', BR2);
  caja(XI, 7.8, BODY, TOP, 12.4, 16.4, 'ladrillo', BR2);
  caja(7.12, 7.8, BODY, TOP, 20.5, 21.2, 'ladrillo', BR2);

  // ---------- Right side: brick cores and glazed shaft ----------
  caja(28.5, 32.75, 0, 28.6, 8, 10.8, 'ladrillo', BR2);
  caja(28.5, 32.75, 0, 28.6, 16, 19, 'ladrillo', BR2);
  caja(28.5, 29, BODY, 28.1, 10.8, 16, 'ladrillo', BR2);
  caja(29, XJ, BODY, 26.3, 10.8, 16, 'metal', FR);
  cuad([32.45, 26.3, 10.8], [32.45, 26.3, 16], [29, 28.1, 16], [29, 28.1, 10.8], 'vidrio', 0x4b555c);
  pano('der', 10.8, 16, 3.0, 26.3, 32.45, 'vidrio', 0x4b555c);
  for (let k = 0; k <= 4; k++) {
    const z = 10.85 + k * 1.275;
    caja(XJ, 32.58, 0, 26.35, z - 0.05, z + 0.05, 'metal', DARK);
    cuad([32.45, 26.33, z - 0.05], [32.45, 26.33, z + 0.05], [29, 28.13, z + 0.05], [29, 28.13, z - 0.05], 'metal', DARK);
  }
  for (let i = 1; i <= N; i++) {
    const y = Y0 + i * P;
    caja(XJ, 32.52, y, y + 0.14, 10.8, 16, 'metal', DARK);
  }
  // side entrance
  caja(XJ, 32.95, 2.7, 3.05, 10.8, 16, 'metal', FR);
  cuad([XJ, 2.7, 10.8], [32.95, 2.7, 10.8], [32.95, 2.7, 16], [XJ, 2.7, 16], 'liso', SOF);
  ventana('der', 10.95, 15.9, 0.05, 2.7, 32.44, {vidrio: GLD, marco: FR, nx: 4, ny: 1});

  // ---------- Ground floor shopfronts ----------
  // tower front
  pano('frente', XL, XJ, 0, Y0, 0.68, 'liso', DARK);
  const m = (XJ - XL) / 13;
  for (let k = 0; k < 13; k++) {
    const a = XL + k * m;
    ventana('frente', a + 0.03, a + m - 0.03, 0.12, Y0, 0.66,
      {vidrio: GLD, marco: 0x4a3a30, grosor: 0.05, saliente: 0.05, nx: (k === 3 || k === 8) ? 2 : 1, ny: 1});
  }
  caja(XL, XJ, 0, 0.12, 0.55, ZI, 'liso', 0x4a3a30);
  for (let k = 0; k <= 4; k++) {
    const x = 7.1 + k * 6.25;
    caja(x - 0.12, x + 0.12, 0, Y0, 0.5, ZI, 'liso', 0x3b2e28);
  }
  // Pan de Bonus counter front and small posters
  pano('frente', 9.1, 10.85, 0.15, 1.0, 0.58, 'liso', 0x5b2c1c);
  pano('frente', 9.1, 10.85, 1.45, 1.75, 0.58, 'liso', 0xc65a26);
  pano('frente', 19.35, 19.65, 1.25, 2.05, 0.58, 'liso', 0xdedbd2);
  // tower right side ground floor
  for (let k = 0; k < 3; k++) {
    const a = ZI + k * 2.43;
    ventana('der', a + 0.05, a + 2.38, 0.12, Y0, XJ + 0.03,
      {vidrio: GLD, marco: 0x4a3a30, grosor: 0.06, nx: 1, ny: 1});
  }
  // Cruz Verde shopfront
  pano('frente', 0.3, XL, 0, Y0, 0.68, 'liso', DARK);
  rejilla(0.4, 5.6, 0.12, Y0, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.66, {vidrio: 0x343638, marco: 0x4a3a30, grosor: 0.05, nx: 1, ny: 1});
  }, {margenX: 0.03, margenY: 0});
  ventana('frente', 5.7, 6.85, 0.05, Y0, 0.66, {vidrio: 0x59666b, marco: 0x8d9090, grosor: 0.06, nx: 2, ny: 1});
  pano('frente', 0.4, 5.6, 0.78, 0.88, 0.58, 'liso', 0x9a9a96);
  pano('frente', 1.95, 2.7, 1.0, 2.1, 0.57, 'liso', 0x3f8f45);
  pano('frente', 3.55, 4.3, 1.0, 2.1, 0.57, 'liso', 0xe08a25);
  pano('frente', 3.7, 4.15, 1.4, 1.85, 0.56, 'liso', 0xf3c552);
  caja(0.1, 0.4, 0, Y0, 0.3, ZI, 'ladrillo', BR2);

  // ---------- Signs ----------
  // Cruz Verde
  caja(0.55, 7.0, 2.68, 3.55, -0.12, 0, 'liso', 0x1d7a48);
  aviso('frente', 0.6, 5.0, 2.7, 3.53, -0.13, 'Cruz Verde', {fondo: 0x1d7a48, tinta: 0xffffff});
  cuad([5.0, 2.68, -0.135], [6.0, 2.68, -0.135], [6.6, 3.55, -0.135], [5.9, 3.55, -0.135], 'liso', 0xe6e2b8);
  pano('frente', 6.05, 6.85, 3.0, 3.24, -0.15, 'liso', 0xe9f0df);
  pano('frente', 6.33, 6.57, 2.73, 3.51, -0.155, 'liso', 0xe9f0df);
  // Pan de Bonus
  caja(8.6, 13.1, 2.78, 3.55, -0.1, 0, 'liso', 0xe07a30);
  aviso('frente', 8.6, 13.1, 2.78, 3.55, -0.11, 'PAN DE BONUS', {fondo: 0xe07a30, tinta: 0xf6e3c0});
  // Farmacia Pasteur
  caja(17.8, 23.7, 2.7, 3.7, -0.14, 0, 'liso', 0x1c51b0);
  aviso('frente', 17.8, 18.85, 2.7, 3.7, -0.15, 'P', {fondo: 0xd0342c, tinta: 0xffffff});
  aviso('frente', 18.85, 23.7, 2.7, 3.7, -0.15, 'Farmacia Pasteur', {fondo: 0x1c51b0, tinta: 0xffffff});
  // Universidad Humanitas
  caja(27.3, 32.8, 2.75, 3.6, -0.1, 0, 'liso', 0xdedfe0);
  aviso('frente', 27.3, 29.85, 2.75, 3.6, -0.11, 'UNIVERSIDAD', {fondo: 0xdedfe0, tinta: 0x2c2c30});
  aviso('frente', 30.4, 32.8, 2.75, 3.6, -0.11, 'HUMANITAS', {fondo: 0xdedfe0, tinta: 0x2c2c30});
  pano('frente', 29.85, 30.4, 2.75, 3.6, -0.11, 'liso', 0xdedfe0);
  cuad([29.9, 3.05, -0.12], [30.35, 3.05, -0.12], [30.35, 3.52, -0.12], [29.9, 3.52, -0.12], 'liso', 0x2c2c30);
  cuad([29.9, 3.05, -0.12], [30.125, 2.82, -0.12], [30.35, 3.05, -0.12], [30.125, 3.06, -0.12], 'liso', 0x2c2c30);
  pano('frente', 29.99, 30.05, 3.08, 3.44, -0.13, 'liso', 0xf0f0f0);
  pano('frente', 30.2, 30.26, 3.08, 3.44, -0.13, 'liso', 0xf0f0f0);
  pano('frente', 30.05, 30.2, 3.23, 3.29, -0.13, 'liso', 0xf0f0f0);

  // ---------- Terrace over the left wing ----------
  baranda('frente', 0.15, 6.95, Y0 + BH, 0.3, {alto: 1.45, color: 0x55504c, cada: 0.2});
  caja(0.9, 7.12, 3.3, 5.0, 9, 14, 'metal', 0x77756f);
  for (let k = 0; k < 6; k++) {
    caja(0.9, 7.1, 3.5 + k * 0.24, 3.6 + k * 0.24, 8.92, 9, 'metal', 0x4b4a47);
  }

  // ---------- Low rear volume openings ----------
  for (let k = 0; k < 6; k++) {
    const a = 9 + k * 4;
    ventana('fondo', a, a + 2.6, 1.0, 2.7, 27.92, {vidrio: GL, marco: FR, nx: 2, ny: 1});
  }
  pano('der', 22.6, 25.4, 0, 2.6, 33.52, 'metal', 0x5a5550);
  ventana('der', 25.8, 27.4, 1.0, 2.6, 33.52, {vidrio: GL, marco: FR, nx: 2, ny: 1});

  // ---------- Roof equipment ----------
  caja(20.5, 28.5, BODY, 27.9, 9.5, 17.5, 'ladrillo', BR2);
  techo(20.5, 28.5, 9.5, 17.5, 27.92, 'concreto', ROOF);
  pano('frente', 23.6, 24.5, BODY, 27.3, 9.48, 'metal', 0x5d5a56);
  caja(12, 14.4, BODY, 26.5, 11, 13, 'metal', 0x9a9b9a);
  caja(15.4, 17.2, BODY, 26.3, 11, 13, 'metal', 0x8b8d8d);
  for (let k = 0; k < 7; k++) {
    const x = 8 + k * 4;
    caja(x - 0.025, x + 0.025, TOP, TOP + 1.1, 0.35, 0.4, 'metal', 0x77797a);
  }
}
