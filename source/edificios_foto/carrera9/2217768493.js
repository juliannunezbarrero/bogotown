export const medidas = { ancho: 21.2, fondo: 73.4, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xc08468, LAD2 = 0xa9694c, CON = 0xa3a4a6, CON2 = 0xb7b6b1, SOF = 0xc4c1bb;
  const NAR = 0xb9683c, AMA = 0xd3b465, NEG = 0x2b2e33, VID = 0x5f7484, CLA = 0xd5dfe4;
  const H = 2.75, Y1 = 3.0, N = 8, YT = Y1 + N * H;   // YT = 25: underside of the roof
  const ZB = 40, ZR = 1.8;
  const XA = 2.0, XL = 3.6, XS = 8.7, XC = 11.7, XD = 12.0, XK = 18.2, XR = 20.9;
  const B = k => Y1 + (k - 1) * H;
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Ground floor ----------
  caja(XA, 19.9, 0, Y1, 1.8, ZB, 'ladrillo', LAD2);
  caja(19.9, XR, 0, Y1, 1.8, 10, 'ladrillo', LAD2);
  caja(2.6, 12.2, 0, Y1, 0.9, 1.8, 'ladrillo', LAD2);
  caja(20.0, XR, 0, Y1, 0.9, 1.8, 'ladrillo', LAD2);
  caja(2.6, 12.2, 0, 0.22, 0.84, 0.9, 'ladrillo', LAD);
  // ventilation grille
  caja(10.6, 11.9, 2.6, 2.92, 0.86, 0.9, 'metal', 0x2a2624);
  for (let i = 0; i < 3; i++) pano('frente', 10.65, 11.85, 2.66 + i * 0.09, 2.69 + i * 0.09, 0.85, 'metal', 0x55504c);
  // glazed lobby with frosted stripes
  ventana('frente', 12.2, 20.0, 0.1, 2.95, 1.75, {vidrio: 0x5b6c6c, marco: 0x8f9a9a, grosor: 0.05, saliente: 0.05, nx: 7, ny: 1});
  pano('frente', 12.3, 17.4, 0.75, 1.3, 1.68, 'liso', 0xa9b8b5);
  for (let i = 0; i < 4; i++) pano('frente', 12.3, 17.4, 0.3 + i * 0.11, 0.35 + i * 0.11, 1.68, 'liso', 0xa9b8b5);
  // entrance door
  caja(17.6, 17.66, 0, 2.5, 1.66, 1.76, 'metal', 0x9da3a5);
  caja(19.3, 19.36, 0, 2.5, 1.66, 1.76, 'metal', 0x9da3a5);
  caja(18.4, 18.44, 0.8, 1.6, 1.64, 1.76, 'metal', 0xc5c8c9);

  // low glazed pavilion on the left
  caja(0, XA, 0, 2.75, 2.4, 10, 'ladrillo', LAD);
  caja(0, XA, 2.75, 2.95, 2.32, 10, 'ladrillo', LAD);
  ventana('frente', 0.15, 1.95, 0.05, 2.65, 2.4, {vidrio: 0x5b6c70, marco: 0x9aa3a3, grosor: 0.04, nx: 3, ny: 1});
  pano('frente', 0.2, 1.9, 0.95, 1.45, 2.32, 'liso', 0x9fafb0);
  for (let i = 0; i < 3; i++) pano('frente', 0.2, 1.9, 0.5 + i * 0.13, 0.55 + i * 0.13, 2.32, 'liso', 0x303a3d);

  // ---------- Tower massing ----------
  caja(XA, 11, Y1, YT, 4, ZB, 'ladrillo', LAD2);
  caja(11, XR, Y1, YT, 4, 10, 'concreto', CON);
  caja(11, 19.9, Y1, YT, 10, ZB, 'concreto', CON);
  caja(XA, XL, Y1, YT, ZR, 4, 'ladrillo', LAD2);
  caja(XL, XK, Y1, YT, ZR, 4, 'concreto', CON);
  caja(XL, XS, Y1, YT, 0, ZR, 'concreto', CON);
  sof(XL, XS, 0, ZR, Y1 - 0.01, SOF);
  // long column between the two front bays
  caja(XC, XD, Y1, YT, 0.12, 0.45, 'concreto', CON);

  // formwork joints on the blank shaft
  for (let k = 1; k <= N; k++) {
    if (k > 1) pano('frente', XL, XS, B(k) - 0.015, B(k) + 0.015, -0.012, 'liso', 0x5c5d60);
    pano('frente', XL, XS, B(k) + 0.54, B(k) + 0.57, -0.012, 'liso', 0x5c5d60);
  }

  const banda = (x0, x1, y) => {
    caja(x0, x1, y, y + 1.4, -0.12, 0.14, 'ladrillo', LAD);
    sof(x0, x1, -0.12, 0.14, y - 0.005, LAD2);
    // soldier courses, bottom and top
    pano('frente', x0, x1, y, y + 0.2, -0.13, 'liso', 0xb87a5f);
    pano('frente', x0, x1, y + 1.32, y + 1.4, -0.13, 'liso', 0xb87a5f);
  };
  const balcon = (x0, x1, y, col, p0, p1) => {
    caja(x0, x1, y, y + 0.55, 0, 0.2, 'concreto', CON2);
    baranda('frente', x0 + 0.03, x1 - 0.03, y + 0.55, 0.08, {alto: 0.95, color: NEG, cada: 0.6});
    caja(p0, p1, y + 0.68, y + 1.4, 0.0, 0.06, 'liso', col);
    caja(p0 + 0.1, p0 + 0.15, y + 0.5, y + 0.7, 0.02, 0.08, 'metal', NEG);
    caja(p1 - 0.15, p1 - 0.1, y + 0.5, y + 0.7, 0.02, 0.08, 'metal', NEG);
  };

  const lado = [4.1, 6.0, 4.2, 7.5, 4.6, 6.2, 6.5, 6.5];
  for (let k = 1; k <= N; k++) {
    const y = B(k), w0 = y + 0.32, w1 = y + H - 0.08;

    // ---- left corner balconies ----
    caja(XA, XL, y, y + 0.5, 0, ZR, 'concreto', CON2);
    sof(XA, XL, 0, ZR, y - 0.01, SOF);
    ventana('frente', 2.75, 3.55, y + 0.5, w1, ZR, {vidrio: VID, marco: NEG, nx: 1, ny: 1});
    if (k === N) {
      caja(XA, XL, y, y + 1.4, -0.06, 0.14, 'ladrillo', LAD);
      caja(XA - 0.06, XA + 0.14, y, y + 1.4, -0.06, 2.2, 'ladrillo', LAD);
    } else {
      baranda('frente', XA + 0.04, XL, y + 0.5, 0.1, {alto: 1.0, color: NEG, cada: 0.5});
      baranda('izq', 0.1, ZR, y + 0.5, XA + 0.06, {alto: 1.0, color: NEG, cada: 0.4});
      caja(XA + 0.12, XL - 0.04, y + 0.49, y + 1.35, 0.0, 0.06, 'liso', k === 3 ? AMA : NAR);
      if (k === 5 || k === 6 || k === 4)
        baranda('frente', XA + 0.1, XL, y + 1.4, 0.1, {alto: 0.55, color: 0x9fb0b8, vidrio: 0xb4c8d2});
    }

    // ---- recessed terraces, right of the shaft ----
    caja(XS, XR, y, y + 0.3, 0.1, ZR, 'concreto', CON2);
    caja(XK, XR, y, y + 0.3, ZR, 4, 'concreto', CON2);
    sof(XS, XR, 0.1, ZR, y - 0.01, SOF);
    sof(XK, XR, ZR, 4, y - 0.01, SOF);

    ventana('frente', XS + 0.1, XC - 0.05, w0, w1, ZR, {vidrio: VID, marco: NEG, nx: 3, ny: 1});
    ventana('frente', XD + 0.1, 14.55, w0, w1, ZR, {vidrio: VID, marco: NEG, nx: 3, ny: 1});

    // sawtooth of angled concrete walls and pale glass
    const yt = y + H;
    const dientes = [[14.6, 15.9, 16.7], [16.7, 17.6, 18.2]];
    for (const d of dientes) {
      cuad([d[0], w0 - 0.04, ZR], [d[1], w0 - 0.04, 0.7], [d[1], yt, 0.7], [d[0], yt, ZR], 'concreto', 0x96989c);
      cuad([d[1], w0 - 0.04, 0.7], [d[2], w0 - 0.04, 0.7], [d[2], yt, 0.7], [d[1], yt, 0.7], 'vidrio', CLA);
      cuad([d[2], w0 - 0.04, 0.7], [d[2], w0 - 0.04, ZR], [d[2], yt, ZR], [d[2], yt, 0.7], 'vidrio', CLA);
      caja(d[1] - 0.03, d[1] + 0.03, y + 0.28, yt, 0.66, 0.73, 'metal', 0x6d7478);
      caja(d[2] - 0.03, d[2] + 0.03, y + 0.28, yt, 0.66, 0.73, 'metal', 0x6d7478);
    }
    ventana('der', 2.0, 3.9, w0, w1, XK, {vidrio: VID, marco: NEG, nx: 2, ny: 1});

    // ---- brick bands and concrete balconies, floor by floor ----
    if (k === 1 || k === 5) banda(6.9, XR, y);
    else if (k === 2 || k === 6) {
      banda(6.9, XD, y);
      balcon(XD, 14.9, y, k === 2 ? NAR : 0xe0bd3c, k === 2 ? 12.7 : 12.4, 14.4);
      banda(14.9, XR, y);
    } else if (k === 8) banda(XS, XR, y);
    else {
      balcon(XS, XC, y, k === 4 ? NAR : AMA, 9.15, 11.25);
      banda(XC + 0.1, XR, y);
    }
    if (k === 3) aviso('frente', 9.65, 10.95, y + 0.7, y + 1.39, -0.02, 'SE ARRIENDA', {fondo: 0xc8423c, tinta: 0xffffff});
    if (k === 4 || k === 5 || k === 6)
      baranda('frente', XS + 0.05, XC, y + 1.38, 0.1, {alto: 0.5, color: 0x9fb0b8, vidrio: 0xb4c8d2});

    // band returning along the right side
    const L = lado[k - 1];
    caja(XR - 0.14, XR + 0.12, y, y + 1.4, -0.12, L, 'ladrillo', LAD);
    cuad([XR - 0.14, y - 0.005, -0.12], [XR + 0.12, y - 0.005, -0.12], [XR + 0.12, y - 0.005, L], [XR - 0.14, y - 0.005, L], 'liso', LAD2);
    if (k === 2 || k === 4 || k === 7) {
      baranda('der', 0, 3.95, y + 1.38, XR, {alto: 0.6, color: 0x8fa3ad, vidrio: 0x9db8c6});
      baranda('frente', XK, XR, y + 1.38, 0.02, {alto: 0.6, color: 0x8fa3ad, vidrio: 0x9db8c6});
    }

    // ---- right side, further back: stacked concrete balconies ----
    for (let j = 0; j < 3; j++) {
      const z0 = 10 + j * 10, z1 = z0 + 3.6;
      caja(19.9, XR, y, y + 0.55, z0, z1, 'concreto', CON2);
      sof(19.9, XR, z0, z1, y - 0.01, SOF);
      ventana('der', z0 + 0.3, z1 - 0.3, y + 0.56, w1, 19.9, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
      baranda('der', z0 + 0.05, z1 - 0.05, y + 0.55, XR - 0.08, {alto: 0.95, color: NEG, cada: 0.7});
      caja(XR - 0.05, XR + 0.02, y + 0.54, y + 1.38, z0 + 0.6, z1 - 0.6, 'liso', (k + j) % 4 === 3 ? AMA : NAR);
      ventana('der', z0 + 5.4, z0 + 7.6, y + 1.0, y + 2.4, 19.9, {vidrio: VID, marco: 0x3a3d40, nx: 2, ny: 1});
    }

    // ---- left brick side: wide windows ----
    if (k === 3) caja(XA - 0.04, XA + 0.02, y + 0.95, y + 2.45, ZR + 0.5, ZB, 'concreto', 0x8f9092);
    for (let j = 0; j < 6; j++) {
      const z = 6.2 + j * 5.6;
      ventana('izq', z, z + 2.3, y + 1.0, y + 2.4, k === 3 ? XA - 0.04 : XA, {vidrio: 0x64727b, marco: 0xd9dad6, nx: 2, ny: 1});
    }

    // ---- back ----
    rejilla(XA + 0.6, 19.3, y + 0.95, y + 2.45, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: 0x64727b, marco: 0x4a4d50, nx: 2, ny: 1});
    }, {margenX: 0.65, margenY: 0.02});
  }

  // small bronze lettering at the right end of the first band
  for (let i = 0; i < 9; i++) {
    if (i === 4) continue;
    caja(18.9 + i * 0.17, 19.01 + i * 0.17, Y1 + 0.32, Y1 + 0.54, -0.17, -0.11, 'metal', 0x6b4a2c);
  }
  // slanted electric-fence posts fixed to the first band
  for (const x of [8.1, 13.3, 17.0]) {
    cuad([x, Y1 + 0.1, -0.125], [x + 0.05, Y1 + 0.1, -0.125], [x + 0.45, Y1 + 0.85, -0.6], [x + 0.4, Y1 + 0.85, -0.6], 'metal', NEG);
  }

  // ---------- Roof ----------
  caja(1.4, 21.2, YT, YT + 0.28, -0.7, ZB + 0.3, 'concreto', 0xb5b0a8);
  sof(1.4, 21.2, -0.7, 4.2, YT - 0.01, 0xa7a29b);
  sof(1.4, XA, 4.2, ZB + 0.3, YT - 0.01, 0xa7a29b);
  sof(19.9, 21.2, 4.2, ZB + 0.3, YT - 0.01, 0xa7a29b);
  caja(1.38, 21.2, YT + 0.2, YT + 0.32, -0.74, -0.64, 'metal', 0x8a5a4c);
  techo(1.6, 21.0, -0.5, ZB, YT + 0.3, 'liso', 0x8d8a85);
  // brick parapets and penthouse, set back from the edge
  caja(16.8, XR, YT + 0.28, YT + 1.4, 5, 16, 'ladrillo', LAD);
  caja(XA, 2.3, YT + 0.28, YT + 1.1, 4, ZB, 'ladrillo', LAD2);
  caja(XA, 19.9, YT + 0.28, YT + 1.1, ZB - 0.25, ZB, 'ladrillo', LAD2);
  caja(19.65, 19.9, YT + 0.28, YT + 1.1, 16, ZB, 'ladrillo', LAD2);
  caja(7, 15, YT + 0.28, YT + 2.4, 9, 19, 'ladrillo', LAD2);
  caja(6.8, 15.2, YT + 2.4, YT + 2.58, 8.8, 19.2, 'concreto', CON2);
  ventana('frente', 8, 14, YT + 0.6, YT + 2.2, 9, {vidrio: VID, marco: NEG, nx: 4, ny: 1});
  caja(8, 12, YT + 0.28, YT + 2.0, 27, 32, 'concreto', CON);
  baranda('frente', 4, 9.5, YT + 0.28, 0.3, {alto: 0.9, color: 0x9fb0b8, vidrio: 0xb4c8d2});
  baranda('der', 5.1, 15.9, YT + 1.4, XR - 0.1, {alto: 0.7, color: 0x9fb0b8, vidrio: 0xb4c8d2});

  // ---------- Low rear volume (inferred) ----------
  caja(4, 17, 0, 3.2, ZB, 73.4, 'ladrillo', LAD2);
  caja(4, 17, 3.2, 3.5, ZB, 73.4, 'concreto', CON2);
  techo(4.2, 16.8, ZB + 0.1, 73.2, 3.52, 'liso', 0x8d8a85);
  for (let j = 0; j < 5; j++) {
    const z = 43 + j * 6;
    ventana('izq', z, z + 2.6, 1.2, 2.6, 4, {vidrio: 0x64727b, marco: 0x4a4d50, nx: 2, ny: 1});
    ventana('der', z, z + 2.6, 1.2, 2.6, 17, {vidrio: 0x64727b, marco: 0x4a4d50, nx: 2, ny: 1});
  }
}
