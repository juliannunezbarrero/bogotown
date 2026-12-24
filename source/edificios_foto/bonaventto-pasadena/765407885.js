export const medidas = { ancho: 24.1, fondo: 28, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.1, BR = 0xb87c5a, BR2 = 0xc48c69, BRD = 0xa56b4c;
  const ROJO = 0x8c3d40, MARCO = 0x1d2022, VID = 0x5f6f7c, VOSC = 0x2a3036;
  const Y0 = 4.2, YT = 15.2, YR = 15.5, YP = 16.2, PISO = 2.7, F0 = 4.75;

  // underside faces (boxes have no bottom)
  const soffit = (x0, x1, y, z0, z1, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // typical window: narrow side casements and a low horizontal band
  const vent = (a0, a1, y0, y1, p, vid, lados) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: MARCO, grosor: 0.08, saliente: 0.06});
    const z0 = p - 0.05, z1 = p;
    caja(a0 + 0.05, a1 - 0.05, y0 + 0.27, y0 + 0.33, z0, z1, 'metal', MARCO);
    if (lados !== 2) caja(a0 + 0.36, a0 + 0.42, y0 + 0.05, y1 - 0.05, z0, z1, 'metal', MARCO);
    if (lados !== 1) caja(a1 - 0.42, a1 - 0.36, y0 + 0.05, y1 - 0.05, z0, z1, 'metal', MARCO);
  };
  // upright brick course below and above openings
  const hilada = (a0, a1, y0, y1, p) => pano('frente', a0, a1, y0, y1, p - 0.012, 'ladrillo', BR2);

  // ---------- main volumes ----------
  caja(0, W, 0, YR, 1.5, 12.5, 'ladrillo', BR);
  caja(4, W - 4, 0, YR, 12.5, 17.5, 'ladrillo', BR);
  caja(0, W, 0, YR, 17.5, 27.5, 'ladrillo', BR);

  // ---------- ground floor, set back under the upper storeys ----------
  caja(0, 14.8, 1.1, Y0, 0.5, 1.5, 'ladrillo', BR);
  caja(0, 14.8, 0, 1.1, 0.9, 1.5, 'concreto', 0x77675b);
  soffit(0, 14.8, 1.1, 0.5, 0.9, 'liso', 0x6a5548);
  hilada(0, 14.8, 1.1, 1.32, 0.5);
  const bajos = [[1.0, 3.4], [4.15, 6.45], [7.1, 9.5], [10.1, 12.2], [12.5, 14.4]];
  bajos.forEach(([a, b]) => {
    vent(a, b, 2.4, 4.1, 0.5, VOSC, 0);
    pano('frente', a + 0.44, b - 0.44, 2.95, 3.12, 0.485, 'liso', 0x59616a);
    hilada(a - 0.05, b + 0.05, 2.17, 2.39, 0.5);
  });
  [[1.2, 3.1], [4.2, 6.0], [7.4, 9.2], [10.3, 11.9], [12.6, 14.2]].forEach(([a, b]) => {
    ventana('frente', a, b, 0.6, 1.05, 0.9, {vidrio: 0x14171a, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2});
  });

  // garage roller door
  caja(14.8, 17.6, 0, Y0, 0.95, 1.5, 'metal', 0x2b2e33);
  for (let i = 1; i < 21; i++)
    pano('frente', 14.86, 17.54, i * 0.2, i * 0.2 + 0.035, 0.935, 'metal', 0x15171a);
  caja(14.8, 14.9, 0, Y0, 0.85, 0.95, 'metal', MARCO);
  caja(17.5, 17.6, 0, Y0, 0.85, 0.95, 'metal', MARCO);
  pano('frente', 15.95, 16.65, 1.85, 2.1, 0.92, 'liso', 0xe4e2dc);
  pano('frente', 16.02, 16.58, 1.94, 2.0, 0.91, 'liso', 0xb03a35);
  pano('frente', 16.15, 16.47, 1.45, 1.75, 0.92, 'liso', 0xe4e2dc);

  // right part of the ground floor: wide recessed glazing over a brick apron
  caja(17.6, 18.2, 0, Y0, 0.5, 1.5, 'ladrillo', BR);
  caja(23.5, W, 0, Y0, 0.5, 1.5, 'ladrillo', BR);
  caja(18.2, 23.5, 1.1, 2.3, 0.5, 1.5, 'ladrillo', BR);
  caja(18.2, 23.5, 0, 1.1, 0.9, 1.5, 'concreto', 0x77675b);
  soffit(18.2, 23.5, 1.1, 0.5, 0.9, 'liso', 0x6a5548);
  hilada(18.2, 23.5, 2.08, 2.3, 0.5);
  ventana('frente', 18.2, 23.5, 2.3, 4.18, 1.1, {vidrio: VOSC, marco: MARCO, nx: 4});
  caja(18.2, 23.5, 2.3, 4.18, 1.12, 1.5, 'liso', 0x202327);
  ventana('frente', 19.0, 22.6, 0.5, 1.02, 0.9, {vidrio: 0x14171a, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 3});

  // ---------- projecting upper storeys ----------
  soffit(0, W, Y0 - 0.01, 0, 1.5, 'liso', 0xa58d7c);
  [[0, 0.95, 0], [0.95, 3.55, 0.45], [3.55, 4.1, 0], [4.1, 6.5, 0.3], [6.5, 9.95, 0],
   [14.15, 17.6, 0], [17.6, 20, 0.3], [20, 20.55, 0], [20.55, 23.15, 0.45], [23.15, W, 0]
  ].forEach(([a, b, z]) => caja(a, b, Y0, YT, z, 1.5, 'ladrillo', BR));
  caja(11.97, 12.13, Y0, YT, 0, 1.5, 'ladrillo', BR);

  // top band
  caja(0, W, YT, YP, 0, 1.5, 'ladrillo', BR);
  soffit(0, W, YT - 0.01, 0, 1.5, 'liso', 0xb9a596);

  // soldier course along the lower edge
  [[0, 0.95, 0], [0.95, 3.55, 0.45], [3.55, 4.1, 0], [6.5, 9.95, 0], [14.15, 17.6, 0],
   [20, 20.55, 0], [20.55, 23.15, 0.45], [23.15, W, 0]
  ].forEach(([a, b, z]) => hilada(a, b, Y0, Y0 + 0.22, z));

  // window columns
  const cols = [[1.12, 3.4, 0.45, 1], [7.1, 9.45, 0, 0], [14.65, 17.0, 0, 0], [20.7, 22.98, 0.45, 2]];
  for (let i = 0; i < 4; i++) {
    const f = F0 + PISO * i;
    cols.forEach(([a, b, z, l]) => {
      vent(a, b, f + 0.65, f + 2.2, z, i === 0 ? 0x4b555e : VID, l);
      hilada(a - 0.06, b + 0.06, f + 0.42, f + 0.64, z);
      if (i < 3) hilada(a - 0.06, b + 0.06, f + 2.21, f + 2.43, z);
    });
  }

  // continuous vertical glass strips
  [[4.1, 6.5], [17.6, 20]].forEach(([a, b]) => {
    pano('frente', a, b, Y0, 4.88, 0.28, 'liso', 0x4a2224);
    pano('frente', a, b, 4.88, YT, 0.27, 'vidrio', 0x667886);
    caja(a, a + 0.06, Y0, YT, 0.2, 0.3, 'metal', MARCO);
    caja(b - 0.06, b, Y0, YT, 0.2, 0.3, 'metal', MARCO);
    caja(a, b, 4.84, 4.9, 0.22, 0.3, 'metal', MARCO);
    for (let i = 0; i < 4; i++) {
      const f = F0 + PISO * i, y0 = f + 0.9, y1 = Math.min(f + 2.3, YT - 0.05);
      caja(a, b, y0 - 0.025, y0 + 0.025, 0.23, 0.3, 'metal', MARCO);
      caja(a, b, y1 - 0.025, y1 + 0.025, 0.23, 0.3, 'metal', MARCO);
      if (i > 0) caja(a, b, f + 0.13, f + 0.155, 0.245, 0.3, 'metal', 0x39434b);
      ventana('frente', a + 0.06, a + 0.44, y0, y1, 0.26, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
      ventana('frente', b - 0.44, b - 0.06, y0, y1, 0.26, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    }
  });

  // recessed balconies
  [[9.95, 11.97], [12.13, 14.15]].forEach(([a, b]) => {
    for (let i = 0; i < 4; i++) {
      const f = F0 + PISO * i;
      const base = i === 0 ? Y0 : f - 0.35;
      caja(a, b, base, f, 0.02, 1.5, 'liso', ROJO);
      if (i > 0) soffit(a, b, base - 0.01, 0.02, 1.5, 'liso', 0xd3cec6);
      techo(a, b, 0.02, 1.5, f + 0.01, 'liso', 0x8f8378);
      ventana('frente', a + 0.1, b - 0.1, f + 0.02, f + 2.2, 1.5, {vidrio: 0x39434b, marco: MARCO, nx: 2});
      baranda('frente', a + 0.03, b - 0.03, f, 0.08, {alto: 1.0, color: 0xa9b0b4, vidrio: i === 0 ? 0x56616a : 0xa9b8c0});
    }
    soffit(a, b, YT - 0.02, 0.02, 1.5, 'liso', 0xd3cec6);
  });

  // building name
  aviso('frente', 15.0, 16.9, 4.86, 5.15, -0.02, 'Edificio Oliva', {fondo: BR, tinta: 0x25282c});
  aviso('frente', 15.0, 16.9, 4.58, 4.8, -0.02, 'CRA 50 No 104B', {fondo: BR, tinta: 0x25282c});

  // ---------- cornice ----------
  caja(0, W, 15.78, 15.86, -0.05, 0, 'ladrillo', BRD);
  for (let i = 0; i < 80; i++) {
    const x = 0.08 + i * 0.3;
    caja(x, x + 0.15, 15.86, 15.98, -0.08, 0, 'ladrillo', BRD);
  }
  caja(0, W, 15.98, YP, -0.12, 0.2, 'ladrillo', BRD);
  soffit(0, W, 15.98, -0.12, 0, 'ladrillo', 0x80513a);

  // ---------- roof ----------
  const GR = 0x8b8780;
  techo(0.2, W - 0.2, 1.5, 12.3, YR + 0.02, 'concreto', GR);
  techo(4.2, W - 4.2, 12.3, 17.7, YR + 0.02, 'concreto', GR);
  techo(0.2, W - 0.2, 17.7, 27.3, YR + 0.02, 'concreto', GR);
  [[0, 0.2, 1.5, 12.5], [W - 0.2, W, 1.5, 12.5], [0, 0.2, 17.5, 27.5], [W - 0.2, W, 17.5, 27.5],
   [0.2, W - 0.2, 27.3, 27.5], [0.2, 4.2, 12.3, 12.5], [W - 4.2, W - 0.2, 12.3, 12.5],
   [0.2, 4.2, 17.5, 17.7], [W - 4.2, W - 0.2, 17.5, 17.7],
   [4, 4.2, 12.5, 17.5], [W - 4.2, W - 4, 12.5, 17.5]
  ].forEach(([a, b, c, d]) => caja(a, b, YR, YP, c, d, 'ladrillo', BR));
  // stair and lift housing
  caja(9.8, 14.3, YR, 18.1, 12.8, 17.2, 'ladrillo', BR);
  caja(9.7, 14.4, 18.0, 18.2, 12.7, 17.3, 'concreto', 0x9a958c);
  ventana('fondo', 10.4, 11.4, YR + 0.05, 17.6, 17.2, {vidrio: 0x3a4148, marco: MARCO});
  // skylights
  [[5, 7], [17, 19]].forEach(([a, b]) => {
    caja(a, b, YR, 15.85, 7, 9, 'metal', 0x6b7074);
    techo(a + 0.1, b - 0.1, 7.1, 8.9, 15.87, 'vidrio', 0x7f929e);
  });

  // ---------- rear facade and side light wells ----------
  const niveles = [2.4];
  for (let i = 0; i < 4; i++) niveles.push(F0 + PISO * i + 0.65);
  niveles.forEach((y, n) => {
    [[1.2, 3.6], [4.9, 6.7], [8, 10.4], [13.7, 16.1], [17.4, 19.2], [20.5, 22.9]].forEach(([a, b]) => {
      ventana('fondo', a, b, y, y + 1.5, 27.5, {vidrio: VID, marco: MARCO, nx: 2});
      pano('fondo', a - 0.05, b + 0.05, y - 0.22, y - 0.01, 27.512, 'ladrillo', BR2);
    });
    ventana('fondo', 11.4, 12.7, y + 0.3, y + 1.5, 27.5, {vidrio: VID, marco: MARCO});
    ventana('izq', 13.4, 16.6, y, y + 1.5, 4, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('der', 13.4, 16.6, y, y + 1.5, W - 4, {vidrio: VID, marco: MARCO, nx: 3});
    [[1.1, 2.9], [W - 2.9, W - 1.1]].forEach(([a, b]) => {
      ventana('fondo', a, b, y, y + 1.5, 12.5, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('frente', a, b, y, y + 1.5, 17.5, {vidrio: VID, marco: MARCO, nx: 2});
    });
  });
  ventana('fondo', 11.3, 12.8, 0.02, 2.2, 27.5, {vidrio: VOSC, marco: MARCO, nx: 2});

  // blank party walls with subtle slab lines
  for (let i = 0; i < 5; i++) {
    const y = Y0 + PISO * i;
    [[1.5, 12.5], [17.5, 27.5]].forEach(([a, b]) => {
      pano('izq', a, b, y, y + 0.22, 0, 'concreto', 0xa39382);
      pano('der', a, b, y, y + 0.22, W, 'concreto', 0xa39382);
    });
  }
}
