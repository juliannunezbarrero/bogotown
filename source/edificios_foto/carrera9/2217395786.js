export const medidas = { ancho: 6.8, fondo: 24.4, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5775a, BR2 = 0xa96d52, GRIS = 0x85867a, FASCIA = 0x9a9c92;
  const NEGRO = 0x1d1f21, MARCO = 0xc9cbc6, VID = 0x8f9a9c, CUBIERTA = 0x8b8a84;
  const XL = 0.2, XR = 5.4, XB = 6.7, ZF = 0.25, ZB = 24.3, XP = 4.6;
  const YL = 7.8, YR = 9.3;

  // ---- main massing: long body plus three bays on the right side ----
  caja(XL, XR, 0, YL, ZF, ZB, 'ladrillo', BR);
  caja(XP, XR, YL, YR, ZF, ZB, 'ladrillo', BR);
  const bahias = [[ZF, 3.8], [8.9, 15.8], [20.8, ZB]];
  for (const [a, b] of bahias) {
    caja(XR, XB, 0, YR, a, b, 'ladrillo', BR);
    caja(XR, XB, YR, YR + 0.06, a, b, 'concreto', FASCIA);
  }
  caja(XP, XR, YR, YR + 0.06, ZF, ZB, 'concreto', CUBIERTA);

  // sloping roof, rising from left to right
  cuad([XL, YL + 0.02, ZF], [XP, YR + 0.05, ZF], [XP, YR + 0.05, ZB], [XL, YL + 0.02, ZB], 'concreto', CUBIERTA);
  // back gable
  cuad([XL, YL, ZB], [XP, YL, ZB], [XP, YR + 0.05, ZB], [XL, YL + 0.02, ZB], 'ladrillo', BR);

  // ---- front brick wall with the recessed vertical strip ----
  const S0 = 3.8, S1 = 5.45, YT = 8.0, YP = 9.5, X0 = 0.1, ZW = 0.32;
  caja(X0, S0, 0, YT, 0, ZW - 0.07, 'ladrillo', BR);
  caja(S1, XB, 0, YT, 0, ZW - 0.07, 'ladrillo', BR);
  // sloping parapet above y = 8
  for (const z of [0, ZW]) {
    cuad([X0, YT, z], [XP, YT, z], [XP, YP, z], [X0, YT + 0.02, z], 'ladrillo', BR);
  }
  cuad([X0, YT + 0.02, 0], [XP, YP, 0], [XP, YP, ZW], [X0, YT + 0.02, ZW], 'ladrillo', BR2);
  caja(XP, XB, YT, YP, 0, ZW, 'ladrillo', BR);
  // underside of the strip head
  cuad([S0, YT, 0], [S1, YT, 0], [S1, YT, ZF], [S0, YT, ZF], 'concreto', GRIS);
  // left return of the front wall
  caja(X0, XL, 0, YT, ZF, 1.3, 'ladrillo', BR);

  // grey-green panel and windows in the strip
  caja(S0, S1, 0, 5.75, 0.12, ZF, 'liso', GRIS);
  caja(S0, S1, 7.86, YT, 0.03, ZF, 'concreto', GRIS);
  ventana('frente', S0 + 0.03, S1 - 0.03, 5.78, 7.86, 0.2, {vidrio: 0xa3aaa0, marco: 0x74776f, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', S0 + 0.1, S1 - 0.1, 0.25, 2.4, 0.12, {vidrio: VID, marco: 0x74776f, nx: 2, ny: 1});

  // shallow balcony with black horizontal bars
  const b0 = S0 - 0.12, b1 = S1 + 0.12, bz = -0.42;
  caja(b0, b1, 5.62, 5.74, bz, 0.15, 'metal', NEGRO);
  for (let i = 0; i < 4; i++) {
    const y = 5.92 + i * 0.2;
    const h = i === 3 ? 0.05 : 0.025;
    caja(b0, b1, y, y + h, bz, bz + 0.035, 'metal', NEGRO);
    caja(b0, b0 + 0.03, y, y + h, bz, 0.02, 'metal', NEGRO);
    caja(b1 - 0.03, b1, y, y + h, bz, 0.02, 'metal', NEGRO);
  }
  for (const x of [b0, b0 + 0.5, b1 - 0.62, b1 - 0.04]) {
    caja(x, x + 0.04, 5.7, 6.57, bz, bz + 0.04, 'metal', NEGRO);
  }
  for (const x of [b0 + 0.42, b1 - 0.62]) {
    caja(x, x + 0.2, 5.7, 6.52, bz + 0.01, bz + 0.05, 'metal', NEGRO);
  }

  // ---- right side: windows by storey ----
  const pisos = [[0.9, 2.4], [3.55, 5.1], [6.2, 7.75]];
  const op = {vidrio: VID, marco: MARCO, nx: 2, ny: 1};
  const vent = (cara, a, b, y0, y1, p, o) => {
    ventana(cara, a, b, y0, y1, p, o || op);
    // concrete sill
    const q = 0.07;
    if (cara === 'der') caja(p - 0.02, p + q, y0 - 0.09, y0, a - 0.04, b + 0.04, 'concreto', FASCIA);
    if (cara === 'izq') caja(p - q, p + 0.02, y0 - 0.09, y0, a - 0.04, b + 0.04, 'concreto', FASCIA);
    if (cara === 'fondo') caja(a - 0.04, b + 0.04, y0 - 0.09, y0, p - 0.02, p + q, 'concreto', FASCIA);
  };

  // front bay: blank at the top storey, wide windows below
  vent('der', 0.95, 2.95, pisos[1][0], pisos[1][1], XB);
  vent('der', 0.95, 2.95, pisos[0][0], pisos[0][1], XB);

  // middle bay: three regular columns
  for (const [y0, y1] of pisos) {
    vent('der', 9.3, 10.5, y0, y1, XB);
    vent('der', 11.6, 13.0, y0, y1, XB);
    vent('der', 14.1, 15.4, y0, y1, XB);
  }

  // rear bay: narrow windows
  for (const [y0, y1] of pisos) {
    vent('der', 21.2, 22.0, y0, y1, XB, {vidrio: VID, marco: MARCO});
  }
  vent('der', 22.8, 23.7, pisos[1][0], pisos[1][1], XB, {vidrio: VID, marco: MARCO});

  // recessed courts between the bays
  for (const [a, b] of [[4.2, 7.8], [16.2, 19.7]]) {
    ventana('der', a, b, 6.0, 8.2, XR, {vidrio: 0x6e6154, marco: 0x5d5148, nx: 3, ny: 1});
    ventana('der', a, b, 3.4, 5.2, XR, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('der', a, a + 2.1, 0.1, 2.4, XR, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    // entrance door
    caja(XR, XR + 0.06, 0, 2.3, b - 1.05, b - 0.1, 'liso', 0x5b4636);
    // slim canopy
    caja(XR, XR + 0.8, 2.55, 2.67, a - 0.1, b, 'concreto', FASCIA);
  }

  // ---- brick chimneys rising beside the recesses ----
  for (const [a, b] of [[8.15, 8.9], [20.05, 20.8]]) {
    caja(XR, 6.45, 0, 10.2, a, b, 'ladrillo', BR2);
    caja(XR + 0.12, 6.33, 10.2, 10.32, a + 0.12, b - 0.12, 'liso', 0x4a403a);
    caja(XR, 6.45, 10.32, 10.4, a, b, 'concreto', FASCIA);
  }

  // ---- left side: grey eaves band and paired windows ----
  caja(0.13, XL + 0.1, 7.35, YL + 0.03, 1.3, ZB, 'concreto', FASCIA);
  const izq = [[2.6, 3.8], [5.2, 7.0], [9.6, 11.0], [12.6, 14.2], [16.6, 18.2], [20.8, 22.4]];
  for (const [y0, y1] of [[0.9, 2.4], [3.55, 5.05], [5.75, 7.25]]) {
    for (const [a, b] of izq) vent('izq', a, b, y0, y1, XL);
  }

  // ---- back facade ----
  for (const [y0, y1] of pisos) {
    vent('fondo', 0.9, 2.5, y0, Math.min(y1, 7.6), ZB);
    vent('fondo', 4.0, 5.8, y0, Math.min(y1, 7.6), ZB);
  }
  caja(2.8, 3.7, 0, 2.2, ZB - 0.05, ZB + 0.05, 'liso', 0x5b4636);
}
