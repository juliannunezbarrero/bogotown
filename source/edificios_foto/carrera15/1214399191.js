export const medidas = { ancho: 31.4, fondo: 18.0, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd8d5cf, BL2 = 0xe2e0db, MA = 0x8c7067, MA2 = 0x755d55;
  const VI = 0x5f6c73, MC = 0xb9bab8, OSC = 0x3a3b3d, GR = 0x8f8f8c, ROJO = 0xa62b25;
  const XL = 11, XC0 = 20.8, XC1 = 22.8, XR = 31.2;
  const ZL = 1.5, ZR = 2.7, ZT = 3.9, ZB = 16.6;
  const H5 = 12.1, HR = 15.2, HP = 15.9;

  // ---------- Main volumes ----------
  caja(0.1, XL, 0, 4.4, 0.3, 14.5, 'liso', BL2);            // low left wing
  caja(XL, XR, 0, 4.2, 0.3, ZR, 'liso', BL2);               // ground floor projecting in front
  caja(XL, XR, 0, H5, ZR, ZB, 'ladrillo', BL);              // tower
  caja(XL, XC0, 4.2, HR, ZL, ZR, 'ladrillo', BL);           // left bay, further forward
  caja(XL, XC0, H5, HR, ZR, ZT, 'ladrillo', BL);
  caja(XC0, XC1, H5, HR, ZR, ZT, 'ladrillo', MA);
  caja(XL, XR, H5, HR, ZT, ZB, 'ladrillo', BL);             // top floor

  // ---------- Curved transition between the two bays ----------
  const N = 8;
  const zc = t => ZL + (ZR - ZL) * (1 - Math.cos(Math.PI * t)) / 2;
  function curva(y0, y1, off, mat, col, tapas) {
    for (let i = 0; i < N; i++) {
      const xa = XC0 + (XC1 - XC0) * i / N, xb = XC0 + (XC1 - XC0) * (i + 1) / N;
      const za = zc(i / N), zb = zc((i + 1) / N);
      cuad([xa, y0, za - off], [xb, y0, zb - off], [xb, y1, zb - off], [xa, y1, za - off], mat, col);
      if (tapas) {
        cuad([xa, y1, za - off], [xb, y1, zb - off], [xb, y1, ZR], [xa, y1, ZR], mat, col);
        cuad([xa, y0, za - off], [xb, y0, zb - off], [xb, y0, ZR], [xa, y0, ZR], mat, col);
      }
    }
  }
  curva(4.2, 11.7, 0, 'ladrillo', BL, false);
  curva(11.7, HP, 0.2, 'ladrillo', MA, true);

  // ---------- Top brown storey, left bay ----------
  caja(XL, XC0, 11.7, HP, ZL - 0.2, ZL, 'ladrillo', MA);
  ventana('frente', 11.5, 20.3, 12.95, 14.55, ZL - 0.2, {vidrio: VI, marco: MC, nx: 6, ny: 1});
  caja(11.4, 20.4, 12.82, 12.95, ZL - 0.32, ZL - 0.2, 'liso', MA2);

  // ---------- Top brown storey, right bay with recessed terrace ----------
  caja(XC1, XR, 11.7, 12.95, ZR - 0.2, ZR, 'ladrillo', MA);
  caja(XC1, XR, 14.6, HP, ZR - 0.2, ZT, 'ladrillo', MA);
  caja(30.3, XR, 12.1, 14.6, ZR - 0.2, ZT, 'ladrillo', MA);
  caja(26.4, 26.7, 12.1, 14.6, ZR - 0.1, ZR + 0.25, 'ladrillo', MA);
  ventana('frente', 23.1, 30.1, 12.3, 14.5, ZT, {vidrio: VI, marco: MC, nx: 5, ny: 1});

  // ---------- Intermediate storeys ----------
  const pisos = [[4.65, 5.95], [7.2, 8.75], [10.05, 11.55]];
  pisos.forEach((p, k) => {
    ventana('frente', 11.6, 19.7, p[0], p[1], ZL, {vidrio: k === 2 ? 0x8a9496 : VI, marco: MC, nx: 5, ny: 1});
    caja(11.4, 19.9, p[0] - 0.16, p[0], ZL - 0.14, ZL, 'liso', MA);
    ventana('frente', 23.0, 30.2, p[0], p[1], ZR, {vidrio: k === 0 ? VI : 0x89938f, marco: MC, nx: 5, ny: 1});
  });
  // brown spandrels on the right bay
  [[6.0, 7.1], [8.85, 9.95]].forEach(b => {
    caja(XC1, XR, b[0], b[1], ZR - 0.2, ZR, 'ladrillo', MA);
  });
  // brown pier at the right end
  caja(30.4, XR, 4.2, 11.7, ZR - 0.2, ZR, 'ladrillo', MA2);

  // ---------- Left side: white wall with a brown crown ----------
  caja(XL - 0.12, XL, 14.75, HP, ZL - 0.2, ZB, 'ladrillo', MA);
  [5.0, 7.5, 10.2, 12.7].forEach(y => {
    ventana('izq', 12.6, 13.8, y, y + 1.2, XL, {vidrio: VI, marco: MC, nx: 2});
    ventana('izq', 15.0, 15.9, y, y + 1.2, XL, {vidrio: VI, marco: MC});
  });
  caja(XL - 0.06, XL, 11.75, 11.9, ZL, ZB, 'liso', 0xc4c0b9);

  // ---------- Right side ----------
  caja(XR, XR + 0.12, 4.2, HP, ZR - 0.2, 7.2, 'ladrillo', MA2);
  caja(XR, XR + 0.12, 14.75, HP, 7.2, ZB, 'ladrillo', MA);
  [4.8, 7.3, 10.1, 12.8].forEach(y => {
    ventana('der', 8.4, 10.2, y, y + 1.3, XR, {vidrio: VI, marco: MC, nx: 2});
    ventana('der', 12.4, 14.2, y, y + 1.3, XR, {vidrio: VI, marco: MC, nx: 2});
  });

  // ---------- Back ----------
  caja(XL, XR, 14.75, HP, ZB, ZB + 0.12, 'ladrillo', MA);
  [1.3, 4.8, 7.3, 10.1, 12.8].forEach(y => {
    for (let i = 0; i < 6; i++) {
      const x = 12.2 + i * 3.2;
      ventana('fondo', x, x + 1.9, y, y + 1.35, ZB, {vidrio: VI, marco: MC, nx: 2});
    }
  });
  ventana('fondo', 2, 4, 1.4, 2.8, 14.5, {vidrio: VI, marco: MC, nx: 2});
  ventana('fondo', 6.5, 8.5, 1.4, 2.8, 14.5, {vidrio: VI, marco: MC, nx: 2});

  // ---------- Roof ----------
  techo(XL, XR, ZT, ZB, HR + 0.02, 'concreto', 0x8b8883);
  techo(XL, XC1, ZR, ZT, HR + 0.02, 'concreto', 0x8b8883);
  caja(XL, XL + 0.18, HR, HP, ZL, ZB, 'ladrillo', MA);
  caja(XR - 0.18, XR, HR, HP, ZT, ZB, 'ladrillo', MA);
  caja(XL, XR, HR, HP, ZB - 0.18, ZB, 'ladrillo', MA);
  caja(13.5, 17.2, HR, 17.0, 11.6, 15.2, 'ladrillo', MA);
  caja(13.35, 17.35, 17.0, 17.12, 11.45, 15.35, 'concreto', GR);
  pano('frente', 14.8, 15.7, HR, 16.9, 11.58, 'metal', 0x6c6e70);
  caja(12.0, 12.6, HR, 16.6, 13.4, 14.0, 'concreto', GR);
  caja(11.9, 12.7, 16.6, 16.7, 13.3, 14.1, 'metal', 0x77797a);
  // satellite dish
  caja(12.45, 12.53, HR, 16.3, 6.5, 6.58, 'metal', 0x9a9c9d);
  cuad([12.0, 16.1, 6.4], [12.95, 16.1, 6.4], [12.85, 16.85, 6.75], [12.1, 16.85, 6.75], 'metal', 0xc9cbcc);
  caja(12.45, 12.53, 16.2, 16.5, 6.42, 6.62, 'metal', 0x9a9c9d);
  // aerial
  caja(13.2, 13.25, HR, 17.75, 4.6, 4.65, 'metal', 0x77797a);
  caja(12.7, 13.75, 17.55, 17.59, 4.6, 4.65, 'metal', 0x77797a);
  caja(12.85, 13.6, 17.25, 17.29, 4.6, 4.65, 'metal', 0x77797a);

  // ---------- Low wing roof and white fascia ----------
  techo(0.1, XL, 0.3, 14.5, 4.42, 'concreto', 0x979590);
  caja(0.1, XL, 4.4, 4.85, 0.3, 0.5, 'liso', BL2);
  caja(0.1, 0.3, 4.4, 4.85, 0.5, 14.5, 'liso', BL);
  caja(0.1, XL, 4.4, 4.85, 14.3, 14.5, 'liso', BL);
  caja(0.1, XR, 3.1, 4.2, 0.0, 0.3, 'liso', BL2);
  caja(0.1, XR, 3.0, 3.1, -0.1, 0.3, 'liso', 0xa9a7a2);
  techo(XL, XR, 0.3, ZR, 4.22, 'concreto', 0x979590);

  // ---------- Shopfronts ----------
  // piers
  [0.1, 4.1, 7.9, 11.7, 15.5, 19.3, 23.1, 27.0, 30.8].forEach(x => {
    caja(x, x + 0.4, 0, 3.0, 0.08, 0.3, 'concreto', 0xb5b2ac);
  });
  // white entrance with metal shutter
  pano('frente', 0.5, 4.1, 0, 3.0, 0.28, 'liso', 0xc9c7c2);
  pano('frente', 0.8, 2.6, 0, 2.5, 0.26, 'metal', 0x77797b);
  for (let i = 1; i < 8; i++) caja(0.8, 2.6, i * 0.31, i * 0.31 + 0.03, 0.22, 0.26, 'metal', 0x5e6062);
  ventana('frente', 2.9, 3.9, 0.05, 2.5, 0.28, {vidrio: 0x3f484d, marco: OSC});
  // dark opening and commercial units
  function local(a0, a1, color, toldo) {
    pano('frente', a0, a1, 0, 3.0, 0.28, 'liso', OSC);
    ventana('frente', a0 + 0.1, a1 - 1.25, 0.45, 2.35, 0.27, {vidrio: 0x46525a, marco: 0x55585a, nx: 2});
    ventana('frente', a1 - 1.15, a1 - 0.1, 0.03, 2.35, 0.27, {vidrio: 0x3d474d, marco: 0x55585a});
    caja(a0, a1, 2.42, 3.0, 0.02, 0.28, 'liso', color);
    caja(a0, a1, 0, 0.42, 0.18, 0.28, 'liso', color);
    if (toldo) {
      inclinado(a0, a1, 2.35, -0.95, 2.85, 0.02, 'liso', color);
      pano('frente', a0, a1, 2.15, 2.35, -0.95, 'liso', color);
    }
  }
  local(4.5, 7.9, 0x5b5553, false);
  local(8.3, 11.7, ROJO, true);
  local(12.1, 15.5, 0xb5382c, true);
  local(15.9, 19.3, ROJO, false);
  local(19.7, 23.1, 0x6b5148, false);
  // residential entrance
  pano('frente', 23.5, 27.0, 0, 3.0, 0.28, 'ladrillo', MA);
  ventana('frente', 24.2, 26.3, 0.03, 2.5, 0.28, {vidrio: 0x46525a, marco: MC, nx: 2});
  caja(23.9, 26.6, 2.65, 2.8, -0.7, 0.28, 'concreto', GR);
  local(27.4, 30.8, 0x77736d, false);
}
