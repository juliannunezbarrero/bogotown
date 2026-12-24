export const medidas = { ancho: 20, fondo: 33.3, alto: 33.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb27c5e, LADC = 0xc08c6c, LADO = 0xa2684c, LADP = 0xa9714f;
  const CON = 0xa9a59b, CONC = 0xc9c5ba, NEG = 0x1b1d20, VID = 0x48698f, MAR = 0x1d2126, TEJ = 0x8f8b84;
  const BASE = 5.5, Y0 = 6.5, PISO = 2.65, HV = 1.85;

  // box standing out from a wall plane by d
  const sale = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  };
  const signo = (cara) => (cara === 'frente' || cara === 'izq') ? -1 : 1;

  // window with brick surround; fine = separate lower light
  const vent = (cara, a0, a1, y0, y1, p, fine, nx) => {
    sale(cara, a0 - 0.16, a1 + 0.16, y0 - 0.16, y1 + 0.16, p, 0.05, 'ladrillo', LADC);
    const q = p + signo(cara) * 0.05;
    const o = { vidrio: VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 };
    if (fine) {
      const ym = y0 + (y1 - y0) * 0.27;
      ventana(cara, a0, a1, y0, ym, q, o);
      ventana(cara, a0, a1, ym, y1, q, o);
    } else {
      ventana(cara, a0, a1, y0, y1, q, o);
      if (y1 - y0 > 1.2) {
        const ym = y0 + (y1 - y0) * 0.27;
        pano(cara, a0, a1, ym - 0.03, ym + 0.03, q + signo(cara) * 0.045, 'metal', MAR);
      }
    }
  };

  // brick volume with parapet and flat roof
  const vol = (x0, x1, z0, z1, y0, h) => {
    const t = 0.18, r = h - 0.7;
    caja(x0, x1, y0, r, z0, z1, 'ladrillo', LAD);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', TEJ);
    caja(x0, x1, r, h, z0, z0 + t, 'ladrillo', LAD);
    caja(x0, x1, r, h, z1 - t, z1, 'ladrillo', LAD);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'ladrillo', LAD);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'ladrillo', LAD);
  };

  // ---------- MASSING ----------
  const XL = 4.3, XR = 16.4, XM = 10.7;
  vol(XL, XM, 0, 9, BASE, 25.6);            // front left, 7 window rows
  vol(XM, XR, 0, 9, BASE, 20.4);            // front right, 5 window rows
  caja(12.5, XR - 0.02, 19.7, 22.2, 4.5, 8.98, 'ladrillo', LAD);
  techo(12.6, XR - 0.12, 4.6, 8.9, 22.22, 'concreto', TEJ);
  caja(XL, XR, 0, BASE, 4, 9, 'ladrillo', LADP);
  vol(XL, 15.2, 9, 17, 0, 25.6);            // recessed middle
  vol(1.2, 17, 17, 24, 0, 28);              // rear, stepping out
  vol(1.2, 18.3, 24, 32.9, 0, 30.3);        // rear tower
  caja(5, 10.5, 29.5, 32.3, 24.6, 29, 'concreto', 0xb5a797);
  caja(4.85, 10.65, 32.1, 32.32, 24.45, 29.15, 'concreto', CON);
  baranda('frente', 5, 10.5, 32.32, 24.6, { alto: 0.9, color: 0x8b8f92, cada: 0.5 });
  baranda('der', 24.6, 29, 32.32, 10.5, { alto: 0.9, color: 0x8b8f92, cada: 0.5 });
  caja(14.6, 18.1, 29.5, 31.8, 28.6, 32.7, 'ladrillo', LAD);

  // ---------- MAIN FACADE, UPPER FLOORS ----------
  for (let i = 0; i < 7; i++) {
    const y = Y0 + i * PISO;
    vent('frente', 5.2, 7.5, y, y + HV, 0, true, 2);
    vent('frente', 9.0, 9.8, y + 1.12, y + HV, 0, false, 2);
    if (i < 5) {
      vent('frente', 11.65, 12.45, y + 1.12, y + HV, 0, false, 2);
      vent('frente', 13.45, 15.75, y, y + HV, 0, true, 2);
    }
  }
  // soldier course, pale slab edge and soffit
  caja(XL, XR, BASE, 5.85, -0.03, 0, 'ladrillo', LADO);
  caja(XL, XR, 5.38, BASE, 0, 4, 'concreto', CONC);
  cuad([XL, 5.37, 0], [XR, 5.37, 0], [XR, 5.37, 4], [XL, 5.37, 4], 'liso', 0xbdb8ac);
  // lettering
  aviso('frente', 10.0, 12.0, 7.06, 7.34, -0.02, 'TORRES', { fondo: LAD, tinta: 0x2a2523 });
  aviso('frente', 10.55, 11.45, 6.73, 7.01, -0.02, 'DE', { fondo: LAD, tinta: 0x2a2523 });
  aviso('frente', 9.6, 12.5, 6.38, 6.68, -0.02, 'ABBA TA III', { fondo: LAD, tinta: 0x2a2523 });

  // ---------- GARAGE AND MEZZANINE WINDOW ----------
  caja(XL, 9.1, 0, 5.38, 0.7, 4, 'ladrillo', LADP);
  caja(XL, 4.9, 0, 5.38, 0.25, 0.7, 'ladrillo', LAD);
  caja(8.55, 9.1, 0, 5.38, 0.25, 0.7, 'ladrillo', LAD);
  caja(4.9, 8.55, 2.95, 3.45, 0.3, 0.7, 'ladrillo', LADO);
  ventana('frente', 4.9, 8.55, 3.45, 4.0, 0.62, { vidrio: 0x5b7690, marco: MAR, nx: 4, ny: 1 });
  ventana('frente', 4.9, 8.55, 4.0, 5.38, 0.62, { vidrio: 0x5b7690, marco: MAR, nx: 4, ny: 1 });
  caja(4.9, 8.55, 3.45, 5.38, 0.62, 0.7, 'liso', NEG);
  caja(4.9, 8.55, 0, 2.95, 0.62, 0.7, 'metal', 0x111214);
  for (let i = 0; i < 17; i++) {
    const y = 0.12 + i * 0.165;
    caja(4.96, 8.49, y, y + 0.09, 0.57, 0.62, 'metal', 0x2a2c30);
  }
  [4.9, 6.68, 8.45].forEach((x) => caja(x, x + 0.1, 0, 2.95, 0.54, 0.62, 'metal', NEG));
  aviso('frente', 6.95, 7.5, 1.6, 1.95, 0.53, 'PRECAUCION', { fondo: 0xe6d92e, tinta: 0x1a1a1a });

  // ---------- STAIRS ----------
  const N = 14, FH = 2.5;
  for (let i = 0; i < N; i++) {
    const z = -1.4 + i * 0.3, h = (i + 1) * FH / N;
    caja(9.3, 11.3, 0, h, z, z + 0.3, 'ladrillo', i % 2 ? 0xa86a4e : 0xb07458);
    pano('frente', 9.3, 11.3, h - 0.05, h, z - 0.006, 'concreto', 0xc0a890);
  }
  caja(9.1, 11.65, 0, FH, 2.8, 4, 'ladrillo', LADP);
  techo(9.1, 11.65, 2.8, 4, FH + 0.01, 'concreto', CON);
  caja(8.95, 9.3, 0, 1.05, -1.45, -0.7, 'ladrillo', LAD);
  caja(8.95, 9.3, 0, 1.6, -0.7, 0.25, 'ladrillo', LAD);
  caja(9.1, 9.3, 0, 2.5, 0.25, 1.4, 'ladrillo', LAD);
  caja(9.1, 9.3, 0, 3.3, 1.4, 2.8, 'ladrillo', LAD);
  caja(11.3, 11.65, 0, 1.1, -1.45, -0.7, 'ladrillo', LAD);
  caja(11.3, 11.65, 0, 1.7, -0.7, 0.2, 'ladrillo', LAD);
  caja(11.3, 11.65, 0, 3.3, 0.2, 1.3, 'ladrillo', LAD);
  caja(11.3, 11.65, 0, 3.6, 1.3, 2.8, 'ladrillo', LAD);
  baranda('der', -0.7, 0.2, 1.6, 9.12, { alto: 0.6, color: 0x6d7684, cada: 0.8 });
  baranda('der', -0.7, 0.2, 1.7, 11.45, { alto: 0.6, color: 0x6d7684, cada: 0.8 });

  // ---------- PORCH, TERRACE AND RAMP ----------
  caja(11.65, XR, 0, 2.2, 0.2, 4, 'ladrillo', LAD);
  caja(11.65, XR, 2.2, FH, 0.14, 4, 'concreto', CON);
  baranda('frente', 11.65, XR, FH, 0.25, { alto: 0.95, color: 0x6d7684, cada: 1.2 });
  caja(12.1, 12.8, FH, 5.38, 1.1, 1.8, 'ladrillo', LAD);
  caja(11.2, 11.9, FH, 5.38, 3.2, 4, 'ladrillo', LADP);
  caja(15.6, 16.35, FH, 5.38, 0.1, 0.75, 'concreto', 0xb1aea5);
  aviso('frente', 15.65, 16.3, 4.75, 5.05, 0.085, 'AK 7 #', { fondo: 0xb1aea5, tinta: 0x222222 });
  aviso('frente', 15.65, 16.3, 4.35, 4.65, 0.085, '174-60', { fondo: 0xb1aea5, tinta: 0x222222 });
  ventana('frente', 12.6, 14.8, FH, 4.9, 4, { vidrio: 0x2b3642, marco: MAR, nx: 3, ny: 1 });
  ventana('frente', 9.5, 10.7, FH, 4.8, 4, { vidrio: 0x2b3642, marco: MAR, nx: 2, ny: 1 });
  ventana('der', 1.6, 3.5, 3.3, 4.9, 9.1, { vidrio: 0x3b4c5e, marco: MAR, nx: 2, ny: 1 });
  // front planter walls and lower ramp
  caja(11.65, 16.4, 0, 1.25, -1.35, 0.14, 'ladrillo', LAD);
  techo(11.65, 16.4, -1.35, 0.14, 1.26, 'concreto', CON);
  caja(12.6, 12.9, 0.55, 1.2, -1.41, -1.35, 'liso', 0xcdb98f);
  baranda('frente', 13.2, 16.4, 1.26, -1.2, { alto: 0.85, color: 0x6d7684, cada: 1.2 });
  caja(16.4, 18.9, 0, 1.75, 0.2, 8, 'ladrillo', LAD);
  techo(16.4, 18.9, 0.2, 8, 1.77, 'concreto', CON);
  cuad([16.4, 2.5, 0.25], [18.6, 1.78, 0.25], [18.6, 1.78, 1.7], [16.4, 2.5, 1.7], 'concreto', CON);
  cuad([16.4, 2.5, 0.25], [18.6, 1.78, 0.25], [18.6, 1.75, 0.25], [16.4, 1.75, 0.25], 'concreto', CON);
  baranda('frente', 16.4, 18.8, 1.77, 0.28, { alto: 1.15, color: 0x6d7684, cada: 1.2 });
  caja(16.4, 19.0, 0, 0.75, -1.2, 0.2, 'ladrillo', LADO);
  techo(16.55, 18.85, -1.05, 0.1, 0.77, 'liso', 0x4b5a34);

  // ---------- LOW BRICK WING ON THE RIGHT ----------
  caja(XR, 18.8, 0, 7.1, 8, 14.5, 'ladrillo', LAD);
  caja(15.2, XR, 0, 7.1, 9, 14.5, 'ladrillo', LAD);
  techo(15.3, 18.7, 9.1, 14.4, 7.12, 'concreto', TEJ);
  caja(XR, 18.83, 0, 1.4, 8.1, 14.5, 'liso', 0x6d7b8c);
  ventana('frente', 16.55, 18.3, 5.2, 6.6, 8, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('frente', 16.55, 18.3, 2.8, 3.9, 8, { vidrio: 0x33475c, marco: MAR, nx: 3, ny: 1 });

  // ---------- DRIVEWAY GATE ON THE LEFT ----------
  caja(0.45, XL, 4.9, 6.4, 1.2, 17, 'ladrillo', LAD);
  caja(0.45, XL, 4.9, 5.25, 1.17, 1.2, 'ladrillo', LADO);
  techo(0.5, XL, 1.25, 17, 6.42, 'concreto', TEJ);
  cuad([0.45, 4.89, 1.2], [XL, 4.89, 1.2], [XL, 4.89, 4.2], [0.45, 4.89, 4.2], 'concreto', 0x77736b);
  caja(0.45, XL, 0, 4.9, 4.2, 17, 'concreto', CON);
  caja(0.45, 0.8, 0, 4.9, 0.05, 4.2, 'concreto', 0xc3c5c6);
  inclinado(0.8, XL, 0.02, 0.05, 0.95, 4.2, 'concreto', 0xa3a19b);
  caja(1.2, 4.2, 0.9, 4.4, 4.12, 4.2, 'metal', 0x202225);
  for (let i = 0; i < 16; i++) {
    const y = 1.02 + i * 0.21;
    caja(1.25, 4.15, y, y + 0.1, 4.07, 4.12, 'metal', 0x3b3e42);
  }
  caja(2.65, 2.75, 0.9, 4.4, 4.03, 4.12, 'metal', NEG);
  aviso('der', 0.2, 2.9, 3.5, 4.5, 0.82, '316 526 19 94', { fondo: 0xeeeeea, tinta: 0x15171c });
  caja(0.8, 0.86, 1.9, 2.6, 1.3, 2.0, 'liso', 0x8a6a4c);

  // ---------- LEFT SIDE ----------
  for (let i = 0; i < 7; i++) {
    const y = Y0 + i * PISO;
    [3.2, 6.4, 10.2, 13.6].forEach((z) => {
      vent('izq', z, z + 1.9, y, y + HV, XL, false, 2);
      sale('izq', z - 0.3, z + 2.2, y + HV + 0.14, y + HV + 0.44, XL, 0.38, 'ladrillo', LADC);
      sale('izq', z - 0.3, z + 2.2, y - 0.3, y - 0.14, XL, 0.28, 'ladrillo', LADO);
    });
  }
  // shallow corner pier
  caja(XL - 0.12, XL, 6.42, 25.6, 0, 2.2, 'ladrillo', LAD);

  // ---------- RIGHT SIDE ----------
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * PISO;
    vent('der', 1.1, 3.0, y, y + HV, XR, true, 2);
    vent('der', 4.9, 6.8, y, y + HV, XR, true, 2);
    vent('der', 7.7, 8.4, y + 0.2, y + HV, XR, false, 1);
  }
  for (let i = 0; i < 7; i++) {
    const y = Y0 + i * PISO + (i === 0 ? 0.9 : 0);
    const y1 = Y0 + i * PISO + HV;
    vent('der', 10.0, 11.8, y, y1, 15.2, false, 2);
    vent('der', 13.6, 15.4, y, y1, 15.2, false, 2);
  }

  // ---------- REAR VOLUMES ----------
  for (let i = 0; i < 9; i++) {
    const y = Y0 + i * PISO;
    if (i < 8) {
      vent('der', 17.8, 19.6, y, y + HV, 17, false, 2);
      vent('der', 21.5, 22.5, y, y + HV, 17, false, 1);
      vent('izq', 18.0, 19.8, y, y + HV, 1.2, false, 2);
      vent('izq', 21.3, 23.1, y, y + HV, 1.2, false, 2);
      vent('frente', 1.9, 3.6, y + 0.25, y + HV, 17, false, 2);
    }
    vent('der', 25.2, 27.0, y, y + HV, 18.3, false, 2);
    vent('der', 29.4, 31.2, y, y + HV, 18.3, false, 2);
    vent('izq', 25.2, 27.4, y, y + HV, 1.2, false, 2);
    vent('izq', 30.0, 30.9, y + 0.7, y + HV, 1.2, false, 1);
    vent('fondo', 2.4, 4.5, y, y + HV, 32.9, false, 2);
    vent('fondo', 7.1, 8.0, y + 0.9, y + HV, 32.9, false, 1);
    vent('fondo', 11.3, 12.2, y + 0.9, y + HV, 32.9, false, 1);
    vent('fondo', 14.8, 16.9, y, y + HV, 32.9, false, 2);
  }
  // rear ground level
  vent('fondo', 2.4, 4.5, 3.2, 4.9, 32.9, false, 2);
  vent('fondo', 14.8, 16.9, 3.2, 4.9, 32.9, false, 2);
  caja(9.1, 10.3, 0, 2.3, 32.9, 32.96, 'metal', 0x3a3d40);
}
