export const medidas = { ancho: 10.9, fondo: 11.8, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87a56, BR2 = 0xa96c4b, GRIS = 0x8b929e, NEG = 0x24211f;
  const VID = 0x8f9ba3, CON = 0xb39c86, CREMA = 0xb9ab8d, LOSA = 0x8d8a84;
  const ZL = 0.42, ZR = -0.2, ZG = 1.1, XP = 5.9, YB = 2.6, YR = 10.9;

  // ---- ground floor, set back under the upper storeys
  caja(0.04, 4.8, 0, YB, ZG, 11.65, 'ladrillo', BR2);
  caja(4.8, 7.8, 0, YB, ZG, 7.65, 'ladrillo', BR2);
  caja(7.8, 10.78, 0, YB, ZG, 11.45, 'ladrillo', BR2);

  // ---- upper storeys
  caja(0.04, 4.8, YB, YR, ZL, 11.65, 'ladrillo', BR);
  caja(4.8, XP, YB, YR, ZL, 7.65, 'ladrillo', BR);
  caja(XP, 7.8, YB, YR, ZR, 7.65, 'ladrillo', BR);
  caja(7.8, 10.78, YB, YR, ZR, 11.45, 'ladrillo', BR);

  // concrete edge at the bottom of the cantilever
  caja(0.04, XP, YB, 2.88, ZL - 0.04, ZL + 0.1, 'concreto', CON);
  caja(XP, 10.78, YB, 2.76, ZR - 0.04, ZR + 0.1, 'concreto', CON);

  // ---- parapets and roof
  const TL = 12.1, TR = 11.5;
  caja(0.04, XP, YR, TL, ZL, ZL + 0.18, 'ladrillo', BR);
  caja(XP, 10.78, YR, TR, ZR, ZR + 0.18, 'ladrillo', BR);
  caja(XP, XP + 0.18, YR, TR, ZR + 0.18, ZL + 0.18, 'ladrillo', BR);
  caja(10.6, 10.78, YR, TR, ZR + 0.18, 11.45, 'ladrillo', BR);
  caja(0.04, 0.22, YR, TL, ZL + 0.18, 4.2, 'ladrillo', BR);
  caja(0.04, 0.22, YR, TL, 5.8, 11.65, 'ladrillo', BR);
  caja(0.22, 4.8, YR, 11.8, 11.47, 11.65, 'ladrillo', BR2);
  caja(4.62, 4.8, YR, 11.8, 7.65, 11.47, 'ladrillo', BR2);
  caja(4.8, 7.8, YR, 11.5, 7.47, 7.65, 'ladrillo', BR2);
  caja(7.8, 7.98, YR, 11.5, 7.47, 11.45, 'ladrillo', BR2);
  caja(7.98, 10.6, YR, 11.5, 11.27, 11.45, 'ladrillo', BR2);
  // copings
  caja(0.02, XP, TL, TL + 0.07, ZL - 0.04, ZL + 0.22, 'concreto', CON);
  caja(XP - 0.03, 10.8, TR, TR + 0.07, ZR - 0.04, ZR + 0.22, 'concreto', CON);
  caja(0.02, 0.24, TL, TL + 0.05, ZL + 0.22, 4.2, 'concreto', LOSA);
  caja(0.02, 0.24, TL, TL + 0.05, 5.8, 11.65, 'concreto', LOSA);
  caja(10.58, 10.8, TR, TR + 0.05, ZR + 0.22, 11.45, 'concreto', LOSA);
  // roof slabs
  techo(0.22, 4.62, ZL + 0.18, 11.47, YR + 0.02, 'concreto', LOSA);
  techo(4.62, 7.8, ZL + 0.18, 7.47, YR + 0.02, 'concreto', LOSA);
  techo(7.8, 10.6, ZR + 0.18, 11.27, YR + 0.02, 'concreto', LOSA);
  // stair head behind the tall parapet
  caja(3.9, XP, YR, TL, ZL + 0.18, 4.4, 'ladrillo', BR2);
  techo(3.9, XP, ZL + 0.18, 4.4, TL + 0.02, 'concreto', LOSA);
  // small brick volume seen in the gap of the party wall
  caja(0.55, 2.6, YR, 12.0, 4.2, 5.8, 'ladrillo', BR2);
  techo(0.55, 2.6, 4.2, 5.8, 12.02, 'concreto', LOSA);
  ventana('izq', 4.6, 5.4, 11.15, 11.8, 0.55, {vidrio: VID, marco: NEG, grosor: 0.05});

  // ---- left party wall: grey render above, old bare wall below
  pano('izq', ZL, 11.65, 2.75, YR, 0.02, 'concreto', GRIS);
  pano('izq', ZL, 4.2, YR, TL, 0.02, 'concreto', GRIS);
  pano('izq', 5.8, 11.65, YR, TL, 0.02, 'concreto', GRIS);
  pano('izq', 2.9, 11.65, 0, 2.3, 0.02, 'concreto', CREMA);
  pano('izq', ZG, 11.65, 2.3, YB, 0.015, 'concreto', 0x7d6d58);
  pano('izq', ZG, 2.9, 0, 2.3, 0.02, 'ladrillo', 0xb5694a);
  // faint render marks on the grey wall
  pano('izq', 2.2, 2.28, 2.8, 5.3, 0.01, 'concreto', 0x777e8b);
  pano('izq', 8.7, 8.78, 2.8, 4.7, 0.01, 'concreto', 0x777e8b);
  pano('izq', 2.2, 10.8, 5.28, 5.33, 0.01, 'concreto', 0x7b818c);

  // ---- right party wall
  pano('der', ZR, 11.45, 2.76, TR, 10.795, 'concreto', 0x9a958c);
  pano('der', ZG, 11.45, 0, YB, 10.795, 'concreto', 0x9a958c);

  // ---- front windows, three upper storeys
  const pisos = [2.6, 5.3, 8.0];
  for (const f of pisos) {
    const y0 = f + 1.0, y1 = f + 2.4, ym = y0 + 0.43;
    // large left window
    const a = 0.66, b = 3.02;
    ventana('frente', a, b, y0, y1, ZL, {vidrio: VID, marco: NEG, grosor: 0.08});
    caja(a, b, ym - 0.035, ym + 0.035, ZL - 0.05, ZL, 'metal', NEG);
    caja(a + 0.56, a + 0.62, y0, y1, ZL - 0.05, ZL, 'metal', NEG);
    caja(b - 0.34, b - 0.28, y0, y1, ZL - 0.05, ZL, 'metal', NEG);
    caja(a - 0.05, b + 0.05, y0 - 0.08, y0, ZL - 0.08, ZL, 'ladrillo', BR2);
    pano('frente', a - 0.1, b + 0.1, y1, y1 + 0.24, ZL - 0.012, 'ladrillo', 0xc08663);
    // right window on the projecting block
    const c = 7.55, d = 9.55;
    ventana('frente', c, d, y0, y1, ZR, {vidrio: VID, marco: NEG, grosor: 0.08});
    caja(c, d, ym - 0.03, ym + 0.03, ZR - 0.05, ZR, 'metal', NEG);
    caja(c + 0.5, c + 0.56, y0, y1, ZR - 0.05, ZR, 'metal', NEG);
    caja(d - 0.56, d - 0.5, y0, y1, ZR - 0.05, ZR, 'metal', NEG);
    caja(c - 0.05, d + 0.05, y0 - 0.08, y0, ZR - 0.08, ZR, 'ladrillo', BR2);
    pano('frente', c - 0.1, d + 0.1, y1, y1 + 0.24, ZR - 0.012, 'ladrillo', 0xc08663);
    // white gas vent on the return of the projecting block
    caja(XP - 0.04, XP, f + 0.36, f + 0.62, -0.1, 0.2, 'liso', 0xd5cfc2);
    pano('izq', -0.06, 0.16, f + 0.41, f + 0.57, XP - 0.05, 'metal', 0x9a958b);
  }
  // staircase slit windows, stepping with the landings
  for (const y of [3.5, 5.75, 8.1, 10.35]) {
    ventana('frente', 4.4, 5.02, y, y + 1.4, ZL, {vidrio: 0x5d6468, marco: NEG, grosor: 0.06});
  }

  // ---- ground floor doors
  const porton = (a, b, n) => {
    caja(a, b, 0, 2.4, ZG - 0.06, ZG, 'metal', NEG);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const s = a + i * w;
      pano('frente', s + 0.08, s + w - 0.08, 1.88, 2.2, ZG - 0.075, 'vidrio', 0x77838a);
      pano('frente', s + 0.08, s + w - 0.08, 1.45, 1.78, ZG - 0.075, 'vidrio', 0x77838a);
      pano('frente', s + 0.08, s + w - 0.08, 0.15, 1.35, ZG - 0.075, 'metal', 0x342f2c);
    }
  };
  porton(0.45, 3.05, 4);
  porton(5.35, 6.3, 1);
  porton(7.25, 9.75, 4);
  // painted patch and utility meters between the doors
  pano('frente', 3.3, 4.25, 0.9, 1.9, ZG - 0.015, 'liso', 0xb59a82);
  caja(4.45, 5.1, 1.2, 2.0, ZG - 0.07, ZG, 'metal', 0xb4aea2);
  for (let i = 0; i < 5; i++)
    pano('frente', 4.52, 5.03, 1.28 + i * 0.14, 1.34 + i * 0.14, ZG - 0.08, 'metal', 0x77736b);

  // curved canopy over the entrance, attached to the cantilever edge
  const yc = [2.9, 2.86, 2.76, 2.6], zc = [ZR, -0.5, -0.8, -1.0];
  for (let i = 0; i < 3; i++)
    cuad([6.0, yc[i], zc[i]], [8.6, yc[i], zc[i]], [8.6, yc[i + 1], zc[i + 1]], [6.0, yc[i + 1], zc[i + 1]], 'metal', 0x5b4a3e);
  for (const x of [6.0, 8.56])
    caja(x, x + 0.04, 2.6, 2.65, -1.0, ZR, 'metal', NEG);

  // ---- back facades and inner courtyard
  for (const f of [0, 2.6, 5.3, 8.0]) {
    ventana('fondo', 1.4, 3.4, f + 1.0, f + 2.3, 11.65, {vidrio: VID, marco: NEG, nx: 3});
    ventana('fondo', 8.5, 10.1, f + 1.0, f + 2.3, 11.45, {vidrio: VID, marco: NEG, nx: 2});
    ventana('fondo', 5.6, 7.0, f + 1.0, f + 2.3, 7.65, {vidrio: VID, marco: NEG, nx: 2});
    ventana('der', 8.9, 10.1, f + 1.0, f + 2.2, 4.8, {vidrio: VID, marco: NEG, nx: 2});
    ventana('izq', 8.9, 10.1, f + 1.0, f + 2.2, 7.8, {vidrio: VID, marco: NEG, nx: 2});
  }
}
