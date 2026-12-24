export const medidas = { ancho: 10.6, fondo: 31.5, alto: 29.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb9a88e, BAND = 0xaaa295, BAND2 = 0xbdb5a7, DARK = 0x4b4741;
  const GLASS = 0x5f879f, FRAME = 0x2b3035, PALE = 0xc3cabf, CONC = 0x8d877c;
  const L = [4.6, 7.9, 10.9, 13.9, 16.9, 19.9, 24.1, 28.5];
  const X0 = 0.4, XN = 8.5, XB = 8.4, R = 10.0;
  const ZN = 2.2, ZE = 25.7, ZF = 31.3;
  const bayF = 2.03, xP = 6.49;
  const zs = [2.2, 5.2, 8.2, 11.7, 15.2, 18.7, 22.2];

  // ---------- main volumes ----------
  caja(X0, 8.2, 0, 4.4, 1.6, ZF, 'concreto', 0x68625a);
  caja(X0, XB, 4.3, 19.6, 0.55, ZF, 'ladrillo', BRICK);
  caja(X0, XB, 19.5, 28.2, 1.9, ZE, 'ladrillo', BRICK);
  caja(X0, XB, 19.5, 23.9, ZE, ZF, 'ladrillo', BRICK);

  // ---------- slabs and double cornices ----------
  for (let i = 0; i < L.length; i++) {
    const zb = i === 7 ? ZE + 0.3 : 31.4;
    const y = L[i];
    caja(0.32, R + 0.08, y - 0.45, y - 0.15, -0.08, zb - 0.05, 'concreto', BAND);
    caja(0.25, R + 0.22, y - 0.15, y, -0.24, zb, 'concreto', BAND2);
  }

  // ---------- ground floor ----------
  for (let b = 0; b < 4; b++) {
    const a = X0 + b * bayF;
    caja(a, a + 0.45, 0, 4.2, 0, 1.7, 'concreto', CONC);
    if (b < 3) {
      ventana('frente', a + 0.5, a + bayF - 0.05, 0.25, 3.3, 1.6, {vidrio: 0x3f5058, marco: FRAME, nx: 2, ny: 2});
      caja(a + 0.45, a + bayF, 3.4, 4.2, 0.3, 1.7, 'ladrillo', 0x8a5f4a);
    }
  }
  caja(6.94, XB, 0, 4.2, 0.25, 1.7, 'ladrillo', 0x9c8570);
  caja(9.45, 9.95, 0, 4.2, 0.1, 0.6, 'concreto', CONC);
  for (let k = 0; k < zs.length; k++) {
    const z = zs[k], zn = k < 6 ? zs[k + 1] : ZE;
    caja(9.4, 9.95, 0, 4.2, z, z + 0.5, 'concreto', CONC);
    caja(8.1, 9.7, 3.5, 4.2, z + 0.5, zn, 'ladrillo', 0x8a5f4a);
    ventana('der', z + 0.5, zn - 0.1, 0.2, 3.3, 8.2, {vidrio: 0x3f5058, marco: FRAME, nx: 3});
  }
  caja(8.1, 9.95, 0, 4.2, ZE, ZF, 'concreto', 0x9a9387);
  ventana('der', 26.3, 28.3, 0.1, 3.1, 9.95, {vidrio: 0x3f5058, marco: FRAME, nx: 2});
  pano('der', 28.8, 30.9, 0.05, 3.1, 9.97, 'metal', 0x54585a);

  // ---------- upper floors ----------
  for (let i = 0; i < 7; i++) {
    const y0 = L[i], y1 = L[i + 1] - 0.45, tall = i >= 5;

    // front: solid brick corner panel, then the grid of deep bays
    caja(xP, XN, y0, y1, 0, ZN, 'ladrillo', BRICK);
    for (let b = 0; b < 3; b++) {
      const a = X0 + b * bayF;
      caja(a, a + 0.42, y0, y1, 0, tall ? 2.0 : 0.65, 'ladrillo', BRICK);
      if (tall) {
        pano('frente', a + 0.42, a + bayF, y0, y1, 1.87, 'concreto', DARK);
      } else {
        ventana('frente', a + 0.47, a + bayF - 0.05, y0 + 0.12, y1 - 0.08, 0.55, {vidrio: GLASS, marco: FRAME, nx: 2});
      }
    }

    // open corner: small window on its side wall, pale back wall
    ventana('der', 0.75, 1.55, y0 + 0.95, y0 + 2.1, XN, {vidrio: 0x4a5f68, marco: FRAME});
    if (i > 0) pano('frente', XN, R - 0.02, y0, y1, ZN - 0.02, 'liso', tall ? 0xa39a8a : PALE);

    // long side, first two bays
    if (!tall) {
      caja(XB - 0.1, R, y0, y1, ZN, 8.2, 'ladrillo', BRICK);
      for (let k = 0; k < 2; k++) {
        const z = zs[k] + 0.55;
        ventana('der', z, z + 1.95, y0 + 0.75, y1 - 0.12, R, {vidrio: 0x6f9db8, marco: FRAME, nx: 2});
        pano('der', z, z + 1.95, y0 + 0.08, y0 + 0.73, R + 0.02, 'liso', 0xc2c5c3);
      }
    }

    // long side, deep recessed bays
    for (let k = tall ? 0 : 2; k < zs.length; k++) {
      const z = zs[k], zn = k < 6 ? zs[k + 1] : ZE;
      const w = tall ? 0.85 : 0.55;
      caja(XB - 0.1, R, y0, y1, z, z + w, 'ladrillo', BRICK);
      if (tall) {
        pano('der', z + w, zn, y0, y1, XB + 0.03, 'concreto', (k + i) % 4 === 1 ? 0x8f897e : DARK);
      } else {
        ventana('der', z + w + 0.1, zn - 0.1, y0 + 0.08, y1 - 0.1, XB, {vidrio: GLASS, marco: FRAME, nx: 3});
        if (i < 2) {
          // brick balcony parapets of the lower floors
          const half = (zn - z - w) * 0.62;
          caja(R - 0.15, R + 0.16, y0, y0 + 1.15, z + w - 0.2, z + w + half, 'ladrillo', 0xc0ae94);
          baranda('der', z + w + half, zn, y0, R - 0.05, {alto: 1.05, color: 0x4a4d4f, vidrio: 0x9db4b8});
        }
      }
    }

    // long side, end section with two flush windows
    if (i < 5) {
      caja(XB - 0.1, R, y0, y1, ZE, ZF, 'ladrillo', BRICK);
      for (let k = 0; k < 2; k++) {
        const z = ZE + 0.5 + k * 2.65;
        ventana('der', z, z + 1.8, y0 + 0.55, y1 - 0.12, R, {vidrio: 0x6f9db8, marco: FRAME, nx: 2});
      }
    } else if (i === 5) {
      caja(XB - 0.1, R, y0, y1, ZE, ZE + 0.7, 'ladrillo', BRICK);
      caja(XB - 0.1, R, y0, y1, 28.3, 28.8, 'ladrillo', BRICK);
      caja(XB - 0.1, R, y0, y1, 30.8, ZF, 'ladrillo', BRICK);
      pano('der', ZE + 0.7, 28.3, y0, y1, XB + 0.03, 'concreto', DARK);
      pano('der', 28.8, 30.8, y0, y1, XB + 0.03, 'concreto', 0x5d4a3e);
    } else {
      caja(XB - 0.1, R, y0, y1, ZE - 0.4, ZE, 'ladrillo', BRICK);
    }

    // rear facade
    if (i < 6) {
      for (let k = 0; k < 3; k++) {
        const a = 1.2 + k * 2.4;
        ventana('fondo', a, a + 1.6, y0 + 0.8, y0 + 2.5, ZF, {vidrio: GLASS, marco: FRAME, nx: 2});
      }
    } else {
      for (let k = 0; k < 3; k++) {
        const a = 1.2 + k * 2.4;
        ventana('fondo', a, a + 1.6, y0 + 0.4, y0 + 2.6, ZE, {vidrio: GLASS, marco: FRAME, nx: 2});
      }
    }
  }

  // coloured party panels visible inside two balconies
  caja(XB, R - 0.1, L[2], L[3] - 0.45, 18.4, 18.7, 'liso', 0xb5652c);
  caja(XB, R - 0.1, L[3], L[4] - 0.45, 21.9, 22.2, 'liso', 0x6f9a45);

  // ---------- roof ----------
  techo(0.6, 9.8, 0.2, ZE, 28.52, 'concreto', 0x8f8b84);
  const yt = 28.5;
  caja(0.35, R + 0.1, yt, yt + 0.35, -0.1, 0.12, 'concreto', BAND2);
  caja(R - 0.12, R + 0.1, yt, yt + 0.35, 0.12, ZE + 0.2, 'concreto', BAND2);
  caja(0.35, 0.57, yt, yt + 0.35, 0.12, ZE + 0.2, 'concreto', BAND2);
  caja(0.57, R - 0.12, yt, yt + 0.35, ZE, ZE + 0.2, 'concreto', BAND2);
  caja(2.2, 5.4, yt, 29.7, 12.5, 17.0, 'concreto', 0x9b958a);
  techo(0.6, 9.8, ZE + 0.35, 31.2, 24.12, 'concreto', 0x8f8b84);
  baranda('der', ZE + 0.35, 31.2, 24.1, R, {alto: 1.0, color: 0x5a5d60});
  baranda('fondo', 0.5, R, 24.1, 31.25, {alto: 1.0, color: 0x5a5d60});

  // ---------- sales billboard on its steel structure ----------
  const b0 = 3.4, b1 = 9.6, bp = 10.44;
  caja(10.28, 10.42, 2.6, 13.4, b0, b1, 'metal', 0x3a4148);
  for (const z of [b0 + 0.2, 6.4, b1 - 0.35]) {
    caja(10.26, 10.4, 0, 2.7, z, z + 0.15, 'metal', 0x2f4a6b);
    for (const y of [5.3, 8.6, 11.6]) caja(9.9, 10.3, y, y + 0.12, z, z + 0.12, 'metal', 0x2f4a6b);
  }
  const RED = 0xb3202c, W = 0xffffff;
  pano('der', b0, b1, 10.4, 13.4, bp - 0.01, 'liso', RED);
  aviso('der', b0 + 0.3, b1 - 1.4, 12.3, 13.2, bp, 'Apartamento', {fondo: RED, tinta: W});
  aviso('der', b0 + 0.3, b1 - 2.2, 11.4, 12.25, bp, 'modelo', {fondo: RED, tinta: W});
  aviso('der', b0 + 0.3, b1 - 1.8, 10.65, 11.3, bp, '1 y 2 alcobas', {fondo: RED, tinta: W});
  pano('der', b0, b1, 4.4, 10.4, bp - 0.01, 'liso', 0x8c8d8b);
  pano('der', b0, b0 + 2.3, 6.6, 9.6, bp, 'liso', 0x34383a);
  pano('der', b0 + 0.3, b1 - 1.6, 5.7, 6.2, bp, 'liso', 0xd9d8d3);
  pano('der', b0 + 0.6, b1 - 2.0, 4.6, 5.7, bp, 'liso', 0x494744);
  aviso('der', b1 - 2.4, b1 - 0.6, 7.4, 10.2, bp, 'g', {fondo: 0x8c8d8b, tinta: W});
  pano('der', b0, b1, 2.6, 4.4, bp - 0.01, 'liso', RED);
  aviso('der', b0 + 0.2, b0 + 3.5, 3.85, 4.3, bp, 'Sala de ventas', {fondo: RED, tinta: W});
  aviso('der', b0 + 0.2, b0 + 3.5, 2.8, 3.8, bp, '314 472 4117', {fondo: RED, tinta: W});
  pano('der', b1 - 2.2, b1 - 0.2, 2.8, 4.2, bp, 'liso', 0xe3c62f);
}
