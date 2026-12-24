export const medidas = { ancho: 45.1, fondo: 21.9, alto: 27.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 3.5, F = 2.7, N = 8, H = B + F * N, HP = H + 1.0;
  const BR = 0xaa694f, GR = 0x92928b, GO = 0x6f747c, PL = 0xa3a4a0;
  const VC = 0xaebbc4, VO = 0x65747e, MA = 0xd9d9d4, MO = 0x55585a, RJ = 0xc4c6c4;
  const XC = 42.9, XR = 44.5, ZF = 1.6, ZB = 21.8;
  const Y = j => B + j * F;

  // ---------- Main volumes ----------
  caja(7.7, XC, 0, H, ZF, ZB, 'ladrillo', BR);
  caja(7.0, 7.7, 0, H, ZF, 8.7, 'ladrillo', BR);
  caja(0.55, 7.7, 0, H, 9.9, ZB, 'ladrillo', BR);
  // base
  caja(7.0, XC, 0, B, 0, ZF, 'ladrillo', BR);
  caja(XC, XR, 0, B, 0, ZB, 'concreto', GR);

  // ---------- Main facade ----------
  const muro = (x0, x1, y0, y1, gris) =>
    caja(x0, x1, y0, y1, 0, ZF, gris ? 'concreto' : 'ladrillo', gris ? GR : BR);
  const parF = (x0, x1, gris) =>
    caja(x0, x1, H, HP, 0, 0.25, gris ? 'concreto' : 'ladrillo', gris ? GR : BR);

  muro(7.0, 10.0, B, H, true);
  muro(10.0, 14.5, B, H, false);
  muro(14.5, 20.0, B, H, true);
  muro(20.0, 21.5, B, H, false);
  muro(27.5, 28.7, B, H, false);
  muro(28.7, 35.0, B, H, true);
  muro(35.0, 37.3, B, H, false);
  muro(37.3, XC, B, Y(5), true);
  parF(7.0, 10.0, true);
  parF(10.0, 14.5, false);
  parF(14.5, 20.0, true);
  parF(20.0, 28.7, false);
  parF(28.7, 35.0, true);
  parF(35.0, 37.3, false);
  parF(37.3, XC, true);

  for (let j = 0; j < N; j++) {
    const y = Y(j);
    ventana('frente', 7.5, 9.5, y + 0.6, y + 2.3, 0, {vidrio: VC, marco: MA, nx: 2});
    ventana('frente', 11.6, 12.9, y + 0.8, y + 2.2, 0, {vidrio: VO, marco: MA});
    ventana('frente', 14.9, 17.7, y + 0.45, y + 2.35, 0, {vidrio: VC, marco: MA, nx: 2});
    ventana('frente', 18.1, 19.6, y + 0.45, y + 2.35, 0, {vidrio: VC, marco: MA});
    ventana('frente', 29.1, 32.3, y + 0.45, y + 2.35, 0, {vidrio: VC, marco: MA, nx: 2});
    ventana('frente', 32.8, 34.6, y + 0.45, y + 2.35, 0, {vidrio: VC, marco: MA});
    ventana('frente', 35.6, 36.7, y + 0.8, y + 2.2, 0, {vidrio: VO, marco: MA});
    // recessed balconies, central bay
    if (j > 0) caja(21.5, 27.5, y - 0.25, y, 0, ZF, 'concreto', GR);
    ventana('frente', 21.9, 24.3, y + 0.08, y + 2.25, ZF, {vidrio: VO, marco: MA, nx: 2});
    ventana('frente', 24.8, 27.1, y + 0.08, y + 2.25, ZF, {vidrio: VO, marco: MA, nx: 2});
    baranda('frente', 21.5, 27.5, y, 0.08, {alto: 1.0, color: RJ, cada: 1.0});
    caja(21.5, 27.5, y + 0.48, y + 0.52, 0.06, 0.1, 'metal', RJ);
    // bay next to the corner
    if (j < 5) {
      ventana('frente', 38.2, 42.3, y + 0.45, y + 2.35, 0, {vidrio: VC, marco: MA, nx: 3});
    } else {
      if (j > 5) caja(39.6, XC, y - 0.25, y, 0, ZF, 'concreto', GR);
      ventana('frente', 40.0, 42.5, y + 0.08, y + 2.25, ZF, {vidrio: VO, marco: MA, nx: 2});
      baranda('frente', 39.6, XC, y, 0.08, {alto: 1.0, color: RJ, cada: 0.8});
      caja(39.6, XC, y + 0.48, y + 0.52, 0.06, 0.1, 'metal', RJ);
    }
  }
  caja(21.5, 27.5, H - 0.25, H, 0, ZF, 'concreto', GR);
  caja(39.6, XC, H - 0.25, H, 0, ZF, 'concreto', GR);

  // dark grey louvred panel on the three upper floors
  caja(37.3, 39.6, Y(5), H, -0.08, ZF, 'liso', GO);
  for (let k = 0; k < 18; k++) {
    const y = Y(5) + 0.15 + k * 0.45;
    caja(37.3, 39.6, y, y + 0.12, -0.15, -0.08, 'metal', 0x868b92);
  }

  // ground floor: entrance, garage and windows
  ventana('frente', 22.6, 26.4, 0.05, 2.6, 0, {vidrio: VO, marco: MO, nx: 4});
  caja(21.8, 27.2, 2.8, 3.05, -1.2, 0, 'concreto', GR);
  pano('frente', 29.5, 34.2, 0.05, 2.6, -0.03, 'metal', 0x70757a);
  for (let k = 1; k < 6; k++) caja(29.5, 34.2, k * 0.43, k * 0.43 + 0.04, -0.06, 0, 'metal', 0x565a5e);
  ventana('frente', 11.2, 13.3, 1.1, 2.5, 0, {vidrio: VO, marco: MA, nx: 2});
  ventana('frente', 15.4, 19.1, 1.1, 2.5, 0, {vidrio: VO, marco: MA, nx: 3});
  ventana('frente', 38.4, 42.0, 1.1, 2.5, 0, {vidrio: VO, marco: MA, nx: 3});

  // ---------- Right side facade ----------
  caja(XC, XR, B, H, 0, 3.7, 'concreto', GR);
  caja(XC, 44.75, B, H - 0.4, 7.3, 11.3, 'concreto', PL);
  caja(XC, XR, H - 0.4, H, 7.3, 11.3, 'ladrillo', BR);
  caja(XC, XR, B, H, 13.8, 14.1, 'ladrillo', BR);
  caja(XC, XR, B, H, 16.6, ZB, 'ladrillo', BR);
  caja(XC, XR, H - 0.25, H, 3.7, 7.3, 'concreto', GR);
  caja(XC, XR, H - 0.25, H, 11.3, 13.8, 'ladrillo', BR);
  caja(XC, XR, H - 0.25, H, 14.1, 16.6, 'ladrillo', BR);
  // parapet: grey by the corner, brick beyond
  caja(XC, XR, H, HP, 0, 0.25, 'concreto', GR);
  caja(XR - 0.25, XR, H, HP, 0.25, 7.3, 'concreto', GR);
  caja(XR - 0.25, XR, H, HP, 7.3, ZB, 'ladrillo', BR);

  const huecos = [[3.7, 7.3], [11.3, 13.8], [14.1, 16.6]];
  for (let j = 0; j < N; j++) {
    const y = Y(j);
    ventana('der', 0.6, 3.5, y + 0.35, y + 2.35, XR, {vidrio: VC, marco: MA, nx: 3});
    if (j < 2) baranda('der', 0.6, 3.5, y, XR + 0.04, {alto: 1.0, color: RJ, cada: 0.7});
    for (let k = 0; k < 3; k++) {
      const a = huecos[k][0], b = huecos[k][1];
      if (j > 0) caja(XC, XR, y - 0.25, y, a, b, 'concreto', GR);
      ventana('der', a + 0.2, b - 0.2, y + 0.08, y + 2.3, XC, {vidrio: k === 0 ? VC : VO, marco: MA, nx: 2});
      baranda('der', a, b, y, XR - 0.08, {alto: 1.0, color: RJ, cada: 0.8});
      caja(XR - 0.1, XR - 0.06, y + 0.48, y + 0.52, a, b, 'metal', RJ);
    }
    ventana('der', 18.4, 20.2, y + 0.75, y + 2.2, XR, {vidrio: VC, marco: MA, nx: 2});
    // joints of the concrete panel
    if (j > 0) pano('der', 7.3, 11.3, y - 0.03, y + 0.03, 44.765, 'liso', 0x7f807c);
  }
  for (let k = 1; k < 3; k++) {
    const z = 7.3 + k * 4 / 3;
    pano('der', z - 0.025, z + 0.025, B, H - 0.4, 44.765, 'liso', 0x7f807c);
  }

  // ---------- Back (inferred) ----------
  const atras = [[2.4, 4.6], [9.5, 11.7], [14.5, 16.7], [19.5, 21.7], [25.5, 27.7], [30.5, 32.7], [36.5, 38.7]];
  for (let j = 0; j < N; j++) {
    const y = Y(j);
    for (let k = 0; k < atras.length; k++) {
      ventana('fondo', atras[k][0], atras[k][1], y + 0.7, y + 2.2, ZB, {vidrio: VO, marco: MA, nx: 2});
    }
    // left side and front of the set-back wing
    ventana('izq', 14.8, 16.8, y + 0.7, y + 2.2, 0.55, {vidrio: VO, marco: MA, nx: 2});
    ventana('izq', 4.2, 5.6, y + 0.8, y + 2.2, 7.0, {vidrio: VO, marco: MA});
    ventana('frente', 2.2, 4.8, y + 0.6, y + 2.3, 9.9, {vidrio: VC, marco: MA, nx: 2});
  }

  // ---------- Remaining parapets and roof ----------
  caja(0.55, XR - 0.25, H, HP, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(7.0, 7.25, H, HP, 0.25, 8.7, 'ladrillo', BR);
  caja(7.0, 7.95, H, HP, 8.45, 8.7, 'ladrillo', BR);
  caja(7.7, 7.95, H, HP, 8.7, 10.15, 'ladrillo', BR);
  caja(0.55, 7.7, H, HP, 9.9, 10.15, 'ladrillo', BR);
  caja(0.55, 0.8, H, HP, 10.15, ZB - 0.25, 'ladrillo', BR);

  const RT = 0x85837d;
  techo(7.25, XR - 0.25, 0.25, 8.45, H + 0.03, 'concreto', RT);
  techo(7.95, XR - 0.25, 8.45, ZB - 0.25, H + 0.03, 'concreto', RT);
  techo(0.8, 7.95, 10.15, ZB - 0.25, H + 0.03, 'concreto', RT);

  // low brick rooftop cores just above the parapet
  caja(12.0, 15.5, H, 27.2, 0.5, 4.0, 'ladrillo', BR);
  caja(22.0, 28.0, H, 27.3, 9.0, 14.0, 'ladrillo', BR);
  caja(35.3, 37.0, H, 26.9, 0.5, 2.5, 'ladrillo', BR);
  caja(41.5, 43.5, H, 26.9, 12.5, 14.5, 'ladrillo', BR);
  pano('frente', 24.4, 25.4, H + 0.03, H + 2.0, 8.97, 'metal', 0x5d6265);
}
