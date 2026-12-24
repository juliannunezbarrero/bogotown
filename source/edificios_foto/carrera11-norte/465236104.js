export const medidas = { ancho: 17.9, fondo: 22.2, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9eaec, W2 = 0xdcdde0, SOF = 0xc4c6c9, NEG = 0x1c1d20;
  const VID = 0x5d5b5e, VOSC = 0x35363c, ANT = 0x3f454f, ROOF = 0x8b8b88;
  const R = 17.8, ZW = 1.1, ZB = 1.3;
  const NIV = [3.9, 6.6, 9.3, 12.0], HV = 1.7;

  // ---------- Main volumes (H-shaped plan with side light wells) ----------
  caja(0, R, 0, 13.9, ZB, 10.2, 'liso', W);
  caja(4.9, 13.4, 0, 13.9, 10.2, 15, 'liso', W2);
  caja(0, 17.9, 0, 13.9, 15, 22.2, 'liso', W);

  // ---------- Front wall skin, leaving the two recessed glass strips ----------
  caja(0, 0.4, 0, 14.3, ZW, ZB, 'liso', W);
  caja(2.85, 15.05, 0, 14.3, ZW, ZB, 'liso', W);
  caja(17.5, R, 0, 14.3, ZW, ZB, 'liso', W);
  for (const [a, b] of [[0.4, 2.85], [15.05, 17.5]]) {
    caja(a, b, 0, 3.45, ZW, ZB, 'liso', W);
    caja(a, b, 13.6, 14.3, ZW, ZB, 'liso', W);
    pano('frente', a, b, 3.45, 13.6, 1.28, 'vidrio', ANT);
    for (let i = 0; i < 4; i++) {
      const y0 = i === 0 ? 3.5 : NIV[i] - 0.15, y1 = NIV[i] + 1.55;
      const m = a + 0.6;
      ventana('frente', a, m, y0, y1, 1.27, {vidrio: 0x6d737b, marco: NEG, grosor: 0.05, saliente: 0.05});
      ventana('frente', m, b, y0, y1, 1.27, {vidrio: VID, marco: NEG, grosor: 0.05, saliente: 0.05, nx: 2});
      // pale blind behind the upper part of the first-floor glass
      if (i === 0) pano('frente', m + 0.08, b - 0.08, y1 - 0.55, y1 - 0.06, 1.255, 'vidrio', 0x8b8782);
    }
  }

  // ---------- Projecting central bay with chamfered returns ----------
  function prisma(xa, xb, xc, xd, zf, y0, y1, mat, col, tapas) {
    const P = [[xa, ZW], [xb, zf], [xc, zf], [xd, ZW]];
    for (let i = 0; i < 3; i++) {
      const p = P[i], q = P[i + 1];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    }
    if (tapas) {
      cuad([xa, y1, ZW], [xb, y1, zf], [xc, y1, zf], [xd, y1, ZW], 'liso', W);
      cuad([xa, y0, ZW], [xb, y0, zf], [xc, y0, zf], [xd, y0, ZW], 'liso', SOF);
    }
  }
  // continuous inner glass body
  prisma(3.8, 4.4, 13.7, 14.3, 0.2, 3.8, 13.8, 'vidrio', VID, false);
  // white bands
  prisma(3.7, 4.3, 13.8, 14.4, 0.1, 3.0, 3.9, 'liso', W, true);
  for (let i = 0; i < 3; i++)
    prisma(3.7, 4.3, 13.8, 14.4, 0.1, NIV[i] + HV, NIV[i + 1], 'liso', W, true);
  // roof slab, overhanging a little further at the sides
  prisma(3.3, 4.2, 13.9, 14.8, 0.1, 13.7, 14.6, 'liso', W, true);
  caja(3.3, 14.8, 14.3, 14.6, ZW, ZB, 'liso', W);
  caja(4.2, 13.9, 14.6, 14.66, 0.1, 0.2, 'metal', 0x55585c);

  // ribbon window joinery: wide panes alternating with narrow vents
  const cortes = [0.177, 0.318, 0.358, 0.504, 0.654, 0.697, 0.836];
  const gx = t => 4.4 + t * 9.3;
  for (let i = 0; i < 4; i++) {
    const y0 = NIV[i], y1 = y0 + HV;
    caja(4.4, 13.7, y0, y0 + 0.05, 0.14, 0.2, 'metal', NEG);
    caja(4.4, 13.7, y1 - 0.05, y1, 0.14, 0.2, 'metal', NEG);
    cortes.forEach((t, k) => {
      const g = (k === 0 || k === 3 || k === 6) ? 0.015 : 0.035;
      caja(gx(t) - g, gx(t) + g, y0, y1, 0.14, 0.2, 'metal', NEG);
    });
    caja(4.36, 4.43, y0, y1, 0.15, 0.24, 'metal', NEG);
    caja(13.67, 13.74, y0, y1, 0.15, 0.24, 'metal', NEG);
    // tone changes: blinds and vents
    const tono = (a, b, c) => pano('frente', gx(a) + 0.04, gx(b) - 0.04, y0 + 0.06, y1 - 0.06, 0.18, 'vidrio', c);
    if (i === 0) {
      tono(0, 0.177, 0x858079);
      tono(0.177, 0.318, 0x77736e);
      tono(0.504, 0.654, 0x3d3031);
      tono(0.697, 0.836, 0x3f3233);
      tono(0.836, 1, 0x44383a);
    } else if (i === 2) {
      tono(0.177, 0.318, 0x827b74);
      tono(0.318, 0.358, 0xa3adb2);
      tono(0.358, 0.504, 0x827b74);
      tono(0.654, 0.697, 0x98a2a8);
    } else if (i === 3) {
      tono(0, 0.318, 0x716e6e);
      tono(0.318, 0.358, 0x3a3b42);
    }
    // mullions on the oblique returns
    for (const t of [0.04, 0.5, 0.93]) {
      const xA = 3.8 + 0.6 * t - 0.025, zA = 1.1 - 0.9 * t - 0.017;
      const xB = xA + 0.04, zB = zA - 0.06;
      cuad([xA, y0, zA], [xB, y0, zB], [xB, y1, zB], [xA, y1, zA], 'metal', NEG);
      cuad([18.1 - xA, y0, zA], [18.1 - xB, y0, zB], [18.1 - xB, y1, zB], [18.1 - xA, y1, zA], 'metal', NEG);
    }
  }
  // floodlight on the lower band
  caja(4.65, 4.95, 3.5, 3.68, -0.06, 0.1, 'metal', 0x2a2b2b);
  pano('frente', 4.68, 4.92, 3.53, 3.65, -0.07, 'liso', 0xb9bfae);

  // ---------- Ground floor ----------
  function persiana(a, b, y0, y1) {
    ventana('frente', a, b, y0, y1, ZW, {vidrio: 0x5b534e, marco: NEG, grosor: 0.06});
    const n = 9, h = (y1 - y0 - 0.16) / n;
    for (let k = 0; k < n; k++)
      pano('frente', a + 0.08, b - 0.08, y0 + 0.08 + k * h, y0 + 0.08 + (k + 0.55) * h, ZW - 0.045, 'liso', 0x9b928a);
  }
  function rejas(a, b, y0, y1, n) {
    ventana('frente', a, b, y0, y1, ZW, {vidrio: 0x23252b, marco: NEG, grosor: 0.06});
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      pano('frente', x - 0.012, x + 0.012, y0, y1, ZW - 0.05, 'metal', 0x0f1012);
    }
    for (let k = 1; k < 4; k++) {
      const y = y0 + (y1 - y0) * k / 4;
      pano('frente', a, b, y - 0.012, y + 0.012, ZW - 0.05, 'metal', 0x0f1012);
    }
  }
  const G0 = 0.85, G1 = 2.8;
  rejas(0.4, 1.2, G0, G1, 6);
  persiana(1.2, 2.7, G0, G1);
  ventana('frente', 2.7, 3.55, G0, G1, ZW, {vidrio: 0x23252b, marco: NEG, grosor: 0.06});
  rejas(3.55, 4.0, G0, G1, 4);
  persiana(4.0, 5.7, G0, G1);
  // right-hand window
  ventana('frente', 12.7, 14.2, G0, G1, ZW, {vidrio: VOSC, marco: NEG, grosor: 0.06, nx: 2});
  ventana('frente', 14.2, 17.4, G0, G1, ZW, {vidrio: 0x40383a, marco: NEG, grosor: 0.06, nx: 2});

  // entrance: dark slatted gate, with steps
  caja(7.0, 10.6, 0, 0.15, 0.45, ZW, 'concreto', 0x4a4b4e);
  caja(7.0, 10.6, 0.15, 0.3, 0.78, ZW, 'concreto', 0x4a4b4e);
  pano('frente', 7.2, 10.4, 0.3, 2.95, ZW - 0.02, 'vidrio', 0x17181d);
  for (const x of [7.2, 8.35, 9.35, 10.33])
    caja(x, x + 0.07, 0.3, 2.95, ZW - 0.1, ZW, 'metal', 0x131417);
  caja(7.2, 10.4, 2.88, 2.95, ZW - 0.1, ZW, 'metal', 0x131417);
  for (let k = 0; k < 17; k++) {
    const y = 0.36 + k * 0.15;
    caja(7.27, 10.33, y, y + 0.05, ZW - 0.07, ZW, 'metal', 0x202127);
  }
  caja(9.2, 9.25, 1.1, 1.6, ZW - 0.14, ZW - 0.05, 'metal', 0x8a8c90);

  // lettering on the white wall
  aviso('frente', 5.9, 6.5, 2.2, 2.65, ZW - 0.02, 'Los', {fondo: W, tinta: 0x17171a});
  aviso('frente', 5.9, 7.1, 1.65, 2.15, ZW - 0.02, 'Cristales', {fondo: W, tinta: 0x17171a});
  aviso('frente', 11.1, 11.65, 2.2, 2.42, ZW - 0.02, '134-18', {fondo: W, tinta: 0x17171a});

  // ---------- Light wells ----------
  const PISOS = [1.2, 3.9, 6.6, 9.3, 12.0];
  for (const y of PISOS) {
    for (const [c, p] of [['izq', 4.9], ['der', 13.4]]) {
      ventana(c, 10.8, 12.3, y, y + 1.4, p, {vidrio: VID, marco: NEG, nx: 2});
      ventana(c, 12.9, 14.4, y, y + 1.4, p, {vidrio: VID, marco: NEG, nx: 2});
    }
    for (const [a, b] of [[1.2, 3.6], [14.5, 16.8]]) {
      ventana('fondo', a, b, y, y + 1.4, 10.2, {vidrio: VID, marco: NEG, nx: 2});
      ventana('frente', a, b, y, y + 1.4, 15, {vidrio: VID, marco: NEG, nx: 2});
    }
  }

  // ---------- Back facade (inferred) ----------
  for (const y of PISOS) {
    ventana('fondo', 0.9, 5.3, y, y + 1.5, 22.2 - 0.07, {vidrio: VID, marco: NEG, nx: 4, saliente: 0.05});
    ventana('fondo', 12.6, 17.0, y, y + 1.5, 22.2 - 0.07, {vidrio: VID, marco: NEG, nx: 4, saliente: 0.05});
    pano('fondo', 0.97, 5.23, y + 0.07, y + 1.43, 22.2, 'vidrio', VID);
    pano('fondo', 12.67, 16.93, y + 0.07, y + 1.43, 22.2, 'vidrio', VID);
    pano('fondo', 7.6, 8.8, y, y + 1.3, 22.2, 'vidrio', VOSC);
    pano('fondo', 9.1, 10.3, y, y + 1.3, 22.2, 'vidrio', VOSC);
  }

  // ---------- Roof ----------
  techo(0.2, 17.6, ZB, 10, 13.92, 'concreto', ROOF);
  techo(5.1, 13.2, 10, 15.2, 13.92, 'concreto', ROOF);
  techo(0.2, 17.7, 15.2, 22, 13.92, 'concreto', ROOF);
  const pret = (a, b, c, d) => caja(a, b, 13.9, 14.3, c, d, 'liso', W);
  pret(0, 0.2, ZB, 10.2);
  pret(17.6, R, ZB, 10.2);
  pret(0.2, 4.9, 10, 10.2);
  pret(13.4, 17.6, 10, 10.2);
  pret(4.9, 5.1, 10, 15.2);
  pret(13.2, 13.4, 10, 15.2);
  pret(0.2, 4.9, 15, 15.2);
  pret(13.4, 17.7, 15, 15.2);
  pret(0, 0.2, 15, 22.2);
  pret(17.7, 17.9, 15, 22.2);
  pret(0.2, 17.7, 22, 22.2);
  // thin dark flashing on the front wings
  caja(0, 3.3, 14.3, 14.35, ZW, ZB, 'metal', 0x55585c);
  caja(14.8, R, 14.3, 14.35, ZW, ZB, 'metal', 0x55585c);

  // stair and lift housing
  caja(7.0, 11.0, 13.9, 16.25, 10.6, 14.6, 'liso', W2);
  caja(6.9, 11.1, 16.25, 16.4, 10.5, 14.7, 'concreto', 0xa5a6a5);
  pano('frente', 7.5, 8.4, 13.95, 15.95, 10.58, 'metal', 0x4a4d52);
  ventana('frente', 9.0, 10.5, 14.9, 15.7, 10.6, {vidrio: VID, marco: NEG, nx: 2});
  // skylights
  caja(3.0, 4.6, 13.9, 14.2, 5.0, 6.6, 'metal', 0x8f9396);
  techo(3.1, 4.5, 5.1, 6.5, 14.22, 'vidrio', 0x7d8a93);
  caja(13.2, 14.8, 13.9, 14.2, 5.0, 6.6, 'metal', 0x8f9396);
  techo(13.3, 14.7, 5.1, 6.5, 14.22, 'vidrio', 0x7d8a93);
}
