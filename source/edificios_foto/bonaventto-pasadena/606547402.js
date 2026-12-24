export const medidas = { ancho: 12.2, fondo: 24.7, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8714f, LAD2 = 0x8c5539, LAD3 = 0x9c6547;
  const MARRON = 0x51352f, NEGRO = 0x1f1b1a, MARCO = 0x2b2625;
  const CLARO = 0xb4bfcb, OSCURO = 0x4c555c, GRIS = 0x8f8d86;
  const X0 = 0.1, X1 = 12.2, XS = 3.0;   // XS: step between the left bay and the main bay
  const ZI = 0, ZM = 0.2, ZN = 0.5, ZB = 0.8, ZF = 24.5;
  const YS = 2.6, YR = 11.2, YT = 11.6;
  const filas = [[3.8, 5.35], [6.45, 8.0], [9.1, 10.65]];

  // ---------- Main volumes (with the light well on the left side) ----------
  caja(X0, X1, 0, YS, ZB, 11.8, 'ladrillo', LAD3);
  caja(X0, X1, YS, YR, ZN, 11.8, 'ladrillo', LAD);
  caja(4.1, X1, 0, YR, 11.8, 14.8, 'ladrillo', LAD);
  caja(X0, X1, 0, YR, 14.8, ZF, 'ladrillo', LAD);

  // ---------- Overhanging upper facade ----------
  caja(X0, XS, YS, YT, ZI, ZN, 'ladrillo', LAD);
  caja(XS, 3.4, YS, YT, ZM, ZN, 'ladrillo', LAD);
  caja(9.6, X1, YS, YT, ZM, ZN, 'ladrillo', LAD);
  caja(3.4, 9.6, YS, 3.8, ZM, ZN, 'ladrillo', LAD);
  caja(3.4, 9.6, 10.65, YT, ZM, ZN, 'ladrillo', LAD);

  // Soffits
  cuad([X0, 2.59, ZI], [XS, 2.59, ZI], [XS, 2.59, ZB], [X0, 2.59, ZB], 'liso', 0x6b5449);
  cuad([XS, 2.59, ZM], [X1, 2.59, ZM], [X1, 2.59, ZB], [XS, 2.59, ZB], 'liso', 0x6b5449);
  cuad([3.4, 10.64, ZM], [9.6, 10.64, ZM], [9.6, 10.64, ZN], [3.4, 10.64, ZN], 'liso', NEGRO);

  // Soldier course along the bottom edge, with joints
  caja(X0, XS, 2.6, 2.88, ZI - 0.03, ZI, 'ladrillo', LAD2);
  caja(XS, X1, 2.6, 2.88, ZM - 0.03, ZM, 'ladrillo', LAD2);
  for (let x = 0.3; x < 12.1; x += 0.2) {
    const p = (x < XS ? ZI : ZM) - 0.036;
    pano('frente', x, x + 0.02, 2.6, 2.88, p, 'liso', 0x5e3d2e);
  }
  // Brick trim around the large opening
  caja(3.4, 9.6, 3.68, 3.8, ZM - 0.04, ZM, 'ladrillo', LAD2);
  caja(3.3, 9.7, 10.65, 10.87, ZM - 0.02, ZM, 'ladrillo', LAD2);

  // ---------- Strip windows and brown panels ----------
  for (let f = 0; f < 3; f++) {
    const y0 = filas[f][0], y1 = filas[f][1];
    const v = f === 0 ? OSCURO : CLARO;
    ventana('frente', 3.42, 6.4, y0, y1, ZN, {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: 4, ny: 1});
    ventana('frente', 6.6, 9.58, y0, y1, ZN, {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: 4, ny: 1});
    caja(6.4, 6.6, y0, y1, ZN - 0.1, ZN, 'liso', MARCO);
    if (f < 2) caja(3.4, 9.6, y1, filas[f + 1][0], ZN - 0.16, ZN, 'liso', MARRON);
  }
  // Raised blinds on the lower floor
  pano('frente', 6.68, 9.5, 5.02, 5.28, ZN - 0.012, 'liso', 0xd5d6d0);

  // ---------- Left bay windows ----------
  for (let f = 0; f < 3; f++) {
    const y0 = filas[f][0], y1 = filas[f][1] - 0.05;
    ventana('frente', 0.65, 2.25, y0, y1, ZI, {vidrio: f === 0 ? 0x3c4449 : CLARO, marco: MARCO, grosor: 0.06, saliente: 0.03, nx: 3, ny: 1});
    caja(0.55, 2.35, y0 - 0.14, y0, ZI - 0.07, ZI, 'ladrillo', LAD2);
    caja(0.55, 2.35, y1, y1 + 0.2, ZI - 0.04, ZI, 'ladrillo', LAD2);
    if (f === 0) for (let k = 1; k < 12; k++) {
      const x = 0.65 + k * 1.6 / 12;
      pano('frente', x, x + 0.02, y0, y1, ZI - 0.035, 'metal', NEGRO);
    }
  }
  // Downpipe at the step
  caja(3.02, 3.1, 2.9, 11.5, ZM - 0.08, ZM, 'metal', 0x76503d);

  // Small window in the right-hand brick wall
  ventana('frente', 10.4, 11.05, 4.55, 5.25, ZM, {vidrio: 0x2d3234, marco: MARCO, grosor: 0.06, saliente: 0.04, nx: 2, ny: 1});
  caja(10.28, 11.17, 4.42, 4.55, ZM - 0.08, ZM, 'ladrillo', LAD2);
  caja(10.3, 11.15, 5.25, 5.42, ZM - 0.03, ZM, 'ladrillo', LAD2);

  // ---------- Ground floor: garage door with timber slats ----------
  const gx0 = 0.6, gx1 = 5.4, gy = 2.35;
  pano('frente', gx0, gx1, 0, gy, ZB - 0.015, 'liso', NEGRO);
  const n = 18, paso = (gx1 - gx0 - 0.12) / n;
  for (let i = 0; i < n; i++) {
    const x = gx0 + 0.06 + i * paso + 0.05;
    caja(x, x + paso - 0.1, 0.1, gy - 0.1, ZB - 0.06, ZB, 'liso', i % 3 === 1 ? 0xa06b39 : 0xb27a44);
  }
  caja(gx0, gx1, gy - 0.1, gy, ZB - 0.08, ZB, 'metal', NEGRO);
  caja(gx0, gx1, 0, 0.1, ZB - 0.08, ZB, 'metal', NEGRO);
  caja(gx0, gx0 + 0.07, 0.1, gy - 0.1, ZB - 0.08, ZB, 'metal', NEGRO);
  caja(gx1 - 0.07, gx1, 0.1, gy - 0.1, ZB - 0.08, ZB, 'metal', NEGRO);
  caja(2.96, 3.02, 0.1, gy - 0.1, ZB - 0.07, ZB, 'metal', NEGRO);
  // Garage notices
  caja(3.7, 3.96, 1.4, 1.76, ZB - 0.075, ZB, 'liso', 0xe8e8e4);
  aviso('frente', 3.71, 3.95, 1.41, 1.75, ZB - 0.085, 'P', {fondo: 0xf0f0ec, tinta: 0xb32020});
  caja(4.24, 4.52, 1.4, 1.76, ZB - 0.075, ZB, 'liso', 0xe8e8e4);
  aviso('frente', 4.25, 4.51, 1.41, 1.75, ZB - 0.085, '!', {fondo: 0xe9c22e, tinta: 0x151515});

  // Building name and number
  aviso('frente', 5.6, 7.05, 2.12, 2.38, ZB - 0.015, 'EL MOLINO', {fondo: LAD3, tinta: 0x1c1614});
  aviso('frente', 5.8, 6.85, 1.8, 2.06, ZB - 0.015, '103-86', {fondo: LAD3, tinta: 0x1c1614});

  // ---------- Pedestrian entrance with bars ----------
  const px0 = 7.3, px1 = 9.7, py = 2.25;
  caja(px0 - 0.1, px1 + 0.1, 0, 0.12, ZB - 0.3, ZB, 'ladrillo', LAD2);
  pano('frente', px0, px1, 0.12, py, ZB - 0.012, 'vidrio', 0x2a2b2b);
  for (let i = 0; i <= 20; i++) {
    const x = px0 + i * (px1 - px0 - 0.035) / 20;
    caja(x, x + 0.035, 0.12, py, ZB - 0.07, ZB - 0.02, 'metal', 0x352d29);
  }
  caja(px0, px1, py - 0.07, py, ZB - 0.08, ZB, 'metal', 0x352d29);
  caja(px0, px1, 0.12, 0.2, ZB - 0.08, ZB, 'metal', 0x352d29);
  caja(8.46, 8.54, 0.2, py - 0.07, ZB - 0.08, ZB, 'metal', 0x352d29);
  caja(9.25, 9.6, 1.6, 1.88, ZB - 0.09, ZB, 'liso', 0xd9dcdc);

  // Small ground-floor opening on the right
  ventana('frente', 10.5, 11.15, 0.95, 2.1, ZB, {vidrio: 0x26292a, marco: MARCO, grosor: 0.07, saliente: 0.04, nx: 2, ny: 1});
  caja(10.4, 11.25, 0.82, 0.95, ZB - 0.08, ZB, 'ladrillo', LAD2);

  // Light fittings and cameras
  caja(5.42, 5.72, 2.42, 2.59, 0.45, 0.62, 'metal', NEGRO);
  caja(10.85, 11.2, 2.72, 2.85, ZM - 0.2, ZM, 'metal', NEGRO);
  caja(8.85, 9.0, 3.08, 3.3, ZM - 0.14, ZM, 'metal', NEGRO);

  // ---------- Roof, parapets and copings ----------
  techo(X0 + 0.2, X1 - 0.2, ZN, 11.8, YR + 0.02, 'concreto', GRIS);
  techo(4.3, X1 - 0.2, 11.8, 14.8, YR + 0.02, 'concreto', GRIS);
  techo(X0 + 0.2, X1 - 0.2, 14.8, ZF - 0.2, YR + 0.02, 'concreto', GRIS);
  caja(X0, XS, YT, YT + 0.08, ZI - 0.03, ZN, 'ladrillo', LAD2);
  caja(XS, X1, YT, YT + 0.08, ZM - 0.03, ZN, 'ladrillo', LAD2);
  caja(X1 - 0.2, X1, YR, YT, ZN, ZF, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, YR, YT, ZN, 11.8, 'ladrillo', LAD);
  caja(X0 + 0.2, 4.3, YR, YT, 11.6, 11.8, 'ladrillo', LAD);
  caja(4.1, 4.3, YR, YT, 11.8, 14.8, 'ladrillo', LAD);
  caja(X0, 4.3, YR, YT, 14.8, 15.0, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, YR, YT, 15.0, ZF, 'ladrillo', LAD);
  caja(X0 + 0.2, X1 - 0.2, YR, YT, ZF - 0.2, ZF, 'ladrillo', LAD);

  // Rooftop box and antenna
  caja(5.4, 7.2, YR, 12.6, 2.6, 5.2, 'concreto', 0x74757a);
  caja(5.3, 7.3, 12.6, 12.7, 2.5, 5.3, 'concreto', 0x5e6064);
  caja(4.9, 4.95, YR, 13.1, 2.6, 2.65, 'metal', 0x3a3a3c);
  caja(4.55, 5.3, 12.7, 12.74, 2.6, 2.65, 'metal', 0x3a3a3c);
  caja(4.7, 5.15, 12.93, 12.97, 2.6, 2.65, 'metal', 0x3a3a3c);

  // ---------- Light well windows ----------
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 1.0 : filas[f - 1][0], y1 = y0 + 1.35;
    ventana('izq', 12.4, 14.2, y0, y1, 4.1, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1});
  }

  // ---------- Rear facade ----------
  for (let f = 0; f < 3; f++) {
    const y0 = filas[f][0], y1 = filas[f][1];
    rejilla(0.8, 11.5, y0, y1, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0 + 0.35, a1 - 0.35, b0, b1, ZF, {vidrio: 0x8794a0, marco: MARCO, nx: 4, ny: 1});
      caja(a0 + 0.25, a1 - 0.25, b0 - 0.12, b0, ZF, ZF + 0.07, 'ladrillo', LAD2);
    }, {margenX: 0, margenY: 0});
  }
  ventana('fondo', 1.2, 4.2, 0.9, 2.3, ZF, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 1});
  ventana('fondo', 8.1, 11.1, 0.9, 2.3, ZF, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 1});
  ventana('fondo', 5.6, 6.6, 0.05, 2.3, ZF, {vidrio: OSCURO, marco: MARCO, nx: 1, ny: 1});
}
