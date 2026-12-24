export const medidas = { ancho: 17.0, fondo: 30.3, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9704d, BR2 = 0x9c6545, CON = 0xb9b7b0, GL = 0x59666b, GL2 = 0x7f9094, MAR = 0x2e2e30;
  const AZ = 0x27408c, SOF = 0xd6d4cd, COL = 0xc9cac8, GRIS = 0x77776f, ROOF = 0x8a8780;
  const YB = 5.0, YR = 19.2, YP = 19.7, H = 2.75, W0 = 6.05, WH = 1.55, ZB = 28.5;
  const op = { vidrio: GL, marco: MAR, grosor: 0.06 };
  const withN = (nx, ny, vidrio) => ({ vidrio: vidrio || GL, marco: MAR, grosor: 0.06, nx: nx, ny: ny });

  // ---------- Main volumes ----------
  caja(0, 7.4, 0, YB, 1.3, ZB, 'ladrillo', BR);
  caja(7.4, 11.3, 0, YB, 4.2, ZB, 'ladrillo', BR);
  caja(0, 1.1, 0, YB, 0, 1.3, 'ladrillo', BR);
  caja(0, 7.8, YB, YR, 0, ZB, 'ladrillo', BR);
  caja(7.8, 11.9, YB, YR, 2.15, ZB, 'ladrillo', BR);

  // Chamfered corner: A-B oblique, B-C brick pier
  const A = [7.8, 0], B = [10.2, 1.95], C = [11.9, 2.15];
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L;
  const pt = (s, d, y) => [A[0] + ux * s + uz * d, y, A[1] + uz * s - ux * d];
  const och = (s0, s1, y0, y1, d, m, c) =>
    cuad(pt(s0, d, y0), pt(s1, d, y0), pt(s1, d, y1), pt(s0, d, y1), m, c);
  och(0, L, YB, YP, 0, 'ladrillo', BR);
  cuad([B[0], YB, B[1]], [C[0], YB, C[1]], [C[0], YP, C[1]], [B[0], YP, B[1]], 'ladrillo', BR);
  const cuna = (y, m, c) => {
    cuad([7.8, y, 0], [10.2, y, 1.95], [10.2, y, 2.15], [7.8, y, 2.15], m, c);
    cuad([10.2, y, 1.95], [11.05, y, 2.05], [11.9, y, 2.15], [10.2, y, 2.15], m, c);
  };
  cuna(YR, 'concreto', ROOF);
  cuna(YB - 0.01, 'liso', SOF);

  // Soffits over the recessed ground floor
  const sof = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);
  sof(1.1, 7.8, 0, 1.3, YB - 0.01, 'liso', SOF);
  sof(7.4, 11.9, 2.15, 4.2, YB - 0.01, 'liso', SOF);
  sof(7.4, 7.8, 1.3, 2.15, YB - 0.01, 'liso', SOF);
  sof(11.3, 11.9, 4.2, 22, YB - 0.01, 'ladrillo', BR2);

  // ---------- Taller side tower with vertical slots ----------
  const TX = 13.9, TY = 21.6;
  caja(11.9, TX, 4.6, YR, 8.6, 13, 'ladrillo', BR);
  caja(11.9, TX, 2.2, YR, 13, 19, 'ladrillo', BR);
  caja(8.5, TX, YR, TY, 8.6, 19, 'ladrillo', BR);
  sof(11.9, TX, 8.6, 13, 4.6, 'ladrillo', BR2);
  sof(11.9, TX, 13, 19, 2.2, 'ladrillo', BR2);
  caja(11.3, 11.9, 2.2, YB, 13, 19, 'ladrillo', BR);
  sof(11.3, 11.9, 13, 19, 2.2, 'ladrillo', BR2);
  cuad([11.3, 4.6, 8.6], [11.9, 4.6, 8.6], [11.9, YB, 8.6], [11.3, YB, 8.6], 'ladrillo', BR);
  sof(11.3, 11.9, 8.6, 13, 4.6, 'ladrillo', BR2);
  techo(8.7, TX - 0.2, 8.8, 18.8, TY + 0.02, 'concreto', ROOF);
  [10.0, 11.9, 13.8, 15.7].forEach((z, k) => {
    pano('der', z, z + 0.32, 6.0, 20.6, TX + 0.02, 'liso', 0xe2dfd8);
    for (let f = 0; f < 5; f++) {
      const y = W0 + f * H + (k % 2) * 0.35;
      ventana('der', z - 0.02, z + 0.34, y, y + 1.35, TX + 0.03,
        { vidrio: 0x3b4448, marco: MAR, grosor: 0.04, saliente: 0.03 });
    }
  });
  pano('der', 17.3, 17.75, 3, 21, TX + 0.02, 'liso', 0x4b3b33);
  caja(TX, TX + 0.12, 2.4, 22.4, 18.5, 18.62, 'metal', 0x6d6a66);

  // ---------- Rear side volume and low annex ----------
  caja(11.3, 15, 0, 18.6, 22, ZB, 'ladrillo', BR);
  techo(11.95, 14.9, 22.1, ZB - 0.1, 18.62, 'concreto', ROOF);
  baranda('der', 22.1, ZB - 0.1, 18.6, 14.9, { alto: 0.8, color: 0x6d6a66, cada: 0.8 });
  caja(15, 16.8, 0, 4.6, 22, ZB, 'ladrillo', BR2);
  techo(15, 16.8, 22, ZB, 4.62, 'concreto', ROOF);
  baranda('der', 22.1, ZB - 0.1, 4.6, 16.7, { alto: 1.1, color: 0x4a4a4a, cada: 0.5 });
  baranda('frente', 15.05, 16.7, 4.6, 22.1, { alto: 1.1, color: 0x4a4a4a, cada: 0.5 });
  caja(16.5, 16.8, 0, 3, 9.2, 22, 'ladrillo', BR);
  for (let f = 0; f < 5; f++) {
    const y = W0 + f * H;
    ventana('der', 19.8, 21.2, y, y + 1.4, 11.9, withN(2, 1));
    if (f < 4) ventana('der', 24.2, 26.2, y, y + 1.4, 15, withN(2, 1));
  }

  // ---------- Roof and parapets ----------
  techo(0.2, 7.8, 0.2, ZB - 0.2, YR + 0.02, 'concreto', ROOF);
  techo(7.8, 11.7, 2.15, 8.6, YR + 0.02, 'concreto', ROOF);
  techo(7.8, 11.7, 19, ZB - 0.2, YR + 0.02, 'concreto', ROOF);
  caja(4, 7.8, YR, YP, 0, 0.2, 'ladrillo', BR);
  caja(0, 0.2, YR, YP, 0, ZB, 'ladrillo', BR);
  caja(0.2, 11.9, YR, YP, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(11.7, 11.9, YR, YP, 2.15, 8.6, 'ladrillo', BR);
  caja(11.7, 11.9, YR, YP, 19, ZB - 0.2, 'ladrillo', BR);
  cuad(pt(0, 0, YP), pt(L, 0, YP), pt(L, -0.2, YP), pt(0, -0.2, YP), 'ladrillo', BR2);
  cuad([10.2, YP, 1.95], [11.9, YP, 2.15], [11.9, YP, 2.35], [10.2, YP, 2.15], 'ladrillo', BR2);
  och(0, L, YR, YP, -0.2, 'ladrillo', BR2);
  baranda('frente', 4, 7.8, YP, 0.1, { alto: 0.6, color: 0x77797c, cada: 1.2 });
  [0.28, 0.56].forEach(h => och(0, L, YP + h, YP + h + 0.05, -0.1, 'metal', 0x77797c));
  for (let i = 0; i <= 3; i++) {
    const s = i * (L - 0.05) / 3;
    och(s, s + 0.05, YP, YP + 0.6, -0.1, 'metal', 0x77797c);
  }
  baranda('der', 2.3, 8.5, YP, 11.8, { alto: 0.6, color: 0x77797c, cada: 1.2 });

  // ---------- Front strip windows wrapping the chamfer ----------
  for (let f = 0; f < 5; f++) {
    const y0 = W0 + f * H, y1 = y0 + WH;
    if (f < 2) {
      ventana('frente', 0.65, 0.95, y0, y1, 0, op);
      ventana('frente', 0.95, 3.3, y0, y1, 0, withN(2, 1));
      ventana('frente', 3.3, 3.65, y0, y1, 0, op);
      ventana('frente', 3.65, 5.0, y0, y1, 0, op);
      ventana('frente', 5.0, 5.3, y0, y1, 0, op);
      ventana('frente', 5.3, 7.8, y0, y1, 0, withN(2, 1));
    } else {
      ventana('frente', 4.5, 4.8, y0, y1, 0, op);
      ventana('frente', 4.8, 7.8, y0, y1, 0, withN(2, 1));
    }
    // oblique pane plus narrow casement
    och(0, 2.25, y0, y1, 0.03, 'vidrio', GL2);
    och(2.25, 2.85, y0, y1, 0.03, 'vidrio', GL);
    och(0, 2.85, y0, y0 + 0.06, 0.06, 'metal', MAR);
    och(0, 2.85, y1 - 0.06, y1, 0.06, 'metal', MAR);
    [0, 2.2, 2.5, 2.79].forEach(s => och(s, s + 0.06, y0, y1, 0.06, 'metal', MAR));
    // side windows next to the tower
    ventana('der', 6.2, 8.0, y0 + 0.1, y1, 11.9, withN(2, 1));
  }

  // ---------- Concrete-framed bay, top three storeys at left ----------
  const Q0 = 11.0;
  for (let i = 0; i < 4; i++) {
    const y = i === 3 ? 19.2 : Q0 + i * H;
    const y2 = i === 3 ? YP : y + 0.55;
    caja(0, 4, y, y2, -0.35, 0, 'concreto', CON);
    sof(0, 4, -0.35, 0, y, 'concreto', 0x98968f);
    if (i < 3) {
      const top = i === 2 ? 19.2 : Q0 + (i + 1) * H;
      ventana('frente', 0.22, 3.82, y2, y2 + 0.55, 0, withN(3, 1));
      ventana('frente', 0.22, 0.65, y2 + 0.55, top, 0, op);
      ventana('frente', 0.65, 3.35, y2 + 0.55, top, 0, withN(3, 1, i === 0 ? GL2 : GL));
      ventana('frente', 3.35, 3.82, y2 + 0.55, top, 0, op);
    }
  }
  caja(0, 0.22, Q0, YP, -0.25, 0, 'concreto', CON);
  caja(3.82, 4, Q0, YP, -0.2, 0, 'concreto', CON);

  // ---------- Blue sign band ----------
  const S0 = YB, S1 = 5.85;
  caja(0, 7.8, S0, S1, -0.15, 0, 'liso', AZ);
  sof(0, 7.8, -0.15, 0, S0, 'liso', SOF);
  const e0 = pt(L, 0.12, S0), e1 = pt(L, 0.12, S1);
  cuad([7.8, S0, -0.15], e0, e1, [7.8, S1, -0.15], 'liso', AZ);
  cuad([7.8, S1, -0.15], e1, [10.2, S1, 1.95], [7.8, S1, 0], 'liso', AZ);
  cuad([7.8, S0, -0.15], e0, [10.2, S0, 1.95], [7.8, S0, 0], 'liso', SOF);
  cuad(e0, [10.2, S0, 1.95], [10.2, S1, 1.95], e1, 'liso', AZ);
  aviso('frente', 0.95, 2.3, 5.12, 5.74, -0.17, 'LIGA CONTRA EL CÁNCER', { fondo: AZ, tinta: 0xffffff });
  pano('frente', 0.75, 0.81, 5.1, 5.76, -0.17, 'liso', 0xd8343c);
  pano('frente', 0.65, 0.91, 5.5, 5.57, -0.18, 'liso', 0xd8343c);
  aviso('frente', 3.6, 7.2, 5.5, 5.78, -0.17, 'Prevención y Detección oportuna del Cáncer', { fondo: AZ, tinta: 0xffffff });
  [0x8fc6c4, 0xd9675f, 0x6b5fb0, 0x6fb0d8, 0x7dbb78, 0xe0a061, 0x9aa8dc].forEach((c, i) => {
    const x = 3.75 + i * 0.48;
    pano('frente', x, x + 0.34, 5.1, 5.44, -0.17, 'liso', 0xe9ecf2);
    pano('frente', x + 0.06, x + 0.28, 5.16, 5.38, -0.18, 'liso', c);
  });
  // white emblem on the oblique part of the sign
  och(2.45, 2.5, 5.1, 5.76, 0.16, 'liso', 0xe9ecf2);
  och(2.35, 2.6, 5.48, 5.53, 0.17, 'liso', 0xe9ecf2);

  // ---------- Ground floor: tall glazing, portal, columns ----------
  const VB = 0x6d807d, MG = 0x9aa09d;
  ventana('frente', 1.1, 5.1, 0.12, 4.95, 1.3, { vidrio: VB, marco: MG, grosor: 0.05, nx: 3, ny: 2 });
  ventana('frente', 5.1, 7.4, 3.0, 4.95, 1.3, { vidrio: VB, marco: MG, grosor: 0.05, nx: 2 });
  caja(1.1, 5.1, 0, 0.12, 1.15, 1.3, 'concreto', 0x8d8a83);
  caja(5.1, 5.4, 0, 3.0, 0.85, 1.3, 'liso', GRIS);
  caja(7.1, 7.4, 0, 3.0, 0.85, 1.3, 'liso', GRIS);
  caja(5.1, 7.4, 2.72, 3.0, 0.85, 1.3, 'liso', GRIS);
  sof(5.4, 7.1, 0.85, 1.3, 2.71, 'liso', GRIS);
  ventana('frente', 5.4, 7.1, 0.03, 2.72, 1.3, { vidrio: 0x4d5a5b, marco: 0x8a8c88, grosor: 0.06, nx: 2 });
  pano('frente', 6.12, 6.16, 0.9, 1.7, 1.2, 'metal', 0xc8c8c8);
  aviso('frente', 5.15, 7.3, 3.12, 3.42, 1.22, 'Calle 116 # 15 B - 08', { fondo: VB, tinta: 0xffffff });
  pano('frente', 2.5, 4.95, 0.25, 2.35, 1.22, 'liso', 0xe4e8ee);
  aviso('frente', 2.6, 4.0, 1.4, 1.95, 1.2, 'Prevenimos y detectamos a tiempo el cáncer', { fondo: 0xe4e8ee, tinta: 0x2b4a9a });
  pano('frente', 3.75, 4.8, 0.27, 0.85, 1.2, 'liso', 0xc49a86);
  for (let i = 0; i < 4; i++) pano('frente', 2.7 + i * 0.25, 2.88 + i * 0.25, 1.05, 1.23, 1.2, 'liso', 0x5b86c4);

  // Oblique recessed glazing behind the columns
  const gx = t => 7.4 + 3.0 * t, gz = t => 1.3 + 2.9 * t;
  const dg = (t0, t1, y0, y1, d, m, c) => cuad(
    [gx(t0) + d, y0, gz(t0) - d], [gx(t1) + d, y0, gz(t1) - d],
    [gx(t1) + d, y1, gz(t1) - d], [gx(t0) + d, y1, gz(t0) - d], m, c);
  dg(0, 1, 0, YB, 0, 'vidrio', VB);
  dg(0, 1, 0, 0.12, 0.03, 'metal', MG);
  dg(0, 1, 2.72, 2.8, 0.03, 'metal', MG);
  dg(0, 1, 4.88, 4.98, 0.03, 'metal', MG);
  [0, 0.33, 0.66, 0.98].forEach(t => dg(t, t + 0.02, 0, YB, 0.03, 'metal', MG));

  // Round columns
  const columna = (cx, cz, r) => {
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, YB, zb], [xa, YB, za], 'liso', COL);
    }
  };
  columna(7.95, 0.72, 0.36);
  columna(11.3, 2.7, 0.38);

  // Side wall of the ground floor and mezzanine
  ventana('der', 4.9, 6.9, 3.15, 4.6, 11.3, withN(2, 1));
  ventana('der', 4.9, 6.9, 0.9, 2.5, 11.3, withN(2, 1));
  caja(11.3, 11.36, 2.65, 2.95, 4.2, 8.6, 'liso', 0xb98474);
  caja(10.4, 11.3, 2.65, 2.95, 4.14, 4.2, 'liso', 0xb98474);
  // basement parking entrance under the tower
  pano('der', 9.6, 12.8, 0, 2.3, 11.32, 'liso', 0x2a2523);
  for (let i = 0; i < 4; i++) caja(11.3, 11.42, 0, 2.3, 9.9 + i * 0.8, 10.05 + i * 0.8, 'ladrillo', BR2);
  caja(11.3, 11.5, 2.3, 2.5, 9.5, 12.9, 'concreto', 0x9b8f84);

  // ---------- Back facade (inferred) ----------
  const back = (x0, x1, y0, y1) => ventana('fondo', x0, x1, y0, y1, ZB, withN(3, 1));
  for (let f = 0; f < 5; f++) {
    const y = W0 + f * H;
    back(0.9, 3.7, y, y + 1.45);
    back(4.7, 7.5, y, y + 1.45);
    back(8.5, 11.0, y, y + 1.45);
  }
  back(0.9, 3.7, 1.0, 2.6);
  back(4.7, 7.5, 1.0, 2.6);
  pano('fondo', 8.9, 10.1, 0, 2.2, ZB + 0.02, 'metal', 0x55565a);
}
