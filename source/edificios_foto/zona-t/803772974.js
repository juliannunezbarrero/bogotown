export const medidas = { ancho: 13.6, fondo: 10.9, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRONCE = 0x6a5b45, OSCURO = 0x3b342c, NEGRO = 0x1b1c22, ORO = 0xa58a50;
  const VID = 0x3f4a50, VIDCLARO = 0xc2cfc3, MURO = 0x8d8a82, PLATA = 0xd6d6da;
  const XR = 8.2, ZF = 0.8, ZS = 6.2, XE = 13.45, ZB = 10.75, H = 5.5;

  // main volumes: front body and set-back right wing
  caja(0, XR, 0, H, ZF, ZB, 'liso', MURO);
  caja(XR, XE, 0, H, ZS, ZB, 'liso', MURO);
  techo(0.02, XR, ZF, ZB, H + 0.02, 'concreto', 0x77756f);
  techo(XR, XE - 0.02, ZS, ZB, H + 0.02, 'concreto', 0x77756f);

  // box projecting a distance d from a street-side wall
  function sal(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }

  function fachada(cara, a0, a1, p, yBase, nBajo, nAlto, puerta){
    // ground floor glazing with bronze posts
    const w = (a1 - a0) / nBajo;
    for (let i = 0; i < nBajo; i++){
      const b0 = a0 + i * w, b1 = b0 + w;
      if (i === puerta){
        ventana(cara, b0 + 0.08, b1 - 0.08, 0.05, 2.5, p, {vidrio: 0x2f383d, marco: OSCURO, grosor: 0.09, nx: 2, ny: 1});
        ventana(cara, b0 + 0.08, b1 - 0.08, 2.55, 3.36, p, {vidrio: VID, marco: BRONCE});
        const m = (b0 + b1) / 2;
        sal(cara, m - 0.14, m - 0.1, 0.9, 1.6, p, 0.12, 'metal', ORO);
        sal(cara, m + 0.1, m + 0.14, 0.9, 1.6, p, 0.12, 'metal', ORO);
      } else {
        ventana(cara, b0 + 0.05, b1 - 0.05, yBase, 3.36, p, {vidrio: VID, marco: BRONCE, grosor: 0.06});
      }
    }
    for (let i = 0; i <= nBajo; i++){
      const c = a0 + i * w;
      sal(cara, Math.max(a0, c - 0.07), Math.min(a1, c + 0.07), 0, 3.4, p, 0.13, 'metal', BRONCE);
    }
    sal(cara, a0, a1, 3.32, 3.42, p, 0.17, 'metal', BRONCE);

    // black sign band
    sal(cara, a0, a1, 3.42, 4.1, p, 0.22, 'liso', NEGRO);
    const np = Math.max(2, Math.round((a1 - a0) / 1.4));
    for (let i = 1; i < np; i++){
      const c = a0 + (a1 - a0) * i / np;
      sal(cara, c - 0.008, c + 0.008, 3.44, 4.08, p, 0.227, 'liso', 0x34353d);
    }

    // narrow dark clerestory
    pano(cara, a0, a1, 4.1, 4.34, cara === 'frente' ? p - 0.03 : p + 0.03, 'vidrio', 0x34403f);
    sal(cara, a0, a1, 4.32, 4.42, p, 0.2, 'metal', BRONCE);

    // pale glass panels of the upper level
    const u = (a1 - a0) / nAlto;
    for (let i = 0; i < nAlto; i++){
      ventana(cara, a0 + i * u + 0.01, a0 + (i + 1) * u - 0.01, 4.42, 5.48, p, {vidrio: VIDCLARO, marco: 0x8b9184, grosor: 0.025, saliente: 0.05});
      if (i > 0) sal(cara, a0 + i * u - 0.02, a0 + i * u + 0.02, 4.1, 4.34, p, 0.08, 'metal', BRONCE);
    }
  }

  fachada('frente', 0, XR, ZF, 1.1, 5, 6, -1);
  fachada('der', ZF, ZS, XR, 0.3, 3, 4, -1);
  fachada('frente', XR + 0.25, XE, ZS, 0.3, 3, 4, 1);

  // corner posts
  caja(XR, XR + 0.2, 0, H, ZF - 0.13, ZF + 0.07, 'metal', BRONCE);

  // cornice and parapet
  caja(0, XR + 0.25, 5.48, 5.68, ZF - 0.3, ZF + 0.15, 'metal', OSCURO);
  caja(0, XR + 0.27, 5.68, 5.84, ZF - 0.36, ZF + 0.15, 'metal', 0x5a5043);
  caja(XR - 0.15, XR + 0.25, 5.48, 5.84, ZF + 0.15, ZS, 'metal', OSCURO);
  caja(XR - 0.15, XE, 5.48, 5.84, ZS - 0.25, ZS + 0.15, 'metal', OSCURO);
  caja(0, 0.15, 5.48, 5.84, ZF + 0.15, ZB, 'liso', MURO);
  caja(XE - 0.15, XE, 5.48, 5.84, ZS + 0.15, ZB, 'liso', MURO);
  caja(0.15, XE - 0.15, 5.48, 5.84, ZB - 0.15, ZB, 'liso', MURO);

  // DISRUPT raised lettering
  const zc = ZF - 0.22, zl = zc - 0.07;
  const y0 = 3.56, y1 = 3.96, t = 0.075, ym = (y0 + y1) / 2;
  const tr = (a, b, c, d) => caja(a, b, c, d, zl, zc, 'liso', PLATA);
  let x = 1.5;
  const L = 0.66, G = 0.1;
  // D
  tr(x, x + L - 0.06, y1 - t, y1);
  tr(x, x + L - 0.06, y0, y0 + t);
  tr(x + L - t, x + L, y0 + 0.05, y1 - 0.05);
  tr(x, x + t, y0 + t, y1 - 0.15);
  x += L + G;
  // I
  tr(x, x + t, y0, y1);
  x += t + G;
  // S
  tr(x + 0.04, x + L, y1 - t, y1);
  tr(x + 0.04, x + L - 0.04, ym - t / 2, ym + t / 2);
  tr(x, x + L - 0.04, y0, y0 + t);
  tr(x, x + t, ym, y1 - 0.04);
  tr(x + L - t, x + L, y0 + 0.04, ym);
  x += L + G;
  // R
  tr(x, x + L - 0.04, y1 - t, y1);
  tr(x + 0.12, x + L - 0.04, ym - t / 2, ym + t / 2);
  tr(x + L - t, x + L, ym, y1 - 0.04);
  tr(x, x + t, y0, y1 - 0.14);
  cuad([x + 0.28, ym, zl], [x + 0.4, ym, zl], [x + L, y0, zl], [x + L - 0.13, y0, zl], 'liso', PLATA);
  x += L + G;
  // U
  tr(x, x + t, y0 + 0.04, y1);
  tr(x + L - t, x + L, y0 + 0.04, y1);
  tr(x + 0.04, x + L - 0.04, y0, y0 + t);
  x += L + G;
  // P
  tr(x, x + L - 0.04, y1 - t, y1);
  tr(x + t, x + L - 0.04, ym - t, ym);
  tr(x + L - t, x + L, ym - 0.03, y1 - 0.04);
  tr(x, x + t, y0, y1 - 0.13);
  x += L + G;
  // T
  tr(x, x + L, y1 - t, y1);
  tr(x + L / 2 - t / 2, x + L / 2 + t / 2, y0, y1 - t);

  // front planter: gold panels with tiger stripes
  caja(0, XR, 0, 0.14, 0.02, ZF, 'ladrillo', 0x80604f);
  caja(0, XR, 0.14, 1.12, 0.05, ZF, 'liso', ORO);
  caja(0, XR, 1.1, 1.16, 0.02, 0.12, 'metal', 0x8b7240);
  caja(0, XR, 0.14, 0.19, 0.02, 0.06, 'metal', 0x8b7240);
  caja(0, XR, 0.93, 0.96, 0.03, 0.06, 'metal', 0x7a6439);
  for (let i = 0; i < 4; i++){
    const c = XR * (i + 0.5) / 4;
    aviso('frente', c - 0.55, c + 0.55, 0.97, 1.09, 0.035, 'EXCENTRICA', {fondo: ORO, tinta: 0x3a2d18});
  }
  const zs = 0.038;
  const nS = 46, paso = (XR - 0.3) / nS;
  for (let i = 0; i < nS; i++){
    const c = 0.08 + i * paso;
    const v = (i * 7) % 5, k = (i * 3) % 4;
    const corte = 0.48 + v * 0.045;
    // tapering slanted stripes, upper and lower rows
    cuad([c, corte + 0.02, zs], [c + 0.05, corte - 0.05, zs], [c + 0.17, 0.92, zs], [c + 0.08 + k * 0.007, 0.92, zs], 'liso', 0x211d19);
    cuad([c + 0.01, 0.2, zs], [c + 0.09, 0.2, zs], [c + 0.16, corte - 0.09, zs], [c + 0.08, corte - 0.02 - k * 0.02, zs], 'liso', 0x211d19);
  }

  // planted hedge in the planter
  const verdes = [0x4f6b2c, 0x64803a, 0x3f5926, 0x78914a];
  caja(0.05, XR - 0.05, 1.1, 1.42, 0.14, 0.66, 'liso', 0x3b5224);
  for (let i = 0; i < 40; i++){
    const c = 0.08 + i * (XR - 0.45) / 39;
    const h = 1.5 + ((i * 5) % 7) * 0.04;
    const z = 0.09 + ((i * 3) % 4) * 0.05;
    caja(c, c + 0.27, 1.22, h, z, z + 0.34, 'liso', verdes[(i * 3 + (i % 5)) % 4]);
  }

  // rear facade: simple service openings
  for (let i = 0; i < 4; i++){
    const a = 1.2 + i * 3.1;
    ventana('fondo', a, a + 1.5, 3.9, 4.9, ZB, {vidrio: VID, marco: OSCURO, nx: 2});
    if (i !== 2) ventana('fondo', a, a + 1.5, 1.2, 2.4, ZB, {vidrio: VID, marco: OSCURO, nx: 2});
  }
  caja(7.4, 8.4, 0, 2.2, ZB, ZB + 0.04, 'metal', 0x4a4b4c);

  // roof equipment
  caja(2.2, 3.6, H, 6.45, 7.8, 8.9, 'metal', 0x9a9c9b);
  caja(2.35, 3.45, 6.45, 6.6, 7.95, 8.75, 'metal', 0x55585a);
  caja(4.3, 5.3, H, 6.25, 8, 8.8, 'metal', 0xa5a7a5);
  caja(9.8, 11.4, H, 6.2, 8.2, 9.4, 'concreto', 0x8b8880);
  caja(3, 5.6, H, 5.72, 3.2, 5.2, 'metal', OSCURO);
  techo(3.1, 5.5, 3.3, 5.1, 5.74, 'vidrio', 0x7d9093);
}
