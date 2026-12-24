export const medidas = { ancho: 15.6, fondo: 34.4, alto: 30.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa38c73, LAD2 = 0x94806a, CON = 0xc3bfb5, CON2 = 0xa9a59c;
  const VID = 0x5f7078, VOSC = 0x2b3336, MAR = 0x33353a, NEG = 0x23262c;
  const GLASS = 0xb4cbd0, GRAVA = 0x8d8a84;
  const X0 = 0.1, XT = 11.6, XR = 10.3, ZB = 34.2;
  const Y1 = 3.4, HP = 3.1, N = 8;
  const YT = Y1 + HP * N;          // main roof
  const YP = YT + 1;               // main parapet
  const YR = Y1 + HP * (N - 1);    // rear wing roof, one storey lower
  const fy = k => Y1 + HP * k;
  const V = { vidrio: VID, marco: MAR };

  // Underside of a slab (boxes have no bottom face)
  const bajo = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  const losa = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    bajo(x0, x1, z0, z1, y0, mat, col);
  };

  // ---------- GROUND FLOOR (set back under the tower) ----------
  caja(X0, XT, 0, Y1, 1.3, ZB, 'ladrillo', LAD2);
  bajo(X0, XT, 0, 1.3, Y1, 'concreto', CON2);
  ventana('frente', 3.4, 6.4, 0.1, 2.9, 1.3, { vidrio: VOSC, marco: MAR, nx: 3 });
  ventana('frente', 7.2, 8.3, 0.1, 2.9, 1.3, { vidrio: VOSC, marco: MAR });

  // ---------- MAIN TOWER ----------
  caja(X0, XR, Y1, YT, 2.2, 20, 'ladrillo', LAD);
  caja(4.7, 6.0, Y1, YT, 0, 2.2, 'ladrillo', LAD);
  caja(6.0, 9.6, Y1, YT, 0.25, 2.2, 'ladrillo', LAD);
  caja(9.6, XT, Y1, YT, 0, 2.2, 'ladrillo', LAD);
  caja(XR, XT, Y1, YT, 2.2, 6, 'ladrillo', LAD);
  caja(XR, XT, Y1, YT, 8.2, 20, 'ladrillo', LAD);

  // Main window column
  caja(6.0, 9.6, Y1, Y1 + 0.45, 0, 0.25, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const y0 = fy(k) + 0.45, y1 = fy(k) + 2.85;
    ventana('frente', 6.0, 6.68, y0 + 0.5, y1, 0.25, V);
    ventana('frente', 6.0, 6.68, y0, y0 + 0.5, 0.25, V);
    ventana('frente', 6.68, 8.92, y0, y1, 0.25, V);
    ventana('frente', 8.92, 9.6, y0 + 0.5, y1, 0.25, V);
    ventana('frente', 8.92, 9.6, y0, y0 + 0.5, 0.25, V);
    if (k < N - 1) losa(6.0, 9.6, y1, y1 + 0.7, -0.03, 0.25, 'concreto', CON);
    else losa(6.0, 9.6, y1, YT, 0, 0.25, 'ladrillo', LAD);
  }

  // Front balconies on the left
  for (let k = 0; k < N; k++) {
    const y = fy(k);
    losa(0, 4.7, y - 0.2, y + 0.06, -0.1, 2.2, 'concreto', CON2);
    caja(0, 4.7, y + 0.06, y + 0.45, -0.1, 0.05, 'concreto', CON);
    caja(0, 0.15, y + 0.06, y + 0.45, 0.05, 2.2, 'concreto', CON);
    baranda('frente', 0.05, 4.68, y + 0.45, -0.03, { alto: 0.65, color: 0x9aa3a5, vidrio: GLASS });
    baranda('izq', 0.05, 2.2, y + 0.45, 0.08, { alto: 0.65, color: 0x9aa3a5, vidrio: GLASS });
    ventana('frente', 0.3, 1.3, y + 0.1, y + 2.6, 2.2, V);
    ventana('frente', 2.7, 4.6, y + 0.1, y + 2.6, 2.2, { vidrio: VID, marco: MAR, nx: 2 });
    if (k === 0 || k === 2) {
      caja(0.2, 4.6, y + 0.06, y + 0.62, 0.05, 0.4, 'concreto', CON2);
      caja(0.3, 4.5, y + 0.62, y + 0.95, 0.1, 0.35, 'liso', 0x46562f);
    }
  }
  losa(0, 4.7, YT - 0.2, YT + 0.15, -0.1, 2.2, 'concreto', CON);

  // Main roof and parapets
  techo(X0, XR, 2.2, 20, YT + 0.02, 'concreto', GRAVA);
  techo(4.7, XT, 0.02, 2.2, YT + 0.02, 'concreto', GRAVA);
  techo(XR, XT, 2.2, 6, YT + 0.02, 'concreto', GRAVA);
  techo(XR, XT, 8.2, 20, YT + 0.02, 'concreto', GRAVA);
  caja(4.7, XT, YT, YP, 0, 0.25, 'ladrillo', LAD);
  caja(4.7, 4.95, YT, YP, 0.25, 2.45, 'ladrillo', LAD);
  caja(X0, 4.7, YT, YP, 2.2, 2.45, 'ladrillo', LAD);
  caja(X0, X0 + 0.25, YT, YP, 2.45, 20, 'ladrillo', LAD);
  caja(XT - 0.25, XT, YT, YP, 0.25, 6, 'ladrillo', LAD);
  caja(XT - 0.25, XT, YT, YP, 8.2, 20, 'ladrillo', LAD);
  caja(XR - 0.25, XR, YT, YP, 5.75, 8.45, 'ladrillo', LAD);
  caja(XR, XT - 0.25, YT, YP, 5.75, 6, 'ladrillo', LAD);
  caja(XR, XT - 0.25, YT, YP, 8.2, 8.45, 'ladrillo', LAD);
  caja(X0 + 0.25, XT - 0.25, YT, YP, 19.75, 20, 'ladrillo', LAD);

  // Dark steel pergola above the side recess
  losa(XR - 0.2, XR - 0.08, YP, YP + 0.16, 5.6, 8.6, 'metal', NEG);
  losa(XT - 0.1, XT + 0.02, YP, YP + 0.16, 5.6, 8.6, 'metal', NEG);
  for (let i = 0; i < 11; i++) {
    const z = 5.65 + i * 0.28;
    losa(XR - 0.25, XT + 0.3, YP + 0.16, YP + 0.26, z, z + 0.08, 'metal', NEG);
  }

  // Lift and stair housing
  caja(3.2, 8.2, YT, YT + 2.45, 12.5, 17.5, 'ladrillo', LAD2);
  caja(3.1, 8.3, YT + 2.45, YT + 2.6, 12.4, 17.6, 'concreto', CON2);
  ventana('frente', 5.2, 6.2, YT + 0.1, YT + 2.1, 12.5, { vidrio: VOSC, marco: MAR });

  // ---------- RIGHT SIDE OF THE TOWER ----------
  for (let k = 0; k < N; k++) {
    const y = fy(k);
    ventana('der', 6.25, 7.95, y + 0.1, y + 2.6, XR, { vidrio: VID, marco: MAR, nx: 2 });
    if (k > 0) {
      losa(XR, XT, y - 0.2, y + 0.06, 6, 8.2, 'concreto', CON2);
      caja(XT - 0.12, XT, y + 0.06, y + 0.4, 6, 8.2, 'concreto', CON);
      baranda('der', 6.03, 8.17, y + 0.4, XT - 0.06, { alto: 0.65, color: 0x9aa3a5, vidrio: GLASS });
    }
    ventana('der', 9.0, 10.9, y + 0.7, y + 2.5, XT, V);
    ventana('der', 12.0, 12.7, y + 0.7, y + 2.5, XT, V);
    ventana('der', 14.2, 16.1, y + 0.7, y + 2.5, XT, V);
    ventana('der', 17.4, 18.1, y + 0.7, y + 2.5, XT, V);
  }

  // ---------- REAR WING ----------
  const XW = 12.4;
  caja(X0, XR, Y1, YR, 20, 22.6, 'ladrillo', LAD);
  caja(X0, XW, Y1, YR, 22.6, ZB, 'ladrillo', LAD);
  techo(X0, XR, 20, 22.6, YR + 0.02, 'concreto', GRAVA);
  techo(X0, XW, 22.6, ZB, YR + 0.02, 'concreto', GRAVA);
  caja(X0, X0 + 0.25, YR, YR + 0.9, 20, ZB, 'ladrillo', LAD);
  caja(XW - 0.25, XW, YR, YR + 0.9, 22.6, ZB, 'ladrillo', LAD);
  caja(X0 + 0.25, XW - 0.25, YR, YR + 0.9, ZB - 0.25, ZB, 'ladrillo', LAD);
  caja(XR - 0.25, XW - 0.25, YR, YR + 0.9, 22.6, 22.85, 'ladrillo', LAD);
  caja(XR - 0.25, XR, YR, YR + 0.9, 20, 22.6, 'ladrillo', LAD);
  ventana('fondo', 2, 4.4, YR + 0.1, YR + 2.4, 20, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('fondo', 6.5, 8.9, YR + 0.1, YR + 2.4, 20, { vidrio: VID, marco: MAR, nx: 2 });
  for (let k = 0; k < N - 1; k++) {
    const y = fy(k);
    ventana('der', 20.4, 22.2, y + 0.1, y + 2.6, XR, { vidrio: VID, marco: MAR, nx: 2 });
    if (k > 0) {
      losa(XR, XT, y - 0.2, y + 0.06, 20, 22.6, 'concreto', CON2);
      caja(XT - 0.12, XT, y + 0.06, y + 0.4, 20, 22.6, 'concreto', CON);
      baranda('der', 20.03, 22.57, y + 0.4, XT - 0.06, { alto: 0.65, color: 0x9aa3a5, vidrio: GLASS });
      if (k % 2 === 0) caja(XT - 0.45, XT - 0.12, y + 0.06, y + 0.9, 20.2, 22.4, 'liso', 0x46562f);
    }
    for (const z of [24.2, 26.4, 28.9, 31.5])
      ventana('der', z, z + 0.8, y + 0.5, y + 2.6, XW, V);
    // Back facade
    ventana('fondo', 1.2, 3.6, y + 0.6, y + 2.5, ZB, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 5.0, 7.4, y + 0.6, y + 2.5, ZB, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 9.0, 11.2, y + 0.6, y + 2.5, ZB, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ---------- LEFT SIDE ----------
  for (let k = 0; k < N; k++) {
    const y = fy(k);
    for (const [a, w] of [[4.2, 1.9], [8.0, 0.8], [10.6, 1.9], [14.4, 0.8], [16.8, 1.9]])
      ventana('izq', a, a + w, y + 0.7, y + 2.5, X0, V);
    if (k < N - 1)
      for (const [a, w] of [[22.4, 1.9], [26.4, 0.8], [29.6, 1.9]])
        ventana('izq', a, a + w, y + 0.7, y + 2.5, X0, V);
  }

  // ---------- LOW SIDE VOLUME: garage entrance and first-floor terrace ----------
  const ZL = 2.5, XM = 15.6;
  caja(XT, XM, 0, Y1, 4.2, ZB, 'ladrillo', LAD);
  caja(XT, 12.1, 0, Y1, ZL, 4.2, 'ladrillo', LAD);
  caja(14.6, XM, 0, Y1, ZL, 4.2, 'ladrillo', LAD);
  losa(12.1, 14.6, 2.5, Y1, ZL, 4.2, 'ladrillo', LAD);
  pano('frente', 12.1, 14.6, 0, 2.5, 4.17, 'metal', NEG);
  ventana('frente', 12.15, 14.55, 1.75, 2.45, 4.16, { vidrio: VOSC, marco: MAR, nx: 4 });
  techo(XT, XM, ZL + 0.25, ZB, Y1 + 0.02, 'concreto', GRAVA);
  caja(XT, XM, Y1, 3.8, ZL, ZL + 0.25, 'ladrillo', LAD);
  caja(15.1, XM, 3.8, 6.0, ZL, ZL + 0.4, 'ladrillo', LAD);
  caja(XM - 0.25, XM, Y1, 5.2, ZL + 0.4, ZB, 'ladrillo', LAD);
  caja(XW, XM - 0.25, Y1, 5.2, ZB - 0.25, ZB, 'ladrillo', LAD);

  // Dark vertical slatted screen
  caja(XT, 15.1, 3.8, 5.95, ZL + 0.1, ZL + 0.16, 'metal', 0x1c1f25);
  for (let i = 0; i < 22; i++) {
    const x = XT + 0.03 + i * 0.158;
    caja(x, x + 0.08, 3.8, 6.0, ZL + 0.02, ZL + 0.1, 'metal', 0x30343d);
  }
  // Terrace planting showing above the screen
  caja(XT + 0.1, 15.0, Y1, 4.1, ZL + 0.3, ZL + 0.8, 'concreto', CON2);
  caja(XT + 0.3, 14.8, 4.1, 6.25, ZL + 0.35, ZL + 0.75, 'liso', 0x46562f);
}
