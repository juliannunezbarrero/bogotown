export const medidas = { ancho: 21.0, fondo: 27.8, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8674c, LAD2 = 0x96583f, CON = 0x99938a, CON2 = 0x857f77;
  const LIN = 0x8d827b, MAR = 0x4a3f36, VID = 0x5d6a70, CORT = 0xaab4b8, OSC = 0x20242a;
  const XL = 3.9, XR = 20.85, ZF = 0.35, ZD = 0.6, ZB = 27.6, ZR = 2.6;
  const YB = 3.1, YT = 11.3, YP = 11.9;

  // ---------- Massing ----------
  caja(XL, XR, 0, YT, ZR, ZB, 'ladrillo', LAD);
  // front brick body with roof notch
  caja(XL, 13.7, YB, 10.5, ZF, ZR, 'ladrillo', LAD);
  caja(XL, 9.3, 10.5, YT, ZF, ZR, 'ladrillo', LAD);
  caja(11.4, 13.7, 10.5, YT, ZF, ZR, 'ladrillo', LAD);
  caja(9.3, 11.4, 10.5, 11.25, 0.95, ZR, 'concreto', CON2);
  // glazed concrete bay core and right brick body
  caja(13.7, 17.0, YB, YT, 0.85, ZR, 'concreto', CON);
  caja(17.0, XR, YB, 8.5, ZD, ZR, 'ladrillo', LAD);
  // concrete band over the ground floor
  caja(XL - 0.04, 13.7, 2.6, YB, ZF - 0.05, ZR + 0.05, 'concreto', CON);
  caja(13.7, XR + 0.04, 2.6, YB, ZD - 0.05, ZR + 0.05, 'concreto', CON);
  caja(XL - 0.04, XL + 0.05, 2.6, YB, ZR, 6.6, 'concreto', CON);

  // ---------- Parapets and roof ----------
  caja(XL, 9.3, YT, YP, ZF, ZF + 0.22, 'ladrillo', LAD);
  caja(12.8, 13.7, YT, YP, ZF, ZF + 0.22, 'ladrillo', LAD);
  caja(XL, XL + 0.22, YT, YP, ZF + 0.22, ZB, 'ladrillo', LAD);
  caja(XR - 0.22, XR, YT, YP, ZR, ZB, 'ladrillo', LAD);
  caja(XL + 0.22, XR - 0.22, YT, YP, ZB - 0.22, ZB, 'ladrillo', LAD);
  caja(9.08, 9.3, YT, YP, ZF + 0.22, ZR, 'ladrillo', LAD);
  techo(XL + 0.22, XR - 0.22, ZR, ZB - 0.22, YT + 0.02, 'concreto', 0x77736d);
  caja(XL - 0.03, 9.33, YP, YP + 0.05, ZF - 0.03, ZF + 0.25, 'concreto', CON2);
  caja(XL - 0.03, XL + 0.25, YP, YP + 0.05, ZF + 0.25, ZB, 'concreto', CON2);
  caja(XR - 0.25, XR + 0.03, YP, YP + 0.05, ZR, ZB, 'concreto', CON2);
  caja(9.5, 13.2, YT, 12.7, 13.5, 17.5, 'ladrillo', LAD2);
  caja(9.4, 13.3, 12.7, 12.8, 13.4, 17.6, 'concreto', CON2);

  // notch window
  ventana('frente', 9.4, 11.3, 10.62, 11.15, 0.95, {vidrio: VID, marco: 0x8b8b88, nx: 2, ny: 2});
  caja(9.3, 11.4, 10.44, 10.54, ZF - 0.06, 0.95, 'concreto', CON2);

  // concrete chimney with sloping back
  caja(11.4, 12.8, 9.4, 12.9, 0.05, 0.95, 'concreto', CON2);
  caja(11.36, 12.84, 12.9, 13.0, 0.02, 1.0, 'concreto', 0x6f6a64);
  cuad([11.4, 12.9, 0.95], [12.8, 12.9, 0.95], [12.8, YT, 3.4], [11.4, YT, 3.4], 'concreto', CON2);
  cuad([11.4, YT, 0.95], [11.4, 12.9, 0.95], [11.4, YT, 3.4], [11.4, YT, 3.4], 'concreto', CON2);
  cuad([12.8, YT, 0.95], [12.8, 12.9, 0.95], [12.8, YT, 3.4], [12.8, YT, 3.4], 'concreto', CON2);

  // ---------- Joint lines in the brickwork ----------
  for (const y of [5.9, 8.6]) {
    caja(XL - 0.03, 13.7, y - 0.04, y + 0.04, ZF - 0.03, ZF + 0.05, 'concreto', LIN);
  }
  caja(XL - 0.03, 9.3, 11.16, 11.24, ZF - 0.03, ZF + 0.05, 'concreto', LIN);
  caja(12.8, 13.7, 11.16, 11.24, ZF - 0.03, ZF + 0.05, 'concreto', LIN);
  caja(17.0, XR + 0.03, 5.86, 5.94, ZD - 0.03, ZD + 0.05, 'concreto', LIN);
  for (const y of [5.9, 8.6, 11.2]) {
    caja(XL - 0.03, XL + 0.05, y - 0.04, y + 0.04, ZF, ZB, 'concreto', LIN);
    caja(XR - 0.05, XR + 0.03, y - 0.04, y + 0.04, y > 6 ? ZR : ZD, ZB, 'concreto', LIN);
  }

  // ---------- Main facade windows ----------
  // f: position of the vertical mullion; low: horizontal transom; c: curtained side
  const vf = (a0, a1, y0, y1, p, f, low, c) => {
    const m = a0 + (a1 - a0) * f;
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, grosor: 0.08, saliente: 0.07});
    if (c === 'i') pano('frente', a0 + 0.08, m, y0 + 0.08, y1 - 0.08, p - 0.035, 'vidrio', CORT);
    if (c === 'd') pano('frente', m, a1 - 0.08, y0 + 0.08, y1 - 0.08, p - 0.035, 'vidrio', CORT);
    caja(m - 0.035, m + 0.035, y0 + 0.05, y1 - 0.05, p - 0.06, p, 'metal', MAR);
    if (low) {
      const h = y0 + (y1 - y0) * 0.25;
      caja(a0 + 0.05, a1 - 0.05, h - 0.03, h + 0.03, p - 0.06, p, 'metal', MAR);
    }
  };
  const marcoLadrillo = (a0, a1, y0, y1, p) => {
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, p - 0.1, p + 0.05, 'ladrillo', 0x7d4a37);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.12, p - 0.1, p + 0.05, 'ladrillo', 0x7d4a37);
  };
  const W = [
    [5.3, 7.85, 9.05, 10.65, 0.82, false, 'i'],
    [5.3, 7.85, 6.4, 8.0, 0.55, true, ''],
    [8.85, 11.95, 6.4, 8.0, 0.24, true, ''],
    [5.3, 7.85, 3.7, 5.3, 0.68, true, 'i'],
    [8.85, 11.95, 3.7, 5.3, 0.25, true, 'd']
  ];
  for (const w of W) {
    vf(w[0], w[1], w[2], w[3], ZF, w[4], w[5], w[6]);
    marcoLadrillo(w[0], w[1], w[2], w[3], ZF);
  }
  aviso('frente', 5.5, 6.45, 6.95, 7.5, ZF - 0.065, '310 6964468', {fondo: 0xf2f2ea, tinta: 0x3f7a45});
  aviso('frente', 7.05, 7.7, 6.9, 7.2, ZF - 0.065, '310 6964468', {fondo: 0xf2f2ea, tinta: 0x3f7a45});
  aviso('frente', 11.2, 11.82, 6.5, 6.8, ZF - 0.065, '310 6964468', {fondo: 0xf2f2ea, tinta: 0x3f7a45});

  // ---------- Glazed bay with concrete spandrels ----------
  caja(13.7, 17.0, YB, 3.35, ZD, 0.85, 'concreto', CON);
  caja(13.7, 17.0, 5.35, 6.2, ZD, 0.85, 'concreto', CON);
  caja(13.7, 17.0, 8.1, 9.2, ZD, 0.85, 'concreto', CON);
  caja(13.7, 17.0, 10.7, YP, ZD, 0.85, 'concreto', CON);
  vf(13.72, 16.98, 3.35, 5.35, 0.85, 0.62, true, '');
  vf(13.72, 16.98, 6.2, 8.1, 0.85, 0.62, true, '');
  vf(13.72, 16.75, 9.2, 10.7, 0.85, 0.72, false, 'd');
  // blinds on the lowest window
  for (let i = 0; i < 9; i++) {
    const y = 3.98 + i * 0.145;
    caja(13.82, 16.88, y, y + 0.03, 0.8, 0.85, 'metal', 0x65594b);
  }

  // ---------- Small framed windows on the right brick body ----------
  for (const y of [4.35, 7.05]) {
    const a = 17.8, b = 20.0, h = 0.9, z0 = ZD - 0.2;
    caja(a - 0.12, b + 0.12, y - 0.12, y, z0, ZD, 'concreto', CON2);
    caja(a - 0.12, b + 0.12, y + h, y + h + 0.12, z0, ZD, 'concreto', CON2);
    caja(a - 0.12, a, y, y + h, z0, ZD, 'concreto', CON2);
    caja(b, b + 0.12, y, y + h, z0, ZD, 'concreto', CON2);
    ventana('frente', a, b, y, y + h, ZD, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- Corner balcony, top floor ----------
  caja(17.0, XR + 0.03, 8.5, 9.2, ZD - 0.03, ZD + 0.2, 'concreto', CON);
  caja(XR - 0.2, XR + 0.03, 8.5, 9.2, ZD + 0.2, ZR, 'concreto', CON);
  techo(17.0, XR - 0.2, ZD + 0.2, ZR, 8.53, 'liso', 0x8a5a48);
  baranda('frente', 17.0, XR - 0.05, 9.2, ZD + 0.08, {alto: 0.55, color: 0x3a3a3a, cada: 0.45});
  baranda('der', ZD + 0.08, ZR, 9.2, XR - 0.08, {alto: 0.55, color: 0x3a3a3a, cada: 0.45});
  for (const y of [9.35, 9.5, 9.62]) {
    caja(17.0, XR - 0.06, y, y + 0.025, ZD + 0.07, ZD + 0.095, 'metal', 0x3a3a3a);
    caja(XR - 0.095, XR - 0.07, y, y + 0.025, ZD + 0.07, ZR, 'metal', 0x3a3a3a);
  }
  ventana('frente', 17.4, 20.4, 8.6, 10.6, ZR, {vidrio: VID, marco: MAR, nx: 3});
  ventana('der', 1.1, 2.4, 8.7, 10.6, 17.0, {vidrio: VID, marco: MAR});
  caja(17.0, XR + 0.03, 10.75, YP, ZD, ZR + 0.3, 'concreto', CON);
  // light roof slats along the edge
  for (let i = 0; i < 9; i++) {
    const x = 14.2 + i * 0.8;
    caja(x, x + 0.06, YP, YP + 0.08, ZD, 1.9, 'metal', 0xb0b3b2);
  }
  caja(14.0, 20.8, YP + 0.08, YP + 0.11, ZD + 0.1, 1.8, 'vidrio', 0x9fb0b0);
  techo(13.7, 17.0, 0.85, ZR, YT + 0.02, 'concreto', 0x77736d);

  // ---------- Recessed ground floor ----------
  caja(XL, XR, 0, 0.08, 0.6, ZR, 'liso', 0x8f4a3b);
  caja(XL + 0.05, 4.75, 0, 2.6, 0.45, 1.25, 'concreto', CON);
  caja(20.2, XR, 0, 2.6, ZD, ZR, 'ladrillo', LAD);
  ventana('frente', 4.8, 8.9, 0.08, 2.5, ZR, {vidrio: OSC, marco: 0x2b2623, nx: 5});
  caja(6.75, 6.8, 0.9, 1.4, ZR - 0.12, ZR, 'metal', 0xb0a890);
  caja(6.95, 7.0, 0.9, 1.4, ZR - 0.12, ZR, 'metal', 0xb0a890);
  aviso('frente', 9.3, 10.6, 1.5, 2.1, ZR - 0.03, 'EDIFICIO', {fondo: 0x7c5a50, tinta: 0xe6ddd0});
  ventana('frente', 11.7, 14.6, 0.85, 2.2, ZR, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('frente', 16.0, 18.8, 0.08, 2.4, ZR, {vidrio: OSC, marco: 0x2b2b2b, nx: 6, ny: 4});
  // brick planter below the overhang
  caja(10.0, 15.4, 0, 0.55, 0.8, 1.6, 'ladrillo', LAD2);
  techo(10.1, 15.3, 0.9, 1.5, 0.57, 'liso', 0x46582f);

  // ---------- Low left wing with garage and terrace ----------
  caja(0.1, XL, 0, 3.5, 6.7, ZB, 'ladrillo', LAD2);
  caja(0.1, XL, 3.5, 3.62, 6.65, ZB, 'concreto', CON2);
  pano('frente', 0.35, 3.7, 0, 0.9, 6.68, 'metal', 0x191a1c);
  for (let i = 0; i < 12; i++) {
    const x = 0.4 + i * 0.285;
    caja(x, x + 0.04, 0, 0.9, 6.64, 6.7, 'metal', 0x35363a);
  }
  ventana('frente', 1.1, 3.6, 1.3, 2.6, 6.7, {vidrio: VID, marco: MAR, nx: 2});
  baranda('frente', 0.15, XL, 3.62, 6.8, {alto: 1.2, color: 0x2c2c2c, cada: 0.3});
  baranda('izq', 6.8, ZB - 0.1, 3.62, 0.2, {alto: 1.2, color: 0x2c2c2c, cada: 0.6});

  // ---------- Left side ----------
  ventana('izq', 3.2, 4.7, 0.05, 2.3, XL, {vidrio: OSC, marco: 0x2b2623, nx: 2});
  const vi = (z0, z1, y0, y1, n) => {
    ventana('izq', z0, z1, y0, y1, XL, {vidrio: VID, marco: MAR, nx: n});
    caja(XL - 0.08, XL + 0.02, y0 - 0.1, y0, z0 - 0.06, z1 + 0.06, 'ladrillo', 0x7d4a37);
  };
  vi(6.9, 7.6, 9.0, 10.7, 1);
  for (const y of [4.0, 6.75]) {
    vi(5.0, 6.0, y + 0.5, y + 1.2, 1);
    vi(7.0, 8.6, y, y + 1.3, 2);
  }
  for (const y of [4.0, 6.75, 9.35]) {
    vi(10.0, 12.6, y, y + 1.3, 3);
    vi(13.4, 16.0, y, y + 1.3, 3);
    vi(18.2, 20.0, y, y + 1.3, 2);
    vi(22.0, 24.8, y, y + 1.3, 3);
  }

  // ---------- Right side ----------
  const vd = (z0, z1, y0, y1, n, rejas) => {
    ventana('der', z0, z1, y0, y1, XR, {vidrio: VID, marco: MAR, nx: n});
    caja(XR - 0.02, XR + 0.1, y0 - 0.1, y0, z0 - 0.06, z1 + 0.06, 'concreto', CON2);
    if (rejas) baranda('der', z0, z1, y0, XR + 0.07, {alto: y1 - y0, color: 0x3a3532, cada: 0.25});
  };
  // projecting concrete-framed window, top floor
  caja(XR, XR + 0.13, 9.0, 9.12, 4.0, 5.7, 'concreto', CON2);
  caja(XR, XR + 0.13, 10.8, 10.92, 4.0, 5.7, 'concreto', CON2);
  caja(XR, XR + 0.13, 9.12, 10.8, 4.0, 4.12, 'concreto', CON2);
  caja(XR, XR + 0.13, 9.12, 10.8, 5.58, 5.7, 'concreto', CON2);
  ventana('der', 4.12, 5.58, 9.12, 10.8, XR, {vidrio: CORT, marco: MAR});
  vd(6.4, 8.1, 9.5, 10.75, 2, false);
  vd(8.9, 9.7, 9.65, 10.7, 1, false);
  for (const y of [4.1, 6.85]) {
    vd(2.2, 2.85, y + 0.4, y + 1.15, 1, false);
    vd(3.6, 5.6, y, y + 1.25, 2, true);
    vd(6.7, 10.6, y, y + 1.25, 4, true);
  }
  // vertical concrete bays with a window per storey
  for (const b of [[11.3, 13.6], [16.0, 18.3]]) {
    caja(XR - 0.02, XR + 0.05, YB, YP, b[0], b[1], 'concreto', CON);
    for (const y of [3.9, 6.6, 9.3]) {
      ventana('der', b[0] + 0.4, b[1] - 0.3, y, y + 1.5, XR + 0.05, {vidrio: VID, marco: MAR, nx: 2});
    }
  }
  for (const y of [4.1, 6.85, 9.4]) {
    vd(14.5, 15.2, y, y + 1.3, 1, false);
    vd(19.4, 21.4, y, y + 1.25, 2, false);
    vd(22.0, 24.2, y, y + 1.25, 2, false);
  }

  // ---------- Back ----------
  for (const y of [5.9, 8.6, 11.2]) {
    caja(XL, XR, y - 0.04, y + 0.04, ZB - 0.02, ZB + 0.03, 'concreto', LIN);
  }
  rejilla(XL + 0.6, XR - 0.6, 3.3, 11.4, 5, 3, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MAR, nx: 2});
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, ZB - 0.02, ZB + 0.1, 'concreto', CON2);
  }, {margenX: 0.45, margenY: 0.65});
  ventana('fondo', 11.0, 12.4, 0.05, 2.3, ZB, {vidrio: OSC, marco: MAR, nx: 2});
}
