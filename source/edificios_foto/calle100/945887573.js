export const medidas = { ancho: 14.7, fondo: 26.3, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8623f, LAD2 = 0x96543a, OSC = 0x7c4632;
  const MARCO = 0x4b4038, VID = 0x55616a, VOSC = 0x353c42;
  const ALF = 0x6d6259, TECHO = 0x8a837a, REJA = 0xd6d3ca, NEGRO = 0x26241f;

  const XL = 3.6, XB = 11.05, XF = 12.7, XR = 13.2; // left, bay end, front section end, rear body end
  const ZF = 0.9, ZS = 3.2, ZT = 15;
  const YB = 3.8, YP = 13.65;

  // ---------- Main volumes ----------
  caja(XL, XF, 0, YP, ZF, ZS, 'ladrillo', LAD);
  caja(XL, XB, YB, YP, 0, ZF, 'ladrillo', LAD);
  caja(XL, XR, 0, 15.2, ZS, ZT, 'ladrillo', LAD);
  // taller right-hand volume
  caja(10.9, XR, 15.2, 15.9, ZS, ZT, 'ladrillo', LAD);
  caja(10.85, XR + 0.04, 15.9, 15.98, ZS - 0.04, ZT + 0.03, 'concreto', OSC);
  // tall left-hand wall
  caja(XL, 4.3, YP, 16.4, 1.2, 5.2, 'ladrillo', LAD);
  caja(XL - 0.03, 4.33, 16.4, 16.47, 1.17, 5.23, 'concreto', OSC);
  // underside of the bay
  caja(XL, XB, YB - 0.06, YB, 0.02, ZF, 'concreto', ALF);

  // brick planter under the bay
  caja(XL, XB, 0, 1.05, 0.08, ZF, 'ladrillo', LAD2);
  caja(XL, XB, 1.05, 1.12, 0.04, ZF, 'ladrillo', OSC);

  // ---------- Low left annex and rear volume ----------
  caja(0.02, XL, 0, 4.4, 1.25, ZT, 'ladrillo', LAD);
  caja(0.02, XL, 4.4, 4.48, 1.21, ZT, 'concreto', OSC);
  techo(0.15, XL, 1.4, ZT, 4.5, 'concreto', TECHO);
  caja(1.6, XL, 4.4, 6.3, 4, 11, 'ladrillo', LAD);
  techo(1.7, XL, 4.1, 10.9, 6.32, 'concreto', TECHO);
  caja(0.02, 13.18, 0, 4.2, ZT, 26.2, 'ladrillo', LAD);
  caja(0.02, 13.18, 4.2, 4.28, ZT, 26.24, 'concreto', OSC);
  techo(0.2, 13, ZT, 26, 4.3, 'concreto', TECHO);

  ventana('frente', 0.5, 3.1, 1.6, 3.2, 1.25, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  for (let i = 1; i < 12; i++) {
    const x = 0.5 + i * 2.6 / 12;
    pano('frente', x - 0.012, x + 0.012, 1.63, 3.17, 1.17, 'metal', REJA);
  }
  for (let j = 1; j < 5; j++) {
    const y = 1.6 + j * 0.32;
    pano('frente', 0.53, 3.07, y - 0.012, y + 0.012, 1.17, 'metal', REJA);
  }

  // ---------- Strip windows wrapping the bay corner ----------
  const pisos = [[5.2, 6.65], [8.05, 9.5], [10.9, 12.35]];
  const f = [0, 0.06, 0.41, 0.48, 0.55, 0.92, 1];
  const W0 = XL + 0.12, W1 = XB - 0.02;
  for (const [y0, y1] of pisos) {
    for (let i = 0; i < f.length - 1; i++) {
      ventana('frente', W0 + (W1 - W0) * f[i], W0 + (W1 - W0) * f[i + 1], y0, y1, 0,
        {vidrio: (i === 1 || i === 4) ? VID : 0x465159, marco: MARCO, grosor: 0.05, saliente: 0.05});
    }
    ventana('der', 0.03, 0.85, y0, y1, XB, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    // sill and lintel
    caja(XL, XB + 0.1, y0 - 0.1, y0, -0.1, ZF, 'concreto', ALF);
    caja(XL, XB + 0.07, y1, y1 + 0.06, -0.07, ZF, 'concreto', MARCO);
    // narrow window beside the step in the right side
    ventana('der', 2.55, 3.08, y0, y1, XF, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
    caja(XF, XF + 0.08, y0 - 0.07, y0, 2.5, 3.12, 'concreto', ALF);
  }

  // ---------- Ground floor ----------
  const G0 = 4.85, G1 = 10.98, gy0 = 2.15, gy1 = 3.7;
  const gf = [0, 0.3, 0.5, 0.66, 1];
  for (let i = 0; i < gf.length - 1; i++) {
    ventana('frente', G0 + (G1 - G0) * gf[i], G0 + (G1 - G0) * gf[i + 1], gy0, gy1, ZF,
      {vidrio: VOSC, marco: MARCO, grosor: 0.06});
  }
  const nb = 30;
  for (let i = 1; i < nb; i++) {
    const x = G0 + (G1 - G0) * i / nb;
    pano('frente', x - 0.012, x + 0.012, gy0 + 0.04, gy1 - 0.04, ZF - 0.075, 'metal', REJA);
  }
  for (let j = 1; j < 6; j++) {
    const y = gy0 + (gy1 - gy0) * j / 6;
    pano('frente', G0 + 0.04, G1 - 0.04, y - 0.012, y + 0.012, ZF - 0.075, 'metal', REJA);
  }
  caja(G0 - 0.05, G1 + 0.05, gy0 - 0.08, gy0, ZF - 0.12, ZF, 'concreto', ALF);

  // lettering on the brick wall and address plate
  aviso('frente', 11.12, 12.62, 3.5, 3.8, ZF - 0.02, 'Edificio Bata', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 11.12, 12.62, 3.27, 3.48, ZF - 0.02, 'Calle 100 No. 22-46', {fondo: LAD, tinta: 0x2a1d18});
  aviso('frente', 12.2, 12.58, 4.3, 4.5, ZF - 0.02, '22-46', {fondo: 0x24435a, tinta: 0xffffff});

  // ---------- Right-hand entrance: steps, gate, canopy ----------
  for (let i = 0; i < 5; i++) {
    caja(XF, 14.55, 0, 0.18 * (i + 1), 0.05 + i * 0.3, 1.6, 'ladrillo', i % 2 ? LAD2 : LAD);
  }
  caja(XF, 14.55, 0, 0.9, 1.6, ZS, 'ladrillo', LAD2);
  caja(XR, 14.55, 0, 0.9, ZS, 20.2, 'concreto', TECHO);
  ventana('der', 2.5, 3.05, 1.9, 3.6, XF, {vidrio: VOSC, marco: MARCO, grosor: 0.05});

  caja(14.43, 14.55, 0.9, 4.15, 1.75, 1.87, 'metal', NEGRO);
  caja(14.43, 14.55, 0.9, 4.45, 3.3, 3.42, 'metal', NEGRO);
  caja(XR, 14.55, 3.55, 3.63, 3.3, 3.38, 'metal', NEGRO);
  caja(XR, 14.55, 0.95, 1.02, 3.3, 3.38, 'metal', NEGRO);
  caja(XR, 14.55, 2.2, 2.26, 3.3, 3.38, 'metal', NEGRO);
  for (let i = 0; i < 11; i++) {
    const x = XR + 0.03 + i * 0.12;
    caja(x, x + 0.025, 0.9, 4.4, 3.32, 3.35, 'metal', NEGRO);
  }
  caja(13.5, 13.85, 1.9, 2.4, 3.27, 3.33, 'metal', 0x34322e);

  // sloping dark canopy
  const cx0 = XF, cx1 = 14.6;
  inclinado(cx0, cx1, 4.2, 1.5, 4.7, 4.2, 'metal', 0x4a4341);
  cuad([cx0, 4.1, 1.5], [cx1, 4.1, 1.5], [cx1, 4.6, 4.2], [cx0, 4.6, 4.2], 'metal', 0x39332f);
  caja(cx0, cx1, 4.04, 4.22, 1.46, 1.54, 'metal', 0x39332f);
  cuad([cx1, 4.1, 1.5], [cx1, 4.1, 4.2], [cx1, 4.7, 4.2], [cx1, 4.2, 1.5], 'metal', 0x39332f);
  caja(XR, cx1, 4.1, 4.7, 4.16, 4.22, 'metal', 0x39332f);
  for (let i = 1; i < 6; i++) {
    const x = cx0 + (cx1 - cx0) * i / 6;
    cuad([x - 0.02, 4.215, 1.5], [x + 0.02, 4.215, 1.5], [x + 0.02, 4.715, 4.2], [x - 0.02, 4.715, 4.2], 'metal', 0x2f2a27);
  }

  // downpipe beside the step
  caja(XF, XF + 0.06, 4.7, YP, 3.12, 3.19, 'metal', 0xa58a78);

  // ---------- Glazed penthouse with curved eaves ----------
  function invernadero(x0, x1, z0, n) {
    const ya = 14.8, yb = 15.08, yc = 15.24, z1 = z0 + 0.17, z2 = z0 + 0.6;
    caja(x0, x1, YP, ya, z0, ZS, 'vidrio', VOSC);
    caja(x0, x1, ya, yc, z2, ZS, 'vidrio', VOSC);
    inclinado(x0, x1, ya, z0, yb, z1, 'vidrio', 0x59626a);
    inclinado(x0, x1, yb, z1, yc, z2, 'vidrio', 0x6b737a);
    for (const x of [x0, x1]) {
      cuad([x, ya, z0], [x, ya, z2], [x, yc, z2], [x, yb, z1], 'vidrio', VOSC);
    }
    techo(x0, x1, z2, ZS, yc + 0.015, 'metal', 0x8d8b86);
    caja(x0, x1, YP, YP + 0.08, z0 - 0.04, z0, 'metal', MARCO);
    caja(x0, x1, ya - 0.03, ya + 0.04, z0 - 0.04, z0 + 0.02, 'metal', ALF);
    for (let i = 0; i <= n; i++) {
      const x = Math.min(x1 - 0.05, Math.max(x0, x0 + (x1 - x0) * i / n - 0.025));
      caja(x, x + 0.05, YP, ya, z0 - 0.04, z0, 'metal', MARCO);
      cuad([x, ya + 0.02, z0 - 0.01], [x + 0.05, ya + 0.02, z0 - 0.01], [x + 0.05, yb + 0.02, z1 - 0.01], [x, yb + 0.02, z1 - 0.01], 'metal', MARCO);
      cuad([x, yb + 0.02, z1 - 0.01], [x + 0.05, yb + 0.02, z1 - 0.01], [x + 0.05, yc + 0.02, z2], [x, yc + 0.02, z2], 'metal', MARCO);
    }
  }
  invernadero(XL + 0.06, XB - 0.04, 0.08, 10);
  invernadero(XB - 0.04, XF - 0.05, 0.98, 3);
  // frames on the exposed right side
  for (const z of [0.98, 2.05, 3.13]) caja(XF - 0.05, XF, YP, 14.85, z, z + 0.05, 'metal', MARCO);
  caja(XF - 0.05, XF, 14.78, 14.85, 0.98, ZS, 'metal', ALF);
  caja(XB - 0.04, XB, YP, 14.85, 0.08, 0.13, 'metal', MARCO);
  caja(XB - 0.04, XB, 14.78, 14.85, 0.08, 0.98, 'metal', ALF);
  // brick coping below the glass
  caja(XL, XB + 0.03, YP - 0.08, YP, -0.03, ZF, 'ladrillo', OSC);
  caja(XB, XF + 0.03, YP - 0.08, YP, ZF - 0.03, ZS, 'ladrillo', OSC);

  // ---------- Roof ----------
  techo(XL + 0.1, 10.9, ZS, ZT - 0.1, 15.22, 'concreto', TECHO);
  techo(11.05, XR - 0.15, ZS + 0.15, ZT - 0.15, 16, 'concreto', TECHO);
  caja(XL, XL + 0.18, 15.2, 15.55, 5.2, ZT, 'ladrillo', LAD);
  caja(XL, 10.9, 15.2, 15.55, ZT - 0.18, ZT, 'ladrillo', LAD);
  // stair and services block
  caja(5.5, 9.3, 15.2, 16.4, 4.6, 8.2, 'ladrillo', LAD);
  caja(5.45, 9.35, 16.4, 16.47, 4.55, 8.25, 'concreto', OSC);
  caja(4.9, 5.5, 15.2, 16, 4.9, 7.4, 'ladrillo', LAD);
  for (let i = 0; i < 4; i++) {
    pano('frente', 5.8 + i * 0.32, 6 + i * 0.32, 15.85, 16.2, 4.58, 'liso', 0x3a2a24);
  }
  // pale flared vent
  const va = [7.4, 8.0, 5.2, 5.8], vb = [7.2, 8.2, 5.0, 6.0], v0 = 16.45, v1 = 17.38, VC = 0xc9cbc4;
  cuad([va[0], v0, va[2]], [va[1], v0, va[2]], [vb[1], v1, vb[2]], [vb[0], v1, vb[2]], 'metal', VC);
  cuad([va[0], v0, va[3]], [va[1], v0, va[3]], [vb[1], v1, vb[3]], [vb[0], v1, vb[3]], 'metal', VC);
  cuad([va[0], v0, va[2]], [va[0], v0, va[3]], [vb[0], v1, vb[3]], [vb[0], v1, vb[2]], 'metal', VC);
  cuad([va[1], v0, va[2]], [va[1], v0, va[3]], [vb[1], v1, vb[3]], [vb[1], v1, vb[2]], 'metal', VC);
  techo(vb[0], vb[1], vb[2], vb[3], v1, 'metal', 0x9b9d97);

  // ---------- Left side and rear (inferred) ----------
  for (const [y0, y1] of pisos) {
    if (y0 > 6.4) ventana('izq', 6.6, 7.6, y0 + 0.3, y1, XL, {vidrio: VOSC, marco: MARCO, nx: 2});
    ventana('izq', 11.8, 13, y0 + 0.3, y1, XL, {vidrio: VOSC, marco: MARCO, nx: 2});
    ventana('fondo', 4.4, 7.6, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 4});
    ventana('fondo', 9, 12.2, y0, y1, ZT, {vidrio: VID, marco: MARCO, nx: 4});
    caja(4.3, 7.7, y0 - 0.08, y0, ZT, ZT + 0.08, 'concreto', ALF);
    caja(8.9, 12.3, y0 - 0.08, y0, ZT, ZT + 0.08, 'concreto', ALF);
  }
  ventana('fondo', 4.4, 7.6, 13.4, 14.7, ZT, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('fondo', 9, 12.2, 13.4, 14.7, ZT, {vidrio: VID, marco: MARCO, nx: 4});
  // rear ground-floor volume
  ventana('fondo', 1.2, 4.2, 1.5, 3.1, 26.2, {vidrio: VOSC, marco: MARCO, nx: 3, saliente: 0.05});
  ventana('fondo', 8.6, 11.8, 1.5, 3.1, 26.2, {vidrio: VOSC, marco: MARCO, nx: 3, saliente: 0.05});
  caja(5.8, 6.8, 0, 2.2, 26.2, 26.25, 'metal', MARCO);
}
